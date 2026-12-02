using System.Text;
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.UI;
using Microsoft.UI.Text;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Automation;
using Microsoft.UI.Xaml.Controls;
using Microsoft.UI.Xaml.Media;
using Microsoft.UI.Xaml.Media.Animation;
using Microsoft.UI.Xaml.Media.Imaging;
using Ellipse = Microsoft.UI.Xaml.Shapes.Ellipse;
using Windows.ApplicationModel.DataTransfer;
using Windows.UI;
using Windows.UI.ViewManagement;

namespace NavaAgent;

internal sealed class ChatView(Settings settings, Controls ui, Theme theme, ConversationState conversation, Func<TextBox> getGoal, DropDownButton model, Button start, Button stop, StackPanel timeline, Grid activityStrip, TextBlock activity, TextBlock activityProvider, Ellipse ring, Func<bool> isRunning, Func<bool> isClosed, Action rebuildChat, Action populateModels)
{
    bool Fa => settings.Language != "en";
    string L(string fa, string en) => Fa ? fa : en;
    StackPanel? welcome;
    Grid? chatHeader;
    ScrollViewer? welcomeScroll;
    ScrollViewer? chatScroll;
    Border? activityPill;
    Grid? composerControls;
    Grid? inputLayer;
    CancellationTokenSource? reveal;
    public void CancelReveal() => reveal?.Cancel();
    public void DetachComposer(TextBox goal) => DetachInput();
    public void Detach()
    {
        if(chatScroll?.Content is Border scrollBody)scrollBody.Child=null;
        if(chatScroll!=null){chatScroll.Content=null;chatScroll=null;}
        if(activityPill!=null)activityPill.Child=null;DetachInput();
        if(composerControls!=null){composerControls.Children.Remove(model);composerControls.Children.Remove(start);composerControls.Children.Remove(stop);}
        activityPill=null;inputLayer=null;composerControls=null;
        foreach(var e in new FrameworkElement[]{timeline,getGoal(),model,start,activityStrip})Controls.Detach(e);
    }
    public UIElement Build()
    {
        populateModels();
        var grid=new Grid{RowSpacing=Theme.RowSpacing18};grid.RowDefinitions.Add(new(){Height=GridLength.Auto});grid.RowDefinitions.Add(new(){Height=new GridLength(1,GridUnitType.Star)});grid.RowDefinitions.Add(new(){Height=GridLength.Auto});grid.RowDefinitions.Add(new(){Height=GridLength.Auto});
        var top=new Grid{Height=48,Visibility=timeline.Children.Count==0?Visibility.Collapsed:Visibility.Visible};chatHeader=top;top.ColumnDefinitions.Add(new(){Width=new GridLength(1,GridUnitType.Star)});top.ColumnDefinitions.Add(new(){Width=GridLength.Auto});var title=ui.Txt(L("گفت‌وگو","Chat"),Theme.FontSize16);title.FontWeight=FontWeights.SemiBold;title.VerticalAlignment=VerticalAlignment.Center;top.Children.Add(title);var fresh=ui.ActionButton(L("گفت‌وگوی تازه","New conversation"),"\uE710",()=>{if(isRunning())return;reveal?.Cancel();timeline.Children.Clear();conversation.Turns.Clear();conversation.Save();getGoal().Text="";rebuildChat();});Grid.SetColumn(fresh,1);top.Children.Add(fresh);grid.Children.Add(top);
        var stream=new Grid();welcome=null;welcomeScroll=null;
        if(timeline.Children.Count==0)
        {
            welcome = new StackPanel { FlowDirection = timeline.FlowDirection, Spacing = 14, MaxWidth = 720, Margin = new Thickness(0, 20, 0, 12) };
            welcome.Children.Add(Logo(56));
            var heading = ui.Txt(L("سلام، چطور کمک کنم؟", "Hello, how can I help?"), 28);
            heading.FontWeight = FontWeights.SemiBold;
            heading.HorizontalAlignment = HorizontalAlignment.Center;
            heading.TextAlignment = TextAlignment.Center;
            welcome.Children.Add(heading);
            var subtitle = ui.Txt(L("یک کار را انتخاب کن یا درخواستت را بنویس.", "Choose a task or write your own request."), 14, true);
            subtitle.HorizontalAlignment = HorizontalAlignment.Center;
            subtitle.TextAlignment = TextAlignment.Center;
            welcome.Children.Add(subtitle);
            welcome.Children.Add(BuildSuggestions());
            welcomeScroll = Controls.ScrollPage(welcome);
            stream.Children.Add(welcomeScroll);
        }
        timeline.MaxWidth=760;
        timeline.Spacing=20;
        foreach (var item in timeline.Children.OfType<FrameworkElement>())
            if (item.Tag is Action refresh) refresh();
        chatScroll=Controls.ScrollPage(timeline);
        chatScroll.Visibility=timeline.Children.Count==0?Visibility.Collapsed:Visibility.Visible;stream.Children.Add(chatScroll);Grid.SetRow(stream,1);grid.Children.Add(stream);
        if (activityStrip.Children.Count == 0)
        {
            activityStrip.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            activityStrip.ColumnDefinitions.Add(new ColumnDefinition());
            activityStrip.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            activityStrip.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            ring.VerticalAlignment = VerticalAlignment.Center;
            activity.VerticalAlignment = VerticalAlignment.Center;
            activityStrip.Children.Add(ring);
            Grid.SetColumn(activity, 1);
            activityStrip.Children.Add(activity);
            var providerChip = ui.Card(activityProvider, new Thickness(6, 2, 6, 2));
            providerChip.VerticalAlignment = VerticalAlignment.Center;
            Grid.SetColumn(providerChip, 2);
            activityStrip.Children.Add(providerChip);
            Grid.SetColumn(stop, 3);
            activityStrip.Children.Add(stop);
        }
        var pill = new Border { CornerRadius = new(18), Padding = new Thickness(10, 4, 10, 4),
            Background = theme.Surface, BorderBrush = theme.CardBorder, BorderThickness = new Thickness(1),
            MaxWidth = 760, Child = activityStrip };
        pill.SetBinding(UIElement.VisibilityProperty, new Microsoft.UI.Xaml.Data.Binding
        {
            Source = activityStrip, Path = new PropertyPath("Visibility")
        });
        activityPill = pill;
        Grid.SetRow(pill, 2);
        grid.Children.Add(pill);
        var composer = new StackPanel { Spacing = 6 };
        composer.Children.Add(BuildInput());
        var controls = new Grid { ColumnSpacing = 10 };
        composerControls = controls;
        controls.ColumnDefinitions.Add(new ColumnDefinition());
        controls.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
        controls.Children.Add(model);
        Grid.SetColumn(start, 1);
        controls.Children.Add(start);
        composer.Children.Add(controls);
        var box = new Border { CornerRadius = Theme.ComposerRadius, Background = theme.ComposerBackground,
            BorderBrush = theme.CardBorder, BorderThickness = new Thickness(1), Padding = new Thickness(8),
            Child = composer };
        var bottom = new StackPanel { Spacing = 5, MaxWidth = 760 };
        bottom.Children.Add(box);
        bottom.Children.Add(BuildShortcuts());
        Grid.SetRow(bottom, 3);
        grid.Children.Add(bottom);
        return grid;
    }
    void DetachInput()
    {
        inputLayer?.Children.Clear();
        inputLayer = null;
    }

