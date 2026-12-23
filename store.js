// 홈 화면용: 기록과 사진을 이 휴대폰 안에 저장한다. app.js가 쓰는 창구(window.claude)와 같은 모양으로 만든다
{
const COLS=['visits','likes','mine','fills','missions'],DBN='trip-diary',fail=c=>Object.assign(Error(c),{code:c});
let dbp=null;
const open=()=>dbp||=new Promise((ok,no)=>{const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>{r.result.createObjectStore('docs');r.result.createObjectStore('blobs')};r.onsuccess=()=>{r.result.onclose=()=>{dbp=null};r.result.onversionchange=()=>{r.result.close();dbp=null};ok(r.result)};r.onerror=()=>{dbp=null;no(r.error)}});
// 저장이 끝난 것을 확인하고 나서 끝났다고 알린다
const work=async(store,mode,f)=>{const d=await open();return new Promise((ok,no)=>{let t;try{t=d.transaction(store,mode)}catch(e){dbp=null;return no(e)}const r=f(t);t.oncomplete=()=>ok(r&&'result'in r?r.result:undefined);t.onabort=t.onerror=()=>no(t.error?.name=='QuotaExceededError'?fail('quota_or_state'):t.error||fail('save'))})};
const M=Object.fromEntries(COLS.map(c=>[c,new Map])),subs=Object.fromEntries(COLS.map(c=>[c,new Set]));
const snap=c=>({docs:[...M[c]].map(([id,v])=>({id,data:()=>v})),metadata:{fromCache:false}}),tell=c=>subs[c].forEach(f=>f(snap(c)));
const load=async()=>{const d=await open();await new Promise((ok,no)=>{const q=d.transaction('docs').objectStore('docs').openCursor();COLS.forEach(c=>M[c].clear());q.onsuccess=()=>{const k=q.result;if(!k)return ok();const i=k.key.indexOf('/'),c=k.key.slice(0,i);if(M[c])M[c].set(k.key.slice(i+1),k.value);k.continue()};q.onerror=()=>no(q.error)})};
let ready=null;const start=()=>ready||=load().catch(e=>{ready=null;throw e});
// 저장 공간을 함부로 비우지 말라고 휴대폰에 부탁한다
let asked=false;const keep=()=>{if(asked)return;asked=true;navigator.storage?.persist?.().catch(()=>{})};
const db={collection:c=>({onSnapshot(f,no){subs[c].add(f);start().then(()=>f(snap(c)),e=>no?.(e));return()=>subs[c].delete(f)}}),
 doc:p=>{const i=p.indexOf('/'),c=p.slice(0,i),id=p.slice(i+1);return{
  get:async()=>{await start();const v=M[c]?.get(id);return{exists:v!=null,data:()=>v,metadata:{fromCache:false}}},
  set:async v=>{await start();keep();v=JSON.parse(JSON.stringify(v));await work('docs','readwrite',t=>t.objectStore('docs').put(v,p));M[c].set(id,v);tell(c)},
  delete:async()=>{await start();await work('docs','readwrite',t=>t.objectStore('docs').delete(p));M[c].delete(id);tell(c)}}}};
const rid=()=>'p'+Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join('');
const assets={upload:async b=>{keep();const id=rid(),buf=await b.arrayBuffer();await work('blobs','readwrite',t=>t.objectStore('blobs').put({type:b.type||'image/jpeg',buf},id));return{id}},delete:id=>work('blobs','readwrite',t=>t.objectStore('blobs').delete(id))};
window.claude={use:async n=>{if(n=='db'){await start();return db}return n=='assets'?assets:null}};

// ---- 기록 파일로 보관하기와 불러오기
const b64=buf=>{const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)},un64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
const okI=s=>/^[\w-]{4,64}$/.test(s);
window.tripFile={
 async make(){await start();const out=['{"app":"woori-trip","v":1,"at":',JSON.stringify(new Date().toISOString()),',"docs":',JSON.stringify(Object.fromEntries(COLS.map(c=>[c,Object.fromEntries(M[c])])))];
  let home='null';try{home=localStorage.getItem('trip-home')||'null'}catch{}out.push(',"home":',home,',"blobs":{');
  const ids=new Set;for(const c of['visits','fills'])for(const v of M[c].values())for(const i of[v.photo,v.thumb])if(i&&okI(i))ids.add(i);
  let n=0;for(const id of ids){const b=await work('blobs','readonly',t=>t.objectStore('blobs').get(id));if(b)out.push(n++?',':'',JSON.stringify(id),':',JSON.stringify([b.type,b64(b.buf)]))}out.push('}}');
  const d=new Date,z=x=>String(x).padStart(2,'0');return new File([new Blob(out)],`우리어디갈까_${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}.json`,{type:'application/json'})},
 count:()=>COLS.reduce((s,c)=>s+M[c].size,0),
 async read(file){let j;try{j=JSON.parse(await file.text())}catch{throw fail('shape')}if(j?.app!='woori-trip'||!j.docs)throw fail('shape');await start();keep();
  const D=[];for(const c of COLS)for(const[id,v]of Object.entries(j.docs[c]||{}))if(okI(id)&&v&&typeof v=='object'&&v.place!==null)D.push([c,id,v]);
  // 사진을 먼저, 기록을 나중에: 중간에 끊겨도 사진 없는 기록이 남지 않는다
  for(const[id,b]of Object.entries(j.blobs||{}))if(okI(id)&&Array.isArray(b)&&/^image\/(jpeg|png|webp)$/.test(b[0]))await work('blobs','readwrite',t=>t.objectStore('blobs').put({type:b[0],buf:un64(b[1])},id));
  await work('docs','readwrite',t=>{const s=t.objectStore('docs');D.forEach(([c,id,v])=>s.put(v,c+'/'+id))});D.forEach(([c,id,v])=>M[c].set(id,v));COLS.forEach(tell);
  const h=j.home;if(h&&typeof h.n=='string'&&isFinite(h.y)&&isFinite(h.x))try{localStorage.getItem('trip-home')||localStorage.setItem('trip-home',JSON.stringify({n:h.n.slice(0,60),y:+h.y,x:+h.x}))}catch{}
  return D.length}};
}
