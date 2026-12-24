/* 우리 어디 갈까: 인터넷 없이도 열리게 하는 파일
   앱 파일은 이름 뒤에 내용 표시(?v=)가 붙어 있어 바뀐 것만 다시 받는다.
   새 버전은 뒤에서 받아 두고, 앱이 쉬는 사이에 바꾼다. */
const VERSION='fd9d7dd56a',CUR='trip-app-'+VERSION,FONTS='trip-fonts';
const FILES=["index.html", "manifest.webmanifest", "app.js?v=2fa43ec0", "areas.js?v=f317ce17", "flights.js?v=063dcfff", "geo.js?v=c931aefd", "geo_w.js?v=4e476041", "hero.webp?v=291d7de9", "hero_w.webp?v=81201e64", "home.js?v=9dd422b9", "icon-180.png?v=b2558334", "icon-192.png?v=47c7df13", "icons.js?v=eb5521e4", "icons.webp?v=727c5700", "icons_w.webp?v=021ccdbf", "keys.webp?v=652207fb", "map.js?v=5aafb798", "paper.webp?v=5d42f725", "places.js?v=6147ceea", "spots.js?v=a9ce651f", "store.js?v=3b7dda21", "wash.webp?v=c77400c0", "web.js?v=6120d2b8", "world.js?v=b6c17b04", "world_icons.js?v=68a21b9f", "world_places.js?v=855728c3"];
const page=()=>new URL('index.html',self.registration.scope).href,mine=k=>k.startsWith('trip-app-');
// Safari는 다른 주소로 넘어온 응답을 화면에 쓰지 못한다
const clean=async r=>r.redirected?new Response(await r.blob(),{status:r.status,headers:r.headers}):r;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CUR);
  for(const f of FILES){const u=new URL(f,self.registration.scope).href;if(await c.match(u))continue;const old=u==page()?null:await caches.match(u);if(old){await c.put(u,old);continue}const r=await clean(await fetch(new Request(u,{cache:u==page()?'reload':'default'})));if(!r.ok)throw Error(f);await c.put(u,r)}
  await self.skipWaiting()})()));
// 바로 앞 버전은 남겨 둔다: 열려 있던 화면이 늦게 부르는 파일까지 그대로 쓰도록
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(mine).filter(x=>x!=CUR);await Promise.all(k.slice(0,-1).map(x=>caches.delete(x)));await self.clients.claim();
  // 첫 버전(시계 뒤가 뿌옇게 되는 설정)을 열어 둔 화면은 한 번 새로 열어, 홈 화면에 추가할 때 예전 설정이 따라가지 않게 한다
  if(k.includes('trip-app-b2878f3624'))for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{}) /* 기다리면 서로 멈춘다 */})()));
const photo=id=>new Promise((ok,no)=>{const r=indexedDB.open('trip-diary',1);r.onupgradeneeded=()=>{r.result.createObjectStore('docs');r.result.createObjectStore('blobs')};r.onerror=()=>no(r.error);r.onsuccess=()=>{const d=r.result;d.onversionchange=()=>d.close();const q=d.transaction('blobs').objectStore('blobs').get(id);q.onsuccess=()=>{d.close();ok(q.result)};q.onerror=()=>{d.close();no(q.error)}}});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;const u=new URL(q.url);
 if(/^(fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net)$/.test(u.hostname))return e.respondWith((async()=>{const c=await caches.open(FONTS),h=await c.match(q);if(h)return h;try{const r=await fetch(q);if(r.ok||r.type=='opaque')e.waitUntil(c.put(q,r.clone()).catch(()=>{}));return r}catch{return new Response('',{status:504})}})());
 if(u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
 const b=u.pathname.match(/\/_blob\/([\w-]+)$/);
 if(b)return e.respondWith(photo(b[1]).then(p=>p?new Response(p.buf,{headers:{'Content-Type':p.type,'Cache-Control':'private, max-age=31536000, immutable'}}):new Response('',{status:404}),()=>new Response('',{status:404})));
 if(q.mode=='navigate')return e.respondWith((async()=>{const h=await(await caches.open(CUR)).match(page());if(h)return h;try{return await clean(await fetch(q))}catch{return new Response('<meta charset=utf-8><p>인터넷에 연결되면 다시 열어 주세요.',{status:503,headers:{'Content-Type':'text/html;charset=utf-8'}})}})());
 e.respondWith((async()=>(await caches.match(q))||fetch(q))())});
