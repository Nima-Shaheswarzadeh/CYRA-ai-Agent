using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using NavaAgent;

int count=0;
void Check(bool condition,string name) { if(!condition)throw new Exception("FAIL "+name);count++;Console.WriteLine("PASS "+name); }
void Reject(string raw,string name) { try {AgentReply.Parse(raw,"run-1");throw new Exception("Accepted invalid response");}catch(InvalidDataException){Check(true,name);} }
var reply=AgentReply.Parse("```json\n{\"runId\":\"run-1\",\"summary\":\"test\",\"status\":\"continue\",\"actions\":[{\"type\":\"observe\"}]}\n```","run-1");
Check(reply.Actions.Count==1,"parse structured reply");
Reject("{\"runId\":\"stale\",\"actions\":[]}","reject stale turn");
Reject("{\"runId\":\"run-1\",\"actions\":[{\"type\":\"exec\"}]}","reject unknown tool");
Reject("{\"runId\":\"run-1\",\"status\":\"done\",\"actions\":[{\"type\":\"observe\"}]}","reject final reply with actions");
Reject("{\"runId\":\"run-1\",\"actions\":[{\"type\":\"key\",\"key\":\"INVALID\"}]}","reject invalid key");
Reject("{\"runId\":\"run-1\",\"actions\":null}", "reject null action list");
Reject("{\"runId\":\"run-1\",\"actions\":[null]}", "reject null action");
Reject("{\"runId\":\"run-1\",\"actions\":[{\"type\":\"powershell\",\"command\":null}]}", "reject null action field");
Reject("{\"runId\":\"run-1\",\"actions\":[{\"type\":\"powershell\"}]}", "reject missing script before batch execution");
Reject("{\"runId\":\"run-1\",\"actions\":[{\"type\":\"type\"}]}", "reject missing typing text");
Reject("{\"runId\":\"run-1\",}", "report malformed JSON as invalid data");
var settings=new Settings();
var budget=new ScreenshotBudget();
var instant=DateTime.UtcNow;
Check(!budget.CanSend(settings,instant,out _),"disabled screenshots cannot be sent");
settings.ShareScreenshots=true;
Check(budget.CanSend(settings,instant,out _),"requested screenshot may use budget");budget.Sent(instant);
Check(!budget.CanSend(settings,instant.AddSeconds(10),out _),"image cooldown prevents repeated uploads");
Check(budget.CanSend(settings,instant.AddSeconds(61),out _),"image cooldown expires");budget.Sent(instant.AddSeconds(61));
Check(!budget.CanSend(settings,instant.AddMinutes(3),out _),"per-request image cap enforced");
Reject("{\"runId\":\"run-1\",\"needsScreenshot\":true,\"actions\":[{\"type\":\"observe\"}]}","image request cannot bundle actions");
var states=new[]{new ProviderState{Provider="chatgpt",Ready=true,AdapterVersion="0.2.0",Seen=DateTime.UtcNow},new ProviderState{Provider="gemini",Ready=true,AdapterVersion="0.2.0",Seen=DateTime.UtcNow,CanImage=true}};
Check(Router.Choose(settings,states,true)?.Id=="gemini","image routing eligibility");
states[1].Cooldown=DateTime.UtcNow.AddMinutes(1);
Check(Router.Choose(settings,states,true)==null,"quota cooldown prevents selection");
states[0].Seen=DateTime.UtcNow.AddMinutes(-2);
Check(Router.Choose(settings,states,false)==null,"stale connections excluded");
var shell=await Desktop.Shell("Write-Output 'NAVA_TEST_OK'",CancellationToken.None);
Check(shell.Contains("NAVA_TEST_OK") && shell.Contains("ExitCode: 0"),"PowerShell output captured");
using(var cts=new CancellationTokenSource(250)) { try {await Desktop.Shell("Start-Sleep -Seconds 15",cts.Token);throw new Exception("not canceled");}catch(OperationCanceledException){Check(true,"PowerShell process canceled");} }
var describe=JsonSerializer.Serialize(Desktop.Describe()); Check(describe.Contains("windows") && describe.Contains("screen"),"desktop enumeration");
var screenshot=Convert.FromBase64String(Desktop.Screenshot());Check(screenshot.Length>100 && screenshot[0]==137 && screenshot[1]==80,"real desktop PNG capture");
var jpeg=Convert.FromBase64String(Desktop.OptimizedScreenshot(1280));
using(var image=System.Drawing.Image.FromStream(new MemoryStream(jpeg))){Check(jpeg[0]==255&&jpeg[1]==216&&Math.Max(image.Width,image.Height)<=1280,"optimized screenshot is a bounded JPEG");}
var token=Convert.ToHexString(System.Security.Cryptography.RandomNumberGenerator.GetBytes(32));
using var bridge=new Bridge(token);bridge.Start();
using var client=new HttpClient{BaseAddress=new Uri("http://127.0.0.1:47831/")};
var denied=await client.GetAsync("poll");Check(denied.StatusCode==HttpStatusCode.Unauthorized,"bridge rejects missing token");
client.DefaultRequestHeaders.Add("X-Nava-Token",token);
client.DefaultRequestHeaders.Add("Origin","https://example.com");
var blocked=await client.GetAsync("poll");Check(blocked.StatusCode==HttpStatusCode.Forbidden,"bridge rejects web origins");
client.DefaultRequestHeaders.Remove("Origin");
var unknownSubmit=await client.PostAsJsonAsync("submit",new{id="not-an-active-request"});Check(unknownSubmit.StatusCode==HttpStatusCode.Conflict,"native submit rejects non-active jobs");
await client.PostAsJsonAsync("heartbeat",new{states=new[]{new{provider="chatgpt",ready=true,canImage=false,status="ready",version="0.2.0"}}});
Check(bridge.States["chatgpt"].Ready,"heartbeat registers ready provider");
var ask=bridge.Ask("chatgpt","test",null,CancellationToken.None);
var poll=await client.GetFromJsonAsync<JsonElement>("poll");var job=poll.GetProperty("jobs")[0];
var id=job.GetProperty("id").GetString();
await client.PostAsJsonAsync("result",new{id,text="answer"});
Check(await ask=="answer","bridge full request response");
using(var cts=new CancellationTokenSource()) { var pending=bridge.Ask("chatgpt","cancel",null,cts.Token);cts.Cancel();try{await pending;}catch(OperationCanceledException){} var clean=await client.GetFromJsonAsync<JsonElement>("poll");Check(clean.GetProperty("jobs").GetArrayLength()==0,"canceled job removed"); }
// Exercise the real engine/bridge/action loop with a simulated website transport, not an AI quality claim.
settings.ConfirmActions=false;
settings.MinRequestIntervalSeconds=0;
var engine=new AgentEngine(settings,bridge);var phase=0;
using(var cts=new CancellationTokenSource(TimeSpan.FromSeconds(30))) {
 var task=engine.Run("Test: output ENGINE_OK using PowerShell",null,cts.Token);
 while(!task.IsCompleted) {
   var data=await client.GetFromJsonAsync<JsonElement>("poll",cts.Token);
   foreach(var j in data.GetProperty("jobs").EnumerateArray()) {
     Check(j.GetProperty("image").ValueKind==JsonValueKind.Null,"text workflow does not attach automatic screenshots");
     var prompt=j.GetProperty("prompt").GetString()!;
     var prefix="Schema: {\"runId\":\"";var at=prompt.IndexOf(prefix,StringComparison.Ordinal)+prefix.Length;var end=prompt.IndexOf('"',at);var turn=prompt[at..end];
     if(phase==0) { var answer=JsonSerializer.Serialize(new{runId=turn,summary="test execute",status="continue",actions=new[]{new{type="powershell",command="Write-Output 'ENGINE_OK'"}}});await client.PostAsJsonAsync("result",new{id=j.GetProperty("id").GetString(),text=answer},cts.Token);phase++; }
     else { Check(prompt.Contains("ENGINE_OK")&&prompt.Contains("ExitCode: 0"),"engine feeds actual action result back to model");var answer=JsonSerializer.Serialize(new{runId=turn,summary="checked",status="done",actions=Array.Empty<object>()});await client.PostAsJsonAsync("result",new{id=j.GetProperty("id").GetString(),text=answer},cts.Token);phase++; }
   }
   await Task.Delay(100,cts.Token);
 }
 var outcome=await task;Check(phase==2,"engine completes verified two-turn workflow");Check(outcome.Images==0&&outcome.Messages==2,"outcome reports actual messages and zero images");
}

