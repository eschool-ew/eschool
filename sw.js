// OneSignal push notifications (word of the day)
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
// English With Prince: always loads the latest version from the internet.
// Offline mode: if the learner downloaded the lessons (Settings → Offline),
// the downloaded copy is used only when there is no connection.
const CACHE='ewp-online-v2';   // small "no connection" page
const OFF='ewp-offline-v1';    // files the learner chose to download
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./offline.html','./icon-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE&&x!==OFF).map(x=>caches.delete(x)))));self.clients.claim()});

async function fromOffline(req){
  const c=await caches.open(OFF);
  const r=await c.match(req,{ignoreSearch:true});
  if(!r)return null;
  const range=req.headers.get('range');
  if(!range)return r;
  // Audio players ask for a part of the file: answer with that part (needed on iPhone)
  const buf=await r.arrayBuffer(),size=buf.byteLength;
  const m=/bytes=(\d*)-(\d*)/.exec(range)||[];
  const start=m[1]?parseInt(m[1],10):0,end=m[2]?Math.min(parseInt(m[2],10),size-1):size-1;
  return new Response(buf.slice(start,end+1),{status:206,headers:{'Content-Type':r.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(req.mode==='navigate'){
    e.respondWith(fetch(req,{cache:'no-store'}).catch(async()=>(await fromOffline(new Request('./index.html')))||caches.match('./offline.html')));
    return;
  }
  if(url.origin!==location.origin)return;
  e.respondWith(fetch(req).catch(async()=>{const r=await fromOffline(req);if(r)return r;return Response.error()}));
});
