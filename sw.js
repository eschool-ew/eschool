// OneSignal push notifications (word of the day)
importScripts("https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js");
// English With Prince: online-only. Always loads the latest version from the internet.
// The only thing kept on the phone is a small "no connection" page.
const CACHE='ewp-online-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./offline.html','./icon-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match('./offline.html')));
  }
});
