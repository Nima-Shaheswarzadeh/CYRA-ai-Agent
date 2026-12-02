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

internal sealed class HistoryView(Settings settings, Controls ui, Func<XamlRoot> getXamlRoot)
{
    bool Fa => settings.Language != "en";
    string L(string fa, string en) => Fa ? fa : en;
    public UIElement Build()
    {
        var stack=ui.Page(L("تاریخچه","History"),L("درخواست‌ها و نتیجه‌های مهم؛ جزئیات فقط وقتی بخواهی.","Requests and outcomes. Details only when you need them."));var path=Path.Combine(Store.Root,"history");var files=Directory.Exists(path)?Directory.GetFiles(path,"*.jsonl").OrderByDescending(File.GetLastWriteTime).Take(30).ToArray():Array.Empty<string>();
        if(files.Length==0)stack.Children.Add(ui.Card(ui.Txt(L("هنوز درخواستی ثبت نشده است.","No requests yet."))));
        foreach(var file in files)
        {
            try{var entries=File.ReadLines(file).Select(line=>JsonDocument.Parse(line)).ToArray();string title="",result="";foreach(var d in entries){var r=d.RootElement;var kind=r.GetProperty("kind").GetString();if(kind=="goal")title=r.GetProperty("data").GetString()??"";if(kind=="done"||kind=="ask")result=r.GetProperty("data").GetString()??"";d.Dispose();}if(title.Length>160)title=title[..160]+"…";var row=new StackPanel{Spacing=Theme.Spacing10};row.Children.Add(ui.Txt(title,Theme.FontSize16));row.Children.Add(ui.Txt(string.IsNullOrWhiteSpace(result)?L("اجرا پایان قطعی ثبت نکرده است.","No final outcome recorded."):result,Theme.FontSize13,true));row.Children.Add(ui.Txt(File.GetLastWriteTime(file).ToString("g",Fa?new CultureInfo("fa-IR"):CultureInfo.InvariantCulture),Theme.FontSize11,true));row.Children.Add(ui.ActionButton(L("جزئیات اجرا","Run details"),"\uE8A5",()=>_=ShowDetails(file)));stack.Children.Add(ui.Card(row));}catch{}
        }
        return Controls.ScrollPage(stack);
    }
    async Task ShowDetails(string file)
    {
        var dialog=new ContentDialog{XamlRoot=getXamlRoot(),Title=L("جزئیات اجرا","Run details"),CloseButtonText=L("بستن","Close"),Content=new ScrollViewer{MaxHeight=Theme.MaxHeight460,Content=new TextBox{Text=File.ReadAllText(file),IsReadOnly=true,AcceptsReturn=true,TextWrapping=TextWrapping.Wrap,FlowDirection=FlowDirection.LeftToRight}}};await dialog.ShowAsync();
    }
}
