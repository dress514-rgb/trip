// 홈 화면용 덧붙임: 설치 안내, 인터넷 없이 열기, 기록 보관
{
const $=i=>document.getElementById(i),UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||/Mac/.test(UA)&&navigator.maxTouchPoints>1,APP=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches,INAPP=/KAKAOTALK|NAVER\(|Instagram|FBAN|FBAV|Line\//i.test(UA);
let tt;const toast=s=>{const t=$('toast');t.textContent=s;try{t.hidePopover();t.showPopover()}catch{}clearTimeout(tt);tt=setTimeout(()=>{try{t.hidePopover()}catch{}},3200)};
const LS={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
// 아이폰은 화면 맨 위에 붙은 진한 띠의 색으로 시계 뒤를 칠한다. 띠가 없거나 속이 비치면 그 자리가 뿌옇게 번진다.
// 색이 바뀌면 띠를 새것으로 갈아 끼워야 다시 읽는다
const R=document.documentElement,cap=()=>{const o=$('cap'),n=o.cloneNode(false);o.replaceWith(n);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=R.dataset.pack=='wd'?'#1c3a5e':'#2b2a55'};
{let p=R.dataset.pack||'kr';new MutationObserver(()=>{const q=R.dataset.pack||'kr';if(q!=p){p=q;setTimeout(cap,260)}}).observe(R,{attributes:true,attributeFilter:['data-pack']})}
window.tripTop=$('cap').offsetHeight||12;
// 예전 설정으로 추가한 아이콘: 화면이 시계 뒤까지 올라가 있다
R.toggleAttribute('data-old',APP&&IOS&&window.tripTop>12&&innerHeight>innerWidth);
document.documentElement.toggleAttribute('data-app',APP);
{const f=()=>R.toggleAttribute('data-dn',scrollY>24);addEventListener('scroll',f,{passive:true});f()}

// ---- 홈 화면에 추가하기
let ask=null;const guide=()=>{if($('hlp').open)$('hlp').close();$('dApp').showModal()};
if(IOS&&!APP){window.tripGuide=true;$('ha').hidden=false;$('ha').onclick=guide;$('dApp').classList.toggle('in',INAPP);if(!LS.get('trip-look'))setTimeout(()=>{if(!document.querySelector('dialog[open]'))guide()},600)}
$('dLook').onclick=()=>{LS.set('trip-look',1);$('dApp').close();if(!LS.get('trip-hi')){LS.set('trip-hi',1);$('hlp').showModal()}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();if(APP)return;ask=e;$('ha').hidden=false;$('ha').onclick=async()=>{$('hlp').close();ask.prompt();await ask.userChoice.catch(()=>{});ask=null;$('ha').hidden=true}});

// ---- 기록 보관과 불러오기
let file=null;const kept=()=>{const d=LS.get('trip-kept');$('tfn').innerHTML='기록은 이 휴대폰 안에만 있고, 앱을 지우면 함께 지워져요.'+(/^\d{4}-\d\d-\d\d$/.test(d||'')?`<br>마지막 보관 ${+d.slice(5,7)}월 ${+d.slice(8)}일`:'')};kept();
const done=()=>{const d=new Date,z=x=>String(x).padStart(2,'0');LS.set('trip-kept',`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}`);file=null;$('tfs').textContent='기록 보관하기';kept()};
$('tfs').onclick=async()=>{const b=$('tfs');try{
 if(!file){if(!window.tripFile?.count())return toast('아직 보관할 기록이 없어요.');b.disabled=true;b.textContent='준비하는 중';file=await tripFile.make()}
 if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});done()}catch(e){if(e.name=='AbortError'){file=null;b.textContent='기록 보관하기'}else if(e.name=='NotAllowedError')b.textContent='준비됐어요. 한 번 더 누르세요';else throw e}}
 else{const a=document.createElement('a'),u=URL.createObjectURL(file);a.href=u;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),6e4);done();toast('기록 파일을 저장했어요.')}
 }catch{file=null;b.textContent='기록 보관하기';toast('기록 파일을 만들지 못했어요. 다시 해 주세요.')}finally{b.disabled=false}};
$('hlp').addEventListener('close',()=>{file=null;$('tfs').textContent='기록 보관하기'});
$('tfi').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const h=LS.get('trip-home');try{toast('기록을 불러오는 중이에요.');const n=await tripFile.read(f);$('hlp').close();toast(n?`기록 ${n}개를 불러왔어요.`:'파일에 기록이 없어요.');if(LS.get('trip-home')!=h)setTimeout(()=>location.reload(),1200)}catch(x){toast(x?.code=='shape'?'우리 어디 갈까에서 보관한 파일이 아니에요.':x?.code=='quota_or_state'?'휴대폰 저장 공간이 부족해요.':'불러오지 못했어요. 다시 해 주세요.')}};

// ---- 인터넷 없이 열기, 새 버전으로 바꾸기
if('serviceWorker'in navigator&&isSecureContext){const had=!!navigator.serviceWorker.controller;let fresh=false,touched=false;addEventListener('pointerdown',()=>touched=true,{once:true,passive:true});
 const go=()=>{if(fresh&&!document.querySelector('dialog[open]')&&!$('map')?.classList.contains('br'))location.reload()};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||fresh)return;fresh=true;if(!touched)go()});
 // 쓰는 중이면 두었다가, 앱을 나갔다 들어올 때 바꾼다
 document.addEventListener('visibilitychange',()=>{if(document.hidden)return;go();navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})});
 const reg=()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});document.readyState=='complete'?reg():addEventListener('load',reg,{once:true})}
}
