using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Globalization;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;
using System.Threading;
using System.Threading.Tasks;
using System.Net;
using System.Runtime.InteropServices;

[assembly: AssemblyTitle(Copy.Title)]
[assembly: AssemblyProduct(Copy.Product)]
[assembly: AssemblyDescription(Copy.Description)]
[assembly: AssemblyVersion("1.6.1.0")]
[assembly: AssemblyFileVersion("1.6.1.0")]

// International builds put English first. The Chinese build contains only zh-CN.
static partial class Copy {
    internal static int Index {get; private set;}
    internal static int Detect(CultureInfo ui) {
        string language = ui.TwoLetterISOLanguageName;
        int index = Array.FindIndex(Cultures, c => c.Split('-')[0] == language);
        return index < 0 ? 0 : index;
    }
    internal static void Select(int index) {
        if (index < 0 || index >= Cultures.Length) return;
        Index=index;
        var culture=CultureInfo.CreateSpecificCulture(Cultures[Index]);
        CultureInfo.CurrentUICulture=culture;
        CultureInfo.CurrentCulture=culture;
    }
}

class PaperWindow : Form {
    internal static readonly Color Ink=Color.FromArgb(46,42,39);
    internal static readonly Color Muted=Color.FromArgb(117,107,101);
    internal static readonly Color Accent=Color.FromArgb(193,80,64);
    bool closing, closed;
    double fadeFrom;
    readonly System.Windows.Forms.Timer timer=new System.Windows.Forms.Timer { Interval=15 };
    readonly Stopwatch clock=new Stopwatch();
    protected PaperWindow() {
        AutoScaleMode=AutoScaleMode.Dpi;
        StartPosition=FormStartPosition.CenterScreen;
        FormBorderStyle=FormBorderStyle.FixedSingle;
        MaximizeBox=false;
        Font=TypeFace(14,false);
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        BackColor=Color.FromArgb(252,250,248);
        ForeColor=Ink;
        Opacity=0;
        timer.Tick+=delegate {
            double t=Math.Min(1,clock.Elapsed.TotalMilliseconds/300);
            Opacity=closing ? fadeFrom*(1-t) : t;
            if (t>=1) {
                timer.Stop();
                if (closing) {closed=true; Close();}
            }
        };
        Shown+=delegate {clock.Restart();timer.Start();};
        FormClosed+=delegate {timer.Dispose();};
    }
    protected override void OnLoad(EventArgs e) {
        // The derived forms create their controls in code. Scale once the whole layout is present.
        if (AutoScaleMode==AutoScaleMode.Dpi) {
            AutoScaleDimensions=new SizeF(96,96);
            PerformAutoScale();
        }
        base.OnLoad(e);
    }
    protected override void OnFormClosing(FormClosingEventArgs e) {
        if (!closed && e.CloseReason==CloseReason.UserClosing) {
            e.Cancel=true;
            if (!closing) {fadeFrom=Opacity;closing=true; Enabled=false;clock.Restart();timer.Start();}
        }
        base.OnFormClosing(e);
    }
    protected override bool ProcessDialogKey(Keys keyData) {
        bool handled=base.ProcessDialogKey(keyData);
        Keys key=keyData & Keys.KeyCode;
        if (handled && (key==Keys.Tab || key==Keys.Up || key==Keys.Down || key==Keys.Left || key==Keys.Right)) {
            var target=ActiveControl as ActionButton;
            if (target!=null) target.ShowKeyboardFocus();
        }
        return handled;
    }
    protected static Font TypeFace(int size,bool bold) {
        return new Font(Copy.Typeface,size*.75f,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Point);
    }
    protected static Label Words(Control parent, string text, int x,int y,int width,int height,int size,Color color,bool bold=false) {
        var label=new Label {Text=text, Bounds=new Rectangle(x,y,width,height), AutoSize=false, UseMnemonic=false,
            BackColor=Color.Transparent, Font=TypeFace(size,bold), ForeColor=color, TextAlign=ContentAlignment.MiddleLeft};
        parent.Controls.Add(label);
        return label;
    }
}

