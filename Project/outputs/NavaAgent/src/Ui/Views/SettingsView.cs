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

internal sealed class SettingsView(Settings settings, Controls ui, Action rebuild, Action applyEffects)
{
    bool Fa => settings.Language != "en";
    string L(string fa, string en) => Fa ? fa : en;
    public UIElement Build()
    {
        var stack=ui.Page(L("تنظیمات","Settings"),L("سایرا را به شیوهٔ خودت تنظیم کن.","Make CYRA feel like you."));
        stack.Spacing=Theme.Spacing4;var appearance=new StackPanel{Spacing=Theme.Spacing18};appearance.Children.Add(ui.Txt(L("ظاهر و حرکت","Appearance & motion"),Theme.FontSize19));
        appearance.Children.Add(ui.Choice(L("زبان برنامه","Language"),new[]{"فارسی","English"},Fa?0:1,i=>{settings.Language=i==0?"fa":"en";Store.Save(settings);rebuild();}));
        appearance.Children.Add(ui.Choice(L("پوسته","Theme"),new[]{L("همراه ویندوز","Use system setting"),L("روشن","Light"),L("تاریک","Dark")},settings.Theme,i=>{settings.Theme=i;Store.Save(settings);rebuild();}));
        var materials = new[] { "solid", "mica", "mica-alt", "acrylic" };
        var materialIndex = settings.EffectsEnabled ? Array.IndexOf(materials, settings.Backdrop) : 0;
        appearance.Children.Add(ui.Choice(L("جنس پس‌زمینه","Window material"),
            new[]{L("یکدست","Solid"),"Mica","Mica Alt",L("اکریلیک · محو","Acrylic · blur")},
            materialIndex < 0 ? 1 : materialIndex, index =>
            {
                settings.Backdrop = materials[index];
                settings.EffectsEnabled = index != 0;
                applyEffects();
            }));
        appearance.Children.Add(ui.Toggle(L("صداهای رابط","Interface sounds"),settings.InterfaceSounds,enabled=>
        {
            settings.InterfaceSounds=enabled;
            if(enabled) UiSounds.Play(UiSound.Success);
        }));
        appearance.Children.Add(ui.Toggle(L("گذار بین صفحه‌ها","Page transitions"),settings.PageTransitions,v=>settings.PageTransitions=v));
        appearance.Children.Add(ui.Toggle(L("ضربان وضعیت اجرا","Activity pulse"),settings.ActivityPulse,v=>settings.ActivityPulse=v));
        appearance.Children.Add(ui.Toggle(L("انیمیشن‌های رابط","Interface animations"),settings.AnimationsEnabled,v=>settings.AnimationsEnabled=v));
        appearance.Children.Add(ui.Toggle(L("نمایش تدریجی پاسخ‌ها","Typing animation for replies"),settings.TypingAnimation,v=>settings.TypingAnimation=v));
        appearance.Children.Add(ui.Choice(L("سرعت انیمیشن","Animation speed"),new[]{L("آرام","Relaxed"),L("معمولی","Normal"),L("سریع","Quick")},settings.AnimationSpeed<.8?0:settings.AnimationSpeed>1.2?2:1,i=>settings.AnimationSpeed=new[]{.65,1,1.6}[i]));ui.AddSettingsGroup(stack,appearance);
        var economy=new StackPanel{Spacing=Theme.Spacing18};economy.Children.Add(ui.Txt(L("مصرف و مدل‌ها","Usage & models"),Theme.FontSize19));economy.Children.Add(ui.Choice(L("اولویت انتخاب مدل","Model selection"),new[]{L("اقتصادی","Economy"),L("متعادل","Balanced"),L("کیفیت","Quality")},settings.Mode=="economy"?0:settings.Mode=="quality"?2:1,i=>settings.Mode=new[]{"economy","balanced","quality"}[i]));
        economy.Children.Add(ui.Toggle(L("تصویر فقط هنگام نیاز مدل","Screenshots only when requested"),settings.ShareScreenshots,v=>settings.ShareScreenshots=v));economy.Children.Add(ui.Txt(L("هیچ تصویری خودکار در هر مرحله ارسال نمی‌شود. کارهای فایل و فرمان، ابتدا با ابزار متنی انجام می‌شوند.","Images are never sent on every turn. File and command tasks use text tools first."),Theme.FontSize12,true));
        economy.Children.Add(ui.Toggle(L("پیام‌های فشرده", "Compact prompts"),settings.CompactPrompts,v=>settings.CompactPrompts=v));economy.Children.Add(ui.Toggle(L("پایان محلی پس از بررسی نتیجه", "Finish locally after verification"),settings.LocalCompletion,v=>settings.LocalCompletion=v));
        economy.Children.Add(ui.NumberChoice(L("سقف تصویر در هر درخواست","Images per request"),new[]{0,1,2,3,5},settings.MaxImagesPerRun,v=>settings.MaxImagesPerRun=v));economy.Children.Add(ui.NumberChoice(L("حداقل فاصلهٔ تصویرها · ثانیه","Minimum image interval · seconds"),new[]{30,60,120,180,300},settings.ScreenshotMinIntervalSeconds,v=>settings.ScreenshotMinIntervalSeconds=v));economy.Children.Add(ui.NumberChoice(L("سقف پیام در هر درخواست","Messages per request"),new[]{6,10,16,24,40},settings.MaxMessagesPerRun,v=>settings.MaxMessagesPerRun=v));economy.Children.Add(ui.NumberChoice(L("حداقل فاصلهٔ پیام‌ها · ثانیه","Minimum message interval · seconds"),new[]{4,8,12,20,30},settings.MinRequestIntervalSeconds,v=>settings.MinRequestIntervalSeconds=v));ui.AddSettingsGroup(stack,economy);
        var access=new StackPanel{Spacing=Theme.Spacing18};access.Children.Add(ui.Txt(L("اجرای کارها","Task execution"),Theme.FontSize19));access.Children.Add(ui.Toggle(L("کنترل موس و کیبورد","Mouse & keyboard control"),settings.AllowDesktop,v=>settings.AllowDesktop=v));access.Children.Add(ui.Toggle(L("اجرای PowerShell","PowerShell commands"),settings.AllowPowerShell,v=>settings.AllowPowerShell=v));access.Children.Add(ui.Choice(L("سطح تأیید عملیات","Action approval level"),new[]{L("آزاد · بدون پرسش","Free · no prompts"),L("معمولی · هر دسته عملیات","Standard · each batch"),L("سخت‌گیرانه · تک‌تک عملیات","Strict · every action")},settings.EffectiveApprovalMode=="free"?0:settings.EffectiveApprovalMode=="strict"?2:1,i=>{settings.ApprovalMode=new[]{"free","standard","strict"}[i];settings.ConfirmActions=i!=0;}));access.Children.Add(ui.Txt(L("آزاد: اجرای مستقیم در محدودهٔ درخواست؛ معمولی: یک تأیید برای هر دسته؛ سخت‌گیرانه: تأیید جداگانهٔ هر عملیات. مجوز موس و PowerShell همچنان مستقل است.","Free: execute within your request. Standard: approve each batch. Strict: approve every action. Mouse and PowerShell permissions remain independent."),Theme.FontSize12,true));ui.AddSettingsGroup(stack,access);
        var memory=new TextBox{Header=L("حافظهٔ قابل ویرایش","Editable memory"),Text=settings.Memory,AcceptsReturn=true,TextWrapping=TextWrapping.Wrap,MinHeight=Theme.MinHeight130,MaxLength=6000,CornerRadius=Theme.CornerRadius10};memory.TextChanged+=(_,_)=>{settings.Memory=memory.Text;Store.Save(settings);};stack.Children.Add(ui.Card(memory));
        stack.Children.Add(BuildAbout());
        return Controls.ScrollPage(stack);
    }

