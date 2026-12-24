using System;
using System.IO;
using System.Collections.Generic;
using System.Net;
using System.Linq;
using System.Web.Script.Serialization;
using System.Text;
using System.Threading;

sealed partial class Session {
    internal enum Stage { Create, Installing, Launch, Starting, Failed, Check }
    // Desktop records are only used for instances owned by the signed Desktop app.
    internal sealed class Build {
        public string id { get;set; }
        public string name { get;set; }
        public string installPath { get;set; }
        public string status { get;set; }
        public bool? useSharedModels { get;set; }
        public string[] modelDirs { get;set; }
        public string modelDirsPrimary { get;set; }
    }
    sealed class Settings {
        public string[] modelsDirs { get;set; }
    }
    sealed class Member {
        public int pid { get;set; }
        public string startTime { get;set; }
    }
    sealed class Record {
        public string installationId { get;set; }
        public string installPath { get;set; }
        public int port { get;set; }
        public int childPid { get;set; }
        public string childStartTime { get;set; }
        public int desktopPid { get;set; }
        public string desktopStartTime { get;set; }
        public Member[] tree { get;set; }
        public long? stopRequestedAt { get;set; }
    }
    sealed class QueueStatus {
        public object[] queue_running {get;set;}
        public object[] queue_pending {get;set;}
    }
    static T Decode<T>(string json) {
        return new JavaScriptSerializer {MaxJsonLength=16*1024*1024}.Deserialize<T>(json);
    }
    static T Read<T>(string file) where T : class {
        try { return Decode<T>(File.ReadAllText(Path.Combine(DesktopHost.State,file))); }
        catch (IOException) {} catch (UnauthorizedAccessException) {} catch (ArgumentException) {} catch (InvalidOperationException) {}
        return null;
    }
    static bool Same(string a, string b) {
        return String.Equals(a, b, StringComparison.OrdinalIgnoreCase);
    }
    static bool LocalPath(string path) {
        return !String.IsNullOrEmpty(path) && path.Length > 2 && Char.IsLetter(path[0]) &&
               path[1]==':' && (path[2]=='\\' || path[2]=='/');
    }
    static string Normal(string path) {
        return Path.GetFullPath(path).TrimEnd('\\');
    }
    Record record;
    Build build;
    Settings settings;
    string desktop;
    internal Dictionary<string,string[]> Search;
    internal string Target;
    internal string Id { get { return record.installationId; } }
    internal int Port { get { return record.port; } }
    internal int Pid { get { return record.childPid; } }
    internal string Name { get { return (IsStandalone?"ComfyUI":build.name) + " · " + Port; } }
    internal string Address { get {return IsStandalone ? listener.Url : "http://127.0.0.1:"+Port;} }

