const V="spider-v2",SHELL=["./","./index.html","./manifest.webmanifest","./5-icon-192.png","./6-icon-512.png"];
const OFF='<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SPIDER_DEV</title><body style="margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;background:#0d0a14;color:#f2ede4;font-family:system-ui,Tahoma,sans-serif;padding:24px"><h1 style="color:#E23B4E">SPIDER_DEV</h1><p>ما فيه اتصال بالإنترنت الآن. افتح الموقع مرة ثانية لما يرجع الاتصال.</p><button onclick="location.reload()" style="margin-top:14px;padding:10px 22px;border:0;border-radius:12px;background:#E23B4E;color:#fff;font:inherit;font-weight:700">إعادة المحاولة</button></body></html>';
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
const r=e.request;if(r.method!=="GET")return;
const u=new URL(r.url);if(u.origin!==location.origin||u.searchParams.has("_chk"))return;
if(r.mode==="navigate"){
e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put("./index.html",c));return x}).catch(()=>caches.match("./index.html").then(x=>x||new Response(OFF,{headers:{"Content-Type":"text/html;charset=utf-8"}}))));return}
e.respondWith(caches.match(r).then(h=>{const n=fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x}).catch(()=>h);return h||n}))});

