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

internal sealed class Controls(Settings settings, Theme theme)
{
    bool Fa => settings.Language != "en";
    string L(string fa, string en) => Fa ? fa : en;
    public TextBlock Txt(string text,double size=Theme.FontSize14,bool subdued=false)=>new(){Text=text,FontSize=size,FontFamily=new FontFamily(size>=Theme.DisplayFontThreshold?Theme.DisplayFontFamily:Theme.TextFontFamily),HorizontalAlignment=HorizontalAlignment.Left,TextWrapping=TextWrapping.Wrap,Foreground=subdued?theme.Muted:theme.Ink,TextAlignment=TextAlignment.Left,FlowDirection=Fa?FlowDirection.RightToLeft:FlowDirection.LeftToRight};
    public Border Card(UIElement child,Thickness? padding=null)=>new(){Child=child,Padding=padding??Theme.CardPadding,CornerRadius=Theme.CornerRadius8,Background=theme.Surface,BorderThickness=Theme.BorderThickness1,BorderBrush=theme.CardBorder};
    public FontIcon Icon(string glyph,double size=Theme.FontSize18)=>new(){Glyph=glyph,FontFamily=new FontFamily(Theme.IconFontFamily),FontSize=size,Foreground=theme.Ink};
    public UIElement Label(string title,string glyph)
    {
        var row=new StackPanel{Orientation=Orientation.Horizontal,Spacing=Theme.Spacing10,VerticalAlignment=VerticalAlignment.Center,FlowDirection=Fa?FlowDirection.RightToLeft:FlowDirection.LeftToRight};row.Children.Add(Icon(glyph));row.Children.Add(Txt(title));return row;
    }
    public Button ActionButton(string title,string glyph,Action action)
    {
        var button=new Button{Content=Label(title,glyph),CornerRadius=Theme.CornerRadius4,Padding=Theme.Padding12_6_12_6,MinHeight=Theme.MinHeight32};
        AutomationProperties.SetName(button,title);button.Click+=(_,_)=>action();return button;
    }
    public static void Detach(FrameworkElement element)
    {
        if(element.Parent is Panel p)p.Children.Remove(element);else if(element.Parent is Border b)b.Child=null;else if(element.Parent is ScrollViewer s)s.Content=null;
    }
    public StackPanel Page(string title,string subtitle)
    {
        var stack=new StackPanel{FlowDirection=Fa?FlowDirection.RightToLeft:FlowDirection.LeftToRight,Spacing=Theme.Spacing20,MaxWidth=Theme.MaxWidth930,HorizontalAlignment=HorizontalAlignment.Stretch};var head=new StackPanel{Spacing=Theme.Spacing7,Margin=Theme.Margin0_0_0_6};var heading=Txt(title,Theme.FontSize29);heading.FontWeight=FontWeights.SemiBold;head.Children.Add(heading);head.Children.Add(Txt(subtitle,Theme.FontSize13,true));stack.Children.Add(head);return stack;
    }
    public static ScrollViewer ScrollPage(StackPanel content) => new()
    {
        Content=new Border { Padding=new Thickness(0,0,24,0), Child=content },
        FlowDirection=FlowDirection.LeftToRight,
        VerticalScrollBarVisibility=ScrollBarVisibility.Auto,
        HorizontalScrollBarVisibility=ScrollBarVisibility.Disabled
    };

    public UIElement SettingsRow(string title,Control control)
    {
        var row=new Grid{ColumnSpacing=Theme.ColumnSpacing24,MinHeight=Theme.MinHeight40};
        row.ColumnDefinitions.Add(new(){Width=new GridLength(1,GridUnitType.Star)});row.ColumnDefinitions.Add(new(){Width=GridLength.Auto});
        var label=Txt(title);label.VerticalAlignment=VerticalAlignment.Center;row.Children.Add(label);control.VerticalAlignment=VerticalAlignment.Center;Grid.SetColumn(control,1);row.Children.Add(control);AutomationProperties.SetName(control,title);return Card(row,Theme.SettingsRowPadding);
    }
    public void AddSettingsGroup(StackPanel pagePanel,StackPanel group)
    {
        var children=group.Children.ToArray();group.Children.Clear();for(var i=0;i<children.Length;i++){if(i==0&&children[i] is FrameworkElement heading)heading.Margin=Theme.Margin0_20_0_8;pagePanel.Children.Add(children[i]);}
    }
    public UIElement Choice(string title,string[] items,int index,Action<int> change)
    {
        var c=new ComboBox{Width=Theme.Width220,CornerRadius=Theme.CornerRadius4,FlowDirection=Fa?FlowDirection.RightToLeft:FlowDirection.LeftToRight,FontFamily=new FontFamily(Theme.TextFontFamily)};foreach(var item in items)c.Items.Add(item);c.SelectedIndex=Math.Clamp(index,0,items.Length-1);c.SelectionChanged+=(_,_)=>{if(c.SelectedIndex>=0){change(c.SelectedIndex);Store.Save(settings);}};return SettingsRow(title,c);
    }
    public UIElement NumberChoice(string title,int[] options,int value,Action<int> change)
    {
        var values=options.Contains(value)?options:options.Append(value).Order().ToArray();return Choice(title,values.Select(v=>v.ToString(CultureInfo.InvariantCulture)).ToArray(),Array.IndexOf(values,value),i=>change(values[i]));
    }
    public UIElement Toggle(string title,bool value,Action<bool> change)
    {
        var t=new ToggleSwitch{IsOn=value,OnContent=L("روشن","On"),OffContent=L("خاموش","Off"),FlowDirection=Fa?FlowDirection.RightToLeft:FlowDirection.LeftToRight,FontFamily=new FontFamily(Theme.TextFontFamily)};t.Toggled+=(_,_)=>{change(t.IsOn);Store.Save(settings);};return SettingsRow(title,t);
    }
}
