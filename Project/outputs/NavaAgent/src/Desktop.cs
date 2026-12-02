using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Xml.Linq;
using System.Text.RegularExpressions;

namespace NavaAgent;
public static class Desktop
{
    [DllImport("user32.dll")] static extern int GetSystemMetrics(int index);
    static Rectangle VirtualScreen => new(GetSystemMetrics(76),GetSystemMetrics(77),GetSystemMetrics(78),GetSystemMetrics(79));
    [DllImport("user32.dll")] static extern bool SetCursorPos(int x,int y);
    [DllImport("user32.dll")] static extern void mouse_event(uint flags,uint x,uint y,int data,UIntPtr extra);
    [DllImport("user32.dll")] static extern void keybd_event(byte key,byte scan,uint flags,UIntPtr extra);
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
    [DllImport("user32.dll")] static extern bool ShowWindow(IntPtr h,int command);
    [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern IntPtr FindWindow(string? className,string title);
    public static void ActivateNava() => RestoreFocus(FindWindow(null,"CYRA"));
    public static IntPtr Foreground() => GetForegroundWindow();
    [DllImport("user32.dll")]static extern uint GetWindowThreadProcessId(IntPtr h,out uint id);
    public static void SubmitBrowser()
    {
        GetWindowThreadProcessId(GetForegroundWindow(),out var id);
        using var process=Process.GetProcessById((int)id);
        if(!process.ProcessName.Equals("msedge",StringComparison.OrdinalIgnoreCase))throw new InvalidOperationException("Edge is not the foreground application; submission was not attempted.");
        keybd_event(0x0D,0,0,UIntPtr.Zero);keybd_event(0x0D,0,2,UIntPtr.Zero);
    }
    public static void RestoreFocus(IntPtr h) { if(h!=IntPtr.Zero) { ShowWindow(h,9); SetForegroundWindow(h); } }
    public static void Minimize(IntPtr h) => ShowWindow(h,6);
    [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern int GetWindowText(IntPtr h,StringBuilder text,int max);
    [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc callback,IntPtr data);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h,out Rect rect);
    [DllImport("user32.dll")] public static extern short GetAsyncKeyState(int key);
    [DllImport("user32.dll",SetLastError=true)] static extern uint SendInput(uint count,Input[] inputs,int size);
    delegate bool EnumProc(IntPtr h,IntPtr data);
    [StructLayout(LayoutKind.Sequential)] struct Rect { public int Left,Top,Right,Bottom; }
    [StructLayout(LayoutKind.Sequential)] struct Input { public uint Type; public InputUnion Data; }
    [StructLayout(LayoutKind.Explicit)] struct InputUnion { [FieldOffset(0)] public KeyboardInput Keyboard; [FieldOffset(0)] public MouseInput Mouse; }
    [StructLayout(LayoutKind.Sequential)] struct KeyboardInput { public ushort Vk,Scan; public uint Flags,Time; public UIntPtr Extra; }
    [StructLayout(LayoutKind.Sequential)] struct MouseInput { public int X,Y; public uint Data,Flags,Time; public UIntPtr Extra; }
    public static object Describe()
    {
        var foreground=GetForegroundWindow(); var windows=new List<object>();
        EnumWindows((h,_)=>{ if(IsWindowVisible(h)) { var title=new StringBuilder(512); GetWindowText(h,title,512); if(title.Length>0 && windows.Count<45) { GetWindowRect(h,out var r); windows.Add(new { title=title.ToString(), foreground=h==foreground, x=r.Left,y=r.Top,width=r.Right-r.Left,height=r.Bottom-r.Top }); }} return true; },IntPtr.Zero);
        var b=VirtualScreen;
        return new { screen=new { x=b.X,y=b.Y,width=b.Width,height=b.Height },windows };
    }
    public static string Screenshot()
    {
        var b=VirtualScreen;
        using var bitmap=new Bitmap(b.Width,b.Height);
        using(var g=Graphics.FromImage(bitmap)) g.CopyFromScreen(b.Location,Point.Empty,b.Size);
        using var stream=new MemoryStream(); bitmap.Save(stream,ImageFormat.Png);
        return Convert.ToBase64String(stream.ToArray());
    }
    public static string OptimizedScreenshot(int maxEdge)
    {
        var b=VirtualScreen;using var original=new Bitmap(b.Width,b.Height);
        using(var g=Graphics.FromImage(original))g.CopyFromScreen(b.Location,Point.Empty,b.Size);
        var scale=Math.Min(1d,Math.Clamp(maxEdge,800,1920)/(double)Math.Max(b.Width,b.Height));
        using var resized=new Bitmap(Math.Max(1,(int)(b.Width*scale)),Math.Max(1,(int)(b.Height*scale)));
        using(var g=Graphics.FromImage(resized)){g.InterpolationMode=System.Drawing.Drawing2D.InterpolationMode.HighQualityBicubic;g.DrawImage(original,0,0,resized.Width,resized.Height);}
        using var stream=new MemoryStream();using var quality=new EncoderParameters(1);quality.Param[0]=new EncoderParameter(System.Drawing.Imaging.Encoder.Quality,65L);
        resized.Save(stream,ImageCodecInfo.GetImageEncoders().First(e=>e.MimeType=="image/jpeg"),quality);
        return Convert.ToBase64String(stream.ToArray());
    }
    static byte[] Keys(string text) => text.Split('+').Select(k=>k.Trim().ToUpperInvariant()).Select(k=>k switch {
        "CTRL" or "CONTROL" => (byte)0x11, "ALT" => (byte)0x12, "SHIFT" => (byte)0x10, "WIN" => (byte)0x5B,
        "ENTER" => (byte)0x0D, "TAB" => (byte)0x09, "ESC" or "ESCAPE" => (byte)0x1B, "BACKSPACE" => (byte)0x08,
        "DELETE" => (byte)0x2E,"SPACE" => (byte)0x20, "UP" => (byte)0x26,"DOWN" => (byte)0x28,"LEFT" => (byte)0x25,"RIGHT" => (byte)0x27,
        "HOME" => (byte)0x24,"END" => (byte)0x23,"PAGEUP" => (byte)0x21,"PAGEDOWN" => (byte)0x22,
        _ when k.Length==1 && char.IsAsciiLetterOrDigit(k[0]) => (byte)k[0],
        _ when k.StartsWith("F") && int.TryParse(k.Substring(1),out var n) && n>=1 && n<=12 => (byte)(0x6F+n),
        _ => throw new InvalidDataException("کلید پشتیبانی نمی‌شود: "+k)
    }).ToArray();
    public static void ValidateKey(string key) { if(string.IsNullOrWhiteSpace(key)) throw new InvalidDataException("کلید خالی"); _=Keys(key); }
    public static async Task<string> Execute(AgentAction a,Settings settings,CancellationToken ct)
    {
        ct.ThrowIfCancellationRequested();
        if(a.Type=="powershell") {
            if(!settings.AllowPowerShell) throw new InvalidOperationException("PowerShell در تنظیمات غیرفعال است.");
            return await Shell(a.Command,ct);
        }
        if(a.Type=="observe") return System.Text.Json.JsonSerializer.Serialize(Describe(),Store.Json);
        if(a.Type=="wait") { await Task.Delay(Math.Clamp(a.Amount,100,10000),ct); return "Wait completed"; }
        if(!settings.AllowDesktop) throw new InvalidOperationException("کنترل دسکتاپ غیرفعال است.");
        switch(a.Type) {
            case "click": case "double_click":
                var screen=VirtualScreen;
                if(!screen.Contains(a.X,a.Y)) throw new InvalidDataException("مختصات بیرون صفحه است.");
                if(!SetCursorPos(a.X,a.Y)) throw new InvalidOperationException("جابجایی نشانگر انجام نشد.");
                for(var i=0;i<(a.Type=="double_click"?2:1);i++) { ct.ThrowIfCancellationRequested(); mouse_event(0x02,0,0,0,UIntPtr.Zero); mouse_event(0x04,0,0,0,UIntPtr.Zero); if(i==0 && a.Type=="double_click") await Task.Delay(80,ct); } break;
            case "type":
                foreach(char c in a.Text) { ct.ThrowIfCancellationRequested(); var inputs=new[]{ new Input{Type=1,Data=new InputUnion{Keyboard=new KeyboardInput{Scan=c,Flags=4}}}, new Input{Type=1,Data=new InputUnion{Keyboard=new KeyboardInput{Scan=c,Flags=6}}} }; if(SendInput(2,inputs,Marshal.SizeOf<Input>())!=2) throw new InvalidOperationException("تایپ انجام نشد؛ ممکن است پنجره سطح دسترسی بالاتری داشته باشد."); } break;
            case "key":
                var keys=Keys(a.Key); try { foreach(var k in keys) { ct.ThrowIfCancellationRequested(); keybd_event(k,0,0,UIntPtr.Zero); } } finally { foreach(var k in keys.Reverse()) keybd_event(k,0,2,UIntPtr.Zero); } break;
            case "scroll": mouse_event(0x0800,0,0,Math.Clamp(a.Amount,-10,10)*120,UIntPtr.Zero); break;
            default: throw new InvalidDataException("عملیات ناشناخته");
        }
        await Task.Delay(300,ct); return "Executed "+a.Type;
    }
    public static async Task<string> Shell(string command,CancellationToken ct)
    {
        if(string.IsNullOrWhiteSpace(command)) throw new InvalidDataException("فرمان خالی");
        using var p=new Process{StartInfo=new ProcessStartInfo("powershell.exe") { UseShellExecute=false, CreateNoWindow=true, RedirectStandardOutput=true,RedirectStandardError=true,StandardOutputEncoding=Encoding.UTF8,StandardErrorEncoding=Encoding.UTF8 }};
        p.StartInfo.ArgumentList.Add("-NoLogo"); p.StartInfo.ArgumentList.Add("-NoProfile"); p.StartInfo.ArgumentList.Add("-NonInteractive"); p.StartInfo.ArgumentList.Add("-EncodedCommand");
        p.StartInfo.ArgumentList.Add(Convert.ToBase64String(Encoding.Unicode.GetBytes("[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new(); $ProgressPreference='SilentlyContinue'; $ErrorActionPreference='Stop';\n"+command)));
        p.Start(); var output=p.StandardOutput.ReadToEndAsync(); var error=p.StandardError.ReadToEndAsync();
        using var timeout=CancellationTokenSource.CreateLinkedTokenSource(ct); timeout.CancelAfter(TimeSpan.FromSeconds(60));
        using var reg=timeout.Token.Register(()=>{ try { if(!p.HasExited) p.Kill(true); } catch {} });
        await p.WaitForExitAsync(timeout.Token); var result=$"ExitCode: {p.ExitCode}\n{await output}\n{DecodeShellError(await error)}";
        return result.Length>14000 ? result.Substring(0,14000)+"\n[truncated]" : result;
    }
    public static string DecodeShellError(string text)
    {
        var marker=text.IndexOf("#< CLIXML",StringComparison.Ordinal);if(marker<0)return text;
        var start=text.IndexOf("<Objs",marker,StringComparison.Ordinal);var end=text.LastIndexOf("</Objs>",StringComparison.Ordinal);if(start<0||end<start)return text;
        try{var doc=XDocument.Parse(text[start..(end+7)]);var messages=doc.Descendants().Where(e=>e.Name.LocalName=="S"&&e.Attribute("S")?.Value is "Error" or "Warning" or "Information").Select(e=>Regex.Replace(e.Value,"_x([0-9A-Fa-f]{4})_",m=>((char)Convert.ToInt32(m.Groups[1].Value,16)).ToString()));return text[..marker]+string.Join("\n",messages)+text[(end+7)..];}catch{return text;}
    }
}
