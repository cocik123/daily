// 과목 전환 화면만 저장한다. 각 과목은 그 앱의 sw.js가 저장한다. 고칠 때마다 이 번호를 올린다.
// 캐시는 앱별이 아니라 주소(origin) 단위라서, 지울 때 내 접두어(daily-)만 지운다.
const V='daily-v10';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('daily-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;
 if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 const saved=()=>caches.open(V).then(c=>c.match(q,{ignoreSearch:true})),any=async()=>(await saved())||Response.error();
 // 저장본이 있으면 바로 연다. 신호를 기다리지 않는다. 새 판은 sw.js가 바뀐 것을 브라우저가 알아채 받아 두고, 다음에 열 때 나온다
 e.respondWith(saved().then(r=>r||fetch(q,{cache:'no-cache'})).catch(any));
});
