using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.Encodings.Web;

namespace NavaAgent;
public static class Store
{
    public static readonly string Root = Environment.GetEnvironmentVariable("NAVA_AGENT_DATA") ?? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "NavaAgent");
    public static readonly JsonSerializerOptions Json = new() { PropertyNameCaseInsensitive = true, WriteIndented = true };
    public static readonly JsonSerializerOptions Compact = new() { Encoder=JavaScriptEncoder.UnsafeRelaxedJsonEscaping,PropertyNamingPolicy=JsonNamingPolicy.CamelCase };
    public static Settings Load() { Directory.CreateDirectory(Root); try { var s=JsonSerializer.Deserialize<Settings>(File.ReadAllText(Path.Combine(Root,"settings.json")), Json) ?? new(); if(s.SchemaVersion<2){s.SchemaVersion=2;s.MaxSteps=Math.Min(s.MaxSteps,30);}return s; } catch { return new(); } }
    public static void Save(Settings settings) { Directory.CreateDirectory(Root); var path=Path.Combine(Root,"settings.json"); File.WriteAllText(path+".tmp",JsonSerializer.Serialize(settings,Json)); File.Move(path+".tmp",path,true); }
}
public sealed class Settings
{
    public int SchemaVersion { get; set; } = 0;
    public string Language { get; set; } = "fa";
    public bool AnimationsEnabled { get; set; } = true;
    public bool TypingAnimation { get; set; } = true;
    public bool EffectsEnabled { get; set; } = true;
    public string Backdrop { get; set; } = "mica";
    public bool InterfaceSounds { get; set; } = true;
    public bool PageTransitions { get; set; } = true;
    public bool ActivityPulse { get; set; } = true;
    public double AnimationSpeed { get; set; } = 1;
    public string PairingToken { get; set; } = Convert.ToHexString(RandomNumberGenerator.GetBytes(32));
    public string Mode { get; set; } = "balanced";
    public int Theme { get; set; } = 0;
    public bool AllowPowerShell { get; set; } = true;
    public bool AllowDesktop { get; set; } = true;
    public bool ConfirmActions { get; set; } = true;
    public string? ApprovalMode { get; set; }
    [JsonIgnore]
    public string EffectiveApprovalMode => ApprovalMode is "free" or "standard" or "strict" ? ApprovalMode : ConfirmActions ? "standard" : "free";
    public bool CompactPrompts { get; set; } = true;
    public bool LocalCompletion { get; set; } = true;
    public bool ShareScreenshots { get; set; } = false;
    public int MaxImagesPerRun { get; set; } = 2;
    public int ScreenshotMinIntervalSeconds { get; set; } = 60;
    public int ScreenshotMaxEdge { get; set; } = 1280;
    public int MaxMessagesPerRun { get; set; } = 16;
    public int MinRequestIntervalSeconds { get; set; } = 8;
    public int MaxSteps { get; set; } = 30;
    public string Memory { get; set; } = "";
    public List<string> EnabledProviders { get; set; } = new() { "chatgpt", "gemini", "claude" };
}
public sealed record Provider(string Id, string Name, string Url, int Quality, int Economy)
{
    public static readonly Provider[] All = {
        new("chatgpt","ChatGPT","https://chatgpt.com/", 3, 2),
        new("gemini","Gemini","https://gemini.google.com/app", 3, 3),
        new("claude","Claude","https://claude.ai/new", 3, 2)
    };
}
public sealed class ProviderState
{
    public string Provider { get; set; } = "";
    public bool Ready { get; set; }
    public bool CanImage { get; set; }
    public string Status { get; set; } = "نیازمند اتصال افزونه";
    public string AdapterVersion {get;set;}="";
    public DateTime Seen { get; set; }
    public DateTime Cooldown { get; set; }
    public int Failures { get; set; }
    public double LatencyMs { get; set; }
}
public static class Router
{
    // Priors are adjustable heuristics, not a claim about a free account's actual quota.
    public static Provider? Choose(Settings settings, IEnumerable<ProviderState> states, bool image, string? preferred = null)
    {
        var eligible = states.Where(s => s.Ready && s.Seen > DateTime.UtcNow.AddSeconds(-45) && s.Cooldown < DateTime.UtcNow && (!image || s.CanImage)).ToDictionary(s=>s.Provider);
        var pool = Provider.All.Where(p=>settings.EnabledProviders.Contains(p.Id) && eligible.ContainsKey(p.Id));
        if (preferred != null) return pool.FirstOrDefault(p=>p.Id==preferred);
        return pool.OrderByDescending(p => (settings.Mode=="economy" ? p.Economy*3 : settings.Mode=="quality" ? p.Quality*3 : p.Economy+p.Quality) - eligible[p.Id].Failures*3 - Math.Min(3,eligible[p.Id].LatencyMs/60000)).FirstOrDefault();
    }
}
public sealed class AgentAction
{
    public string Type { get; set; } = "";
    public string Text { get; set; } = "";
    public string Command { get; set; } = "";
    public string Key { get; set; } = "";
    public int X { get; set; }
    public int Y { get; set; }
    public int Amount { get; set; }
}
public sealed class AgentReply
{
    public string RunId { get; set; } = "";
    public string Summary { get; set; } = "";
    public string Status { get; set; } = "continue";
    public List<AgentAction> Actions { get; set; } = new();
    public bool NeedsScreenshot { get; set; }
    public static AgentReply Parse(string raw, string runId)
    {
        var start=raw.IndexOf('{'); var end=raw.LastIndexOf('}');
        if(start<0 || end<=start) throw new InvalidDataException("پاسخ ساختاریافته نیست؛ هیچ عملی اجرا نشد.");
        AgentReply reply;
        try
        {
            reply = JsonSerializer.Deserialize<AgentReply>(raw.Substring(start, end-start+1), Store.Json)
                ?? throw new InvalidDataException("پاسخ خالی");
        }
        catch (JsonException error)
        {
            throw new InvalidDataException("ساختار JSON پاسخ نامعتبر است؛ هیچ عملی اجرا نشد.", error);
        }
        if (reply.Actions is null || reply.Summary is null)
            throw new InvalidDataException("فهرست عملیات یا خلاصهٔ پاسخ نامعتبر است.");
        if(reply.RunId!=runId) throw new InvalidDataException("پاسخ مربوط به درخواست جاری نیست.");
        if(reply.Status!="continue" && reply.Status!="done" && reply.Status!="ask") throw new InvalidDataException("وضعیت نامعتبر");
        if(reply.Actions.Count>5) throw new InvalidDataException("حداکثر پنج عملیات در هر مرحله مجاز است.");
        if(reply.Status!="continue" && reply.Actions.Count>0) throw new InvalidDataException("پاسخ نهایی نباید عملیات داشته باشد.");
        if(reply.NeedsScreenshot && (reply.Actions.Count>0 || reply.Status!="continue")) throw new InvalidDataException("درخواست تصویر باید یک مرحلهٔ جدا و بدون عملیات باشد.");
        foreach (var action in reply.Actions)
        {
            if (action is null || action.Type is not ("click" or "double_click" or "type" or "key" or "scroll" or "powershell" or "observe" or "wait"))
                throw new InvalidDataException("نوع عملیات نامعتبر است.");
            if (action.Text is null || action.Command is null || action.Key is null)
                throw new InvalidDataException($"پارامترهای عملیات {action.Type} نامعتبرند.");
            if (action.Text.Length > 16000 || action.Command.Length > 16000)
                throw new InvalidDataException("عملیات بیش از حد طولانی");
            if (action.Type == "powershell" && string.IsNullOrWhiteSpace(action.Command))
                throw new InvalidDataException("عملیات PowerShell فرمان ندارد.");
            if (action.Type == "type" && action.Text.Length == 0)
                throw new InvalidDataException("عملیات تایپ متن ندارد.");
            if (action.Type == "key") Desktop.ValidateKey(action.Key);
        }
        return reply;
    }
}
public sealed class ScreenshotBudget
{
    public int Count { get; private set; }
    public DateTime? LastSent { get; private set; }
    public bool CanSend(Settings settings,DateTime now,out string reason)
    {
        reason="";
        if(!settings.ShareScreenshots){reason="Screenshot sharing is disabled. Use text tools or ask the user.";return false;}
        if(Count>=Math.Clamp(settings.MaxImagesPerRun,0,5)){reason="Image budget reached. Do not request another image; use text tools or ask the user.";return false;}
        if(LastSent is DateTime last&&(now-last).TotalSeconds<Math.Max(0,settings.ScreenshotMinIntervalSeconds)){reason="Image cooldown active. Use text tools; do not repeatedly request images or wait turns.";return false;}
        return true;
    }
    public void Sent(DateTime now){Count++;LastSent=now;}
}
public sealed record RunOutcome(string Status,string Summary,int Messages,int Images);
public sealed record AgentProgress(string Phase,string Text,int Step=0,string? Provider=null);
public sealed class ConversationTurn
{
    public string Goal {get;set;}="";
    public string Outcome {get;set;}="";
    public string LastResult {get;set;}="";
}
public sealed class ConversationState
{
    [JsonIgnore] public bool Persist {get;set;}=true;
    public List<ConversationTurn> Turns {get;set;}=new();
    public void Save(){if(!Persist)return;Directory.CreateDirectory(Store.Root);var path=Path.Combine(Store.Root,"conversation.json");File.WriteAllText(path+".tmp",JsonSerializer.Serialize(this,Store.Json));File.Move(path+".tmp",path,true);}
    public string Context()=>string.Join("\n",Turns.TakeLast(4).Select(t=>JsonSerializer.Serialize(t,Store.Compact))).Trim();
    public static ConversationState Load()
    {
        var path=Path.Combine(Store.Root,"conversation.json");
        try{if(File.Exists(path))return JsonSerializer.Deserialize<ConversationState>(File.ReadAllText(path),Store.Json)??new();}catch{}
        var state=new ConversationState();var history=Path.Combine(Store.Root,"history");
        if(!Directory.Exists(history))return state;
        foreach(var file in Directory.GetFiles(history,"*.jsonl").OrderByDescending(File.GetLastWriteTimeUtc).Take(6).Reverse())
        {
            if(File.ReadLines(file).Any(line=>line.Contains("\"kind\":\"diagnostic_test\"",StringComparison.Ordinal)))continue;
            try{var turn=new ConversationTurn();foreach(var line in File.ReadLines(file)){using var doc=JsonDocument.Parse(line);var root=doc.RootElement;var kind=root.GetProperty("kind").GetString();var data=root.GetProperty("data");if(kind=="goal")turn.Goal=data.GetString()??"";if(kind is "done" or "ask")turn.Outcome=data.GetString()??"";if(kind=="action")turn.LastResult=AgentEngine.CompactResult(data.GetProperty("result").GetString()??"");if(kind=="provider_error")turn.Outcome=data.GetProperty("error").GetString()??"";}if(turn.Goal.Length>0&&!turn.Goal.StartsWith("Test only:",StringComparison.Ordinal)&&!turn.Goal.StartsWith("Functional test:",StringComparison.Ordinal))state.Turns.Add(turn);}catch{}
        }
        return state;
    }
}
