using System;
using System.IO;
using System.Threading;
using Microsoft.UI.Xaml;

namespace NavaAgent;
public partial class App : Application
{
    private MainWindow? window;
    private Mutex? instance;
    public App() { InitializeComponent(); UnhandledException += (_, e) => { Directory.CreateDirectory(Store.Root); File.AppendAllText(Path.Combine(Store.Root,"crash.log"), DateTime.Now+" "+e.Exception+Environment.NewLine); }; }
    protected override async void OnLaunched(LaunchActivatedEventArgs args)
    {
        var commandLine = Environment.GetCommandLineArgs();
        if (commandLine.Length > 1 && commandLine[1] == "--capture")
        {
            if (commandLine.Length != 3 || string.IsNullOrWhiteSpace(commandLine[2]))
            {
                Environment.ExitCode = 2;
                Exit();
                return;
            }

            var output = commandLine[2];
            try
            {
                Directory.CreateDirectory(output);
                if (string.IsNullOrWhiteSpace(Environment.GetEnvironmentVariable("NAVA_AGENT_DATA")))
                    throw new InvalidOperationException("Set NAVA_AGENT_DATA to the test profile before capturing.");

                instance = new Mutex(true, "Local\\NavaAgent.Desktop", out var first);
                if (!first)
                    throw new InvalidOperationException("CYRA is already running. Capture did not open a window.");

                window = new MainWindow(captureMode: true);
                window.Activate();
                await UiCapture.Run(window, output);
            }
            catch (Exception error)
            {
                UiCapture.LogError(output, "Startup or capture", error);
            }
            finally
            {
                window?.Close();
                Exit();
            }
            return;
        }

        Directory.CreateDirectory(Store.Root);
        try
        {
            instance = new Mutex(true, "Local\\NavaAgent.Desktop", out var first);
            if (!first)
            {
                Desktop.ActivateNava();
                Exit();
                return;
            }
            window = new MainWindow();
            window.Activate();
        }
        catch (Exception error)
        {
            File.AppendAllText(Path.Combine(Store.Root, "crash.log"), error.ToString());
            throw;
        }
    }
}
