using System;
using System.IO;
using System.Diagnostics;
using System.Text;
using System.Threading;
using System.Security.Cryptography;
using System.Globalization;
using System.Runtime.InteropServices;
using Microsoft.Win32;

// No global process-name matching. The portable directory owns all state.
internal static class Safety {
    internal static readonly string Root = AppDomain.CurrentDomain.BaseDirectory;
    internal static readonly string Dir = Path.Combine(Root,"state");
    internal static readonly string Prefix = @"Local\Linshe.Gemma.Portable."+Id()+".";
    internal const string RunKey=@"Software\Microsoft\Windows\CurrentVersion\Run";
    internal static string RunName { get { return "LinsheGemmaPortable-"+Id(); } }
    internal static string RunValue { get { return "\""+Path.Combine(Root,"GemmaManager.exe")+"\" --login"; } }
    internal static string FileAt(string name){return Path.Combine(Dir,name);}
    static string Id(){
        using(var hash=SHA256.Create())
            return BitConverter.ToString(hash.ComputeHash(Encoding.UTF8.GetBytes(Root.ToUpperInvariant())),0,10).Replace("-","");
    }
    internal static void Log(string message){
        try{
            var path=Path.Combine(Root,"logs");
            Directory.CreateDirectory(path);
            string file=Path.Combine(path,AppDomain.CurrentDomain.FriendlyName+".log");
            if(File.Exists(file)&&new FileInfo(file).Length>1048576){
                File.Delete(file+".old"); File.Move(file,file+".old");
            }
            File.AppendAllText(file,DateTime.Now.ToString("s")+" "+message+Environment.NewLine);
        }catch{}
    }
    internal static void Write(string name,string value){
        Directory.CreateDirectory(Dir);
        string path=FileAt(name), tmp=path+"."+Guid.NewGuid().ToString("N");
        File.WriteAllText(tmp,value);
        if(File.Exists(path)) File.Replace(tmp,path,null);
        else File.Move(tmp,path);
    }
    internal static string Read(string name,string fallback){
        try{return File.ReadAllText(FileAt(name));}
        catch(FileNotFoundException){return fallback;}
    }
    internal static void Locked(Action change){
        using(var m=new Mutex(false,Prefix+"State")){
            try{if(!m.WaitOne(3000))throw new IOException("状态锁超时");}
            catch(AbandonedMutexException){}
            try{change();}finally{m.ReleaseMutex();}
        }
    }
    internal static string Reason { get {return Read("pause.txt","");} }
    internal static void Pause(string reason){
        Locked(()=>Write("pause.txt",reason));
        Log(reason);
    }
    internal static void Resume(){
        Locked(()=>{
            Write("retry","0 0");
            File.Delete(FileAt("pause.txt"));
        });
    }
    internal static void DisableLogin(){
        using(var key=Registry.CurrentUser.OpenSubKey(RunKey,true)){
            if(key!=null && (key.GetValue(RunName) as string)==RunValue)key.DeleteValue(RunName,false);
        }
    }
    // A reservation is persisted BEFORE any relaunch, shared by the tray and its observer.
    internal static DateTime Deadline(){
        var s=Read("retry","0 0").Split(' ');
        if(s.Length!=2 || int.Parse(s[0])<0 || int.Parse(s[0])>3)throw new InvalidDataException("重试记录异常");
        return new DateTime(long.Parse(s[1]),DateTimeKind.Utc);
    }
    internal static bool Retry(string source){
        bool accepted=false;
        Locked(()=>{
            if(Reason!="")return;
            Deadline();
            int n=int.Parse(Read("retry","0 0").Split(' ')[0]);
            if(n>=3){
                Write("pause.txt","重试已达上限，请手动恢复");
                Log("三次重试均失败，停止自动恢复");
                return;
            }
            int delay=new[]{10,30,90}[n];
            Write("retry",(n+1)+" "+DateTime.UtcNow.AddSeconds(delay).Ticks);
            Log(source+"，第 "+(n+1)+" 次重试等待 "+delay+" 秒");
            accepted=true;
        });
        return accepted;
    }
    internal static void Stable(){
        Locked(()=>{if(Reason=="" && Read("retry","0 0")!="0 0")Write("retry","0 0");});
    }
    internal static string Stamp(){
        using(var me=Process.GetCurrentProcess())return me.Id+"-"+me.StartTime.ToUniversalTime().Ticks;
    }
    internal static Process Match(string stamp,string file){
        Process p=null;
        try{
            string[] s=stamp.Split('-');
            if(s.Length!=2)return null;
            p=Process.GetProcessById(int.Parse(s[0]));
            // Acquire and retain the original handle before validating the process.
            if(p.Handle!=IntPtr.Zero && !p.HasExited && p.StartTime.ToUniversalTime().Ticks==long.Parse(s[1])
                && String.Equals(p.MainModule.FileName,Path.Combine(Root,file),StringComparison.OrdinalIgnoreCase))return p;
        }catch{}
        if(p!=null)p.Dispose();
        return null;
    }
    [DllImport("user32.dll")] static extern int GetSystemMetrics(int n);
    internal static bool ShuttingDown {get{return GetSystemMetrics(0x2000)!=0;}}
    internal static void Start(string file,string args){
        var psi=new ProcessStartInfo(Path.Combine(Root,file),args);
        psi.WorkingDirectory=Root;psi.UseShellExecute=false;psi.CreateNoWindow=true;
        using(var child=Process.Start(psi))Log(file+" PID "+child.Id);
    }
    internal static EventWaitHandle StopSignal(){
        return new EventWaitHandle(false,EventResetMode.ManualReset,Prefix+"Emergency");
    }
}
