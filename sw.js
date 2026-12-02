self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then(function(r){
      return r || fetch(e.request).then(function(res){
        var c = res.clone();
        caches.open("v1").then(function(ca){ ca.put(e.request, c); });
        return res;
      }).catch(function(){ return caches.match("/"); });
    })
  );
});