Check(AgentEngine.VerifiedCompletion("ExitCode: 0\nCYRA_VERIFIED:t:Copied and checked\n","t")=="Copied and checked","accept current-turn verified completion");
Check(AgentEngine.VerifiedCompletion("ExitCode: 1\nCYRA_VERIFIED:t:wrong","t")==null,"failed process cannot finish locally");
Check(AgentEngine.VerifiedCompletion("ExitCode: 0\nCYRA_VERIFIED:old:wrong","t")==null,"stale verification cannot finish run");
Check(AgentEngine.VerifiedCompletion("ExitCode: 0\njust successful output","t")==null,"exit zero alone cannot finish run");
Check(AgentEngine.VerifiedCompletion("ExitCode: 0\nCYRA_VERIFIED:t:done\nmore output","t")==null,"verification must be final output");
var oldPrompt=AgentEngine.BuildPrompt("t","copy photo",new(),new{windows=Array.Empty<object>()},"",false);
var compactPrompt=AgentEngine.BuildCompactPrompt("t","copy photo",new(),new{windows=Array.Empty<object>()},"",false);
Check(compactPrompt.Length<oldPrompt.Length*.75,"compact base prompt reduces characters by at least 25 percent");
Console.WriteLine($"BASE PROMPT CHARACTERS: {oldPrompt.Length} -> {compactPrompt.Length}");
foreach(var mode in new[]{"free","standard","strict"}) {
 settings.ApprovalMode=mode;settings.LocalCompletion=true;
 var approvals=0;var turns=0;
 var localEngine=new AgentEngine(settings,bridge){Confirm=_=>{approvals++;return Task.FromResult(true);}};
 using var limit=new CancellationTokenSource(TimeSpan.FromSeconds(30));
 var task=localEngine.Run("Verify a local value and finish",null,limit.Token);
 while(!task.IsCompleted){
  var data=await client.GetFromJsonAsync<JsonElement>("poll",limit.Token);
  foreach(var j in data.GetProperty("jobs").EnumerateArray()){
   turns++;var prompt=j.GetProperty("prompt").GetString()!;
   var prefix="Schema: {\"runId\":\"";var at=prompt.IndexOf(prefix,StringComparison.Ordinal)+prefix.Length;var turn=prompt[at..prompt.IndexOf('"',at)];
   var command="$value=2+2; if($value -ne 4){throw 'check failed'}; Write-Output 'CYRA_VERIFIED:"+turn+":Local assertion passed'";
   var answer=JsonSerializer.Serialize(new{runId=turn,summary="check",status="continue",actions=new[]{new{type="powershell",command="Write-Output 'first action'"},new{type="powershell",command}}});
   await client.PostAsJsonAsync("result",new{id=j.GetProperty("id").GetString(),text=answer},limit.Token);
  }
  await Task.Delay(100,limit.Token);
 }
 var outcome=await task;
 Check(outcome.Status=="done"&&outcome.Messages==1&&turns==1&&outcome.Images==0,"one-message real PowerShell verification in "+mode+" mode");
 Check(approvals==(mode=="free"?0:mode=="standard"?1:2),"approval count matches "+mode+" policy");
}
var stoppedShell=await Desktop.Shell("Write-Error 'expected test error'; Write-Output 'must not run'",CancellationToken.None);
Check(!stoppedShell.StartsWith("ExitCode: 0\n")&&!stoppedShell.Contains("\nmust not run\r"),"PowerShell errors stop before later success output");

