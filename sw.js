/* Service worker: siempre intenta traer la versión nueva; el caché solo sirve sin internet. */
const V="lcp-v18";
const CORE=["./","index.html","admin.html","manifest.webmanifest","admin.webmanifest","css/main.css","css/order.css","css/theme-dark.css","css/track.css","css/admin.css","js/config.js","js/util.js","js/location.js","js/print.js","js/catalog.js","js/store.js","js/cart.js","js/templates.js","js/ui.js","js/track.js","js/privacy.js","js/pwa.js","js/main.js","js/listo.js","js/reparto.js","js/admin.js","img/icons.svg","img/brand/logo.png","img/brand/og-image.jpg","img/brand/icon-192.png","img/brand/icon-512.png","img/menu/alitas.jpg","img/menu/banderillas-clasicas.jpg","img/menu/banderillas-coreanas.jpg","img/menu/banderillas-dulces.jpg","img/menu/boneless.jpg","img/menu/calpis.jpg","img/menu/chimichangas.jpg","img/menu/combo-banda.jpg","img/menu/combo-korean-total.jpg","img/menu/combo-yin-yang.jpg","img/menu/combos-clasicos.jpg","img/menu/combos-duo.jpg","img/menu/maxi-combo.jpg","img/menu/nachos.jpg","img/menu/papas-francesa.jpg","img/menu/papas-fritas.jpg","img/menu/papas-gajo.jpg","img/menu/papas-locas.jpg","img/menu/paquetes-exoticos.jpg","img/menu/refrescos.jpg","img/menu/salchipulpos.jpg","img/menu/th-alitas.jpg","img/menu/th-antojos.jpg","img/menu/th-banderillas.jpg","img/menu/th-combos.jpg","img/menu/th-papas.jpg","img/menu/th-paquetes.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
/* Solo se guardan archivos estáticos de la app (y SDK de Firebase); nunca datos de clientes. */
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET")return;
  if(u.origin!==location.origin&&u.origin!=="https://www.gstatic.com")return;
  e.respondWith(
    fetch(r,{cache:"no-cache"}).then(res=>{
      if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}
      return res;
    }).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==="navigate"?caches.match("index.html"):null)||Response.error()))
  );
});
