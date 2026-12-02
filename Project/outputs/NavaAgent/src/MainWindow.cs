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
public sealed class MainWindow:Window
{
    readonly Settings settings=Store.Load();
    readonly ConversationState conversation;
    readonly bool captureMode;
    readonly Bridge bridge;
    readonly Theme theme;
    readonly Controls ui;
    readonly ChatView chat;
    readonly ConnectionsView connections;
    readonly HistoryView history;
    readonly SettingsView preferences;
    readonly Grid body=new();
    readonly StackPanel timeline=new(){Spacing=Theme.Spacing18};
    TextBox goal=new(){AcceptsReturn=true,TextWrapping=TextWrapping.Wrap,MinHeight=Theme.MinHeight90,MaxHeight=Theme.MaxHeight165,MaxLength=8000,CornerRadius=Theme.CornerRadius14,Padding=Theme.Padding16,BorderThickness=Theme.BorderThickness0,FontSize=Theme.FontSize15};
    readonly DropDownButton model = new() { CornerRadius = new(4), MaxWidth = 210 };
    int selectedModel;
    readonly Button start=new(){CornerRadius=Theme.CornerRadius10,Padding=Theme.Padding22_11_22_11};
    readonly Button stop=new(){CornerRadius=Theme.CornerRadius10,Padding=Theme.Padding14_11_14_11,IsEnabled=false};
    readonly TextBlock connectionCount=new(){FontSize=Theme.FontSize12,Opacity=Theme.OpacityPoint65};
    readonly TextBlock activity=new(){FontSize=Theme.FontSize13,TextWrapping=TextWrapping.Wrap,MaxLines=2};
    readonly TextBlock activityProvider=new(){FontSize=Theme.FontSize12,Opacity=Theme.OpacityPoint6};
    readonly Grid activityStrip=new(){ColumnSpacing=Theme.ColumnSpacing12,Visibility=Visibility.Collapsed};
    readonly Ellipse ring=new(){Width=Theme.Width10,Height=Theme.Height10,Fill=Theme.InitialActivityBrush};
    readonly InfoBar notice=new(){IsOpen=false,IsClosable=true,Visibility=Visibility.Collapsed};
    readonly DispatcherTimer hotkey=new(){Interval=TimeSpan.FromMilliseconds(100)};
    readonly DispatcherTimer health=new(){Interval=TimeSpan.FromSeconds(5)};
    readonly DispatcherTimer toast=new(){Interval=TimeSpan.FromSeconds(4)};
    Grid root=new();
    Grid? previousWorkspace;
    NavigationView? previousNavigation;
    CancellationTokenSource? running;
    Storyboard? pageAnimation;
    Storyboard? busyAnimation;
    bool closed;
    int page;
    bool Fa=>settings.Language!="en";
    string L(string fa,string en)=>Fa?fa:en;
    public MainWindow(bool captureMode = false)
    {
        
        this.captureMode=captureMode;
        conversation=captureMode?new ConversationState{Persist=false}:ConversationState.Load();
        theme=new Theme(settings);
        ui=new Controls(settings,theme);
        Title="CYRA";AppWindow.Resize(Theme.InitialWindowSize);
        
        try{AppWindow.SetIcon(Path.Combine(AppContext.BaseDirectory,"Assets","cyra.ico"));}catch{}
        
        bridge=new Bridge(settings.PairingToken){Language=()=>settings.Language};
        chat=new ChatView(settings,ui,theme,conversation,()=>goal,model,start,stop,timeline,activityStrip,activity,activityProvider,ring,()=>running!=null,()=>closed,()=>Show(0),PopulateModels);
        connections=new ConnectionsView(settings,ui,bridge,()=>running!=null,Notify);
        history=new HistoryView(settings,ui,()=>root.XamlRoot);
        preferences=new SettingsView(settings,ui,()=>DispatcherQueue.TryEnqueue(BuildShell),ApplyEffects);
        try{if(!captureMode)bridge.Start();}catch(Exception e){Notify(e.Message,true);}
        bridge.Changed+=()=>DispatcherQueue.TryEnqueue(UpdateConnections);
        body.Loaded+=(_,_)=>AnimatePage();
        start.Click+=async(_,_)=>{if(running!=null)Stop();else await Run();};stop.Click+=(_,_)=>Stop();
        hotkey.Tick+=(_,_)=>{if(Desktop.GetAsyncKeyState(0x11)<0&&Desktop.GetAsyncKeyState(0x12)<0&&Desktop.GetAsyncKeyState(0x1B)<0)Stop();};hotkey.Start();
        health.Tick+=(_,_)=>UpdateConnections();health.Start();toast.Tick+=(_,_)=>{notice.Visibility=Visibility.Collapsed;toast.Stop();};
        Closed+=(_,_)=>{closed=true;running?.Cancel();chat.CancelReveal();hotkey.Stop();health.Stop();toast.Stop();bridge.Dispose();if(!captureMode)Store.Save(settings);};
        BuildShell();foreach(var turn in conversation.Turns.TakeLast(6)){chat.AddMessage(true,turn.Goal,animate:false);if(!string.IsNullOrWhiteSpace(turn.Outcome))chat.AddMessage(false,turn.Outcome,animate:false);}if(!captureMode)Store.Save(settings);
    }
    internal void PrepareCapture(string language, int requestedTheme, int pageIndex, string? sample = null)
    {
        model.Flyout?.Hide();
        activityStrip.Visibility = Visibility.Collapsed;
        Busy(false);
        settings.Language = language;
        settings.Theme = requestedTheme;
        page = pageIndex;
        timeline.Children.Clear();
        goal.Text = "";
        BuildShell();
        if (sample == "draft")
            goal.Text = L(
                "فهرست فایل‌های این پوشه را مرتب کن و نتیجه را با جزئیات بنویس.\nفایل‌های تصویری، اسناد و موارد دیگر را در گروه‌های جدا گزارش کن.\nقبل از هر تغییر نام، مسیر و نام پیشنهادی را نشان بده.\nدر پایان، هیچ فایل اصلی را حذف نکن.",
                "Organize the files in this folder and report the results in detail.\nGroup images, documents and other items separately.\nShow the proposed path and name before renaming anything.\nKeep every original file intact.");
        if (sample is "sample" or "running")
        {
            chat.AddMessage(true, L("پوشهٔ آزمایشی را بررسی کن.", "Review the sample folder."), animate: false);
            chat.AddMessage(false, L("دسترسی به یکی از فایل‌های نمونه برقرار نشد.", "One sample file could not be opened."), animate: false, error: true);
            chat.AddMessage(true, L("نتیجه را با جزئیات بنویس.", "Write a detailed summary."), animate: false);
            chat.AddMessage(false,
                "در پوشهٔ نمونه چند سند و تصویر بررسی شد. هیچ فایلی جابه‌جا یا حذف نشد.\nاسناد و تصاویر در دو گروه جدا گزارش شدند تا مرور فهرست راحت‌تر باشد.\nنام‌ها برای بررسی باقی مانده‌اند و آمادهٔ بازبینی هستند.",
                "1 پیام · 0 تصویر", animate: false);
        }
    }

