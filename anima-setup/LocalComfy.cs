using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net;
using System.Threading;

// Portable builds have no Desktop records or trusted restart command.
sealed partial class Session {
    DesktopHost.Listener listener;
    string pythonPath;
    bool manualPaths;
    internal bool IsStandalone { get {return listener!=null;} }
    internal bool CanClean { get {return !manualPaths;} }

    sealed class Stats {
        public SystemInfo system {get;set;}
        public object[] devices {get;set;}
    }
    sealed class SystemInfo {
        public string comfyui_version {get;set;}
        public string python_version {get;set;}
        public string pytorch_version {get;set;}
    }

    // Don't keep requesting /system_stats from unrelated Python programs
    // during a long build. A new process on the same port is checked anew.
    internal sealed class LocalWatch {
        readonly ConcurrentDictionary<Tuple<int,int,long>,DateTime> skipUntil=
            new ConcurrentDictionary<Tuple<int,int,long>,DateTime>();
        internal Session Probe(DesktopHost.Listener endpoint) {
            Tuple<int,int,long> key=null;
            try {
                using (var process=Process.GetProcessById(endpoint.Pid)) {
                    string name=process.ProcessName;
                    if (!name.StartsWith("python",StringComparison.OrdinalIgnoreCase)
                        && name.IndexOf("ComfyUI",StringComparison.OrdinalIgnoreCase)<0
                        && endpoint.Port!=8188) return null;
                    key=Tuple.Create(endpoint.Pid,endpoint.Port,process.StartTime.ToFileTimeUtc());
                    DateTime until;
                    if (skipUntil.TryGetValue(key,out until) && until>DateTime.UtcNow) return null;
                    if (!DesktopHost.SameUser(process)) return null;
                    var s=new Session {
                        listener=endpoint,pythonPath=process.MainModule.FileName,
                        record=new Record {port=endpoint.Port,childPid=endpoint.Pid,childStartTime=key.Item3.ToString()}
                    };
                    if (!s.OwnerMatches()) return null;
                    var stats=Decode<Stats>(s.Request("/system_stats",false,2000));
                    if (stats!=null && stats.system!=null && stats.devices!=null &&
                        !String.IsNullOrEmpty(stats.system.python_version) &&
                        (!String.IsNullOrEmpty(stats.system.comfyui_version) ||
                         !String.IsNullOrEmpty(stats.system.pytorch_version)))
                        return s.OwnerMatches()?s:null;
                }
            } catch (WebException ex) {
                if (ex.Response==null) return null;
                using (ex.Response) {
                    if (((HttpWebResponse)ex.Response).StatusCode!=HttpStatusCode.NotFound) return null;
                }
            }
            catch (IOException) {} catch (UnauthorizedAccessException) {}
            catch (System.ComponentModel.Win32Exception) {} catch (InvalidOperationException) {}
            catch (ArgumentException) {} catch (FormatException) {} catch (OverflowException) {}
            if (key!=null) skipUntil[key]=DateTime.UtcNow.AddMinutes(1);
            return null;
        }
    }

    internal static Session DetectLocal(Session[] managed,CancellationToken token,Func<Session[],Session> choose,LocalWatch watch) {
        // A dual-stack listener is one instance. Never guess between different builds.
        var owners=managed.ToDictionary(s=>s.Port,s=>DesktopHost.LoopbackListener(s.Port));
        var endpoints=DesktopHost.Listeners(false).Concat(DesktopHost.Listeners(true))
            .Where(p=>p.Pid>0 && (!owners.ContainsKey(p.Port) || owners[p.Port]!=p.Pid))
            .GroupBy(p=>new {p.Pid,p.Port}).Select(group=>group.First()).ToArray();
        var sessions=endpoints.AsParallel().WithDegreeOfParallelism(4).WithCancellation(token)
            .Select(watch.Probe).Where(s=>s!=null).ToList();
        sessions.AddRange(managed);
        if (sessions.Count<=1) return sessions.SingleOrDefault();
        if (choose==null) throw new InvalidOperationException(Copy.SeveralBuilds);
        var selected=choose(sessions.OrderBy(s=>s.Port).ToArray());
        if (selected==null || !sessions.Contains(selected)) throw new OperationCanceledException();
        selected.CheckOwner();
        return selected;
    }
    internal string DisplayName {
        get {return Address+"    "+(IsStandalone ? Path.GetDirectoryName(pythonPath) : "Comfy Desktop · "+build.name);}
    }

