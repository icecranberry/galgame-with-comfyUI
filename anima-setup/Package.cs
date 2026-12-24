using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Runtime.InteropServices;
using System.Security.AccessControl;
using System.Security.Cryptography;
using System.Threading;
using System.Windows.Forms;

sealed class Asset {
    internal readonly string PathName, Hash, FileName, Category;
    internal readonly long Size;
    internal Asset(string path, long size, string hash) {
        PathName = path; Size = size; Hash = hash;
        FileName = Path.GetFileName(path);
        Category = Path.GetFileName(Path.GetDirectoryName(path));
    }
}

partial class Package : IDisposable {
    internal static IEnumerable<Asset> Models { get { return All.Where(a => a.FileName.EndsWith(".safetensors")); } }
    readonly ZipArchive archive;
    readonly Action<string,string,int,Installer.Activity> report;
    readonly CancellationToken token;
    readonly byte[] buffer = new byte[1024 * 1024];
    internal Package(Action<string,string,int,Installer.Activity> status, CancellationToken cancel) {
        report = status; token = cancel;
        string path = Path.ChangeExtension(Application.ExecutablePath, ".zip");
        if (!File.Exists(path)) path=Path.Combine(Application.StartupPath,ZipName);
        try {
            if (!File.Exists(Local(All[0])) && File.Exists(path))
                archive = new ZipArchive(File.OpenRead(path), ZipArchiveMode.Read);
            foreach (Asset a in All) {
                if (archive != null) {
                    var entry = archive.GetEntry(a.PathName);
                    if (entry == null || entry.Length != a.Size) throw Missing(a);
                } else {
                    // A successful migration removes only these extracted files.
                    // On retry consult the installed library before requiring a source.
                    if (Models.Contains(a)) continue;
                    FileInfo file = new FileInfo(Local(a));
                    if (!file.Exists || file.Length != a.Size) throw Missing(a);
                }
                if (a.PathName.StartsWith("Licenses/", StringComparison.Ordinal))
                    using (var file=Open(a))
                        if (!Check(a,file,null,Copy.CheckLicense)) throw Missing(a);
            }
        } catch { Dispose(); throw; }
    }
    internal void Progress(string what, string info, int pct, Installer.Activity activity=Installer.Activity.Working) {
        token.ThrowIfCancellationRequested();
        report(what, info, pct, activity);
    }
    static string Local(Asset a) {
        return Path.GetFullPath(Path.Combine(Application.StartupPath, a.PathName));
    }
    static InvalidDataException Missing(Asset a) {
        return new InvalidDataException(String.Format(Copy.Missing, a.FileName));
    }
    Stream Open(Asset a) {
        if (archive != null) return archive.GetEntry(a.PathName).Open();
        if (!File.Exists(Local(a))) throw Missing(a);
        return File.OpenRead(Local(a));
    }
    public void Dispose() { if (archive != null) archive.Dispose(); }
    bool Check(Asset a, Stream input, Stream output, string label) {
        long done = 0;
        int previous = -1;
        using (var sha = SHA256.Create()) {
            int n;
            while ((n = input.Read(buffer, 0, buffer.Length)) > 0) {
                token.ThrowIfCancellationRequested();
                if (done + n > a.Size) return false;
                sha.TransformBlock(buffer, 0, n, null, 0);
                if (output != null) output.Write(buffer, 0, n);
                done += n;
                int percent = (int)(done * 100 / a.Size);
                if (percent != previous) {
                    Progress(label, a.FileName, percent);
                    previous = percent;
                }
            }
            sha.TransformFinalBlock(buffer, 0, 0);
            return done == a.Size && BitConverter.ToString(sha.Hash).Replace("-", "").Equals(a.Hash, StringComparison.OrdinalIgnoreCase);
        }
    }
    internal void VerifyResources() {
        foreach (var a in All.Where(a=>!a.PathName.StartsWith("Licenses/", StringComparison.Ordinal)))
            using (var input = Open(a))
                if (!Check(a, input, null, Copy.VerifyPackage)) throw new InvalidDataException(a.FileName);
    }
    internal static void CheckSpace(string dir, long size) {
        var d = new DriveInfo(Path.GetPathRoot(dir));
        if (d.AvailableFreeSpace < size + 128 * 1024 * 1024)
            throw new IOException(String.Format(Copy.Space, d.Name, size / 1073741824.0 + .13));
    }
    internal void Stage(Asset a, string temp) {
        using (var input = Open(a))
        using (var output = new FileStream(temp, FileMode.CreateNew, FileAccess.Write, FileShare.None)) {
            if (!Check(a, input, output, a == All[0] ? Copy.VerifyDesktop : Copy.Installing))
                throw new InvalidDataException(a.FileName + Copy.HashError);
            output.Flush(true);
        }
    }

