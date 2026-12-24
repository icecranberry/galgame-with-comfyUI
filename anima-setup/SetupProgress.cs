using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Runtime.InteropServices;
using System.Windows.Forms;

// The rail represents completed work, not elapsed time. Only an individual
// file transfer or check has a measurable percentage.
sealed class SetupProgress : UserControl {
    internal const int BoardHeight=344;
    const int StripTop=BoardHeight-54;
    internal enum State { Initial, Working, Waiting, Manual, Error, Done }
    static readonly Color Paper=Color.FromArgb(252,250,248);
    static readonly Color Tint=Color.FromArgb(255,242,235);
    static readonly Color Line=Color.FromArgb(235,226,219);
    static readonly Color Green=Color.FromArgb(48,121,96);
    static readonly Color ReadyTint=Color.FromArgb(233,247,240);
    static readonly Color Ink=PaperWindow.Ink, Muted=PaperWindow.Muted, Coral=PaperWindow.Accent;
    readonly Stopwatch change=new Stopwatch();
    readonly Timer animation=new Timer {Interval=30};
    readonly LinkLabel copy=new LinkLabel {
        BackColor=ReadyTint, LinkColor=Green, ActiveLinkColor=Green, VisitedLinkColor=Green,
        TextAlign=ContentAlignment.MiddleRight, LinkBehavior=LinkBehavior.HoverUnderline,
        UseMnemonic=false, Visible=false
    };
    State state;
    string[] guideLabels,guideHints;
    int step,percent=-1;
    string status="",title="",detail="",next="",elapsed="";
    const TextFormatFlags Plain=TextFormatFlags.NoPadding|TextFormatFlags.NoPrefix;
    const TextFormatFlags Single=Plain|TextFormatFlags.VerticalCenter|TextFormatFlags.SingleLine|TextFormatFlags.EndEllipsis;
    const TextFormatFlags Wrap=Plain|TextFormatFlags.WordBreak|TextFormatFlags.EndEllipsis;
    float ScaleFactor {get {return Width/648f;}}
    int D(float v) {return (int)Math.Round(v*ScaleFactor);}
    Rectangle Box(float x,float y,float w,float h) {return new Rectangle(D(x),D(y),D(w),D(h));}
    Font Face(int size,bool bold=false) {
        return new Font(Copy.Typeface,size*ScaleFactor,bold?FontStyle.Bold:FontStyle.Regular,GraphicsUnit.Pixel);
    }
    internal SetupProgress() {
        AutoScaleMode=AutoScaleMode.None;
        BackColor=Paper;
        DoubleBuffered=true;
        ResizeRedraw=true;
        TabStop=false;
        AccessibleRole=AccessibleRole.Grouping;
        Controls.Add(copy);
        copy.LinkClicked+=delegate {
            try { Clipboard.SetText(next); copy.Text=Copy.Copied; }
            catch (ExternalException) { copy.Text=Copy.CopyAgain; }
        };
        animation.Tick+=delegate {
            if (FindForm().WindowState==FormWindowState.Minimized) {
                animation.Interval=500;
                return;
            }
            if (change.IsRunning) {
                if (change.ElapsedMilliseconds>=300) change.Reset();
                Invalidate();
            } else if (IsBusy) {
                animation.Interval=65;
                Invalidate(Box(20,81,26,26));
            } else animation.Stop();
        };
    }
    protected override void Dispose(bool disposing) {
        if (disposing) animation.Dispose();
        base.Dispose(disposing);
    }
    protected override void OnResize(EventArgs e) {
        base.OnResize(e);
        if (copy!=null) copy.Bounds=Box(462,StripTop+4,162,44);
    }
    internal void SetTime(string value) {
        if (elapsed==value) return;
        elapsed=value;
        Invalidate(Box(405,78,221,33));
    }
    bool IsBusy { get {return state==State.Working || state==State.Waiting || state==State.Manual;} }
    internal void ShowGuide(string action) {
        guideLabels=new[]{Copy.StepOne,Copy.StepTwo,Copy.GuideAddress};
        guideHints=new[]{String.Format(Copy.GuideEngineHint,action),Copy.GuideModelsHint,Copy.GuideAddressHint};
        string[] rows=new string[guideLabels.Length];
        for (int i=0;i<rows.Length;i++) rows[i]=guideLabels[i]+"  "+guideHints[i];
        Present(State.Initial,Installer.Step.Desktop,Copy.GuideTitle,String.Join("\n",rows),Copy.KeepRunning);
    }
    internal void Present(State mode,Installer.Step phase,string label,string description,string upcoming,int pct=-1) {
        int position=mode==State.Done ? 3 : phase==Installer.Step.Desktop ? 0 : phase==Installer.Step.Copying ? 1 : 2;
        if (state==mode && step==position && title==label && detail==description && next==upcoming && percent==pct) return;
        bool changed=title!=label || state!=mode;
        state=mode; step=position; title=label; detail=description; next=upcoming; percent=pct;
        switch (state) {
            case State.Initial: status=Copy.DuringSetup; break;
            case State.Working: status=Copy.InProgress; break;
            case State.Waiting: status=Copy.WaitStatus; break;
            case State.Manual: status=Copy.ActionStatus; break;
            case State.Error: status=Copy.Paused; break;
            default: status=Copy.Complete; break;
        }
        copy.Visible=state==State.Done;
        copy.Text=Copy.CopyAddress;
        AccessibleName=state==State.Initial ? label : status+" · "+label;
        AccessibleDescription=description+" "+(state==State.Initial ? status+" " : "")+next;
        if (changed && Visible) {
            if (SystemInformation.IsMenuAnimationEnabled) change.Restart();
            animation.Interval=30;
            animation.Start();
        }
        Invalidate();
    }
    static GraphicsPath Rounded(Rectangle box,int radius) {
        var path=new GraphicsPath();
        int d=radius*2;
        path.AddArc(box.Left,box.Top,d,d,180,90);
        path.AddArc(box.Right-d,box.Top,d,d,270,90);
        path.AddArc(box.Right-d,box.Bottom-d,d,d,0,90);
        path.AddArc(box.Left,box.Bottom-d,d,d,90,90);
        path.CloseFigure();
        return path;
    }
    void Symbol(Graphics g,int x,int y,int icon,Color color) {
        var saved=g.Save();
        g.TranslateTransform(D(x),D(y));g.ScaleTransform(ScaleFactor,ScaleFactor);
        using (var p=new Pen(color,1.8f)) {
            p.LineJoin=LineJoin.Round;
            p.StartCap=p.EndCap=LineCap.Round;
            switch (icon) {
                case 0:
                    g.DrawRectangle(p,-8,-7,16,11);g.DrawLine(p,0,4,0,7);g.DrawLine(p,-4,7,4,7);
                    break;
                case 1:
                    g.DrawPolygon(p,new[]{new Point(0,-8),new Point(9,-4),new Point(0,0),new Point(-9,-4)});
                    for (int i=0;i<=4;i+=4) g.DrawLines(p,new[]{new Point(-9,i),new Point(0,4+i),new Point(9,i)});
                    break;
                case 2:
                    g.RotateTransform(-45);g.DrawArc(p,-10,-4,10,8,60,240);g.DrawArc(p,0,-4,10,8,-120,240);g.DrawLine(p,-4,0,4,0);
                    break;
                case 3: g.DrawLines(p,new[]{new Point(-6,0),new Point(-2,4),new Point(6,-5)});break;
                case 4: g.DrawLine(p,-7,0,6,0);g.DrawLines(p,new[]{new Point(1,-5),new Point(6,0),new Point(1,5)});break;
                case 5: g.DrawLine(p,0,-5,0,1);g.DrawLine(p,0,5,0,5.3f);break;
            }
        }
        g.Restore(saved);
    }
    void Rail(Graphics g,Font font) {
        // Keep the milestones stationary. The card describes the current task.
        string[] labels={Copy.StepOne,Copy.StepTwo,Copy.StepThree};
        int[] widths=new int[3];
        int space=648-2*10;
        for (int i=0;i<3;i++) {
            var size=TextRenderer.MeasureText(g,labels[i],font,new Size(Int32.MaxValue,Int32.MaxValue),Plain);
            widths[i]=(int)Math.Ceiling(size.Width/ScaleFactor)+2;
            space-=44+widths[i];
        }
        int x=10;
        for (int i=0;i<3;i++) {
            bool done=i<step, current=i==step;
            Color tone=done?Green:current?Coral:Muted;
            if (current) using(var halo=new SolidBrush(Color.FromArgb(252,226,217))) g.FillEllipse(halo,Box(x-5,5,44,44));
            using(var brush=new SolidBrush(done?Green:current?Coral:Color.FromArgb(239,233,228)))
                g.FillEllipse(brush,Box(x,10,34,34));
            Symbol(g,x+17,27,done?3:i,done||current?Color.White:Muted);
            TextRenderer.DrawText(g,labels[i],font,Box(x+44,8,widths[i],38),tone,Single);
            x+=44+widths[i];
            if (i<2) {
                int from=D(x+16),to=D(x+space/2-16);
                if (to>from) using(var line=new Pen(done?Green:Line,D(2))) g.DrawLine(line,from,D(27),to,D(27));
                x+=space/2;
            }
        }
    }
    void DrawGuide(Graphics g,Font large,Font caption,Font body,Font small) {
        TextRenderer.DrawText(g,title,large,Box(24,78,600,34),Ink,Single);
        int width=0;
        foreach (string label in guideLabels)
            width=Math.Max(width,TextRenderer.MeasureText(g,label,caption,Size.Empty,Plain).Width);
        int x=D(24)+width+D(18), y=D(121), available=D(StripTop-19)-y;
        var bounds=new Size(D(624)-x,Int32.MaxValue);
        const TextFormatFlags guideWrap=Plain|TextFormatFlags.WordBreak;
        // Each translation separates the main point and supporting text with a newline.
        int lineGap=D(2);
        int[] heights=new int[guideHints.Length];
        int gap;
        for (;;) {
            int remaining=available;
            for (int i=0;i<guideHints.Length;i++) {
                heights[i]=TextRenderer.MeasureText(g,guideHints[i],body,bounds,guideWrap).Height+lineGap;
                remaining-=heights[i];
            }
            gap=remaining/(guideHints.Length-1);
            if (gap>=D(8) || body==small) break;
            body=small;
        }
        using (var divider=new SolidBrush(Line)) {
            for (int i=0;i<guideLabels.Length;i++) {
                TextRenderer.DrawText(g,guideLabels[i],caption,new Rectangle(D(24),y,width+D(2),heights[i]),Coral,Single);
                var lines=guideHints[i].Split(new[]{'\n'},2);
                int main=TextRenderer.MeasureText(g,lines[0],body,bounds,guideWrap).Height;
                TextRenderer.DrawText(g,lines[0],body,new Rectangle(x,y,bounds.Width,main),Ink,guideWrap);
                if (lines.Length>1)
                    TextRenderer.DrawText(g,lines[1],body,new Rectangle(x,y+main+lineGap,bounds.Width,heights[i]-main-lineGap),Muted,guideWrap);
                y+=heights[i]+gap;
                if (i<guideLabels.Length-1)
                    g.FillRectangle(divider,D(24),y-gap/2,D(600),1);
            }
        }
    }
    protected override void OnPaint(PaintEventArgs e) {
        base.OnPaint(e);
        var g=e.Graphics;
        g.SmoothingMode=SmoothingMode.AntiAlias;
        Color tone=state==State.Done ? Green : Coral;
        using (var body=Face(14))
        using (var caption=Face(14,true))
        using (var large=Face(20,true))
        using (var small=Face(13))
        using (var border=new Pen(Line,ScaleFactor))
        using (var background=Rounded(Box(1,62,646,BoardHeight-64),D(18))) {
            Rail(g,caption);
            g.FillPath(Brushes.White,background);
            var saved=g.Save();
            g.SetClip(background,CombineMode.Intersect);
            using(var strip=new SolidBrush(state==State.Done?ReadyTint:Tint))
                g.FillRectangle(strip,Box(0,StripTop,648,BoardHeight-StripTop));
            g.Restore(saved);
            g.DrawPath(border,background);
            if (state==State.Initial) DrawGuide(g,large,caption,body,small);
            else DrawActivity(g,large,caption,body,tone);
            bool ready=state==State.Done;
            string key=ready?Copy.Address:state==State.Initial?Copy.DuringSetup:Copy.Next;
            int lead=TextRenderer.MeasureText(g,key,caption,new Size(Int32.MaxValue,Int32.MaxValue),Plain).Width;
            Symbol(g,32,StripTop+26,ready?2:4,tone);
            TextRenderer.DrawText(g,key,caption,new Rectangle(D(52),D(StripTop+2),lead+D(2),D(48)),tone,Single);
            int x=D(65)+lead;
            TextRenderer.DrawText(g,next,ready?caption:small,new Rectangle(x,D(StripTop+2),D(ready?462:624)-x,D(48)),
                Ink,Plain|TextFormatFlags.VerticalCenter|TextFormatFlags.WordBreak);
            if (change.IsRunning) {
                int alpha=(int)(160*Math.Max(0,1-change.Elapsed.TotalMilliseconds/300));
                using(var overlay=new SolidBrush(Color.FromArgb(alpha,Color.White))) g.FillRectangle(overlay,Box(12,76,624,StripTop-83));
            }
        }
    }
    void DrawActivity(Graphics g,Font large,Font caption,Font body,Color tone) {
        // A live indicator is distinct from per-file progress, including when
        // Desktop is waiting for input and cannot provide a percentage.
        if (IsBusy) {
            using(var ring=new Pen(Color.FromArgb(249,216,204),2.5f*ScaleFactor))
            using(var arc=new Pen(Coral,2.5f*ScaleFactor)) {
                arc.StartCap=arc.EndCap=LineCap.Round;
                g.DrawEllipse(ring,Box(25,86,16,16));
                g.DrawArc(arc,Box(25,86,16,16),(Environment.TickCount&Int32.MaxValue)%1500*.24f,112);
            }
        } else {
            using(var fill=new SolidBrush(tone)) g.FillEllipse(fill,Box(23,84,20,20));
            Symbol(g,33,94,state==State.Done?3:5,Color.White);
        }
        TextRenderer.DrawText(g,status,caption,Box(51,79,350,30),tone,Single);
        TextRenderer.DrawText(g,elapsed,body,Box(406,79,218,30),Muted,Single|TextFormatFlags.Right);
        int h=TextRenderer.MeasureText(g,title,large,new Size(D(600),D(70)),Wrap).Height>D(32)?56:34;
        TextRenderer.DrawText(g,title,large,Box(24,114,600,h),Ink,Wrap);
        int detailTop=120+h, detailBottom=StripTop-(percent<0?8:38);
        TextRenderer.DrawText(g,detail,body,Box(24,detailTop,600,detailBottom-detailTop),Muted,Wrap);
        if (percent>=0) {
            int trackY=StripTop-28;
            using(var track=Rounded(Box(24,trackY,536,6),D(3)))
            using(var fill=new SolidBrush(Coral))
            using(var empty=new SolidBrush(Line)) {
                g.FillPath(empty,track);
                var clip=g.Save();
                g.SetClip(track,CombineMode.Intersect);
                g.FillRectangle(fill,Box(24,trackY,536*percent/100f,6));
                g.Restore(clip);
            }
            TextRenderer.DrawText(g,percent+"%",caption,Box(564,trackY-14,60,32),Coral,Single|TextFormatFlags.Right);
        }
    }
}
