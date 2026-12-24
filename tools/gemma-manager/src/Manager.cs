using System;
using System.IO;
using System.Text;
using System.Windows.Forms;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Diagnostics;
using System.Linq;
using System.Collections.Generic;
using System.Management;
using System.Runtime.InteropServices;
using System.Threading;
using System.Net;
using System.Net.NetworkInformation;
using System.Web.Script.Serialization;
using Microsoft.Win32;


public sealed class Game {
    public string Name,Path;
}
public sealed class Settings {
    public string Terminal,Python;
    public Game[] Games;
    public int Port,ComfyPort,ImageControlPort;
    public bool WatchEnabled,AutoRetry;
}
sealed class Manager : ApplicationContext {
    static readonly string Root=Safety.Root;
    static readonly string LogDir=Path.Combine(Root,"logs");
    static readonly string Config=Path.Combine(Root,"config.json");
    static readonly JavaScriptSerializer Serializer=new JavaScriptSerializer();
    static void Log(string s){Safety.Log(s);}
    static EventWaitHandle planned,emergency,resumeRequest;
    static bool login;
    static void SetPause(string reason){
        Safety.Pause(reason);
        planned.Set();
    }
    [DllImport("kernel32.dll")] static extern uint SetErrorMode(uint mode);
    [STAThread] static void Main(string[] args){
        try{
            SetErrorMode(0x8003);
            Directory.CreateDirectory(Safety.Dir);
            if(args.Contains("--pause")){Safety.Pause("已手动暂停");return;}
            bool first;
            using(var single=new Mutex(true,Safety.Prefix+"Manager",out first)){
                if(!first){
                    if(args.Contains("--resume"))using(var ev=EventWaitHandle.OpenExisting(Safety.Prefix+"Resume"))ev.Set();
                    return;
                }
                using(emergency=Safety.StopSignal()){
                    if(emergency.WaitOne(0))return;
                    login=args.Contains("--login");
                    int i=Array.IndexOf(args,"--recover");
                    if(i>=0 && (args.Length<=i+1||Safety.Read("manager","")!=args[i+1]||Safety.Reason!=""))return;
                    if(login&&Safety.Reason!="")return;
                    if(args.Contains("--resume"))Safety.Resume();
                    string stamp=Safety.Stamp();
                    Safety.Write("manager",stamp);
                    using(planned=new EventWaitHandle(false,EventResetMode.ManualReset,Safety.Prefix+"Exit."+stamp))
                    using(resumeRequest=new EventWaitHandle(false,EventResetMode.AutoReset,Safety.Prefix+"Resume")){
                        try{
                            Application.EnableVisualStyles();
                            Application.SetCompatibleTextRenderingDefault(false);
                            Application.ThreadException+=(s,e)=>{Log(e.Exception.Message);planned.Set();Application.Exit();};
                            using(var app=new Manager(login?LoginTime():DateTime.MinValue)){
                                if(app.cfg.WatchEnabled)Safety.Start("GemmaWatch.exe",stamp+(login?" --login":""));
                                Application.Run(app);
                            }
                        }finally{planned.Set();}
                    }
                }
            }
        }catch(Exception e){Log("管理器停止 "+e.Message);}
    }
    // WTSINFOW for the current Windows session. Run entries may start well after logon.
    [StructLayout(LayoutKind.Sequential,CharSet=CharSet.Unicode)]
    struct SessionInfo {
        public int state,sessionId,inBytes,outBytes,inFrames,outFrames,inCompressed,outCompressed;
        [MarshalAs(UnmanagedType.ByValTStr,SizeConst=32)] public string station;
        [MarshalAs(UnmanagedType.ByValTStr,SizeConst=17)] public string domain;
        [MarshalAs(UnmanagedType.ByValTStr,SizeConst=21)] public string user;
        public long connect,disconnect,lastInput,logon,current;
    }
    [DllImport("wtsapi32.dll",CharSet=CharSet.Unicode)]
    static extern bool WTSQuerySessionInformation(IntPtr server,int session,int infoClass,out IntPtr data,out int size);
    [DllImport("wtsapi32.dll")] static extern void WTSFreeMemory(IntPtr data);
    static DateTime LoginTime(){
        const int CurrentSession=-1, WTSSessionInfo=24;
        IntPtr data;int size;
        if(WTSQuerySessionInformation(IntPtr.Zero,CurrentSession,WTSSessionInfo,out data,out size)){
            try{
                if(size>=Marshal.SizeOf(typeof(SessionInfo))){
                    var info=(SessionInfo)Marshal.PtrToStructure(data,typeof(SessionInfo));
                    if(info.logon>0&&info.logon<=Time.ToFileTimeUtc())return DateTime.FromFileTimeUtc(info.logon);
                }
            }finally{WTSFreeMemory(data);}
        }
        Log("无法读取登录时间，从管理器启动时开始计时");
        return Time;
    }
    [DllImport("user32.dll")] static extern bool DestroyIcon(IntPtr icon);
    [DllImport("kernel32.dll",SetLastError=true)] static extern IntPtr OpenProcess(uint access,bool inherit,int id);
    [DllImport("kernel32.dll",CharSet=CharSet.Unicode)] static extern bool QueryFullProcessImageName(IntPtr h,int flags,StringBuilder name,ref int size);
    [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr handle);
    static string ImagePath(int pid){
        IntPtr h=OpenProcess(0x1000,false,pid);
        if(h==IntPtr.Zero)return null;
        try{int n=1024;var buf=new StringBuilder(n);return QueryFullProcessImageName(h,0,buf,ref n)?buf.ToString():null;}
        finally{CloseHandle(h);}
    }
    static Icon Mark(Color color){
        using(var b=new Bitmap(32,32)){
            using(var g=Graphics.FromImage(b)){
                g.SmoothingMode=SmoothingMode.AntiAlias;
                using(var brush=new SolidBrush(color))g.FillEllipse(brush,1,1,30,30);
                using(var pen=new Pen(Color.White,3.1f)){
                    pen.StartCap=LineCap.Round;pen.EndCap=LineCap.Round;
                    g.DrawArc(pen,8,8,16,16,0,309);g.DrawLine(pen,16,16,24,16);
                }
            }
            var h=b.GetHicon();
            try{using(var i=Icon.FromHandle(h))return (Icon)i.Clone();}finally{DestroyIcon(h);}
        }
    }
    readonly Icon[] icons=new[]{Mark(Color.SeaGreen),Mark(Color.Goldenrod),Mark(Color.RoyalBlue),Mark(Color.DarkOrange),Mark(Color.SlateGray),Mark(Color.Firebrick)};
    readonly Control ui=new Control();
    readonly NotifyIcon tray=new NotifyIcon();
    readonly ContextMenuStrip menu=new ContextMenuStrip();
    readonly System.Windows.Forms.Timer tick=new System.Windows.Forms.Timer();
    readonly List<ManagementEventWatcher> watchers=new List<ManagementEventWatcher>();
    ToolStripMenuItem status,automatic,now,pause,autostart;
    Settings cfg;
    string game="",lastText="";
    int lastState=-1;
    bool closing,ready,checking,cleared,queueChecking,queueReady;
    volatile OwnedServer server;
    ImageControl control;
    DateTime imageHold;
    DateTime loginReadyAt,resumeAt,started,nextPoll,nextHealth,lastHealthy,healthySince,nextQueue;
    static DateTime Time{get{return DateTime.UtcNow;}}
    ToolStripMenuItem Item(string text,Action click){
        var i=new ToolStripMenuItem(text);menu.Items.Add(i);
        if(click!=null)i.Click+=(s,e)=>click();else i.Enabled=false;
        return i;
    }
    Manager(DateTime loginTime){
        if(loginTime!=DateTime.MinValue)loginReadyAt=loginTime.AddMinutes(5);
        Directory.CreateDirectory(LogDir);
        cfg=Serializer.Deserialize<Settings>(File.ReadAllText(Config));
        if(cfg.Games==null||cfg.Port<1024||cfg.Port>65535||cfg.ComfyPort<0||cfg.ComfyPort>65535||
            cfg.Games.Any(g=>!Path.IsPathRooted(g.Path)||!g.Path.EndsWith(".exe",StringComparison.OrdinalIgnoreCase)))
            throw new InvalidDataException("config.json 格式错误，请重新配置");
        var handle=ui.Handle;
        resumeAt=new DateTime(long.Parse(Safety.Read("cooldown","0")),DateTimeKind.Utc);
        status=Item("正在检查游戏",null);menu.Items.Add(new ToolStripSeparator());
        automatic=Item("恢复自动管理",()=>Resume(false));
        now=Item("立即加载",()=>Resume(true));
        pause=Item("暂停并卸载",()=>{SetPause("已手动暂停");Update();});
        menu.Items.Add(new ToolStripSeparator());
        autostart=Item("登录时启动",()=>{
            using(var r=Registry.CurrentUser.CreateSubKey(Safety.RunKey)){
                var old=r.GetValue(Safety.RunName) as string;
                if(old==Safety.RunValue)Safety.DisableLogin();
                else if(old==null&&Safety.Reason=="")r.SetValue(Safety.RunName,Safety.RunValue);
                else Log("暂停中或启动项已被占用，未更改");
            }
        });
        Item("查看资源方案",()=>Open(Path.Combine(Safety.Dir,"plan.json")));
        Item("编辑配置与游戏列表（重启生效）",()=>Open(Config));
        Item("打开日志目录",()=>Process.Start("explorer.exe","\""+LogDir+"\""));
        Item("紧急停止并取消自启",()=>Safety.Start("EmergencyStop.exe",""));
        menu.Items.Add(new ToolStripSeparator());
        Item("退出并卸载",()=>ExitThread());
        menu.Opening+=(s,e)=>{
            using(var r=Registry.CurrentUser.OpenSubKey(Safety.RunKey))
                autostart.Checked=r!=null&&(r.GetValue(Safety.RunName) as string)==Safety.RunValue;
        };
        tray.ContextMenuStrip=menu;tray.Icon=icons[4];tray.Text="Gemma · 通用版";tray.Visible=true;
        Log("通用版启动 · 游戏 "+cfg.Games.Length+" 个 · 端口 "+cfg.Port);
        if(cfg.Games.Length>0){Watch("Win32_ProcessStartTrace");Watch("Win32_ProcessStopTrace");}
        if(cfg.ImageControlPort!=0){
            if(cfg.ComfyPort!=8188||cfg.ImageControlPort<1024||cfg.ImageControlPort==cfg.Port)
                throw new InvalidDataException("生图控制端口无效");
            control=new ImageControl(cfg.ImageControlPort,PrepareImage);
        }
        Scan();
        tick.Interval=500;tick.Tick+=(s,e)=>{
            if(emergency.WaitOne(0)||Safety.ShuttingDown){ExitThread();return;}
            if(resumeRequest.WaitOne(0))Resume(false);
            if(Time>=nextPoll)Scan();
            Update();
        };tick.Start();
    }
    void Open(string path){
        if(File.Exists(path))Process.Start(Path.Combine(Environment.SystemDirectory,"notepad.exe"),"\""+path+"\"");
        else Log("尚无资源方案，先运行配置预检");
    }
    void Resume(bool immediate){
        if(emergency.WaitOne(0))return;
        Safety.Resume();planned.Reset();Scan();
        if(immediate && game==""){resumeAt=loginReadyAt=DateTime.MinValue;SaveTime();}
        nextQueue=Time;Update();
    }
    void Watch(string type){
        ManagementEventWatcher w=null;
        try{
            string query="SELECT * FROM "+type+" WHERE "+string.Join(" OR ",cfg.Games.Select(g=>"ProcessName='"+Path.GetFileName(g.Path).Replace("'","\\'")+"'"));
            w=new ManagementEventWatcher(query);
            w.EventArrived+=(s,e)=>{
                try{
                    string name=e.NewEvent["ProcessName"].ToString();int pid=Convert.ToInt32(e.NewEvent["ProcessID"]);
                    ui.BeginInvoke((Action)(()=>{if(closing)return;Log(type+" "+name+" PID "+pid);Scan();Update();}));
                }catch(Exception ex){if(!closing)Log(ex.Message);}
            };
            w.Start();watchers.Add(w);Log(type+" 已启用");
        }catch(Exception e){if(w!=null)w.Dispose();Log(type+" 无法启用，保留轮询 · "+e.Message);}
    }
    void SaveTime(){
        Safety.Write("cooldown",resumeAt.Ticks.ToString());
    }
    void Scan(){
        nextPoll=Time.AddSeconds(5);
        try{
            var matched=new HashSet<string>();
            foreach(var pair in cfg.Games){
                foreach(var p in Process.GetProcessesByName(Path.GetFileNameWithoutExtension(pair.Path)))using(p){
                    string path=ImagePath(p.Id);
                    // Some protected games deny image queries to a non-admin tray. In that
                    // case err on the side of releasing VRAM for an exact allowlisted name.
                    if(path==null||String.Equals(path,pair.Path,StringComparison.OrdinalIgnoreCase))matched.Add(pair.Name);
                }
            }
            string found=string.Join("、",matched.OrderBy(x=>x));
            if(found==game)return;
            game=found;
            if(game.Length>0){
                Stop("进入游戏 · "+game);resumeAt=DateTime.MinValue;queueReady=false;
                Log("检测到游戏 · "+game);
            }else{
                resumeAt=Time.AddSeconds(300);
                Log("全部游戏已退出 · "+resumeAt.ToLocalTime().ToString("HH:mm:ss")+" 后恢复");
            }
            SaveTime();
        }catch(Exception ex){Log("检测异常 · "+ex.Message);Stop("等待重新检测");SetPause("游戏检测异常");}
    }
    void Show(int color,string message){
        if(lastState==color&&lastText==message)return;
        if(lastState!=color)Log(message);
        lastState=color;lastText=message;
        tray.Icon=icons[color];status.Text=message;
        var tip="Gemma · "+message;tray.Text=tip.Substring(0,Math.Min(63,tip.Length));
        bool paused=Safety.Reason!="";automatic.Checked=!paused;pause.Checked=paused;
        now.Enabled=game.Length==0&&server==null;
    }
    void Stop(string reason){
        if(server==null)return;
        var pid=server.Pid;
        server.Dispose();server=null;ready=false;queueReady=false;
        try{File.Delete(Safety.FileAt("engine.runtime.json"));}catch(IOException){Log("运行配置暂时被占用");}
        Log("已关闭专属任务对象 PID "+pid+" · "+reason);
    }
    // Only the host's pre-submit notification may interrupt an idle owned server.
    // Keep the GUI thread free during the status probe. A stale result grants nothing.
    bool PrepareImage(){
        var target=server;
        if(target!=null&&!ImageControl.Idle(cfg.Port))return false;
        return (bool)ui.Invoke((Func<bool>)(()=>{
            if(closing||target!=server)return false;
            if(target!=null){
                if(!ready||target.Exited)return false;
                Stop("为生图释放显存");
            }
            imageHold=Time.AddSeconds(15);
            queueReady=false; nextQueue=imageHold;
            return true;
        }));
    }
    void CheckHealth(){
        if(checking||server==null||Time<nextHealth)return;
        checking=true;
        nextHealth=Time.AddSeconds(ready?10:2);
        var target=server;
        ThreadPool.QueueUserWorkItem(_=>{
            bool ok=false;
            try{
                var r=(HttpWebRequest)WebRequest.Create("http://127.0.0.1:"+cfg.Port+"/health");
                r.Proxy=null;r.AllowAutoRedirect=false;r.Timeout=1800;r.ReadWriteTimeout=1800;
                using(var resp=r.GetResponse())using(var sr=new StreamReader(resp.GetResponseStream())){
                    var info=new JavaScriptSerializer().Deserialize<Dictionary<string,object>>(sr.ReadToEnd());
                    ok=Convert.ToBoolean(info["loaded"])&&!Convert.ToBoolean(info["images"])&&Convert.ToString(info["service"])=="strata";
                }
            }catch{}
            try{ui.BeginInvoke((Action)(()=>{
                checking=false;
                if(target!=server||!ok)return;
                if(!ready||(Time-lastHealthy).TotalSeconds>25)healthySince=Time;
                lastHealthy=Time;ready=true;
                if(!cleared&&(Time-healthySince).TotalMinutes>=5){Safety.Stable();cleared=true;}
            }));}catch(InvalidOperationException){}
        });
    }

