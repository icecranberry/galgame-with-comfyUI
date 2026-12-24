using System;
using System.Threading;
using System.Diagnostics;

static class GemmaWatch {
    static void Main(string[] args){
        try{
            if(args.Length<1)return;
            var stamp=args[0];
            using(var manager=Safety.Match(stamp,"GemmaManager.exe")){
                if(manager==null)return;
                bool first;
                using(var once=new Mutex(true,Safety.Prefix+"Watch."+stamp,out first))
                using(var stop=Safety.StopSignal())
                using(var planned=EventWaitHandle.OpenExisting(Safety.Prefix+"Exit."+stamp)){
                    if(!first||stop.WaitOne(0))return;
                    Safety.Write("watch",Safety.Stamp());
                    while(!manager.WaitForExit(500))if(stop.WaitOne(0))return;
                    if(stop.WaitOne(0)||planned.WaitOne(0)||Safety.ShuttingDown ||
                       Safety.Read("manager","")!=stamp||Safety.Reason!="")return;
                    if(!Safety.Retry("管理器意外退出"))return;
                    var until=Safety.Deadline();
                    while(DateTime.UtcNow<until){
                        if(stop.WaitOne(300)||planned.WaitOne(0)||Safety.Reason!=""||
                           Safety.Read("manager","")!=stamp)return;
                    }
                    if(!stop.WaitOne(0)&&!planned.WaitOne(0)&&!Safety.ShuttingDown &&
                       Safety.Reason=="" && Safety.Read("manager","")==stamp)
                        Safety.Start("GemmaManager.exe","--recover "+stamp+(Array.IndexOf(args,"--login")>=0?" --login":""));
                }
            }
        }catch(Exception e){Safety.Log("监视停止 "+e.Message);}
    }
}