    internal void PresentCaptureState(string state)
    {
        if (state == "model-flyout-open") model.Flyout?.ShowAt(model);
        if (state == "running")
        {
            activity.Text = L("در حال بررسی فایل‌های نمونه…", "Checking sample files…");
            activityProvider.Text = "ChatGPT";
            stop.IsEnabled = start.IsEnabled = true;
            start.Content = ui.Icon("\uE71A", 16);
            ((FontIcon)start.Content).Foreground = theme.AccentForeground;
            ShowActivity();
        }
    }

    internal void VerifyCaptureContinuity()
    {
        PrepareCapture("fa", 1, 0, "sample");
        goal.Text = "draft — متن آزمایشی";
        var count = timeline.Children.Count;
        for (var index = 0; index < 3; index++)
        {
            Show(3);
            Show(0);
        }
        settings.Language = "en";
        settings.Theme = 2;
        BuildShell();
        settings.Theme = 0;
        BuildShell();
        if (goal.Text != "draft — متن آزمایشی" || count != 4 || timeline.Children.Count != count)
            throw new InvalidOperationException("Draft or messages were lost across navigation or a shell rebuild.");
    }

    void BuildShell()
    {
        var draft=goal.Text;var editable=goal.IsEnabled;chat.DetachComposer(goal);Controls.Detach(goal);
        goal=new TextBox{AcceptsReturn=true,TextWrapping=TextWrapping.Wrap,MinHeight=48,MaxHeight=154,MaxLength=8000,BorderThickness=new(0),CornerRadius=Theme.ComposerRadius,Padding=new(8),FontSize=Theme.FontSize14,Text=draft,IsEnabled=editable,FlowDirection=Fa?FlowDirection.RightToLeft:FlowDirection.LeftToRight};
        goal.KeyDown+=async(_,e)=>{if(e.Key==Windows.System.VirtualKey.Enter&&Desktop.GetAsyncKeyState(0x10)>=0){e.Handled=true;await Run();}};
        previousWorkspace?.Children.Remove(notice);
        previousWorkspace?.Children.Remove(body);
        if(previousNavigation!=null)previousNavigation.PaneFooter=null;
        body.FlowDirection=Fa?FlowDirection.RightToLeft:FlowDirection.LeftToRight;
        timeline.FlowDirection=body.FlowDirection;
        root=new Grid{RequestedTheme=(ElementTheme)Math.Clamp(settings.Theme,0,2),Background=settings.EffectsEnabled?Theme.Transparent:theme.WorkspaceBackground};
        root.RowDefinitions.Add(new(){Height=GridLength.Auto});root.RowDefinitions.Add(new(){Height=new GridLength(1,GridUnitType.Star)});
        var titleBar=new TitleBar{Title="CYRA",IconSource=new ImageIconSource{ImageSource=new BitmapImage(new Uri("ms-appx:///Assets/cyra.png"))},FlowDirection=FlowDirection.LeftToRight};
        root.Children.Add(titleBar);
        var navigation=new NavigationView{PaneDisplayMode=NavigationViewPaneDisplayMode.Left,OpenPaneLength=Theme.OpenPaneLength248,CompactPaneLength=Theme.CompactPaneLength48,IsBackButtonVisible=NavigationViewBackButtonVisible.Collapsed,IsSettingsVisible=true,IsTitleBarAutoPaddingEnabled=false,FlowDirection=Fa?FlowDirection.RightToLeft:FlowDirection.LeftToRight};
        var labels=new[]{L("گفت‌وگو","Chat"),L("اتصال‌ها","Connections"),L("تاریخچه","History")};var glyphs=new[]{"\uE8BD","\uE774","\uE81C"};
        for(var i=0;i<labels.Length;i++)navigation.MenuItems.Add(new NavigationViewItem{Content=labels[i],Icon=new FontIcon{Glyph=glyphs[i],FontFamily=new FontFamily(Theme.IconFontFamily)},Tag=i});
        if(navigation.SettingsItem is NavigationViewItem nativeSettings)nativeSettings.Content=L("تنظیمات","Settings");
        var languageItem=new NavigationViewItem{Content=Fa?"English":"فارسی",Icon=new FontIcon{Glyph="\uE8C1",FontFamily=new FontFamily(Theme.IconFontFamily)},Tag="language"};navigation.FooterMenuItems.Add(languageItem);
        connectionCount.FontFamily=new FontFamily(Theme.TextFontFamily);connectionCount.FontSize=Theme.FontSize12;connectionCount.TextWrapping=TextWrapping.Wrap;connectionCount.Margin=Theme.Margin16_8_16_16;connectionCount.FlowDirection=Fa?FlowDirection.RightToLeft:FlowDirection.LeftToRight;navigation.PaneFooter=connectionCount;
        var workspace=new Grid{Padding=Theme.Padding28_20_28_24,RowSpacing=Theme.RowSpacing12,FlowDirection=FlowDirection.LeftToRight};workspace.RowDefinitions.Add(new(){Height=GridLength.Auto});workspace.RowDefinitions.Add(new(){Height=new GridLength(1,GridUnitType.Star)});workspace.Children.Add(notice);Grid.SetRow(body,1);workspace.Children.Add(body);navigation.Content=workspace;previousWorkspace=workspace;previousNavigation=navigation;
        var initializing=true;navigation.SelectionChanged+=(_,args)=>{if(initializing)return;if(args.SelectedItemContainer?.Tag is string tag&&tag=="language"){settings.Language=Fa?"en":"fa";Store.Save(settings);DispatcherQueue.TryEnqueue(BuildShell);return;}Show(args.IsSettingsSelected?3:args.SelectedItemContainer?.Tag is int index?index:0);};
        navigation.Loaded+=(_,_)=>{if(navigation.SettingsItem is NavigationViewItem settingsItem)settingsItem.Content=L("تنظیمات","Settings");if(page==3)navigation.SelectedItem=navigation.SettingsItem;else navigation.SelectedItem=navigation.MenuItems[Math.Clamp(page,0,2)];initializing=false;};
        Grid.SetRow(navigation,1);root.Children.Add(navigation);Content=root;ring.Fill=theme.Accent;ExtendsContentIntoTitleBar=true;SetTitleBar(titleBar);ApplyEffects();
        AppWindow.TitleBar.ButtonBackgroundColor=Colors.Transparent;AppWindow.TitleBar.ButtonInactiveBackgroundColor=Colors.Transparent;AppWindow.TitleBar.ButtonForegroundColor=theme.CaptionForeground;
        start.ClearValue(Control.BackgroundProperty);start.ClearValue(Control.ForegroundProperty);if(Application.Current.Resources.TryGetValue("AccentButtonStyle",out var accentStyle))start.Style=(Style)accentStyle;
        start.Width = start.Height = 36;
        start.MinHeight = 0;
        start.CornerRadius = new CornerRadius(18);
        start.Padding = new Thickness(0);
        stop.Content = L("توقف", "Stop");
        stop.CornerRadius = new CornerRadius(4);
        model.FontFamily = new FontFamily(Theme.TextFontFamily);
        model.Foreground = theme.Ink;
        UpdateSendButton();
        goal.TextChanged += (_, _) => UpdateSendButton();
        ScrollViewer.SetVerticalScrollBarVisibility(goal, ScrollBarVisibility.Auto);
        goal.FontFamily=new FontFamily(Theme.TextFontFamily);goal.Foreground=theme.Ink;
        foreach(var key in new[]{"TextControlBackground","TextControlBackgroundFocused","TextControlBackgroundPointerOver"})goal.Resources[key]=Theme.Transparent;
        foreach(var key in new[]{"TextControlForeground","TextControlForegroundFocused","TextControlForegroundPointerOver"})goal.Resources[key]=theme.Ink;
        foreach(var key in new[]{"TextControlPlaceholderForeground","TextControlPlaceholderForegroundFocused","TextControlPlaceholderForegroundPointerOver"})goal.Resources[key]=theme.Muted;
        Show(page);UpdateConnections();
    }

