using System;
using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Text;
using System.IO;

// A private, non-inheritable job. Even if the manager crashes the OS releases
// this exact process tree. No process-name or PID based termination.
sealed class OwnedServer : IDisposable {
    [StructLayout(LayoutKind.Sequential)]
    struct Basic {
        public long processTime, jobTime;
        public uint flags;
        public UIntPtr minWS, maxWS;
        public uint maxActive;
        public UIntPtr affinity;
        public uint priority, scheduling;
    }
    [StructLayout(LayoutKind.Sequential)]
    struct Extended {
        public Basic basic;
        public ulong a,b,c,d,e,f;
        public UIntPtr pm,jm,peakPM,peakJM;
    }
    [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Unicode)]
    struct Startup {
        public int size; public IntPtr reserved,desktop,title;
        public uint x,y,w,h,columns,rows,fill,flags;
        public ushort show,cb; public IntPtr blob,stdin,stdout,stderr;
    }
    [StructLayout(LayoutKind.Sequential)]
    struct Proc { public IntPtr process,thread; public int pid,tid; }
    [DllImport("kernel32",SetLastError=true)] static extern IntPtr CreateJobObject(IntPtr attr,IntPtr name);
    [DllImport("kernel32",SetLastError=true)] static extern bool SetInformationJobObject(IntPtr job,int type,ref Extended info,int size);
    [DllImport("kernel32",SetLastError=true,CharSet=CharSet.Unicode)] static extern bool CreateProcess(string app,StringBuilder cmd,IntPtr pa,IntPtr ta,bool inherit,uint flags,IntPtr env,string cwd,ref Startup si,out Proc pi);
    [DllImport("kernel32",SetLastError=true)] static extern bool AssignProcessToJobObject(IntPtr job,IntPtr process);
    [DllImport("kernel32",SetLastError=true)] static extern uint ResumeThread(IntPtr thread);
    [DllImport("kernel32")] static extern bool TerminateProcess(IntPtr process,uint code);
    [DllImport("kernel32")] static extern bool CloseHandle(IntPtr h);
    [DllImport("kernel32")] static extern uint WaitForSingleObject(IntPtr h,uint ms);
    [DllImport("kernel32")] static extern bool GetExitCodeProcess(IntPtr h,out uint code);
    IntPtr job,process;
    public int Pid {get; private set;}
    public bool Exited { get {return process==IntPtr.Zero || WaitForSingleObject(process,0)!=258;} }
    public uint ExitCode {get{uint status; return GetExitCodeProcess(process,out status)?status:1;}}
    public OwnedServer(string python, string script, string working) {
        Proc pi=new Proc();
        try {
            job=CreateJobObject(IntPtr.Zero,IntPtr.Zero);
            if(job==IntPtr.Zero) throw new Win32Exception();
            var limits=new Extended();limits.basic.flags=0x2000;
            if(!SetInformationJobObject(job,9,ref limits,Marshal.SizeOf(limits)))throw new Win32Exception();
            var si=new Startup();si.size=Marshal.SizeOf(si);
            var cmd=new StringBuilder("\""+python+"\" -I -X utf8 -u \""+script+"\"");
            // CREATE_SUSPENDED | CREATE_NO_WINDOW. No children can escape before assignment.
            if(!CreateProcess(python,cmd,IntPtr.Zero,IntPtr.Zero,false,0x08000004,IntPtr.Zero,working,ref si,out pi))throw new Win32Exception();
            process=pi.process;Pid=pi.pid;
            if(!AssignProcessToJobObject(job,process)||ResumeThread(pi.thread)==uint.MaxValue)throw new Win32Exception();
        } catch { if(process!=IntPtr.Zero)TerminateProcess(process,1);Dispose();throw; }
        finally { if(pi.thread!=IntPtr.Zero)CloseHandle(pi.thread); }
    }
    public void Dispose() {
        if(job!=IntPtr.Zero){CloseHandle(job);job=IntPtr.Zero;}
        if(process!=IntPtr.Zero){CloseHandle(process);process=IntPtr.Zero;}
    }
}
