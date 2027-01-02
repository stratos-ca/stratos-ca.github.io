const V="stratos-v23b";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
const media=/\.(png|jpe?g|webp|svg|gif)$/i.test(u.pathname)||u.hostname.endsWith("cloudfront.net");
const own=u.origin===self.location.origin&&/\/(assets|images)\//.test(u.pathname);
if(!(media||own||u.hostname==="fonts.gstatic.com"))return;
e.respondWith(caches.open(V).then(c=>c.match(r).then(m=>{const f=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque"))c.put(r,res.clone());return res}).catch(()=>m);return m||f})))});