    // Prepare every missing file first. Never replace a user's existing model.
    internal int Install(Session session) {
        session.CheckOwner();
        var pending = new List<Asset>();
        foreach (var model in Models) {
            bool found = false;
            foreach (string folder in session.Search[model.Category]) {
                string path = Path.Combine(folder, model.FileName);
                if (!File.Exists(path)) continue;
                using (var file = File.OpenRead(path)) {
                    if (file.Length != model.Size || !Check(model, file, null, Copy.CheckingExisting))
                        throw new IOException(Copy.Conflict + path);
                }
                found = true;
                break;
            }
            if (!found) pending.Add(model);
        }
        if (pending.Count == 0) return pending.Count;
        if (archive==null)
            foreach (var a in pending)
                if (!File.Exists(Local(a)) || new FileInfo(Local(a)).Length!=a.Size) throw Missing(a);
        CheckSpace(session.Target, pending.Sum(a => a.Size));
        var staged = new Dictionary<string,string>();
        try {
            foreach (var a in pending) {
                token.ThrowIfCancellationRequested();
                session.CheckOwner();
                string folder = session.Destination(a.Category);
                Directory.CreateDirectory(folder);
                string temp = Path.Combine(folder, ".anima-" + Guid.NewGuid().ToString("N") + ".partial");
                staged.Add(temp, Path.Combine(folder, a.FileName));
                Stage(a, temp);
            }
            token.ThrowIfCancellationRequested();
            session.CheckOwner();
            foreach (var a in pending) session.Destination(a.Category);
            foreach (var pair in staged) File.Move(pair.Key, pair.Value);
            return pending.Count;
        } finally {
            foreach (var temp in staged.Keys) if (File.Exists(temp)) File.Delete(temp);
        }
    }

    // Delete by the exact handle we hashed, never by a path looked up a second time.
    // FileDispositionInfo is standard Windows file deletion, subject to normal ACLs.
    [DllImport("kernel32.dll", SetLastError=true)]
    static extern bool SetFileInformationByHandle(Microsoft.Win32.SafeHandles.SafeFileHandle handle,
        int infoClass, ref int disposition, int size);

    static bool IsExtractedCopy(Asset a, string[] active) {
        string path=Local(a);
        string folder=Path.GetDirectoryName(path);
        if (active.Any(d=>String.Equals(Path.GetFullPath(d).TrimEnd('\\'),folder,StringComparison.OrdinalIgnoreCase)))
            return false;
        if (path.StartsWith(@"\\") || new DriveInfo(Path.GetPathRoot(path)).DriveType!=DriveType.Fixed) return false;
        if ((File.GetAttributes(path) & (FileAttributes.ReadOnly | FileAttributes.ReparsePoint))!=0) return false;
        for (var dir=new DirectoryInfo(folder); dir!=null; dir=dir.Parent)
            if ((dir.Attributes & FileAttributes.ReparsePoint)!=0) return false;
        return true;
    }

    internal bool HasCopies {
        get { return archive==null && Models.Any(a=>File.Exists(Local(a))); }
    }

    // Hold all four library files open without delete sharing for the entire cleanup.
    // This also protects an active model reached through a junction or a hard link.
    internal string CleanCopies(Dictionary<string,string[]> search, Action committing) {
        if (!HasCopies) return "";
        var library=new List<FileStream>();
        var copies=new List<FileStream>();
        int kept=0, removed=0;
        try {
            foreach (var a in Models) {
                string path=search[a.Category].Select(d=>Path.Combine(d,a.FileName)).FirstOrDefault(File.Exists);
                if (path==null) throw new IOException(String.Format(Copy.LibraryMissing, a.FileName));
                var installed=File.OpenRead(path);
                library.Add(installed);
                if (installed.Length!=a.Size || !Check(a,installed,null,Copy.VerifyLibrary))
                    throw new IOException(Copy.LibraryError + path);
            }
            foreach (var a in Models) {
                if (!File.Exists(Local(a))) continue;
                kept++;
                FileStream file=null;
                try {
                    if (!IsExtractedCopy(a,search[a.Category])) continue;
                    file=new FileStream(Local(a), FileMode.Open, FileSystemRights.Read | FileSystemRights.Delete,
                        FileShare.Read, 65536, FileOptions.SequentialScan);
                    if (file.Length!=a.Size || !Check(a,file,null,Copy.VerifyCopies)) continue;
                    copies.Add(file);
                    file=null;
                } catch (IOException) {} catch (UnauthorizedAccessException) {}
                finally { if (file!=null) file.Dispose(); }
            }
            token.ThrowIfCancellationRequested();
            committing();
            foreach (var file in copies) {
                int delete=1;
                if (SetFileInformationByHandle(file.SafeFileHandle,4,ref delete,sizeof(int))) {
                    removed++;
                    kept--;
                }
            }
            return (removed>0 ? Copy.Removed : "") +
                (kept>0 ? String.Format(Copy.Kept, kept) : "");
        } finally {
            foreach (var file in copies) file.Dispose();
            foreach (var file in library) file.Dispose();
        }
    }
}
