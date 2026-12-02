(() => {
  'use strict';
  const ADAPTERS = {
    chatgpt: {
      host: 'chatgpt.com',
      composer: '#prompt-textarea, textarea[data-id="root"], .ProseMirror[contenteditable="true"][role="textbox"]',
      send: 'button[data-testid="send-button"], button[aria-label="Send prompt"], button[aria-label="Send message"], button[aria-label="Send"], button[aria-label="ارسال"], form button[type="submit"]',
      stop: 'button[data-testid="stop-button"], button[aria-label="Stop streaming"], button[aria-label="توقف"], button[aria-label="Stop"]',
      response: '[data-message-author-role="assistant"], [data-dil-response]',
      image: 'input[type="file"][accept*="image"][multiple], input[type="file"][accept*="image"]'
    },
    claude: {
      host: 'claude.ai',
      composer: '[contenteditable="true"][role="textbox"], .ProseMirror[contenteditable="true"]',
      send: 'button[aria-label="Send message"], button[aria-label="Send Message"]',
      stop: 'button[aria-label="Stop response"], button[aria-label="Stop Response"]',
      response: '.font-claude-response, [data-testid="assistant-message"], [data-is-streaming]',
      image: 'input[type="file"]'
    },
    gemini: {
      host: 'gemini.google.com',
      composer: 'rich-textarea [contenteditable="true"], .ql-editor[contenteditable="true"]',
      send: 'button.send-button, button[aria-label="Send message"]',
      stop: 'button[aria-label="Stop response"], button[aria-label="Stop generating"]',
      response: 'model-response .markdown, model-response message-content',
      image: 'input[type="file"][accept*="image"]'
    }
  };
  let running = null;
  const canceled = new Set();
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  const visible = el => !!el && !!(el.getClientRects().length) && getComputedStyle(el).visibility !== 'hidden';
  const find = selector => [...document.querySelectorAll(selector)].find(visible);
  const enabled=el=>visible(el)&&!el.disabled&&el.getAttribute('aria-disabled')!=='true';
  function sendButton(a,editor){
    const candidates=[...document.querySelectorAll(a.send)];
    const form=editor.closest?.('form');
    if(form)candidates.push(...form.querySelectorAll('button[type="submit"], button[aria-label="ارسال"], button[aria-label="Send"], button[aria-label="Send message"]'));
    return candidates.find(enabled);
  }
  const text = el => {
    if (!el) return '';
    // Preserve literal JSON when the website applies typographic quotation marks.
    const code = el.querySelector?.('pre code');
    if (code) return code.textContent || '';
    const original = el.querySelector?.('h3[data-find-omitted]');
    if (original?.textContent?.includes('{')) return original.textContent.slice(original.textContent.indexOf('{'));
    return el.innerText || el.textContent || '';
  };
  function adapter(provider, overrides) {
    const base = ADAPTERS[provider];
    if (!base || location.hostname !== base.host) throw new Error('Provider and selected tab do not match');
    const result = {...base};
    for (const key of ['composer', 'send', 'stop', 'response', 'image']) if (overrides?.[key]) result[key] = overrides[key];
    return result;
  }
  function quota() {
    // Inspect alerts only; old chat messages mentioning limits must not disable the connection.
    const alerts = [...document.querySelectorAll('[role="alert"], [data-testid="usage-limit"]')].map(text).join(' ');
    return /you.ve reached.{0,50}limit|usage limit reached|too many requests|out of messages|limit resets/i.test(alerts);
  }
  function status(provider, overrides) {
    const a = adapter(provider, overrides);
    const editor = find(a.composer);
    const limited = quota();
    const hasText = editor && (editor.tagName === 'TEXTAREA' ? editor.value : editor.innerText).trim().length > 0;
    return {
      version:'0.2.0',
      ready: !!editor && !limited && !hasText,
      canImage: !!document.querySelector(a.image),
      status: limited ? 'محدودیت حساب؛ منتظر رفع محدودیت' : !editor ? 'نیازمند ورود یا اصلاح اتصال سایت' : hasText && !running ? 'متن ارسال‌نشده در کادر؛ ابتدا آن را پاک کن' : running ? 'در حال پاسخ' : 'آماده'
    };
  }
  async function execute(message) {
    const {job} = message;
    if (running) throw new Error('This tab is already processing a request');
    const a = adapter(job.provider, message.selectors);
    const editor = find(a.composer);
    if (!editor) throw new Error('Message editor not found. Sign in or update the CSS selector in extension settings.');
    const draft = editor.tagName === 'TEXTAREA' ? editor.value : editor.innerText;
    if (draft.trim()) throw new Error('Unsent text exists in the selected tab. It was not overwritten.');
    if (quota()) throw new Error('Free-account usage limit detected');
    if(find(a.stop))throw new Error('The website is still generating another response. Wait for it to finish.');
    running = job.id;
    const before = new Map([...document.querySelectorAll(a.response)].map(el => [el, text(el)]));
    let submitted = false;
    try {
      if (job.image) {
        if (!message.images) throw new Error('Screenshot upload is not enabled');
        const input = document.querySelector(a.image);
        if (!input) throw new Error('Image upload input not found; open the attachment menu first or configure its selector.');
        const binary = atob(job.image), bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
        const jpeg=job.image.startsWith('/9j/');
        const transfer = new DataTransfer(); transfer.items.add(new File([bytes], jpeg?'cyra-desktop.jpg':'cyra-desktop.png', {type: jpeg?'image/jpeg':'image/png'}));
        input.files = transfer.files; input.dispatchEvent(new Event('change', {bubbles: true}));
        await delay(2500);
      }
      if (canceled.has(job.id)) throw new Error('Canceled');
      editor.focus();
      if (editor.tagName === 'TEXTAREA' || editor.tagName === 'INPUT') {
        const prototype = editor.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(prototype, 'value').set.call(editor, job.prompt);
        editor.dispatchEvent(new Event('input', {bubbles: true}));
      } else {
        const selection = getSelection(), range = document.createRange(); range.selectNodeContents(editor); selection.removeAllRanges(); selection.addRange(range);
        if (!document.execCommand('insertText', false, job.prompt)) throw new Error('Website rejected inserting the prompt');
        editor.dispatchEvent(new InputEvent('input', {bubbles: true, inputType: 'insertText', data: job.prompt}));
      }
      const check = editor.tagName === 'TEXTAREA' ? editor.value : editor.innerText;
      if (!check.includes(job.prompt.slice(0,80))) throw new Error('Prompt insertion could not be verified');
      let send;
      for (let i=0;i<30;i++) { if(canceled.has(job.id)) throw new Error('Canceled'); send=sendButton(a,editor); if(send) break; await delay(300); }
      if (!send || send.disabled || send.getAttribute('aria-disabled')==='true') throw new Error('Send button unavailable. Check login, quota, attachment or selector.');
      send.click();
      const editorValue=()=>editor.tagName==='TEXTAREA'||editor.tagName==='INPUT'?editor.value:editor.innerText;
      const expectedRunId=job.prompt.match(/"runId"\s*:\s*"([^"]+)"/)?.[1];
      const accepted=()=>!editorValue().trim()||!!find(a.stop)||[...document.querySelectorAll(a.response)].some(el=>(!before.has(el)||before.get(el)!==text(el))&&expectedRunId&&text(el).includes(expectedRunId));
      for(let i=0;i<12&&!accepted();i++){if(canceled.has(job.id))throw new Error('Canceled');await delay(250);}
      if(!accepted()){
        // A website may ignore an untrusted DOM click. Fall back once to a real Enter key
        // through the paired desktop app, only while the same draft and enabled button remain.
        if(editorValue()!==check||!sendButton(a,editor))throw new Error('Send state is uncertain. No second submission was attempted.');
        editor.focus();const fallback=await chrome.runtime.sendMessage({type:'native-submit',id:job.id});
        if(!fallback?.ok)throw new Error(fallback?.error||'Website did not accept submission');
        for(let i=0;i<16&&!accepted();i++){if(canceled.has(job.id))throw new Error('Canceled');await delay(250);}
        if(!accepted())throw new Error('ChatGPT did not accept the send action. The draft is preserved.');
      }
      submitted = true;
      const deadline = Date.now()+210000;
      let previous='', stableSince=Date.now();
      while (Date.now()<deadline) {
        if (canceled.has(job.id)) { find(a.stop)?.click(); throw new Error('Canceled'); }
        if (quota()) throw new Error('Free-account usage limit detected');
        const changed = [...document.querySelectorAll(a.response)].filter(el => !before.has(el) || before.get(el)!==text(el));
        const current = text(changed.at(-1));
        if (current !== previous) { previous=current; stableSince=Date.now(); }
        const start=current.indexOf('{'), end=current.lastIndexOf('}');
        let complete=false;
        if(start>=0 && end>start) { try { const obj=JSON.parse(current.slice(start,end+1)); complete=typeof obj.runId==='string' && job.prompt.includes(obj.runId) && Array.isArray(obj.actions); } catch {} }
        if (complete && !find(a.stop) && Date.now()-stableSince>2500) return {text: current};
        if(current && !find(a.stop) && Date.now()-stableSince>8000 && (!current.includes('"runId"') || current.includes(job.prompt.match(/"runId"\s*:\s*"([^"]+)"/)?.[1]||'__missing__')))return {text:current};
        await delay(700);
      }
      throw new Error('No complete structured answer within timeout. Check the selected site tab.');
    } finally {
      if(canceled.has(job.id) && submitted) find(a.stop)?.click();
      running=null; canceled.delete(job.id);
    }
  }
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (sender.id !== chrome.runtime.id) return;
    if (message.type === 'cancel') { if(running===message.id) canceled.add(message.id); sendResponse({ok:true}); return; }
    if (message.type === 'status') { try {sendResponse(status(message.provider,message.selectors));} catch(error) {sendResponse({ready:false,canImage:false,status:error.message});} return; }
    if (message.type === 'execute') {
      execute(message).then(sendResponse).catch(error=>sendResponse({error:error.message})); return true;
    }
  });
})();
