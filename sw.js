const CACHE='akiranator-work-advice-v15';
const FILES=['./','./index.html','./manifest.webmanifest','./genie.png','./idle.png','./think.png','./ask.png','./listen.png','./guess.png','./win.png','./bgm.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