    static bool OnDisk(string path) {
        if (!LocalPath(path) || path.IndexOf(':',2)>=0) return false;
        var drive=new DriveInfo(Path.GetPathRoot(path));
        return drive.DriveType==DriveType.Fixed || drive.DriveType==DriveType.Removable;
    }
    static bool DirectPath(string path) {
        if (!OnDisk(path)) return false;
        for (var d=new DirectoryInfo(path);d!=null;d=d.Parent)
            if (d.Exists && (d.Attributes & FileAttributes.ReparsePoint)!=0) return false;
        return true;
    }
    static string[] Subfolders(string category) {
        if (category=="diffusion_models") return new[]{"diffusion_models","unet"};
        if (category=="text_encoders") return new[]{"text_encoders","clip"};
        return new[]{category};
    }
    static bool ComfyRoot(string dir) {
        return File.Exists(Path.Combine(dir,"main.py")) && File.Exists(Path.Combine(dir,"folder_paths.py"))
            && File.Exists(Path.Combine(dir,"nodes.py")) && Directory.Exists(Path.Combine(dir,"comfy"));
    }
    // Check the interpreter's location independently of the HTTP response. This
    // covers python_embeded, the common "python + ComfyUI" layout and venvs.
    bool BesideInterpreter(string models) {
        if (!Same(Path.GetFileName(models),"models")) return false;
        string code=Path.GetDirectoryName(models);
        if (!ComfyRoot(code)) return false;
        var dir=new FileInfo(pythonPath).Directory;
        for (int i=0;i<3 && dir!=null;i++,dir=dir.Parent) {
            if (Same(dir.FullName,code)) return true;
            if (dir.Parent!=null && Same(Path.Combine(dir.FullName,"ComfyUI"),code)) return true;
        }
        return false;
    }
    bool ContainsAll(string root) {
        return Search.All(pair=>Subfolders(pair.Key).Any(sub=>
            pair.Value.Any(p=>Same(p,Path.Combine(root,sub)))));
    }
    internal string Destination(string category) {
        if (!IsStandalone) return Path.Combine(Target,category);
        foreach (string sub in Subfolders(category)) {
            string path=Path.Combine(Target,sub);
            if (Search[category].Any(p=>Same(p,path)) && DirectPath(path)) return path;
        }
        throw new IOException(Copy.LocalFolders);
    }
    void LocateLocal(Func<string> selectModels) {
        // Verify all three loader interfaces before touching any model folders.
        if (Target==null) ConfirmModels(false);
        Dictionary<string,string[]> paths=null;
        try { paths=Decode<Dictionary<string,string[]>>(Request("/internal/folder_paths")); }
        catch (WebException ex) {
            var response=ex.Response as HttpWebResponse;
            if (response==null || response.StatusCode!=HttpStatusCode.NotFound) throw;
            response.Dispose();
        }
        var previous=Target;
        Search=new Dictionary<string,string[]>();
        if (paths!=null) {
            foreach (var key in Package.Models.Select(m=>m.Category).Distinct()) {
                string[] dirs;
                foreach (var alias in Subfolders(key)) {
                    if (!paths.TryGetValue(alias,out dirs) || dirs==null) continue;
                    Search[key]=dirs.Where(OnDisk).Select(Normal).Distinct(StringComparer.OrdinalIgnoreCase).ToArray();
                    break;
                }
                if (!Search.ContainsKey(key) || Search[key].Length==0) throw new IOException(Copy.LocalFolders);
            }
        }
        if (previous!=null) {
            if (paths==null || !ContainsAll(previous)) throw new IOException(Copy.LocalFolders);
        } else {
            // Only auto-select a real ComfyUI installation whose three active
            // model categories agree. Other layouts need an explicit selection.
            if (paths!=null) {
                var roots=Search["vae"].Select(p=>Path.GetDirectoryName(p)).Where(LocalPath)
                    .Distinct(StringComparer.OrdinalIgnoreCase)
                    .Where(r=>DirectPath(r) && ContainsAll(r) && BesideInterpreter(r)).ToArray();
                if (roots.Length==1) Target=roots[0];
            }
            if (Target==null) {
                if (selectModels==null) throw new IOException(Copy.LocalFolders);
                string choice=selectModels();
                if (String.IsNullOrEmpty(choice)) throw new OperationCanceledException();
                if (!OnDisk(choice)) throw new IOException(Copy.LocalFolders);
                Target=Normal(choice);
                if (!DirectPath(Target) || !Directory.Exists(Target)) throw new IOException(Copy.LocalFolders);
                if (paths==null) {
                    // Older builds may not expose folder_paths. Never clean
                    // extracted originals without the full active search list.
                    manualPaths=true;
                    if (!Same(Path.GetFileName(Target),"models") ||
                        (!ComfyRoot(Path.GetDirectoryName(Target)) && !Directory.Exists(Path.Combine(Target,"vae"))))
                        throw new IOException(Copy.LocalFolders);
                    foreach (var key in Package.Models.Select(m=>m.Category).Distinct())
                        Search[key]=Subfolders(key).Select(sub=>Path.Combine(Target,sub)).ToArray();
                }
                if (!ContainsAll(Target)) throw new IOException(Copy.LocalFolders);
            }
        }
        foreach (var category in Search.Keys) Destination(category);
        CheckOwner();
    }
}