sealed class ActionButton : Button {
    bool keyboardFocus;
    internal void ShowKeyboardFocus() {
        keyboardFocus=true;
        Invalidate();
    }
    protected override void OnLostFocus(EventArgs e) {
        keyboardFocus=false;
        base.OnLostFocus(e);
    }
    protected override void OnMouseDown(MouseEventArgs e) {
        keyboardFocus=false;
        base.OnMouseDown(e);
        Invalidate();
    }
    internal ActionButton() {
        FlatStyle=FlatStyle.Flat;
        FlatAppearance.BorderSize=0;
        Font=new Font(Copy.Typeface,11,FontStyle.Bold);
        Cursor=Cursors.Hand;
        SetStyle(ControlStyles.OptimizedDoubleBuffer|ControlStyles.UserPaint,true);
    }
    protected override void OnPaint(PaintEventArgs e) {
        var g=e.Graphics;
        g.SmoothingMode=SmoothingMode.AntiAlias;
        g.Clear(Parent.BackColor);
        bool hover=ClientRectangle.Contains(PointToClient(MousePosition));
        int d=Height/2;
        using(var shape=new GraphicsPath()) {
            shape.AddArc(0,0,d,d,180,90);shape.AddArc(Width-d-1,0,d,d,270,90);
            shape.AddArc(Width-d-1,Height-d-4,d,d,0,90);shape.AddArc(0,Height-d-4,d,d,90,90);
            shape.CloseFigure();
            g.TranslateTransform(0,3);
            using(var shadow=new SolidBrush(Enabled?Color.FromArgb(157,64,53):Color.FromArgb(222,211,204))) g.FillPath(shadow,shape);
            g.TranslateTransform(0,-3);
            using(var fill=new SolidBrush(!Enabled?Color.FromArgb(239,233,228):hover?Color.FromArgb(186,73,58):Color.FromArgb(205,88,72))) g.FillPath(fill,shape);
            // The default action is focused at startup. Mark only keyboard navigation.
            if (Focused && keyboardFocus) {
                using(var ring=new Pen(Color.FromArgb(107,46,38),Math.Max(2f,Height/23f))) {
                    ring.Alignment=PenAlignment.Inset;
                    g.DrawPath(ring,shape);
                }
            }
        }
        TextRenderer.DrawText(g,Text,Font,new Rectangle(0,0,Width,Height-3),Enabled?Color.White:PaperWindow.Muted,TextFormatFlags.HorizontalCenter|TextFormatFlags.VerticalCenter);
    }
}

// Closing a prompt, Escape and Enter always choose the non-destructive action.
sealed class ExitPrompt : PaperWindow {
    internal bool ExitChosen { get; private set; }
    internal ExitPrompt(bool ready, bool last, bool running, Installer.Step phase) {
        StartPosition=FormStartPosition.CenterParent;
        MaximizeBox=MinimizeBox=false;
        ShowInTaskbar=false;
        ClientSize=new Size(566,284);
        Text=Copy.ConfirmTitle;
        string title,description,leave,stay;
        if (ready) {
            title=Copy.ReadyToExit;
            description=Copy.ExitHint;
            leave=Copy.Exit;
            stay=Copy.Review;
        } else {
            stay=running ? Copy.Wait : Copy.Back;
            if (last) {
                title=Copy.LeaveEarly;
                description=Copy.LeaveWarning;
                leave=Copy.LeaveAnyway;
            } else {
                title=Copy.Pending;
                if (!running)
                    description=Copy.TryAgain.Trim();
                else if (phase==Installer.Step.Desktop)
                    description=Copy.WaitDesktop;
                else if (phase==Installer.Step.Copying)
                    description=Copy.WaitCopy;
                else
                    description=Copy.WaitVerify;
                leave=Copy.LeaveNow;
            }
        }
        Words(this,title,24,17,518,40,19,Ink,true);
        var body=new Panel {Bounds=new Rectangle(24,67,518,127),BackColor=Color.White};
        Controls.Add(body);
        Words(body,description,14,4,490,119,14,Ink).UseCompatibleTextRendering=true;
        var primary=new ActionButton {Text=ready?leave:stay,Bounds=new Rectangle(351,214,191,46)};
        var secondary=new Button {Text=ready?stay:leave,Bounds=new Rectangle(24,214,174,46),
            Cursor=Cursors.Hand,FlatStyle=FlatStyle.Flat,ForeColor=ready?Muted:Accent};
        secondary.FlatAppearance.BorderSize=0;
        primary.Click+=delegate {ExitChosen=ready; Close();};
        secondary.Click+=delegate {ExitChosen=!ready; Close();};
        Controls.Add(primary);
        Controls.Add(secondary);
        AcceptButton=ready?(IButtonControl)secondary:primary;
        ActiveControl=ready?(Control)secondary:primary;
    }
    protected override bool ProcessCmdKey(ref Message msg, Keys keyData) {
        if (keyData==Keys.Escape) { Close(); return true; }
        return base.ProcessCmdKey(ref msg,keyData);
    }
}

