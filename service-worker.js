const cacheName = 'atlas-v3-3'
const files = [
  "./",
  "./index.html",
  "./manifest.json",
  "./app.js",
  "./app.css",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/4.jpg",
  "./images/5.jpg",
  "./images/15.jpg",
  "./images/17.jpg",
  "./images/16.jpg",
  "./images/7.jpg",
  "./images/0.jpg",
  "./images/3.jpg",
  "./images/10.jpg",
  "./images/14.jpg",
  "./images/1.jpg",
  "./images/9.jpg",
  "./images/13.jpg",
  "./images/2.jpg",
  "./images/8.jpg",
  "./images/11.jpg",
  "./images/6.jpg"
]
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  await cache.addAll(files)
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for (const key of await caches.keys()) if (key.startsWith('atlas-v3-') && key!==cacheName) await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const request = event.request
  if (request.method!=='GET'||new URL(request.url).origin!==self.location.origin) return
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    const cached=await cache.match(request,{ignoreSearch:true})
    if (cached) return cached
    try { return await fetch(request) }
    catch {
      if(request.mode==='navigate') return cache.match('./index.html')
      return Response.error()
    }
  })())
})
