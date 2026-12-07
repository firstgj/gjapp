/* 예전 주소용 정리 서비스워커 (2026-12-07): 옛날 앱 설정을 지우고 새 주소로 보냄 */
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil((async function(){
  try{var k=await caches.keys();await Promise.all(k.map(function(x){return caches.delete(x)}))}catch(_){}
  try{await self.registration.unregister()}catch(_){}
  try{var cs=await self.clients.matchAll({type:"window"});cs.forEach(function(c){try{var u=new URL(c.url);c.navigate("https://app.firstgj.kr"+(u.pathname.replace(/^\/gjapp/,"")||"/")+u.search+u.hash)}catch(_){}})}catch(_){}
})())});