    void Show(int index)
    {
        pageAnimation?.Stop();page=index;
        chat.Detach();
        body.Children.Clear();
        try
        {
            body.Children.Add(index switch
            {
                0 => chat.Build(),
                1 => connections.Build(),
                2 => history.Build(),
                _ => preferences.Build()
            });
            if(body.IsLoaded)AnimatePage();
        }catch(Exception e){if(captureMode)throw;Notify(e.Message,true);File.AppendAllText(Path.Combine(Store.Root,"crash.log"),e+Environment.NewLine);}
    }
    void AnimatePage()
    {
        body.Opacity=Theme.Opacity1;body.RenderTransform=new CompositeTransform();if(!settings.AnimationsEnabled||!settings.PageTransitions)return;
        pageAnimation=new();var fade=new DoubleAnimation{From=0,To=1,Duration=TimeSpan.FromMilliseconds(200/Math.Clamp(settings.AnimationSpeed,.5,2))};Storyboard.SetTarget(fade,body);Storyboard.SetTargetProperty(fade,"Opacity");pageAnimation.Children.Add(fade);pageAnimation.Begin();
    }
    void ApplyEffects()
    {
        SystemBackdrop = !settings.EffectsEnabled ? null : settings.Backdrop switch
        {
            "solid" => null,
            "acrylic" => new DesktopAcrylicBackdrop(),
            "mica-alt" => new MicaBackdrop { Kind = Microsoft.UI.Composition.SystemBackdrops.MicaKind.BaseAlt },
            _ => new MicaBackdrop()
        };
        root.Background = SystemBackdrop == null ? theme.WorkspaceBackground : Theme.Transparent;
    }

