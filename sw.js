// Réseau d'abord, cache en secours : une nouvelle version publiée est visible dès l'ouverture en ligne.
const PREFIX="mon-budget-", CACHE=PREFIX+"v4", TIMEOUT=4000;
const ASSETS=["./","./index.html","./manifest.webmanifest","./icons/icon-180.png","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
// Ne supprime que les caches de cette app : l'origine github.io est partagée avec les autres dépôts.
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const req=e.request;
 if(req.method!=="GET"||new URL(req.url).origin!==self.location.origin)return;
 const network=fetch(req,{cache:"no-cache"}).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(req,res.clone())}return res});
 e.waitUntil(network.catch(()=>{}));
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  const cached=await c.match(req,{ignoreSearch:true})||(req.mode==="navigate"?await c.match("./index.html"):undefined);
  if(!cached)return network;
  const timeout=new Promise(ok=>setTimeout(()=>ok(cached),TIMEOUT));
  return Promise.race([network.then(res=>res.ok?res:cached,()=>cached),timeout]);
 })());
});
