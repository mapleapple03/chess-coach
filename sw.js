/* Chess Coach — service worker
   Cache-first untuk kerangka aplikasi, jadi setelah dibuka sekali aplikasi
   jalan tanpa internet sama sekali. Data pengguna TIDAK lewat sini: ia hidup
   di localStorage perangkat, bukan di cache ini.
   Naikkan CACHE (mis. v2) setiap kali berkas aplikasi diubah agar HP mengambil versi baru. */

var CACHE = 'chess-coach-v1';
var ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE)
      .then(function(c){ return c.addAll(ASSETS); })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){ return k === CACHE ? null : caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;
  var url = new URL(req.url);
  if(url.origin !== location.origin) return;           // hanya berkas milik aplikasi

  /* Buka aplikasi: tampilkan versi tersimpan seketika, segarkan di latar belakang
     sehingga versi baru dipakai pada peluncuran berikutnya. */
  if(req.mode === 'navigate'){
    e.respondWith(
      caches.match('./index.html').then(function(hit){
        var net = fetch('./index.html', {cache:'no-cache'}).then(function(res){
          if(res && res.ok){
            var copy = res.clone();
            caches.open(CACHE).then(function(c){ c.put('./index.html', copy); });
          }
          return res;
        }).catch(function(){ return hit; });
        return hit || net;
      })
    );
    return;
  }

  /* Selain itu: cache dulu, jaringan sebagai cadangan. */
  e.respondWith(
    caches.match(req).then(function(hit){
      if(hit) return hit;
      return fetch(req).then(function(res){
        if(res && res.ok && res.type === 'basic'){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); });
        }
        return res;
      });
    })
  );
});

self.addEventListener('message', function(e){
  if(e.data === 'skipWaiting') self.skipWaiting();
});