sealed class InstancePrompt : PaperWindow {
    internal Session Selected {get;private set;}
    internal InstancePrompt(Session[] instances) {
        StartPosition=FormStartPosition.CenterParent;
        MaximizeBox=MinimizeBox=ShowInTaskbar=false;
        ClientSize=new Size(660,306);
        Text=Copy.Caption;
        Words(this,Copy.ChooseInstance,24,12,612,58,17,Ink,true);
        var list=new ListBox {Bounds=new Rectangle(24,74,612,143),BorderStyle=BorderStyle.None,
            IntegralHeight=false,DrawMode=DrawMode.OwnerDrawFixed,ItemHeight=40,ForeColor=Ink,AccessibleName=Copy.ChooseInstance};
        list.DrawItem+=delegate(object sender,DrawItemEventArgs e) {
            if (e.Index<0) return;
            bool active=(e.State&DrawItemState.Selected)!=0;
            using (var fill=new SolidBrush(active?Color.FromArgb(255,242,235):Color.White))
                e.Graphics.FillRectangle(fill,e.Bounds);
            var text=Rectangle.Inflate(e.Bounds,-list.ItemHeight/3,0);
            TextRenderer.DrawText(e.Graphics,(string)list.Items[e.Index],list.Font,text,active?Accent:Ink,
                TextFormatFlags.NoPrefix|TextFormatFlags.SingleLine|TextFormatFlags.VerticalCenter|TextFormatFlags.EndEllipsis);
            e.DrawFocusRectangle();
        };
        foreach (var item in instances) list.Items.Add(item.DisplayName);
        var proceed=new ActionButton {Text=Copy.StepTwo,Bounds=new Rectangle(410,238,226,46),Enabled=false};
        list.SelectedIndexChanged+=delegate {proceed.Enabled=list.SelectedIndex>=0;};
        Load+=delegate {list.ItemHeight=(int)Math.Round(40*ClientSize.Width/660f);};
        proceed.Click+=delegate {
            if (list.SelectedIndex>=0) {Selected=instances[list.SelectedIndex];Close();}
        };
        Controls.Add(list);
        Controls.Add(proceed);
        ActiveControl=list;
        KeyPreview=true;
        KeyDown+=delegate(object sender,KeyEventArgs e) {if(e.KeyCode==Keys.Escape) Close();};
    }
}

