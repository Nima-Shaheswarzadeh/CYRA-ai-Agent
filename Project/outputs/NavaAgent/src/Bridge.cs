using System;
using System.Collections.Concurrent;
using System.IO;
using System.Linq;
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;

namespace NavaAgent;
public sealed record BrowserJob(string Id,string Provider,string Prompt,string? Image);
public sealed class Bridge : IDisposable
{
    readonly HttpListener listener=new();
    readonly string token;
    readonly ConcurrentDictionary<string,TaskCompletionSource<string>> pending=new();
    readonly ConcurrentDictionary<string,BrowserJob> jobs=new();
    readonly ConcurrentDictionary<string,bool> submitted=new();
    public Func<string>? Language {get;set;}
    public ConcurrentDictionary<string,ProviderState> States { get; }=new();
    public event Action? Changed;
    public Bridge(string token) { this.token=token; listener.Prefixes.Add("http://127.0.0.1:47831/"); }
    public void Start() { listener.Start(); _=Listen(); }
    async Task Listen() { while(listener.IsListening) { try { var context=await listener.GetContextAsync(); _=Handle(context); } catch(HttpListenerException) { break; } catch(ObjectDisposedException) { break; } } }
    async Task Handle(HttpListenerContext c)
    {
        try {
            // No CORS: websites cannot pair or read this endpoint. Only the extension has host permission.
            var origin=c.Request.Headers["Origin"];
            if(origin!=null && !origin.StartsWith("chrome-extension://",StringComparison.Ordinal)) { c.Response.StatusCode=403; return; }
            var supplied=c.Request.Headers["X-Nava-Token"] ?? "";
            if(!CryptographicOperations.FixedTimeEquals(Encoding.UTF8.GetBytes(token),Encoding.UTF8.GetBytes(supplied))) { c.Response.StatusCode=401; return; }
            if(c.Request.HttpMethod=="GET" && c.Request.Url!.AbsolutePath=="/poll") {
                await Reply(c,new { jobs=jobs.Values.ToArray(),version="0.2.0",language=Language?.Invoke()??"fa",adapters=States.Values.Select(s=>new{s.Provider,s.AdapterVersion,s.Ready}) }); return;
            }
            if(c.Request.HttpMethod!="POST") { c.Response.StatusCode=405; return; }
            if(c.Request.ContentLength64>2_000_000) { c.Response.StatusCode=413; return; }
            using var reader=new StreamReader(c.Request.InputStream);
            var body=await reader.ReadToEndAsync(); if(body.Length>2_000_000) { c.Response.StatusCode=413; return; }
            using var doc=JsonDocument.Parse(body); var root=doc.RootElement;
            switch(c.Request.Url!.AbsolutePath) {
                case "/submit":
                    var submitId=root.GetProperty("id").GetString()!;
                    if(!jobs.ContainsKey(submitId)){c.Response.StatusCode=409;return;}
                    if(!submitted.TryAdd(submitId,true)){c.Response.StatusCode=409;return;}
                    Desktop.SubmitBrowser();
                    break;
                case "/heartbeat":
                    foreach(var item in root.GetProperty("states").EnumerateArray()) {
                        var id=item.GetProperty("provider").GetString()!;
                        if(!Provider.All.Any(p=>p.Id==id)) continue;
                        var state=States.GetOrAdd(id,_=>new ProviderState {Provider=id});
                        state.Ready=item.GetProperty("ready").GetBoolean(); state.CanImage=item.GetProperty("canImage").GetBoolean(); state.Status=item.GetProperty("status").GetString()??""; state.Seen=DateTime.UtcNow;
                        state.AdapterVersion=item.TryGetProperty("version",out var adapterVersion)?adapterVersion.GetString()??"":"";
                    } Changed?.Invoke(); break;
                case "/result":
                    var jobId=root.GetProperty("id").GetString()!;
                    if(pending.TryGetValue(jobId,out var task)) {
                        if(root.TryGetProperty("error",out var error) && !string.IsNullOrEmpty(error.GetString())) task.TrySetException(new InvalidOperationException(error.GetString()));
                        else task.TrySetResult(root.GetProperty("text").GetString()??"");
                        jobs.TryRemove(jobId,out _);
                    } break;
                default: c.Response.StatusCode=404; return;
            }
            await Reply(c,new { ok=true });
        } catch(Exception e) { try { c.Response.StatusCode=400; await Reply(c,new {error=e.Message}); } catch {} }
        finally { c.Response.Close(); }
    }
    static async Task Reply(HttpListenerContext c,object body) { var bytes=JsonSerializer.SerializeToUtf8Bytes(body,new JsonSerializerOptions{PropertyNamingPolicy=JsonNamingPolicy.CamelCase}); c.Response.ContentType="application/json"; c.Response.ContentLength64=bytes.Length; await c.Response.OutputStream.WriteAsync(bytes); }
    public async Task<string> Ask(string provider,string prompt,string? image,CancellationToken ct)
    {
        var id=Guid.NewGuid().ToString("N"); var source=new TaskCompletionSource<string>(TaskCreationOptions.RunContinuationsAsynchronously);
        pending[id]=source; jobs[id]=new(id,provider,prompt,image);
        using var timeout=CancellationTokenSource.CreateLinkedTokenSource(ct); timeout.CancelAfter(TimeSpan.FromMinutes(4));
        using var reg=timeout.Token.Register(()=>source.TrySetCanceled(timeout.Token));
        try { return await source.Task; } finally { pending.TryRemove(id,out _); jobs.TryRemove(id,out _);submitted.TryRemove(id,out _); }
    }
    public void Dispose() { listener.Close(); foreach(var p in pending.Values) p.TrySetCanceled(); }
}