    void PlaySound(UiSound sound)
    {
        if (!captureMode && settings.InterfaceSounds) UiSounds.Play(sound);
    }
    void Notify(string text,bool error=false){notice.Message=text;notice.Severity=error?InfoBarSeverity.Error:InfoBarSeverity.Informational;notice.Visibility=Visibility.Visible;notice.IsOpen=true;toast.Stop();toast.Start();}
    void Busy(bool active){busyAnimation?.Stop();ring.Opacity=Theme.Opacity1;if(!active||!settings.AnimationsEnabled||!settings.ActivityPulse)return;busyAnimation=new();var pulse=new DoubleAnimation{From=.25,To=1,AutoReverse=true,RepeatBehavior=RepeatBehavior.Forever,Duration=TimeSpan.FromMilliseconds(650/Math.Clamp(settings.AnimationSpeed,.5,2))};Storyboard.SetTarget(pulse,ring);Storyboard.SetTargetProperty(pulse,"Opacity");busyAnimation.Children.Add(pulse);busyAnimation.Begin();}
    void ShowActivity()
    {
        activityStrip.Opacity = 1;
        activityStrip.Visibility = Visibility.Visible;
        Busy(true);
    }

    async void HideActivity()
    {
        Busy(false);
        if (settings.AnimationsEnabled)
        {
            var fade = new DoubleAnimation { From = 1, To = 0, Duration = TimeSpan.FromMilliseconds(180) };
            Storyboard.SetTarget(fade, activityStrip);
            Storyboard.SetTargetProperty(fade, "Opacity");
            var animation = new Storyboard();
            animation.Children.Add(fade);
            animation.Begin();
            await Task.Delay(180);
            animation.Stop();
        }
        if (running == null) activityStrip.Visibility = Visibility.Collapsed;
    }

