using System.Runtime.InteropServices;

namespace NavaAgent;

internal enum UiSound : uint
{
    Start = 0x40,
    Success = 0,
    Error = 0x10
}

internal static class UiSounds
{
    [DllImport("user32.dll")]
    static extern bool MessageBeep(uint type);

    internal static void Play(UiSound sound) => MessageBeep((uint)sound);
}