    UIElement BuildInput()
    {
        var input = getGoal();
        var hint = ui.Txt(L("درخواستت را بنویس…", "Enter a request…"), 14, true);
        hint.Margin = new Thickness(8, 8, 8, 0);
        hint.VerticalAlignment = VerticalAlignment.Top;
        hint.IsHitTestVisible = false;
        AutomationProperties.SetName(input, hint.Text);
        hint.SetBinding(UIElement.VisibilityProperty, new Microsoft.UI.Xaml.Data.Binding
        {
            Source = input, Path = new PropertyPath("Text"), Converter = new EmptyTextVisibility()
        });
        inputLayer = new Grid();
        inputLayer.Children.Add(input);
        inputLayer.Children.Add(hint);
        return inputLayer;
    }

    sealed class EmptyTextVisibility : Microsoft.UI.Xaml.Data.IValueConverter
    {
        public object Convert(object value, Type targetType, object parameter, string language) =>
            value is string { Length: > 0 } ? Visibility.Collapsed : Visibility.Visible;

        public object ConvertBack(object value, Type targetType, object parameter, string language) =>
            throw new NotSupportedException();
    }
    static Image Logo(double size) => new()
    {
        Source = new BitmapImage(new Uri("ms-appx:///Assets/cyra.png")),
        Width = size, Height = size, HorizontalAlignment = HorizontalAlignment.Center
    };