    UIElement BuildAbout()
    {
        var links = new StackPanel { Spacing = Theme.Spacing4 };
        links.Children.Add(new HyperlinkButton
        {
            Content = L("دیدن GitHub", "View GitHub"),
            NavigateUri = new Uri("https://github.com/Nima-Shaheswarzadeh")
        });
        links.Children.Add(new HyperlinkButton
        {
            Content = L("دیدن وب‌سایت", "Visit website"),
            NavigateUri = new Uri("https://nima-shaheswarzadeh.github.io/")
        });

        var about = new StackPanel { Spacing = Theme.Spacing4 };
        about.Children.Add(ui.Txt(L("دربارهٔ سایرا", "About CYRA"), Theme.FontSize19));
        about.Children.Add(new InfoBar
        {
            Title = L("نسخهٔ بتا", "Beta version"),
            Message = L("سایرا در حال توسعه است و رابط فعلی مربوط به نسخهٔ بتاست.",
                "CYRA is in development. This interface is part of the beta."),
            Severity = InfoBarSeverity.Warning,
            IsOpen = true,
            IsClosable = false
        });
        about.Children.Add(new InfoBar
        {
            Title = L("ساخته‌شده توسط نیما شهسوارزاده", "Built by Nima Shaheswarzadeh"),
            Message = L("پروژه‌ها و اطلاعات بیشتر را در GitHub و وب‌سایت سازنده ببینید.",
                "Find more projects and information on GitHub and the developer’s website."),
            Severity = InfoBarSeverity.Informational,
            Content = links,
            IsOpen = true,
            IsClosable = false
        });
        return about;
    }
}
