const BASE = 'http://127.0.0.1:47831';
let polling = false;
const busy = new Set();
const executing = new Map();
async function api(path, token, body) {
  const result = await fetch(BASE + path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: {'X-Nava-Token': token, ...(body === undefined ? {} : {'Content-Type': 'application/json'})},
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(8000)
  });
  if (!result.ok) throw new Error(`Local bridge: ${result.status}`);
  return result.json();
}
async function tick() {
  if (polling) return;
  polling = true;
  try {
    const config = await chrome.storage.local.get(['token', 'connections']);
    if (!config.token) return;
    const connections = config.connections || {};
    const states = [];
    for (const [provider, connection] of Object.entries(connections)) {
      try {
        const state = await chrome.tabs.sendMessage(connection.tabId, {type: 'status', provider, selectors: connection.selectors});
        states.push({provider, ...state, canImage: !!connection.images && !!state.canImage});
      } catch {
        states.push({provider, ready: false, canImage: false, status: 'تب بسته شده یا نیازمند بارگذاری مجدد است'});
      }
    }
    await api('/heartbeat', config.token, {states});
    const response = await api('/poll', config.token);
    if(response.language)await chrome.storage.local.set({appLanguage:response.language});
    const active = new Set(response.jobs.map(j => j.id));
    const saved = await chrome.storage.session.get('started');
    const started = saved.started || {};
    for (const id of Object.keys(started)) {
      if (!active.has(id)) {
        const tabId = started[id].tabId;
        chrome.tabs.sendMessage(tabId, {type: 'cancel', id}).catch(() => {});
        delete started[id];
      }
    }
    await chrome.storage.session.set({started});
    for (const job of response.jobs) {
      if (busy.has(job.id)) continue;
      // A worker restart must never submit a job twice. The page worker retains the first execution.
      if (started[job.id]) continue;
      const connection = connections[job.provider];
      if (!connection) { await api('/result', config.token, {id: job.id, error: 'No selected provider tab'}); continue; }
      busy.add(job.id);
      executing.set(job.id,{tabId:connection.tabId,token:config.token});
      started[job.id] = {tabId: connection.tabId, time: Date.now()};
      await chrome.storage.session.set({started});
      execute(job, connection, config.token).finally(() => {busy.delete(job.id);executing.delete(job.id);});
    }
    await chrome.storage.local.set({bridgeStatus: 'متصل', lastSeen: Date.now()});
    chrome.action.setBadgeText({text: 'ON'});
    chrome.action.setBadgeBackgroundColor({color: '#238978'});
  } catch (error) {
    await chrome.storage.local.set({bridgeStatus: String(error.message)});
    chrome.action.setBadgeText({text: '!'});
  } finally { polling = false; }
}
async function execute(job, connection, token) {
  try {
    if (job.image && !connection.images) throw new Error('Image sharing disabled for this connection');
    await chrome.tabs.update(connection.tabId, {active: true});
    const result = await chrome.tabs.sendMessage(connection.tabId, {
      type: 'execute', job, selectors: connection.selectors, images: !!connection.images
    });
    await api('/result', token, {id: job.id, ...result});
  } catch (error) {
    try { await api('/result', token, {id: job.id, error: String(error.message)}); } catch {}
  }
}
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if(message.type==='native-submit'){
    (async()=>{
      const active=executing.get(message.id);
      if(!active||sender.tab?.id!==active.tabId)throw new Error('No matching active CYRA request');
      const tab=await chrome.tabs.get(active.tabId);
      await chrome.tabs.update(tab.id,{active:true});await chrome.windows.update(tab.windowId,{focused:true});
      await api('/submit',active.token,{id:message.id});return {ok:true};
    })().then(sendResponse).catch(e=>sendResponse({error:e.message}));return true;
  }
  if (message.type === 'refresh' && !sender.tab) { tick().then(() => sendResponse({ok: true})); return true; }
});
chrome.alarms.create('nava-poll', {periodInMinutes: 0.5});
chrome.alarms.onAlarm.addListener(alarm => { if (alarm.name === 'nava-poll') tick(); });
setInterval(tick, 1800);
tick();