    Grid BuildSuggestions()
    {
        var suggestions = new Grid { RowSpacing = 8, ColumnSpacing = 8 };
        for (var index = 0; index < 2; index++)
        {
            suggestions.ColumnDefinitions.Add(new ColumnDefinition());
            suggestions.RowDefinitions.Add(new RowDefinition { Height = GridLength.Auto });
        }
        var entries = new[]
        {
            (L("مرتب‌کردن فایل‌های یک پوشه", "Organize files in a folder"), L("فایل‌ها را دسته‌بندی کن", "Group files by type"), "\uE8B7"),
            (L("بررسی وضعیت سیستم", "Check system status"), L("منابع و وضعیت دستگاه را ببین", "Review device resources"), "\uE950"),
            (L("پیدا کردن فایل‌های حجیم", "Find large files"), L("فضای اشغال‌شده را بررسی کن", "Review storage usage"), "\uE721"),
            (L("خلاصه‌کردن محتوای یک پوشه", "Summarize folder contents"), L("نمای کلی فایل‌ها را بگیر", "Get an overview of the files"), "\uE8A5")
        };
        for (var index = 0; index < entries.Length; index++)
        {
            var (title, description, glyph) = entries[index];
            var labels = new StackPanel { Spacing = 3 };
            var titleText = ui.Txt(title, 14);
            titleText.FontWeight = FontWeights.SemiBold;
            labels.Children.Add(titleText);
            labels.Children.Add(ui.Txt(description, 12, true));
            var content = new Grid { ColumnSpacing = 8 };
            content.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            content.ColumnDefinitions.Add(new ColumnDefinition());
            content.Children.Add(new Border { Width = 36, Height = 36, CornerRadius = new(8),
                Background = theme.UserMessageBackground, Child = ui.Icon(glyph) });
            Grid.SetColumn(labels, 1);
            content.Children.Add(labels);
            var button = new Button { Content = content, CornerRadius = new(8), Padding = new(8),
                HorizontalAlignment = HorizontalAlignment.Stretch, HorizontalContentAlignment = HorizontalAlignment.Stretch,
                VerticalAlignment = VerticalAlignment.Stretch, Background = theme.Surface };
            button.Click += (_, _) => { getGoal().Text = title; getGoal().Focus(FocusState.Programmatic); };
            button.PointerEntered += (_, _) => AnimateSuggestion(button, theme.UserMessageBackground);
            button.PointerExited += (_, _) => AnimateSuggestion(button, theme.Surface);
            button.PointerPressed += (_, _) => AnimateSuggestion(button, theme.ComposerBackground);
            button.PointerReleased += (_, _) => AnimateSuggestion(button, theme.UserMessageBackground);
            Grid.SetRow(button, index / 2);
            Grid.SetColumn(button, index % 2);
            suggestions.Children.Add(button);
        }
        return suggestions;
    }

    void AnimateSuggestion(Button button, SolidColorBrush target)
    {
        var brush = new SolidColorBrush((button.Background as SolidColorBrush)?.Color ?? target.Color);
        button.Background = brush;
        if (!settings.AnimationsEnabled) { brush.Color = target.Color; return; }
        var animation = new ColorAnimation { To = target.Color, Duration = TimeSpan.FromMilliseconds(120), EnableDependentAnimation = true };
        Storyboard.SetTarget(animation, brush);
        Storyboard.SetTargetProperty(animation, "Color");
        var storyboard = new Storyboard();
        storyboard.Children.Add(animation);
        storyboard.Begin();
    }

    UIElement BuildShortcuts()
    {
        var shortcuts = new StackPanel { Orientation = Orientation.Horizontal, Spacing = 16 };
        shortcuts.Children.Add(KeyHint("Ctrl + Enter", L("برای شروع", "to start")));
        shortcuts.Children.Add(KeyHint("Ctrl + Alt + Esc", L("برای توقف", "to stop")));
        return shortcuts;
    }

    UIElement KeyHint(string keys, string label)
    {
        var row = new StackPanel { Orientation = Orientation.Horizontal, Spacing = 6 };
        var text = ui.Txt(keys, Theme.FontSize11, true);
        text.FlowDirection = FlowDirection.LeftToRight;
        row.Children.Add(ui.Card(text, new Thickness(6, 2, 6, 2)));
        var caption = ui.Txt(label, Theme.FontSize11, true);
        caption.VerticalAlignment = VerticalAlignment.Center;
        row.Children.Add(caption);
        return row;
    }

    static bool IsRightToLeft(string message)
    {
        foreach (var rune in message.EnumerateRunes())
        {
            if (!Rune.IsLetter(rune)) continue;
            return rune.Value is >= 0x0590 and <= 0x08FF or >= 0xFB1D and <= 0xFDFF or >= 0xFE70 and <= 0xFEFF;
        }
        return false;
    }