    // Never release ComfyUI models automatically. A missing local server is idle;
    // a timeout or an unrecognizable queue never grants permission to load.
    int queueFaults;
    bool CanLoad(){
        if(cfg.ComfyPort==0||queueReady)return true;
        if(queueChecking||Time<nextQueue)return false;
        // Windows may take longer than the HTTP timeout to report a refused loopback connection.
        if(!IPGlobalProperties.GetIPGlobalProperties().GetActiveTcpListeners().Any(ep=>ep.Port==cfg.ComfyPort))
            return true;
        queueChecking=true;
        ThreadPool.QueueUserWorkItem(_=>{
            bool idle=false,known=false;
            try{
                var r=(HttpWebRequest)WebRequest.Create("http://127.0.0.1:"+cfg.ComfyPort+"/prompt");
                r.Proxy=null;r.AllowAutoRedirect=false;r.Timeout=1800;r.ReadWriteTimeout=1800;
                using(var resp=r.GetResponse())using(var sr=new StreamReader(resp.GetResponseStream())){
                    var info=new JavaScriptSerializer().Deserialize<Dictionary<string,object>>(sr.ReadToEnd());
                    var count=((Dictionary<string,object>)info["exec_info"])["queue_remaining"];
                    known=count is int;
                    idle=known&&(int)count==0;
                }
            }catch(WebException ex){
                var inner=ex.InnerException as System.Net.Sockets.SocketException;
                if(inner!=null&&inner.SocketErrorCode==System.Net.Sockets.SocketError.ConnectionRefused)known=idle=true;
            }catch{}
            try{ui.BeginInvoke((Action)(()=>{
                queueChecking=false;queueReady=idle&&game==""&&Safety.Reason==""&&Time>=imageHold;
                nextQueue=Time.AddSeconds(5);
                if(known)queueFaults=0;
                else if(++queueFaults>=3){queueFaults=0;SetPause("无法确认生图队列，请检查配置");}
            }));}catch(InvalidOperationException){}
        });
        return false;
    }
    void Update(){
        if(closing||emergency.WaitOne(0))return;
        string reason=Safety.Reason;
        if(reason!=""){Stop(reason);Show(4,reason);return;}
        if(game!=""){Show(2,"游戏中 · "+game+" · 未加载");return;}
        if(Time<imageHold){Show(3,"等待生图提交");return;}
        if(Time<resumeAt){Show(3,"等待恢复 · "+(resumeAt-Time).ToString(@"mm\:ss"));return;}
        if(Time<loginReadyAt){Show(3,"登录后等待 · "+(loginReadyAt-Time).ToString(@"mm\:ss"));return;}
        if(server!=null&&server.Exited){
            uint code=server.ExitCode;
            bool wasReady=ready;
            Stop("推理服务退出 "+code);
            if(code==75)SetPause("显存或内存不足，查看资源方案");
            else if(code==78||!wasReady)SetPause("启动失败，请查看日志");
            else if(code==0||!cfg.AutoRetry)SetPause("服务已停止，等待手动恢复");
            else Safety.Retry("模型意外退出");
            return;
        }
        if(server==null){
            DateTime retry=Safety.Deadline();
            if(Time<retry){Show(3,"重试倒计时 · "+(retry-Time).ToString(@"mm\:ss"));return;}
            if(!CanLoad()){Show(3,"等待生图队列空闲");return;}
            queueReady=false;
            try{
                if(IPGlobalProperties.GetIPGlobalProperties().GetActiveTcpListeners().Any(ep=>ep.Port==cfg.Port)){
                    SetPause("端口 "+cfg.Port+" 已占用，未接管");return;
                }
                Scan();
                if(game!=""||Time<resumeAt||Safety.Reason!=""||emergency.WaitOne(0))return;
                server=new OwnedServer(cfg.Python,Path.Combine(Root,@"src\launch.py"),cfg.Terminal);
                Log("启动 PolyStrata · PID "+server.Pid);
                started=Time;nextHealth=Time;ready=cleared=false;
            }catch(Exception e){Log(e.Message);SetPause("启动失败，检查本机配置");return;}
        }
        CheckHealth();
        if(!ready&&(Time-started).TotalMinutes>10){Stop("启动超时");SetPause("长时间未就绪，请查看日志");return;}
        if(!ready)Show(1,"正在加载模型");
        else if((Time-lastHealthy).TotalSeconds>45)Show(5,"服务暂未响应 · 检查日志");
        else Show(0,"运行中 · 127.0.0.1:"+cfg.Port);
    }
    protected override void ExitThreadCore(){
        Cleanup();base.ExitThreadCore();
    }
    void Cleanup(){
        if(closing)return;closing=true;planned.Set();tick.Stop();Stop("管理器退出");
        if(control!=null)control.Dispose();
        tray.Visible=false;
        foreach(var w in watchers)try{w.Stop();w.Dispose();}catch{}
        tray.Dispose();menu.Dispose();ui.Dispose();tick.Dispose();
        foreach(var icon in icons)icon.Dispose();Log("管理器已退出");
    }
    protected override void Dispose(bool disposing){if(disposing)Cleanup();base.Dispose(disposing);}
}