    void UpdateSendButton()
    {
        var active = running != null;
        start.IsEnabled = active || !string.IsNullOrWhiteSpace(goal.Text);
        start.Content = ui.Icon(active ? "\uE71A" : "\uE74A", 16);
        start.Background = theme.Accent;
        if (start.Content is FontIcon icon) icon.Foreground = theme.AccentForeground;
        AutomationProperties.SetName(start, active ? L("توقف", "Stop") : L("ارسال", "Send"));
    }

    void PopulateModels()
    {
        model.Content = selectedModel == 0 ? L("انتخاب خودکار", "Auto select") : Provider.All[selectedModel - 1].Name;
        var flyout = new MenuFlyout();
        flyout.Items.Add(ModelOption(0, L("انتخاب خودکار", "Auto select"), null));
        for (var index = 0; index < Provider.All.Length; index++)
        {
            var provider = Provider.All[index];
            bridge.States.TryGetValue(provider.Id, out var state);
            flyout.Items.Add(ModelOption(index + 1, provider.Name, state));
        }
        model.Flyout = flyout;
    }

    MenuFlyoutItem ModelOption(int index, string title, ProviderState? state)
    {
        var item = new MenuFlyoutItem { Text = title };
        var current = state != null && state.Seen >= DateTime.UtcNow.AddSeconds(-45);
        var color = current && state!.Cooldown > DateTime.UtcNow ? Theme.Brush(215,144,39)
            : current && state!.Ready ? Theme.Brush(44,153,89) : Theme.Brush(128,128,128);
        if (index != 0) item.Icon = new FontIcon { Glyph = "●", FontSize = 9, Foreground = color };
        item.Click += (_, _) => { selectedModel = index; model.Content = title; };
        return item;
    }