    public void AddMessage(bool user, string text, string? footnote = null, bool animate = true, bool error = false)
    {
        if (chatHeader != null) chatHeader.Visibility = Visibility.Visible;
        if (welcomeScroll != null) welcomeScroll.Visibility = Visibility.Collapsed;
        if (chatScroll != null) chatScroll.Visibility = Visibility.Visible;

        var content = ui.Txt(text, 15);
        content.FlowDirection = IsRightToLeft(text) ? FlowDirection.RightToLeft : FlowDirection.LeftToRight;
        content.HorizontalAlignment = HorizontalAlignment.Stretch;
        content.TextAlignment = TextAlignment.Left;
        content.LineHeight = 24;
        content.IsTextSelectionEnabled = true;

        var row = new Grid { ColumnSpacing = 10 };
        var chips = new List<(Border Chip, TextBlock Text)>();
        Border? bubble = null;
        if (user)
        {
            row.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(1, GridUnitType.Star) });
            row.ColumnDefinitions.Add(new ColumnDefinition { Width = new GridLength(3, GridUnitType.Star) });
            bubble = new Border { Padding = new Thickness(14, 8, 14, 8), HorizontalAlignment = HorizontalAlignment.Right, Child = content };
            Grid.SetColumn(bubble, 1);
            row.Children.Add(bubble);
        }
        else
        {
            row.ColumnDefinitions.Add(new ColumnDefinition { Width = GridLength.Auto });
            row.ColumnDefinitions.Add(new ColumnDefinition());
            var avatar = error ? (FrameworkElement)ui.Icon("\uE7BA") : Logo(24);
            avatar.VerticalAlignment = VerticalAlignment.Top;
            row.Children.Add(avatar);
            var stack = new StackPanel { Spacing = 6 };
            stack.Children.Add(content);
            if (!string.IsNullOrWhiteSpace(footnote))
            {
                var footer = new StackPanel { Orientation = Orientation.Horizontal, Spacing = 5 };
                foreach (var part in footnote.Split('·', StringSplitOptions.TrimEntries | StringSplitOptions.RemoveEmptyEntries))
                {
                    var label = ui.Txt(part, 11, true);
                    label.FlowDirection = IsRightToLeft(part) ? FlowDirection.RightToLeft : FlowDirection.LeftToRight;
                    var chip = new Border { CornerRadius = new(8), Padding = new Thickness(6, 2, 6, 2), Child = label };
                    chips.Add((chip, label));
                    footer.Children.Add(chip);
                }
                stack.Children.Add(footer);
            }
            var response = new Border { Child = stack };
            if (error)
            {
                response.BorderBrush = Theme.Brush(207, 123, 38);
                response.BorderThickness = new Thickness(3, 0, 0, 0);
                response.Padding = new Thickness(8, 0, 0, 0);
            }
            Grid.SetColumn(response, 1);
            row.Children.Add(response);
        }

        void RefreshPalette()
        {
            content.Foreground = theme.Ink;
            if (bubble != null)
            {
                bubble.Background = theme.UserMessageBackground;
                bubble.CornerRadius = new CornerRadius(14, 14, 4, 14);
            }
            foreach (var (chip, label) in chips)
            {
                chip.Background = theme.UserMessageBackground;
                label.Foreground = theme.Muted;
            }
        }

        row.Tag = (Action)RefreshPalette;
        RefreshPalette();
        timeline.Children.Add(row);
        while (timeline.Children.Count > 60) timeline.Children.RemoveAt(0);
        if (animate && settings.AnimationsEnabled) AnimateMessage(row);
        if (!user && animate && settings.TypingAnimation && settings.AnimationsEnabled) _ = Reveal(content, text);
        _ = ScrollBottom();
    }

    static void AnimateMessage(UIElement row)
    {
        var translation = new TranslateTransform { Y = 8 };
        row.RenderTransform = translation;
        var fade = new DoubleAnimation { From = 0, To = 1, Duration = TimeSpan.FromMilliseconds(180) };
        var slide = new DoubleAnimation { From = 8, To = 0, Duration = fade.Duration };
        Storyboard.SetTarget(fade, row);
        Storyboard.SetTargetProperty(fade, "Opacity");
        Storyboard.SetTarget(slide, translation);
        Storyboard.SetTargetProperty(slide, "Y");
        var storyboard = new Storyboard();
        storyboard.Children.Add(fade);
        storyboard.Children.Add(slide);
        storyboard.Begin();
    }

    async Task ScrollBottom(){await Task.Delay(80);if(!isClosed())chatScroll?.ChangeView(null,chatScroll.ScrollableHeight,null,!settings.AnimationsEnabled);}
    async Task Reveal(TextBlock block,string full)
    {
        reveal?.Cancel();reveal?.Dispose();reveal=new();var ct=reveal.Token;var boundaries=StringInfo.ParseCombiningCharacters(full);block.Text="";
        try{for(var n=0;n<boundaries.Length;n+=4){ct.ThrowIfCancellationRequested();var end=n+4<boundaries.Length?boundaries[n+4]:full.Length;block.Text=full[..end];await Task.Delay((int)(16/Math.Clamp(settings.AnimationSpeed,.5,2)),ct);}block.Text=full;}catch(OperationCanceledException){block.Text=full;}
    }
}