sealed class SetupForm : PaperWindow {
    readonly Label headline;
    readonly SetupProgress board=new SetupProgress();
    readonly Stopwatch phaseClock=new Stopwatch();
    readonly System.Windows.Forms.Timer ticker=new System.Windows.Forms.Timer {Interval=1000};
    readonly NotifyIcon notice=new NotifyIcon();
    string phaseLabel,phaseDetail;
    Installer.Activity activity;
    bool launchReminder;
    readonly LanguagePicker languages;
    readonly ActionButton action=new ActionButton();
    readonly LinkLabel license;
    CancellationTokenSource cancel;
    Installer installer;
    ExitPrompt prompt;
    bool finished,asking,approved;
    internal SetupForm() {
        ClientSize=new Size(704,504);
        var picture=new PictureBox {Image=Icon.ToBitmap(),SizeMode=PictureBoxSizeMode.Zoom,Bounds=new Rectangle(30,19,44,44)};
        Controls.Add(picture);
        headline=Words(this,"",88,17,384,48,23,Ink,true);
        if (Copy.Cultures.Length>1) {
            languages=new LanguagePicker {Bounds=new Rectangle(488,19,188,44), SelectedIndex=Copy.Index};
            languages.SelectedIndexChanged+=delegate {
                if (cancel!=null || finished) return;
                Copy.Select(languages.SelectedIndex);
                ApplyLanguage();
            };
            Controls.Add(languages);
        }
        board.Bounds=new Rectangle(28,79,648,SetupProgress.BoardHeight);
        Controls.Add(board);
        ticker.Tick+=delegate { UpdateElapsed(); };
        notice.Icon=Icon;
        notice.Text=Copy.Brand;
        notice.BalloonTipClicked+=delegate { ShowStatus(); };
        notice.MouseDoubleClick+=delegate { ShowStatus(); };
        FormClosed+=delegate { ticker.Dispose();notice.Dispose(); };
        license=new LinkLabel {LinkColor=Muted,ActiveLinkColor=Ink,VisitedLinkColor=Muted,
            LinkBehavior=LinkBehavior.HoverUnderline,Bounds=new Rectangle(30,board.Bottom+15,399,44),TextAlign=ContentAlignment.MiddleLeft};
        license.LinkClicked+=delegate {ShowLicense();};
        Controls.Add(license);
        action.Bounds=new Rectangle(450,board.Bottom+13,226,46);
        Controls.Add(action);
        ApplyLanguage();
        action.Click+=delegate {
            if (cancel!=null) WindowState=FormWindowState.Minimized;
            else if (finished) Close();
            else Install();
        };
        AcceptButton=action;
        ActiveControl=action;
    }

    void ApplyLanguage() {
        SuspendLayout();
        Text=Copy.Caption;
        headline.Text=Copy.Headline;
        action.Text=installer==null?Copy.Start:Copy.Retry;
        board.ShowGuide(action.Text);
        if (languages!=null) languages.AccessibleName=Copy.LanguageLabel;
        license.Text=Copy.LicenseLink;
        foreach (Control c in new Control[]{headline,board,license,action}) {
            if (c.Font.Name!=Copy.Typeface) c.Font=new Font(Copy.Typeface,c.Font.SizeInPoints,c.Font.Style);
        }
        ResumeLayout(true);
    }

