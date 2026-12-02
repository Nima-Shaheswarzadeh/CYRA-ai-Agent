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

internal sealed class ConnectionsView(Settings settings, Controls ui, Bridge bridge, Func<bool> isRunning, Action<string,bool> notify)
{
    bool Fa => settings.Language != "en";
    string L(string fa, string en) => Fa ? fa : en;
    bool diagnosing;
    void Notify(string message, bool error = false) => notify(message,error);
    public UIElement Build()
    {
        var stack=ui.Page(L("اتصال‌ها","Connections"),L("مدل‌هایت را یک‌جا مدیریت کن.","Your models, connected in one place."));
        var setup=new StackPanel{Spacing=Theme.Spacing12};setup.Children.Add(ui.Txt(L("افزونهٔ سایرا","CYRA browser extension"),Theme.FontSize18));setup.Children.Add(ui.Txt(L("در Edge، افزونه را باز کن و تب مخصوص هر مدل را تعیین کن. اتصال فعلی و کد قبلی حفظ شده‌اند.","Open the extension in Edge and select a dedicated tab for each model. Your existing pairing code is preserved."),Theme.FontSize13,true));
        var tools=new StackPanel{Orientation=Orientation.Horizontal,Spacing=Theme.Spacing10};tools.Children.Add(ui.ActionButton(L("کپی کد اتصال","Copy pairing code"),"\uE8C8",()=>{var d=new DataPackage();d.SetText(settings.PairingToken);Clipboard.SetContent(d);Notify(L("کد اتصال کپی شد.","Pairing code copied."));}));tools.Children.Add(ui.ActionButton(L("پوشهٔ افزونه","Extension folder"),"\uE838",()=>Open(FindExtension())));setup.Children.Add(tools);stack.Children.Add(ui.Card(setup));
        foreach(var p in Provider.All)
        {
            var row=new StackPanel{Spacing=Theme.Spacing12};var header=new Grid();header.ColumnDefinitions.Add(new(){Width=new GridLength(1,GridUnitType.Star)});header.ColumnDefinitions.Add(new(){Width=GridLength.Auto});var name=ui.Txt(p.Name,Theme.FontSize20);name.FlowDirection=FlowDirection.LeftToRight;name.VerticalAlignment=VerticalAlignment.Center;header.Children.Add(new Border{HorizontalAlignment=HorizontalAlignment.Left,VerticalAlignment=VerticalAlignment.Center,Child=name});var enabled=new ToggleSwitch{IsOn=settings.EnabledProviders.Contains(p.Id),OnContent=L("فعال","On"),OffContent=L("خاموش","Off")};AutomationProperties.SetName(enabled,p.Name);enabled.Toggled+=(_,_)=>{if(enabled.IsOn){if(!settings.EnabledProviders.Contains(p.Id))settings.EnabledProviders.Add(p.Id);}else settings.EnabledProviders.Remove(p.Id);Store.Save(settings);};enabled.HorizontalAlignment=HorizontalAlignment.Right;Grid.SetColumn(enabled,1);header.Children.Add(enabled);row.Children.Add(header);var state=bridge.States.TryGetValue(p.Id,out var s)?s:null;row.Children.Add(BuildStatus(state));var actions=new StackPanel{Orientation=Orientation.Horizontal,Spacing=Theme.Spacing10};actions.Children.Add(ui.ActionButton(L("باز کردن سایت","Open website"),"\uE774",()=>OpenEdge(p.Url)));actions.Children.Add(ui.ActionButton(L("آزمایش اتصال","Test connection"),"\uE73E",()=>_=TestConnection(p)));row.Children.Add(actions);stack.Children.Add(ui.Card(row));
        }
        return Controls.ScrollPage(stack);
    }
    UIElement BuildStatus(ProviderState? state)
    {
        var now = DateTime.UtcNow;
        var current = state != null && state.Seen >= now.AddSeconds(-45);
        var color = current && state!.Cooldown > now ? Color.FromArgb(255, 215, 144, 39)
            : current && state!.Ready ? Color.FromArgb(255, 44, 153, 89)
            : Color.FromArgb(255, 128, 128, 128);
        var status = new StackPanel { Orientation = Orientation.Horizontal, Spacing = 8 };
        status.Children.Add(new Ellipse { Width = 8, Height = 8, VerticalAlignment = VerticalAlignment.Center, Fill = new SolidColorBrush(color) });
        status.Children.Add(ui.Txt(ConnectionStatus(state), Theme.FontSize13, true));
        return status;
    }

    string ConnectionStatus(ProviderState? s)=>s==null||s.Seen<DateTime.UtcNow.AddSeconds(-45)?L("تب متصل نیست","No connected tab"):s.Cooldown>DateTime.UtcNow?L("وقفهٔ کوتاه پس از خطا","Cooling down after an error"):s.Ready?L("آماده","Ready"):Fa?s.Status:"Check the model tab or sign in";
    async Task TestConnection(Provider provider)
    {
        if(diagnosing||isRunning())return;diagnosing=true;
        try{if(!bridge.States.TryGetValue(provider.Id,out var state)||!state.Ready)throw new InvalidOperationException(L("ابتدا تب این مدل را در افزونه متصل کن.","Connect this model's tab in the extension first."));Notify(L("در حال آزمایش ارسال و دریافت…","Testing send and receive…"));using var timeout=new CancellationTokenSource(TimeSpan.FromSeconds(50));var id="cyra-test-"+Guid.NewGuid().ToString("N");var prompt="CYRA connection test. Do not use any tools. Reply ONLY with this exact JSON object: "+JsonSerializer.Serialize(new{runId=id,summary="CYRA_CONNECTION_OK",status="done",actions=Array.Empty<object>()});var answer=AgentReply.Parse(await bridge.Ask(provider.Id,prompt,null,timeout.Token),id);if(answer.Summary!="CYRA_CONNECTION_OK")throw new InvalidOperationException("Unexpected connection-test response");Notify(L("ارسال خودکار و دریافت پاسخ تأیید شد.","Automatic sending and response reading verified."));}
        catch(Exception e){Notify(L("آزمایش اتصال موفق نبود: ","Connection test failed: ")+e.Message,true);}finally{diagnosing=false;}
    }
    static string FindExtension(){var d=new DirectoryInfo(AppContext.BaseDirectory);while(d!=null){var p=Path.Combine(d.FullName,"extension");if(Directory.Exists(p))return p;d=d.Parent;}return AppContext.BaseDirectory;}
    static void Open(string path){try{Process.Start(new ProcessStartInfo(path){UseShellExecute=true});}catch{}}
    static void OpenEdge(string url){try{var p=new ProcessStartInfo("msedge.exe"){UseShellExecute=true};p.ArgumentList.Add(url);Process.Start(p);}catch{Open(url);}}}
