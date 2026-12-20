using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Threading;
using System.Windows.Forms;

[assembly: AssemblyTitle("Backframe")]
[assembly: AssemblyProduct("Backframe")]
[assembly: AssemblyDescription("Backframe · 本地离线版")]
[assembly: AssemblyCompany("Backframe")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

static class Program
{
    const string ResourceName = "backframe.html";
    const string MutexName = "BACKFRAME_LOCAL_APP_V1";

    [DllImport("user32.dll")]
    static extern bool SetForegroundWindow(IntPtr hWnd);

    [DllImport("user32.dll")]
    static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);

    [STAThread]
    static void Main(string[] args)
    {
        try
        {
            byte[] payload = ReadResource();
            string fingerprint = Fingerprint(payload);

            // 每个构建独立目录与独立单实例锁：不同版本可以同时开窗口
            string rootDir = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "Backframe");
            string baseDir = Path.Combine(rootDir, fingerprint);
            Directory.CreateDirectory(baseDir);

            string htmlPath = Path.Combine(baseDir, "app.html");

            if (!File.Exists(htmlPath))
            {
                string tmp = htmlPath + "." + Guid.NewGuid().ToString("N") + ".tmp";
                File.WriteAllBytes(tmp, payload);
                if (File.Exists(htmlPath)) File.Delete(htmlPath);
                File.Move(tmp, htmlPath);
            }

            // 清理同一构建目录里的残留临时文件
            foreach (string stale in Directory.GetFiles(baseDir, "*.tmp"))
            {
                try { File.Delete(stale); } catch { }
            }

            PruneOldVersions(rootDir, baseDir);

            // 自检模式：只解包并写日志，不启动窗口
            if (args.Length > 0 && args[0] == "--selftest")
            {
                StringBuilder sb = new StringBuilder();
                sb.AppendLine("html=" + htmlPath);
                sb.AppendLine("bytes=" + payload.Length);
                sb.AppendLine("sha256=" + fingerprint);
                sb.AppendLine("edge=" + (FindEdge() ?? "not found"));
                File.WriteAllText(Path.Combine(baseDir, "selftest.log"), sb.ToString(), new UTF8Encoding(false));
                return;
            }

            bool created;
            using (Mutex mutex = new Mutex(true, MutexName + "_" + fingerprint, out created))
            {
                if (!created)
                {
                    FocusExisting(Path.Combine(baseDir, "edge-profile"));
                    return;
                }
                Launch(htmlPath, baseDir);
            }
        }
        catch (Exception ex)
        {
            MessageBox.Show(
                "Backframe 启动失败：\r\n\r\n" + ex.Message,
                "Backframe",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error);
        }
    }

    static byte[] ReadResource()
    {
        Assembly asm = Assembly.GetExecutingAssembly();
        using (Stream s = asm.GetManifestResourceStream(ResourceName))
        {
            if (s == null) throw new Exception("内置页面资源缺失：" + ResourceName);
            using (MemoryStream ms = new MemoryStream())
            {
                s.CopyTo(ms);
                return ms.ToArray();
            }
        }
    }

    static string Fingerprint(byte[] data)
    {
        using (SHA256 sha = SHA256.Create())
        {
            byte[] hash = sha.ComputeHash(data);
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < 6; i++) sb.Append(hash[i].ToString("x2"));
            return sb.ToString();
        }
    }

    static string FindEdge()
    {
        string pf86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);
        string pf = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
        string[] candidates = new string[]
        {
            Path.Combine(pf86, @"Microsoft\Edge\Application\msedge.exe"),
            Path.Combine(pf, @"Microsoft\Edge\Application\msedge.exe")
        };
        foreach (string c in candidates)
        {
            if (File.Exists(c)) return c;
        }
        return null;
    }

    static void Launch(string htmlPath, string baseDir)
    {
        string url = new Uri(htmlPath).AbsoluteUri;
        string edge = FindEdge();

        if (edge == null)
        {
            Process.Start(new ProcessStartInfo(htmlPath) { UseShellExecute = true });
            return;
        }

        string profile = Path.Combine(baseDir, "edge-profile");
        Directory.CreateDirectory(profile);

        string dbgPort = Environment.GetEnvironmentVariable("BACKFRAME_DEBUG_PORT");
        string dbgArg = string.IsNullOrEmpty(dbgPort) ? "" : (" --remote-debugging-port=" + dbgPort);

        string args = "--app=\"" + url + "\"" +
                      " --window-size=1500,950" +
                      " --no-first-run" +
                      " --no-default-browser-check" +
                      " --disable-extensions" +
                      " --disable-background-mode" +
                      dbgArg +
                      " --user-data-dir=\"" + profile + "\"";

        ProcessStartInfo psi = new ProcessStartInfo(edge, args);
        psi.UseShellExecute = false;
        Process p = Process.Start(psi);

        // 保持互斥量直到应用窗口关闭，避免重复启动
        if (p != null)
        {
            try { p.WaitForExit(); } catch { }
        }
    }

    // 只聚焦本构建自己的窗口：按 Edge 进程命令行里的 profile 路径区分版本
    static void FocusExisting(string profileDir)
    {
        try
        {
            string query = "SELECT ProcessId, CommandLine FROM Win32_Process WHERE Name='msedge.exe'";
            using (System.Management.ManagementObjectSearcher searcher =
                new System.Management.ManagementObjectSearcher(query))
            {
                foreach (System.Management.ManagementObject item in searcher.Get())
                {
                    string cmd = Convert.ToString(item["CommandLine"]);
                    if (string.IsNullOrEmpty(cmd)) continue;
                    if (cmd.IndexOf(profileDir, StringComparison.OrdinalIgnoreCase) < 0) continue;
                    if (cmd.IndexOf("--type=", StringComparison.OrdinalIgnoreCase) >= 0) continue;

                    int pid;
                    if (!int.TryParse(Convert.ToString(item["ProcessId"]), out pid)) continue;

                    try
                    {
                        Process p = Process.GetProcessById(pid);
                        if (p.MainWindowHandle != IntPtr.Zero)
                        {
                            ShowWindow(p.MainWindowHandle, 9);
                            SetForegroundWindow(p.MainWindowHandle);
                            return;
                        }
                    }
                    catch { }
                }
            }
        }
        catch { }
    }

    // 只清理 30 天以上、且不是当前构建的旧版本目录
    static void PruneOldVersions(string rootDir, string keepDir)
    {
        try
        {
            foreach (string dir in Directory.GetDirectories(rootDir))
            {
                if (string.Equals(dir, keepDir, StringComparison.OrdinalIgnoreCase)) continue;
                string name = Path.GetFileName(dir);
                if (name.Length != 12) continue; // 版本目录名就是 12 位指纹
                try
                {
                    if (Directory.GetLastWriteTimeUtc(dir) > DateTime.UtcNow.AddDays(-30)) continue;
                    Directory.Delete(dir, true);
                }
                catch { }
            }
        }
        catch { }
    }
}