    void ShowLicense() {
        using(var dialog=new PaperWindowForLicense()) dialog.ShowDialog(this);
    }
    sealed class PaperWindowForLicense : PaperWindow {
        internal PaperWindowForLicense() {
            Text=Copy.LicenseTitle;
            ClientSize=new Size(660,460);
            StartPosition=FormStartPosition.CenterParent;
            var body=new TextBox {Multiline=true,ReadOnly=true,ScrollBars=ScrollBars.Vertical,
                BackColor=Color.White, ForeColor=Ink, BorderStyle=BorderStyle.None, Dock=DockStyle.Fill};
            Padding=new Padding(20);
            Controls.Add(body);
            var link=new LinkLabel {Dock=DockStyle.Top, Height=35, LinkColor=Accent,Text=Copy.SourceLink};
            link.LinkClicked+=delegate {
                try { Process.Start(new ProcessStartInfo("https://github.com/Comfy-Org/Comfy-Desktop/archive/refs/tags/v1.3.0.zip"){UseShellExecute=true}); }
                catch (System.ComponentModel.Win32Exception) { link.Text=Copy.CopyLink; }
            };
            Controls.Add(link);
            body.AppendText(Copy.LicenseIntro+"\r\n\r\n");
            foreach(var name in new[]{"Notice.txt","Anima.txt","Desktop.txt"})
                using(var r=new StreamReader(Assembly.GetExecutingAssembly().GetManifestResourceStream(name)))
                    body.AppendText(r.ReadToEnd().Replace("\r\n","\n").Replace("\n","\r\n")+"\r\n\r\n");
            body.Select(0,0);
            body.ScrollToCaret();
        }
    }
    bool Ask(bool last) {
        bool ready=finished;
        using (var dialog=new ExitPrompt(ready,last,cancel!=null,installer==null?Installer.Step.Desktop:installer.Phase)) {
            prompt=dialog;
            try { dialog.ShowDialog(this); return dialog.ExitChosen && ready==finished; }
            finally { prompt=null; }
        }
    }
    void RequestExit() {
        try {
            if (!Ask(false) || (!finished && !Ask(true))) return;
            if (cancel!=null) {
                if (!installer.StopBeforeCleanup(cancel)) return;
                approved=true;
                action.Enabled=false;
                EndPhase();
                board.Present(SetupProgress.State.Error,installer.Phase,Copy.Stopping,"",Copy.StoppedInfo);
                Text=Copy.Stopping+" · "+Copy.Brand;
            } else {
                approved=true;
                Close();
            }
        } finally {asking=false;}
    }
    protected override void OnFormClosing(FormClosingEventArgs e) {
        if (e.CloseReason==CloseReason.UserClosing && (!approved || cancel!=null)) {
            e.Cancel=true;
            if (!asking && !approved) {
                asking=true;
                BeginInvoke(new Action(RequestExit));
            }
            return;
        }
        base.OnFormClosing(e);
    }
    [StructLayout(LayoutKind.Sequential)]
    struct FlashInfo {
        public uint size;
        public IntPtr window;
        public uint flags, count, timeout;
    }
    [DllImport("user32.dll")]
    static extern bool FlashWindowEx(ref FlashInfo info);
    void ShowStatus() {
        if (WindowState==FormWindowState.Minimized) WindowState=FormWindowState.Normal;
        Activate();
    }
    void Alert(string title,string detail,ToolTipIcon icon) {
        if (approved) return;
        if (WindowState==FormWindowState.Minimized || !ContainsFocus) {
            var flash=new FlashInfo {size=(uint)Marshal.SizeOf(typeof(FlashInfo)),window=Handle,flags=2,count=5};
            FlashWindowEx(ref flash);
        }
        // A notification must never block polling or require dismissing a dialog.
        try {
            notice.Visible=true;
            notice.ShowBalloonTip(10000,title,detail,icon);
        } catch (System.ComponentModel.Win32Exception) {
            System.Media.SystemSounds.Exclamation.Play();
        }
    }
    internal static string Duration(TimeSpan t) {
        return String.Format("{0:00}:{1:00}:{2:00}",(long)t.TotalHours,t.Minutes,t.Seconds);
    }
    void UpdateElapsed() {
        if (phaseLabel==null) return;
        string format=activity==Installer.Activity.Working || activity==Installer.Activity.Detecting ? Copy.Elapsed : Copy.Waited;
        board.SetTime(String.Format(format,Duration(phaseClock.Elapsed)));
        // Give auto-start time to take over before asking a background user to act.
        if (activity==Installer.Activity.Launch && !launchReminder && phaseClock.Elapsed.TotalSeconds>=15) {
            launchReminder=true;
            if (WindowState==FormWindowState.Minimized || !ContainsFocus)
                Alert(phaseLabel,phaseDetail,ToolTipIcon.Info);
        }
    }
    void EndPhase() {
        ticker.Stop();
        phaseClock.Reset();
        phaseLabel=null;
        board.SetTime("");
        notice.Visible=false;
    }
    Session SelectSession(Session[] instances) {
        return (Session)Invoke(new Func<Session>(delegate {
            if (cancel==null || cancel.IsCancellationRequested || asking) return null;
            ShowStatus();
            using (var dialog=new InstancePrompt(instances)) {
                dialog.ShowDialog(this);
                return dialog.Selected;
            }
        }));
    }
    string SelectModels() {
        return (string)Invoke(new Func<string>(delegate {
            if (cancel==null || cancel.IsCancellationRequested || asking) return null;
            ShowStatus();
            using (var picker=new FolderBrowserDialog {
                Description=Copy.ChooseFolder, ShowNewFolderButton=false, RootFolder=Environment.SpecialFolder.MyComputer
            }) {
                return picker.ShowDialog(this)==DialogResult.OK ? picker.SelectedPath : null;
            }
        }));
    }
    void Report(string label,string detail,int pct,Installer.Activity kind) {
        // Snapshot on the worker before the UI queue advances to the next step.
        var phase=installer.Phase;
        BeginInvoke(new Action(delegate {
            if (cancel==null || cancel.IsCancellationRequested) return;
            phaseDetail=detail;
            if (phaseLabel!=label || activity!=kind) {
                notice.Visible=false;
                activity=kind;
                phaseLabel=label;
                launchReminder=false;
                phaseClock.Restart();
                UpdateElapsed();
                ticker.Start();
                if (kind==Installer.Activity.BuildFailed)
                    Alert(label,detail,ToolTipIcon.Error);
            }
            Text=label+(pct<0 ? "" : "   "+pct+"%")+" · "+Copy.Brand;
            var mode=kind==Installer.Activity.Working || kind==Installer.Activity.Detecting ? SetupProgress.State.Working :
                kind==Installer.Activity.Waiting ? SetupProgress.State.Waiting :
                kind==Installer.Activity.BuildFailed ? SetupProgress.State.Error : SetupProgress.State.Manual;
            string next=kind==Installer.Activity.Detecting?Copy.NextEngine:
                label==Copy.SavingAddress?Copy.AfterSave:
                phase==Installer.Step.Desktop && (kind==Installer.Activity.Wizard || kind==Installer.Activity.Working) ? Copy.NextBuild :
                phase==Installer.Step.Desktop ? Copy.NextModels :
                phase==Installer.Step.Copying ? Copy.NextVerify : Copy.NextAddress;
            board.Present(mode,phase,label,detail,next,pct);
        }));
    }
    async void Install() {
        if (languages!=null) languages.Enabled=false;
        cancel=new CancellationTokenSource();
        action.Text=Copy.Minimize;
        AcceptButton=null;
        string failure=null;
        try {
            installer=new Installer(Report,cancel.Token){SelectModels=SelectModels,SelectSession=SelectSession};
            string result=await Task.Run(()=>installer.Run());
            finished=true;
            Text=Copy.Ready+" · "+Copy.Brand;
            board.Present(SetupProgress.State.Done,installer.Phase,Copy.Ready,result+"\n"+Copy.ConnectHint,installer.Address);
        } catch (OperationCanceledException) {
            Text=Copy.Stopped+" · "+Copy.Brand;
            board.Present(SetupProgress.State.Error,installer.Phase,Copy.Stopped,Copy.StoppedInfo,Copy.RetryHint);
        } catch (Exception e) {
            string message=e is WebException ? Copy.ConnectionError : e.Message;
            EndPhase();
            Text=Copy.Incomplete+" · "+Copy.Brand;
            board.Present(SetupProgress.State.Error,installer.Phase,Copy.Incomplete,message,Copy.RetryHint);
            failure=message;
            if (!approved && WindowState!=FormWindowState.Minimized && prompt==null && (message.Length>78 || message.Split('\n').Length>2))
                MessageBox.Show(this,message,Copy.Incomplete,MessageBoxButtons.OK,MessageBoxIcon.Information);
        } finally {
            EndPhase();
            cancel.Dispose();cancel=null;
            if (languages!=null) languages.Enabled=!finished;
            if (prompt!=null) prompt.Close();
            action.Enabled=true;action.Text=finished?Copy.Done:Copy.Retry;
            AcceptButton=action;
            if (finished && WindowState==FormWindowState.Minimized)
                Alert(Copy.Ready,Copy.ExitHint,ToolTipIcon.Info);
            if (failure!=null && WindowState==FormWindowState.Minimized)
                Alert(Copy.Incomplete,failure,ToolTipIcon.Error);
            if (approved) BeginInvoke(new Action(Close));
        }
    }
}

static class Program {
    [STAThread]
    static int Main(string[] args) {
        Copy.Select(Copy.Detect(CultureInfo.CurrentUICulture));
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        bool created;
        using(var guard=new Mutex(true,@"Local\Linshe_Anima_Desktop_Setup",out created)) {
            if (!created) {MessageBox.Show(Copy.AlreadyOpen,Copy.Brand);return 2;}
            if (args.Length==1 && args[0]=="--verify") {
                try {
                    using(var pack=new Package(delegate {},CancellationToken.None)) pack.VerifyResources();
                    return 0;
                } catch (Exception) {return 1;}
            }
            Application.Run(new SetupForm());
        }
        return 0;
    }
}