    static bool Python(string path) {
        return Path.GetFileName(path).Equals("python.exe", StringComparison.OrdinalIgnoreCase);
    }
    bool ProcessesMatch() {
        return DesktopHost.ProcessMatches(record.desktopPid, record.desktopStartTime, path=>Same(path,desktop))
            && DesktopHost.ProcessMatches(Pid, record.childStartTime, Python);
    }
    bool ListenerMatches() {
        int pid = DesktopHost.LoopbackListener(Port);
        if (pid == Pid) return true;
        return record.tree != null && record.tree.Any(x=>x!=null && x.pid==pid && DesktopHost.ProcessMatches(x.pid,x.startTime,Python));
    }
    bool OwnerMatches() {
        if (IsStandalone)
            return DesktopHost.ProcessMatches(Pid,record.childStartTime,path=>Same(path,pythonPath))
                && DesktopHost.LoopbackListener(Port,listener.IPv6)==Pid;
        return ProcessesMatch() && ListenerMatches();
    }
    internal void CheckOwner() {
        if (!OwnerMatches()) throw new IOException(Copy.PortChanged);
    }
    string Request(string path, bool post=false,int timeout=5000) {
        if (post && IsStandalone) throw new InvalidOperationException();
        var req = (HttpWebRequest)WebRequest.Create(Address + path);
        req.Proxy = null;
        req.AllowAutoRedirect = false;
        req.Timeout = req.ReadWriteTimeout = timeout;
        req.KeepAlive = false;
        if (post) {
            req.Method = "POST";
            req.ContentType = "application/json";
            req.ContentLength = 2;
            using (var body = req.GetRequestStream()) body.Write(new byte[]{123,125},0,2);
        }
        using (var r=(HttpWebResponse)req.GetResponse()) {
            if (r.StatusCode != HttpStatusCode.OK) throw new IOException(Copy.Unavailable);
            int limit=path=="/system_stats" ? 1024*1024 : 16*1024*1024;
            if (r.ContentLength>limit) throw new IOException(Copy.Unavailable);
            using (var reader = new StreamReader(r.GetResponseStream(),Encoding.UTF8)) {
                var result=new StringBuilder();
                char[] buffer=new char[8192];
                int count;
                while ((count=reader.Read(buffer,0,buffer.Length))>0) {
                    if (result.Length+count>limit) throw new IOException(Copy.Unavailable);
                    result.Append(buffer,0,count);
                }
                return result.ToString();
            }
        }
    }
    // Desktop records a build before it creates comfy-procs. Status only guides
    // the user; it never grants access to the build's files or HTTP service.
    internal sealed class BuildWatch {
        // An older installed build must not hide a failure in the build we saw installing.
        readonly HashSet<string> pending=new HashSet<string>();
        internal bool Installing { get; private set; }
        internal Stage Observe(Build[] local) {
            var active=local.Where(b=>b.status=="installing" || b.status=="updating").ToArray();
            if (!Installing && active.Length>0) pending.Clear();
            Installing=active.Length>0;
            foreach (var b in active) pending.Add(b.id);
            if (local.Length==0) return Stage.Create;
            // Surface a failed build even while another download is still running.
            if (local.Any(b=>b.status=="failed" && pending.Contains(b.id))) return Stage.Failed;
            if (Installing) return Stage.Installing;
            if (local.Any(b=>b.status=="installed")) return Stage.Launch;
            if (local.Any(b=>b.status=="failed")) return Stage.Failed;
            return Stage.Check;
        }
    }
    internal static Session[] Find(string exe, out Stage stage, string id=null, BuildWatch watch=null) {
        stage=Stage.Check;
        string dir=Path.Combine(DesktopHost.State,"comfy-procs");
        var list=Read<Build[]>("installations.json");
        if (list==null) {
            if (!File.Exists(Path.Combine(DesktopHost.State,"installations.json")) &&
                (!Directory.Exists(dir) || !Directory.EnumerateFiles(dir,"*.json").Any()))
                stage=Stage.Create;
            return new Session[0];
        }
        var local=list.Where(b=>b!=null && LocalPath(b.installPath)).ToArray();
        stage=(watch ?? new BuildWatch()).Observe(local);
        if (!Directory.Exists(dir)) return new Session[0];
        var cfg=Read<Settings>("settings.json") ?? new Settings();
        var sessions = new List<Session>();
        foreach (string file in Directory.GetFiles(dir,"*.json")) {
            var rec=Read<Record>(file);
            if (rec==null || rec.stopRequestedAt.HasValue || rec.port<1 || rec.port>65535 || !LocalPath(rec.installPath)) continue;
            if (id!=null && id!=rec.installationId) continue;
            var b=local.FirstOrDefault(x=>!String.IsNullOrEmpty(x.id) && x.id==rec.installationId && Same(x.installPath,rec.installPath));
            if (b==null) continue;
            var s = new Session { record=rec, build=b, settings=cfg, desktop=exe };
            if (!s.ProcessesMatch()) continue;
            if (stage!=Stage.Installing) stage=Stage.Starting;
            if (!s.ListenerMatches()) continue;
            try {
                var info=Decode<Dictionary<string,object>>(s.Request("/system_stats"));
                if (info!=null && info.ContainsKey("system")) sessions.Add(s);
            } catch (WebException) {} catch (IOException) {} catch (ArgumentException) {}
        }
        return sessions.ToArray();
    }

