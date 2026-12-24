using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Windows.Forms;

// A button opens an owned list so that it can overlap the content without changing layout.
sealed class LanguagePicker : Button {
    LanguageMenu menu;
    int selected=-1;
    internal event EventHandler SelectedIndexChanged;
    internal int SelectedIndex {
        get {return selected;}
        set {
            if (value<0 || value>=Copy.Names.Length || selected==value) return;
            selected=value;
            Text=Copy.Names[value];
            if (SelectedIndexChanged!=null) SelectedIndexChanged(this,EventArgs.Empty);
            Invalidate();
        }
    }
    internal LanguagePicker() {
        FlatStyle=FlatStyle.Flat;
        FlatAppearance.BorderSize=0;
        Cursor=Cursors.Hand;
        AccessibleRole=AccessibleRole.ComboBox;
        Font=new Font("Segoe UI",10,FontStyle.Regular);
        DoubleBuffered=true;
    }
    static GraphicsPath Rounded(int w,int h,float radius,float inset) {
        float d=radius*2, x=w-d-inset, y=h-d-inset;
        var path=new GraphicsPath();
        path.AddArc(inset,inset,d,d,180,90);
        path.AddArc(x,inset,d,d,270,90);
        path.AddArc(x,y,d,d,0,90);
        path.AddArc(inset,y,d,d,90,90);
        path.CloseFigure();
        return path;
    }
    static void Label(Graphics g,Control c,int left,int right,Color color) {
        TextRenderer.DrawText(g,c.Text,c.Font,new Rectangle(left,0,c.Width-left-right,c.Height),color,
            TextFormatFlags.NoPadding|TextFormatFlags.VerticalCenter|TextFormatFlags.SingleLine|TextFormatFlags.NoPrefix);
    }
    protected override void OnPaint(PaintEventArgs e) {
        var g=e.Graphics;
        g.Clear(Parent.BackColor);
        g.SmoothingMode=SmoothingMode.AntiAlias;
        bool open=menu!=null && menu.Enabled;
        bool hot=Enabled && (open || (Focused && ShowFocusCues) || ClientRectangle.Contains(PointToClient(MousePosition)));
        float scale=Height/44f;
        Color icon=Enabled ? PaperWindow.Accent : PaperWindow.Muted;
        using (var shape=Rounded(Width,Height,10*scale,scale))
        using (var outline=new Pen(hot?icon:Color.FromArgb(222,211,204),1.5f*scale)) {
            g.FillPath(Enabled?Brushes.White:Brushes.WhiteSmoke,shape);
            g.DrawPath(outline,shape);
        }
        Label(g,this,(int)(43*scale),(int)(34*scale),Enabled?PaperWindow.Ink:PaperWindow.Muted);
        g.ScaleTransform(scale,scale);
        using (var pen=new Pen(icon,1.5f)) {
            pen.LineJoin=LineJoin.Round;
            pen.StartCap=pen.EndCap=LineCap.Round;
            g.DrawEllipse(pen,14,13,18,18);
            g.DrawEllipse(pen,19,13,8,18);
            g.DrawLine(pen,14,22,32,22);
            float x=Width/scale-21;
            int dy=open?-2:2;
            g.DrawLines(pen,new[]{new PointF(x-5,22-dy),new PointF(x,22+dy),new PointF(x+5,22-dy)});
        }
    }
    protected override bool ProcessCmdKey(ref Message msg,Keys keys) {
        if (keys==Keys.Enter || keys==Keys.Down || keys==Keys.Up || keys==Keys.F4 || keys==(Keys.Alt|Keys.Down)) {
            PerformClick(); return true;
        }
        return base.ProcessCmdKey(ref msg,keys);
    }
    protected override void OnClick(EventArgs e) {
        base.OnClick(e);
        if (menu!=null || !Enabled) return;
        menu=new LanguageMenu(this);
        menu.FormClosed+=delegate {menu=null; Invalidate();};
        menu.Show(FindForm());
        Invalidate();
    }

