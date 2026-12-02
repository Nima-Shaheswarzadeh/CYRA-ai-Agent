const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const script=fs.readFileSync(require('node:path').join(__dirname,'../extension/content.js'),'utf8');
function fixture(options={}) {
  let handler, now=0, sent=0, stopped=0, inserted=0, nativeSends=0, response=null;
  const editor={tagName:'DIV',innerText:options.draft||'',getClientRects:()=>[{}],focus(){},dispatchEvent(){},getAttribute:()=>null};
  function deliver(){editor.innerText='';const literal=JSON.stringify({runId:options.stale?'old':'turn-1',summary:'ok',status:'done',actions:[]});response={innerText:options.invalid?'malformed answer for turn-1':options.typography?literal.replaceAll('"','”'):literal,querySelector:selector=>options.typography&&selector==='h3[data-find-omitted]'?{textContent:'Claude responded: '+literal}:null};}
  const button={disabled:false,getClientRects:()=>[{}],getAttribute:()=>null,click(){sent++;if(!options.ignoredClick)deliver();}};
  const stop={getClientRects:()=>[{}],click(){stopped++;}};
  const document={
    querySelectorAll(selector){
      if(selector.includes('[role="alert"]'))return options.quota?[{innerText:"You've reached your usage limit"}]:[];
      if(selector.includes('[data-message-author-role'))return response?[response]:[];
      if(selector.includes('[data-testid="stop-button"]'))return options.streaming&&sent?[stop]:[];
      if(selector.includes('[data-testid="send-button"]'))return options.noSend?[]:options.disabledFirst?[{...button,disabled:true},button]:[button];
      if(selector.includes('#prompt-textarea'))return options.noEditor?[]:[editor];
      return [];
    },
    querySelector(){return null;},createRange(){return {selectNodeContents(){}};},
    execCommand(_command,_ui,text){inserted++;editor.innerText=text;return true;}
  };
  const context={document,location:{hostname:options.host||'chatgpt.com'},getComputedStyle:()=>({visibility:'visible'}),
    chrome:{runtime:{id:'test',onMessage:{addListener(fn){handler=fn;}},async sendMessage(){nativeSends++;if(options.failedNative)return {error:'Foreground is not Edge'};deliver();return {ok:true};}}},
    Event:class{},InputEvent:class{},getSelection:()=>({removeAllRanges(){},addRange(){}}),
    Date:class extends Date{static now(){return now;}},
    setTimeout(fn,ms){now+=ms;if(options.cancel&&sent)handler({type:'cancel',id:'job-1'},{id:'test'},()=>{});queueMicrotask(fn);},
    console,Uint8Array,atob
  };
  vm.runInNewContext(script,context);
  return {request(message){return new Promise(resolve=>handler(message,{id:'test'},resolve));},counts:()=>({sent,stopped,inserted,nativeSends})};
}
const job={id:'job-1',provider:'chatgpt',prompt:'Schema: {"runId":"turn-1"}'};
test('ready status requires an empty composer',async()=>{const f=fixture();const s=await f.request({type:'status',provider:'chatgpt'});assert.equal(s.ready,true);assert.equal(s.canImage,false);});
test('quota alert disables provider',async()=>{const f=fixture({quota:true});assert.equal((await f.request({type:'status',provider:'chatgpt'})).ready,false);});
test('wrong selected tab is rejected',async()=>{const f=fixture({host:'example.com'});const r=await f.request({type:'execute',job});assert.match(r.error,/do not match/);assert.equal(f.counts().sent,0);});
test('existing draft is preserved',async()=>{const f=fixture({draft:'private unsent draft'});const r=await f.request({type:'execute',job});assert.match(r.error,/Unsent text/);assert.equal(f.counts().inserted,0);});
test('sends once and reads a fresh complete JSON response',async()=>{const f=fixture();const r=await f.request({type:'execute',job});assert.equal(JSON.parse(r.text).runId,'turn-1');assert.equal(f.counts().sent,1);});
test('original accessibility response preserves valid JSON despite smart quotes',async()=>{const f=fixture({typography:true});const r=await f.request({type:'execute',job});assert.equal(JSON.parse(r.text).runId,'turn-1');});
test('stale turn cannot be accepted',async()=>{const f=fixture({stale:true});const r=await f.request({type:'execute',job});assert.match(r.error,/timeout/);assert.equal(f.counts().sent,1);});
test('cancel stops page generation',async()=>{const f=fixture({streaming:true,cancel:true});const r=await f.request({type:'execute',job});assert.equal(r.error,'Canceled');assert.ok(f.counts().stopped>=1);});
test('disabled image upload does not send',async()=>{const f=fixture();const r=await f.request({type:'execute',job:{...job,image:'base64'},images:false});assert.match(r.error,/not enabled/);assert.equal(f.counts().sent,0);});
test('missing send button fails without submission',async()=>{const f=fixture({noSend:true});const r=await f.request({type:'execute',job});assert.match(r.error,/Send button unavailable/);assert.equal(f.counts().sent,0);});
test('disabled first send candidate does not hide an enabled button',async()=>{const f=fixture({disabledFirst:true});const r=await f.request({type:'execute',job});assert.equal(JSON.parse(r.text).runId,'turn-1');assert.equal(f.counts().sent,1);});
test('ignored DOM click uses exactly one native Enter fallback',async()=>{const f=fixture({ignoredClick:true});const r=await f.request({type:'execute',job});assert.equal(JSON.parse(r.text).runId,'turn-1');assert.equal(f.counts().nativeSends,1);assert.equal(f.counts().sent,1);});
test('failed native send does not repeatedly click or submit',async()=>{const f=fixture({ignoredClick:true,failedNative:true});const r=await f.request({type:'execute',job});assert.match(r.error,/Foreground/);assert.equal(f.counts().nativeSends,1);assert.equal(f.counts().sent,1);});
test('malformed completed answer returns promptly for validation instead of a long timeout',async()=>{const f=fixture({invalid:true});const r=await f.request({type:'execute',job});assert.equal(r.text,'malformed answer for turn-1');});