var rawError="ExitCode: 1\n#< CLIXML\r\n<Objs xmlns=\"http://schemas.microsoft.com/powershell/2004/04\"><S S=\"Error\">BAT did not finish_x000D__x000A_جزئیات</S><Obj S=\"progress\"><S>noise</S></Obj></Objs>";
var readable=AgentEngine.CompactResult(rawError);
Check(readable.Contains("BAT did not finish")&&readable.Contains("جزئیات")&&!readable.Contains("<Objs")&&!readable.Contains("noise"),"CLIXML errors survive compression as readable text");
Check(stoppedShell.Contains("expected test error"),"real PowerShell error is readable to planner");
var contextState=new ConversationState();contextState.Turns.Add(new(){Goal="Create previous-artifact.txt",Outcome="failed",LastResult="BAT did not finish"});contextState.Save();var restored=ConversationState.Load();
Check(restored.Context().Contains("previous-artifact.txt")&&restored.Context().Contains("BAT did not finish"),"follow-up context retains goal and actual failure after reload");
contextState.Turns.Clear();contextState.Save();Check(ConversationState.Load().Turns.Count==0,"new conversation remains empty instead of reseeding history");
Check(AgentEngine.ExecutionProtocol.Contains("No CYRA tool registration"),"planner is told local actions require no website tool registration");

settings.ApprovalMode="free";
using(var deadline=new CancellationTokenSource(TimeSpan.FromSeconds(30))){
 var failureEngine=new AgentEngine(settings,bridge);var turns=0;string observed="";
 var task=failureEngine.Run("Exercise stop-on-failure",null,deadline.Token);
 while(!task.IsCompleted){var data=await client.GetFromJsonAsync<JsonElement>("poll",deadline.Token);foreach(var j in data.GetProperty("jobs").EnumerateArray()){
 var prompt=j.GetProperty("prompt").GetString()!;var prefix="Schema: {\"runId\":\"";var start=prompt.IndexOf(prefix,StringComparison.Ordinal)+prefix.Length;var turn=prompt[start..prompt.IndexOf('"',start)];
 var answer=turns++==0?JsonSerializer.Serialize(new{runId=turn,summary="failure test",status="continue",actions=new[]{new{type="powershell",command="throw 'FIRST_STEP_FAILED'"},new{type="powershell",command="Write-Output 'SECOND_MUST_NOT_RUN'"}}}):JsonSerializer.Serialize(new{runId=turn,summary="failure surfaced",status="ask",actions=Array.Empty<object>()});if(turns==2)observed=prompt;await client.PostAsJsonAsync("result",new{id=j.GetProperty("id").GetString(),text=answer},deadline.Token);
 }await Task.Delay(100,deadline.Token);}await task;Check(observed.Contains("FIRST_STEP_FAILED")&&!observed.Contains("SECOND_MUST_NOT_RUN"),"failed action stops its batch and passes actual error for repair");
}
Console.WriteLine($"ALL {count} CHECKS PASSED");