    sealed class LanguageMenu : PaperWindow {
        readonly LanguagePicker picker;
        readonly Option[] rows=new Option[Copy.Names.Length];
        readonly float scale;
        internal LanguageMenu(LanguagePicker owner) {
            picker=owner;
            AutoScaleMode=AutoScaleMode.None;
            StartPosition=FormStartPosition.Manual;
            FormBorderStyle=FormBorderStyle.None;
            ShowInTaskbar=false;
            BackColor=Color.White;
            DoubleBuffered=true;
            Text=Copy.LanguageLabel;
            scale=owner.Height/44f;
            int pad=(int)Math.Round(6*scale),rowHeight=(int)Math.Round(37*scale);
            ClientSize=new Size(owner.Width,2*pad+rowHeight*rows.Length);
            using (var path=Rounded(Width,Height,10*scale,0)) Region=new Region(path);
            var anchor=owner.RectangleToScreen(owner.ClientRectangle);
            var area=Screen.FromRectangle(anchor).WorkingArea;
            int y=anchor.Bottom+pad;
            if (y+Height>area.Bottom) y=anchor.Top-pad-Height;
            Location=new Point(Math.Max(area.Left,Math.Min(anchor.Right-Width,area.Right-Width)),Math.Max(area.Top,y));
            for (int i=0;i<rows.Length;i++) {
                int index=i;
                var row=new Option(i,i==owner.SelectedIndex) {
                    Bounds=new Rectangle(pad,pad+i*rowHeight,Width-2*pad,rowHeight),TabIndex=i
                };
                row.Click+=delegate {Choose(index);};
                rows[i]=row;
                Controls.Add(row);
            }
            ActiveControl=rows[owner.SelectedIndex];
        }
        protected override void OnPaint(PaintEventArgs e) {
            e.Graphics.SmoothingMode=SmoothingMode.AntiAlias;
            using (var frame=Rounded(Width,Height,10*scale,scale))
            using (var pen=new Pen(Color.FromArgb(222,211,204),1.5f*scale)) e.Graphics.DrawPath(pen,frame);
        }
        void Choose(int index) {
            if (!Enabled || !picker.Enabled) return;
            picker.SelectedIndex=index;
            Close();
            picker.Focus();
        }
        protected override void OnDeactivate(EventArgs e) {
            base.OnDeactivate(e);
            if (Enabled && Visible && !Disposing) Close();
        }
        protected override bool ProcessCmdKey(ref Message msg,Keys keys) {
            int i=Array.IndexOf(rows,ActiveControl as Option);
            switch (keys) {
                case Keys.Escape: case Keys.F4: case Keys.Alt|Keys.Up: Close(); return true;
                case Keys.Down: i++; break;
                case Keys.Up: i--; break;
                case Keys.Home: i=0; break;
                case Keys.End: i=rows.Length-1; break;
                case Keys.Enter: case Keys.Space: if (i>=0) Choose(i); return true;
                default: return base.ProcessCmdKey(ref msg,keys);
            }
            rows[(i+rows.Length)%rows.Length].Focus();
            return true;
        }
    }

    sealed class Option : Button {
        readonly bool current;
        internal Option(int index,bool selected) {
            current=selected;
            Text=Copy.Names[index];
            AccessibleRole=AccessibleRole.MenuItem;
            AccessibleDescription=current?Copy.LanguageLabel:null;
            Font=new Font("Segoe UI",10,current?FontStyle.Bold:FontStyle.Regular);
            FlatStyle=FlatStyle.Flat;
            FlatAppearance.BorderSize=0;
            Cursor=Cursors.Hand;
            DoubleBuffered=true;
        }
        protected override void OnPaint(PaintEventArgs e) {
            var g=e.Graphics;
            g.SmoothingMode=SmoothingMode.AntiAlias;
            g.Clear(Color.White);
            float scale=Height/37f;
            bool hot=ClientRectangle.Contains(PointToClient(MousePosition)) || (Focused && ShowFocusCues);
            if (current || hot) {
                using (var path=Rounded(Width,Height,6*scale,scale))
                using (var fill=new SolidBrush(current?Color.FromArgb(253,232,225):Color.FromArgb(252,244,239)))
                    g.FillPath(fill,path);
            }
            Label(g,this,(int)(11*scale),(int)(34*scale),current?PaperWindow.Accent:PaperWindow.Ink);
            if (!current) return;
            g.ScaleTransform(scale,scale);
            int x=(int)(Width/scale)-21;
            using (var pen=new Pen(PaperWindow.Accent,2f)) {
                pen.StartCap=pen.EndCap=LineCap.Round;
                pen.LineJoin=LineJoin.Round;
                g.DrawLines(pen,new[]{new Point(x-5,19),new Point(x-1,23),new Point(x+6,15)});
            }
        }
    }
}
