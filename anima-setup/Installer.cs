using System;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Threading;
using System.Web.Script.Serialization;

sealed class Installer {
    internal enum Activity { Working, Waiting, Manual, BuildFailed, Launch, Wizard, Detecting }
    internal enum Step { Desktop, Copying, Confirming, Finalizing }
    internal volatile Step Phase;
    // Only expose the session that actually passed the model checks, after any restart.
    internal string Address {get; private set;}
    internal Func<string> SelectModels;
    internal Func<Session[],Session> SelectSession;
    readonly Session.LocalWatch localWatch=new Session.LocalWatch();
    readonly object finishLock=new object();
    readonly CancellationToken token;
    readonly Action<string,string,int,Activity> status;
    internal Installer(Action<string,string,int,Activity> progress, CancellationToken cancel) {
        status=progress; token=cancel;
    }
    void Pause() {
        if (token.WaitHandle.WaitOne(1800)) token.ThrowIfCancellationRequested();
    }
    internal bool StopBeforeCleanup(CancellationTokenSource source) {
        lock (finishLock) {
            if (Phase==Step.Finalizing) return false;
            source.Cancel();
            return true;
        }
    }
    void BeginFinalizing() {
        lock (finishLock) {
            token.ThrowIfCancellationRequested();
            Phase=Step.Finalizing;
        }
    }
    string SetupDesktop(Package pack) {
        string folder = Path.Combine(Path.GetTempPath(),"Linshe-Anima-"+Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(folder);
        var setup=Package.All[0];
        string file=Path.Combine(folder,setup.FileName);
        try {
            Package.CheckSpace(folder,setup.Size);
            pack.Stage(setup,file);
            using (File.OpenRead(file)) {
                DesktopHost.CheckPublisher(file);
                pack.Progress(Copy.KeepOpen,Copy.WizardHint,-1,Activity.Wizard);
                // Leave EULA, installation drive, hardware, and telemetry choices to the official wizard.
                using (var p=Process.Start(new ProcessStartInfo(file){UseShellExecute=true, WorkingDirectory=folder})) {
                    DateTime end=DateTime.UtcNow.AddMinutes(60);
                    while (DateTime.UtcNow<end) {
                        Pause();
                        string exe=DesktopHost.FindDesktop();
                        if (exe!=null && (p==null || p.HasExited)) return exe;
                        if (p!=null && p.HasExited && p.ExitCode!=0 && exe==null)
                            throw new IOException(Copy.WizardCancelled);
                    }
                    throw new IOException(Copy.NoDesktop);
                }
            }
        } finally {
            try { File.Delete(file); Directory.Delete(folder); }
            catch (IOException) {} catch (UnauthorizedAccessException) {}
        }
    }
    // Only a live Desktop installing/updating a local build suspends the initial
    // deadline. After the build, allow a full hour for launch and recovery.
    internal static bool TimedOut(bool restarting, bool building, TimeSpan elapsed) {
        return restarting ? elapsed>=TimeSpan.FromMinutes(6)
                          : !building && elapsed>=TimeSpan.FromHours(1);
    }
    Session WaitForSession(Package pack, string desktop, Session old=null) {
        var timeout=Stopwatch.StartNew();
        var starting=new Stopwatch();
        var localCheck=Stopwatch.StartNew();
        var watch=new Session.BuildWatch();
        while (true) {
            token.ThrowIfCancellationRequested();
            Session.Stage stage;
            var managed=Session.Find(desktop, out stage, old==null?null:old.Id,watch);
            Session s=null;
            if (old!=null) s=managed.FirstOrDefault(item=>item.Pid!=old.Pid);
            else if (managed.Length>0 || localCheck.Elapsed.TotalSeconds>=5) {
                s=Session.DetectLocal(managed,token,SelectSession,localWatch);
                localCheck.Restart();
            }
            if (s!=null) return s;
            bool open=old!=null || IsOpen(desktop);
            bool building=old==null && open && watch.Installing && stage!=Session.Stage.Check;
            if (TimedOut(old!=null,building,timeout.Elapsed))
                throw new IOException(old==null ? Copy.MissingInstance : Copy.RestartTimeout);
            if (building) timeout.Reset();
            else timeout.Start();
            if (old!=null)
                pack.Progress(Copy.Restarting,String.Format(Copy.RestartHint, old.Name),-1,Activity.Waiting);
            else {
                if (stage==Session.Stage.Starting) starting.Start();
                else starting.Reset();
                if (!open)
                    pack.Progress(Copy.OpenDesktop,Copy.OpenDesktopHint,-1,Activity.Manual);
                else if (stage==Session.Stage.Create)
                    pack.Progress(Copy.NewBuild,Copy.NewBuildHint,-1,Activity.Manual);
                else if (stage==Session.Stage.Installing)
                    pack.Progress(Copy.BuildInstalling,Copy.BuildInstallingHint,-1,Activity.Waiting);
                else if (stage==Session.Stage.Launch)
                    pack.Progress(Copy.LaunchBuild,Copy.LaunchBuildHint,-1,Activity.Launch);
                else if (stage==Session.Stage.Failed)
                    pack.Progress(Copy.BuildFailed,Copy.BuildFailedHint,-1,Activity.BuildFailed);
                else if (stage==Session.Stage.Starting && starting.Elapsed.TotalSeconds<90)
                    pack.Progress(Copy.Starting,Copy.StartHint,-1,Activity.Waiting);
                else
                    pack.Progress(Copy.CheckBuild,Copy.CheckBuildHint,-1,Activity.Manual);
            }
            Pause();
        }
    }
    Session FindEngine(Package pack,out string path) {
        pack.Progress(Copy.Checking,Copy.SkipExisting,-1,Activity.Detecting);
        path=DesktopHost.FindDesktop();
        Session.Stage stage;
        var managed=path!=null && IsOpen(path)?Session.Find(path,out stage):new Session[0];
        var session=Session.DetectLocal(managed,token,SelectSession,localWatch);
        if (session!=null) {
            if (!session.IsStandalone) DesktopHost.CheckPublisher(path);
            return session;
        }
        // First-time users go straight to the official wizard. No second start button.
        token.ThrowIfCancellationRequested();
        pack.Progress(Copy.DesktopCheck,Copy.LocalStart,-1);
        bool fresh=path==null;
        if (fresh) path=SetupDesktop(pack);
        DesktopHost.CheckPublisher(path);
        if (fresh) Pause();
        if (!IsOpen(path)) {
            pack.Progress(Copy.Opening,Copy.LocalStart,-1);
            using (Process.Start(new ProcessStartInfo(path){UseShellExecute=true,WorkingDirectory=Path.GetDirectoryName(path)})) {}
        }
        return WaitForSession(pack,path);
    }
    // The installer and launcher may be in unrelated folders. Publish only a
    // verified loopback endpoint, never a launcher path or project configuration.
    internal static void SaveEndpoint(string directory,string address,string models) {
        Directory.CreateDirectory(directory);
        string file=Path.Combine(directory,"comfyui.json");
        string id=Guid.NewGuid().ToString("N");
        string temp=Path.Combine(directory,id+".tmp");
        try {
            string data=new JavaScriptSerializer().Serialize(new {version=1,id=id,url=address,models=models});
            using (var stream=new FileStream(temp,FileMode.CreateNew,FileAccess.Write,FileShare.None))
            using (var writer=new StreamWriter(stream)) {
                writer.Write(data);
                writer.Flush();
                stream.Flush(true);
            }
            if (File.Exists(file)) File.Replace(temp,file,null);
            else File.Move(temp,file);
        } finally {if (File.Exists(temp)) File.Delete(temp);}
    }
    internal string Run() {
        using (var pack=new Package(status,token)) {
            string path;
            var session=FindEngine(pack,out path);
            Phase=Step.Copying;
            pack.Progress(session.IsStandalone?Copy.LocalFound:Copy.Locating,session.Name,-1);
            session.Locate(SelectModels);
            pack.Progress(Copy.Located,session.Target,-1);
            int count=pack.Install(session);
            Phase=Step.Confirming;
            if (count>0 && !session.IsStandalone) {
                try {
                    session.Restart(pack,token);
                    session=WaitForSession(pack,path,session);
                } catch (IOException ex) { throw new IOException(String.Format(Copy.Written, count, ex.Message)); }
            }
            pack.Progress(Copy.CheckingModels,session.Name,-1);
            session.ConfirmModels();
            string cleanup="";
            // After a Desktop restart the verified session can have a new port and library.
            if (session.Target==null || (pack.HasCopies && session.CanClean)) session.Locate();
            if (pack.HasCopies && session.CanClean) {
                cleanup=pack.CleanCopies(session.Search,delegate {session.CheckOwner();BeginFinalizing();});
            }
            pack.Progress(Copy.SavingAddress,session.Address,-1);
            session.CheckOwner();
            BeginFinalizing();
            string local=Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
            try {
                if (String.IsNullOrEmpty(local)) throw new IOException();
                SaveEndpoint(Path.Combine(local,"Linshe"),session.Address,session.Target);
            } catch (IOException ex) {throw new IOException(Copy.AddressError,ex);}
            catch (UnauthorizedAccessException ex) {throw new IOException(Copy.AddressError,ex);}
            Address=session.Address;
            return Copy.AllReady + cleanup;
        }
    }
    static bool IsOpen(string path) {
        foreach (var p in Process.GetProcessesByName("Comfy Desktop")) {
            using (p) {
                try { if (String.Equals(p.MainModule.FileName,path,StringComparison.OrdinalIgnoreCase)) return true; }
                catch (System.ComponentModel.Win32Exception) {} catch (InvalidOperationException) {}
            }
        }
        return false;
    }
}