    void UpdateConnections(){if(closed)return;var n=bridge.States.Values.Count(s=>s.Ready&&s.Seen>DateTime.UtcNow.AddSeconds(-45)&&s.Cooldown<DateTime.UtcNow);connectionCount.Text=n==0?L("اتصالی آماده نیست","No ready connection"):L($"{n} اتصال آماده",$"{n} connection(s) ready");}
    async Task Run()
    {
        if(captureMode||running!=null||string.IsNullOrWhiteSpace(goal.Text))return;
        if(page!=0)Show(0);var request=goal.Text.Trim();var preferred=selectedModel>0?Provider.All[selectedModel-1].Id:null;running=new();PlaySound(UiSound.Start);UpdateSendButton();stop.IsEnabled=true;goal.IsEnabled=false;model.IsEnabled=false;notice.Visibility=Visibility.Collapsed;chat.AddMessage(true,request);goal.Text="";ShowActivity();activity.Text=L("در حال شروع…","Starting…");
        var engine=new AgentEngine(settings,bridge){Conversation=conversation};engine.Progress+=p=>DispatcherQueue.TryEnqueue(()=>{if(closed||running==null)return;activity.Text=p.Text;activityProvider.Text=p.Provider??"CYRA";});
        engine.Confirm=async reply=>
        {
            if(running?.IsCancellationRequested!=false||closed)return false;var previous=Desktop.Foreground();Activate();
            var details=new Expander{Header=L("نمایش عملیات","Show actions"),Content=new TextBox{Text=JsonSerializer.Serialize(reply.Actions,Store.Json),IsReadOnly=true,AcceptsReturn=true,TextWrapping=TextWrapping.Wrap,FlowDirection=FlowDirection.LeftToRight}};var content=new StackPanel{Spacing=Theme.Spacing14};content.Children.Add(ui.Txt(reply.Summary));content.Children.Add(details);var dialog=new ContentDialog{XamlRoot=root.XamlRoot,Title=L("اجرا کنم؟","Run these actions?"),Content=content,PrimaryButtonText=L("اجرا","Run"),CloseButtonText=L("توقف","Stop"),DefaultButton=ContentDialogButton.Close};using var reg=running.Token.Register(()=>DispatcherQueue.TryEnqueue(()=>dialog.Hide()));var approved=await dialog.ShowAsync()==ContentDialogResult.Primary;Desktop.Minimize(WinRT.Interop.WindowNative.GetWindowHandle(this));if(previous!=WinRT.Interop.WindowNative.GetWindowHandle(this))Desktop.RestoreFocus(previous);await Task.Delay(300);return approved;
        };
        try{Desktop.Minimize(WinRT.Interop.WindowNative.GetWindowHandle(this));await Task.Delay(350,running.Token);var outcome=await engine.Run(request,preferred,running.Token);if(!closed){PlaySound(outcome.Status=="done"?UiSound.Success:UiSound.Start);chat.AddMessage(false,outcome.Summary,L($"{outcome.Messages} پیام · {outcome.Images} تصویر",$"{outcome.Messages} messages · {outcome.Images} images"));}}
        catch(OperationCanceledException){if(conversation.Turns.Count>0){conversation.Turns[^1].Outcome="Stopped by user; completed actions are recorded; no implicit retry.";conversation.Save();}if(!closed)chat.AddMessage(false,L("متوقف شد. کارهای انجام‌شده در تاریخچه ثبت شده‌اند.","Stopped. Completed steps are saved in history."));}
        catch(Exception e){if(!closed){PlaySound(UiSound.Error);chat.AddMessage(false,e.Message,error:true);}}
        finally{running.Dispose();running=null;if(!closed){UpdateSendButton();stop.IsEnabled=false;goal.IsEnabled=true;model.IsEnabled=true;HideActivity();activity.Text="";activityProvider.Text="";Activate();}}
    }
    void Stop(){if(running!=null){running.Cancel();activity.Text=L("در حال توقف…","Stopping…");}}

}
