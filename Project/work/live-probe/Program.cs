using NavaAgent;
using System.Text.Json;
var config=Store.Load();using var bridge=new Bridge(config.PairingToken);bridge.Start();
using var timeout=new CancellationTokenSource(TimeSpan.FromMinutes(3));
while(!bridge.States.Values.Any(s=>s.Ready)){await Task.Delay(300,timeout.Token);}
if(args.Contains("vision")){
 var id="cyra-vision-"+Guid.NewGuid().ToString("N");
 var prompt="CYRA vision test. Read the attached public application icon. Which single Latin letter is largest in the icon? Reply only with JSON {\"runId\":\""+id+"\",\"summary\":\"THE_LETTER\",\"status\":\"done\",\"actions\":[]}. No tools.";
 var raw=await bridge.Ask("chatgpt",prompt,Convert.ToBase64String(File.ReadAllBytes("outputs/NavaAgent/src/Assets/cyra.png")),timeout.Token);
 var answer=AgentReply.Parse(raw,id);var ok=answer.Summary.Trim().Equals("C",StringComparison.OrdinalIgnoreCase);
 File.WriteAllText("outputs/NavaAgent/LIVE-vision-test.json",JsonSerializer.Serialize(new{ok,images=1,asset="public CYRA icon",answer=answer.Summary}));Console.WriteLine("LIVE VISION: "+ok+"; answer="+answer.Summary);Environment.ExitCode=ok?0:1;
}else{
 config.ConfirmActions=false;config.ApprovalMode="free";config.LocalCompletion=true;config.CompactPrompts=true;config.MaxMessagesPerRun=4;config.MaxSteps=4;config.MinRequestIntervalSeconds=8;config.ShareScreenshots=true;config.Memory="";
 var engine=new AgentEngine(config,bridge){Observe=()=>new{mode="isolated functional test",windows=Array.Empty<object>()},Conversation=new ConversationState{Persist=false}};
 engine.Progress+=p=>Console.WriteLine(p.Phase+": "+p.Text);
 var result=await engine.Run("Test only: create work/cyra-economy-copy.txt containing exactly CYRA_ECONOMY_OK, then read it back and assert exact equality. Do not touch any other file. No screenshots. Complete locally using the instructed verification marker after the entire goal is checked.","chatgpt",timeout.Token);
 var follow=await engine.Run("حالا همان فایلی که در درخواست قبلی ساختی را دوباره بخوان و محتوایش را با مقدار قبلی مقایسه کن؛ هیچ فایلی را تغییر نده، تصویر نگیر. پس از بررسی کامل محلی تمام کن.","chatgpt",timeout.Token);
 var ok=result.Status=="done"&&follow.Status=="done"&&result.Images==0&&follow.Images==0&&File.ReadAllText("work/cyra-economy-copy.txt").Trim()=="CYRA_ECONOMY_OK";
 File.WriteAllText("outputs/NavaAgent/LIVE-followup-test.json",JsonSerializer.Serialize(new{ok,first=result,followup=follow,realWebsite=true,privateContextShared=false}));
 Console.WriteLine("REAL FOLLOW-UP TEST: "+ok+"; firstMessages="+result.Messages+"; followupMessages="+follow.Messages+"; images="+(result.Images+follow.Images));Environment.ExitCode=ok?0:1;
}
