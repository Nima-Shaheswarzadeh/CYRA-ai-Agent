var Nl=Object.create;var dn=Object.defineProperty;var wl=Object.getOwnPropertyDescriptor;var Fl=Object.getOwnPropertyNames;var $l=Object.getPrototypeOf,Tl=Object.prototype.hasOwnProperty;var Al=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(o){throw e=0,o}};var Cl=(t,e,o,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Fl(e))!Tl.call(t,n)&&n!==o&&dn(t,n,{get:()=>e[n],enumerable:!(r=wl(e,n))||r.enumerable});return t};var Il=(t,e,o)=>(o=t!=null?Nl($l(t)):{},Cl(e||!t||!t.__esModule?dn(o,"default",{value:t,enumerable:!0}):o,t));var Pl=Al(()=>{var H=t=>document.getElementById(t),sn={chatgpt:"chatgpt.com",gemini:"gemini.google.com",claude:"claude.ai"},at="fa",cc={fa:{subtitle:"\u0633\u0627\u06CC\u0631\u0627 \xB7 \u0647\u0645\u0631\u0627\u0647 \u062F\u0633\u06A9\u062A\u0627\u067E",intro:"\u06CC\u06A9 \u062A\u0628 \u0645\u062E\u0635\u0648\u0635 \u0647\u0631 \u0645\u062F\u0644 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646\u061B \u067E\u06CC\u0627\u0645\u200C\u0647\u0627 \u0641\u0642\u0637 \u062F\u0631 \u0647\u0645\u0627\u0646 \u062A\u0628 \u0641\u0631\u0633\u062A\u0627\u062F\u0647 \u0645\u06CC\u200C\u0634\u0648\u0646\u062F.",pairing:"\u06A9\u062F \u0627\u062A\u0635\u0627\u0644 \u0628\u0631\u0646\u0627\u0645\u0647",save:"\u0630\u062E\u06CC\u0631\u0647\u0654 \u0627\u062A\u0635\u0627\u0644",provider:"\u0645\u062F\u0644 \u0627\u06CC\u0646 \u062A\u0628",images:"\u0627\u062C\u0627\u0632\u0647\u0654 \u062A\u0635\u0648\u06CC\u0631 \u0647\u0646\u06AF\u0627\u0645 \u0646\u06CC\u0627\u0632 \u0645\u062F\u0644",budget:"\u062A\u0639\u062F\u0627\u062F \u0648 \u0641\u0627\u0635\u0644\u0647\u0654 \u062A\u0635\u0648\u06CC\u0631\u0647\u0627 \u0627\u0632 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0628\u0631\u0646\u0627\u0645\u0647 \u06A9\u0646\u062A\u0631\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F.",advanced:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u06CC\u0634\u0631\u0641\u062A\u0647\u0654 \u0627\u062A\u0635\u0627\u0644",selectors:"\u0641\u0642\u0637 \u0627\u06AF\u0631 \u0633\u0627\u062E\u062A\u0627\u0631 \u0633\u0627\u06CC\u062A \u062A\u063A\u06CC\u06CC\u0631 \u06A9\u0631\u062F\u0647 \u0627\u0633\u062A. \u062E\u0627\u0644\u06CC \u06CC\u0639\u0646\u06CC \u067E\u06CC\u0634\u200C\u0641\u0631\u0636.",connect:"\u0627\u062A\u0635\u0627\u0644 \u062A\u0628 \u0641\u0639\u0644\u06CC",disconnect:"\u0642\u0637\u0639 \u0627\u062A\u0635\u0627\u0644 \u0627\u06CC\u0646 \u0645\u062F\u0644",app:"\u0628\u0631\u0646\u0627\u0645\u0647",notConnected:"\u0647\u0646\u0648\u0632 \u0645\u062A\u0635\u0644 \u0646\u0634\u062F\u0647",invalidCode:"\u06A9\u062F \u0627\u062A\u0635\u0627\u0644 \u0645\u0639\u062A\u0628\u0631 \u0646\u06CC\u0633\u062A.",wrongTab:"\u0627\u0628\u062A\u062F\u0627 \u0633\u0627\u06CC\u062A \u0645\u062F\u0644 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC \u0631\u0627 \u062F\u0631 \u062A\u0628 \u0641\u0639\u0644\u06CC \u0628\u0627\u0632 \u06A9\u0646.",invalidSelectors:"\u0633\u0627\u062E\u062A\u0627\u0631 \u0627\u0646\u062A\u062E\u0627\u0628\u06AF\u0631\u0647\u0627 \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u0627\u0633\u062A."},en:{subtitle:"Your desktop companion",intro:"Select a dedicated tab for each model. CYRA sends messages only in that tab.",pairing:"App pairing code",save:"Save pairing",provider:"Model for this tab",images:"Allow images when the model needs them",budget:"Image limits and pacing are controlled in the desktop app.",advanced:"Advanced connection settings",selectors:"Only needed when the website changes. Leave blank for defaults.",connect:"Connect current tab",disconnect:"Disconnect this model",app:"Desktop app",notConnected:"Not connected yet",invalidCode:"Invalid pairing code.",wrongTab:"Open the selected model website in the current tab first.",invalidSelectors:"Invalid selector settings."}},Ht=t=>cc[at][t];function Bl(){document.documentElement.lang=at,document.documentElement.dir=at==="fa"?"rtl":"ltr",H("language").value=at;for(let t of document.querySelectorAll("[data-i]"))t.textContent=Ht(t.dataset.i)}async function vo(){let t=await chrome.storage.local.get(["token","connections","bridgeStatus","appLanguage","languageOverride"]);at=(t.languageOverride||t.appLanguage)==="en"?"en":"fa",Bl(),H("token").value||(H("token").value=t.token||"");let e=t.connections?.[H("provider").value];H("images").checked=!!e?.images,H("selectors").value=e?.selectors?JSON.stringify(e.selectors,null,2):"",H("status").textContent=Ht("app")+": "+(t.bridgeStatus==="\u0645\u062A\u0635\u0644"?at==="en"?"Connected":"\u0645\u062A\u0635\u0644":t.bridgeStatus||Ht("notConnected"))+`
`+Object.keys(t.connections||{}).join(" \xB7 ")}H("language").onchange=async()=>{at=H("language").value,await chrome.storage.local.set({languageOverride:at}),Bl()};H("appearance").onclick=async()=>{let t=document.documentElement.dataset.theme==="dark"?"light":"dark";await chrome.storage.local.set({popupTheme:t}),window.cyraSetTheme(t)};H("pair").onclick=async()=>{let t=H("token").value.trim();if(!/^[a-f0-9]{64}$/i.test(t)){H("status").textContent=Ht("invalidCode");return}await chrome.storage.local.set({token:t}),await chrome.runtime.sendMessage({type:"refresh"}),await vo()};H("connect").onclick=async()=>{try{let[t]=await chrome.tabs.query({active:!0,currentWindow:!0}),e=H("provider").value;if(!t?.url||new URL(t.url).hostname!==sn[e])throw new Error(Ht("wrongTab"));let o=H("selectors").value.trim()?JSON.parse(H("selectors").value):{};for(let n of Object.keys(o)){if(!["composer","send","response","stop","image"].includes(n)||typeof o[n]!="string")throw new Error(Ht("invalidSelectors"));document.querySelector(o[n])}let{connections:r={}}=await chrome.storage.local.get("connections");r[e]={tabId:t.id,images:H("images").checked,selectors:o},await chrome.storage.local.set({connections:r}),await chrome.runtime.sendMessage({type:"refresh"}),await vo()}catch(t){H("status").textContent=t.message}};H("disconnect").onclick=async()=>{let{connections:t={}}=await chrome.storage.local.get("connections");delete t[H("provider").value],await chrome.storage.local.set({connections:t}),await chrome.runtime.sendMessage({type:"refresh"}),await vo()};H("provider").onchange=vo;(async()=>{let{popupTheme:t="system"}=await chrome.storage.local.get("popupTheme");window.cyraSetTheme(t);let[e]=await chrome.tabs.query({active:!0,currentWindow:!0});if(e?.url){let o=Object.keys(sn).find(r=>sn[r]===new URL(e.url).hostname);o&&(H("provider").value=o)}await vo()})()});var w=Object.freeze({prefix:"fluent",shadowRootMode:"open",registry:globalThis.customElements});var Lt={submit:"submit",reset:"reset",button:"button"};var un=`${w.prefix}-button`;var qe=class{constructor(e,o,r=!1){this.evaluate=e,this.policy=o,this.isVolatile=r}};var O;(function(t){t[t.needsArrayObservation=1101]="needsArrayObservation",t[t.onlySetDOMPolicyOnce=1201]="onlySetDOMPolicyOnce",t[t.bindingInnerHTMLRequiresTrustedTypes=1202]="bindingInnerHTMLRequiresTrustedTypes",t[t.twoWayBindingRequiresObservables=1203]="twoWayBindingRequiresObservables",t[t.hostBindingWithoutHost=1204]="hostBindingWithoutHost",t[t.unsupportedBindingBehavior=1205]="unsupportedBindingBehavior",t[t.directCallToHTMLTagNotAllowed=1206]="directCallToHTMLTagNotAllowed",t[t.onlySetTemplatePolicyOnce=1207]="onlySetTemplatePolicyOnce",t[t.cannotSetTemplatePolicyAfterCompilation=1208]="cannotSetTemplatePolicyAfterCompilation",t[t.blockedByDOMPolicy=1209]="blockedByDOMPolicy",t[t.invalidHydrationAttributeMarker=1210]="invalidHydrationAttributeMarker",t[t.duplicateRenderInstruction=1211]="duplicateRenderInstruction",t[t.missingElementDefinition=1401]="missingElementDefinition",t[t.noRegistrationForContext=1501]="noRegistrationForContext",t[t.noFactoryForResolver=1502]="noFactoryForResolver",t[t.invalidResolverStrategy=1503]="invalidResolverStrategy",t[t.cannotAutoregisterDependency=1504]="cannotAutoregisterDependency",t[t.cannotResolveKey=1505]="cannotResolveKey",t[t.cannotConstructNativeFunction=1506]="cannotConstructNativeFunction",t[t.cannotJITRegisterNonConstructor=1507]="cannotJITRegisterNonConstructor",t[t.cannotJITRegisterIntrinsic=1508]="cannotJITRegisterIntrinsic",t[t.cannotJITRegisterInterface=1509]="cannotJITRegisterInterface",t[t.invalidResolver=1510]="invalidResolver",t[t.invalidKey=1511]="invalidKey",t[t.noDefaultResolver=1512]="noDefaultResolver",t[t.cyclicDependency=1513]="cyclicDependency",t[t.connectUpdateRequiresController=1514]="connectUpdateRequiresController"})(O||(O={}));var Pe=t=>typeof t=="function",K=t=>typeof t=="string",pn=()=>{};var Hl=Object.create(null),R={warn(t,e){},error(t,e){return new Error(`Error ${t}`)},addMessages(t){Object.assign(Hl,t)}};var hn=Object.freeze([]);function ht(){let t=new Map;return Object.freeze({register(e){return t.has(e.type)?!1:(t.set(e.type,e),!0)},getByType(e){return t.get(e)},getForInstance(e){if(e!=null)return t.get(e.constructor)}})}function yo(){let t=new WeakMap;return function(e){let o=t.get(e);if(o===void 0){let r=Reflect.getPrototypeOf(e);for(;o===void 0&&r!==null;)o=t.get(r),r=Reflect.getPrototypeOf(r);o=o===void 0?[]:o.slice(0),t.set(e,o)}return o}}function ee(t){t.prototype.toJSON=pn}var So=class extends qe{createObserver(){return this}bind(e){return this.evaluate(e.source,e.context)}};ee(So);function xo(t,e){return new So(t,e)}var gt=class{constructor(e,o){this.sub1=void 0,this.sub2=void 0,this.spillover=void 0,this.subject=e,this.sub1=o}has(e){return this.spillover===void 0?this.sub1===e||this.sub2===e:this.spillover.indexOf(e)!==-1}subscribe(e){let o=this.spillover;if(o===void 0){if(this.has(e))return;if(this.sub1===void 0){this.sub1=e;return}if(this.sub2===void 0){this.sub2=e;return}this.spillover=[this.sub1,this.sub2,e],this.sub1=void 0,this.sub2=void 0}else o.indexOf(e)===-1&&o.push(e)}unsubscribe(e){let o=this.spillover;if(o===void 0)this.sub1===e?this.sub1=void 0:this.sub2===e&&(this.sub2=void 0);else{let r=o.indexOf(e);r!==-1&&o.splice(r,1)}}notify(e){let o=this.spillover,r=this.subject;if(o===void 0){let n=this.sub1,a=this.sub2;n!==void 0&&n.handleChange(r,e),a!==void 0&&a.handleChange(r,e)}else for(let n=0,a=o.length;n<a;++n)o[n].handleChange(r,e)}},ft=class{constructor(e){this.subscribers={},this.subjectSubscribers=null,this.subject=e}notify(e){var o,r;(o=this.subscribers[e])===null||o===void 0||o.notify(e),(r=this.subjectSubscribers)===null||r===void 0||r.notify(e)}subscribe(e,o){var r,n;let a;o?a=(r=this.subscribers[o])!==null&&r!==void 0?r:this.subscribers[o]=new gt(this.subject):a=(n=this.subjectSubscribers)!==null&&n!==void 0?n:this.subjectSubscribers=new gt(this.subject),a.subscribe(e)}unsubscribe(e,o){var r,n;o?(r=this.subscribers[o])===null||r===void 0||r.unsubscribe(e):(n=this.subjectSubscribers)===null||n===void 0||n.unsubscribe(e)}};var Ne=[],mr=[],Dl=globalThis.requestAnimationFrame,vr=!0;function Ol(){if(mr.length)throw mr.shift()}function Ll(t){try{t.call()}catch(e){if(vr)mr.push(e),setTimeout(Ol,0);else throw Ne.length=0,e}}function br(){let e=0;for(;e<Ne.length;)if(Ll(Ne[e]),e++,e>1024){for(let o=0,r=Ne.length-e;o<r;o++)Ne[o]=Ne[o+e];Ne.length-=e,e=0}Ne.length=0}function gn(t){Ne.push(t),Ne.length<2&&(vr?Dl(br):br())}var C=Object.freeze({enqueue:gn,next:()=>new Promise(gn),process:br,setMode:t=>vr=t});var Ue=Object.freeze({unknown:void 0,coupled:1}),b=(()=>{let t=C.enqueue,e=/(:|&&|\|\||if|\?\.)/,o=new WeakMap,r,n=p=>{throw R.error(O.needsArrayObservation)};function a(p){var c;let m=(c=p.$fastController)!==null&&c!==void 0?c:o.get(p);return m===void 0&&(Array.isArray(p)?m=n(p):o.set(p,m=new ft(p))),m}let l=yo();class s{constructor(c){this.name=c,this.field=`_${c}`,this.callback=`${c}Changed`}getValue(c){return r!==void 0&&r.watch(c,this.name),c[this.field]}setValue(c,m){let S=this.field,P=c[S];if(P!==m){c[S]=m;let A=c[this.callback];Pe(A)&&A.call(c,P,m),a(c).notify(this.name)}}}class u extends gt{constructor(c,m,S=!1){super(c,m),this.expression=c,this.isVolatileBinding=S,this.needsRefresh=!0,this.needsQueue=!0,this.isAsync=!0,this.first=this,this.last=null,this.propertySource=void 0,this.propertyName=void 0,this.notifier=void 0,this.next=void 0}setMode(c){this.isAsync=this.needsQueue=c}bind(c){let m=this.observe(c.source,c.context);return!c.isBound&&this.requiresUnbind(c)&&c.onUnbind(this),m}requiresUnbind(c){return c.sourceLifetime!==Ue.coupled||this.first!==this.last||this.first.propertySource!==c.source}unbind(c){this.dispose()}observe(c,m){this.needsRefresh&&this.last!==null&&this.dispose();let S=r;r=this.needsRefresh?this:void 0,this.needsRefresh=this.isVolatileBinding;let P;try{P=this.expression(c,m)}finally{r=S}return P}disconnect(){this.dispose()}dispose(){if(this.last!==null){let c=this.first;for(;c!==void 0;)c.notifier.unsubscribe(this,c.propertyName),c=c.next;this.last=null,this.needsRefresh=this.needsQueue=this.isAsync}}watch(c,m){let S=this.last,P=a(c),A=S===null?this.first:{};if(A.propertySource=c,A.propertyName=m,A.notifier=P,P.subscribe(this,m),S!==null){if(!this.needsRefresh){let He;r=void 0,He=S.propertySource[S.propertyName],r=this,c===He&&(this.needsRefresh=!0)}S.next=A}this.last=A}handleChange(){this.needsQueue?(this.needsQueue=!1,t(this)):this.isAsync||this.call()}call(){this.last!==null&&(this.needsQueue=this.isAsync,this.notify(this))}*records(){let c=this.first;for(;c!==void 0;)yield c,c=c.next}}return ee(u),Object.freeze({setArrayObserverFactory(p){n=p},getNotifier:a,track(p,c){r&&r.watch(p,c)},trackVolatile(){r&&(r.needsRefresh=!0)},notify(p,c){a(p).notify(c)},defineProperty(p,c){K(c)&&(c=new s(c)),l(p).push(c),Reflect.defineProperty(p,c.name,{enumerable:!0,get(){return c.getValue(this)},set(m){c.setValue(this,m)}})},getAccessors:l,binding(p,c,m=this.isVolatileBinding(p)){return new u(p,c,m)},isVolatileBinding(p){return e.test(p.toString())}})})();function B(t,e){b.defineProperty(t,e)}var fn=(()=>{let t=null;return{get(){return t},set(e){t=e}}})(),Oe=Object.freeze({default:{index:0,length:0,get event(){return Oe.getEvent()},eventDetail(){return this.event.detail},eventTarget(){return this.event.target}},getEvent(){return fn.get()},setEvent(t){fn.set(t)}});var kr=class extends qe{createObserver(e){return b.binding(this.evaluate,e,this.isVolatile)}};function Bo(t,e,o=b.isVolatileBinding(t)){return new kr(t,e,o)}var F=Object.freeze({none:0,attribute:1,booleanAttribute:2,property:3,content:4,tokenList:5,event:6});var zl=/^[\u0000-\u0020\u007F]+|[\u0000-\u0020\u007F]+$/g,El=/[\u0000-\u0020\u007F]+/g,Ml=/^(?:javascript|vbscript|data):/;function yr(t){return t.replace(zl,"")}function Rl(t){try{return decodeURIComponent(t)}catch{return t}}function Vl(t){let e=yr(t);for(let o=0;o<3;++o){let r=Rl(e);if(r===e)break;e=yr(r)}return e=e.replace(El,"").toLowerCase(),Ml.test(e)}function _l(t){let e=yr(t);return Vl(e)?"":e}function Le(t,e,o,r){return(n,a,l,...s)=>{l!=null&&(l=_l(`${l}`)),r(n,a,l,...s)}}function h(t,e,o,r){throw R.error(O.blockedByDOMPolicy,{aspectName:o,tagName:t??"text"})}var jl={"a.href":Le,"area.href":Le,"embed.src":h,"form.action":Le,"frame.src":Le,"iframe.src":Le,"iframe.srcdoc":h,"link.href":h,"object.data":h,"script.src":h,"script.text":h},Wl={"button.formaction":Le,"input.formaction":Le,"object.codebase":h},Gl={"button.formAction":Le,"input.formAction":Le,"object.codeBase":h,"script.innerText":h,"script.textContent":h,"style.innerText":h,"style.textContent":h};function Xl(t,e,o){var r;let n=e===F.attribute?Wl:e===F.property?Gl:void 0;if(n){let a=`${t}.${o}`;return(r=n[a])!==null&&r!==void 0?r:jl[a]}}var ql={onabort:h,onauxclick:h,onbeforeinput:h,onbeforematch:h,onblur:h,oncancel:h,oncanplay:h,oncanplaythrough:h,onchange:h,onclick:h,onclose:h,oncontextlost:h,oncontextmenu:h,oncontextrestored:h,oncopy:h,oncuechange:h,oncut:h,ondblclick:h,ondrag:h,ondragend:h,ondragenter:h,ondragleave:h,ondragover:h,ondragstart:h,ondrop:h,ondurationchange:h,onemptied:h,onended:h,onerror:h,onfocus:h,onformdata:h,oninput:h,oninvalid:h,onkeydown:h,onkeypress:h,onkeyup:h,onload:h,onloadeddata:h,onloadedmetadata:h,onloadstart:h,onmousedown:h,onmouseenter:h,onmouseleave:h,onmousemove:h,onmouseout:h,onmouseover:h,onmouseup:h,onpaste:h,onpause:h,onplay:h,onplaying:h,onprogress:h,onratechange:h,onreset:h,onresize:h,onscroll:h,onsecuritypolicyviolation:h,onseeked:h,onseeking:h,onselect:h,onslotchange:h,onstalled:h,onsubmit:h,onsuspend:h,ontimeupdate:h,ontoggle:h,onvolumechange:h,onwaiting:h,onwebkitanimationend:h,onwebkitanimationiteration:h,onwebkitanimationstart:h,onwebkittransitionend:h,onwheel:h};function Ul(t,e){if(t===F.property&&e==="innerHTML")return h;if(t===F.attribute||t===F.property||t===F.event)return ql[e]}function mn(t,e,o,r){var n;let a=(n=Xl((t??"").toLowerCase(),e,o))!==null&&n!==void 0?n:Ul(e,o);return a?a(t,e,o,r):r}var bn=t=>t,Kl=globalThis.trustedTypes?globalThis.trustedTypes.createPolicy("fast-html",{createHTML:bn}):{createHTML:bn},vn=Object.freeze({createHTML(t){return Kl.createHTML(t)},protect:mn}),Sr=vn,ze=Object.freeze({get policy(){return Sr},setPolicy(t){if(Sr!==vn)throw R.error(O.onlySetDOMPolicyOnce);Sr=t},setAttribute(t,e,o){o==null?t.removeAttribute(e):t.setAttribute(e,o)},setBooleanAttribute(t,e,o){o?t.setAttribute(e,""):t.removeAttribute(e)}});var xr="boolean",kn="reflect",mt=Object.freeze({locate:yo()}),Sn={toView(t){return t?"":null},fromView(t){return!!t}};function yn(t){if(t==null)return null;let e=t*1;return isNaN(e)?null:e}var Ke={toView(t){let e=yn(t);return e&&e.toString()},fromView:yn},zt=class t{constructor(e,o,r=o.toLowerCase(),n=kn,a){this.guards=new Set,this.Owner=e,this.name=o,this.attribute=r,this.mode=n,this.converter=a,this.fieldName=`_${o}`,this.callbackName=`${o}Changed`,this.hasCallback=this.callbackName in e.prototype,n===xr&&a===void 0&&(this.converter=Sn)}setValue(e,o){let r=e[this.fieldName],n=this.converter;n!==void 0&&(o=n.fromView(o)),r!==o&&(e[this.fieldName]=o,this.tryReflectToAttribute(e),this.hasCallback&&e[this.callbackName](r,o),e.$fastController.notify(this.name))}getValue(e){return b.track(e,this.name),e[this.fieldName]}onAttributeChangedCallback(e,o){this.guards.has(e)||(this.guards.add(e),this.mode===xr?this.setValue(e,o!==null):this.setValue(e,o),this.guards.delete(e))}tryReflectToAttribute(e){let o=this.mode,r=this.guards;r.has(e)||o==="fromView"||C.enqueue(()=>{r.add(e);let n=e[this.fieldName];switch(o){case kn:{let a=this.converter;ze.setAttribute(e,this.attribute,a!==void 0?a.toView(n):n);break}case xr:ze.setBooleanAttribute(e,this.attribute,n);break}r.delete(e)})}static collect(e,...o){let r=[];o.push(mt.locate(e));for(let n=0,a=o.length;n<a;++n){let l=o[n];if(l!==void 0)for(let s=0,u=l.length;s<u;++s){let p=l[s];K(p)?r.push(new t(e,p)):r.push(new t(e,p.property,p.attribute,p.mode,p.converter))}}return r}};function g(t,e){let o;function r(n,a){arguments.length>1&&(o.property=a),mt.locate(n.constructor).push(o)}if(arguments.length>1){o={},r(t,e);return}return o=t===void 0?{}:t,r}var Br;function xn(t){return t.reduce((e,o)=>(o instanceof te?e.push(...xn(o.styles)):e.push(o),e),[])}var te=class t{get strategy(){return this._strategy===null&&(Br||t.setDefaultStrategy(t.supportsAdoptedStyleSheets?Yl():Ql()),this.withStrategy(Br)),this._strategy}constructor(e){this.styles=e,this.targets=new WeakSet,this._strategy=null}addStylesTo(e){this.strategy.addStylesTo(e),this.targets.add(e)}removeStylesFrom(e){this.strategy.removeStylesFrom(e),this.targets.delete(e)}isAttachedTo(e){return this.targets.has(e)}withStrategy(e){return this._strategy=new e(xn(this.styles)),this}static setDefaultStrategy(e){Br=e}static normalize(e){return e===void 0?void 0:Array.isArray(e)?new t(e):e instanceof t?e:new t([e])}};te.supportsAdoptedStyleSheets=Array.isArray(document.adoptedStyleSheets)&&"replace"in CSSStyleSheet.prototype;function Yl(){let t=new Map;return class{constructor(o){this.sheets=o.map(r=>{if(r instanceof CSSStyleSheet)return r;let n=t.get(r);return n===void 0&&(n=new CSSStyleSheet,n.replaceSync(r),t.set(r,n)),n})}addStylesTo(o){let r=o;r.adoptedStyleSheets=[...r.adoptedStyleSheets,...this.sheets]}removeStylesFrom(o){let r=o;r.adoptedStyleSheets=r.adoptedStyleSheets.filter(n=>this.sheets.indexOf(n)===-1)}}}var Jl=0;function Ql(){return class{constructor(e){this.styles=e,this.styleClass=`fast-${++Jl}`}addStylesTo(e){let o=e===document?document.body:e;for(let r=0;r<this.styles.length;r++){let n=document.createElement("style");n.innerHTML=this.styles[r],n.className=this.styleClass,o.append(n)}}removeStylesFrom(e){let o=e===document?document.body:e,r=o.querySelectorAll(`.${this.styleClass}`);for(let n=0,a=r.length;n<a;++n)o.removeChild(r[n])}}}var Pr={define(t,e,o,r,n){r.define(t,e,o)}};var Zl={},Bn=new WeakMap,Nr=ht(),Po=new WeakMap,Pn=new WeakMap,bt=Object.freeze({register(t){if(!Nr.register(t))return!1;let e=wn(t.registry);return Object.prototype.hasOwnProperty.call(e,t.name)||b.defineProperty(e,t.name),e[t.name]=t.type,!0},getByType:Nr.getByType,getForInstance:Nr.getForInstance,whenRegistered:es});function wn(t=customElements){if(t===customElements)return Zl;let e=Bn.get(t);return e||(e={},Bn.set(t,e)),e}function Nn(t){return t===void 0?void 0:bt.getByType(t)}function es(t,e=customElements){let o=wn(e);Object.prototype.hasOwnProperty.call(o,t)||b.defineProperty(o,t);let r=Nn(o[t]);return r!==void 0?Promise.resolve(r):new Promise(n=>{let a=b.getNotifier(o),l={handleChange:()=>{let s=Nn(o[t]);s!==void 0&&(a.unsubscribe(l,t),n(s))}};a.subscribe(l,t)})}function Fn(t,e){if(Pn.has(e))return!1;let o=Po.get(t),r=o===void 0;o===void 0&&(o=new Set,Po.set(t,o));let n=new WeakRef(e);return o.add(n),Pn.set(e,n),r}function $n(t,e){let o=Po.get(t);if(o!==void 0){Po.delete(t);for(let r of o){let n=r.deref();n!==void 0&&e(n)}}}var Tn={mode:"open"},An={},Cn=new Set,wo=new WeakMap,No=new WeakMap,it=new WeakMap,In=new WeakMap,ts=new WeakMap;function os(t){return Pe(t)}function rs(t){return typeof t?.then=="function"}function Hn(t,e){if(No.delete(t),t.template===void 0&&e!==void 0&&(t.template=e),t.template!==void 0)return it.delete(t),wo.delete(t),t.template}function wr(t,e=t.registry,o){if(!o?.length)return;let r=t,n=In.get(r);if(!n?.has(e)){n===void 0&&(n=new WeakSet,In.set(r,n)),n.add(e);for(let a of o)a(t)}}function Fo(t){var e;return(e=ts.get(t))!==null&&e!==void 0?e:null}function Fr(t){if(t.template!==void 0)return it.delete(t),t.template;let e=No.get(t);if(e)return e;let o=wo.get(t);if(!o)return;it.delete(t);let r;try{r=o(t)}catch(n){throw it.set(t,n),n}if(rs(r)){let n=Promise.resolve(r).then(a=>Hn(t,a)).catch(a=>{throw No.delete(t),it.set(t,a),a});return No.set(t,n),n}return Hn(t,r)}function ns(t,e){let o=t;if(e===void 0){it.delete(o);return}it.set(o,e)}var ge=class t{get isDefined(){return this.platformDefined}constructor(e,o=e.definition){var r;this.platformDefined=!1,K(o)&&(o={name:o}),this.type=e,this.name=o.name,this.registry=(r=o.registry)!==null&&r!==void 0?r:customElements,os(o.template)?wo.set(this,o.template):this.template=o.template;let n=e.prototype,a=zt.collect(e,o.attributes),l=new Array(a.length),s={},u={};for(let p=0,c=a.length;p<c;++p){let m=a[p];l[p]=m.attribute,s[m.name]=m,u[m.attribute]=m,b.defineProperty(n,m)}Reflect.defineProperty(e,"observedAttributes",{value:l,enumerable:!0}),this.attributes=a,this.propertyLookup=s,this.attributeLookup=u,this.shadowOptions=o.shadowOptions===void 0?Tn:o.shadowOptions===null?void 0:Object.assign(Object.assign({},Tn),o.shadowOptions),this.elementOptions=o.elementOptions===void 0?An:Object.assign(Object.assign({},An),o.elementOptions),this.styles=te.normalize(o.styles),this.schema=o.schema,bt.register(this)}define(e=this.registry,o){let r=this.type;if(!e.get(this.name)){if(wr(this,e,o),this.template===void 0&&wo.has(this))return Promise.resolve().then(()=>Fr(this)).then(a=>{if(a!==void 0&&!e.get(this.name)){let l=this.platformDefined;this.platformDefined=!0,Pr.define(this.name,r,this.elementOptions,e,l)}}).catch(a=>{ns(this,a),b.notify(this,"template")}),this;let n=this.platformDefined;this.platformDefined=!0,Pr.define(this.name,r,this.elementOptions,e,n)}return this}static compose(e,o){let r=Cn.has(e)||bt.getByType(e)?new t(class extends e{},o):new t(e,o);return Promise.resolve(r)}static registerBaseType(e){Cn.add(e)}};ge.getByType=bt.getByType;ge.getForInstance=bt.getForInstance;b.defineProperty(ge.prototype,"template");var as={bubbles:!0,composed:!0,cancelable:!0},$r="isConnected",Ln=new WeakMap,Tr=Symbol("fast-late-attribute-observer");function $o(t){var e,o;return(o=(e=t.shadowRoot)!==null&&e!==void 0?e:Ln.get(t))!==null&&o!==void 0?o:null}var Dn,oe;(function(t){t[t.connecting=0]="connecting",t[t.connected=1]="connected",t[t.disconnecting=2]="disconnecting",t[t.disconnected=3]="disconnected"})(oe||(oe={}));var Ye=class t{get isConnected(){return b.track(this,$r),this.stage===oe.connected}get context(){var e,o;return(o=(e=this.view)===null||e===void 0?void 0:e.context)!==null&&o!==void 0?o:Oe.default}get isBound(){var e,o;return(o=(e=this.view)===null||e===void 0?void 0:e.isBound)!==null&&o!==void 0?o:!1}get sourceLifetime(){var e;return(e=this.view)===null||e===void 0?void 0:e.sourceLifetime}get template(){var e;if(this._template===null){let o=this.definition;this.source.resolveTemplate?this._template=this.source.resolveTemplate():o.template&&(this._template=(e=o.template)!==null&&e!==void 0?e:null)}return this._template}set template(e){this._template!==e&&(this._template=e,this.needsInitialization||this.renderTemplate(e))}get shadowOptions(){return this._shadowRootOptions}set shadowOptions(e){if(this._shadowRootOptions===void 0&&e!==void 0){this._shadowRootOptions=e;let o=this.source.shadowRoot;o?this.hasExistingShadowRoot=!0:(o=this.source.attachShadow(e),e.mode==="closed"&&Ln.set(this.source,o))}}get mainStyles(){var e;if(this._mainStyles===null){let o=this.definition;this.source.resolveStyles?this._mainStyles=this.source.resolveStyles():o.styles&&(this._mainStyles=(e=o.styles)!==null&&e!==void 0?e:null)}return this._mainStyles}set mainStyles(e){this._mainStyles!==e&&(this._mainStyles!==null&&this.removeStyles(this._mainStyles),this._mainStyles=e,this.needsInitialization||this.addStyles(e))}constructor(e,o){this.boundObservables=null,this.needsInitialization=!0,this.hasExistingShadowRoot=!1,this.isPrerendered=new Promise(a=>{this._resolvePrerendered=a}),this.isHydrated=new Promise(a=>{this._resolveHydrated=a}),this._template=null,this.stage=oe.disconnected,this.guardBehaviorConnection=!1,this.behaviors=null,this.behaviorsConnected=!1,this._mainStyles=null,this.$fastController=this,this.view=null,this._notifier=new ft(e),this.source=e,this.definition=o,this.shadowOptions=o.shadowOptions;let r=Reflect.getPrototypeOf(e),n=r===null?[]:b.getAccessors(r);if(n.length>0){let a=this.boundObservables=Object.create(null);for(let l=0,s=n.length;l<s;++l){let u=n[l].name,p=e[u];p!==void 0&&(delete e[u],a[u]=p)}Object.keys(a).length===0&&(this.boundObservables=null)}this.captureBoundObservables()}get subject(){return this._notifier.subject}notify(e){this._notifier.notify(e)}subscribe(e,o){this._notifier.subscribe(e,o)}unsubscribe(e,o){this._notifier.unsubscribe(e,o)}onUnbind(e){var o;(o=this.view)===null||o===void 0||o.onUnbind(e)}addBehavior(e){var o,r;let n=(o=this.behaviors)!==null&&o!==void 0?o:this.behaviors=new Map,a=(r=n.get(e))!==null&&r!==void 0?r:0;a===0?(n.set(e,1),e.addedCallback&&e.addedCallback(this),e.connectedCallback&&!this.guardBehaviorConnection&&(this.stage===oe.connected||this.stage===oe.connecting)&&e.connectedCallback(this)):n.set(e,a+1)}removeBehavior(e,o=!1){let r=this.behaviors;if(r===null)return;let n=r.get(e);n!==void 0&&(n===1||o?(r.delete(e),e.disconnectedCallback&&this.stage!==oe.disconnected&&e.disconnectedCallback(this),e.removedCallback&&e.removedCallback(this)):r.set(e,n-1))}addStyles(e){var o;if(!e)return;let r=this.source;e instanceof HTMLElement?((o=$o(r))!==null&&o!==void 0?o:this.source).append(e):e.isAttachedTo(r)||e.addStylesTo(r)}removeStyles(e){var o;if(!e)return;let r=this.source;e instanceof HTMLElement?((o=$o(r))!==null&&o!==void 0?o:r).removeChild(e):e.isAttachedTo(r)&&e.removeStylesFrom(r)}connect(){this.stage===oe.disconnected&&(this.stage=oe.connecting,this.captureBoundObservables(),this.syncLateAttributes(),this.observeLateAttributes(),this.bindObservables(),this.connectBehaviors(),this.needsInitialization?(this.renderTemplate(this.template),this.addStyles(this.mainStyles),this.needsInitialization=!1):this.view!==null&&this.view.bind(this.source),this.stage=oe.connected,b.notify(this,$r))}bindObservables(){if(this.boundObservables!==null){let e=this.source,o=this.boundObservables,r=Object.keys(o);for(let n=0,a=r.length;n<a;++n){let l=r[n];e[l]=o[l]}this.boundObservables=null}}captureBoundObservables(){let e=this.source,o=Object.getOwnPropertyNames(e),r=a=>{let l=Reflect.getPrototypeOf(e);for(;l!==null;){let s=Reflect.getOwnPropertyDescriptor(l,a);if(s?.get||s?.set)return!0;l=Reflect.getPrototypeOf(l)}return!1},n=this.boundObservables;for(let a=0,l=o.length;a<l;++a){let u=o[a];if(!r(u))continue;let p=e[u];if(p===void 0){delete e[u];continue}delete e[u],(n??(n=this.boundObservables=Object.create(null)))[u]=p}}syncLateAttributes(){let e=Fo(this.definition);if(e!==null)for(let o of Object.keys(e))this.source.hasAttribute(o)&&this.onAttributeChangedCallback(o,null,this.source.getAttribute(o))}observeLateAttributes(){let e=Fo(this.definition);if(e===null)return;let o=this.source;o[Tr]===void 0&&(o[Tr]=new MutationObserver(r=>{let n=o.$fastController,a=Fo(n.definition);if(a!==null)for(let l=0,s=r.length;l<s;++l){let u=r[l].attributeName;u===null||a[u]===void 0||n.onAttributeChangedCallback(u,null,o.getAttribute(u))}}),o[Tr].observe(o,{attributes:!0,attributeFilter:Object.keys(e)}))}connectBehaviors(){if(this.behaviorsConnected===!1){let e=this.behaviors;if(e!==null){this.guardBehaviorConnection=!0;for(let o of e.keys())o.connectedCallback&&o.connectedCallback(this);this.guardBehaviorConnection=!1}this.behaviorsConnected=!0}}disconnectBehaviors(){if(this.behaviorsConnected===!0){let e=this.behaviors;if(e!==null)for(let o of e.keys())o.disconnectedCallback&&o.disconnectedCallback(this);this.behaviorsConnected=!1}}disconnect(){this.stage===oe.connected&&(this.stage=oe.disconnecting,b.notify(this,$r),this.view!==null&&this.view.unbind(),this.disconnectBehaviors(),this.stage=oe.disconnected)}onAttributeChangedCallback(e,o,r){let n=this.definition.attributeLookup[e];n!==void 0&&n.onAttributeChangedCallback(this.source,r)}emit(e,o,r){return this.stage===oe.connected?this.source.dispatchEvent(new CustomEvent(e,Object.assign(Object.assign({detail:o},as),r))):!1}renderTemplate(e){var o;let r=this.source,n=(o=$o(r))!==null&&o!==void 0?o:r;if(this.view!==null)this.view.dispose(),this.view=null;else if((!this.needsInitialization||this.hasExistingShadowRoot)&&(!this.hasExistingShadowRoot||!this.needsInitialization))for(let a=n.firstChild;a!==null;a=n.firstChild)n.removeChild(a);if(e){let a=this.hasExistingShadowRoot&&this.needsInitialization,l=!1;a&&t.hydrationHook&&(l=t.hydrationHook(this,e,r,n)),l||this.renderClientSide(e,r,n),this._resolvePrerendered(a),this._resolveHydrated(l)}else this.needsInitialization&&(this._resolvePrerendered(!1),this._resolveHydrated(!1))}renderClientSide(e,o,r){if(this.hasExistingShadowRoot){for(let n=r.firstChild;n!==null;n=r.firstChild)r.removeChild(n);this.hasExistingShadowRoot=!1}this.view=e.render(o,r,o),this.view.sourceLifetime=Ue.coupled}static forCustomElement(e,o=!1){let r=e.$fastController;if(r!==void 0&&!o)return r;let n=ge.getForInstance(e);if(n===void 0)throw R.error(O.missingElementDefinition);if(n.template===void 0&&Fn(n,e)){let a=b.getNotifier(n),l={handleChange:()=>{a.unsubscribe(l,"template"),$n(n,s=>{let u=s;t.forCustomElement(u,!0),u.isConnected&&u.$fastController.connect()})}};a.subscribe(l,"template")}return e.$fastController=new Dn(e,n)}static setStrategy(e){Dn=e}static installHydrationHook(e){t.hydrationHook=e}};Ye.hydrationHook=null;ee(Ye);Ye.setStrategy(Ye);function To(t){var e;return"adoptedStyleSheets"in t?t:(e=$o(t))!==null&&e!==void 0?e:t.getRootNode()}var Ao=class t{constructor(e){let o=t.styleSheetCache;this.sheets=e.map(r=>{if(r instanceof CSSStyleSheet)return r;let n=o.get(r);return n===void 0&&(n=new CSSStyleSheet,n.replaceSync(r),o.set(r,n)),n})}addStylesTo(e){zn(To(e),this.sheets)}removeStylesFrom(e){En(To(e),this.sheets)}};Ao.styleSheetCache=new Map;var is=0,ls=()=>`fast-${++is}`;function On(t){return t===document?document.body:t}var Ar=class{constructor(e){this.styles=e,this.styleClass=ls()}addStylesTo(e){e=On(To(e));let o=this.styles,r=this.styleClass;for(let n=0;n<o.length;n++){let a=document.createElement("style");a.innerHTML=o[n],a.className=r,e.append(a)}}removeStylesFrom(e){e=On(To(e));let o=e.querySelectorAll(`.${this.styleClass}`);for(let r=0,n=o.length;r<n;++r)e.removeChild(o[r])}},zn=(t,e)=>{t.adoptedStyleSheets=[...t.adoptedStyleSheets,...e]},En=(t,e)=>{t.adoptedStyleSheets=t.adoptedStyleSheets.filter(o=>e.indexOf(o)===-1)};if(te.supportsAdoptedStyleSheets){try{document.adoptedStyleSheets.push(),document.adoptedStyleSheets.splice(),zn=(t,e)=>{t.adoptedStyleSheets.push(...e)},En=(t,e)=>{for(let o of e){let r=t.adoptedStyleSheets.indexOf(o);r!==-1&&t.adoptedStyleSheets.splice(r,1)}}}catch{}te.setDefaultStrategy(Ao)}else te.setDefaultStrategy(Ar);function Mn(t){let e=class extends t{constructor(){super(),Ye.forCustomElement(this)}$emit(o,r,n){return this.$fastController.emit(o,r,n)}connectedCallback(){this.$fastController.connect()}disconnectedCallback(){this.$fastController.disconnect()}attributeChangedCallback(o,r,n){this.$fastController.onAttributeChangedCallback(o,r,n)}};return ge.registerBaseType(e),e}function ss(t){return typeof t?.then=="function"}function cs(t,e,o){return Array.isArray(e)&&(o=e,e=void 0),(Pe(t)?ge.compose(t,e):ge.compose(this,t)).then(n=>{wr(n,n.registry,o);let a=Fr(n);return ss(a)?a.then(()=>n.define().type):n.define().type})}function ds(t){return Mn(t)}var Y=Object.assign(Mn(HTMLElement),{from:ds,define:cs});function Co(t,e,o){return Object.assign({},o,{get(){return b.trackVolatile(),o.get.apply(this)}})}var Cr=ht(),Ir=Object.freeze({getForInstance:Cr.getForInstance,getByType:Cr.getByType,define(t){return Cr.register({type:t}),t}});function Rn(t,e){let o=[],r="";for(let n=0,a=t.length-1;n<a;++n){r+=t[n];let l=e[n];Ir.getForInstance(l)!==void 0&&(l=l.createCSS()),l instanceof te||l instanceof CSSStyleSheet?(r.trim()!==""&&(o.push(r),r=""),o.push(l)):r+=l}return r+=t[t.length-1],r.trim()!==""&&o.push(r),o}var v=((t,...e)=>new te(Rn(t,e))),Io=class{constructor(e){this.value=e.length===0?"":e.length===1?e[0]:new te(e)}createCSS(){return this.value}};Ir.define(Io);v.partial=(t,...e)=>new Io(Rn(t,e));var Hr=`fast-${Math.random().toString(36).substring(2,8)}`,Ho=`${Hr}{`,Et=`}${Hr}`,us=Et.length,ps=0,Mt=()=>`${Hr}-${++ps}`,Do=Object.freeze({interpolation:t=>`${Ho}${t}${Et}`,attribute:t=>`${Mt()}="${Ho}${t}${Et}"`,comment:t=>`<!--${Ho}${t}${Et}-->`}),Rt=Object.freeze({parse(t,e){let o=t.split(Ho);if(o.length===1)return null;let r=[];for(let n=0,a=o.length;n<a;++n){let l=o[n],s=l.indexOf(Et),u;if(s===-1)u=l;else{let p=l.substring(0,s);r.push(e[p]),u=l.substring(s+us)}u!==""&&r.push(u)}return r}});var Dr=ht(),J=Object.freeze({getForInstance:Dr.getForInstance,getByType:Dr.getByType,define(t,e){return e=e||{},e.type=t,Dr.register(e),t},assignAspect(t,e){if(!e){t.aspectType=F.content;return}switch(t.sourceAspect=e,e[0]){case":":t.targetAspect=e.substring(1),t.aspectType=t.targetAspect==="classList"?F.tokenList:F.property;break;case"?":t.targetAspect=e.substring(1),t.aspectType=F.booleanAttribute;break;case"@":t.targetAspect=e.substring(1),t.aspectType=F.event;break;default:t.targetAspect=e,t.aspectType=F.attribute;break}}});var lt=class{constructor(e){this.options=e}createHTML(e){return Do.attribute(e(this))}createBehavior(){return this}};ee(lt);var hs=t=>t.nodeType===1,Or=t=>t?e=>e.nodeType===1&&e.matches(t):hs,Vt=class extends lt{get id(){return this._id}set id(e){this._id=e,this._controllerProperty=`${e}-c`}bind(e){let o=e.targets[this.targetNodeId];o[this._controllerProperty]=e,this.updateTarget(e.source,this.computeNodes(o)),this.observe(o),e.onUnbind(this)}unbind(e){let o=e.targets[this.targetNodeId];this.updateTarget(e.source,hn),this.disconnect(o),o[this._controllerProperty]=null}getSource(e){return e[this._controllerProperty].source}updateTarget(e,o){e[this.options.property]=o}computeNodes(e){let o=this.getNodes(e);return"filter"in this.options&&(o=o.filter(this.options.filter)),o}};var gs=Symbol(),jn=new WeakMap;function fs(t){let e=Object.freeze(Object.assign(Object.assign({},t),{[gs]:!0}));return jn.set(e,e),e}function Vn(t){return t.nodeType===Node.COMMENT_NODE}function _n(t){let e=t.getAttribute("data-fe");if(e===null)return null;let o=e.trim();if(!/^\d+$/.test(o))throw R.error(O.invalidHydrationAttributeMarker,{value:e});let r=parseInt(o,10);if(r<1)throw R.error(O.invalidHydrationAttributeMarker,{value:e});return r}var vt=fs({attributeMarkerName:"data-fe",contentBindingStartMarker(){return"fe:b"},contentBindingEndMarker(){return"fe:/b"},repeatStartMarker(){return"fe:r"},repeatEndMarker(){return"fe:/r"},elementBoundaryStartMarker(){return"fe:e"},elementBoundaryEndMarker(){return"fe:/e"},parseAttributeBindingCount:_n,resolveAttributeBindings(t,e,o){let r=_n(t);return r!==null?{factoryIndices:Array.from({length:r},(a,l)=>e+l),nextFactoryPointer:e+r,cleanup:()=>t.removeAttribute("data-fe")}:null},resolveContentBinding(t,e,o){return t==="fe:b"?{factoryIndices:[e],nextFactoryPointer:e+1}:null},isContentBindingStartMarker(t){return t==="fe:b"},isContentBindingEndMarker(t){return t==="fe:/b"},isRepeatViewStartMarker(t){return t==="fe:r"},isRepeatViewEndMarker(t){return t==="fe:/r"},isElementBoundaryStartMarker(t){return Vn(t)&&t.data==="fe:e"},isElementBoundaryEndMarker(t){return Vn(t)&&t.data==="fe:/e"}}),ms=jn.get(vt);function Wn(){return ms}var _t=Symbol.for("fe-hydration");function Oo(t){return t[_t]===_t}var Gn="unknown",Xn="content following `<!--fe:b-->` content binding marker",qn="matching `<!--fe:/b-->` content binding close marker",Un="matching `<!--fe:/e-->` element boundary close marker";function Kn(t,e){let o=e?`: ${e}`:"";return`Hydration mismatch in <${t}>${o}. Install hydrationDebugger() from "@microsoft/fast-element/hydration.js" and pass it as enableHydration({ debugger: hydrationDebugger() }) for an "Expected / Received" report including the SSR HTML snippet.`}function Lr(t){return`no more attribute bindings (template defines ${t})`}function Yn(t){return`no more content bindings (template defines ${t})`}function Jn(t,e){let o=(t??Gn).toLowerCase();return Kn(o,e)}var bs={formatBindingMismatch(t,e,o,r){return{message:Jn(r,void 0)}},formatStructuralError(t,e,o){return{message:Jn(e,o)}}},vs=bs;function Lo(){return vs}function zo(t){var e;return t?(e=t.getRootNode().host)===null||e===void 0?void 0:e.nodeName:void 0}var zr,Er,jd=(zr=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(customElements),"define"))===null||zr===void 0?void 0:zr.value,Wd=(Er=Object.getOwnPropertyDescriptor(Array.prototype,Symbol.iterator))===null||Er===void 0?void 0:Er.value,ks=new WeakMap;function Qn(t){return ks.get(Object.getPrototypeOf(t))===!0}function Eo(t){return t.nodeType===8}function ys(t){return t.nodeType===3}function ea(t){return Eo(t)||ys(t)?t.data.length:t.childNodes.length}var ta=133;function Mr(t,e){let o=document.createRange();return o.setStart(t,0),o.setEnd(e,ea(e)),o}function Zn(t,e,o=t){let r=Mr(t,e),n=r.startContainer===t?document.createTreeWalker(r.commonAncestorContainer,ta):null,a=e.contains(o),l=!1;n!==null&&(n.currentNode=o);function s(u){if(n===null||!l&&u&&n.currentNode.contains(e))return null;let p=n.currentNode,c=u?n.nextSibling():n.nextNode();return l||!a||e.contains(c)?(c===e&&(a=!0),c):(n.currentNode=p,null)}return[s,()=>{if(n!==null&&!l&&(r.startContainer!==t||r.endContainer!==e||r.endOffset!==ea(e)||n.currentNode!==t&&n.currentNode!==e&&!r.intersectsNode(n.currentNode))){let u=n.currentNode;n=document.createTreeWalker(n.root,n.whatToShow,{acceptNode:p=>r.comparePoint(p,0)===0?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}),n.currentNode=u,l=!0}}]}function oa(t,e){let o=t.parentNode;if(o===null||o!==e.parentNode||t!==e&&!(t.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)){let[l,s]=Zn(t,e);return[l,s,()=>{}]}let r=t,n=null;function a(l=!1){if(n!==null)return n[0](l);if(l&&r===e)return null;let s=r;do if(l){if(s===e)return null;s=s.nextSibling}else{let u=s;for(s=s.firstChild;s===null;){if(u===e)return null;if(s=u.nextSibling,u=u.parentNode,u===o||u===null)break}}while(s!==null&&!(ta&1<<s.nodeType-1));return s!==null&&(r=s),s}return[a,()=>n?.[1](),()=>{n??(n=Zn(t,e,r))}]}var jt=class extends Error{constructor(e,o,r,n,a){super(e),this.factories=o,this.node=r,this.expected=n,this.received=a}},ra=Element.prototype.removeAttribute,na=Element.prototype.getAttribute,Ss=Element.prototype.hasAttribute;function ia(t,e,o){let r=t;for(;r!==null;){let n=Object.getOwnPropertyDescriptor(r,e);if(n!==void 0)return n.value===o;r=Object.getPrototypeOf(r)}return!1}function aa(t,e){return e?Ss.call(t,"is")||!ia(t,"removeAttribute",ra):t.localName.includes("-")||t.hasAttribute("is")||"attributeChangedCallback"in t||t.removeAttribute!==ra}function kt(t,e,o){let r=Lo().formatStructuralError(t,zo(t),o);throw new jt(r.message,e,t,r.expected,r.received)}function la(t,e,o){var r;let[n,a,l]=oa(t,e),s={},u={},p=Wn(),c=p===vt;p!==vt&&l();let m=Ps(o),S=m,P=t;for(;P!==null;){switch(P.nodeType){case Node.ELEMENT_NODE:{let A=P,He=c&&A.localName.includes("-"),ko=He&&Qn(A);if((He?!ia(A,"getAttribute",na):A.getAttribute!==na)&&l(),c){let Dt=vt.parseAttributeBindingCount(A);if(Dt!==null){Dt>4294967295&&vt.resolveAttributeBindings(A,S,m);for(let Ot=0;Ot<Dt;Ot++){let cn=o[S++];cn||kt(P,o,Lr(o.length)),Wt(cn,P,s)}aa(A,ko)&&l(),A.removeAttribute("data-fe"),a()}break}let De=p.resolveAttributeBindings(A,S,m);if(De!==null){S=De.nextFactoryPointer;for(let Dt of De.factoryIndices){let Ot=o[Dt];Ot||kt(P,o,Lr(o.length)),Wt(Ot,P,s)}aa(A,!1)&&l(),(r=De.cleanup)===null||r===void 0||r.call(De),a()}break}case 8:{let A=P.data;if(c?A==="fe:e":p.isElementBoundaryStartMarker(P))P.data="",Bs(n,o,P,p,c);else{let He;if(c){if(A!=="fe:b")break;He=S++}else{let De=p.resolveContentBinding(A,S,m);if(De===null)break;S=De.nextFactoryPointer,He=De.factoryIndices[0]}let ko=o[He];ko||kt(P,o,Yn(o.length)),xs(P,n,ko,o,s,u,p,c)}break}}P=n()}return{targets:s,boundaries:u}}function xs(t,e,o,r,n,a,l,s){let u=e(!0);t.data="",u===null&&kt(t,r,Xn);let p=u,c=0;for(;u!==null;){if(Eo(u)){if(s?u.data==="fe:b":l.isContentBindingStartMarker(u.data))c++;else if(s?u.data==="fe:/b":l.isContentBindingEndMarker(u.data)){if(c===0)break;c--}}u=e(!0)}u===null&&kt(t,r,qn),u.data="",u!==p&&u.previousSibling!==null&&(a[o.targetNodeId]={first:p,last:u.previousSibling}),Wt(o,u,n)}function Bs(t,e,o,r,n){let a=0,l=t(!0);for(;l!==null;){if(Eo(l)){if(n?l.data==="fe:e":r.isElementBoundaryStartMarker(l))l.data="",a++;else if((n?l.data==="fe:/e":r.isElementBoundaryEndMarker(l))&&(l.data="",a--===0))return}l=t(!0)}kt(o,e,Un)}function Ps(t){let e=0;for(;e<t.length&&t[e].targetNodeId==="h";)e++;return e}function Wt(t,e,o){let r=t.targetNodeId;if(r===void 0)throw new Error("Factory could not be target to the node");o[r]=e}function yt(t,e){let o=t.parentNode,r=t,n;for(;r!==e;){if(n=r.nextSibling,!n)throw new Error(`Unmatched first/last child inside "${e.getRootNode().host.nodeName}".`);o.removeChild(r),r=n}o.removeChild(e)}var Gt=class{constructor(){this.index=0,this.length=0}get event(){return Oe.getEvent()}get isEven(){return this.index%2===0}get isOdd(){return this.index%2!==0}get isFirst(){return this.index===0}get isInMiddle(){return!this.isFirst&&!this.isLast}get isLast(){return this.index===this.length-1}eventDetail(){return this.event.detail}eventTarget(){return this.event.target}},st=class extends Gt{constructor(e,o,r){super(),this.fragment=e,this.factories=o,this.targets=r,this.behaviors=null,this.unbindables=[],this.source=null,this.isBound=!1,this.sourceLifetime=Ue.unknown,this._skipAttrUpdates=!1,this.isPrerendered=Promise.resolve(!1),this.isHydrated=Promise.resolve(!1),this.context=this,this.firstChild=e.firstChild,this.lastChild=e.lastChild}appendTo(e){e.appendChild(this.fragment)}insertBefore(e){if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let o=this.lastChild;if(e.previousSibling===o)return;let r=e.parentNode,n=this.firstChild,a;for(;n!==o;)a=n.nextSibling,r.insertBefore(n,e),n=a;r.insertBefore(o,e)}}remove(){let e=this.fragment,o=this.lastChild,r=this.firstChild,n;for(;r!==o;)n=r.nextSibling,e.appendChild(r),r=n;e.appendChild(o)}dispose(){yt(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}bind(e,o=this){if(this.source===e&&this.context===o)return;let r=this.behaviors;if(r===null){this.source=e,this.context=o,this.behaviors=r=new Array(this.factories.length);let n=this.factories;for(let a=0,l=n.length;a<l;++a){let s=n[a].createBehavior();s.bind(this),r[a]=s}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=o;for(let n=0,a=r.length;n<a;++n)r[n].bind(this)}this.isBound=!0}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}evaluateUnbindables(){let e=this.unbindables;for(let o=0,r=e.length;o<r;++o)e[o].unbind(this);e.length=0}static disposeContiguousBatch(e){if(e.length!==0){yt(e[0].firstChild,e[e.length-1].lastChild);for(let o=0,r=e.length;o<r;++o)e[o].unbind()}}};ee(st);b.defineProperty(st.prototype,"index");b.defineProperty(st.prototype,"length");var sa,ct={unhydrated:"unhydrated",hydrating:"hydrating",hydrated:"hydrated"},Rr=class extends Error{constructor(e,o,r,n,a,l){super(e),this.factory=o,this.fragment=r,this.templateString=n,this.expected=a,this.received=l}},Vr=class extends Gt{get hydrationStage(){return this._hydrationStage}get targets(){return this._targets}get bindingViewBoundaries(){return this._bindingViewBoundaries}constructor(e,o,r,n){super(),this.firstChild=e,this.lastChild=o,this.sourceTemplate=r,this.hostBindingTarget=n,this[sa]=_t,this.context=this,this.source=null,this.isBound=!1,this.sourceLifetime=Ue.unknown,this.unbindables=[],this.fragment=null,this.behaviors=null,this._hydrationStage=ct.unhydrated,this._bindingViewBoundaries={},this._targets={},this.factories=r.compile().factories}insertBefore(e){if(this.fragment!==null)if(this.fragment.hasChildNodes())e.parentNode.insertBefore(this.fragment,e);else{let o=this.lastChild;if(e.previousSibling===o)return;let r=e.parentNode,n=this.firstChild,a;for(;n!==o;)a=n.nextSibling,r.insertBefore(n,e),n=a;r.insertBefore(o,e)}}appendTo(e){this.fragment!==null&&e.appendChild(this.fragment)}remove(){let e=this.fragment||(this.fragment=document.createDocumentFragment()),o=this.lastChild,r=this.firstChild,n;for(;r!==o;){if(n=r.nextSibling,!n)throw new Error(`Unmatched first/last child inside "${o.getRootNode().host.nodeName}".`);e.appendChild(r),r=n}e.appendChild(o)}bind(e,o=this){if(this.source===e&&this.context===o)return;this.hydrationStage!==ct.hydrated&&(this._hydrationStage=ct.hydrating);let r=this.behaviors;if(r===null){this.source=e,this.context=o;try{let{targets:a,boundaries:l}=la(this.firstChild,this.lastChild,this.factories);this._targets=a,this._bindingViewBoundaries=l}catch(a){if(a instanceof jt){let l=this.sourceTemplate.html;typeof l!="string"&&(l=l.innerHTML),a.templateString=l}throw a}this.behaviors=r=new Array(this.factories.length);let n=this.factories;for(let a=0,l=n.length;a<l;++a){let s=n[a];if(s.targetNodeId==="h"&&this.hostBindingTarget&&Wt(s,this.hostBindingTarget,this._targets),s.targetNodeId in this.targets){let u=s.createBehavior();u.bind(this),r[a]=u}else{let u=this.sourceTemplate.html;typeof u!="string"&&(u=u.innerHTML);let p=Mr(this.firstChild,this.lastChild).cloneContents(),c=Lo().formatBindingMismatch(s,this.firstChild,this.lastChild,zo(this.firstChild));throw new Rr(c.message,s,p,u,c.expected,c.received)}}}else{this.source!==null&&this.evaluateUnbindables(),this.isBound=!1,this.source=e,this.context=o;for(let n=0,a=r.length;n<a;++n)r[n].bind(this)}this.isBound=!0,this._hydrationStage=ct.hydrated}unbind(){!this.isBound||this.source===null||(this.evaluateUnbindables(),this.source=null,this.context=this,this.isBound=!1)}dispose(){yt(this.firstChild,this.lastChild),this.unbind()}onUnbind(e){this.unbindables.push(e)}evaluateUnbindables(){let e=this.unbindables;for(let o=0,r=e.length;o<r;++o)e[o].unbind(this);e.length=0}};sa=_t;ee(Vr);function Ns(t){return t.create!==void 0}function ca(t,e){if(t.nodeType!==8){t.textContent=e;return}let o=t.$fastText;o!==void 0&&(o.textContent=e),e===""?o?.remove():(o===void 0&&(t.$fastText=o=document.createTextNode(e)),o.parentNode!==t.parentNode&&t.parentNode.insertBefore(o,t))}function ws(t,e,o,r){if(o==null&&(o=""),Ns(o)){ca(t,"");let n=t.$fastView;if(n===void 0)if(Oo(r)&&Oo(o)&&r.bindingViewBoundaries[this.targetNodeId]!==void 0&&r.hydrationStage!==ct.hydrated){let a=r.bindingViewBoundaries[this.targetNodeId];n=o.hydrate(a.first,a.last)}else n=o.create();else t.$fastTemplate!==o&&(n.isComposed&&(n.remove(),n.unbind()),n=o.create());n.isComposed?n.needsBindOnly&&(n.needsBindOnly=!1,n.bind(r.source,r.context)):(n.isComposed=!0,n.bind(r.source,r.context),n.insertBefore(t),t.$fastView=n,t.$fastTemplate=o)}else{let n=t.$fastView;if(n!==void 0&&n.isComposed&&(n.isComposed=!1,n.remove(),n.needsBindOnly?n.needsBindOnly=!1:n.unbind()),n===void 0&&Oo(r)&&r.hydrationStage!==ct.hydrated){let a=r.bindingViewBoundaries[this.targetNodeId];a!==void 0&&(t.nodeType===8&&a.first===a.last&&a.first.nodeType===3?t.$fastText=a.first:yt(a.first,a.last),delete r.bindingViewBoundaries[this.targetNodeId])}ca(t,o)}}function Fs(t,e,o){var r;let n=`${this.id}-t`,a=(r=t[n])!==null&&r!==void 0?r:t[n]={v:0,cv:Object.create(null)},l=a.cv,s=a.v,u=t[e];if(o!=null&&o.length){let p=o.split(/\s+/);for(let c=0,m=p.length;c<m;++c){let S=p[c];S!==""&&(l[S]=s,u.add(S))}}if(a.v=s+1,s!==0){s-=1;for(let p in l)l[p]===s&&u.remove(p)}}var $s={[F.attribute]:ze.setAttribute,[F.booleanAttribute]:ze.setBooleanAttribute,[F.property]:(t,e,o)=>t[e]=o,[F.content]:ws,[F.tokenList]:Fs,[F.event]:()=>{}},fe=class{constructor(e){this.updateTarget=null,this.aspectType=F.content,this.dataBinding=e}createHTML(e){return Do.interpolation(e(this))}createBehavior(){var e;if(this.updateTarget===null){let o=$s[this.aspectType],r=(e=this.dataBinding.policy)!==null&&e!==void 0?e:this.policy;if(!o)throw R.error(O.unsupportedBindingBehavior);this.data=`${this.id}-d`,this.updateTarget=r.protect(this.targetTagName,this.aspectType,this.targetAspect,o)}return this}bind(e){var o;let r=e.targets[this.targetNodeId];switch(this.aspectType){case F.event:r[this.data]=e,r.addEventListener(this.targetAspect,this,this.dataBinding.options);break;case F.content:e.onUnbind(this);default:{let n=(o=r[this.data])!==null&&o!==void 0?o:r[this.data]=this.dataBinding.createObserver(this,this);n.target=r,n.controller=e;let a=n.bind(e);if(e._skipAttrUpdates&&(this.aspectType===F.attribute||this.aspectType===F.booleanAttribute))break;this.updateTarget(r,this.targetAspect,a,e);break}}}unbind(e){let r=e.targets[this.targetNodeId].$fastView;r!==void 0&&r.isComposed&&(r.unbind(),r.needsBindOnly=!0)}handleEvent(e){let o=e.currentTarget[this.data];if(o.isBound){Oe.setEvent(e);let r=this.dataBinding.evaluate(o.source,o.context);Oe.setEvent(null),r!==!0&&e.preventDefault()}}handleChange(e,o){let r=o.controller;if(!r.isBound)return;let n=o.target;this.updateTarget(n,this.targetAspect,o.bind(r),r)}};J.define(fe,{aspected:!0});var ha=(t,e)=>`${t}.${e}`,da={},we={index:0,node:null};function ua(t){t.startsWith("fast-")||R.warn(O.hostBindingWithoutHost,{name:t})}var Ts=new Proxy(document.createElement("div"),{get(t,e){ua(e);let o=Reflect.get(t,e);return Pe(o)?o.bind(t):o},set(t,e,o){return ua(e),Reflect.set(t,e,o)}}),_r=class{constructor(e,o,r){this.fragment=e,this.directives=o,this.policy=r,this.proto=null,this.nodeIds=new Set,this.descriptors={},this.factories=[]}addFactory(e,o,r,n,a){var l,s;this.nodeIds.has(r)||(this.nodeIds.add(r),this.addTargetDescriptor(o,r,n)),e.id=(l=e.id)!==null&&l!==void 0?l:Mt(),e.targetNodeId=r,e.targetTagName=a,e.policy=(s=e.policy)!==null&&s!==void 0?s:this.policy,this.factories.push(e)}freeze(){return this.proto=Object.create(null,this.descriptors),this}addTargetDescriptor(e,o,r){let n=this.descriptors;if(o==="r"||o==="h"||n[o])return;if(!n[e]){let l=e.lastIndexOf("."),s=e.substring(0,l),u=parseInt(e.substring(l+1),10);this.addTargetDescriptor(s,e,u)}let a=da[o];if(!a){let l=`_${o}`;da[o]=a={get(){var s;return(s=this[l])!==null&&s!==void 0?s:this[l]=this[e].childNodes[r]}}}n[o]=a}createView(e){let o=this.fragment.cloneNode(!0),r=Object.create(this.proto);r.r=o,r.h=e??Ts;for(let n of this.nodeIds)Reflect.get(r,n);return new st(o,this.factories,r)}};function ga(t,e,o,r,n,a=!1){let l=o.attributes,s=t.directives;for(let u=0,p=l.length;u<p;++u){let c=l[u],m=c.value,S=Rt.parse(m,s),P=null;S===null?a&&(P=new fe(xo(()=>m,t.policy)),J.assignAspect(P,c.name)):P=Mo.aggregate(S,t.policy),P!==null&&(o.removeAttributeNode(c),u--,p--,t.addFactory(P,e,r,n,o.tagName))}}function As(t,e,o,r,n){let a=Rt.parse(e.textContent,t.directives);if(a===null)return we.node=e.nextSibling,we.index=n+1,we;let l,s=l=e;for(let u=0,p=a.length;u<p;++u){let c=a[u];if(u!==0&&(n++,r=ha(o,n),l=s.parentNode.insertBefore(document.createTextNode(""),s.nextSibling)),K(c))l.textContent=c;else{if(J.assignAspect(c),c instanceof fe){let m=document.createComment("");l.parentNode.replaceChild(m,l),l=m}else l.textContent=" ";t.addFactory(c,o,r,n,null)}s=l}return we.index=n+1,we.node=s.nextSibling,we}function fa(t,e,o){let r=0,n=e.firstChild;for(;n;){let a=Cs(t,o,n,r);n=a.node,r=a.index}}function Cs(t,e,o,r){let n=ha(e,r);switch(o.nodeType){case 1:ga(t,e,o,n,r),fa(t,o,n);break;case 3:return As(t,o,e,n,r);case 8:{let a=Rt.parse(o.data,t.directives);a!==null&&t.addFactory(Mo.aggregate(a),e,n,r,null);break}}return we.index=r+1,we.node=o.nextSibling,we}function Is(t,e){if(!t||t.nodeType!==8&&t.nodeType!==3)return!1;let o=Rt.parse(t.data,e);return o!==null&&(t.nodeType===8||!K(o[0]))}var pa="TEMPLATE",Mo={compile(t,e,o=ze.policy){let r;if(K(t)){r=document.createElement(pa),r.innerHTML=o.createHTML(t);let l=r.content.firstElementChild;l!==null&&l.tagName===pa&&(r=l)}else r=t;!r.content.firstChild&&!r.content.lastChild&&r.content.appendChild(document.createComment(""));let n=document.adoptNode(r.content),a=new _r(n,e,o);return ga(a,"",r,"h",0,!0),(Is(n.firstChild,e)||n.childNodes.length===1&&Object.keys(e).length>0)&&n.insertBefore(document.createComment(""),n.firstChild),fa(a,n,"r"),we.node=null,a.freeze()},setDefaultStrategy(t){this.compile=t},aggregate(t,e=ze.policy){if(t.length===1)return t[0];let o,r=!1,n,a=t.length,l=t.map(p=>K(p)?()=>p:(o=p.sourceAspect||o,r=r||p.dataBinding.isVolatile,n=n||p.dataBinding.policy,p.dataBinding.evaluate)),s=(p,c)=>{let m="";for(let S=0;S<a;++S)m+=l[S](p,c);return m},u=new fe(Bo(s,n??e,r));return J.assignAspect(u,o),u}};var Xt=class extends lt{bind(e){e.source[this.options]=e.targets[this.targetNodeId]}};J.define(Xt);var V=t=>new Xt(t);var Hs=/([ \x09\x0a\x0c\x0d])([^\0-\x1F\x7F-\x9F "'>=/]+)([ \x09\x0a\x0c\x0d]*=[ \x09\x0a\x0c\x0d]*(?:[^ \x09\x0a\x0c\x0d"'`<>=]*|"[^"]*|'[^']*))$/,Ds=Object.create(null),me=class{constructor(e,o=Ds){this.html=e,this.factories=o}createHTML(e){let o=this.factories;for(let r in o)e(o[r]);return this.html}};me.empty=new me("");J.define(me);function Os(t,e,o,r=J.getForInstance(t)){if(r.aspected){let n=Hs.exec(e);n!==null&&J.assignAspect(t,n[2])}return t.createHTML(o)}var qt=class t{constructor(e,o={},r){this.policy=r,this.result=null,this.html=e,this.factories=o}compile(){return this.result===null&&(this.result=Mo.compile(this.html,this.factories,this.policy)),this.result}inline(){return new me(K(this.html)?this.html:this.html.innerHTML,this.factories)}withPolicy(e){if(this.result)throw R.error(O.cannotSetTemplatePolicyAfterCompilation);if(this.policy)throw R.error(O.onlySetTemplatePolicyOnce);return this.policy=e,this}render(e,o,r){let n=this.create(r);return n.bind(e),n.appendTo(o),n}create(e){return this.compile().createView(e)}static create(e,o,r){let n="",a=Object.create(null),l=s=>{var u;let p=(u=s.id)!==null&&u!==void 0?u:s.id=Mt();return a[p]=s,p};for(let s=0,u=e.length-1;s<u;++s){let p=e[s],c=o[s],m;if(n+=p,Pe(c))c=new fe(Bo(c));else if(c instanceof qe)c=new fe(c);else if(!(m=J.getForInstance(c))){let S=c;c=new fe(xo(()=>S))}n+=Os(c,p,l,m)}return new t(n+e[e.length-1],a,r)}};ee(qt);var I=((t,...e)=>{if(Array.isArray(t)&&Array.isArray(t.raw))return qt.create(t,e);throw R.error(O.directCallToHTMLTagNotAllowed)});I.partial=t=>new me(t);var ma="slotchange",Ut=class extends Vt{observe(e){e.addEventListener(ma,this)}disconnect(e){e.removeEventListener(ma,this)}getNodes(e){return e.assignedNodes(this.options)}handleEvent(e){let o=e.currentTarget;this.updateTarget(this.getSource(o),this.computeNodes(o))}};J.define(Ut);function be(t){return K(t)&&(t={property:t}),new Ut(t)}var Ls=":host([hidden]){display:none}";function re(t){return`${Ls}:host{display:${t}}`}var Fe="var(--colorNeutralForeground1)",ba="var(--colorNeutralForeground1Hover)",va="var(--colorNeutralForeground1Pressed)";var Kt="var(--colorNeutralForeground2)",Ro="var(--colorNeutralForeground2Hover)",Vo="var(--colorNeutralForeground2Pressed)";var jr="var(--colorNeutralForeground2BrandHover)",Wr="var(--colorNeutralForeground2BrandPressed)";var Je="var(--colorNeutralForeground3)",ka="var(--colorNeutralForeground3Hover)",ya="var(--colorNeutralForeground3Pressed)";var St="var(--colorNeutralForeground4)";var ne="var(--colorNeutralForegroundDisabled)";var _o="var(--colorNeutralForegroundOnBrand)",Qe="var(--colorNeutralForegroundInverted)",Sa="var(--colorNeutralForegroundInvertedHover)",xa="var(--colorNeutralForegroundInvertedPressed)";var Q="var(--colorNeutralBackground1)",jo="var(--colorNeutralBackground1Hover)",Wo="var(--colorNeutralBackground1Pressed)";var dt="var(--colorNeutralBackground3)";var Go="var(--colorNeutralBackgroundInverted)";var Ba="var(--colorSubtleBackground)",Pa="var(--colorSubtleBackgroundHover)",Na="var(--colorSubtleBackgroundPressed)";var G="var(--colorTransparentBackground)",Gr="var(--colorTransparentBackgroundHover)",Xr="var(--colorTransparentBackgroundPressed)";var Ze="var(--colorNeutralBackgroundDisabled)";var wa="var(--colorBrandBackground)",Fa="var(--colorBrandBackgroundHover)",$a="var(--colorBrandBackgroundPressed)";var Yt="var(--colorCompoundBrandBackground)",Jt="var(--colorCompoundBrandBackgroundHover)",Qt="var(--colorCompoundBrandBackgroundPressed)";var ve="var(--colorNeutralStrokeAccessible)",Ee="var(--colorNeutralStrokeAccessibleHover)",Me="var(--colorNeutralStrokeAccessiblePressed)";var Re="var(--colorNeutralStroke1)",et="var(--colorNeutralStroke1Hover)",tt="var(--colorNeutralStroke1Pressed)";var $e="var(--colorCompoundBrandStroke)";var Ta="var(--colorCompoundBrandStrokePressed)",ae="var(--colorNeutralStrokeDisabled)";var ie="var(--colorTransparentStroke)",xt="var(--colorTransparentStrokeInteractive)";var Aa="var(--colorStrokeFocus1)",Ve="var(--colorStrokeFocus2)";var Zt="var(--colorPaletteRedBorder2)";var Xo="var(--borderRadiusNone)",qo="var(--borderRadiusSmall)",M="var(--borderRadiusMedium)",Ca="var(--borderRadiusLarge)";var Uo="var(--borderRadiusCircular)",$="var(--fontFamilyBase)";var qr="var(--fontSizeBase100)",Te="var(--fontSizeBase200)",ke="var(--fontSizeBase300)",ye="var(--fontSizeBase400)",Ko="var(--fontSizeBase500)",Yo="var(--fontSizeBase600)",Ia="var(--fontSizeHero700)",Ha="var(--fontSizeHero800)",Da="var(--fontSizeHero900)",Oa="var(--fontSizeHero1000)",le="var(--fontWeightRegular)";var ce="var(--fontWeightSemibold)",Jo="var(--fontWeightBold)",Ur="var(--lineHeightBase100)",ue="var(--lineHeightBase200)",pe="var(--lineHeightBase300)",he="var(--lineHeightBase400)",La="var(--lineHeightBase500)",za="var(--lineHeightBase600)",Ea="var(--lineHeightHero700)",Ma="var(--lineHeightHero800)",Ra="var(--lineHeightHero900)",Va="var(--lineHeightHero1000)",Bt="var(--shadow2)",Qo="var(--shadow4)";var _a="var(--shadow16)";var L="var(--strokeWidthThin)",_e="var(--strokeWidthThick)";var Z="var(--spacingHorizontalXXS)",Se="var(--spacingHorizontalXS)",de="var(--spacingHorizontalSNudge)",Pt="var(--spacingHorizontalS)",Nt="var(--spacingHorizontalMNudge)",ot="var(--spacingHorizontalM)",ja="var(--spacingHorizontalL)";var rt="var(--spacingVerticalXS)",eo="var(--spacingVerticalSNudge)",to="var(--spacingVerticalS)";var wt="var(--durationUltraFast)",Wa="var(--durationFaster)";var nt="var(--durationNormal)";var Ft="var(--curveAccelerateMid)";var $t="var(--curveDecelerateMid)";var Zo="var(--curveEasyEase)";var zs=v`
  ${re("inline-flex")}

  :host {
    --icon-spacing: ${de};
    position: relative;
    contain: layout style;
    vertical-align: middle;
    align-items: center;
    box-sizing: border-box;
    justify-content: center;
    text-align: center;
    text-decoration-line: none;
    margin: 0;
    min-height: 32px;
    outline-style: none;
    background-color: ${Q};
    color: ${Fe};
    border: ${L} solid ${Re};
    padding: 0 ${ot};
    min-width: 96px;
    border-radius: ${M};
    font-size: ${ke};
    font-family: ${$};
    font-weight: ${ce};
    line-height: ${pe};
    transition-duration: ${Wa};
    transition-property: background, border, color;
    transition-timing-function: ${Zo};
    cursor: pointer;
    user-select: none;
  }

  .content {
    display: inherit;
  }

  :host(:hover) {
    background-color: ${jo};
    color: ${ba};
    border-color: ${et};
  }

  :host(:hover:active) {
    background-color: ${Wo};
    border-color: ${tt};
    color: ${va};
    outline-style: none;
  }

  :host(:focus-visible) {
    border-color: ${ie};
    outline: ${_e} solid ${ie};
    box-shadow: ${Qo}, 0 0 0 2px ${Ve};
  }

  @media screen and (prefers-reduced-motion: reduce) {
    :host {
      transition-duration: 0.01ms;
    }
  }

  ::slotted(svg) {
    font-size: 20px;
    height: 20px;
    width: 20px;
    fill: currentColor;
  }

  ::slotted([slot='start']) {
    margin-inline-end: var(--icon-spacing);
  }

  ::slotted([slot='end']),
  [slot='end'] {
    flex-shrink: 0;
    margin-inline-start: var(--icon-spacing);
  }

  :host([icon-only]) {
    min-width: 32px;
    max-width: 32px;
  }

  :host([size='small']) {
    --icon-spacing: ${Se};
    min-height: 24px;
    min-width: 64px;
    padding: 0 ${Pt};
    border-radius: ${qo};
    font-size: ${Te};
    line-height: ${ue};
    font-weight: ${le};
  }

  :host([size='small'][icon-only]) {
    min-width: 24px;
    max-width: 24px;
  }

  :host([size='large']) {
    min-height: 40px;
    border-radius: ${Ca};
    padding: 0 ${ja};
    font-size: ${ye};
    line-height: ${he};
  }

  :host([size='large'][icon-only]) {
    min-width: 40px;
    max-width: 40px;
  }

  :host([size='large']) ::slotted(svg) {
    font-size: 24px;
    height: 24px;
    width: 24px;
  }

  :host(:is([shape='circular'], [shape='circular']:focus-visible)) {
    border-radius: ${Uo};
  }

  :host(:is([shape='square'], [shape='square']:focus-visible)) {
    border-radius: ${Xo};
  }

  :host([appearance='primary']) {
    background-color: ${wa};
    color: ${_o};
    border-color: transparent;
  }

  :host([appearance='primary']:hover) {
    background-color: ${Fa};
  }

  :host([appearance='primary']:is(:hover, :hover:active):not(:focus-visible)) {
    border-color: transparent;
  }

  :host([appearance='primary']:is(:hover, :hover:active)) {
    color: ${_o};
  }

  :host([appearance='primary']:hover:active) {
    background-color: ${$a};
  }

  :host([appearance='primary']:focus-visible) {
    border-color: ${_o};
    box-shadow: ${Bt}, 0 0 0 2px ${Ve};
  }

  :host([appearance='outline']) {
    background-color: ${G};
  }

  :host([appearance='outline']:hover) {
    background-color: ${Gr};
  }

  :host([appearance='outline']:hover:active) {
    background-color: ${Xr};
  }

  :host([appearance='subtle']) {
    background-color: ${Ba};
    color: ${Kt};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) {
    background-color: ${Pa};
    color: ${Ro};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover:active) {
    background-color: ${Na};
    color: ${Vo};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) ::slotted(svg) {
    fill: ${jr};
  }

  :host([appearance='subtle']:hover:active) ::slotted(svg) {
    fill: ${Wr};
  }

  :host([appearance='transparent']) {
    background-color: ${G};
    color: ${Kt};
  }

  :host([appearance='transparent']:hover) {
    background-color: ${Gr};
    color: ${jr};
  }

  :host([appearance='transparent']:hover:active) {
    background-color: ${Xr};
    color: ${Wr};
  }

  :host(:is([appearance='transparent'], [appearance='transparent']:is(:hover, :active))) {
    border-color: transparent;
  }
`,Ga=v`
  ${zs}

  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable])),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover:active) {
    background-color: ${Ze};
    border-color: ${ae};
    color: ${ne};
    cursor: not-allowed;
  }

  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
  }

  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${G};
  }

  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${G};
    border-color: transparent;
  }

  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
    background-color: ${G};
  }

  @media (forced-colors: active) {
    :host {
      background-color: ButtonFace;
      color: ButtonText;
    }

    :host(:is(:hover, :focus-visible)) {
      border-color: Highlight !important;
    }

    :host([appearance='primary']:not(:is(:hover, :focus-visible))) {
      background-color: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    :host(
        :is(
            :disabled,
            [disabled],
            [disabled-focusable],
            [appearance]:disabled,
            [appearance][disabled],
            [appearance][disabled-focusable]
          )
      ) {
      background-color: ButtonFace;
      color: GrayText;
      border-color: ButtonText;
    }
  }
`;function je(t){return t?typeof t=="string"?new me(t):"inline"in t?t.inline():t:me.empty}var Tt=class{};function er(t){return I` <slot name="end" ${V("end")}>${je(t.end)}</slot> `.inline()}function At(t){return I` <slot name="start" ${V("start")}>${je(t.start)}</slot> `.inline()}function Es(t={}){return I`
    <template
      @click="${(e,o)=>e.clickHandler(o.event)}"
      @keypress="${(e,o)=>e.keypressHandler(o.event)}"
    >
      ${At(t)}
      <span class="content" part="content">
        <slot ${be("defaultSlottedContent")}></slot>
      </span>
      ${er(t)}
    </template>
  `}var Xa=Es();var qa={name:un,registry:w.registry,styles:Ga,template:Xa};function tr(t,...e){let o=mt.locate(t);e.forEach(r=>{Object.getOwnPropertyNames(r.prototype).forEach(a=>{a!=="constructor"&&Object.defineProperty(t.prototype,a,Object.getOwnPropertyDescriptor(r.prototype,a))}),mt.locate(r).forEach(a=>o.push(a))})}function d(t,e,o,r){var n=arguments.length,a=n<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,o):r,l;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(t,e,o,r);else for(var s=t.length-1;s>=0;s--)(l=t[s])&&(a=(n<3?l(a):n>3?l(e,o,a):l(e,o))||a);return n>3&&a&&Object.defineProperty(e,o,a),a}function Ae(t){let e=t.ownerDocument;t?.isConnected&&t?.hasAttribute("autofocus")&&t?.checkVisibility?.({contentVisibilityAuto:!0,visibilityProperty:!0})&&[null,t,e.body,e.documentElement].includes(e.activeElement)&&C.enqueue(()=>{t.focus()})}var X=class extends Y{disabledChanged(){this.setTabIndex()}disabledFocusableChanged(e,o){this.elementInternals&&(this.elementInternals.ariaDisabled=`${!!o}`)}get form(){return this.elementInternals.form}static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}typeChanged(e,o){o!==Lt.submit&&(this.formSubmissionFallbackControl?.remove(),this.shadowRoot?.querySelector('slot[name="internal"]')?.remove())}clickHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}return this.press(),!0}connectedCallback(){super.connectedCallback(),this.elementInternals.ariaDisabled=`${!!this.disabledFocusable}`,this.setTabIndex(),Ae(this)}constructor(){super(),this.disabledFocusable=!1,this.elementInternals=this.attachInternals(),this.elementInternals.role="button"}createAndInsertFormSubmissionFallbackControl(){let e=this.formSubmissionFallbackControlSlot??document.createElement("slot");e.setAttribute("name","internal"),this.shadowRoot?.appendChild(e),this.formSubmissionFallbackControlSlot=e;let o=this.formSubmissionFallbackControl??document.createElement("button");o.style.display="none",o.setAttribute("type","submit"),o.setAttribute("slot","internal"),this.formNoValidate&&o.toggleAttribute("formnovalidate",!0),this.elementInternals.form?.id&&o.setAttribute("form",this.elementInternals.form.id),this.name&&o.setAttribute("name",this.name),this.value&&o.setAttribute("value",this.value),this.formAction&&o.setAttribute("formaction",this.formAction??""),this.formEnctype&&o.setAttribute("formenctype",this.formEnctype??""),this.formMethod&&o.setAttribute("formmethod",this.formMethod??""),this.formTarget&&o.setAttribute("formtarget",this.formTarget??""),this.append(o),this.formSubmissionFallbackControl=o}formDisabledCallback(e){this.disabled=e}keypressHandler(e){if(e&&this.disabledFocusable){e.stopImmediatePropagation();return}if(e.key==="Enter"||e.key===" "){this.click();return}return!0}press(){switch(this.type){case Lt.reset:{this.resetForm();break}case Lt.submit:{this.submitForm();break}}}resetForm(){this.elementInternals.form?.reset()}setTabIndex(){if(this.disabled){this.removeAttribute("tabindex");return}this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0}submitForm(){if(!(!this.elementInternals.form||this.disabled||this.type!==Lt.submit)){if(!this.name&&!this.formAction&&!this.formEnctype&&!this.formAttribute&&!this.formMethod&&!this.formNoValidate&&!this.formTarget){this.elementInternals.form.requestSubmit();return}try{this.elementInternals.setFormValue(this.value??""),this.elementInternals.form.requestSubmit(this)}catch{this.createAndInsertFormSubmissionFallbackControl(),this.elementInternals.setFormValue(null),this.elementInternals.form.requestSubmit(this.formSubmissionFallbackControl)}}}};d([B],X.prototype,"defaultSlottedContent",void 0);d([g({mode:"boolean"})],X.prototype,"disabled",void 0);d([g({attribute:"disabled-focusable",mode:"boolean"})],X.prototype,"disabledFocusable",void 0);d([g({attribute:"formaction"})],X.prototype,"formAction",void 0);d([g({attribute:"form"})],X.prototype,"formAttribute",void 0);d([g({attribute:"formenctype"})],X.prototype,"formEnctype",void 0);d([g({attribute:"formmethod"})],X.prototype,"formMethod",void 0);d([g({attribute:"formnovalidate",mode:"boolean"})],X.prototype,"formNoValidate",void 0);d([g({attribute:"formtarget"})],X.prototype,"formTarget",void 0);d([g],X.prototype,"name",void 0);d([g],X.prototype,"type",void 0);d([g],X.prototype,"value",void 0);var oo=class extends X{};tr(oo,Tt);oo.define(qa);var Ua={email:"email",password:"password",tel:"tel",text:"text",url:"url"},Ka=["date","datetime-local","email","month","number","password","search","tel","text","time","url","week"],Ya=`${w.prefix}-text-input`;var Kr=CSS.supports("anchor-name: --a"),Wp="anchor"in HTMLElement.prototype,Yr=CSS.supports("selector(:state(g))");var Ja=new Map;function N(t){return Ja.get(t)??Ja.set(t,Yr?`:state(${t})`:`[state--${t}]`).get(t)}function z(t,e,o){if(!(!e||!t)){if(!Yr){t.shadowRoot.host.toggleAttribute(`state--${e}`,o);return}if(o??!t.states.has(e)){t.states.add(e);return}t.states.delete(e)}}var Kp=N("active"),Yp=N("bad-input"),q=N("checked"),Jp=N("custom-error"),Qa=N("description"),Qp=N("disabled"),k=":is([disabled], :disabled)",Zp=N("error"),Za=N("flip-block"),eh=N("focus-visible"),th=N("has-message"),oh=N("indeterminate"),ut=N("multiple"),ei=N("open"),rh=N("pattern-mismatch"),ti=N("placeholder-shown"),nh=N("pressed"),ah=N("range-overflow"),ih=N("range-underflow"),lh=N("required"),or=N("selected"),sh=N("step-mismatch"),ch=N("submenu"),dh=N("too-long"),uh=N("too-short"),ph=N("type-mismatch"),oi=N("user-invalid"),hh=N("valid"),gh=N("value-missing");var ri=v`
  ${re("block")}

  :host {
    font-family: ${$};
    font-size: ${ke};
    font-weight: ${le};
    line-height: ${pe};
    max-width: 400px;
  }
  .label {
    display: flex;
    color: ${Fe};
    padding-bottom: ${rt};
    flex-shrink: 0;
    padding-inline-end: ${Se};
  }

  .label[hidden],
  :host(:empty) .label {
    display: none;
  }

  .root {
    align-items: center;
    background-color: ${Q};
    border: ${L} solid ${Re};
    border-bottom-color: ${ve};
    border-radius: ${M};
    box-sizing: border-box;
    height: 32px;
    display: inline-flex;
    flex-direction: row;
    gap: ${Z};
    padding: 0 ${Nt};
    position: relative;
    width: 100%;
  }

  :has(.control:user-invalid) {
    border-color: ${Zt};
  }

  .root::after {
    box-sizing: border-box;
    content: '';
    position: absolute;
    left: -1px;
    bottom: 0px;
    right: -1px;
    height: max(2px, ${M});
    border-radius: 0 0 ${M} ${M};
    border-bottom: 2px solid ${$e};
    clip-path: inset(calc(100% - 2px) 1px 0px);
    transform: scaleX(0);
    transition-property: transform;
    transition-duration: ${wt};
    transition-delay: ${Ft};
  }
  .control {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    color: ${Fe};
    border-radius: ${M};
    background: ${G};
    font-family: ${$};
    font-weight: ${le};
    font-size: ${ke};
    border: none;
    vertical-align: center;
  }
  .control:focus-visible {
    outline: 0;
    border: 0;
  }
  .control::placeholder {
    color: ${St};
  }
  :host ::slotted([slot='start']),
  :host ::slotted([slot='end']) {
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${Je};
    font-size: ${Ko};
  }
  :host ::slotted([slot='start']) {
    padding-right: ${Z};
  }
  :host ::slotted([slot='end']) {
    padding-left: ${Z};
    gap: ${Se};
  }
  :host(:hover) .root {
    border-color: ${et};
    border-bottom-color: ${Ee};
  }
  :host(:active) .root {
    border-color: ${tt};
  }
  :host(:focus-within) .root {
    outline: transparent solid 2px;
    border-bottom: 0;
  }
  :host(:focus-within) .root::after {
    transform: scaleX(1);
    transition-property: transform;
    transition-duration: ${nt};
    transition-delay: ${$t};
  }
  :host(:focus-within:active) .root:after {
    border-bottom-color: ${Ta};
  }
  :host([appearance='outline']:focus-within) .root {
    border: ${L} solid ${Re};
  }
  :host(:focus-within) .control {
    color: ${Fe};
  }
  :host(${k}) .root {
    background: ${G};
    border: ${L} solid ${ae};
  }
  :host(${k}) .control::placeholder,
  :host(${k}) ::slotted([slot='start']),
  :host(${k}) ::slotted([slot='end']) {
    color: ${ne};
  }
  ::selection {
    color: ${Qe};
    background-color: ${Go};
  }
  :host([control-size='small']) .control {
    font-size: ${Te};
    font-weight: ${le};
    line-height: ${ue};
  }
  :host([control-size='small']) .root {
    height: 24px;
    gap: ${Z};
    padding: 0 ${de};
  }
  :host([control-size='small']) ::slotted([slot='start']),
  :host([control-size='small']) ::slotted([slot='end']) {
    font-size: ${ye};
  }
  :host([control-size='large']) .control {
    font-size: ${ye};
    font-weight: ${le};
    line-height: ${he};
  }
  :host([control-size='large']) .root {
    height: 40px;
    gap: ${Pt};
    padding: 0 ${ot};
  }
  :host([control-size='large']) ::slotted([slot='start']),
  :host([control-size='large']) ::slotted([slot='end']) {
    font-size: ${Yo};
  }
  :host([appearance='underline']) .root {
    background: ${G};
    border: 0;
    border-radius: 0;
    border-bottom: ${L} solid ${ve};
  }
  :host([appearance='underline']:hover) .root {
    border-bottom-color: ${Ee};
  }
  :host([appearance='underline']:active) .root {
    border-bottom-color: ${Me};
  }
  :host([appearance='underline']:focus-within) .root {
    border: 0;
    border-bottom-color: ${Me};
  }
  :host([appearance='underline']${k}) .root {
    border-bottom-color: ${ae};
  }
  :host([appearance='filled-lighter']) .root,
  :host([appearance='filled-darker']) .root {
    border: ${L} solid ${ie};
    box-shadow: ${Bt};
  }
  :host([appearance='filled-lighter']) .root {
    background: ${Q};
  }
  :host([appearance='filled-darker']) .root {
    background: ${dt};
  }
  :host([appearance='filled-lighter']:hover) .root,
  :host([appearance='filled-darker']:hover) .root {
    border-color: ${xt};
  }
  :host([appearance='filled-lighter']:active) .root,
  :host([appearance='filled-darker']:active) .root {
    border-color: ${xt};
    background: ${dt};
  }
`;function Ms(t={}){return I`
    <template @keydown="${(e,o)=>e.keydownHandler(o.event)}">
      <label part="label" for="control" class="label" ${V("controlLabel")}>
        <slot ${be("defaultSlottedNodes")}></slot>
      </label>
      <div class="root" part="root">
        ${At(t)}
        <input
          class="control"
          part="control"
          id="control"
          @change="${(e,o)=>e.changeHandler(o.event)}"
          @input="${(e,o)=>e.inputHandler(o.event)}"
          autocomplete="${e=>e.autocomplete}"
          ?disabled="${e=>e.disabled}"
          list="${e=>e.list}"
          maxlength="${e=>e.maxlength}"
          minlength="${e=>e.minlength}"
          ?multiple="${e=>e.multiple}"
          name="${e=>e.name}"
          pattern="${e=>e.pattern}"
          placeholder="${e=>e.placeholder}"
          ?readonly="${e=>e.readOnly}"
          ?required="${e=>e.required}"
          size="${e=>e.size}"
          spellcheck="${e=>e.spellcheck}"
          type="${e=>e.type}"
          value="${e=>e.value}"
          ${V("control")}
        />
        ${er(t)}
      </div>
    </template>
  `}var ni=Ms();var ai={name:Ya,registry:w.registry,shadowOptions:{delegatesFocus:!0},styles:ri,template:ni};var T=class extends Y{constructor(){super(...arguments),this.type=Ua.text,this.dirtyValue=!1,this.committedValue="",this.isUserInput=!1,this.elementInternals=this.attachInternals()}currentValueChanged(e,o){this.value=o}defaultSlottedNodesChanged(e,o){C.enqueue(()=>{this.controlLabel&&(this.controlLabel.hidden=!o?.some(r=>r.nodeType===Node.ELEMENT_NODE||r.nodeType===Node.TEXT_NODE&&!!r.textContent?.trim()))})}initialValueChanged(){this.dirtyValue||(this.value=this.initialValue)}readOnlyChanged(){this.$fastController.isConnected&&(this.elementInternals.ariaReadOnly=`${!!this.readOnly}`)}requiredChanged(e,o){this.$fastController.isConnected&&(this.elementInternals.ariaRequired=`${!!o}`)}controlChanged(e,o){C.enqueue(()=>{this.$fastController.isConnected&&this.setValidity()})}static{this.formAssociated=!0}get validity(){return this.elementInternals.validity}get validationMessage(){return this.elementInternals.validationMessage||this.control.validationMessage}get value(){return b.track(this,"value"),this.currentValue}set value(e){this.currentValue=e,this.isUserInput||(this.committedValue=e??""),this.elementInternals&&this.control&&(this.control.value=e??"",this.setFormValue(e),this.setValidity(),b.notify(this,"value"))}get willValidate(){return this.elementInternals.willValidate}get form(){return this.elementInternals.form}changeHandler(e){return this.control.value!==this.committedValue&&this.emitChange(e),!0}emitChange(e){this.committedValue=this.control.value,this.setValidity(),this.$emit("change",e,{bubbles:!0,composed:!0})}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){return e.target===this&&this.control?.click(),!0}connectedCallback(){super.connectedCallback(),this.setFormValue(this.value),this.setValidity(),Ae(this)}formResetCallback(){this.value=this.initialValue,this.dirtyValue=!1}implicitSubmit(){if(!this.elementInternals.form)return;if(this.elementInternals.form.elements.length===1){this.elementInternals.form.requestSubmit();return}let e=[...this.elementInternals.form.elements],o=e.find(n=>n.getAttribute("type")==="submit");if(o){o.click();return}e.filter(n=>Ka.includes(n.getAttribute("type")??"")).length>1||this.elementInternals.form.requestSubmit()}inputHandler(e){this.dirtyValue=!0,this.isUserInput=!0;try{this.value=this.control.value}finally{this.isUserInput=!1}return!0}keydownHandler(e){return e.key!=="Enter"||e.isComposing||e.keyCode===229||e.composedPath()[0]!==this.control||(this.control.value!==this.committedValue&&this.emitChange(),this.implicitSubmit()),!0}select(){this.control.select(),this.$emit("select")}setCustomValidity(e){this.elementInternals.setValidity({customError:!0},e),this.reportValidity()}reportValidity(){return this.elementInternals.reportValidity()}setFormValue(e,o){this.elementInternals?.setFormValue(e,e??o)}setValidity(e,o,r){if(this.elementInternals&&this.control){if(this.disabled){this.elementInternals.setValidity({});return}this.elementInternals.setValidity(e??this.control.validity,o??this.validationMessage,r??this.control)}}};d([g],T.prototype,"autocomplete",void 0);d([g({attribute:"current-value"})],T.prototype,"currentValue",void 0);d([B],T.prototype,"defaultSlottedNodes",void 0);d([g],T.prototype,"dirname",void 0);d([g({mode:"boolean"})],T.prototype,"disabled",void 0);d([g({attribute:"form"})],T.prototype,"formAttribute",void 0);d([g({attribute:"value",mode:"fromView"})],T.prototype,"initialValue",void 0);d([g],T.prototype,"list",void 0);d([g({converter:Ke})],T.prototype,"maxlength",void 0);d([g({converter:Ke})],T.prototype,"minlength",void 0);d([g({mode:"boolean"})],T.prototype,"multiple",void 0);d([g],T.prototype,"name",void 0);d([g],T.prototype,"pattern",void 0);d([g],T.prototype,"placeholder",void 0);d([g({attribute:"readonly",mode:"boolean"})],T.prototype,"readOnly",void 0);d([g({mode:"boolean"})],T.prototype,"required",void 0);d([g({converter:Ke})],T.prototype,"size",void 0);d([g({converter:{fromView:t=>typeof t=="string"?["true",""].includes(t.trim().toLowerCase()):null,toView:t=>t.toString()}})],T.prototype,"spellcheck",void 0);d([g],T.prototype,"type",void 0);d([B],T.prototype,"control",void 0);d([B],T.prototype,"controlLabel",void 0);var ro=class extends T{};tr(ro,Tt);ro.define(ai);var rr={combobox:"combobox",dropdown:"dropdown",select:"select"},ii=`${w.prefix}-dropdown`;var nr=v.partial`
  font-family: ${$};
  font-size: ${ke};
  line-height: ${pe};
  font-weight: ${le};
`,Wh=v.partial`
  font-family: ${$};
  font-size: ${ke};
  line-height: ${pe};
  font-weight: ${ce};
`,Gh=v.partial`
  font-family: ${$};
  font-size: ${ke};
  line-height: ${pe};
  font-weight: ${Jo};
`,li=v.partial`
  font-family: ${$};
  font-size: ${ye};
  line-height: ${he};
  font-weight: ${le};
`,ar=v.partial`
  font-family: ${$};
  font-size: ${Te};
  line-height: ${ue};
  font-weight: ${le};
`,Xh=v.partial`
  font-family: ${$};
  font-size: ${Te};
  line-height: ${ue};
  font-weight: ${ce};
`,qh=v.partial`
  font-family: ${$};
  font-size: ${Te};
  line-height: ${ue};
  font-weight: ${Jo};
`,Uh=v.partial`
  font-family: ${$};
  font-size: ${qr};
  line-height: ${Ur};
  font-weight: ${le};
`,Kh=v.partial`
  font-family: ${$};
  font-size: ${qr};
  line-height: ${Ur};
  font-weight: ${ce};
`,Yh=v.partial`
  font-family: ${$};
  font-size: ${Ko};
  line-height: ${La};
  font-weight: ${ce};
`,Jh=v.partial`
  font-family: ${$};
  font-size: ${ye};
  line-height: ${he};
  font-weight: ${ce};
`,Qh=v.partial`
  font-family: ${$};
  font-size: ${ye};
  line-height: ${he};
  font-weight: ${Jo};
`,Zh=v.partial`
  font-family: ${$};
  font-size: ${Ha};
  line-height: ${Ma};
  font-weight: ${ce};
`,eg=v.partial`
  font-family: ${$};
  font-size: ${Ia};
  line-height: ${Ea};
  font-weight: ${ce};
`,tg=v.partial`
  font-family: ${$};
  font-size: ${Yo};
  line-height: ${za};
  font-weight: ${ce};
`,og=v.partial`
  font-family: ${$};
  font-size: ${Da};
  line-height: ${Ra};
  font-weight: ${ce};
`,rg=v.partial`
  font-family: ${$};
  font-size: ${Oa};
  line-height: ${Va};
  font-weight: ${ce};
`;var si=v`
  ${re("inline-flex")}

  :host {
    --_indicator-size: 20px;
    --_placeholder-color: ${St};
    --_initial-display: attr(initial-display raw-string, attr(placeholder raw-string, none));

    box-sizing: border-box;
    color: ${Fe};
    cursor: pointer;
  }

  :host(${ti}) {
    color: var(--_placeholder-color);
  }

  .control {
    --control-border-color: ${Re};
    appearance: none;
    background-color: ${Q};
    border-radius: ${M};
    border: ${L} solid ${ie};
    box-shadow: inset 0 0 0 ${L} var(--control-border-color);
    box-sizing: border-box;
    color: inherit;
    column-gap: ${Z};
    display: inline-grid;
    grid-template-columns: 1fr var(--_indicator-size);
    justify-content: space-between;
    min-width: 160px;
    overflow: hidden;
    padding: ${eo} ${Nt};
    white-space: normal;
    position: relative;
    text-align: start;
    width: 100%;
    z-index: 1;
    ${nr}
  }

  :host([size='small']) .control {
    column-gap: ${Z};
    padding: ${rt} ${de};
    ${ar}
  }

  :host([size='large']) .control {
    column-gap: ${Pt};
    padding: ${to} ${ot};
    ${li}
  }

  /* webkit, firefox */
  :host(:not(:has([slot='control']))) slot[name='control']::before {
    content: var(--_initial-display);
  }
  /* chromium */
  @scope {
    :scope:not(:has([slot='control'])) slot[name='control']::before {
      content: var(--_initial-display);
    }
  }

  :host(:is(:not([value]), [value=''])) slot[name='control']::before {
    color: var(--_placeholder-color);
  }

  ::slotted(:is(input, button)) {
    all: unset;
  }

  slot[name='control']::before,
  ::slotted(:is(input, button)) {
    grid-area: 1 / 1;
  }

  ::slotted(button) {
    cursor: pointer;
  }

  ::slotted(input) {
    cursor: text;
    min-width: 0;
    width: 100%;
  }

  ::slotted(input)::placeholder {
    color: var(--_placeholder-color);
  }

  :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    all: unset;
    align-items: center;
    appearance: none;
    aspect-ratio: 1;
    color: ${Je};
    display: inline-flex;
    grid-area: 1 / 2;
    justify-content: center;
    width: var(--_indicator-size);
  }

  :host([size='small']) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --_indicator-size: 16px;
  }

  :host([size='large']) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --_indicator-size: 24px;
  }

  .control::after,
  .control::before {
    content: '' / '';
    inset: auto 0 0;
    pointer-events: none;
    position: absolute;
  }

  .control::before {
    background-color: ${ve};
    height: ${L};
  }

  .control::after {
    background-color: ${$e};
    height: ${_e};
    scale: 0 1;
    transition: scale ${wt} ${$t};
  }

  /**
  * focus-ring style uses lingering :focus-within selector due to platform limitations
  * TODO: Convert selector to \`:host(:has(:focus-visible)) .control\` when browser support increases
  * ISSUE: https://issues.chromium.org/issues/40062355
  */
  :host(:where(:focus-within)) .control {
    border-radius: ${M};
    box-shadow: inset 0 0 0 1px ${Aa};
    outline: ${_e} solid ${Ve};
  }

  :host(:where(${ei}, :focus-within)) .control::after {
    scale: 1 1;
    transition-duration: ${nt};
    transition-timing-function: ${Ft};
  }

  :host([appearance='transparent']) .control {
    --control-border-color: ${xt};
    background-color: ${G};
    border-radius: ${Xo};
  }

  .control:hover {
    --control-border-color: ${et};
  }

  .control:hover::before {
    background-color: ${Ee};
  }

  .control:hover::after {
    background-color: ${Jt};
  }

  .control:active {
    --control-border-color: ${tt};
  }

  .control:active::before {
    background-color: ${Me};
  }

  .control:active::after {
    background-color: ${Qt};
  }

  :host([appearance='transparent']) .control:is(:hover, :active) {
    --control-border-color: ${xt};
  }

  :host([appearance='transparent']) .control:hover::after {
    background-color: ${$e};
  }

  :host([appearance='filled-darker']) .control {
    background-color: ${dt};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control {
    --control-border-color: ${ie};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control:is(:hover, :active) {
    --control-border-color: ${ie};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control::before {
    background-color: initial;
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control:is(:hover, :active)::after {
    background-color: ${$e};
  }

  :host(${k}),
  :host(${k}) ::slotted(:where(button, input)) {
    cursor: not-allowed;
  }

  :host(${k}) .control::before,
  :host(${k}) .control::after {
    content: none;
  }

  :host(${k}) .control:is(*, :active, :hover),
  :host(${k}) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --control-border-color: ${ae};
    background-color: ${Ze};
    color: ${ne};
  }

  ::slotted(:not([slot]):not([popover])),
  ::slotted([popover]:not(:popover-open)) {
    display: none;
  }

  @supports not (anchor-name: --anchor) {
    :host {
      --listbox-max-height: 50vh;
      --margin-offset: calc(${pe} + (${eo} * 2) + ${L});
    }

    :host([size='small']) {
      --margin-offset: calc(${ue} + (${rt} * 2) + ${L});
    }

    :host([size='large']) {
      --margin-offset: calc(${he} + (${to} * 2) + ${L});
    }
  }

  @media (forced-colors: active) {
    :host(${k}) .control {
      border-color: GrayText;
    }
    :host(${k}) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
      color: GrayText;
    }
  }
`;var Rs=I`
  <svg class="chevron-down-20-regular" aria-hidden="true" slot="indicator" viewBox="0 0 20 20" ${V("indicator")}>
    <path
      d="M15.85 7.65a.5.5 0 0 1 0 .7l-5.46 5.49a.55.55 0 0 1-.78 0L4.15 8.35a.5.5 0 1 1 .7-.7L10 12.8l5.15-5.16a.5.5 0 0 1 .7 0"
      fill="currentColor"
    />
  </svg>
`,ci=I`
  <input
    @input="${(t,e)=>t.inputHandler(e.event)}"
    @change="${(t,e)=>t.changeHandler(e.event)}"
    aria-activedescendant="${t=>t.activeDescendant}"
    aria-controls="${t=>t.listbox?.id??null}"
    aria-labelledby="${t=>t.ariaLabelledBy}"
    aria-expanded="${t=>t.open}"
    aria-haspopup="listbox"
    size="1"
    placeholder="${t=>t.placeholder}"
    role="combobox"
    ?disabled="${t=>t.disabled}"
    value="${t=>t.initialValue}"
    slot="control"
    ${V("control")}
  />
`,di=I`
  <button
    aria-activedescendant="${t=>t.activeDescendant}"
    aria-controls="${t=>t.listbox?.id??null}"
    aria-expanded="${t=>t.open}"
    aria-haspopup="listbox"
    role="combobox"
    ?disabled="${t=>t.disabled}"
    type="button"
    slot="control"
    ${V("control")}
  >
    ${t=>t.displayValue}
  </button>
`;function Vs(t={}){return I`
    <template
      @click="${(e,o)=>e.clickHandler(o.event)}"
      @focusout="${(e,o)=>e.focusoutHandler(o.event)}"
      @keydown="${(e,o)=>e.keydownHandler(o.event)}"
      @mousedown="${(e,o)=>e.mousedownHandler(o.event)}"
    >
      <div class="control">
        <slot name="control" ${V("controlSlot")}></slot>
        <slot name="indicator" ${V("indicatorSlot")}>${je(t.indicator)}</slot>
      </div>
      <slot @slotchange="${(e,o)=>e.slotchangeHandler(o.event)}"></slot>
    </template>
  `}var ui=Vs({indicator:Rs});var pi={name:ii,registry:w.registry,styles:si,template:ui};function Jr(t,e="-listbox"){return t?.nodeType!==Node.ELEMENT_NODE?!1:t.tagName.toLowerCase().endsWith(e)}var hi=`${w.prefix}-listbox`;function We(t,e="-option"){return t?.nodeType!==Node.ELEMENT_NODE?!1:t.tagName.toLowerCase().endsWith(e)}var gi=`${w.prefix}-option`;var fi={ltr:"ltr",rtl:"rtl"},mi=t=>t.closest("[dir]")?.dir==="rtl"?fi.rtl:fi.ltr;function Qr(t){return t.closest("[lang]")?.lang??"en"}function bi(t,e){if("requestIdleCallback"in globalThis)return globalThis.requestIdleCallback(t,e);let o=Date.now();return setTimeout(()=>{t({didTimeout:e?.timeout?Date.now()-o>=e.timeout:!1,timeRemaining:()=>0})},e?.timeout??1)}function no(t,e,o){let r=o?.shallow??!1,n=o?.timeout??50,a=o?.idleCallback??!1,l=`${r?":scope > ":""}:not(:defined)`,s=u=>{if(t.querySelector(l)===null||u&&u.timeRemaining()<=0){a?bi(e,{timeout:n}):e();return}bi(s,{timeout:n})};s()}var _s=0;function xe(t="id-"){let e=`${t}${_s++}`;return document.getElementById(e)?xe(t):e}var E=class t extends Y{static{this.elementIdentity="dropdown"}get activeDescendant(){if(this.open)return this.enabledOptions[this.activeIndex]?.id}activeIndexChanged(e,o){if(typeof o=="number"){let r=this.matches(":has(:focus-visible)")?o:-1;this.enabledOptions.forEach((n,a)=>{n.toggleAttribute("active",a===r)}),this.open&&this.enabledOptions[r]?.scrollIntoView({block:"nearest"})}}controlChanged(e,o){o&&(o.id=o.id||xe("input-"))}disabledChanged(e,o){this.listbox&&C.enqueue(()=>{this.options.forEach(r=>{r.disabled=r.disabledAttribute||this.disabled})})}get displayValue(){if(!this.$fastController.isConnected||!this.control||this.isCombobox&&this.multiple)return z(this.elementInternals,"placeholder-shown",!1),"";this.listFormatter=this.listFormatter??new Intl.ListFormat(Qr(this),{type:"conjunction",style:"narrow"});let e=this.listFormatter.format(this.selectedOptions.map(o=>o.text));return z(this.elementInternals,"placeholder-shown",!e),this.isCombobox?e:e||this.placeholder}listboxChanged(e,o){if(e&&b.getNotifier(this).unsubscribe(e),o){o.dropdown=this,o.popover="manual",o.tabIndex=-1;let r=b.getNotifier(this);if(r.subscribe(o),r.notify("multiple"),C.enqueue(()=>{this.options.forEach(n=>{n.disabled=n.disabledAttribute||this.disabled,n.name=this.name}),this.enabledOptions.filter(n=>n.defaultSelected).forEach((n,a)=>{n.selected=this.multiple||a===0}),this.setValidity()}),Kr){let n=this.style.getPropertyValue("anchor-name")||xe("--dropdown-anchor-");this.style.setProperty("anchor-name",n),this.listbox.style.setProperty("position-anchor",n)}}}multipleChanged(e,o){this.elementInternals.ariaMultiSelectable=o?"true":"false",z(this.elementInternals,"multiple",o),this.value=null}nameChanged(e,o){this.listbox&&C.enqueue(()=>{this.options.forEach(r=>{r.name=o})})}openChanged(e,o){z(this.elementInternals,"open",o),this.elementInternals.ariaExpanded=o?"true":"false",this.activeIndex=this.selectedIndex??-1,Kr||this.anchorPositionFallback(o)}typeChanged(e,o){this.$fastController.isConnected&&this.insertControl()}get enabledOptions(){return this.listbox?.enabledOptions??Array.from(this.querySelectorAll("*")).filter(e=>We(e)&&!e.disabled)}static{this.formAssociated=!0}get freeformOption(){return this.enabledOptions.find(e=>e.freeform)}get isCombobox(){return this.type===rr.combobox}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get options(){return this.listbox?.options??Array.from(this.querySelectorAll("*")).filter(e=>We(e))}get selectedIndex(){return this.enabledOptions.findIndex(e=>e.selected)??-1}get selectedOptions(){return this.listbox?.selectedOptions??[]}get validationMessage(){if(this.elementInternals.validationMessage)return this.elementInternals.validationMessage;if(!this._validationFallbackMessage){let e=document.createElement("input");e.type="radio",e.name="validation-message-fallback",e.required=!0,e.checked=!1,this._validationFallbackMessage=e.validationMessage}return!this.disabled&&this.required&&this.listbox.selectedOptions.length===0?this._validationFallbackMessage:""}get validity(){return this.elementInternals.validity}get value(){return b.notify(this,"value"),this.enabledOptions.find(e=>e.selected)?.value??null}set value(e){this.multiple||(this.selectOption(this.enabledOptions.findIndex(o=>o.value===e)),b.track(this,"value"))}get willValidate(){return this.elementInternals.willValidate}changeHandler(e){if(this===e.target)return!0;let o=this.isCombobox?this.enabledOptions.findIndex(r=>r.text===this.control.value):this.enabledOptions.indexOf(e.target);return this.selectOption(o,!0),!0}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){if(this.disabled)return;let o=e.target;if(this.focus(),(o===this.control||e.composedPath().includes(this.indicator))&&!this.isCombobox)return this.listbox.togglePopover(),!0;if(!this.open)return this.listbox.showPopover(),!0;if(We(o)){if(o.disabled)return;this.selectOption(this.enabledOptions.indexOf(o),!0),this.multiple||(this.isCombobox&&(this.control.value=o.text,this.updateFreeformOption()),this.listbox.hidePopover())}return!0}constructor(){super(),this.activeIndex=0,this.id=xe("dropdown-"),this.required=!1,this.type=rr.dropdown,this.repositionListbox=()=>{this.frameId&&cancelAnimationFrame(this.frameId),this.frameId=requestAnimationFrame(()=>{let e=this.getBoundingClientRect(),o=window.innerWidth-e.right,r=e.left;this.listbox.style.minWidth=`${e.width}px`,this.listbox.style.top=`${e.top}px`,r+e.width>window.innerWidth||mi(this)==="rtl"&&o-e.width>0?(this.listbox.style.right=`${o}px`,this.listbox.style.left="unset"):(this.listbox.style.left=`${r}px`,this.listbox.style.right="unset")})},this.elementInternals=this.attachInternals(),this._insertingControl=!1,this.searchTimeoutMs=500,this.searchString="",this.elementInternals.role="presentation"}filterOptions(e,o=this.enabledOptions){return this.listCollator||(this.listCollator=new Intl.Collator(Qr(this),{usage:"search",sensitivity:"base"})),o.filter(r=>this.listCollator.compare(r.text.substring(0,Math.min(r.text.length,e.length)),e)===0)}focus(e){this.disabled||this.control.focus(e)}focusoutHandler(e){let o=e.relatedTarget;return this.open&&!this.contains(o)&&this.listbox.togglePopover(),!0}formResetCallback(){this.enabledOptions.forEach((e,o)=>{if(this.multiple){e.selected=!!e.defaultSelected;return}if(!e.defaultSelected){e.selected=!1;return}this.selectOption(o)}),this.setValidity()}getEnabledIndexInBounds(e,o=this.enabledOptions.length||0){return o===0?-1:(e+o)%o}inputHandler(e){this.open||this.listbox.showPopover(),this.updateFreeformOption();let o=this.control.value,r=this.enabledOptions.indexOf(this.filterOptions(o)[0]??null);return this.activeIndex=r,!0}insertControl(){if(!this._insertingControl){if(this._insertingControl=!0,this.controlSlot?.assignedNodes().forEach(e=>this.removeChild(e)),this.type===rr.combobox){ci.render(this,this);return}di.render(this,this),this._insertingControl=!1}}handleSearchCharacter(e){let o=this.searchString===e.repeat(this.searchString.length);this.searchString+=e;let r=this.searchString.length>1?this.filterOptions(this.searchString):[],n=!1;if(!r.length&&o&&(r=this.filterOptions(e),n=!0),r.length){let a=this.enabledOptions[this.activeIndex],l=r.indexOf(a),s=n?r[this.getEnabledIndexInBounds(l+1,r.length)]:l>=0?a:r[0];this.activeIndex=this.enabledOptions.indexOf(s)}clearTimeout(this.searchTimeout),this.searchTimeout=setTimeout(()=>{this.searchString="",this.searchTimeout=void 0},this.searchTimeoutMs)}keydownHandler(e){let o=0;switch(e.key){case"ArrowUp":{e.preventDefault(),o=-1;break}case"ArrowDown":{e.preventDefault(),o=1;break}case" ":case"Enter":case"Tab":{if(e.key===" "){if(this.isCombobox)break;e.preventDefault()}if(this.open){if(this.selectOption(this.activeIndex,!0),this.multiple)break;return this.listbox.hidePopover(),e.key==="Tab"}this.listbox.showPopover();break}case"Escape":{this.activeIndex=this.multiple?0:this.selectedIndex,this.listbox.hidePopover();break}}if(!o)return!this.isCombobox&&e.key.length===1&&e.key!==" "&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(this.open||this.listbox.showPopover(),this.handleSearchCharacter(e.key)),!0;if(!this.open){this.listbox.showPopover();return}let r=this.activeIndex;r+=o;let n=this.getEnabledIndexInBounds(r);return n===0&&this.freeformOption?.hidden&&(n=this.getEnabledIndexInBounds(r+o)),this.activeIndex=n,!0}mousedownHandler(e){if(!(this.disabled||e.target===this.control&&!this.isCombobox))return!We(e.target)}reportValidity(){return this.elementInternals.reportValidity()}selectOption(e=this.selectedIndex,o=!1){this.listbox.selectOption(e),this.control&&(this.control.value=this.displayValue),this.setValidity(),this.updateFreeformOption(),o&&this.$emit("change")}setValidity(e,o,r){if(!this.elementInternals)return;if(this.disabled||!this.required){this.elementInternals.setValidity({});return}let n=this.required&&this.listbox.selectedOptions.length===0;this.elementInternals.setValidity({valueMissing:n,...e},o??this.validationMessage,r??this.control)}slotchangeHandler(e){let o=e.target;no(this,()=>{let r=o.assignedElements().find(n=>Jr(n));r&&(this.listbox=r)})}updateFreeformOption(e=this.control.value){if(this.freeformOption){if(e===""||this.filterOptions(e,this.enabledOptions.filter(o=>!o.freeform)).length){this.freeformOption.value="",this.freeformOption.selected=!1,this.freeformOption.hidden=!0;return}this.freeformOption.value=e,this.freeformOption.hidden=!1}}connectedCallback(){super.connectedCallback(),C.enqueue(()=>{this.insertControl()}),Ae(this)}disconnectedCallback(){t.AnchorPositionFallbackObserver?.disconnect(),this.debounceController?.abort(),this.searchTimeout&&(clearTimeout(this.searchTimeout),this.searchTimeout=void 0,this.searchString=""),super.disconnectedCallback()}anchorPositionFallback(e){if(t.AnchorPositionFallbackObserver||(t.AnchorPositionFallbackObserver=new IntersectionObserver(o=>{o.forEach(({boundingClientRect:r,isIntersecting:n,target:a})=>{if(Jr(a)){if(r.bottom>window.innerHeight){z(a.elementInternals,"flip-block",!0);return}r.top<0&&z(a.elementInternals,"flip-block",!1)}})},{threshold:1})),e){this.debounceController=new AbortController,t.AnchorPositionFallbackObserver.observe(this.listbox),window.addEventListener("scroll",this.repositionListbox,{passive:!0,capture:!0,signal:this.debounceController.signal}),window.addEventListener("resize",this.repositionListbox,{passive:!0,signal:this.debounceController.signal}),this.repositionListbox();return}t.AnchorPositionFallbackObserver.unobserve(this.listbox),this.debounceController?.abort(),this.frameId&&(cancelAnimationFrame(this.frameId),this.frameId=void 0)}};d([Co],E.prototype,"activeDescendant",null);d([B],E.prototype,"activeIndex",void 0);d([g({attribute:"aria-labelledby",mode:"fromView"})],E.prototype,"ariaLabelledBy",void 0);d([B],E.prototype,"control",void 0);d([g({mode:"boolean"})],E.prototype,"disabled",void 0);d([Co],E.prototype,"displayValue",null);d([g({attribute:"id"})],E.prototype,"id",void 0);d([B],E.prototype,"indicator",void 0);d([B],E.prototype,"indicatorSlot",void 0);d([g({attribute:"value",mode:"fromView"})],E.prototype,"initialValue",void 0);d([B],E.prototype,"listbox",void 0);d([g({mode:"boolean"})],E.prototype,"multiple",void 0);d([g],E.prototype,"name",void 0);d([B],E.prototype,"open",void 0);d([g],E.prototype,"placeholder",void 0);d([g({mode:"boolean"})],E.prototype,"required",void 0);d([g],E.prototype,"type",void 0);var ir=class extends E{};ir.define(pi);var vi=v`
  ${re("inline-flex")}

  :host {
    background-color: ${Q};
    border-radius: ${M};
    border: ${L} solid ${ie};
    box-shadow: ${_a};
    box-sizing: border-box;
    flex-direction: column;
    margin: 0;
    min-inline-size: 160px;
    padding: ${Se};
    row-gap: ${Z};
    width: auto;
  }

  :host([popover]) {
    inset: unset;
    overflow: auto;
  }

  @supports (anchor-name: --anchor) {
    :host([popover]) {
      position: fixed;
      max-block-size: var(--listbox-max-height, calc(50vh - anchor-size(self-block)));
      min-inline-size: anchor-size(inline);
      inset-block-start: anchor(outside);
      inset-inline-start: anchor(inside);
      position-try-fallbacks: flip-block, flip-inline, flip-inline flip-block;
    }
  }

  @supports not (anchor-name: --anchor) {
    :host([popover]) {
      margin-block-start: var(--margin-offset, 0);
      max-block-size: var(--listbox-max-height, 50vh);
      position: absolute;
    }

    :host([popover]${Za}) {
      margin-block-start: revert;
      translate: 0 -100%;
    }
  }
`;function js(){return I`
    <template
      @beforetoggle="${(t,e)=>t.beforetoggleHandler(e.event)}"
      @click="${(t,e)=>t.clickHandler(e.event)}"
    >
      <slot ${V("defaultSlot")} @slotchange="${(t,e)=>t.slotchangeHandler(e.event)}"></slot>
    </template>
  `}var ki=js();var yi={name:hi,registry:w.registry,styles:vi,template:ki};var Ge=class extends Y{defaultSlotChanged(){this.slotchangeHandler()}multipleChanged(e,o){this.elementInternals.ariaMultiSelectable=o?"true":"false",z(this.elementInternals,"multiple",o),C.enqueue(()=>{this.options.forEach(r=>{r.multiple=!!o})})}optionsChanged(e,o){o?.forEach((r,n)=>{r.elementInternals.ariaPosInSet=`${n+1}`,r.elementInternals.ariaSetSize=`${o.length}`})}beforetoggleHandler(e){if(!this.dropdown)return!0;if(this.dropdown.disabled){this.dropdown.open=!1;return}return this.dropdown.open=e.newState==="open",!0}get enabledOptions(){return this.options?.filter(e=>!e.disabled)??Array.from(this.querySelectorAll("*")).filter(e=>We(e)&&!e.disabled)??[]}get selectedOptions(){return this.options?.filter(e=>e.selected)??[]}clickHandler(e){if(this.dropdown)return!0;let o=e.target;return We(o)&&this.selectOption(this.enabledOptions.indexOf(o)),!0}constructor(){super(),this.elementInternals=this.attachInternals(),this.elementInternals.role="listbox"}connectedCallback(){super.connectedCallback(),no(this,()=>{this.id=this.id||xe("listbox-")},{shallow:!0})}handleChange(e,o){if(o==="multiple"){this.multiple=e.multiple;return}}selectOption(e=this.selectedIndex){let o=this.selectedIndex;if(!this.multiple)this.enabledOptions.forEach((r,n)=>{let a=n===e;r.selected=a,a&&(o=n)});else{let r=this.enabledOptions[e];r&&(r.selected=!r.selected),o=e}this.selectedIndex=o}slotchangeHandler(e){no(this,()=>{if(this.defaultSlot){let o=this.defaultSlot.assignedElements().filter(r=>We(r));this.options=o}})}};d([B],Ge.prototype,"defaultSlot",void 0);d([B],Ge.prototype,"multiple",void 0);d([B],Ge.prototype,"options",void 0);d([B],Ge.prototype,"selectedIndex",void 0);d([B],Ge.prototype,"dropdown",void 0);Ge.define(yi);var Si=v`
  ${re("inline-grid")}

  :host {
    -webkit-tap-highlight-color: transparent;
    ${nr}
    align-items: center;
    background-color: ${Q};
    border-radius: ${M};
    box-sizing: border-box;
    color: ${Kt};
    column-gap: ${Se};
    cursor: pointer;
    grid-template-areas: 'indicator start content';
    grid-template-columns: auto auto 1fr;
    min-height: 32px;
    padding: ${de};
    text-align: start;
  }

  .content {
    grid-area: content;
    line-height: 1;
  }

  ::slotted([slot='start']) {
    grid-area: start;
  }

  :host(:hover) {
    background-color: ${jo};
    color: ${Ro};
  }

  :host(:active) {
    background-color: ${Wo};
    color: ${Vo};
  }

  :host(${k}) {
    background-color: ${Q};
    color: ${ne};
    cursor: default;
  }

  .checkmark-16-filled {
    fill: currentColor;
    width: 16px;
  }

  slot[name='checked-indicator'] > *,
  ::slotted([slot='checked-indicator']) {
    aspect-ratio: 1;
    flex: 0 0 auto;
    grid-area: indicator;
    visibility: hidden;
  }

  :host(${or}) :is(slot[name='checked-indicator'] > *, ::slotted([slot='checked-indicator'])) {
    visibility: visible;
  }

  :host(${ut}) .checkmark-16-filled,
  :host(:not(${ut})) .checkmark-12-regular {
    display: none;
  }

  :host(${ut}) .checkmark-12-regular {
    background-color: ${Q};
    border-radius: ${qo};
    border: ${L} solid ${ve};
    box-sizing: border-box;
    cursor: pointer;
    fill: transparent;
    position: relative;
    visibility: visible;
    width: 16px;
  }

  :host(${ut}${or}) .checkmark-12-regular {
    background-color: ${Yt};
    border-color: ${$e};
    fill: ${Qe};
  }

  :host(${k}${ut}) .checkmark-12-regular {
    border-color: ${ae};
  }

  :host(${k}${ut}${or}) .checkmark-12-regular {
    background-color: ${Ze};
  }

  :host([active]) {
    border: ${_e} solid ${Ve};
  }

  @supports (selector(:host(:has(*)))) {
    :host(:has([slot='start']:not([size='16']))) {
      column-gap: ${de};
    }
  }

  :host(${Qa}) {
    column-gap: ${de};
    grid-template-areas:
      'indicator start content'
      'indicator start description';
  }

  ::slotted([slot='description']) {
    color: ${Je};
    grid-area: description;
    ${ar}
  }

  @media (forced-colors: active) {
    :host(${k}) {
      color: GrayText;
    }
  }
`;var Ws=I.partial(`
  <svg aria-hidden="true" class="checkmark-16-filled" viewBox="0 0 16 16">
    <path
      d="M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032"
    />
  </svg>
  <svg aria-hidden="true" class="checkmark-12-regular" viewBox="0 0 12 12">
    <path
      d="M9.854 3.146a.5.5 0 0 1 0 .708l-4.5 4.5a.5.5 0 0 1-.708 0l-2-2a.5.5 0 1 1 .708-.708L5 7.293l4.146-4.147a.5.5 0 0 1 .708 0"
    />
  </svg>
`);function Gs(t={}){return I`
    <slot name="checked-indicator">${je(t.checkedIndicator)}</slot>
    ${At(t)}
    <div class="content" part="content">
      <slot ${be({property:"freeformOutputs",filter:Or("output")})}></slot>
    </div>
    <div class="description" part="description">
      <slot name="description" ${be("descriptionSlot")}></slot>
    </div>
  `}var xi=Gs({checkedIndicator:Ws});var Bi={name:gi,registry:w.registry,styles:Si,template:xi};var W=class extends Y{currentSelectedChanged(e,o){this.selected=!!o}defaultSelectedChanged(e,o){this.selected=!!o}descriptionSlotChanged(e,o){z(this.elementInternals,"description",!!o?.length)}disabledChanged(e,o){this.elementInternals.ariaDisabled=this.disabled?"true":"false",z(this.elementInternals,"disabled",this.disabled),this.setFormValue(!this.disabled&&this.selected?this.value:null)}disabledAttributeChanged(e,o){this.disabled=!!o}initialValueChanged(e,o){this._value=o}multipleChanged(e,o){z(this.elementInternals,"multiple",o),this.selected=!1}get form(){return this.elementInternals.form}static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get selected(){return b.track(this,"selected"),!!this.currentSelected}set selected(e){this.currentSelected=e,C.enqueue(()=>{this.elementInternals&&(this.setFormValue(e?this.value:null),this.elementInternals.ariaSelected=e?"true":"false",z(this.elementInternals,"selected",e))}),b.notify(this,"selected")}get text(){return this.freeform?this.value.replace(/\s+/g," ").trim():(this.textAttribute??this.textContent)?.replace(/\s+/g," ").trim()??""}get value(){return b.track(this,"value"),this._value??this.text}set value(e){this._value=e,this.$fastController.isConnected&&(this.setFormValue(this.selected?e:null),this.freeformOutputs?.forEach(o=>{o.value=e}),b.notify(this,"value"))}connectedCallback(){super.connectedCallback(),this.freeform&&(this.value="",this.hidden=!0,this.selected=!1)}constructor(){super(),this.id=xe("option-"),this.initialValue="",this.multiple=!1,this.elementInternals=this.attachInternals(),this._value=this.initialValue,this.elementInternals.role="option"}setFormValue(e,o){if(this.disabled){this.elementInternals.setFormValue(null);return}this.elementInternals.setFormValue(e,e??o)}toggleSelected(e=!this.selected){this.selected=e}};d([g({attribute:"current-selected",mode:"boolean"})],W.prototype,"currentSelected",void 0);d([g({attribute:"selected",mode:"boolean"})],W.prototype,"defaultSelected",void 0);d([B],W.prototype,"descriptionSlot",void 0);d([B],W.prototype,"disabled",void 0);d([g({attribute:"disabled",mode:"boolean"})],W.prototype,"disabledAttribute",void 0);d([g({attribute:"form"})],W.prototype,"formAttribute",void 0);d([g({mode:"boolean"})],W.prototype,"freeform",void 0);d([g({attribute:"id"})],W.prototype,"id",void 0);d([g({attribute:"value",mode:"fromView"})],W.prototype,"initialValue",void 0);d([B],W.prototype,"multiple",void 0);d([g],W.prototype,"name",void 0);d([B],W.prototype,"start",void 0);d([g({attribute:"text",mode:"fromView"})],W.prototype,"textAttribute",void 0);W.define(Bi);var Pi=`${w.prefix}-switch`;var Ni=v`
  ${re("inline-flex")}

  :host {
    box-sizing: border-box;
    align-items: center;
    flex-direction: row;
    outline: none;
    user-select: none;
    contain: content;
    padding: 0 ${Z};
    width: 40px;
    height: 20px;
    background-color: ${G};
    border: 1px solid ${ve};
    border-radius: ${Uo};
  }

  :host(:enabled) {
    cursor: pointer;
  }

  :host(:hover) {
    background: none;
    border-color: ${Ee};
  }
  :host(:active) {
    border-color: ${Me};
  }
  :host(${k}),
  :host([readonly]) {
    border: 1px solid ${ae};
    background-color: none;
    pointer: default;
  }
  :host(${q}) {
    background: ${Yt};
    border-color: ${Yt};
  }
  :host(${q}:hover) {
    background: ${Jt};
    border-color: ${Jt};
  }
  :host(${q}:active) {
    background: ${Qt};
    border-color: ${Qt};
  }
  :host(${q}${k}) {
    background: ${Ze};
    border-color: ${ae};
  }
  .checked-indicator {
    height: 14px;
    width: 14px;
    border-radius: 50%;
    margin-inline-start: 0;
    background-color: ${Je};
    transition-duration: ${nt};
    transition-timing-function: ${Zo};
    transition-property: margin-inline-start;
  }
  :host(${q}) .checked-indicator {
    background-color: ${Qe};
    margin-inline-start: calc(100% - 14px);
  }
  :host(${q}:hover) .checked-indicator {
    background: ${Sa};
  }
  :host(${q}:active) .checked-indicator {
    background: ${xa};
  }
  :host(:hover) .checked-indicator {
    background-color: ${ka};
  }
  :host(:active) .checked-indicator {
    background-color: ${ya};
  }
  :host(${k}) .checked-indicator,
  :host([readonly]) .checked-indicator {
    background: ${ne};
  }
  :host(${q}${k}) .checked-indicator {
    background: ${ne};
  }

  :host(:focus-visible) {
    outline: none;
  }

  :host(:not([slot='input']):focus-visible) {
    border-color: ${ie};
    outline: ${_e} solid ${ie};
    outline-offset: 1px;
    box-shadow: ${Qo}, 0 0 0 2px ${Ve};
  }

  @media (forced-colors: active) {
    :host {
      border-color: InactiveBorder;
    }
    :host(${q}),
    :host(${q}:active),
    :host(${q}:hover) {
      background: Highlight;
      border-color: Highlight;
    }
    .checked-indicator,
    :host(:hover) .checked-indicator,
    :host(:active) .checked-indicator {
      background-color: CanvasText;
    }
    :host(${q}) .checked-indicator,
    :host(${q}:hover) .checked-indicator,
    :host(${q}:active) .checked-indicator {
      background-color: HighlightText;
    }
    :host(${k}) .checked-indicator,
    :host(${q}${k}) .checked-indicator {
      background-color: GrayText;
    }
  }
`;function Xs(t={}){return I`
    <template
      @click="${(e,o)=>e.clickHandler(o.event)}"
      @input="${(e,o)=>e.inputHandler(o.event)}"
      @keydown="${(e,o)=>e.keydownHandler(o.event)}"
      @keyup="${(e,o)=>e.keyupHandler(o.event)}"
    >
      <slot name="switch">${je(t.switch)}</slot>
    </template>
  `}var wi=Xs({switch:'<span class="checked-indicator" part="checked-indicator"></span>'});var Fi={name:Pi,registry:w.registry,styles:Ni,template:wi};var Be=class extends Y{constructor(){super(...arguments),this.initialValue="on",this._keydownPressed=!1,this.dirtyChecked=!1,this.elementInternals=this.attachInternals(),this._validationFallbackMessage="",this._value=this.initialValue}get checked(){return b.track(this,"checked"),!!this._checked}set checked(e){this._checked=e,this.setFormValue(e?this.value:null),this.setValidity(),this.setAriaChecked(),z(this.elementInternals,"checked",e),b.notify(this,"checked")}disabledChanged(e,o){this.disabled?this.removeAttribute("tabindex"):this.tabIndex=Number(this.getAttribute("tabindex")??0)<0?-1:0,this.elementInternals.ariaDisabled=this.disabled?"true":"false",z(this.elementInternals,"disabled",this.disabled)}disabledAttributeChanged(e,o){this.disabled=!!o}initialCheckedChanged(e,o){this.dirtyChecked||(this.checked=!!o)}initialValueChanged(e,o){this._value=o}requiredChanged(e,o){this.elementInternals&&(this.setValidity(),this.elementInternals.ariaRequired=this.required?"true":"false")}get form(){return this.elementInternals.form}static{this.formAssociated=!0}get labels(){return Object.freeze(Array.from(this.elementInternals.labels))}get validationMessage(){if(this.elementInternals?.validationMessage)return this.elementInternals.validationMessage;if(!this._validationFallbackMessage){let e=document.createElement("input");e.type="checkbox",e.required=!0,e.checked=!1,this._validationFallbackMessage=e.validationMessage}return this._validationFallbackMessage}get validity(){return this.elementInternals.validity}get value(){return b.track(this,"value"),this._value}set value(e){this._value=e,this.elementInternals&&(this.setFormValue(e),this.setValidity()),b.notify(this,"value")}get willValidate(){return this.elementInternals.willValidate}checkValidity(){return this.elementInternals.checkValidity()}clickHandler(e){if(this.disabled)return;this.dirtyChecked=!0;let o=this.checked;return this.toggleChecked(),o!==this.checked&&(this.$emit("change"),this.$emit("input")),!0}connectedCallback(){super.connectedCallback(),this.disabled=!!this.disabledAttribute,this.setAriaChecked(),this.setValidity(),Ae(this)}inputHandler(e){return this.setFormValue(this.value),this.setValidity(),!0}keydownHandler(e){if(e.key!==" ")return!0;this._keydownPressed=!0}keyupHandler(e){if(!this._keydownPressed||e.key!==" ")return!0;this._keydownPressed=!1,this.click()}formResetCallback(){this.checked=this.initialChecked??!1,this.dirtyChecked=!1,this.setValidity()}reportValidity(){return this.elementInternals.reportValidity()}setAriaChecked(e=this.checked){this.elementInternals&&(this.elementInternals.ariaChecked=e?"true":"false")}setFormValue(e,o){this.elementInternals?.setFormValue(e,e??o)}setCustomValidity(e){this.elementInternals.setValidity({customError:!0},e),this.setValidity()}setValidity(e,o,r){if(this.elementInternals){if(this.disabled||!this.required){this.elementInternals.setValidity({});return}this.elementInternals.setValidity({valueMissing:!!this.required&&!this.checked,...e},o??this.validationMessage,r)}}toggleChecked(e=!this.checked){this.checked=e}};d([B],Be.prototype,"disabled",void 0);d([g({attribute:"disabled",mode:"boolean"})],Be.prototype,"disabledAttribute",void 0);d([g({attribute:"form"})],Be.prototype,"formAttribute",void 0);d([g({attribute:"checked",mode:"boolean"})],Be.prototype,"initialChecked",void 0);d([g({attribute:"value",mode:"fromView"})],Be.prototype,"initialValue",void 0);d([g],Be.prototype,"name",void 0);d([g({mode:"boolean"})],Be.prototype,"required",void 0);var lr=class extends Be{constructor(){super(),this.elementInternals.role="switch"}};lr.define(Fi);var $i={outline:"outline",filledLighter:"filled-lighter",filledDarker:"filled-darker"},im=[$i.filledLighter,$i.filledDarker];var Ti=`${w.prefix}-textarea`;var Ai=v`
  ${re("inline-block")}

  :host {
    /* typography */
    --font-size: ${ke};
    --line-height: ${pe};

    /* layout */
    --padding-inline: ${Nt};
    --padding-block: ${eo};
    --min-block-size: 52px;
    --block-size: var(--min-block-size);
    --inline-size: 18rem;
    --border-width: ${L};
    --control-padding-inline: ${Z};

    /* colors */
    --color: ${Fe};
    --background-color: ${Q};
    --border-color: ${Re};
    --border-block-end-color: ${ve};
    --placeholder-color: ${St};
    --focus-indicator-color: ${$e};

    /* elevations */
    --box-shadow: none;

    /* others */
    --contain-size: size;
    --resize: none;

    color: var(--color);
    font-family: ${$};
    font-size: var(--font-size);
    font-weight: ${le};
    line-height: var(--line-height);
    position: relative;
  }

  :host(:hover) {
    --border-color: ${et};
    --border-block-end-color: ${Ee};
  }

  :host(:active) {
    --border-color: ${tt};
    --border-block-end-color: ${Me};
  }

  :host(:focus-within) {
    outline: none;
  }

  :host([block]:not([hidden])) {
    display: block;
  }

  :host([size='small']) {
    --font-size: ${Te};
    --line-height: ${ue};
    --min-block-size: 40px;
    --padding-block: ${rt};
    --padding-inline: ${de};
    --control-padding-inline: ${Z};
  }

  :host([size='large']) {
    --font-size: ${ye};
    --line-height: ${he};
    --min-block-size: 64px;
    --padding-block: ${to};
    --padding-inline: ${ot};
    --control-padding-inline: ${de};
  }

  :host([resize='both']:not(${k})) {
    --resize: both;
  }

  :host([resize='horizontal']:not(${k})) {
    --resize: horizontal;
  }

  :host([resize='vertical']:not(${k})) {
    --resize: vertical;
  }

  :host([auto-resize]) {
    --block-size: auto;
    --contain-size: inline-size;
  }

  :host([appearance='filled-darker']) {
    --background-color: ${dt};
    --border-color: var(--background-color);
    --border-block-end-color: var(--border-color);
  }

  :host([appearance='filled-lighter']) {
    --border-color: var(--background-color);
    --border-block-end-color: var(--border-color);
  }

  :host([appearance='filled-darker'][display-shadow]),
  :host([appearance='filled-lighter'][display-shadow]) {
    --box-shadow: ${Bt};
  }

  :host(${oi}) {
    --border-color: ${Zt};
    --border-block-end-color: ${Zt};
  }

  :host(${k}) {
    --color: ${ne};
    --background-color: ${G};
    --border-color: ${ae};
    --border-block-end-color: var(--border-color);
    --box-shadow: none;
    --placeholder-color: ${ne};

    cursor: no-drop;
    user-select: none;
  }

  .root {
    background-color: var(--background-color);
    border: var(--border-width) solid var(--border-color);
    border-block-end-color: var(--border-block-end-color);
    border-radius: ${M};
    box-sizing: border-box;
    box-shadow: var(--box-shadow);
    contain: paint layout style var(--contain-size);
    display: grid;
    grid-template: 1fr / 1fr;
    inline-size: var(--inline-size);
    min-block-size: var(--min-block-size);
    block-size: var(--block-size);
    overflow: hidden;
    padding: var(--padding-block) var(--padding-inline);
    position: relative;
    resize: var(--resize);
  }

  :host([block]) .root {
    inline-size: auto;
  }

  .root::after {
    border-bottom: 2px solid var(--focus-indicator-color);
    border-radius: 0 0 ${M} ${M};
    box-sizing: border-box;
    clip-path: inset(calc(100% - 2px) 1px 0px);
    content: '';
    height: max(2px, ${M});
    inset: auto -1px 0;
    position: absolute;
    transform: scaleX(0);
    transition-delay: ${Ft};
    transition-duration: ${wt};
    transition-property: transform;
  }

  :host(:focus-within) .root::after {
    transform: scaleX(1);
    transition-property: transform;
    transition-duration: ${nt};
    transition-delay: ${$t};
  }

  :host([readonly]) .root::after,
  :host(${k}) .root::after {
    content: none;
  }

  label {
    color: var(--color);
    display: flex;
    inline-size: fit-content;
    padding-block-end: ${rt};
    padding-inline-end: ${Se};
  }

  :host(:empty) label,
  label[hidden] {
    display: none;
  }

  .auto-sizer,
  .control {
    box-sizing: border-box;
    font: inherit;
    grid-column: 1 / -1;
    grid-row: 1 / -1;
    letter-space: inherit;
    padding: 0 var(--control-padding-inline);
  }

  .auto-sizer {
    display: none;
    padding-block-end: 2px; /* avoid scroll bar in Firefox */
    pointer-events: none;
    visibility: hidden;
    white-space: pre-wrap;
  }

  :host([auto-resize]) .auto-sizer {
    display: block;
  }

  .control {
    appearance: none;
    background-color: transparent;
    border: 0;
    color: inherit;
    field-sizing: content;
    max-block-size: 100%;
    outline: 0;
    overflow: auto;
    resize: none;
    text-align: inherit;
  }

  .control:disabled {
    cursor: inherit;
  }

  .control::placeholder {
    color: var(--placeholder-color);
  }

  ::selection {
    color: ${Qe};
    background-color: ${Go};
  }

  @media (forced-colors: active) {
    :host {
      --border-color: FieldText;
      --border-block-end-color: FieldText;
      --focus-indicator-color: Highlight;
      --placeholder-color: FieldText;
    }

    :host(:hover),
    :host(:active),
    :host(:focus-within) {
      --border-color: Highlight;
      --border-block-end-color: Highlight;
    }

    :host(${k}) {
      --color: GrayText;
      --border-color: GrayText;
      --border-block-end-color: GrayText;
      --placeholder-color: GrayText;
    }
  }
`;function qs(){return I`
    <template>
      <label ${V("labelEl")} for="control" part="label">
        <slot name="label" ${be("labelSlottedNodes")}></slot>
      </label>
      <div class="root" part="root" ${V("rootEl")}>
        <textarea
          ${V("controlEl")}
          id="control"
          class="control"
          part="control"
          ?required="${t=>t.required}"
          ?disabled="${t=>t.disabled}"
          ?readonly="${t=>t.readOnly}"
          ?spellcheck="${t=>t.spellcheck}"
          autocomplete="${t=>t.autocomplete}"
          maxlength="${t=>t.maxLength}"
          minlength="${t=>t.minLength}"
          placeholder="${t=>t.placeholder}"
          @change="${t=>t.handleControlChange()}"
          @select="${t=>t.handleControlSelect()}"
          @input="${t=>t.handleControlInput()}"
        ></textarea>
      </div>
      <div hidden>
        <slot ${be("defaultSlottedNodes")}></slot>
      </div>
    </template>
  `}var Ci=qs();var Ii={name:Ti,registry:w.registry,shadowOptions:{delegatesFocus:!0},styles:Ai,template:Ci};var Hi=t=>t.nodeType!==Node.TEXT_NODE||!!t.nodeValue?.trim().length;var _=class extends Y{static{this.formAssociated=!0}controlElChanged(){this.controlElAttrObserver=new MutationObserver(()=>{this.setValidity()}),this.controlElAttrObserver.observe(this.controlEl,{attributes:!0,attributeFilter:["disabled","required","readonly","maxlength","minlength"]}),this.controlEl.addEventListener("input",()=>this.userInteracted=!0,{once:!0})}defaultSlottedNodesChanged(){C.enqueue(()=>{let e=this.getContent();this.defaultValue=e,this.value=e})}labelSlottedNodesChanged(){this.filteredLabelSlottedNodes=this.labelSlottedNodes.filter(Hi),this.labelEl&&(this.labelEl.hidden=!this.filteredLabelSlottedNodes.length),this.filteredLabelSlottedNodes.forEach(e=>{e.toggleAttribute("disabled",this.disabled),e.required=this.required})}autoResizeChanged(){this.maybeCreateAutoSizerEl(),z(this.elementInternals,"auto-resize",this.autoResize)}disabledChanged(){this.setDisabledSideEffect(this.disabled)}get form(){return this.elementInternals.form}get labels(){return this.elementInternals.labels}readOnlyChanged(){this.elementInternals&&(this.elementInternals.ariaReadOnly=`${!!this.readOnly}`,this.setValidity())}requiredChanged(){this.elementInternals.ariaRequired=`${!!this.required}`,this.filteredLabelSlottedNodes?.length&&this.filteredLabelSlottedNodes.forEach(e=>e.required=this.required)}get textLength(){return this.controlEl.textLength}get type(){return"textarea"}get validity(){return this.elementInternals.validity}get validationMessage(){return this.elementInternals.validationMessage||this.controlEl.validationMessage}get willValidate(){return this.elementInternals.willValidate}get defaultValue(){return this.controlEl?.defaultValue??this.preConnectControlEl.defaultValue}set defaultValue(e){let o=this.controlEl??this.preConnectControlEl;o.defaultValue=e,this.controlEl&&!this.userInteracted&&(this.controlEl.value=e)}get value(){return this.controlEl?.value??this.preConnectControlEl.value}set value(e){let o=this.controlEl??this.preConnectControlEl;o.value=e,this.setFormValue(e),this.setValidity()}constructor(){super(),this.elementInternals=this.attachInternals(),this.filteredLabelSlottedNodes=[],this.labelSlottedNodes=[],this.userInteracted=!1,this.preConnectControlEl=document.createElement("textarea"),this.autoResize=!1,this.disabled=!1,this.readOnly=!1,this.required=!1,this.spellcheck=!1}connectedCallback(){super.connectedCallback(),requestAnimationFrame(()=>{if(!this.$fastController.isConnected)return;let e=this.preConnectControlEl,o=this.getContent();this.defaultValue=o||e?.defaultValue||"",this.value=e?.value||this.defaultValue,this.setFormValue(this.value),this.setValidity(),this.preConnectControlEl=null,this.maybeCreateAutoSizerEl(),Ae(this)})}disconnectedCallback(){super.disconnectedCallback(),this.autoSizerObserver?.disconnect(),this.controlElAttrObserver?.disconnect()}formResetCallback(){this.value=this.defaultValue}formDisabledCallback(e){this.setDisabledSideEffect(e),this.setValidity()}setFormValue(e,o){this.elementInternals.setFormValue(e,e??o)}checkValidity(){return this.elementInternals.checkValidity()}reportValidity(){return this.elementInternals.reportValidity()}setCustomValidity(e){this.elementInternals?.setValidity({customError:!!e},e?e.toString():void 0),this.reportValidity()}setValidity(e,o,r){this.elementInternals&&(this.disabled||this.readOnly?this.elementInternals.setValidity({}):this.elementInternals.setValidity(e??this.controlEl?.validity,o??this.controlEl?.validationMessage,r??this.controlEl),this.userInteracted&&this.toggleUserValidityState())}select(){this.controlEl.select()}getContent(){return this.defaultSlottedNodes?.map(e=>{switch(e.nodeType){case Node.ELEMENT_NODE:return e.outerHTML;case Node.TEXT_NODE:return e.textContent.trim();default:return""}}).join("")||""}setDisabledSideEffect(e){this.elementInternals.ariaDisabled=`${e}`,this.controlEl&&(this.controlEl.disabled=e),this.filteredLabelSlottedNodes?.length&&this.filteredLabelSlottedNodes.forEach(o=>o.toggleAttribute("disabled",this.disabled))}toggleUserValidityState(){z(this.elementInternals,"user-invalid",!this.validity.valid),z(this.elementInternals,"user-valid",this.validity.valid)}maybeCreateAutoSizerEl(){if(!CSS.supports("field-sizing: content")){if(!this.autoResize){this.autoSizerEl?.remove(),this.autoSizerObserver?.disconnect();return}this.autoSizerEl||(this.autoSizerEl=document.createElement("div"),this.autoSizerEl.classList.add("auto-sizer"),this.autoSizerEl.ariaHidden="true"),this.rootEl?.prepend(this.autoSizerEl),this.autoSizerObserver||(this.autoSizerObserver=new ResizeObserver((e,o)=>{let r=window.getComputedStyle(this).writingMode.startsWith("horizontal")?"height":"width";this.style.getPropertyValue(r)!==""&&(this.autoSizerEl?.remove(),o.disconnect())})),this.autoSizerObserver.observe(this)}}handleControlInput(){this.autoResize&&this.autoSizerEl&&(this.autoSizerEl.textContent=this.value+" "),this.setFormValue(this.value),this.setValidity()}handleControlChange(){this.toggleUserValidityState(),this.$emit("change")}handleControlSelect(){this.$emit("select")}};d([B],_.prototype,"controlEl",void 0);d([B],_.prototype,"defaultSlottedNodes",void 0);d([B],_.prototype,"labelSlottedNodes",void 0);d([g],_.prototype,"autocomplete",void 0);d([g({attribute:"auto-resize",mode:"boolean"})],_.prototype,"autoResize",void 0);d([g({attribute:"dirname"})],_.prototype,"dirName",void 0);d([g({mode:"boolean"})],_.prototype,"disabled",void 0);d([g({attribute:"form"})],_.prototype,"initialForm",void 0);d([g({attribute:"maxlength",converter:Ke})],_.prototype,"maxLength",void 0);d([g({attribute:"minlength",converter:Ke})],_.prototype,"minLength",void 0);d([g],_.prototype,"name",void 0);d([g],_.prototype,"placeholder",void 0);d([g({attribute:"readonly",mode:"boolean"})],_.prototype,"readOnly",void 0);d([g({mode:"boolean"})],_.prototype,"required",void 0);d([g({mode:"boolean"})],_.prototype,"spellcheck",void 0);var ao=class extends _{labelSlottedNodesChanged(){super.labelSlottedNodesChanged(),this.labelSlottedNodes.forEach(e=>{this.size?e.setAttribute("size",this.size):e.removeAttribute("size")})}handleChange(e,o){o==="size"&&this.labelSlottedNodes.forEach(r=>{this.size?r.setAttribute("size",this.size):r.removeAttribute("size")})}connectedCallback(){super.connectedCallback(),b.getNotifier(this).subscribe(this,"size")}disconnectedCallback(){super.disconnectedCallback(),b.getNotifier(this).unsubscribe(this,"size")}};d([g],ao.prototype,"size",void 0);ao.define(Ii);var Us="adoptedStyleSheets"in document,Ks="CSSScopeRule"in window,Zr=new Map,en=new Map,lo=new Map,tn=new Map,io=new CSSStyleSheet;function sr(t,e=document){if(!(!e||!ec(e))){if(!Us||e instanceof HTMLElement&&!e.shadowRoot&&!Ks){let o=e===document?document.documentElement:e;ac(t,o);return}[document,document.documentElement,document.body].includes(e)?tc(t):oc(t,e)}}var Ys=/^[a-zA-Z_-][a-zA-Z0-9_-]*$/;function Js(t){return Ys.test(t)?t:""}var Qs=/(;|{|}|\/\*|\*\/|@import|url\s*\(|expression\s*\(|javascript:)/i;function Zs(t){return Qs.test(t)?"":t}function on(t){return Zr.has(t)||Zr.set(t,Object.keys(t).reduce((e,o)=>{let r=Js(o),n=Zs(t[o].toString());return r&&n?`${e}--${r}:${n};`:e},"")),Zr.get(t)}function ec(t){return[document,document.documentElement].includes(t)||t instanceof HTMLElement&&!!t.closest("body")}function tc(t){if(t===null){document.adoptedStyleSheets.includes(io)&&io.replaceSync("");return}io.replaceSync(`
    html {
      ${on(t)}
    }
  `),document.adoptedStyleSheets.includes(io)||document.adoptedStyleSheets.push(io)}function oc(t,e){if(t===null){e.shadowRoot&&lo.has(e)?lo.get(e).replaceSync(""):(delete e.dataset.fluentTheme,Di(e));return}e.shadowRoot?rc(e).replaceSync(`
      :host {
        ${on(t)}
      }
    `):(e.dataset.fluentTheme=nc(t),Di(e))}function rc(t){if(!lo.has(t)){let e=new CSSStyleSheet;lo.set(t,e),t.shadowRoot?.adoptedStyleSheets.push(e)}return lo.get(t)}function nc(t){if(!en.has(t)){let e=xe("fluent-theme-"),o=new CSSStyleSheet;en.set(t,e),o.replaceSync(`
      @scope ([data-fluent-theme="${e}"]) {
        :scope {
          ${on(t)}
        }
      }
    `),document.adoptedStyleSheets.push(o)}return en.get(t)}function ac(t,e){let o;if(t===null){if(!tn.has(e))return;o=tn.get(e)}else tn.set(e,t),o=t;for(let[r,n]of Object.entries(o))t===null?e.style.removeProperty(`--${r}`):e.style.setProperty(`--${r}`,n.toString())}var{userAgent:ic}=navigator,lc=/\bAppleWebKit\/[\d+\.]+\b/.test(ic);function Di(t){if(!lc)return;let e="visibility",o="hidden",r=t.style.getPropertyValue(e);t.style.setProperty(e,o),C.process(),t.style.setProperty(e,r)}var i={2:"#050505",4:"#0a0a0a",6:"#0f0f0f",8:"#141414",10:"#1a1a1a",12:"#1f1f1f",14:"#242424",16:"#292929",18:"#2e2e2e",20:"#333333",22:"#383838",24:"#3d3d3d",26:"#424242",28:"#474747",30:"#4d4d4d",32:"#525252",34:"#575757",36:"#5c5c5c",38:"#616161",40:"#666666",42:"#6b6b6b",44:"#707070",46:"#757575",48:"#7a7a7a",50:"#808080",52:"#858585",54:"#8a8a8a",56:"#8f8f8f",58:"#949494",60:"#999999",62:"#9e9e9e",64:"#a3a3a3",66:"#a8a8a8",68:"#adadad",70:"#b3b3b3",72:"#b8b8b8",74:"#bdbdbd",76:"#c2c2c2",78:"#c7c7c7",80:"#cccccc",82:"#d1d1d1",84:"#d6d6d6",86:"#dbdbdb",88:"#e0e0e0",90:"#e6e6e6",92:"#ebebeb",94:"#f0f0f0",96:"#f5f5f5",98:"#fafafa",99:"#fcfcfc"},j={5:"rgba(255, 255, 255, 0.05)",10:"rgba(255, 255, 255, 0.1)",20:"rgba(255, 255, 255, 0.2)",30:"rgba(255, 255, 255, 0.3)",40:"rgba(255, 255, 255, 0.4)",50:"rgba(255, 255, 255, 0.5)",60:"rgba(255, 255, 255, 0.6)",70:"rgba(255, 255, 255, 0.7)",80:"rgba(255, 255, 255, 0.8)",90:"rgba(255, 255, 255, 0.9)"},se={5:"rgba(0, 0, 0, 0.05)",10:"rgba(0, 0, 0, 0.1)",20:"rgba(0, 0, 0, 0.2)",30:"rgba(0, 0, 0, 0.3)",40:"rgba(0, 0, 0, 0.4)",50:"rgba(0, 0, 0, 0.5)",60:"rgba(0, 0, 0, 0.6)",70:"rgba(0, 0, 0, 0.7)",80:"rgba(0, 0, 0, 0.8)",90:"rgba(0, 0, 0, 0.9)"},Oi={5:"rgba(26, 26, 26, 0.05)",10:"rgba(26, 26, 26, 0.1)",20:"rgba(26, 26, 26, 0.2)",30:"rgba(26, 26, 26, 0.3)",40:"rgba(26, 26, 26, 0.4)",50:"rgba(26, 26, 26, 0.5)",60:"rgba(26, 26, 26, 0.6)",70:"rgba(26, 26, 26, 0.7)",80:"rgba(26, 26, 26, 0.8)",90:"rgba(26, 26, 26, 0.9)"},Li={5:"rgba(31, 31, 31, 0.05)",10:"rgba(31, 31, 31, 0.1)",20:"rgba(31, 31, 31, 0.2)",30:"rgba(31, 31, 31, 0.3)",40:"rgba(31, 31, 31, 0.4)",50:"rgba(31, 31, 31, 0.5)",60:"rgba(31, 31, 31, 0.6)",70:"rgba(31, 31, 31, 0.7)",80:"rgba(31, 31, 31, 0.8)",90:"rgba(31, 31, 31, 0.9)"},rn={5:"rgba(36, 36, 36, 0.05)",10:"rgba(36, 36, 36, 0.1)",20:"rgba(36, 36, 36, 0.2)",30:"rgba(36, 36, 36, 0.3)",40:"rgba(36, 36, 36, 0.4)",50:"rgba(36, 36, 36, 0.5)",60:"rgba(36, 36, 36, 0.6)",70:"rgba(36, 36, 36, 0.7)",80:"rgba(36, 36, 36, 0.8)",90:"rgba(36, 36, 36, 0.9)"},f="#ffffff",Ct="#000000";var zi={shade50:"#130204",shade40:"#230308",shade30:"#420610",shade20:"#590815",shade10:"#690a19",primary:"#750b1c",tint10:"#861b2c",tint20:"#962f3f",tint30:"#ac4f5e",tint40:"#d69ca5",tint50:"#e9c7cd",tint60:"#f9f0f2"};var nn={shade50:"#200205",shade40:"#3b0509",shade30:"#6e0811",shade20:"#960b18",shade10:"#b10e1c",primary:"#c50f1f",tint10:"#cc2635",tint20:"#d33f4c",tint30:"#dc626d",tint40:"#eeacb2",tint50:"#f6d1d5",tint60:"#fdf3f4"},Ei={shade50:"#210809",shade40:"#3f1011",shade30:"#751d1f",shade20:"#9f282b",shade10:"#bc2f32",primary:"#d13438",tint10:"#d7494c",tint20:"#dc5e62",tint30:"#e37d80",tint40:"#f1bbbc",tint50:"#f8dadb",tint60:"#fdf6f6"},Mi={shade50:"#230900",shade40:"#411200",shade30:"#7a2101",shade20:"#a62d01",shade10:"#c43501",primary:"#da3b01",tint10:"#de501c",tint20:"#e36537",tint30:"#e9835e",tint40:"#f4bfab",tint50:"#f9dcd1",tint60:"#fdf6f3"};var Ri={shade50:"#200d03",shade40:"#3d1805",shade30:"#712d09",shade20:"#9a3d0c",shade10:"#b6480e",primary:"#ca5010",tint10:"#d06228",tint20:"#d77440",tint30:"#df8e64",tint40:"#efc4ad",tint50:"#f7dfd2",tint60:"#fdf7f4"},Vi={shade50:"#271002",shade40:"#4a1e04",shade30:"#8a3707",shade20:"#bc4b09",shade10:"#de590b",primary:"#f7630c",tint10:"#f87528",tint20:"#f98845",tint30:"#faa06b",tint40:"#fdcfb4",tint50:"#fee5d7",tint60:"#fff9f5"},_i={shade50:"#291600",shade40:"#4d2a00",shade30:"#8f4e00",shade20:"#c26a00",shade10:"#e67e00",primary:"#ff8c00",tint10:"#ff9a1f",tint20:"#ffa83d",tint30:"#ffba66",tint40:"#ffddb3",tint50:"#ffedd6",tint60:"#fffaf5"},ji={shade50:"#251a00",shade40:"#463100",shade30:"#835b00",shade20:"#b27c00",shade10:"#d39300",primary:"#eaa300",tint10:"#edad1c",tint20:"#efb839",tint30:"#f2c661",tint40:"#f9e2ae",tint50:"#fcefd3",tint60:"#fefbf4"},Wi={shade50:"#282400",shade40:"#4c4400",shade30:"#817400",shade20:"#c0ad00",shade10:"#e4cc00",primary:"#fde300",tint10:"#fde61e",tint20:"#fdea3d",tint30:"#feee66",tint40:"#fef7b2",tint50:"#fffad6",tint60:"#fffef5"},Gi={shade50:"#1f1900",shade40:"#3a2f00",shade30:"#6c5700",shade20:"#937700",shade10:"#ae8c00",primary:"#c19c00",tint10:"#c8a718",tint20:"#d0b232",tint30:"#dac157",tint40:"#ecdfa5",tint50:"#f5eece",tint60:"#fdfbf2"},Xi={shade50:"#181202",shade40:"#2e2103",shade30:"#553e06",shade20:"#745408",shade10:"#89640a",primary:"#986f0b",tint10:"#a47d1e",tint20:"#b18c34",tint30:"#c1a256",tint40:"#e0cea2",tint50:"#efe4cb",tint60:"#fbf8f2"},qi={shade50:"#170e07",shade40:"#2b1a0e",shade30:"#50301a",shade20:"#6c4123",shade10:"#804d29",primary:"#8e562e",tint10:"#9c663f",tint20:"#a97652",tint30:"#bb8f6f",tint40:"#ddc3b0",tint50:"#edded3",tint60:"#faf7f4"};var Ui={shade50:"#0c1501",shade40:"#162702",shade30:"#294903",shade20:"#376304",shade10:"#427505",primary:"#498205",tint10:"#599116",tint20:"#6ba02b",tint30:"#85b44c",tint40:"#bdd99b",tint50:"#dbebc7",tint60:"#f6faf0"},Ki={shade50:"#002111",shade40:"#003d20",shade30:"#00723b",shade20:"#009b51",shade10:"#00b85f",primary:"#00cc6a",tint10:"#19d279",tint20:"#34d889",tint30:"#5ae0a0",tint40:"#a8f0cd",tint50:"#cff7e4",tint60:"#f3fdf8"},Yi={shade50:"#031a02",shade40:"#063004",shade30:"#0b5a08",shade20:"#0e7a0b",shade10:"#11910d",primary:"#13a10e",tint10:"#27ac22",tint20:"#3db838",tint30:"#5ec75a",tint40:"#a7e3a5",tint50:"#cef0cd",tint60:"#f2fbf2"},an={shade50:"#031403",shade40:"#052505",shade30:"#094509",shade20:"#0c5e0c",shade10:"#0e700e",primary:"#107c10",tint10:"#218c21",tint20:"#359b35",tint30:"#54b054",tint40:"#9fd89f",tint50:"#c9eac9",tint60:"#f1faf1"},Ji={shade50:"#021102",shade40:"#032003",shade30:"#063b06",shade20:"#085108",shade10:"#0a5f0a",primary:"#0b6a0b",tint10:"#1a7c1a",tint20:"#2d8e2d",tint30:"#4da64d",tint40:"#9ad29a",tint50:"#c6e7c6",tint60:"#f0f9f0"},Qi={shade50:"#001d1f",shade40:"#00373a",shade30:"#00666d",shade20:"#008b94",shade10:"#00a5af",primary:"#00b7c3",tint10:"#18bfca",tint20:"#32c8d1",tint30:"#58d3db",tint40:"#a6e9ed",tint50:"#cef3f5",tint60:"#f2fcfd"},Zi={shade50:"#001516",shade40:"#012728",shade30:"#02494c",shade20:"#026467",shade10:"#037679",primary:"#038387",tint10:"#159195",tint20:"#2aa0a4",tint30:"#4cb4b7",tint40:"#9bd9db",tint50:"#c7ebec",tint60:"#f0fafa"};var el={shade50:"#000f12",shade40:"#001b22",shade30:"#00333f",shade20:"#004555",shade10:"#005265",primary:"#005b70",tint10:"#0f6c81",tint20:"#237d92",tint30:"#4496a9",tint40:"#94c8d4",tint50:"#c3e1e8",tint60:"#eff7f9"};var tl={shade50:"#001322",shade40:"#002440",shade30:"#004377",shade20:"#005ba1",shade10:"#006cbf",primary:"#0078d4",tint10:"#1a86d9",tint20:"#3595de",tint30:"#5caae5",tint40:"#a9d3f2",tint50:"#d0e7f8",tint60:"#f3f9fd"},ol={shade50:"#000c16",shade40:"#00172a",shade30:"#002c4e",shade20:"#003b6a",shade10:"#00467e",primary:"#004e8c",tint10:"#125e9a",tint20:"#286fa8",tint30:"#4a89ba",tint40:"#9abfdc",tint50:"#c7dced",tint60:"#f0f6fa"};var rl={shade50:"#0d1126",shade40:"#182047",shade30:"#2c3c85",shade20:"#3c51b4",shade10:"#4760d5",primary:"#4f6bed",tint10:"#637cef",tint20:"#778df1",tint30:"#93a4f4",tint40:"#c8d1fa",tint50:"#e1e6fc",tint60:"#f7f9fe"},nl={shade50:"#00061d",shade40:"#000c36",shade30:"#001665",shade20:"#001e89",shade10:"#0023a2",primary:"#0027b4",tint10:"#173bbd",tint20:"#3050c6",tint30:"#546fd2",tint40:"#a3b2e8",tint50:"#ccd5f3",tint60:"#f2f4fc"},al={shade50:"#120f25",shade40:"#221d46",shade30:"#3f3682",shade20:"#5649b0",shade10:"#6656d1",primary:"#7160e8",tint10:"#8172eb",tint20:"#9184ee",tint30:"#a79cf1",tint40:"#d2ccf8",tint50:"#e7e4fb",tint60:"#f9f8fe"},il={shade50:"#0f0717",shade40:"#1c0e2b",shade30:"#341a51",shade20:"#46236e",shade10:"#532982",primary:"#5c2e91",tint10:"#6b3f9e",tint20:"#7c52ab",tint30:"#9470bd",tint40:"#c6b1de",tint50:"#e0d3ed",tint60:"#f7f4fb"};var ll={shade50:"#160418",shade40:"#29072e",shade30:"#4c0d55",shade20:"#671174",shade10:"#7a1589",primary:"#881798",tint10:"#952aa4",tint20:"#a33fb1",tint30:"#b55fc1",tint40:"#d9a7e0",tint50:"#eaceef",tint60:"#faf2fb"},sl={shade50:"#1f091d",shade40:"#3a1136",shade30:"#6d2064",shade20:"#932b88",shade10:"#af33a1",primary:"#c239b3",tint10:"#c94cbc",tint20:"#d161c4",tint30:"#da7ed0",tint40:"#edbbe7",tint50:"#f5daf2",tint60:"#fdf5fc"},cl={shade50:"#1c0b1f",shade40:"#35153a",shade30:"#63276d",shade20:"#863593",shade10:"#9f3faf",primary:"#b146c2",tint10:"#ba58c9",tint20:"#c36bd1",tint30:"#cf87da",tint40:"#e6bfed",tint50:"#f2dcf5",tint60:"#fcf6fd"},dl={shade50:"#24091b",shade40:"#441232",shade30:"#80215d",shade20:"#ad2d7e",shade10:"#cd3595",primary:"#e43ba6",tint10:"#e750b0",tint20:"#ea66ba",tint30:"#ef85c8",tint40:"#f7c0e3",tint50:"#fbddf0",tint60:"#fef6fb"};var ul={shade50:"#1f0013",shade40:"#390024",shade30:"#6b0043",shade20:"#91005a",shade10:"#ac006b",primary:"#bf0077",tint10:"#c71885",tint20:"#ce3293",tint30:"#d957a8",tint40:"#eca5d1",tint50:"#f5cee6",tint60:"#fcf2f9"},pl={shade50:"#13000c",shade40:"#240017",shade30:"#43002b",shade20:"#5a003b",shade10:"#6b0045",primary:"#77004d",tint10:"#87105d",tint20:"#98246f",tint30:"#ad4589",tint40:"#d696c0",tint50:"#e9c4dc",tint60:"#faf0f6"},hl={shade50:"#141313",shade40:"#252323",shade30:"#444241",shade20:"#5d5958",shade10:"#6e6968",primary:"#7a7574",tint10:"#8a8584",tint20:"#9a9594",tint30:"#afabaa",tint40:"#d7d4d4",tint50:"#eae8e8",tint60:"#faf9f9"},gl={shade50:"#0f0e0e",shade40:"#1c1b1a",shade30:"#343231",shade20:"#474443",shade10:"#54514f",primary:"#5d5a58",tint10:"#706d6b",tint20:"#84817e",tint30:"#9e9b99",tint40:"#cecccb",tint50:"#e5e4e3",tint60:"#f8f8f8"};var fl={shade50:"#111314",shade40:"#1f2426",shade30:"#3b4447",shade20:"#505c60",shade10:"#5f6d71",primary:"#69797e",tint10:"#79898d",tint20:"#89989d",tint30:"#a0adb2",tint40:"#cdd6d8",tint50:"#e4e9ea",tint60:"#f8f9fa"},ml={shade50:"#090a0b",shade40:"#111315",shade30:"#202427",shade20:"#2b3135",shade10:"#333a3f",primary:"#394146",tint10:"#4d565c",tint20:"#626c72",tint30:"#808a90",tint40:"#bcc3c7",tint50:"#dbdfe1",tint60:"#f6f7f8"};var x={red:Ei,green:an,darkOrange:Mi,yellow:Wi,berry:sl,lightGreen:Yi,marigold:ji},Ce={darkRed:zi,cranberry:nn,pumpkin:Ri,peach:_i,gold:Gi,brass:Xi,brown:qi,forest:Ui,seafoam:Ki,darkGreen:Ji,lightTeal:Qi,teal:Zi,steel:el,blue:tl,royalBlue:ol,cornflower:rl,navy:nl,lavender:al,purple:il,grape:ll,lilac:cl,pink:dl,magenta:ul,plum:pl,beige:hl,mink:gl,platinum:fl,anchor:ml},y={cranberry:nn,green:an,orange:Vi};var cr=["red","green","darkOrange","yellow","berry","lightGreen","marigold"],dr=["darkRed","cranberry","pumpkin","peach","gold","brass","brown","forest","seafoam","darkGreen","lightTeal","teal","steel","blue","royalBlue","cornflower","navy","lavender","purple","grape","lilac","pink","magenta","plum","beige","mink","platinum","anchor"];var U={success:"green",warning:"orange",danger:"cranberry"};var so=cr.reduce((t,e)=>{let o=e.slice(0,1).toUpperCase()+e.slice(1),r={[`colorPalette${o}Background1`]:x[e].tint60,[`colorPalette${o}Background2`]:x[e].tint40,[`colorPalette${o}Background3`]:x[e].primary,[`colorPalette${o}Foreground1`]:x[e].shade10,[`colorPalette${o}Foreground2`]:x[e].shade30,[`colorPalette${o}Foreground3`]:x[e].primary,[`colorPalette${o}BorderActive`]:x[e].primary,[`colorPalette${o}Border1`]:x[e].tint40,[`colorPalette${o}Border2`]:x[e].primary};return Object.assign(t,r)},{});so.colorPaletteYellowForeground1=x.yellow.shade30;so.colorPaletteRedForegroundInverted=x.red.tint20;so.colorPaletteGreenForegroundInverted=x.green.tint20;so.colorPaletteYellowForegroundInverted=x.yellow.tint40;var sc=dr.reduce((t,e)=>{let o=e.slice(0,1).toUpperCase()+e.slice(1),r={[`colorPalette${o}Background2`]:Ce[e].tint40,[`colorPalette${o}Foreground2`]:Ce[e].shade30,[`colorPalette${o}BorderActive`]:Ce[e].primary};return Object.assign(t,r)},{}),bl={...so,...sc},pt=Object.entries(U).reduce((t,[e,o])=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),n={[`colorStatus${r}Background1`]:y[o].tint60,[`colorStatus${r}Background2`]:y[o].tint40,[`colorStatus${r}Background3`]:y[o].primary,[`colorStatus${r}Foreground1`]:y[o].shade10,[`colorStatus${r}Foreground2`]:y[o].shade30,[`colorStatus${r}Foreground3`]:y[o].primary,[`colorStatus${r}ForegroundInverted`]:y[o].tint30,[`colorStatus${r}BorderActive`]:y[o].primary,[`colorStatus${r}Border1`]:y[o].tint40,[`colorStatus${r}Border2`]:y[o].primary};return Object.assign(t,n)},{});pt.colorStatusDangerBackground3Hover=y[U.danger].shade10;pt.colorStatusDangerBackground3Pressed=y[U.danger].shade20;pt.colorStatusWarningForeground1=y[U.warning].shade20;pt.colorStatusWarningForeground3=y[U.warning].shade20;pt.colorStatusWarningBorder2=y[U.warning].shade20;var vl=t=>({colorNeutralForeground1:i[14],colorNeutralForeground1Hover:i[14],colorNeutralForeground1Pressed:i[14],colorNeutralForeground1Selected:i[14],colorNeutralForeground2:i[26],colorNeutralForeground2Hover:i[14],colorNeutralForeground2Pressed:i[14],colorNeutralForeground2Selected:i[14],colorNeutralForeground2BrandHover:t[80],colorNeutralForeground2BrandPressed:t[70],colorNeutralForeground2BrandSelected:t[80],colorNeutralForeground3:i[38],colorNeutralForeground3Hover:i[26],colorNeutralForeground3Pressed:i[26],colorNeutralForeground3Selected:i[26],colorNeutralForeground3BrandHover:t[80],colorNeutralForeground3BrandPressed:t[70],colorNeutralForeground3BrandSelected:t[80],colorNeutralForeground4:i[44],colorNeutralForeground5:i[38],colorNeutralForeground5Hover:i[14],colorNeutralForeground5Pressed:i[14],colorNeutralForeground5Selected:i[14],colorNeutralForegroundDisabled:i[74],colorNeutralForegroundInvertedDisabled:j[40],colorBrandForegroundLink:t[70],colorBrandForegroundLinkHover:t[60],colorBrandForegroundLinkPressed:t[40],colorBrandForegroundLinkSelected:t[70],colorNeutralForeground2Link:i[26],colorNeutralForeground2LinkHover:i[14],colorNeutralForeground2LinkPressed:i[14],colorNeutralForeground2LinkSelected:i[14],colorCompoundBrandForeground1:t[80],colorCompoundBrandForeground1Hover:t[70],colorCompoundBrandForeground1Pressed:t[60],colorBrandForeground1:t[80],colorBrandForeground2:t[70],colorBrandForeground2Hover:t[60],colorBrandForeground2Pressed:t[30],colorNeutralForeground1Static:i[14],colorNeutralForegroundStaticInverted:f,colorNeutralForegroundInverted:f,colorNeutralForegroundInvertedHover:f,colorNeutralForegroundInvertedPressed:f,colorNeutralForegroundInvertedSelected:f,colorNeutralForegroundInverted2:f,colorNeutralForegroundOnBrand:f,colorNeutralForegroundInvertedLink:f,colorNeutralForegroundInvertedLinkHover:f,colorNeutralForegroundInvertedLinkPressed:f,colorNeutralForegroundInvertedLinkSelected:f,colorBrandForegroundInverted:t[100],colorBrandForegroundInvertedHover:t[110],colorBrandForegroundInvertedPressed:t[100],colorBrandForegroundOnLight:t[80],colorBrandForegroundOnLightHover:t[70],colorBrandForegroundOnLightPressed:t[50],colorBrandForegroundOnLightSelected:t[60],colorNeutralBackground1:f,colorNeutralBackground1Hover:i[96],colorNeutralBackground1Pressed:i[88],colorNeutralBackground1Selected:i[92],colorNeutralBackground2:i[98],colorNeutralBackground2Hover:i[94],colorNeutralBackground2Pressed:i[86],colorNeutralBackground2Selected:i[90],colorNeutralBackground3:i[96],colorNeutralBackground3Hover:i[92],colorNeutralBackground3Pressed:i[84],colorNeutralBackground3Selected:i[88],colorNeutralBackground4:i[94],colorNeutralBackground4Hover:i[98],colorNeutralBackground4Pressed:i[96],colorNeutralBackground4Selected:f,colorNeutralBackground5:i[92],colorNeutralBackground5Hover:i[96],colorNeutralBackground5Pressed:i[94],colorNeutralBackground5Selected:i[98],colorNeutralBackground6:i[90],colorNeutralBackground7:"#00000000",colorNeutralBackground7Hover:i[92],colorNeutralBackground7Pressed:i[84],colorNeutralBackground7Selected:"#00000000",colorNeutralBackground8:i[99],colorNeutralBackgroundInverted:i[16],colorNeutralBackgroundInvertedHover:i[24],colorNeutralBackgroundInvertedPressed:i[12],colorNeutralBackgroundInvertedSelected:i[22],colorNeutralBackgroundStatic:i[20],colorNeutralBackgroundAlpha:j[50],colorNeutralBackgroundAlpha2:j[80],colorSubtleBackground:"transparent",colorSubtleBackgroundHover:i[96],colorSubtleBackgroundPressed:i[88],colorSubtleBackgroundSelected:i[92],colorSubtleBackgroundLightAlphaHover:j[70],colorSubtleBackgroundLightAlphaPressed:j[50],colorSubtleBackgroundLightAlphaSelected:"transparent",colorSubtleBackgroundInverted:"transparent",colorSubtleBackgroundInvertedHover:se[10],colorSubtleBackgroundInvertedPressed:se[30],colorSubtleBackgroundInvertedSelected:se[20],colorTransparentBackground:"transparent",colorTransparentBackgroundHover:"transparent",colorTransparentBackgroundPressed:"transparent",colorTransparentBackgroundSelected:"transparent",colorNeutralBackgroundDisabled:i[94],colorNeutralBackgroundDisabled2:f,colorNeutralBackgroundInvertedDisabled:j[10],colorNeutralStencil1:i[90],colorNeutralStencil2:i[98],colorNeutralStencil1Alpha:se[10],colorNeutralStencil2Alpha:se[5],colorBackgroundOverlay:se[40],colorScrollbarOverlay:se[50],colorBrandBackground:t[80],colorBrandBackgroundHover:t[70],colorBrandBackgroundPressed:t[40],colorBrandBackgroundSelected:t[60],colorCompoundBrandBackground:t[80],colorCompoundBrandBackgroundHover:t[70],colorCompoundBrandBackgroundPressed:t[60],colorBrandBackgroundStatic:t[80],colorBrandBackground2:t[160],colorBrandBackground2Hover:t[150],colorBrandBackground2Pressed:t[130],colorBrandBackground3Static:t[60],colorBrandBackground4Static:t[40],colorBrandBackgroundInverted:f,colorBrandBackgroundInvertedHover:t[160],colorBrandBackgroundInvertedPressed:t[140],colorBrandBackgroundInvertedSelected:t[150],colorNeutralCardBackground:i[98],colorNeutralCardBackgroundHover:f,colorNeutralCardBackgroundPressed:i[96],colorNeutralCardBackgroundSelected:i[92],colorNeutralCardBackgroundDisabled:i[94],colorNeutralStrokeAccessible:i[38],colorNeutralStrokeAccessibleHover:i[34],colorNeutralStrokeAccessiblePressed:i[30],colorNeutralStrokeAccessibleSelected:t[80],colorNeutralStroke1:i[82],colorNeutralStroke1Hover:i[78],colorNeutralStroke1Pressed:i[70],colorNeutralStroke1Selected:i[74],colorNeutralStroke2:i[88],colorNeutralStroke3:i[94],colorNeutralStroke4:i[92],colorNeutralStroke4Hover:i[88],colorNeutralStroke4Pressed:i[84],colorNeutralStroke4Selected:i[92],colorNeutralStrokeSubtle:i[88],colorNeutralStrokeOnBrand:f,colorNeutralStrokeOnBrand2:f,colorNeutralStrokeOnBrand2Hover:f,colorNeutralStrokeOnBrand2Pressed:f,colorNeutralStrokeOnBrand2Selected:f,colorBrandStroke1:t[80],colorBrandStroke2:t[140],colorBrandStroke2Hover:t[120],colorBrandStroke2Pressed:t[80],colorBrandStroke2Contrast:t[140],colorCompoundBrandStroke:t[80],colorCompoundBrandStrokeHover:t[70],colorCompoundBrandStrokePressed:t[60],colorNeutralStrokeDisabled:i[88],colorNeutralStrokeDisabled2:i[92],colorNeutralStrokeInvertedDisabled:j[40],colorTransparentStroke:"transparent",colorTransparentStrokeInteractive:"transparent",colorTransparentStrokeDisabled:"transparent",colorNeutralStrokeAlpha:se[5],colorNeutralStrokeAlpha2:j[20],colorStrokeFocus1:f,colorStrokeFocus2:Ct,colorNeutralShadowAmbient:"rgba(0,0,0,0.12)",colorNeutralShadowKey:"rgba(0,0,0,0.14)",colorNeutralShadowAmbientLighter:"rgba(0,0,0,0.06)",colorNeutralShadowKeyLighter:"rgba(0,0,0,0.07)",colorNeutralShadowAmbientDarker:"rgba(0,0,0,0.20)",colorNeutralShadowKeyDarker:"rgba(0,0,0,0.24)",colorBrandShadowAmbient:"rgba(0,0,0,0.30)",colorBrandShadowKey:"rgba(0,0,0,0.25)"});var co={borderRadiusNone:"0",borderRadiusSmall:"2px",borderRadiusMedium:"4px",borderRadiusLarge:"6px",borderRadiusXLarge:"8px",borderRadius2XLarge:"12px",borderRadius3XLarge:"16px",borderRadius4XLarge:"24px",borderRadius5XLarge:"32px",borderRadius6XLarge:"40px",borderRadiusCircular:"10000px"};var ur={curveAccelerateMax:"cubic-bezier(0.9,0.1,1,0.2)",curveAccelerateMid:"cubic-bezier(1,0,1,1)",curveAccelerateMin:"cubic-bezier(0.8,0,0.78,1)",curveDecelerateMax:"cubic-bezier(0.1,0.9,0.2,1)",curveDecelerateMid:"cubic-bezier(0,0,0,1)",curveDecelerateMin:"cubic-bezier(0.33,0,0.1,1)",curveEasyEaseMax:"cubic-bezier(0.8,0,0.2,1)",curveEasyEase:"cubic-bezier(0.33,0,0.67,1)",curveLinear:"cubic-bezier(0,0,1,1)"};var pr={durationUltraFast:"50ms",durationFaster:"100ms",durationFast:"150ms",durationNormal:"200ms",durationGentle:"250ms",durationSlow:"300ms",durationSlower:"400ms",durationUltraSlow:"500ms"};var uo={fontSizeBase100:"10px",fontSizeBase200:"12px",fontSizeBase300:"14px",fontSizeBase400:"16px",fontSizeBase500:"20px",fontSizeBase600:"24px",fontSizeHero700:"28px",fontSizeHero800:"32px",fontSizeHero900:"40px",fontSizeHero1000:"68px"},po={lineHeightBase100:"14px",lineHeightBase200:"16px",lineHeightBase300:"20px",lineHeightBase400:"22px",lineHeightBase500:"28px",lineHeightBase600:"32px",lineHeightHero700:"36px",lineHeightHero800:"40px",lineHeightHero900:"52px",lineHeightHero1000:"92px"},ho={fontWeightRegular:400,fontWeightMedium:500,fontWeightSemibold:600,fontWeightBold:700},go={fontFamilyBase:"'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif",fontFamilyMonospace:"Consolas, 'Courier New', Courier, monospace",fontFamilyNumeric:"Bahnschrift, 'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif"};var D={none:"0",xxs:"2px",xs:"4px",sNudge:"6px",s:"8px",mNudge:"10px",m:"12px",l:"16px",xl:"20px",xxl:"24px",xxxl:"32px"},hr={spacingHorizontalNone:D.none,spacingHorizontalXXS:D.xxs,spacingHorizontalXS:D.xs,spacingHorizontalSNudge:D.sNudge,spacingHorizontalS:D.s,spacingHorizontalMNudge:D.mNudge,spacingHorizontalM:D.m,spacingHorizontalL:D.l,spacingHorizontalXL:D.xl,spacingHorizontalXXL:D.xxl,spacingHorizontalXXXL:D.xxxl},gr={spacingVerticalNone:D.none,spacingVerticalXXS:D.xxs,spacingVerticalXS:D.xs,spacingVerticalSNudge:D.sNudge,spacingVerticalS:D.s,spacingVerticalMNudge:D.mNudge,spacingVerticalM:D.m,spacingVerticalL:D.l,spacingVerticalXL:D.xl,spacingVerticalXXL:D.xxl,spacingVerticalXXXL:D.xxxl};var fo={strokeWidthThin:"1px",strokeWidthThick:"2px",strokeWidthThicker:"3px",strokeWidthThickest:"4px"};function It(t,e,o=""){return{[`shadow2${o}`]:`0 0 2px ${t}, 0 1px 2px ${e}`,[`shadow4${o}`]:`0 0 2px ${t}, 0 2px 4px ${e}`,[`shadow8${o}`]:`0 0 2px ${t}, 0 4px 8px ${e}`,[`shadow16${o}`]:`0 0 2px ${t}, 0 8px 16px ${e}`,[`shadow28${o}`]:`0 0 8px ${t}, 0 14px 28px ${e}`,[`shadow64${o}`]:`0 0 8px ${t}, 0 32px 64px ${e}`}}var kl=t=>{let e=vl(t);return{...co,...uo,...po,...go,...ho,...fo,...hr,...gr,...pr,...ur,...e,...bl,...pt,...It(e.colorNeutralShadowAmbient,e.colorNeutralShadowKey),...It(e.colorBrandShadowAmbient,e.colorBrandShadowKey,"Brand")}};var fr={10:"#061724",20:"#082338",30:"#0a2e4a",40:"#0c3b5e",50:"#0e4775",60:"#0f548c",70:"#115ea3",80:"#0f6cbd",90:"#2886de",100:"#479ef5",110:"#62abf5",120:"#77b7f7",130:"#96c6fa",140:"#b4d6fa",150:"#cfe4fa",160:"#ebf3fc"};var Ie=cr.reduce((t,e)=>{let o=e.slice(0,1).toUpperCase()+e.slice(1),r={[`colorPalette${o}Background1`]:x[e].shade40,[`colorPalette${o}Background2`]:x[e].shade30,[`colorPalette${o}Background3`]:x[e].primary,[`colorPalette${o}Foreground1`]:x[e].tint30,[`colorPalette${o}Foreground2`]:x[e].tint40,[`colorPalette${o}Foreground3`]:x[e].tint20,[`colorPalette${o}BorderActive`]:x[e].tint30,[`colorPalette${o}Border1`]:x[e].primary,[`colorPalette${o}Border2`]:x[e].tint20};return Object.assign(t,r)},{});Ie.colorPaletteRedForeground3=x.red.tint30;Ie.colorPaletteRedBorder2=x.red.tint30;Ie.colorPaletteGreenForeground3=x.green.tint40;Ie.colorPaletteGreenBorder2=x.green.tint40;Ie.colorPaletteDarkOrangeForeground3=x.darkOrange.tint30;Ie.colorPaletteDarkOrangeBorder2=x.darkOrange.tint30;Ie.colorPaletteRedForegroundInverted=x.red.primary;Ie.colorPaletteGreenForegroundInverted=x.green.primary;Ie.colorPaletteYellowForegroundInverted=x.yellow.shade30;var ln=dr.reduce((t,e)=>{let o=e.slice(0,1).toUpperCase()+e.slice(1),r={[`colorPalette${o}Background2`]:Ce[e].shade30,[`colorPalette${o}Foreground2`]:Ce[e].tint40,[`colorPalette${o}BorderActive`]:Ce[e].tint30};return Object.assign(t,r)},{});ln.colorPaletteDarkRedBackground2=Ce.darkRed.shade20;ln.colorPalettePlumBackground2=Ce.plum.shade20;var yl={...Ie,...ln},Xe=Object.entries(U).reduce((t,[e,o])=>{let r=e.slice(0,1).toUpperCase()+e.slice(1),n={[`colorStatus${r}Background1`]:y[o].shade40,[`colorStatus${r}Background2`]:y[o].shade30,[`colorStatus${r}Background3`]:y[o].primary,[`colorStatus${r}Foreground1`]:y[o].tint30,[`colorStatus${r}Foreground2`]:y[o].tint40,[`colorStatus${r}Foreground3`]:y[o].tint20,[`colorStatus${r}BorderActive`]:y[o].tint30,[`colorStatus${r}ForegroundInverted`]:y[o].shade10,[`colorStatus${r}Border1`]:y[o].primary,[`colorStatus${r}Border2`]:y[o].tint20};return Object.assign(t,n)},{});Xe.colorStatusDangerBackground3Hover=y[U.danger].shade10;Xe.colorStatusDangerBackground3Pressed=y[U.danger].shade20;Xe.colorStatusDangerForeground3=y[U.danger].tint40;Xe.colorStatusDangerBorder2=y[U.danger].tint30;Xe.colorStatusSuccessForeground3=y[U.success].tint40;Xe.colorStatusSuccessBorder2=y[U.success].tint40;Xe.colorStatusWarningForegroundInverted=y[U.warning].shade20;var mo=kl(fr);var Sl=t=>({colorNeutralForeground1:f,colorNeutralForeground1Hover:f,colorNeutralForeground1Pressed:f,colorNeutralForeground1Selected:f,colorNeutralForeground2:i[84],colorNeutralForeground2Hover:f,colorNeutralForeground2Pressed:f,colorNeutralForeground2Selected:f,colorNeutralForeground2BrandHover:t[100],colorNeutralForeground2BrandPressed:t[90],colorNeutralForeground2BrandSelected:t[100],colorNeutralForeground3:i[68],colorNeutralForeground3Hover:i[84],colorNeutralForeground3Pressed:i[84],colorNeutralForeground3Selected:i[84],colorNeutralForeground3BrandHover:t[100],colorNeutralForeground3BrandPressed:t[90],colorNeutralForeground3BrandSelected:t[100],colorNeutralForeground4:i[60],colorNeutralForeground5:i[68],colorNeutralForeground5Hover:f,colorNeutralForeground5Pressed:f,colorNeutralForeground5Selected:f,colorNeutralForegroundDisabled:i[36],colorNeutralForegroundInvertedDisabled:j[40],colorBrandForegroundLink:t[100],colorBrandForegroundLinkHover:t[110],colorBrandForegroundLinkPressed:t[90],colorBrandForegroundLinkSelected:t[100],colorNeutralForeground2Link:i[84],colorNeutralForeground2LinkHover:f,colorNeutralForeground2LinkPressed:f,colorNeutralForeground2LinkSelected:f,colorCompoundBrandForeground1:t[100],colorCompoundBrandForeground1Hover:t[110],colorCompoundBrandForeground1Pressed:t[90],colorBrandForeground1:t[100],colorBrandForeground2:t[110],colorBrandForeground2Hover:t[130],colorBrandForeground2Pressed:t[160],colorNeutralForeground1Static:i[14],colorNeutralForegroundStaticInverted:f,colorNeutralForegroundInverted:i[14],colorNeutralForegroundInvertedHover:i[14],colorNeutralForegroundInvertedPressed:i[14],colorNeutralForegroundInvertedSelected:i[14],colorNeutralForegroundInverted2:i[14],colorNeutralForegroundOnBrand:f,colorNeutralForegroundInvertedLink:f,colorNeutralForegroundInvertedLinkHover:f,colorNeutralForegroundInvertedLinkPressed:f,colorNeutralForegroundInvertedLinkSelected:f,colorBrandForegroundInverted:t[80],colorBrandForegroundInvertedHover:t[70],colorBrandForegroundInvertedPressed:t[60],colorBrandForegroundOnLight:t[80],colorBrandForegroundOnLightHover:t[70],colorBrandForegroundOnLightPressed:t[50],colorBrandForegroundOnLightSelected:t[60],colorNeutralBackground1:i[16],colorNeutralBackground1Hover:i[24],colorNeutralBackground1Pressed:i[12],colorNeutralBackground1Selected:i[22],colorNeutralBackground2:i[12],colorNeutralBackground2Hover:i[20],colorNeutralBackground2Pressed:i[8],colorNeutralBackground2Selected:i[18],colorNeutralBackground3:i[8],colorNeutralBackground3Hover:i[16],colorNeutralBackground3Pressed:i[4],colorNeutralBackground3Selected:i[14],colorNeutralBackground4:i[4],colorNeutralBackground4Hover:i[12],colorNeutralBackground4Pressed:Ct,colorNeutralBackground4Selected:i[10],colorNeutralBackground5:Ct,colorNeutralBackground5Hover:i[8],colorNeutralBackground5Pressed:i[2],colorNeutralBackground5Selected:i[6],colorNeutralBackground6:i[20],colorNeutralBackground7:"#00000000",colorNeutralBackground7Hover:i[10],colorNeutralBackground7Pressed:i[4],colorNeutralBackground7Selected:"#00000000",colorNeutralBackground8:i[16],colorNeutralBackgroundInverted:f,colorNeutralBackgroundInvertedHover:i[96],colorNeutralBackgroundInvertedPressed:i[88],colorNeutralBackgroundInvertedSelected:i[92],colorNeutralBackgroundStatic:i[24],colorNeutralBackgroundAlpha:Oi[50],colorNeutralBackgroundAlpha2:Li[70],colorSubtleBackground:"transparent",colorSubtleBackgroundHover:i[22],colorSubtleBackgroundPressed:i[18],colorSubtleBackgroundSelected:i[20],colorSubtleBackgroundLightAlphaHover:rn[80],colorSubtleBackgroundLightAlphaPressed:rn[50],colorSubtleBackgroundLightAlphaSelected:"transparent",colorSubtleBackgroundInverted:"transparent",colorSubtleBackgroundInvertedHover:se[10],colorSubtleBackgroundInvertedPressed:se[30],colorSubtleBackgroundInvertedSelected:se[20],colorTransparentBackground:"transparent",colorTransparentBackgroundHover:"transparent",colorTransparentBackgroundPressed:"transparent",colorTransparentBackgroundSelected:"transparent",colorNeutralBackgroundDisabled:i[8],colorNeutralBackgroundDisabled2:i[16],colorNeutralBackgroundInvertedDisabled:j[10],colorNeutralStencil1:i[34],colorNeutralStencil2:i[20],colorNeutralStencil1Alpha:j[10],colorNeutralStencil2Alpha:j[5],colorBackgroundOverlay:se[50],colorScrollbarOverlay:j[60],colorBrandBackground:t[70],colorBrandBackgroundHover:t[80],colorBrandBackgroundPressed:t[40],colorBrandBackgroundSelected:t[60],colorCompoundBrandBackground:t[100],colorCompoundBrandBackgroundHover:t[110],colorCompoundBrandBackgroundPressed:t[90],colorBrandBackgroundStatic:t[80],colorBrandBackground2:t[20],colorBrandBackground2Hover:t[40],colorBrandBackground2Pressed:t[10],colorBrandBackground3Static:t[60],colorBrandBackground4Static:t[40],colorBrandBackgroundInverted:f,colorBrandBackgroundInvertedHover:t[160],colorBrandBackgroundInvertedPressed:t[140],colorBrandBackgroundInvertedSelected:t[150],colorNeutralCardBackground:i[20],colorNeutralCardBackgroundHover:i[24],colorNeutralCardBackgroundPressed:i[18],colorNeutralCardBackgroundSelected:i[22],colorNeutralCardBackgroundDisabled:i[8],colorNeutralStrokeAccessible:i[68],colorNeutralStrokeAccessibleHover:i[74],colorNeutralStrokeAccessiblePressed:i[70],colorNeutralStrokeAccessibleSelected:t[100],colorNeutralStroke1:i[40],colorNeutralStroke1Hover:i[46],colorNeutralStroke1Pressed:i[42],colorNeutralStroke1Selected:i[44],colorNeutralStroke2:i[32],colorNeutralStroke3:i[24],colorNeutralStroke4:i[24],colorNeutralStroke4Hover:i[18],colorNeutralStroke4Pressed:i[14],colorNeutralStroke4Selected:i[24],colorNeutralStrokeSubtle:i[4],colorNeutralStrokeOnBrand:i[16],colorNeutralStrokeOnBrand2:f,colorNeutralStrokeOnBrand2Hover:f,colorNeutralStrokeOnBrand2Pressed:f,colorNeutralStrokeOnBrand2Selected:f,colorBrandStroke1:t[100],colorBrandStroke2:t[50],colorBrandStroke2Hover:t[50],colorBrandStroke2Pressed:t[30],colorBrandStroke2Contrast:t[50],colorCompoundBrandStroke:t[100],colorCompoundBrandStrokeHover:t[110],colorCompoundBrandStrokePressed:t[90],colorNeutralStrokeDisabled:i[26],colorNeutralStrokeDisabled2:i[24],colorNeutralStrokeInvertedDisabled:j[40],colorTransparentStroke:"transparent",colorTransparentStrokeInteractive:"transparent",colorTransparentStrokeDisabled:"transparent",colorNeutralStrokeAlpha:j[10],colorNeutralStrokeAlpha2:j[20],colorStrokeFocus1:Ct,colorStrokeFocus2:f,colorNeutralShadowAmbient:"rgba(0,0,0,0.24)",colorNeutralShadowKey:"rgba(0,0,0,0.28)",colorNeutralShadowAmbientLighter:"rgba(0,0,0,0.12)",colorNeutralShadowKeyLighter:"rgba(0,0,0,0.14)",colorNeutralShadowAmbientDarker:"rgba(0,0,0,0.40)",colorNeutralShadowKeyDarker:"rgba(0,0,0,0.48)",colorBrandShadowAmbient:"rgba(0,0,0,0.30)",colorBrandShadowKey:"rgba(0,0,0,0.25)"});var xl=t=>{let e=Sl(t);return{...co,...uo,...po,...go,...ho,...fo,...hr,...gr,...pr,...ur,...e,...yl,...Xe,...It(e.colorNeutralShadowAmbient,e.colorNeutralShadowKey),...It(e.colorBrandShadowAmbient,e.colorBrandShadowKey,"Brand")}};var bo=xl(fr);window.cyraSetTheme=t=>{let e=t==="dark"||t!=="light"&&matchMedia("(prefers-color-scheme:dark)").matches;sr(e?bo:mo),document.documentElement.dataset.theme=e?"dark":"light"};window.cyraSetTheme("system");await Promise.all(["fluent-button","fluent-text-input","fluent-dropdown","fluent-switch","fluent-textarea"].map(t=>customElements.whenDefined(t)));await Promise.resolve().then(()=>Il(Pl()));
