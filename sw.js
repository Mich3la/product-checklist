const V="pc-2";
const FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "img/champo-serum.jpg", "img/dream-long-piega.jpg", "img/elseve-glycolic-gloss.jpg", "img/elvive-230-heat.jpg", "img/elvive-dry-shampoo.jpg", "img/elvive-fullresist-cond.jpg", "img/elvive-glycolic-cond.jpg", "img/elvive-growth-booster.jpg", "img/elvive-hyaluron-scalp.jpg", "img/elvive-hydra-2pct.jpg", "img/elvive-hydra-cond.jpg", "img/elvive-lisci-da-sogno.jpg", "img/elvive-no-haircut.jpg", "img/elvive-oil-cond.jpg", "img/elvive-olio.jpg", "img/elvive-ricci-cream.jpg", "img/everpure-bond-preshampoo.jpg", "img/follicle-serum.jpg", "img/fructis-green-cream.jpg", "img/fructis-lisci-diamante.jpg", "img/fructis-lisci-impeccabili.jpg", "img/fructis-papaya-mask.jpg", "img/k18-damage-shield.jpg", "img/k18-mask.jpg", "img/kerastase-genesis.jpg", "img/kerastase-gloss-absolu.jpg", "img/kerastase-resistance.jpg", "img/ogx-bond-protein.jpg", "img/ogx-coconut-oil.jpg", "img/olaplex-3.jpg", "img/pantene-gold-egg.jpg", "img/pantene-rescue-mask.jpg", "img/pantene-rescue-spray.jpg", "img/pureology-hydrate.jpg", "img/redken-acidic-bonding.jpg", "img/redken-all-soft.jpg", "img/redken-grow-full.jpg", "img/revlon-uniq-one.jpg", "img/syoss-keratin.jpg", "img/tecniart.jpg", "img/ultradolce-cream.jpg", "img/ultradolce-elisir-miele.jpg", "img/ultradolce-ravviva-onde.jpg", "img/vitalcare-argan.jpg", "img/vitalcare-crespo.jpg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=="pc-fonts").map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    if(r.mode==="navigate"){ // page: network first so updates show, cache when offline
      e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put("index.html",c));return res}).catch(()=>caches.match("index.html")));return}
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open("pc-fonts").then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))))}
});
