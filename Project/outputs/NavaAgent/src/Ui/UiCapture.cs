using System;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Runtime.InteropServices;
using System.Threading.Tasks;

namespace NavaAgent;

internal static class UiCapture
{
    [StructLayout(LayoutKind.Sequential)]
    struct WindowRect
    {
        public int Left, Top, Right, Bottom;
    }

    const int ExtendedFrameBounds = 9;

    [DllImport("dwmapi.dll")]
    static extern int DwmGetWindowAttribute(IntPtr window, int attribute, out WindowRect rect, int size);

    internal static async Task Run(MainWindow window, string output)
    {
        var handle = WinRT.Interop.WindowNative.GetWindowHandle(window);
        window.AppWindow.Resize(Theme.InitialWindowSize);
        try { window.VerifyCaptureContinuity(); }
        catch (Exception error) { LogError(output, "Navigation and shell continuity", error); }

        var states = new[] { "empty", "draft", "sample", "running", "model-flyout-open" };
        foreach (var language in new[] { "fa", "en" })
        foreach (var (theme, name) in new[] { (1, "light"), (2, "dark") })
        foreach (var state in states)
            await CaptureFrame(window, handle, output, language, theme, 0, $"{language}-{name}-chat-{state}.png", state);

        window.AppWindow.Resize(new Windows.Graphics.SizeInt32(900, 600));
        foreach (var language in new[] { "fa", "en" })
            await CaptureFrame(window, handle, output, language, 2, 0, $"{language}-dark-chat-900x600.png", "sample");
    }

    static async Task CaptureFrame(MainWindow window, IntPtr handle, string output,
        string language, int theme, int page, string file, string? sample = null)
    {
        try
        {
            window.PrepareCapture(language, theme, page, sample);
            await Task.Delay(800);
            window.Activate();
            Desktop.RestoreFocus(handle);
            if (sample != null) window.PresentCaptureState(sample);
            await Task.Delay(sample == "model-flyout-open" ? 350 : 100);
            if (Desktop.Foreground() != handle)
                throw new InvalidOperationException("CYRA could not become the foreground window.");

            var result = DwmGetWindowAttribute(handle, ExtendedFrameBounds, out var rect, Marshal.SizeOf<WindowRect>());
            Marshal.ThrowExceptionForHR(result);
            if (rect.Right <= rect.Left || rect.Bottom <= rect.Top)
                throw new InvalidOperationException("DWM returned an empty window frame.");

            using var bitmap = new Bitmap(rect.Right - rect.Left, rect.Bottom - rect.Top);
            using (var graphics = Graphics.FromImage(bitmap))
                graphics.CopyFromScreen(rect.Left, rect.Top, 0, 0, bitmap.Size);
            bitmap.Save(Path.Combine(output, file), ImageFormat.Png);
        }
        catch (Exception error)
        {
            LogError(output, file, error);
        }
    }

    internal static void LogError(string output, string step, Exception error)
    {
        var message = $"{step}: {error}{Environment.NewLine}";
        try { File.AppendAllText(Path.Combine(output, "capture-errors.txt"), message); }
        catch (Exception logError) { Debug.WriteLine(message + logError); }
    }
}
