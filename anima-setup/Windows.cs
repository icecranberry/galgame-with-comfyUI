using System;
using System.IO;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Runtime.InteropServices;
using System.Security.Principal;
using System.Security.Cryptography.X509Certificates;
using Microsoft.Win32;

static class DesktopHost {
    internal const string DesktopName = "Comfy Desktop.exe";
    internal static readonly string State = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Comfy Desktop");
    static readonly string Programs = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs");

    internal static string FindDesktop() {
        foreach (var hive in new [] {RegistryHive.CurrentUser, RegistryHive.LocalMachine})
        foreach (var view in new [] {RegistryView.Registry64, RegistryView.Registry32}) {
            using (var key = RegistryKey.OpenBaseKey(hive, view))
            using (var uninstall = key.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Uninstall")) {
                if (uninstall == null) continue;
                foreach (var id in uninstall.GetSubKeyNames()) {
                    try {
                        using (var app = uninstall.OpenSubKey(id)) {
                            if (app == null || !Convert.ToString(app.GetValue("DisplayName")).StartsWith("Comfy Desktop", StringComparison.OrdinalIgnoreCase)) continue;
                            var icon = Convert.ToString(app.GetValue("DisplayIcon"));
                            if (icon.LastIndexOf(',') >= 0) icon = icon.Substring(0, icon.LastIndexOf(','));
                            icon = icon.Trim().Trim('"');
                            if (DesktopFile(icon)) return icon;
                            var dir = Convert.ToString(app.GetValue("InstallLocation")).Trim('"');
                            if (dir.Length > 0 && DesktopFile(Path.Combine(dir, DesktopName))) return Path.Combine(dir, DesktopName);
                        }
                    } catch (System.Security.SecurityException) {} catch (UnauthorizedAccessException) {}
                }
            }
        }
        foreach (var p in Process.GetProcessesByName("Comfy Desktop")) {
            using (p) {
                try { if (DesktopFile(p.MainModule.FileName)) return p.MainModule.FileName; }
                catch (System.ComponentModel.Win32Exception) {} catch (InvalidOperationException) {}
            }
        }
        return new [] { Programs, Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles) }
            .Select(dir => Path.Combine(dir, "Comfy Desktop", DesktopName)).FirstOrDefault(DesktopFile);
    }
    static bool DesktopFile(string path) {
        return File.Exists(path) && Path.IsPathRooted(path) && !path.StartsWith(@"\") && Path.GetFileName(path).Equals(DesktopName, StringComparison.OrdinalIgnoreCase);
    }

    [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Unicode)]
    struct TrustFile {
        public int size;
        [MarshalAs(UnmanagedType.LPWStr)] public string path;
        public IntPtr file, subject;
    }
    [StructLayout(LayoutKind.Sequential)]
    struct TrustData {
        public int size;
        public IntPtr policy, client;
        public int ui, revocation, choice;
        public IntPtr file;
        public int state;
        public IntPtr data, url;
        public int flags, context;
        public IntPtr settings;
    }
    [DllImport("wintrust.dll", ExactSpelling=true)]
    static extern int WinVerifyTrust(IntPtr hwnd, ref Guid action, ref TrustData data);
    // Verify Authenticode against the Windows trust store, not just the embedded certificate.
    internal static void CheckPublisher(string path) {
        var action = new Guid("00AAC56B-CD44-11D0-8CC2-00C04FC295EE");
        var f = new TrustFile {size = Marshal.SizeOf(typeof(TrustFile)), path = path};
        var data = new TrustData {size = Marshal.SizeOf(typeof(TrustData)), ui = 2, choice = 1,
                                  file = Marshal.AllocHGlobal(f.size), state = 1};
        Marshal.StructureToPtr(f, data.file, false);
        try {
            int code = WinVerifyTrust(new IntPtr(-1), ref action, ref data);
            if (code != 0) throw new InvalidDataException(Copy.SignatureError + code.ToString("X8"));
            using (var cert = new X509Certificate2(X509Certificate.CreateFromSignedFile(path))) {
                if (!String.Equals(cert.GetNameInfo(X509NameType.SimpleName, false), "Drip Artificial Inc", StringComparison.OrdinalIgnoreCase))
                    throw new InvalidDataException(Copy.PublisherError);
            }
        } finally {
            data.state = 2;
            WinVerifyTrust(new IntPtr(-1), ref action, ref data);
            Marshal.DestroyStructure(data.file, typeof(TrustFile));
            Marshal.FreeHGlobal(data.file);
        }
    }

    internal static bool ProcessMatches(int pid, string stamp, Func<string,bool> pathTest) {
        long time;
        if (pid <= 0 || !Int64.TryParse(stamp, out time) || time <= 0) return false;
        try {
            using (var p = Process.GetProcessById(pid))
                return Math.Abs(p.StartTime.ToFileTimeUtc() - time) < 10000 && pathTest(p.MainModule.FileName);
        } catch (ArgumentException) {} catch (InvalidOperationException) {} catch (System.ComponentModel.Win32Exception) {}
        return false;
    }

    // The Python virtual environment launcher can hand off its port to a child process.
    [DllImport("iphlpapi.dll")]
    static extern int GetExtendedTcpTable(IntPtr buffer, ref int bytes, bool order, int family, int kind, int reserved);
    internal sealed class Listener {
        internal int Pid, Port;
        internal bool IPv6;
        internal string Url { get {return "http://"+(IPv6?"[::1]":"127.0.0.1")+":"+Port;} }
    }
    // TCP_TABLE_OWNER_PID_LISTENER. Only local loopback and wildcard binds
    // can be reached through the literal loopback addresses used below.
    internal static List<Listener> Listeners(bool ipv6) {
        var result=new List<Listener>();
        int family=ipv6?23:2, stride=ipv6?56:24;
        int size = 0;
        GetExtendedTcpTable(IntPtr.Zero, ref size, false, family, 3, 0);
        if (size < 4) return result;
        IntPtr buffer = Marshal.AllocHGlobal(size);
        try {
            if (GetExtendedTcpTable(buffer, ref size, false, family, 3, 0) != 0) return result;
            for (int i=0; i<Marshal.ReadInt32(buffer); i++) {
                int row=4+stride*i;
                if (ipv6) {
                    if (Marshal.ReadInt64(buffer,row)!=0 || Marshal.ReadInt32(buffer,row+8)!=0) continue;
                    int tail=Marshal.ReadInt32(buffer,row+12);
                    if (tail!=0 && tail!=0x01000000) continue;
                } else {
                    int ip=Marshal.ReadInt32(buffer,row+4);
                    if (ip!=0x0100007f && ip!=0) continue;
                }
                int offset=row+(ipv6?20:8);
                result.Add(new Listener {
                    Pid=Marshal.ReadInt32(buffer,row+stride-4), IPv6=ipv6,
                    Port=Marshal.ReadByte(buffer,offset)*256+Marshal.ReadByte(buffer,offset+1)
                });
            }
            return result;
        } finally { Marshal.FreeHGlobal(buffer); }
    }
    internal static int LoopbackListener(int port,bool ipv6=false) {
        var owners=Listeners(ipv6).Where(l=>l.Port==port).Select(l=>l.Pid).Distinct().ToArray();
        return owners.Length==1 ? owners[0] : -1;
    }
    [DllImport("advapi32.dll", SetLastError=true)]
    static extern bool OpenProcessToken(IntPtr process, uint access, out IntPtr token);
    [DllImport("kernel32.dll")]
    static extern bool CloseHandle(IntPtr handle);
    internal static bool SameUser(Process process) {
        IntPtr token;
        if (!OpenProcessToken(process.Handle,8,out token)) return false;
        try {
            using (var owner=new WindowsIdentity(token))
            using (var current=WindowsIdentity.GetCurrent()) return current.User.Equals(owner.User);
        } finally { CloseHandle(token); }
    }
}
