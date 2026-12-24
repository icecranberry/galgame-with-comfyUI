using System;
using System.Diagnostics;
using System.IO;

static class EmergencyStop {
    static void Attempt(Action action){
        try{action();}catch(Exception e){Environment.ExitCode=1;Safety.Log(e.Message);}
    }
    static void Stop(string stamp,string file){
        using(var p=Safety.Match(stamp,file)){
            if(p==null)return;
            if(!p.WaitForExit(3000)){
                // Only a verified process from this directory. Closing the tray drops its private Job handle.
                p.Kill();
                if(!p.WaitForExit(3000))throw new IOException(file+" 仍未退出");
            }
        }
    }
    static void Main(){
        try{
            using(var stop=Safety.StopSignal()){
                stop.Set();
                Attempt(()=>Safety.Pause("已紧急停止，手动恢复前禁止加载"));
                Attempt(Safety.DisableLogin);
                Attempt(()=>Stop(Safety.Read("watch",""),"GemmaWatch.exe"));
                Attempt(()=>Stop(Safety.Read("manager",""),"GemmaManager.exe"));
                Safety.Log(Environment.ExitCode==0?"紧急停止完成":"部分操作未完成，请核对日志");
            }
        }catch(Exception e){Safety.Log(e.Message);Environment.ExitCode=1;}
    }
}