    internal void Locate(Func<string> selectModels=null) {
        CheckOwner();
        if (IsStandalone) {
            LocateLocal(selectModels);
            return;
        }
        var paths=Decode<Dictionary<string,string[]>>(Request("/internal/folder_paths"));
        string own=Path.Combine(build.installPath,"ComfyUI","models");
        string alt=Path.Combine(build.installPath,"models");
        var roots = new List<string>();
        if (LocalPath(build.modelDirsPrimary)) roots.Add(build.modelDirsPrimary);
        if (build.useSharedModels != false) {
            if (settings.modelsDirs!=null) roots.AddRange(settings.modelsDirs);
            string disk=Path.GetPathRoot(desktop);
            roots.Add(Path.Combine(disk,"Comfy-Desktop","ComfyUI-Shared","models"));
            roots.Add(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"Comfy-Desktop","ComfyUI-Shared","models"));
            roots.Add(Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),"ComfyUI-Shared","models"));
        }
        if (build.modelDirs!=null) roots.AddRange(build.modelDirs);
        roots.Add(own);
        roots.Add(alt);
        var categories=Package.Models.Select(m=>m.Category).Distinct().ToArray();
        Search=new Dictionary<string,string[]>();
        foreach (string category in categories) {
            string[] active;
            if (!paths.TryGetValue(category,out active)) throw new IOException(Copy.MissingCategory);
            Search[category]=active.Where(LocalPath).Select(Normal).ToArray();
        }
        // A loopback response alone never authorizes a write to an arbitrary directory.
        Target=roots.Where(LocalPath).Select(Normal).FirstOrDefault(r =>
            categories.All(k=>Search[k].Any(p=>Same(p,Path.Combine(r,k)))) &&
            new DriveInfo(Path.GetPathRoot(r)).DriveType==DriveType.Fixed);
        if (Target==null) throw new IOException(Copy.SharedFolders);
    }
    internal void ConfirmModels(bool requireFiles=true) {
        CheckOwner();
        foreach (var group in Package.Models.GroupBy(a=>a.Category)) {
            string node = group.Key=="diffusion_models" ? "UNETLoader" : group.Key=="vae" ? "VAELoader" : "CLIPLoader";
            string key = group.Key=="diffusion_models" ? "unet_name" : group.Key=="vae" ? "vae_name" : "clip_name";
            var root=Decode<Dictionary<string,object>>(Request("/object_info/"+node));
            object data=root;
            foreach (var part in new[]{node,"input","required",key}) {
                var map=data as Dictionary<string,object>;
                if (map==null || !map.TryGetValue(part,out data)) throw new IOException(Copy.Unavailable);
            }
            var spec=data as System.Collections.IList;
            if (spec==null || spec.Count==0) throw new IOException(Copy.Unavailable);
            var choices=spec[0] as System.Collections.IList;
            if (choices==null && spec.Count>1) {
                var options=spec[1] as Dictionary<string,object>;
                if (options!=null && options.TryGetValue("options",out data)) choices=data as System.Collections.IList;
            }
            if (choices==null) throw new IOException(Copy.Unavailable);
            if (!requireFiles) continue;
            foreach (var a in group) {
                if (!choices.Contains(a.FileName))
                    throw new IOException(String.Format(Copy.NotListed, a.FileName));
            }
        }
        CheckOwner();
    }
    internal bool Idle() {
        var q=Decode<QueueStatus>(Request("/queue"));
        return q.queue_running!=null && q.queue_pending!=null && q.queue_running.Length==0 && q.queue_pending.Length==0;
    }
    internal void Restart(Package pack, CancellationToken token) {
        pack.Progress(Copy.WaitingQueue,Name + Copy.QueueHint,-1,Installer.Activity.Waiting);
        while (true) {
            token.ThrowIfCancellationRequested();
            if (!OwnerMatches()) throw new IOException(Copy.PortChanged);
            if (Idle()) {
                token.WaitHandle.WaitOne(1200);
                token.ThrowIfCancellationRequested();
                if (OwnerMatches() && Idle()) break;
            }
            token.WaitHandle.WaitOne(2000);
        }
        pack.Progress(Copy.RequestRestart,Name + Copy.RestartOnly,-1);
        try {
            Request("/v2/manager/reboot",true);
        } catch (WebException e) {
            // Manager can close its socket immediately, before sending the response.
            if (e.Response!=null) {
                using (e.Response) throw new IOException(Copy.Denied);
            }
        }
    }
}
