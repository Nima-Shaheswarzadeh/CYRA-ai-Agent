using Microsoft.UI;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Media;
using Windows.UI;
using Windows.UI.ViewManagement;

namespace NavaAgent;

internal sealed class Theme(Settings settings)
{
    public bool Dark=>settings.Theme==2||(settings.Theme==0&&new UISettings().GetColorValue(UIColorType.Background).R<100);
    public static SolidColorBrush Brush(byte r,byte g,byte b,byte a=255)=>new(Color.FromArgb(a,r,g,b));
    SolidColorBrush Resource(string key, SolidColorBrush fallback)
    {
        var resources = Application.Current.Resources;
        return Find(resources, key, Dark ? "Dark" : "Light") ?? fallback;
    }

    static SolidColorBrush? Find(ResourceDictionary resources, string key, string theme)
    {
        if (resources.ThemeDictionaries.TryGetValue(theme, out var selected) &&
            selected is ResourceDictionary dictionary && dictionary.TryGetValue(key, out var value) &&
            value is SolidColorBrush themed)
            return themed;
        for (var index = resources.MergedDictionaries.Count - 1; index >= 0; index--)
        {
            var brush = Find(resources.MergedDictionaries[index], key, theme);
            if (brush != null) return brush;
        }
        // A global lookup can resolve against the system theme instead of this window.
        return null;
    }

    SolidColorBrush TextResource(string key, byte darkValue, byte lightValue)
    {
        var shade = Dark ? darkValue : lightValue;
        var fallback = Brush(shade, shade, shade);
        var brush = Resource(key, fallback);
        var color = brush.Color;
        // WinUI aliases can still resolve using the app theme inside an explicit dictionary.
        var brightness = (color.R * 0.21 + color.G * 0.72 + color.B * 0.07);
        return (Dark ? brightness > 150 : brightness < 130) && color.A >= 128 ? brush : fallback;
    }
    public SolidColorBrush Surface => Resource("CardBackgroundFillColorDefaultBrush", Dark ? Brush(43,43,43) : Brush(255,255,255));
    public SolidColorBrush Muted => TextResource("TextFillColorSecondaryBrush", 190, 96);
    public SolidColorBrush Ink => TextResource("TextFillColorPrimaryBrush", 255, 26);
    public SolidColorBrush Accent => Resource("AccentFillColorDefaultBrush", new(new UISettings().GetColorValue(UIColorType.Accent)));
    public SolidColorBrush WorkspaceBackground => Resource("SolidBackgroundFillColorBaseBrush", Dark ? Brush(32,32,32) : Brush(243,243,243));
    public SolidColorBrush ComposerBackground => Resource("ControlFillColorDefaultBrush", Dark ? Brush(45,45,45) : Brush(255,255,255));
    public SolidColorBrush CardBorder => Resource("CardStrokeColorDefaultBrush", Dark ? Brush(255,255,255,18) : Brush(0,0,0,15));
    public SolidColorBrush UserMessageBackground => Resource("SubtleFillColorSecondaryBrush", Dark ? Brush(50,50,50) : Brush(240,240,240));
    public SolidColorBrush AccentForeground => Resource("TextOnAccentFillColorPrimaryBrush", Dark ? Brush(0,0,0) : Brush(255,255,255));
    public static readonly CornerRadius ComposerRadius = new(12);
    public Color CaptionForeground => Dark?Colors.White:Colors.Black;
    public static SolidColorBrush Transparent => new(Colors.Transparent);
    public static SolidColorBrush InitialActivityBrush => new(Color.FromArgb(255,165,144,255));
    public const double Spacing18 = 18;
    public const double MinHeight90 = 90;
    public const double MaxHeight165 = 165;
    public const double FontSize15 = 15;
    public const double MinWidth170 = 170;
    public const double FontSize12 = 12;
    public const double OpacityPoint65 = .65;
    public const double FontSize13 = 13;
    public const double OpacityPoint6 = .6;
    public const double Spacing4 = 4;
    public const double ColumnSpacing12 = 12;
    public const double Width10 = 10;
    public const double Height10 = 10;
    public const double Spacing10 = 10;
    public const double MinHeight32 = 32;
    public const double MinHeight76 = 76;
    public const double MaxHeight160 = 160;
    public const double FontSize14 = 14;
    public const double OpenPaneLength248 = 248;
    public const double CompactPaneLength48 = 48;
    public const double RowSpacing12 = 12;
    public const double MinWidth180 = 180;
    public const double Spacing20 = 20;
    public const double MaxWidth930 = 930;
    public const double Spacing7 = 7;
    public const double RowSpacing18 = 18;
    public const double Spacing16 = 16;
    public const double Spacing12 = 12;
    public const double ColumnSpacing10 = 10;
    public const double Spacing9 = 9;
    public const double Opacity1 = 1;
    public const double MinHeight130 = 130;
    public const double ColumnSpacing24 = 24;
    public const double MinHeight40 = 40;
    public const double Width220 = 220;
    public const double MaxHeight460 = 460;
    public const double Spacing14 = 14;
    public const string TextFontFamily = "Segoe UI Variable Text";
    public const string DisplayFontFamily = "Segoe UI Variable Display";
    public const string IconFontFamily = "Segoe Fluent Icons";
    public static readonly CornerRadius CornerRadius14 = new(14);
    public static readonly Thickness Padding16 = new(16);
    public static readonly Thickness BorderThickness0 = new(0);
    public static readonly CornerRadius CornerRadius9 = new(9);
    public static readonly CornerRadius CornerRadius10 = new(10);
    public static readonly Thickness Padding22_11_22_11 = new(22,11,22,11);
    public static readonly Thickness Padding14_11_14_11 = new(14,11,14,11);
    public static readonly CornerRadius CornerRadius8 = new(8);
    public static readonly Thickness BorderThickness1 = new(1);
    public static readonly CornerRadius CornerRadius4 = new(4);
    public static readonly Thickness Padding12_6_12_6 = new(12,6,12,6);
    public static readonly Thickness Padding12 = new(12);
    public static readonly Thickness Margin16_8_16_16 = new(16,8,16,16);
    public static readonly Thickness Padding28_20_28_24 = new(28,20,28,24);
    public static readonly Thickness Padding16_6_16_6 = new(16,6,16,6);
    public static readonly Thickness Margin0_0_0_6 = new(0,0,0,6);
    public static readonly Thickness Margin0_24_0_16 = new(0,24,0,16);
    public static readonly Thickness Padding0_0_16_0 = new(0,0,16,0);
    public static readonly Thickness Margin0_20_0_8 = new(0,20,0,8);
    public const double FontSize18 = 18;
    public const double FontSize29 = 29;
    public const double FontSize11 = 11;
    public static readonly Thickness CardPadding = new(22);
    public static readonly Thickness WelcomeScrollPadding = new(0,0,16,0);
    public static readonly Thickness ComposerCardPadding = new(16);
    public static readonly Thickness SettingsRowPadding = new(16,12,16,12);
    public static readonly Thickness SettingsGroupMargin = new(0,20,0,8);
    public static readonly Windows.Graphics.SizeInt32 InitialWindowSize = new(1260,880);
    public const double DisplayFontThreshold = 24;
    public const double FontSize16 = 16;
    public const double FontSize19 = 19;
    public const double FontSize20 = 20;
    public const double FontSize28 = 28;
}
