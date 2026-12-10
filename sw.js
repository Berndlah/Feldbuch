var V='feldbuch-app-v1',T='feldbuch-tiles-v1';
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(['./','./index.html'])}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
function trim(c){c.keys().then(function(k){if(k.length>2000)c.delete(k[0])})}
self.addEventListener('fetch',function(e){
var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
if(u.origin===location.origin){
e.respondWith(fetch(r).then(function(x){var y=x.clone();caches.open(V).then(function(c){c.put(r,y)});return x}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('./index.html')})}));
return}
if(/arcgisonline\.com|openstreetmap\.org|cdnjs\.cloudflare\.com/.test(u.host)){
e.respondWith(caches.open(T).then(function(c){return c.match(r).then(function(m){
if(m)return m;
return fetch(r).then(function(x){if(x.ok||x.type==='opaque'){c.put(r,x.clone());trim(c)}return x})
})}))}
});
