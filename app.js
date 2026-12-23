{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),RM=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const sync=(a,b)=>{const A=[...a.childNodes],B=[...b.childNodes];B.forEach((n,i)=>{const o=A[i];if(!o)a.append(n);else if(o.nodeType!=n.nodeType||o.nodeName!=n.nodeName||(o.id||'')!=(n.id||''))o.replaceWith(n);else if(n.nodeType==1){for(const x of[...o.attributes])if(!n.hasAttribute(x.name)&&!(x.name=='open'&&o.nodeName=='DETAILS'))o.removeAttribute(x.name);for(const x of[...n.attributes])if(o.getAttribute(x.name)!=x.value){o.setAttribute(x.name,x.value);if(x.name=='value')o.value=x.value}sync(o,n)}else if(o.data!=n.data)o.data=n.data});A.slice(B.length).forEach(n=>n.remove())};
Object.defineProperty(Element.prototype,'soft',{configurable:true,set(v){const t=document.createElement('template'),g=this instanceof SVGElement;t.innerHTML=g?`<svg>${v}</svg>`:v;sync(this,g?t.content.firstChild:t.content)}});
// 종이는 그대로 두고 속 내용만 부드럽게 바꾼다
const melt=(f,l)=>{f();if(!RM())(l||[...document.querySelectorAll('main>section:not([hidden])>:not(.tape)')]).forEach(e=>e.animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:460,easing:'cubic-bezier(.22,.8,.3,1)'}))};
// 글꼴은 따로 받아 오고, 늦으면 기다리지 않고 화면부터 보여 준다
{const F=[...document.querySelectorAll('link.ff')],on=()=>F.every(l=>l.ok)&&document.documentElement.classList.add('ffok');F.forEach(l=>{const f=()=>{l.ok=1;l.media='all';on()};if(l.sheet)f();else{l.addEventListener('load',f,{once:true});l.addEventListener('error',f,{once:true})}})}
// 확장팩: kr 국내편, wd 세계편
Object.assign(MAPS,{wd:Object.fromEntries(Object.entries(ZONE_W).map(([k,v])=>[k,v[0]]))});MID.wd=Object.fromEntries(Object.entries(ZONE_W).map(([k,v])=>[k,v.slice(1)]));
// 지도 윤곽은 앱이 뜬 뒤에 따로 불러와 빈 칸을 채운다(split.js가 뺀 순서 그대로)
const GOT={},GEO={},geoK=()=>st.pk=='wd'?'wd':'kr';
const pour=k=>{let i=0;if(k=='kr'){const G=window.GEO_K;for(const m of['kr','se'])for(const r of Object.keys(MAPS[m]))MAPS[m][r]=G[i++];for(const r of Object.keys(SIDO))SIDO[r][0]=G[i++];for(const m of['kr','se'])for(const c of CELLS[m])c[2]=G[i++];window.GEO_K=null}
 else{const G=window.GEO_W;for(const r of Object.keys(ZONE_W))MAPS.wd[r]=ZONE_W[r][0]=G[i++];for(const c of CELLS.wd)c[2]=G[i++];NK_W=G[i];window.GEO_W=null}GOT[k]=true};
const bring=src=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.onload=ok;e.onerror=()=>{e.remove();no(Error(src))};document.head.append(e)}),nap=t=>new Promise(r=>setTimeout(r,t));
// 끊기면 두 번 더 해 본다
const fetch3=async src=>{for(let i=0;;i++)try{return await bring(src)}catch(e){if(i>1)throw e;await nap(900*(i+1))}};
const geoGet=k=>GEO[k]??=fetch3(k=='wd'?'geo_w.js?v=4e476041':'geo.js?v=c931aefd').then(()=>{pour(k);if(geoK()!=k)return;if(st.tab==1&&!$('map').classList.contains('mv'))map();if($('res').open&&!$('out').hidden)draw()},e=>{GEO[k]=null;throw e});
const L={S:'바다',M:'산·숲',G:'꽃구경',K:'산책',F:'맛집',C:'카페',X:'사진 명소',N:'야경',H:'역사·문화',R:'실내',P:'액티비티',D:'드라이브',I:'섬',W:'강·호수·계곡',U:'전시·박물관',O:'온천·휴식',A:'동물',V:'전망',d:'둘이서',k:'아이랑',p:'부모님이랑',s:'혼자',1:'봄',2:'여름',3:'가을',4:'겨울',트:'트립어드바이저',포:'포브스',미:'미쉐린',유:'유네스코',a:'5시간 안쪽',b:'10시간 안쪽',c:'10시간 넘게'};
// 여러 곳 추가할 때 알아듣는 다른 말
const SYN={한옥:'H',역사:'H',시장:'F',먹거리:'F',골목:'C',정원:'G',꽃:'G',체험:'P',놀거리:'P',사진:'X',산:'M',숲:'M',강:'W',호수:'W',계곡:'W',전시:'U',박물관:'U',온천:'O',휴식:'O',커플:'d',아이:'k',부모님:'p'};
// 그림 키워드: keys.webp 순서 그대로
const PICS=[...'SMGKFCXNHRPD'],MORES={kr:[['누구랑','dkps'],['계절','1234'],['그 밖에','IWUOAV']],wd:[['가는 데 걸리는 시간','abc'],['누구랑','dkps'],['가기 좋은 때','1234'],['그 밖에','IWUOAV']]},ORS=['1234','abc'],MKS='트포미유';
const W=()=>st.pk=='wd',inP=p=>!!p&&(p.m=='wd')==W();
const REG={kr:['인천','경기','강원','충북','충남','전북','전남','경북','경남','부산','제주'],se:Object.keys(MAPS.se),wd:Object.keys(BOX_W)};
const RN={충남:'충남·대전·세종',전남:'전남광주',경북:'경북·대구',경남:'경남·울산'},rn=r=>RN[r]||r;
const ALIAS={대전:'충남',세종:'충남',광주:'전남',대구:'경북',울산:'경남',경상북도:'경북',경상남도:'경남',전라북도:'전북',전라남도:'전남',충청북도:'충북',충청남도:'충남',강원도:'강원',경기도:'경기',제주도:'제주',옹진군:'인천',옹진:'인천'};
const GU=Object.fromEntries(CELLS.se.map(c=>[c[0],c[1]]));
const VB={kr:[-45,-20,625,800],se:[0,15,540,445],wd:VB_W};
// 여행지 id는 이름에서 만들어요. 이름을 바꾸면 저장된 기록과 연결이 끊기니 주의.
const hash=s=>{let a=5381,b=52711;for(const c of s){const n=c.codePointAt(0);a=(a*33^n)>>>0;b=(b*31^n)>>>0}return a.toString(36)+b.toString(36)};
const MKT={T:'트',F:'포',M:'미',G:'미',H:'미',U:'유',C:''};
const BASE=['kr','se','wd'].flatMap(m=>PLACES[m].map(([n,r,gu,x,y,t,d,ci,ic,h])=>({id:hash(m+n),m,n,r,gu,x,y,t:t+(/(^|;)p/.test(SPOTS[m+n]||'')&&!t.includes('X')?'X':'')+(m=='wd'?[...new Set(MARK_W[n].map(k=>MKT[k[0]]))].join(''):''),d,ci,ic,h})));
const jit=(id,k)=>(parseInt(hash(id+k).slice(0,5),36)%100/100-.5);
const cellAt=(m,r,n)=>{n={제주시:'제주시내',서귀포시:'서귀포시내',옹진군:'영흥면',울릉군:'울릉읍'}[n]||n;return CELLS[m].findIndex(c=>c[0]==n&&(!r||c[1]==r))};
const spot=o=>{if(o.ci==null&&o.ce)o={...o,ci:cellAt(o.m,o.r,o.ce)};if(!(o.ci>=0))o={...o,ci:null};if(o.x!=null)return o;const e=o.ci!=null&&CELLS[o.m][o.ci],c=e?[e[7],e[8]]:MID[o.m][o.r]||[300,300],w=o.m=='wd'?e?2:20:e?8:34;return{...o,x:c[0]+jit(o.id,'x')*w,y:c[1]+jit(o.id,'y')*w}};
// 칸이 속한 확대 묶음: 시·도, 광역시, 먼 섬
const zoneOf=c=>c[10]||'서울',CITIES=['부산','인천','대구','대전','광주','울산'],cityOf=c=>{const z=zoneOf(c);return CITIES.includes(z)?z:['백령','섬'].includes(z)?'인천 옹진군':z=='울릉'?'울릉군':''};
const cname=c=>{if(c[11])return c[0].startsWith(c[11])?c[0]:c[11]+' '+c[0];const y=cityOf(c);return y?y+' '+c[0]:c[0]};
const town=p=>p.gu||(p.ci!=null?p.m=='se'?CELLS.se[p.ci][0]:cname(CELLS[p.m][p.ci]):p.ce||rn(p.r));
const addr=p=>{if(p.m=='wd')return p.ci==null||p.r=='일본'?town(p):NAME[p.r]+', '+town(p);if(p.m=='se')return'서울 '+town(p);if(p.ci==null)return p.ce||rn(p.r);const c=CELLS.kr[p.ci],z=zoneOf(c);return CITIES.includes(z)||z=='세종'||['백령','섬'].includes(z)?town(p):p.r+' '+town(p)};

// ---- 추천 스팟
const KIND={v:'볼거리',p:'사진',f:'먹거리'};
const spots=p=>p.own?[]:(SPOTS[p.m+p.n]||'').split(';').filter(Boolean).map(s=>{const[n,...m]=s.slice(1).split(':');return{k:s[0],n,m:m.join(':')}});
// 먹거리는 네이버 지도에서 그 동네 가게를, 볼거리·사진은 네이버에서 사진과 후기를 찾는다
const look=(p,s)=>{if(p.m=='wd'){const o=p.n.split('·')[0],w=s.n.includes(o)?s.n:o+' '+s.n;return(s.k=='f'?'https://www.google.com/maps/search/?api=1&query=':'https://search.naver.com/search.naver?query=')+encodeURIComponent(w)}const t=p.m=='se'?p.gu:(p.ci!=null&&CITIES.includes(zoneOf(CELLS.kr[p.ci]))?zoneOf(CELLS.kr[p.ci]):p.ci!=null?CELLS.kr[p.ci][0]:rn(p.r)).replace(/^(.{2,})[시군읍면]$/,'$1'),o=p.n.split('·')[0],k=s.k=='f'?t:o,w=s.n.includes(k)?s.n:k+' '+s.n;return(s.k=='f'?'https://map.naver.com/p/search/':'https://search.naver.com/search.naver?query=')+encodeURIComponent(w)};
// 스팟마다 할 일을 하나씩 붙여 미션으로 만든다. 여행지마다 늘 같은 미션이 나온다
const pickBy=(l,s)=>l[parseInt(hash(s).slice(0,5),36)%l.length];
const DO=[[/(거리|골목|맛집|빵집|노포|찻집|시장|먹거리)$/,['들러서 하나 골라 먹기','제일 줄이 긴 집 찾아보기']],[/전망대|전망|타워|정상/,['멀리 보이는 것 세 가지 찾기','바람 맞으며 1분 쉬기','우리 집은 어느 쪽인지 가리켜 보기']],[/체험|강습|열차|케이블카|모노레일|루지|짚|유람선|여행선|카약|카누|테우|보트|돛배|곤돌라|자전거|코스터|익스프레스|메가스톰|파도풀|유수풀|디거|글라이더|활공장|썰매|봅슬레이|스카이워크|출렁다리|구름다리/,['망설이지 말고 한 번 해 보기','해 보고 한 줄 후기 남기기','무섭지 않은 척해 보기']],[/(길|산책로|탐방로|둘레길|잔도|코스|숲|계곡|오름|산|봉)$/,['끝까지 걸어 보기','걸으면서 노래 한 곡 듣기','가장 마음에 드는 자리에서 쉬어 가기']],[/박물관|미술관|기념관|전시|과학관|문학관|도서관|아쿠아|식물원|온실|극장|센터|뮤지엄/,['제일 마음에 드는 것 하나씩 고르기','기억에 남는 설명 한 줄 적기','기념품 가게 구경하기']],[/(사|암|탑|불|대불|관음상|성당|성지|궁|전|각|루|정|서원|고택|생가|향교)$/,['조용히 소원 하나 빌기','가까이서 무늬 하나 찾아보기','처마 끝 하늘 올려다보기']],[/해수욕장|해변|해안|바다|호수|폭포|강|저수지|습지|항|포구/,['물소리 1분 동안 듣기','물가에 서서 발 사진 찍기','예쁜 색 하나 찾아 말하기']]];
const MK=[/(시장|카페거리|카페 거리|카페골목)$/,['들러서 하나 골라 먹기','구경하다 마음에 드는 가게 하나 찜하기']],WL=[/(성|읍성|산성|문|교|대|마을|공원|정원|광장|관)$/,['천천히 한 바퀴 돌아보기','제일 좋은 자리 하나 찾기','사진 말고 눈으로 1분 바라보기']];
const TODO={p:['인증샷 남기기','서로 한 장씩 찍어 주기','하늘까지 넣어서 찍기','뒷모습 한 장 남기기','같은 포즈로 찍어 보기'],f:['먹어 보고 별점 매기기','첫 입 표정 찍기','하나 시켜서 나눠 먹기','먹기 전에 사진부터 찍기'],v:['천천히 한 바퀴 둘러보기','제일 좋은 자리 하나 찾기','10분 동안 가만히 있어 보기','여기 처음 온 기분 한마디로 말하기']};
const SECRET=['여기서 들은 노래 한 곡을 이번 여행 노래로 정하기','작은 기념품이나 엽서 하나 사기','오늘을 한 단어로 적어 두기','처음 보는 간식 하나 먹어 보기','길에서 만난 예쁜 간판 찍기','하늘 색이 바뀌는 순간 보기','오늘 제일 좋았던 순간 말해 주기','다시 올 이유 하나 만들기'];
// 어디서나 할 수 있는 미션: 가기 어렵거나 못 하는 미션 대신 쓴다
const EASY=['길에서 만난 예쁜 문이나 창문 찍기','편의점이나 마트에서 처음 보는 간식 사기','벤치에 앉아 5분 쉬기','지나가는 고양이나 강아지, 새 찾아보기','오늘 하늘 사진 한 장 남기기','마음에 드는 간판 하나 고르기','걷다가 들리는 소리 세 가지 적기','길게 늘어진 그림자 사진 찍기','이곳 냄새를 한 단어로 말하기','여기 사는 사람처럼 10분 걸어 보기','제일 좋은 색 하나 골라 그 색 찾기','오늘 고마웠던 일 하나 말해 주기','나뭇잎이나 돌 하나 자세히 들여다보기','돌아가는 길에 마실 것 하나 사기','다음에 같이 올 사람 한 명 떠올리기','여행 노래 한 곡 정하기'];
const EASYN={v:'어디서나',p:'어디서나',f:'어디서나'};
// 바꾼 내용은 missions 기록의 alt에 남는다: {k:'t',i} 할 일 바꿈, {k:'e',i} 어디서나 미션, {k:'w',s} 직접 쓴 것. off는 뺀 미션
const mdoc=id=>DB.missions.get(id)||{},altOf=id=>{const o=mdoc(id).alt;return o&&typeof o=='object'?o:{}},offOf=id=>{const o=mdoc(id).off;return Array.isArray(o)?o:[]};
const todoL=s=>[...new Set([...((s.k=='p'?null:(s.k=='f'?DO.slice(0,1):[MK,...DO.slice(1),WL]).find(([r])=>r.test(s.n))?.[1])||[]),...TODO[s.k]])];
const quests=p=>quests0(p).map(s=>{const o=altOf(p.id)[s.key];if(!o)return s;if(o.k=='t'){const l=todoL(s).filter(x=>x!=s.todo);return{...s,todo:l[(+o.i||0)%l.length],ch:1}}if(o.k=='e')return{...s,k0:s.k,n:'어디서나 미션',m:'',todo:EASY[((+o.i||0)+parseInt(hash(p.n+s.key).slice(0,4),36))%EASY.length],ch:1,free:1};return{...s,n:'우리가 정한 미션',m:'',todo:String(o.s||'').slice(0,60)||s.todo,ch:1,free:1}});
const live=p=>{const f=offOf(p.id);return quests(p).filter(s=>!f.includes(s.key))};
const quests0=p=>{const l=spots(p),had=new Set;return l.length?l.map(s=>{const L=s.k=='p'?TODO.p:(s.k=='f'?DO.slice(0,1):[MK,...DO.slice(1),WL]).find(([r])=>r.test(s.n))?.[1]||TODO[s.k];let i=L.indexOf(pickBy(L,p.n+s.n)),n=0;while(had.has(L[i])&&n++<L.length)i=(i+1)%L.length;let t=L[i];if(had.has(t))t=TODO[s.k].find(x=>!had.has(x))||t;had.add(t);return{...s,key:s.k+s.n,todo:t}}):[{k:'p',n:'도착 인증샷',key:'g0',todo:'도착하자마자 한 장 찍기'},{k:'f',n:'이 동네 맛',key:'g1',todo:'여기서 제일 맛있는 것 찾기'},{k:'v',n:'우리 자리',key:'g2',todo:'마음에 드는 자리 하나 정하기'}]};
const doneOf=id=>{const d=DB.missions.get(id)?.done;return Array.isArray(d)?d:[]};
const score=p=>{const d=doneOf(p.id),l=live(p);return[l.filter(s=>d.includes(s.key)).length,l.length]},gold=p=>{const[n,t]=score(p);return n==t&&n>0};
const mtag=p=>{const[n,t]=score(p);return n?(n==t?', <b class="gd">미션 완료</b>':`, 미션 ${n}/${t}`):''};
let edQ=null; // 바꾸기를 펼친 미션
const spotBox=p=>{const l=live(p),off=quests(p).filter(s=>offOf(p.id).includes(s.key)),d=doneOf(p.id),[n,t]=score(p),g=gold(p),sx=d.includes('x'),xo=altOf(p.id).x;
 const act=(k,on,ch,x,lk='')=>{const ed=edQ&&edQ.id==p.id&&edQ.key==k,b=(o,t)=>`<button type="button" class="chip" data-ed="${o}" data-key="${esc(k)}" data-id="${p.id}">${t}</button>`;return on?'':ed?`<div class="qe">${edQ.w?`<label class="mut" for="qw">우리만의 미션</label><div class="qw"><input id="qw" maxlength="60" placeholder="예: 숙소 앞 카페에서 아침 먹기"><button type="button" class="sub" data-ed="save" data-key="${esc(k)}" data-id="${p.id}">저장</button></div>`:`<div class="chips">${lk}${b('t','할 일 바꾸기')}${x?'':b('e','쉬운 미션으로')}${b('w','직접 쓰기')}${x?'':b('off','빼기')}${ch?b('undo','처음으로'):''}</div>`}</div>`:''};
 const row=(k,on,b,c,ch,x,lk)=>`<div class="q ${on?'on':''}"><button type="button" class="ck" data-ms="${p.id}" data-key="${esc(k)}" aria-pressed="${on}" aria-label="${esc(b.n)} 미션 ${on?'취소':'완료'}"><svg viewBox="0 0 24 24" class="l" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></button>${c}${on?'<span></span>':`<button type="button" class="qb" data-ed="open" data-key="${esc(k)}" data-id="${p.id}" aria-expanded="${!!(edQ&&edQ.id==p.id&&edQ.key==k)}" aria-label="${esc(b.n)} 더 보기">···</button>`}${act(k,on,ch,x,lk)}</div>`;
 const xt=xo?.k=='w'?String(xo.s||'').slice(0,60):SECRET[(SECRET.indexOf(pickBy(SECRET,p.n))+(+xo?.i||0)+(xo?.k=='t'?1:0))%SECRET.length];
 return`<details class="fold"><summary>여행 미션 <span class="cnt ${g?'g':''}">${g?'모두 완료':n+' / '+t}</span></summary><div class="sp">${l.map(s=>row(s.key,d.includes(s.key),s,`<div><b>${esc(s.free?s.todo:s.n)}</b>${s.free?'':`<small>${esc(s.todo)}${s.m?`<br>${esc(s.m)}`:''}</small>`}</div>`,s.ch,0,p.own||s.free?'':`<a class="chip" href="${look(p,s)}" target="_blank" rel="noopener">${s.k=='f'?'가게 찾기':'사진·후기 보기'}</a>`)).join('')}${off.length?`<p class="lock">뺀 미션 ${off.length}개<button type="button" class="qt" data-ed="on" data-key="" data-id="${p.id}">다시 넣기</button></p>`:''}${g?row('x',sx,{n:'깜짝'},`<div><i class="kx">깜짝</i><b>깜짝 미션이 열렸어요</b><small>${esc(xt)}</small></div>`,!!xo,1):`<p class="lock"><svg viewBox="0 0 20 20" class="l" aria-hidden="true"><rect x="4" y="9" width="12" height="8" rx="2"/><path d="M7 9V6.500a3 3 0 0 1 6 0V9"/></svg>다 하면 깜짝 미션이 열려요</p>`}</div></details>`};

// ---- 색과 그림
const HUE={서울:'#cd9cbf',인천:'#93c3b8',경기:'#a6c897',강원:'#c8d088',충북:'#eaa8b5',충남:'#b3a2d8',전북:'#efcd72',전남:'#eeb081',경북:'#98c3d7',경남:'#7fa3cc',부산:'#cd9cbf',제주:'#eb9b8b'},PINKS=['#cd9cbf','#dba6b4','#bda3d3','#c78fa9','#b795c9','#d9b0cf'];
const SEH=['#cd9cbf','#eeb081','#a6c897','#efcd72','#b3a2d8','#7fa3cc','#eb9b8b','#93c3b8'];
const HUEW={동아시아:['#e0958c','#e8aa9c','#d9877f'],일본:['#eaa8b5','#e294a6','#f0bcc4'],동남아:['#8fc2a5','#a6cfae','#7fb39a'],'남·중앙아':['#eeb081','#e6a06f','#f3c096'],중동:['#e3c06a','#efcd72','#d8b25c'],유럽:['#9aa6d8','#b3a2d8','#86a6d0'],아프리카:['#d9a066','#e5b97a','#cf9160'],북미:['#7fa3cc','#98b8d9','#6f95c0'],중남미:['#a6c897','#c8d088','#93bd8a'],카리브:['#7fc8c4','#96d3c8','#6fbbbb'],오세아니아:['#98c3d7','#84b6cf','#acd0de']};
const hue=(m,i)=>{const c=CELLS[m][i];return m=='wd'?HUEW[c[1]][i%3]:m=='se'?SEH[REG.se.indexOf(c[1])]:CITIES.includes(zoneOf(c))||zoneOf(c)=='세종'?PINKS[i%6]:HUE[c[1]]};
const INKS=['#e08f8f','#eeb081','#efcd72','#c8d088','#8fc2a5','#98c3d7','#7fa3cc','#b3a2d8','#eaa8b5'];
const okC=s=>/^#[0-9a-f]{6}$/i.test(s||'')?s:'',okId=s=>/^[\w-]{8,64}$/.test(s||'')?s:'';
const RULE=[[/궁남지|연꽃|세미원/,'lotus'],[/벚꽃|매화|경화역/,'blossom'],[/케이블카|곤돌라/,'cable'],[/동굴|굴$|굴·/,'cave'],[/폭포|두타연/,'fall'],[/출렁다리|스카이워크|그랜드밸리/,'rope'],[/레일|기차|철도/,'train'],[/온천/,'onsen'],[/아쿠아|고래/,'whale'],[/양떼|팜랜드/,'sheep'],[/천문|과학관|우주/,'scope'],[/죽녹원|아홉산/,'bamboo'],[/다원|티 뮤지엄/,'tea'],[/등대|땅끝/,'light'],[/산성|읍성|수원화성|새재/,'wall'],[/공룡|자연사/,'dino'],[/고분|왕릉|선릉/,'tomb'],[/독일마을|프랑스/,'house'],[/바람의언덕/,'turbine'],[/식물원|정글돔/,'green'],[/도자/,'pottery']];
const icon=p=>{if(p.ic)return p.ic;const n=p.n;for(const[a,k]of RULE)if(a.test(n))return k;if(p.t.includes('H')){if(/(사|암|탑사|참성단)( |·|$)/.test(n))return'temple';if(/궁( |·|$|과)|종묘/.test(n))return'palace'}if(p.t.includes('M')&&/산( |·|$)/.test(n))return'mtn';return TAGICON[[...p.t].find(c=>TAGICON[c])]||'tree'};
const xy=k=>{const w=IKW.indexOf(k),i=w<0?Math.max(0,IK.indexOf(k)):w;return[i%10,Math.floor(i/10),w<0?'':'_w']};
const ico=k=>{const[x,y,w]=xy(k);return`<span class="ico${w}" style="--x:${x/9*100}%;--y:${y/(w?10:9)*100}%"></span>`},badge=p=>ico(icon(p));
// 지도(SVG) 안에 그림 한 칸 놓기
const spr=(k,x,y,s)=>{const[a,b,w]=xy(k);return`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="${a} ${b} 1 1"><image href="${w?'icons_w.webp?v=021ccdbf':'icons.webp?v=727c5700'}" width="10" height="${w?11:10}"/></svg>`};
const pk=(i,c='')=>`<span class="pk ${c}" style="--x:${i%4/3*100}%;--y:${Math.floor(i/4)/2*100}%"></span>`;
// 여행지에 어울리는 큰 그림
const mood=p=>{const f={I:'S',W:'K',U:'R',O:'C',A:'K',V:'X'},c=[...p.t].find(c=>PICS.includes(c)||f[c])||'K';return PICS.indexOf(PICS.includes(c)?c:f[c])};
// 우표
const post=p=>`<svg viewBox="0 0 76 88" aria-hidden="true"><rect x="3" y="3" width="70" height="82" fill="#efe6da" stroke="#fcfaf5" stroke-width="5" stroke-dasharray="0 7.600" stroke-linecap="round"/><rect x="10" y="10" width="56" height="68" fill="${p.ci!=null?hue(p.m,p.ci):p.m=='wd'?HUEW[p.r][0]:p.m=='kr'?HUE[p.r]:SEH[0]}" fill-opacity=".62"/>${spr(icon(p),12,18,52)}<g fill="none" stroke="#5b5079" stroke-opacity=".45" stroke-width="1.200"><circle cx="8" cy="72" r="15"/><circle cx="8" cy="72" r="10.500"/><path d="M24 64q6-4 12 0t12 0 12 0M25 70q6-4 12 0t12 0 12 0M24 76q6-4 12 0t12 0 12 0"/></g></svg>`;
const TOPW=new Map;BASE.forEach(p=>p.m=='wd'&&!TOPW.has(p.ci)&&TOPW.set(p.ci,[p.ic,p.n]));
const sight=(m,i)=>m=='wd'?TOPW.get(i)||SPOT_W[CELLS.wd[i][0]]||['globe','']:SPOT[CELLS[m][i][1]+' '+CELLS[m][i][0]]||['tree',''];
const face=(o,v)=>okId(v?.thumb)?`<img src="_blob/${v.thumb}" alt="" loading="lazy">`:badge(o);
const cid=(m,i,n)=>'c'+hash(m+'|'+CELLS[m][i][1]+'|'+CELLS[m][i][0]+(n?'|'+n:''));
// ---- 세계편 구역: areas.js는 세계편을 처음 열 때 불러와 필요한 나라만 푼다
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',ARH=['#e39a9a','#eeb081','#e9c86e','#8fc2a5','#98c3d7','#b3a2d8'];
const unpack=(s,[ox,oy,g])=>{let X=0,Y=0;return s.split('.').map(t=>{let i=0,d='';const n=()=>{let v=0,m=1,c;do{c=B64.indexOf(t[i++]);v+=(c&31)*m;m*=32}while(c>31);return v%2?-(v+1)/2:v/2};while(i<t.length){X+=n();Y+=n();d+=(d?'L':'M')+(ox+X*g).toFixed(3)+' '+(oy+Y*g).toFixed(3)}return d+'Z'}).join('')};
const ARC=new Map,areaOf=ci=>{if(ci==null||!window.AREA_W)return null;const n=CELLS.wd[ci][0],v=AREA_W[n];if(!v)return null;if(!ARC.has(ci))ARC.set(ci,{b:v[0],C:v[1].map(r=>[r[0],r[1],unpack(r[2],v[3]),...r.slice(3)]),ins:v[2],k:v[4]});return ARC.get(ci)};
const aiOf=p=>{if(p.m!='wd'||p.ci==null||!window.AREA_W)return null;const A=areaOf(p.ci);if(!A)return null;const i=p.own||p.a?A.C.findIndex(c=>c[0]==p.a):AI_W[p.n]??-1;return i<0?null:i};
let arL=null;const loadAreas=()=>arL||=fetch3('areas.js?v=f317ce17').then(()=>draw(),e=>{arL=null;throw e});
const soon=ci=>{toast('구역을 불러오는 중이에요.');loadAreas().then(()=>{if(st.m=='wd'&&st.tab==1&&!st.v&&st.ar==null&&areaOf(ci))enter(ci)},()=>{if(st.m=='wd'&&st.tab==1&&!st.v)region('wd',ci)})};
const ARP=new Map,arIcon=(ci,i)=>{const k=ci+':'+i;if(!ARP.has(k)){const p=BASE.find(p=>p.m=='wd'&&p.ci==ci&&aiOf(p)==i);ARP.set(k,p?p.ic:'')}return ARP.get(k)};
// 칸을 덮도록 사진 놓기
const cover=(c,f)=>{const[,,,x,y,w,h]=c,ar=+f.ar||1,W=Math.max(w,h*ar)*Math.min(4,Math.max(1,+f.z||1)),H=W/ar;return{x:x-(W-w)*(f.fx??.5),y:y-(H-h)*(f.fy??.5),W,H}};
const photo=(c,f,id,src)=>{const b=cover(c,f);return`<clipPath id="${id}"><path d="${c[2]}"/></clipPath><g clip-path="url(#${id})" class="i"><image href="${src}" x="${b.x}" y="${b.y}" width="${b.W}" height="${b.H}" preserveAspectRatio="none"/></g>`};

// ---- 상태
let st={v:0,ar:null,pk:'kr',tab:0,m:'kr',sel:[],grp:'전국',sub:[],n:1,skip:true,mine:false,more:false,cur:[],zoom:null,fk:[]};
const remember=()=>{try{localStorage.setItem('trip-filter2',JSON.stringify({pk:st.pk,m:st.m,sel:st.sel,grp:st.grp,sub:st.sub,n:st.n,skip:st.skip}))}catch{}};
// 제주는 뽑을 때 방향으로 나눈다
const JJ={제주시내:['제주시내'],동쪽:['조천읍','구좌읍','우도면','성산읍','표선면'],서쪽:['애월읍','한림읍','한경면','대정읍','안덕면'],남쪽:['중문','서귀포시내','남원읍'],섬:['우도면','추자면']};
const GRPS={kr:{전국:[],서울:REG.se,'경기·인천':['경기','인천'],강원:[],충청:['충북','충남'],전라:['전북','전남'],경상:['경북','경남','부산'],제주:Object.keys(JJ)},wd:{전세계:[]}};
// 세계편은 대륙을 고르면 나라로(일본은 지방으로) 좁힌다
const GZ={중남미:['중남미','카리브']},subW=p=>{const c=CELLS.wd[p.ci];return!c?p.ce||p.r:c[1]=='일본'?c[0]:c[11]};
for(const z of['일본',...REG.wd.filter(z=>z!='일본'&&z!='카리브')])GRPS.wd[z]=[...new Set(BASE.filter(p=>p.m=='wd'&&(GZ[z]||[z]).includes(p.r)&&!p.t.includes('Z')).map(subW))];
const GRP=()=>GRPS[st.pk]||GRPS.kr,G0=()=>W()?'전세계':'전국';
const tidy=()=>{st.sel=(st.sel||[]).filter(c=>L[c]);if(!GRPS[st.pk])st.pk='kr';if(W())st.m='wd';else if(!['kr','se'].includes(st.m))st.m='kr';if(!GRP()[st.grp])st.grp=G0();st.sub=(st.sub||[]).filter(x=>GRP()[st.grp].includes(x))};
try{Object.assign(st,JSON.parse(localStorage.getItem('trip-filter2')||'{}'))}catch{}tidy();
const DB={visits:new Map,likes:new Map,mine:new Map,fills:new Map,missions:new Map};let PAINT={kr:new Map,se:new Map,wd:new Map,ar:new Map},ALL=[],IDS=new Map;let db=null,assets=null,ready=false,failed=false,fresh=null,seen=new Set,busy=false;
const gather=()=>{ALL=[...BASE,...[...DB.mine].map(([id,p])=>({id,m:p.m,n:p.n,r:p.r,gu:p.gu||'',ce:p.ce||'',a:p.a||'',t:p.t||'',d:p.d||'',own:true}))].map(spot);IDS=new Map(ALL.map(p=>[p.id,p]));ALL=ALL.filter(inP)},all=()=>ALL;
const byId=id=>IDS.get(id)||(DB.visits.get(id)||DB.likes.get(id)||DB.missions.get(id)?spot({id,...(DB.visits.get(id)||DB.likes.get(id)||DB.missions.get(id)).place}):null);
const slim=p=>({...(p.a?{a:p.a}:{}),m:p.m,n:p.n,r:p.r,gu:p.gu||'',t:p.t,d:p.d,...(p.ci!=null?{ce:CELLS[p.m][p.ci][0]}:{}),...(p.own?{}:{x:p.x,y:p.y})});
let tt;const toast=s=>{const t=$('toast');t.textContent=s;try{t.hidePopover();t.showPopover()}catch{}clearTimeout(tt);tt=setTimeout(()=>{try{t.hidePopover()}catch{}},3200)};
const shut=()=>['res','lst','rec','dlg','dl2','bdg','dReg','dOpt','hlp','dHome'].forEach(i=>$(i).open&&$(i).close());
const up=()=>window.scrollTo({top:0,behavior:'smooth'});
const can=()=>{if(ready)return true;toast(failed?'이 화면에서는 저장할 수 없어요. 개인정보 보호 창이라면 보통 창에서 열어 주세요.':'저장 공간을 여는 중이에요. 잠시 뒤 다시 눌러 주세요.');return false};
async function put(col,id,data){
 const old=DB[col].get(id),was=levels();data?DB[col].set(id,data):DB[col].delete(id);draw();
 try{const d=db.doc(col+'/'+id);await(data?d.set(data):d.delete());const now=levels(),nw=now.map((l,i)=>l>was[i]?i:-1).filter(i=>i>=0);if(nw.length){if(brush)pend.push(...nw);else setTimeout(()=>{badge1(nw,true);party()},750)}return true}
 catch(e){old?DB[col].set(id,old):DB[col].delete(id);draw();toast('저장하지 못했어요. 다시 시도해 주세요.');return false}}

function paint(){
 PAINT={kr:new Map,se:new Map,wd:new Map,ar:new Map};const arP=(ci,i)=>{const M=PAINT.ar.get(ci)||new Map,o=M.get(i)||{n:0};M.set(i,o);PAINT.ar.set(ci,M);return o};if(W())loadAreas().catch(()=>{});
 const V=[...DB.visits].sort((a,b)=>(a[1].date||'').localeCompare(b[1].date||''));
 for(const[id,v]of V){const p=byId(id);if(!p||p.ci==null)continue;const o=PAINT[p.m].get(p.ci)||{n:0};o.n++;if(okId(v.thumb))o.pic={thumb:v.thumb,ar:1};PAINT[p.m].set(p.ci,o);const ai=aiOf(p);if(ai!=null){const x=arP(p.ci,ai);x.n++;if(okId(v.thumb))x.pic={thumb:v.thumb,ar:1}}}
 for(const f of DB.fills.values()){const m=CELLS[f.place?.m]?f.place.m:'kr',i=cellAt(m,f.place?.r,f.place?.n);if(i<0)continue;const M=PAINT[m];if(f.place.a){if(!M.has(i))M.set(i,{n:0});const j=areaOf(i)?.C.findIndex(c=>c[0]==f.place.a)??-1;if(j>=0){const x=arP(i,j);x.color=okC(f.color);if(f.plain)delete x.pic;if(okId(f.thumb))x.pic=f}continue}const o=M.get(i)||{n:0};o.all=1;o.color=okC(f.color);if(f.plain)delete o.pic;if(okId(f.thumb))o.pic=f;M.set(i,o)}
 for(const id of DB.missions.keys()){const p=byId(id);if(!p||p.ci==null||!gold(p))continue;const o=PAINT[p.m].get(p.ci)||{n:0};o.gold=true;PAINT[p.m].set(p.ci,o);const ai=aiOf(p);if(ai!=null)arP(p.ci,ai).gold=true}
 if(PAINT.se.size)PAINT.kr.set(cellAt('kr','서울','서울'),{n:0})}

// ---- 고르기
const inG=(p,g,sub)=>p.m=='wd'||W()?p.m=='wd'&&(g=='전세계'||(GZ[g]||[g]).includes(p.r)&&(!sub.length||sub.includes(subW(p)))):g=='전국'||(g=='서울'?p.m=='se'&&(!sub.length||sub.includes(p.r)):p.m=='kr'&&(g=='제주'?p.r=='제주'&&(!sub.length||sub.some(k=>k=='섬'?p.t.includes('I'):p.ci!=null&&JJ[k].includes(CELLS.kr[p.ci][0]))):g=='강원'?p.r=='강원':GRPS.kr[g].includes(p.r)&&(!sub.length||sub.includes(p.r))));
const pool=(sel=st.sel,g=st.grp,sub=st.sub)=>{const or=ORS.map(o=>sel.filter(c=>o.includes(c))).filter(l=>l.length),ot=sel.filter(c=>!ORS.some(o=>o.includes(c)));return ALL.filter(p=>!p.t.includes('Z')&&(!st.mine||p.own)&&!(st.skip&&DB.visits.has(p.id))&&inG(p,g,sub)&&ot.every(c=>p.t.includes(c))&&or.every(l=>l.some(c=>p.t.includes(c))))};
const tog=(a,v)=>a.includes(v)?a.filter(x=>x!=v):[...a,v];
const key=(c,cls,inner)=>{const on=st.sel.includes(c),o=ORS.find(o=>o.includes(c)),base=o?st.sel.filter(x=>!o.includes(x)):st.sel;return`<button class="${cls} ${on?'on':''}" id="k${c}" data-k="${c}" aria-pressed="${on}" ${on||pool([...base,c]).length?'':'disabled'}>${inner}</button>`};
function keys(){
 const f=document.activeElement?.id;
 $('pics').soft=PICS.map((c,i)=>key(c,'',pk(i)+L[c])).join('');
 const hid=st.sel.filter(c=>!PICS.includes(c)&&!MKS.includes(c)).length+(st.n>1)+(st.mine?1:0);
 const mks=st.sel.filter(c=>MKS.includes(c)).length,anyG=st.grp!=G0(),set=(b,t,on)=>{$(b).querySelector('span').textContent=t;$(b).classList.toggle('set',!!on)};set('bReg',!anyG?'어디든':st.sub.length?st.sub.map(rn).join(', '):st.grp,anyG);set('bOpt',hid+mks?`더 고르기 ${hid+mks}`:'더 고르기',hid+mks);$('clr').hidden=!st.sel.length&&!anyG&&!hid;
 $('extra').soft=MORES[st.pk].map(([t,cs])=>`<div class="g"><b>${t}</b><div class="chips">${[...cs].map(c=>key(c,'chip',L[c])).join('')}</div></div>`).join('')+`<div class="g"><b>몇 곳 뽑을까요</b><div class="chips">${[1,3].map(n=>`<button class="chip ${st.n==n?'on':''}" id="n${n}" data-n="${n}" aria-pressed="${st.n==n}">${n==1?'한 곳':'세 곳'} </button>`).join('')}${DB.mine.size?`<button class="chip ${st.mine?'on':''}" id="only" data-only="1" aria-pressed="${st.mine}">내가 추가한 곳만</button>`:''}</div></div>`;
 $('mk').hidden=!W();$('mk').soft=W()?`<b>누가 뽑은 곳</b><div class="chips">${[...MKS].map(c=>key(c,'chip',L[c])).join('')}</div>`:'';
 $('grps').soft=Object.keys(GRP()).map((g,i)=>`<button class="chip ${st.grp==g?'on':''}" id="g${i}" data-g="${g}" aria-pressed="${st.grp==g}" ${st.grp==g||pool(st.sel,g,[]).length?'':'disabled'}>${g}</button>`).join('');
 $('subs').soft=GRP()[st.grp].map((r,i)=>{const on=st.sub.includes(r);return`<button class="chip ${on?'on':''}" id="r${i}" data-r="${r}" aria-pressed="${on}" ${on||pool(st.sel,st.grp,[r]).length?'':'disabled'}>${rn(r)}</button>`}).join('');$('subs').hidden=!GRP()[st.grp].length||GRP()[st.grp].length<2;$('note').hidden=!W();
 if(f&&/^(k[^d]|k.|[grn]\d+|only)$/.test(f))$(f)?.focus({preventScroll:true});
 const n=pool().length;$('seeall').textContent=`${n}곳 모두 보기`;$('seeall').disabled=!n;$('draw').disabled=!n;$('draw').lastElementChild.textContent=n?'여행지 뽑기':'맞는 곳이 없어요';$('skip').checked=st.skip}
const q=p=>encodeURIComponent(p.n.split('·')[0]);
function near(p){if(p.own)return[];const R=p.m=='wd'?26:p.m=='kr'?32:50;return all().filter(o=>o.m==p.m&&!o.t.includes('Z')&&!o.own&&o.id!=p.id).map(o=>[Math.hypot(o.x-p.x,o.y-p.y),o]).filter(a=>a[0]<R).sort((a,b)=>a[0]-b[0]).slice(0,3).map(a=>a[1])}
// 편지 속 작은 지도
const mini=p=>{const m=p.m,v=m=='wd'?BOX_W[p.r]:m=='kr'?[-45,-20,625,800]:VB.se,u=v[2]/104;return`<svg viewBox="${v.join(' ')}" role="img" aria-label="${esc(addr(p))} 위치">${Object.entries(MAPS[m]).filter(([r])=>r!='북').map(([r,d])=>`<path d="${d}" fill="${r==p.r?(m=='wd'?HUEW[r][0]:m=='kr'?HUE[r]:SEH[REG.se.indexOf(r)]):'#e6dfe6'}" stroke="#fcfaf5" stroke-width="${u*.6}"/>`).join('')}<g transform="translate(${p.x} ${p.y}) scale(${u})"><path d="M0 0C-3-6-9-9-9-16a9 9 0 0 1 18 0C9-9 3-6 0 0z" fill="#a9586d" stroke="#fffdf8" stroke-width="1.500"/><circle cy="-16" r="3.200" fill="#fffdf8"/></g></svg>`};
// 세계편 카드: 탑승권, 뽑힌 곳, 여행경보
const MON={1:'3~5월',2:'6~8월',3:'9~11월',4:'12~2월'},tzOf=p=>TZ_W[p.n]||INFO_W[CELLS.wd[p.ci]?.[0]]?.[0];
const clockOf=z=>{try{const n=new Date,f=o=>new Intl.DateTimeFormat('en-US',{timeZone:o,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(n).reduce((s,x)=>(s[x.type]=+x.value,s),{}),v=x=>Date.UTC(x.year,x.month-1,x.day,x.hour,x.minute),d=(v(f(z))-v(f('Asia/Seoul')))/36e5,h=Math.floor(Math.abs(d)),m=Math.round((Math.abs(d)-h)*60);return[new Intl.DateTimeFormat('ko-KR',{timeZone:z,hour:'numeric',minute:'2-digit'}).format(n),d?`${h}시간${m?' '+m+'분':''} ${d<0?'느려요':'빨라요'}`:'우리와 같아요']}catch{return null}};
// 인천에서 여행지까지: 비행 구간, 갈아타는 곳, 내려서 타는 것
const dur=m=>{const h=Math.floor(m/60),r=Math.round(m%60);return[h?h+'시간':'',r?r+'분':''].filter(Boolean).join(' ')},WAIT=150;
const way=p=>{const s=p.m=='wd'&&!p.own&&WAY_W[p.n];if(!s)return null;const[a,mode='',g=0]=s.split('|'),L=a.split('>').map(x=>[x.slice(0,3),+x.slice(3)]),n=L.length-1,fly=L.reduce((t,x)=>t+x[1],0);return{L,mode,g:+g,n,fly,all:fly+n*WAIT+ +g}};
const PLN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12c0 .9-.8 1.300-1.700 1.300h-4.600L10.500 20H8.600l2-6.700H6.200L4.700 15.200H3.200L4.200 12l-1-3.200h1.500l1.500 1.900h4.400L8.600 4h1.900l4.200 6.700h4.600c.9 0 1.700.4 1.700 1.300z" fill="currentColor"/></svg>';
const wayBox=p=>{const w=way(p);if(!w)return'';const N=w.L.slice(0,-1).map(x=>AP_W[x[0]]),end=p.n.split('·')[0],pts=['인천',...N,...(w.mode?[AP_W[w.L[w.n][0]]]:[]),end],seg=[...w.L.map(x=>[PLN,x[1]]),...(w.mode?[[w.mode,w.g]]:[])],k=seg.length,_=k>3?pts[k]='도착':w.mode&&pts[k]==pts[k-1]?pts[k]=p.n.split('·')[1]||'도착':0,one=!w.n&&!w.mode,big=one?dur(w.all):w.all<330?dur(Math.round(w.all/30)*30):Math.round(w.all/60)+'시간';
 return`<div class="fw" style="--k:${k}"><p><b>${one?'':'총 '}약 ${big}</b><span>${w.n?N.map(esc).join('과 ').replace(/([가-힣])과 /g,(m,c)=>c+((c.charCodeAt(0)-44032)%28?'과 ':'와 '))+'에서 갈아타요':w.mode?esc(AP_W[w.L[0][0]])+'까지 직항이에요':'직항으로 가요'}</span></p><ol class="wl">${seg.map(([m,t])=>`<li>${one?'':`<i>${dur(t)}</i>`}<em class="${m==PLN?'':'g'}">${m==PLN?PLN:esc(m)}</em></li>`).join('')}</ol><div class="wn">${pts.map((x,i)=>`<span class="${i?i==k?'z':'':'a'}" style="--i:${i}">${esc(x)}</span>`).join('')}</div></div>`};
const wayNote=p=>{const w=way(p);if(!w)return'';const f=w.L[0][0],se=SEAS_W[f]!=null;return`<p class="mut fine">${w.n?'갈아타는 시간은 한 번에 2시간 30분쯤으로 잡았어요. ':''}${se?(SEAS_W[f]?SEAS_W[f]+'에만 다니는 직항이라 다른 때는 갈아타야 해요. ':'이 직항은 철에 따라 쉬기도 해요. '):''}2026년 12월에 찾아본 노선이라 예약 전에 다시 확인하세요. <a href="https://www.google.com/travel/flights?q=${encodeURIComponent('Flights from ICN to '+w.L[w.n][0])}" target="_blank" rel="noopener">항공권 찾아보기</a></p>`};
// 우리 집에서 국내 여행지까지: home.js가 시간을 어림한다
let HM=null,hmL=null,hmD=null;try{HM=JSON.parse(localStorage.getItem('trip-home')||'null')}catch{}
const homeGet=()=>{hmL||=fetch3('home.js?v=9dd422b9').then(()=>{hfind();hmNew()},()=>{hmL=null;if($('dHome').open)$('hql').innerHTML='<p class="mut">불러오지 못했어요. 인터넷을 확인하고 다시 적어 보세요.</p>'})};
const hmNew=()=>{hmBtn();if($('res').open&&!busy)out()},hmBtn=()=>{$('hqb').textContent=HM?`우리 집: ${HM.n.split(' ').pop()} 바꾸기`:'우리 집 정하기'};
const homeSet=v=>{HM=v;try{v?localStorage.setItem('trip-home',JSON.stringify(v)):localStorage.removeItem('trip-home')}catch{}hmD?.set({home:v}).catch(()=>{});hmNew()};
const latOf=p=>{const a=!p.own&&window.HOME?.at(p.n);if(a)return a;if(p.ci!=null&&['울릉','백령','섬'].includes(zoneOf(CELLS[p.m][p.ci])))return null;return p.m=='se'?[37.72-p.y/1500,126.75+p.x/1500/Math.cos(37.55*Math.PI/180)]:[38.7-p.y/140,125.75+p.x/140/Math.cos(Math.PI/5)]};
const HV={home:'<svg viewBox="0 0 24 24" class="l" aria-hidden="true"><path d="M3.500 11.500 12 4.500l8.500 7"/><path d="M6 10v9.500h12V10"/><path d="M10 19.500v-5h4v5"/></svg>',
car:'<svg viewBox="0 0 38 24" aria-hidden="true"><path d="M3 17v-4q0-2 2.500-2.500L9 9.800 12.500 5q1-1.500 3-1.500h8q1.800 0 3 1.300L31 9.600l3 .8q2 .6 2 2.600v4z" fill="#d9828a" stroke="#5d4a63" stroke-width="1.600" stroke-linejoin="round"/><path d="M12.500 10 15 6.300h3.500V10zM21 6.300h3.200L27.500 10H21z" fill="#e8f3f7" stroke="#5d4a63" stroke-width="1.200" stroke-linejoin="round"/><circle cx="11" cy="18" r="3.600" fill="#5d4a63"/><circle cx="28" cy="18" r="3.600" fill="#5d4a63"/><circle cx="11" cy="18" r="1.300" fill="#fffefb"/><circle cx="28" cy="18" r="1.300" fill="#fffefb"/></svg>',
rail:'<svg viewBox="0 0 38 24" aria-hidden="true"><path d="M2 5h20q8 0 12.500 9 1 2.500-1.500 4H2z" fill="#8fb4d2" stroke="#5d4a63" stroke-width="1.600" stroke-linejoin="round"/><path d="M5 8.500h4v4H5zM11.500 8.500h4v4h-4zM18 8.500h4v4h-4zM25 8.700q3 1 4.500 3.800H25z" fill="#f4fafc" stroke="#5d4a63" stroke-width="1"/><path d="M2 21.500h34" stroke="#5d4a63" stroke-width="1.600" stroke-linecap="round" stroke-dasharray="4 2.500"/></svg>',
bus:'<svg viewBox="0 0 38 24" aria-hidden="true"><path d="M3 5.500Q3 4 4.500 4H32q2 0 2.500 2L36 12v6H3z" fill="#9cc49a" stroke="#5d4a63" stroke-width="1.600" stroke-linejoin="round"/><path d="M6 7h5v4.500H6zM13.500 7h5v4.500h-5zM21 7h5v4.500h-5zM28.500 7h3.500l1.300 4.500h-4.800z" fill="#f4fafc" stroke="#5d4a63" stroke-width="1"/><circle cx="11" cy="18.500" r="3.300" fill="#5d4a63"/><circle cx="28" cy="18.500" r="3.300" fill="#5d4a63"/></svg>',
air:'<svg viewBox="0 0 38 24" aria-hidden="true"><path d="M3 5l4 1 4 5h7L13 2h4l9 9h6q4 .6 4 2.500T32 16h-6l-9 7h-4l5-7h-8q-4 0-5-3z" fill="#f7f3ea" stroke="#5d4a63" stroke-width="1.500" stroke-linejoin="round"/></svg>',
sea:'<svg viewBox="0 0 38 24" aria-hidden="true"><path d="M8 11V6h13l4 5" fill="#f4fafc" stroke="#5d4a63" stroke-width="1.500" stroke-linejoin="round"/><path d="M3 11h32l-4.500 8H7.500z" fill="#e3a77c" stroke="#5d4a63" stroke-width="1.600" stroke-linejoin="round"/><path d="M2 21.500q3-2 6 0t6 0 6 0 6 0 6 0 4 0" fill="none" stroke="#7fb3cf" stroke-width="1.700" stroke-linecap="round"/></svg>'};
const hdur=m=>dur(m<60?Math.max(5,Math.round(m/5)*5):Math.round(m/10)*10),tnm=n=>({동서울:'서울',서울남부:'서울',부산서부:'부산',대구서부:'대구'}[n]||n);
const via=(r,c)=>{const o=[];if(r.k=='air')o.push(r.by+'에서 비행기'+(c?', 내려서 렌터카':''));else if(!c)o.push(r.k=='rail'?`${r.ktx?'KTX':'기차'}로 ${r.to}역까지`:r.k=='bus'?`시외버스로 ${tnm(r.to)}까지`:r.k=='mix'?`${r.ktx?'KTX':'기차'}로 ${r.by}역, 버스로 ${tnm(r.to)}까지`:r.c?'지하철과 버스로':'버스로');if(r.sea)o.push(r.sea+'에서 배로');return o.join(', ')};
const nvN=x=>encodeURIComponent(x.replace(/[,\/]/g,' ')),nvP=(n,[la,lo])=>`${(lo*20037508.34/180).toFixed(2)},${(Math.log(Math.tan((90+la)*Math.PI/360))*20037508.34/Math.PI).toFixed(2)},${nvN(n)},,ADDRESS_POI`,nvGo=(p,at,c)=>`https://map.naver.com/p/directions/${nvP('우리 집',[HM.y,HM.x])}/${nvP(p.n,at)}/-/${c?'car':'transit'}`,kkGo=(p,at,c)=>`https://map.kakao.com/link/by/${c?'car':'traffic'}/${nvN('우리 집')},${HM.y},${HM.x}/${nvN(p.n)},${at.map(x=>x.toFixed(4)).join(',')}`;
const homeBox=p=>{if(p.m=='wd')return'';const at=(HM&&window.HOME||!HM)&&latOf(p);if(!HM)return`<button class="hm0" data-hq="1">${HV.home}<span>우리 집에서 얼마나 걸릴까요?</span></button>`;if(!window.HOME){homeGet();return'<div class="hm wait"></div>'}
 if(!at||HOME.far(HM))return'';const r=HOME.calc(HM,{n:p.own?'':p.n,at}),mx=Math.max(r.car.m,r.pt.m);
 const row=(k,x,c)=>{const l=x.sea||x.k=='air'?`https://map.naver.com/p/search/${nvN(p.n)}`:nvGo(p,at,c),v=via(x,c),t=hdur(x.m);return`<a class="hr" href="${l}" target="_blank" rel="noopener" aria-label="${k} 약 ${t}, 네이버 지도에서 보기"><span>${k}</span><i class="hl" style="--d:${(.9+1.5*x.m/mx).toFixed(2)}s"><em>${HV[x.k=='air'?'air':x.sea?'sea':c?'car':x.k=='rail'||x.k=='mix'?'rail':'bus']}</em></i><b>약 ${t}</b>${v?`<small>${v}</small>`:''}</a>`};
 return`<div class="hm" data-p="${p.id}"><p class="hh">${HV.home}<span>${esc(HM.n.split(' ').pop())} 집에서</span><button data-hq="1">바꾸기</button></p>${row('차로',r.car,1)}${row('대중교통',r.pt,0)}<p class="hf">${r.car.sea&&r.car.sea!='가평 선착장'?'배는 날씨와 철에 따라 쉬어요. 떠나기 전에 꼭 확인하세요.':r.car.k=='air'?'누르면 네이버 지도에서 이곳을 볼 수 있어요.':'누르면 네이버 지도에서 지금 길을 볼 수 있어요.'}</p></div>`};
const homeNote=p=>{const at=p.m!='wd'&&HM&&window.HOME&&!HOME.far(HM)&&latOf(p);if(!at)return'';const r=HOME.calc(HM,{n:p.own?'':p.n,at}),x=r.car.sea||r.car.k=='air';return'<p class="mut fine">걸리는 시간은 우리 동네 가운데에서 떠나고 길이 크게 막히지 않을 때를 어림한 값이에요. 대중교통에는 기다리는 시간도 넣었어요.'+(x?'':` 카카오맵으로도 볼 수 있어요: <a href="${kkGo(p,at,1)}" target="_blank" rel="noopener">차로</a>, <a href="${kkGo(p,at,0)}" target="_blank" rel="noopener">대중교통</a>`)+'</p>'};
const hfind=()=>{const q=$('hq').value.trim(),L=$('hql');$('hx').hidden=!HM;if(!q){L.innerHTML='';return}if(!window.HOME){homeGet();L.innerHTML='<p class="mut">찾는 중이에요</p>';return}const r=HOME.find(q);L.innerHTML=(r.pick?'<p class="mut">어느 동인지 골라 주세요</p>':'')+(r.r.map(e=>{const a=[e.s,e.g,e.n].filter(Boolean),n=a.join(' ');return`<button type="button" data-hset="${esc(n)}|${e.y.toFixed(3)}|${e.x.toFixed(3)}"><b>${esc(e.n)}</b><span class="mut">${esc(a.slice(0,-1).join(' '))}</span></button>`}).join('')||`<p class="mut">${r.wide?'구나 동 이름도 같이 적어 주세요':q.length<2?'':'찾지 못했어요. 동이나 읍·면 이름으로 적어 보세요.'}</p>`)};
const homeAsk=()=>{homeGet();$('hq').value='';hfind();if($('hlp').open)$('hlp').close();$('dHome').showModal()};
const pass=p=>{if(p.m!='wd'||p.ci==null)return'';const c=CELLS.wd[p.ci],k=clockOf(tzOf(p)),s=[...'1234'].filter(x=>p.t.includes(x)),cell=(a,b,d='')=>`<div><small>${a}</small><b>${b}</b>${d?`<small>${d}</small>`:''}</div>`;return`<div class="bp"><div class="bt"><span><small>출발</small>인천</span><svg viewBox="0 0 120 30" aria-hidden="true"><path d="M4 24Q60-6 116 24" fill="none" stroke="currentColor" stroke-width="1.500" stroke-dasharray="2 4" stroke-linecap="round"/><path d="M50 13l6-1.500-7-7.500 3-.5 10 6.500 8-2q4 0 4 1.500t-4 2l-8 2-5 9-3 .5 2-8-6 1-2 3-2 .3 1-4-2.500-2.600z" fill="currentColor"/></svg><span><small>도착</small>${esc(p.n.split('·')[0])}</span></div><div class="bi">${k?cell('지금 현지',k[0],k[1]):''}${cell('쓰는 돈',esc(INFO_W[c[0]][1]))}${s.length?cell('가기 좋은 때',s.length>3?'일 년 내내':s.map(x=>MON[x]).join(', ')):''}</div></div>`};
const MKN={T:['트립어드바이저',t=>t[0]=='*'?'트래블러스 초이스 상을 받은 '+t.slice(1):'트래블러스 초이스 2026, '+t],F:['포브스',t=>t],M:['미쉐린',t=>'가이드 2026 미식 여행지, '+t],G:['미쉐린',t=>`가이드에 ${t} 식당이 실려 있어요`],H:['미쉐린',t=>'좋은 호텔에 주는 미쉐린 키 2026, '+t],C:['콘데나스트',t=>'트래블러 '+t],U:['유네스코',t=>/지질공원/.test(t)?t:'세계유산, '+t]};
const marks=p=>p.m!='wd'||!MARK_W[p.n]||p.own?'':`<div class="mk"><h3>이곳을 뽑은 곳</h3>${MARK_W[p.n].map(x=>{const[a,f]=MKN[x[0]];return`<p><i class="m${x[0]}">${a}</i>${esc(f(x.slice(1)))}</p>`}).join('')}</div>`;
const warn=p=>{const w=p.m=='wd'&&p.ci!=null&&WARN_W[CELLS.wd[p.ci][0]];return w?`<p class="warn">${w} 그래서 랜덤 뽑기에는 나오지 않아요. ${WARN_DAY}에 찾아본 내용이니 떠나기 전에 <a href="https://www.0404.go.kr/" target="_blank" rel="noopener">외교부 해외안전여행</a>에서 꼭 다시 확인하세요.</p>`.replace(p.t.includes('Z')||p.own?'@':' 그래서 랜덤 뽑기에는 나오지 않아요.',''):''};
// 비행기 창밖으로 보이는 여행지
const port=p=>`<svg viewBox="0 0 170 196" class="port" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f97b8"/><stop offset=".6" stop-color="#bcd7de"/><stop offset="1" stop-color="#fbe3c8"/></linearGradient><clipPath id="wn"><rect x="21" y="20" width="128" height="156" rx="56"/></clipPath></defs><rect x="5" y="4" width="160" height="188" rx="72" fill="#eef1ef" stroke="#cbd6da" stroke-width="2"/><rect x="15" y="14" width="140" height="168" rx="62" fill="#dbe3e5"/><g clip-path="url(#wn)"><rect x="21" y="20" width="128" height="156" fill="url(#sk)"/><g fill="#fff"><ellipse cx="44" cy="74" rx="17" ry="6" opacity=".6"/><ellipse cx="128" cy="58" rx="20" ry="7" opacity=".55"/><ellipse cx="50" cy="166" rx="42" ry="17" opacity=".85"/><ellipse cx="116" cy="170" rx="46" ry="20" opacity=".9"/></g>${spr(icon(p),31,48,108)}<path d="M21 20h128v20H21z" fill="#f7f5f0"/><path d="M21 40h128" stroke="#cfd6d6" stroke-width="2"/><path d="M75 34h20" stroke="#c3cccd" stroke-width="3" stroke-linecap="round"/></g></svg>`;
const IC={way:'<svg viewBox="0 0 24 24" class="l" aria-hidden="true"><path d="M20.500 3.500 3.500 10.500l7 3 3 7z"/><path d="M20.500 3.500 10.500 13.500"/></svg>',map:'<svg viewBox="0 0 24 24" class="l" aria-hidden="true"><path d="M4 6.500 9.500 4.500l5 2 5.500-2v13l-5.500 2-5-2L4 19.500z"/><path d="M9.500 4.500v13M14.500 6.500v13"/></svg>',heart:'<svg viewBox="0 0 24 24" class="l" aria-hidden="true"><path d="M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 20 9.500C20 15 12 20 12 20z"/></svg>',check:'<svg viewBox="0 0 24 24" class="l" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.500l3 3 5.500-6"/></svg>',pin:'<svg viewBox="0 0 24 24" class="l" aria-hidden="true"><path d="M12 21s-7-6.500-7-11.500a7 7 0 0 1 14 0C19 14.500 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></svg>'};
function out(){
 const l=st.cur.map(byId).filter(Boolean);
 $('out').soft='<button class="x rx" data-x aria-label="닫기">×</button>'+l.map(p=>{const v=DB.visits.has(p.id),k=DB.likes.has(p.id),nb=l.length==1?near(p):[];
 const go=p.m=='wd'?`https://www.google.com/maps/search/?api=1&query=${q(p)}`:`https://map.naver.com/p/search/${q(p)}`;
 return`<article class="let">${p.m=='wd'?port(p):pk(mood(p),'big')}<div class="ttl"><h2>${esc(p.n)}</h2><p>${esc(addr(p))}</p></div><p class="pen">${esc(p.d)}</p>${warn(p)}${wayBox(p)}${homeBox(p)}
 <div class="acts3 ${p.ci!=null?'four':''}"><button class="${k?'on':''}" data-like="${p.id}" aria-pressed="${k}">${IC.heart}${k?'찜했어요':'찜하기'}</button><button class="${v?'on':''}" data-visit="${p.id}">${IC.check}다녀왔어요</button>${p.ci!=null?`<button data-loc="${p.id}">${IC.map}지도 보기</button>`:''}<a href="${go}" target="_blank" rel="noopener">${IC.way}길 찾기</a></div>
 ${spotBox(p)}<details class="fold"><summary>자세히 보기</summary><div>${wayNote(p)}${homeNote(p)}${pass(p)}${marks(p)}
 <div class="wh">${p.ci!=null?`<button class="mm" data-loc="${p.id}" aria-label="지도에서 보기">${mini(p)}</button>`:mini(p)}<div class="g" style="gap:2px"><a href="https://search.naver.com/search.naver?query=${q(p)}%20%EC%97%AC%ED%96%89" target="_blank" rel="noopener">후기 보기</a>${p.m=='wd'?'<a href="https://www.0404.go.kr/" target="_blank" rel="noopener">여행경보 확인</a>':''}${nb.length?`<p class="mut">가까운 곳</p>${nb.map(o=>`<button data-show="${o.id}">${esc(o.n)}</button>`).join('')}`:''}</div></div>
 <p class="chips tg">${[...p.t].filter(c=>!MKS.includes(c)&&!'abc'.includes(c)).map(c=>L[c]).filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</p></div></details></article>`}).join('')+`<div id="act"><button class="cta" id="again">${pool().length>1?'다른 곳 뽑기':'다시 보기'}</button></div>`}
function show(){$('out').classList.remove('still');$('env').hidden=true;$('out').hidden=false;$('out').innerHTML='';out();if(!$('res').open)$('res').showModal();$('res').scrollTop=0}
function pick(){
 if(busy)return;let a=pool();if(!a.length)return;let b=a.filter(p=>!seen.has(p.id));if(b.length<st.n){a.forEach(p=>seen.delete(p.id));b=a.filter(p=>a.length<=st.n||!st.cur.includes(p.id));if(b.length<Math.min(st.n,a.length))b=a}
 const r=[];b=[...b];while(r.length<st.n&&b.length)r.push(b.splice(Math.floor(Math.random()*b.length),1)[0]);
 const done=()=>{busy=false;st.cur=r.map(p=>p.id);r.forEach(p=>seen.add(p.id));if($('res').open||matchMedia('(prefers-reduced-motion:reduce)').matches)show()};
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return done();
 busy=true;$('out').hidden=true;const e=$('env');e.hidden=false;e.classList.remove('bye');e.replaceWith(e.cloneNode(true));if(!$('res').open)$('res').showModal();
 let i=0;const go=()=>{if(!$('res').open){busy=false;return}if(i++>14){$('env').classList.add('bye');return void setTimeout(done,400)}{const f=a[Math.floor(Math.random()*a.length)];$('flick').textContent=f.m=='wd'?f.n.split('·')[0]:town(f)};setTimeout(go,70+i*7)};go()}
function seeall(){$('dOpt').close();const l=pool();$('lt').textContent=`여행지 ${l.length}곳`;$('llist').innerHTML=l.map(p=>item(p,DB.visits.get(p.id),esc(addr(p)),`<button class="sub" data-show="${p.id}">보기</button>`)).join('');$('lst').showModal();$('lst').scrollTop=0}

// ---- 지도
const T0=(c,u)=>2*c[9]/u;
// 작은 묶음이 속한 큰 묶음
const UP={대전:'충남',세종:'충남',광주:'전남',대구:'경북',울산:'경남',울릉:'경북',백령:'인천',섬:'인천',일본:'동아시아',카리브:'중남미'},FARI=['울릉','백령','섬'];
const SUBZ=[...CITIES,'서울',...FARI,'일본','카리브']; // 멀리서는 한 덩어리로 보이다가 다가가면 구·면으로 나뉜다
const FULL={서울:'서울특별시',인천:'인천광역시',경기:'경기도',강원:'강원특별자치도',충북:'충청북도',충남:'충청남도',대전:'대전광역시',세종:'세종특별자치시',전북:'전북특별자치도',전남:'전남광주통합특별시',광주:'전남광주통합특별시 광주',경북:'경상북도',대구:'대구광역시',경남:'경상남도',울산:'울산광역시',부산:'부산광역시',제주:'제주특별자치도',울릉:'울릉도·독도',백령:'백령도·대청도',섬:'인천 앞바다 섬',동아시아:'동아시아',일본:'일본',동남아:'동남아시아','남·중앙아':'남아시아·중앙아시아',중동:'중동',유럽:'유럽',아프리카:'아프리카',북미:'북아메리카',중남미:'중앙·남아메리카',카리브:'카리브해',오세아니아:'오세아니아·태평양'};
const NAME={서울:'서울',인천:'인천',경기:'경기도',강원:'강원도',충북:'충청북도',충남:'충청남도',대전:'대전',세종:'세종',전북:'전라북도',전남:'전남광주',광주:'광주',경북:'경상북도',대구:'대구',경남:'경상남도',울산:'울산',부산:'부산',제주:'제주도',울릉:'울릉도·독도',백령:'백령도',섬:'인천 섬',동아시아:'동아시아',일본:'일본',동남아:'동남아시아','남·중앙아':'남·중앙아시아',중동:'중동',유럽:'유럽',아프리카:'아프리카',북미:'북아메리카',중남미:'남아메리카',카리브:'카리브해',오세아니아:'오세아니아'};
const CICON={부산:'bridge',인천:'ferris',대구:'ntower',대전:'bread',광주:'mtn',울산:'whale',서울:'ntower',울릉:'squid',백령:'seal',섬:'boat',일본:'fuji',카리브:'beach'};
const inZ=(c,z)=>zoneOf(c)==z||UP[zoneOf(c)]==z;
const zbox=z=>{const b=CELLS.kr.filter(c=>zoneOf(c)==z||UP[zoneOf(c)]==z&&!FARI.includes(zoneOf(c))),x=Math.max(z=='전남'?-6:-99,Math.min(...b.map(c=>c[3]))),y=Math.min(...b.map(c=>c[4])),w=Math.max(...b.map(c=>c[3]+c[5]))-x,g=Math.max(...b.map(c=>c[4]+c[6]))-y,P=Math.max(w,g)*(b.length<2?.5:FARI.includes(z)?.13:.08);return[x-P,y-P*1.8,w+2*P,g+2.8*P]};
const ZB=Object.fromEntries(Object.keys(FULL).filter(z=>z!='서울').map(z=>[z,BOX_W[z]?(([x,y,w,h])=>[x,y-h*.09,w,h*1.13])(BOX_W[z]):zbox(z)]));
const baseV=()=>st.m=='wd'&&areaOf(st.ar)?.b||st.m!='se'&&ZB[st.zoom]||VB[st.m];
let brush=null,bink='',pend=[];const BT={tip:'누르면 바로 칠해져요',ico:'<svg viewBox="0 0 20 20" class="l" aria-hidden="true"><path d="M17 3 9.500 10.500l1.800 1.800L18 4.500z"/><path d="M9 11c-3-.6-4 1.200-4.200 3-.1 1.200-.9 1.900-2.300 2.200 2.800 1.600 7 1.300 7.800-1.900.2-1-.2-2-1.300-3.300z"/></svg>'};
// 뽑은 곳을 우리 지도에서 보여 줄 때: 그 자리로 날아가 이름표를 세운다
let AT=null;const showAt=id=>{const p=byId(id);if(!p||p.ci==null)return;for(const d of['res','lst','bdg','dl2'])if($(d).open)$(d).close();if((p.m=='wd')!=W())pack(p.m=='wd'?'wd':'kr',1);lift();hush();goal=null;view=null;const my=++flying;Object.assign(st,{tab:1,v:0,m:p.m,zoom:null,ar:null});AT={id,m:p.m,ci:p.ci};shut();remember();draw();window.scrollTo(0,0);
 let n=0;const f=()=>{if(AT?.id!=id||st.tab!=1||flying!=my)return;if(p.m=='wd'&&!window.AREA_W&&n++<20)return setTimeout(f,150);if(p.m=='se')return;if(p.m=='wd'&&areaOf(p.ci))enter(p.ci);else focus(zoneOf(CELLS[p.m][p.ci]))};setTimeout(f,RM()?0:380)};
const pinAt=(A,v,u)=>{if(!AT||AT.m!=st.m)return'';const p=byId(AT.id);if(!p)return'';const ai=A&&st.ar==AT.ci?aiOf(p):null,c=A?ai!=null?A.C[ai]:null:CELLS[st.m][AT.ci];if(!c)return'';const nm=p.n.split('·')[0],w=nm.length*14+26,H=$('svg').clientWidth*u/2,mx=v[0]+v[2]/2,X=c[7],Y=c[8],dn=(Y-v[1]-v[3]/2)/u+$('svg').clientHeight/2<130,dx=Math.min(mx+H-6*u-w/2*u,Math.max(mx-H+6*u+w/2*u,X))-X;
 return`<path class="pp i" d="${c[2]}"/><g class="i" transform="translate(${X} ${Y}) scale(${u})"><circle class="pr" r="12"/><circle r="4.500" fill="#b04a63" stroke="#fff" stroke-width="2"/><g class="pb ${dn?'dn':''}"><path d="${dn?'M-6 17 0 7 6 17z':'M-6-17 0-7 6-17z'}" fill="#b04a63"/><rect x="${dx/u-w/2}" y="${dn?16:-44}" width="${w}" height="28" rx="14" fill="#b04a63"/><text x="${dx/u}" y="${dn?35:-25}" style="font-size:14px;font-weight:700;fill:#fff;stroke:none">${esc(nm)}</text></g></g>`};
let view=null,flying=0,goal=null;let vk=null;const toK=(v,k)=>k?[v[0]*k[0]+k[1],v[1]*k[0]+k[2],v[2]*k[0],v[3]*k[0]]:v,unK=(v,k)=>k?[(v[0]-k[1])/k[0],(v[1]-k[2])/k[0],v[2]/k[0],v[3]/k[0]]:v;const curV=()=>{const a=($('svg').getAttribute('viewBox')||'').split(' ').map(Number);return a.length==4&&a.every(isFinite)?a:nowV()};const nowV=()=>view||baseV(),unit=v=>{const s=$('svg');return 1/Math.min(s.clientWidth/v[2],s.clientHeight/v[3])};
const setV=v=>$('svg').setAttribute('viewBox',v.join(' '));
// 보고 있던 곳에서 새 자리로 부드럽게 옮겨 간 뒤 다시 그린다
function fly(from,to,then=map){const my=++flying;hush();if(RM()||!$('svg').clientWidth)return then();const b=$('map').classList,t0=performance.now(),q=to[2]/from[2],flat=Math.abs(q-1)<.01,D=Math.min(520,340+80*Math.abs(Math.log2(q)));b.remove('in');b.add('mv');
 const f=t=>{if(my!=flying)return;const k=Math.min(1,Math.max(0,(t-t0)/D)),e=k<.5?4*k**3:1-(2-2*k)**3/2,w=from[2]*q**e,g=flat?e:(w-from[2])/(to[2]-from[2]);setV(from.map((a,i)=>a+(to[i]-a)*g));if(k<1)return requestAnimationFrame(f);const old=$('svg').querySelector('.cl:not(.old)'),k0=vk;then();if(old){if(k0!=vk){const a=k0||[1,0,0],b=vk||[1,0,0],r=b[0]/a[0];old.setAttribute('transform',`translate(${b[1]-a[1]*r} ${b[2]-a[2]*r}) scale(${r})`)}old.classList.add('old');$('hl')?.before(old);setTimeout(()=>old.remove(),460)}rise()};requestAnimationFrame(f)}
let rt;const rise=()=>{if(RM())return;const b=$('map').classList;b.add('in');clearTimeout(rt);rt=setTimeout(()=>b.remove('in'),480)};
const enter=ci=>{if(brush=='c')brush='a';const from=curV();goal=null;view=null;$('svg').querySelectorAll('.cl:not(.old) .c').forEach((p,i)=>i!=ci&&p.classList.add('far'));st.ar=ci;st.zoom=zoneOf(CELLS.wd[ci]);const k=areaOf(ci)?.k;fly(from,toK(unK(baseV(),k),vk))};
const focus=z=>{const from=curV();goal=null;view=null;if(st.ar==null&&st.m!='se')$('svg').querySelectorAll('.cl:not(.old) .c').forEach((p,i)=>p.classList.toggle('far',!!z&&!inZ(CELLS[st.m][i],z)));st.ar=null;st.zoom=z;fly(from,toK(baseV(),vk))};
// 화면 위 한 점을 붙잡고 f배
function scaleV(v,f,px,py){const b=baseV(),s=$('svg'),u=unit(v),X=v[0]+v[2]/2+(px-s.clientWidth/2)*u,Y=v[1]+v[3]/2+(py-s.clientHeight/2)*u,w=Math.min(b[2],Math.max(b[2]/10,v[2]/f)),k=v[2]/w;return hold([X-(X-v[0])/k,Y-(Y-v[1])/k,w,v[3]/k])}
const hold=v=>{const b=baseV(),c=(p,l,q,m)=>Math.min(q+m,Math.max(q,p+l/2))-l/2;return[c(v[0],v[2],b[0],b[2]),c(v[1],v[3],b[1],b[3]),v[2],v[3]]};
const settle=v=>{view=v[2]>=baseV()[2]*.985?null:v;map()};
// 손을 떼면 끌던 힘으로 조금 더 미끄러진다
let gliding=false;const glide=(v,x,y)=>{const my=++flying,u=unit(v);let t=performance.now();gliding=true;const f=n=>{if(my!=flying)return;const d=Math.min(34,Math.max(0,n-t)),k=Math.exp(-d/190);t=n;v=hold([v[0]-x*d*u,v[1]-y*d*u,v[2],v[3]]);x*=k;y*=k;view=v;setV(v);if(Math.hypot(x,y)>.03)requestAnimationFrame(f);else{gliding=false;settle(v)}};requestAnimationFrame(f)};
const step=f=>{if($('map').classList.contains('mv')&&!goal)return;const s=$('svg'),n=scaleV(goal||nowV(),f,s.clientWidth/2,s.clientHeight/2);goal=n;fly(curV(),n,()=>{goal=null;settle(n)})};
{const s=$('svg'),P=new Map;let last=null,moved=0,live=null,vx=0,vy=0,tm=0,two=false,from=null,pt=0;const box=()=>s.getBoundingClientRect();
 const mid=()=>{const a=[...P.values()],b=box();return a.length>1?[(a[0][0]+a[1][0])/2-b.left,(a[0][1]+a[1][1])/2-b.top,Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])]:[a[0][0]-b.left,a[0][1]-b.top,0]};
 s.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&e.button)return;if(!P.size){moved=vx=vy=0;two=false;from=[e.clientX,e.clientY]}if(gliding){gliding=false;flying++;moved=99}else if(goal&&!P.size){const n=curV();flying++;goal=null;settle(n)}P.set(e.pointerId,[e.clientX,e.clientY]);last=mid();live=nowV();tm=e.timeStamp;if(P.size>1){moved=99;two=true;flying++;goal=null;hush();$('map').classList.remove('mv')}
  else if(e.pointerType!='mouse'&&moved<7){const k=keyOf(e.target);clearTimeout(pt);pt=setTimeout(()=>{SH.hover=k;shade()},50)}});
 // 가리키거나 누른 칸에 음영
 s.addEventListener('pointerover',e=>{if(e.pointerType!='mouse'||P.size&&moved>=7||$('map').classList.contains('mv'))return;SH.hover=keyOf(e.target);shade()});
 s.addEventListener('pointerleave',e=>{if(e.pointerType=='mouse'){SH.hover='';shade()}});
 window.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);const m=mid();if(e.pointerType!='mouse'&&from&&Math.hypot(e.clientX-from[0],e.clientY-from[1])>9)calm();if(P.size==1&&!view){last=m;return}
  moved+=Math.hypot(m[0]-last[0],m[1]-last[1]);if(P.size==1&&moved<7)return;hush();$('map').classList.add('drag');{const d=Math.max(1,e.timeStamp-tm);vx=vx*.4+(m[0]-last[0])/d*.6;vy=vy*.4+(m[1]-last[1])/d*.6;tm=e.timeStamp}const u=unit(live);let v=[live[0]-(m[0]-last[0])*u,live[1]-(m[1]-last[1])*u,live[2],live[3]];if(P.size>1&&last[2])v=scaleV(v,m[2]/last[2],m[0],m[1]);live=hold(v);view=live;setV(live);last=m});
 const end=e=>{if(!P.delete(e.pointerId))return;if(P.size){last=mid();return}$('map').classList.remove('drag');if(e.type=='pointercancel')calm();else if(e.pointerType!='mouse'){if(moved<7&&pt){clearTimeout(pt);SH.hover=keyOf(e.target);shade()}pt=setTimeout(()=>{SH.hover='';shade()},380)}if(moved>=7&&live){if(!two&&e.timeStamp-tm<60&&Math.hypot(vx,vy)>.12&&!RM())glide(live,vx,vy);else{settle(live);if(two)rise()}}live=null};
 const calm=()=>{clearTimeout(pt);pt=0;SH.hover='';shade()};
 window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
 s.addEventListener('click',e=>{if(moved>=7){e.stopPropagation();e.preventDefault();moved=0}},true);
 s.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();const b=box();flying++;settle(scaleV(nowV(),Math.exp(-e.deltaY*.01),e.clientX-b.left,e.clientY-b.top))},{passive:false})}
// 가리킨 칸(또는 창을 열어 둔 칸)에 음영을 깔고, 이름이 가려진 작은 칸은 이름표를 띄운다
const SH={hover:'',held:'',now:''},NS='http://www.w3.org/2000/svg';let named=new Set;
const keyOf=t=>{const d=t?.closest?.('[data-home],[data-ar],[data-cell],[data-reg]')?.dataset;return!d?'':d.home?'h':d.ar!=null?'a'+d.ar:d.cell!=null?'c'+d.cell:'r'+d.reg};
const hush=()=>{SH.hover='';SH.held='';shade()};
function shade(now){
 const L=$('hl'),k=SH.held||SH.hover,T=$('tip');if(!L||k==SH.now&&!now)return;SH.now=k;
 for(const g of[...L.children]){g.classList.remove('on');if(now)g.remove();else setTimeout(()=>g.remove(),340)}
 const A=st.m=='wd'?areaOf(st.ar):null,n=k.slice(1),y=k[0],C=A?A.C:CELLS[st.m];let d='',c=null,x='',all=false;
 if(y=='h')d=CELLS.wd.find(c=>c[0]=='대한민국')[2];
 else if(y=='a'){c=A?.C[n];d=c?.[2]}
 else if(y=='c'){if(A){d=A.C.map(c=>c[2]).join('');all=true}else{c=C[n];d=c?.[2]}}
 else if(y=='r'){d=(st.m=='kr'?SIDO:ZONE_W)[n]?.[0]||'';$('svg').querySelectorAll('[data-reg]').forEach(e=>{if(e.dataset.reg!=n)return;if(e.tagName=='rect'){const g=i=>+e.getAttribute(i);x+=`<rect x="${g('x')}" y="${g('y')}" width="${g('width')}" height="${g('height')}" rx="${g('rx')}"/>`}else if(e.tagName=='path'&&!SIDO[n]&&!ZONE_W[n])d+=e.getAttribute('d')})}
 let mb=null;if(y=='c'&&!A){mb=$('svg').querySelector(`.mb[data-cell="${n}"]`);if(mb){const g=i=>+mb.getAttribute(i);d='';x+=`<rect x="${g('x')}" y="${g('y')}" width="${g('width')}" height="${g('height')}" rx="${g('rx')}"/>`}}
 if(!d&&!x){T.classList.remove('on');return}
 const v=nowV(),u=unit(v),g=document.createElementNS(NS,'g');if(c&&!mb&&T0(c,u)<30)x+=`<circle cx="${c[7]}" cy="${c[8]}" r="${13*u}"/>`;
 g.setAttribute('class','hs'+(all?' all':''));g.innerHTML=(d?`<path class="s2" d="${d}"/><path class="s1" d="${d}"/><path class="s0" d="${d}"/>`:'')+x;L.append(g);if(!now)g.getBoundingClientRect();g.classList.add('on');
 const s=$('svg'),show=c&&!mb&&!named.has(+n)&&SH.held!=k;if(show){const X=s.clientWidth/2+(c[7]-v[0]-v[2]/2)/u,Y=s.clientHeight/2+(c[4]-v[1]-v[3]/2)/u+s.getBoundingClientRect().top-$('map').getBoundingClientRect().top;T.textContent=c[0];const w=T.offsetWidth/2+8;T.style.left=Math.min(s.clientWidth-w,Math.max(w,X))+'px';T.style.top=Math.max(36,Y-6)+'px'}T.classList.toggle('on',!!show)}
// 색이 가운데에서 바깥으로 번진다
let wet=null;const WD=1500;
function bleed(){const p=$('svg').querySelector('.wet'),c=$('svg').querySelector('#wm circle');if(!p||!c)return;const w=wet,R=+c.dataset.r,f=t=>{if(!p.isConnected||wet!=w)return;const k=Math.min(1,Math.max(0,(t-w.t0)/WD));c.setAttribute('r',R*(1-(1-k)**2.6));if(k<1)return requestAnimationFrame(f);p.removeAttribute('mask');wet=null};requestAnimationFrame(f)}
// 너무 작고 붙어 있는 곳은 옆 바다에 크게 그린 상자로 고른다
const ZOOMB={동아시아:[131.6,29.6,146.8,21.4,['마카오','홍콩']]},LLX=lo=>(lo+27)*Math.PI/180*160,LLY=la=>{const f=a=>1.25*Math.log(Math.tan(Math.PI/4+.4*a*Math.PI/180));return(f(83.7)-f(la))*160};
// 휴대폰에서도 한 칸이 손가락 크기(45px)보다 작아지지 않는다
function zoomBox(z,u){const[a,b,c,d,ns]=ZOOMB[z],w=Math.max(LLX(c)-LLX(a),45*ns.length*u),x=LLX(c)-w,y=LLY(b),g=Math.max(LLY(d)-y,54*u),W=w/ns.length;let o=`<rect class="mbg i" x="${x}" y="${y}" width="${w}" height="${g}" rx="${7*u}"/>`,t='';
 ns.forEach((n,j)=>{const i=CELLS.wd.findIndex(k=>k[0]==n),A=areaOf(i),L=A?A.C:[CELLS.wd[i]],p=PAINT.wd.get(i),k=p?p.color||hue('wd',i):'',l=Math.min(...L.map(e=>e[3])),m=Math.min(...L.map(e=>e[4])),e=Math.max(...L.map(e=>e[3]+e[5]))-l,f=Math.max(...L.map(e=>e[4]+e[6]))-m,fs=12*u,s=Math.min(W*.8/e,(g-fs*2.1)/f),X=x+W*(j+.5),Y=y+(g-fs*1.5)/2+2*u;
  o+=`<rect class="mb" x="${x+W*j}" y="${y}" width="${W}" height="${g}" rx="${7*u}" data-cell="${i}" role="button" aria-label="${n}"/><path class="i" transform="translate(${X-(l+e/2)*s} ${Y-(m+f/2)*s}) scale(${s})" d="${L.map(q=>q[2]).join('')}" style="fill:${k||`color-mix(in srgb,${hue('wd',i)} 62%,#f9f5ef)`};stroke:${k||`color-mix(in srgb,${hue('wd',i)} 62%,#f9f5ef)`};stroke-width:1;vector-effect:non-scaling-stroke"/>`;
  t+=`<text class="${p?'':'lo'}" x="${X}" y="${y+g-6*u}" font-size="${fs}">${n}</text>`});
 const i=CELLS.wd.findIndex(k=>k[0]==ns.at(-1)),c0=CELLS.wd[i];return[o+`<path class="i mbl" d="M${c0[7]+3*u} ${c0[8]}L${x} ${y+g/2}"/>`,t]}
// 서울에서 다녀온 나라까지 이어지는 비행길
const routes=u=>{const h=CELLS.wd.find(c=>c[0]=='대한민국'),seen=new Set;return[...PAINT.wd.keys()].map(i=>CELLS.wd[i]).filter(c=>c!=h&&!seen.has(c[11])&&seen.add(c[11])).slice(0,40).map(c=>{const d=Math.hypot(c[7]-h[7],c[8]-h[8]);return`<path class="rt i" d="M${h[7]} ${h[8]}Q${(h[7]+c[7])/2} ${(h[8]+c[8])/2-d*.28} ${c[7]} ${c[8]}"/>`}).join('')};
function map(){
 if(st.v||st.tab!=1)return;const gk=st.m=='wd'?'wd':'kr';$('map').classList.toggle('wait',!GOT[gk]);
 if(!GOT[gk]){$('svg').innerHTML='';$('hint').textContent='지도를 그리는 중이에요';geoGet(gk).catch(()=>{if(st.tab==1&&!st.v&&(st.m=='wd'?'wd':'kr')==gk)$('hint').innerHTML='지도를 불러오지 못했어요<small><button type="button" data-tab="1">다시 해 보기</button></small>'});return}
 if(fresh&&!RM())wet={...fresh,t0:performance.now()+320};named=new Set;$('map').classList.remove('mv');const s=$('svg'),A=st.m=='wd'?areaOf(st.ar):null,z=!A&&st.m!='se'&&st.zoom,C=A?A.C:CELLS[st.m],PM=A?PAINT.ar.get(st.ar)||new Map:PAINT[st.m];$('map').classList.toggle('se',st.m=='se');$('map').classList.toggle('wd',st.m=='wd');const v=nowV(),bv=baseV(),big=bv[2]/v[2];
 vk=A?.k||null;setV(v);const u=unit(v);if(!isFinite(u))return;const rv=unK(v,vk);
 const K=!A&&st.m!='se',KR=st.m=='kr',SD=KR?SIDO:ZONE_W,near_=!K||z||big>=2.2,sees=(x,y)=>Math.abs(x-v[0]-v[2]/2)<s.clientWidth*u/2+30*u&&Math.abs(y-v[1]-v[3]/2)<s.clientHeight*u/2+30*u;
 const split=Object.fromEntries(SUBZ.map(k=>[k,k!='서울'&&(z==k||K&&v[2]<2.2*ZB[k][2])])); // 구·면까지 나눠 보여 줄 묶음
 const at=(x,y,px,c,b)=>`<g class="i" transform="translate(${x} ${y}) scale(${u*px})"><g class="${c}" ${c&&wet?`style="animation-delay:${((wet.t0+260-performance.now())/1000).toFixed(2)}s"`:''}>${b}</g></g>`,ic=k=>spr(k,-.56,-.56,1.12);
 const flat=KR?z||view?'':`<path class="n" d="${MAPS.kr['북']}"/>`:`<path class="n" d="${NK_W}"/>`;let h=K?flat:A?(vk?`<g transform="translate(${vk[1]} ${vk[2]}) scale(${vk[0]})">`:'')+flat+CELLS.wd.filter((c,i)=>i!=st.ar&&c[3]<rv[0]+rv[2]*1.6&&c[3]+c[5]>rv[0]-rv[2]*.6&&c[4]<rv[1]+rv[3]*1.6&&c[4]+c[6]>rv[1]-rv[3]*.6).map(c=>`<path class="c off far i" d="${c[2]}"/>`).join('')+(vk?'</g>':''):'',top='',ph='',gl='',hit='',under='';const done={};
 let less=0;const ZX=!KR&&!A&&ZOOMB[z],boxed=ZX?ZX[4]:[],labs=[],R=[],room=(x,y,w,g)=>{if(R.some(b=>x<b[0]+b[2]&&b[0]<x+w&&y<b[1]+b[3]&&b[1]<y+g))return false;R.push([x,y,w,g]);return true};
 const W0=A&&PAINT.wd.get(st.ar),WH=W0?.all?{n:0,color:W0.color||hue('wd',st.ar)}:null;C.forEach((c,i)=>{const[n,r,d,,,w,hh,cx,cy]=c,o=PM.get(i)||WH,k=A?ARH[c[11]]:hue(st.m,i),sd=K?zoneOf(c):'',far=z&&!inZ(c,z),new_=o&&wet&&wet.m==st.m&&(A?wet.i==st.ar&&wet.a==i:wet.i==i)&&performance.now()<wet.t0+WD;
  const one=!K||!far&&(SUBZ.includes(sd)?split[sd]:near_),home=!KR&&n=='대한민국',fill=home?'#d98a8f':o?o.color||k:'',act=home&&(one||!z)?'data-home="1"':A?`data-ar="${i}"`:one?`data-cell="${i}"`:`data-reg="${sd}"`;if(o&&sd)done[sd]=1;
  if(new_){const X=Math.max(cx-c[3],c[3]+w-cx),Y=Math.max(cy-c[4],c[4]+hh-cy);h+=`<path class="off" d="${d}" style="fill:color-mix(in srgb,${k} 17%,#f9f5ef)"/><radialGradient id="wg"><stop offset=".62" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="wm" maskUnits="userSpaceOnUse" x="${c[3]-w*.1-2*u}" y="${c[4]-hh*.1-2*u}" width="${w*1.2+4*u}" height="${hh*1.2+4*u}"><circle cx="${cx}" cy="${cy}" r="0" data-r="${(Math.hypot(X,Y)+3*u)/.62}" fill="url(#wg)"/></mask>`}
  h+=`<path class="c ${o?'':'off'} ${far?'far':''} ${new_?'wet':''}" ${new_?'mask="url(#wm)"':''} role="button" aria-label="${esc(K?cname(c):n)}" d="${d}" style="${fill?`fill:${fill};stroke:color-mix(in srgb,${fill} 62%,#4a3560)`:`fill:color-mix(in srgb,${k} 17%,#f9f5ef)`}" ${act}/>`;
  const T=T0(c,u);if(far||!sees(cx,cy)&&T<60)return;
  if(o?.gold)gl+=`<path d="${d}" fill="none" stroke="#fff3cf" stroke-width="4" vector-effect="non-scaling-stroke" class="i"/><path d="${d}" fill="none" stroke="#d29a2a" stroke-width="2" vector-effect="non-scaling-stroke" class="i"/>`;
  if(o?.pic)ph+=photo(c,o.pic,'ph'+i,'_blob/'+o.pic.thumb);
  if(boxed.includes(n))return;
  if(one&&T<30)under+=`<circle cx="${cx}" cy="${cy}" r="${24*u}" fill="transparent" style="cursor:pointer" ${act}/>`;
  if(one){if(T<30)hit+=`<circle cx="${cx}" cy="${cy}" r="${(st.m=='wd'?Math.max(11,Math.min(18,T*.7)):20)*u}" fill="${o&&FARI.includes(sd)?fill:'transparent'}" fill-opacity=".3" style="cursor:pointer" ${act}/>`;
   labs.push([T+(o||home?200:0)+(A?(arIcon(st.ar,i)||/^(삿포로|후라노|오타루|완차이|오차드|나하)/.test(n)?120:0)+(/^(시드니|애들레이드|멜버른|퍼스)$/.test(n)?130:0):0),()=>{const[k2,lab]=A?[arIcon(st.ar,i),c[10]]:sight(st.m,i),f=Math.max(10,Math.min(15,T*.17)),tl=!o?.pic&&!!lab&&T>(A?58:76)&&lab.length*(f-1)<T*1.15,px=Math.max(15,Math.min(58,(T-f-(tl?f+4:0))*.86)),H=f+px+(tl?f+3:0),cl=o||home?'':'lo',nm=st.m=='wd'&&T<100?n.split('·')[0]:n,WW=(nm.length*f+(o?.gold?f:0)+2)*u;
    // 자리가 겹치면 그림을 먼저 빼고, 그래도 겹치면 이름을 뺀다(확대하면 나온다)
    let pic=!o?.pic&&!!k2,y0=cy-(pic?H:f)/2*u;const w1=Math.max(WW,pic?px*u:0,tl?lab.length*(f-1)*u:0);
    if(pic&&!room(cx-w1/2,y0,w1,H*u)){pic=false;y0=cy-f/2*u}
    if(!pic&&!room(cx-WW/2,y0,WW,f*u)){if(o&&!o.pic&&k2&&room(cx-8*u,cy-8*u,16*u,16*u))top+=at(cx,cy,16,'',ic(k2));else less=1;return}
    if(pic)top+=`<g opacity="${o||home?1:.42}">${at(cx,y0+(f+2+px/2)*u,px,new_?'new':'',ic(k2))}</g>`;
    if(T<46){const W_=Math.max(w1,WW)+8*u,H_=(pic?H:f)*u+8*u;hit+=`<rect x="${cx-W_/2}" y="${y0-4*u}" width="${W_}" height="${H_}" fill="transparent" style="cursor:pointer" ${act}/>`}
    named.add(i);top+=`<text class="${cl}" ${o?.pic?'style="fill:#fffaf5;paint-order:stroke;stroke:#3b3347;stroke-opacity:.8;stroke-width:'+3*u+'"':''} x="${cx}" y="${y0+f*.85*u}" font-size="${f*u}">${nm}${o?.gold?'<tspan style="fill:#c98f1f"> ★</tspan>':''}</text>`;
    if(pic&&tl)top+=`<text class="${cl}" x="${cx}" y="${y0+(H+1)*u}" font-size="${(f-1)*u}">${lab}</text>`}])}
  else if(o&&!o.pic&&(KR?!SUBZ.includes(sd)&&(r!='제주'||T>13):T>9&&room(cx-9*u,cy-9*u,18*u,18*u)))top+=at(cx,cy,Math.max(14,Math.min(30,T*1.05)),new_?'new':'',ic(sight(st.m,i)[0]))});
 labs.sort((x,y)=>y[0]-x[0]).forEach(l=>l[1]());
 // 멀리 있는 섬 상자: 상자 어디를 눌러도 그 섬으로 간다
 if(A)h+=A.ins.map(b=>`<rect class="box i" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="${b[2]*.03}"/>`).join('');
 if(KR){for(const k of['울릉','백령']){if(z&&z!=k&&UP[k]!=z&&!FARI.includes(z))continue;const b=ZB[k],on=split[k];h=(on?'':`<rect class="box" x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" rx="6" data-reg="${k}"/>`)+h;if(!on)top+=`<text class="lo" x="${b[0]+b[2]/2}" y="${b[1]+b[3]+14*u}" font-size="${11.500*u}">${NAME[k]}</text>`}
  if(!z||z=='제주')h+='<rect class="box" x="58" y="703" width="12" height="12" rx="2" pointer-events="none"/>'}
 if(K&&z&&!FARI.includes(z)){let g='';for(const k of[z,...Object.keys(UP).filter(k=>UP[k]==z&&!FARI.includes(k))]){const d=C.filter(c=>k==z?inZ(c,z)&&!FARI.includes(zoneOf(c)):zoneOf(c)==k).map(c=>c[2]).join(''),D=[k,...Object.keys(UP).filter(j=>UP[j]==k)].map(j=>SD[j]?.[0]||'').join(''),w=!KR?.42:UP[k]||CITIES.includes(k)||k=='제주'?1.2:2.5;g+=`<path class="rg" d="${d}" style="stroke-width:${w+(k==z?2.8:2.2)*u}"/>${KR?`<mask id="m${k}" maskUnits="userSpaceOnUse" x="${bv[0]-bv[2]}" y="${bv[1]-bv[3]}" width="${bv[2]*3}" height="${bv[3]*3}"><path d="${D}" fill="#fff" stroke="#000" stroke-width="${w*1.25}"/></mask><path d="${D}" fill="#fcfaf5" mask="url(#m${k})"/>`:''}<path class="rp" d="${d}" style="stroke-width:${w}"/>`}h=`<g class="i rgs">${g}</g>`+h}
 const zb=ZX?zoomBox(z,u):['',''];h=under+`<g class="cl">${h}</g>`;const wb=A?A.b:VB[st.m],ws=Math.max(wb[2],wb[3]);h+=`<clipPath id="land"><path d="${A?C.map(c=>c[2]).join(''):Object.entries(MAPS[st.m]).map(([r,d])=>r=='북'?'':d).join('')}"/></clipPath><g clip-path="url(#land)" class="i ws"><image href="wash.webp?v=c77400c0" x="${wb[0]}" y="${wb[1]}" width="${ws}" height="${ws}"/></g>`+ph+(K&&!z?Object.entries(SD).map(([k,[d]])=>`<path class="sd i ${UP[k]?'in':''} ${z&&!(k==z||UP[k]==z||UP[z]==k)?'far':''}" d="${d}"/>`).join(''):'')+gl+'<g class="rgs">'+zb[0]+'</g><g id="hl" class="i"></g>'+hit+'<g class="lb">'+(st.m!='wd'||A||z||view?'':routes(u))+top+zb[1];
 // 시·도와 광역시 이름
 if(K)h+=Object.entries(KR?{...SIDO,섬:[0,18,182]}:ZONE_W).map(([k,[,x,y]])=>{const m=SUBZ.includes(k)||k=='세종';if(near_?!m||k=='세종'||split[k]||z&&UP[k]!=z:false)return'';if(near_&&!sees(x,y))return'';const dy=near_?0:!KR?{중동:5,'남·중앙아':-13,동아시아:6,유럽:-3,아프리카:6}[k]*u||0:{경기:26,인천:-4,충남:6,전남:14,경북:-10}[k]||0,dx=near_?0:!KR?{중동:2,동아시아:16,일본:14}[k]*u||0:{경기:22,인천:-22,충남:-22,전남:-14,부산:12,울산:12}[k]||0,pic=near_&&k!='섬'?`<g opacity="${done[k]?1:.55}">${at(x,y-9*u,26,'',ic(CICON[k]))}</g>`:'';
  return pic+`${m&&near_?`<circle cx="${x}" cy="${y}" r="${22*u}" fill="transparent" style="cursor:pointer" data-reg="${k}"/>`:''}<text class="sn ${m?'m':''}" ${k=='섬'?'data-reg="섬" style="pointer-events:auto;cursor:pointer"':''} x="${x+dx}" y="${y+dy+(near_?15:4)*u}" font-size="${(m?near_?12:10.500:KR?12.500:11.500)*u}" stroke-width="${3.500*u}">${!KR&&!near_&&k=='남·중앙아'?k:NAME[k]}</text>`}).join('');
 h+=pinAt(A,v,u);{const on=!!AT&&AT.m==st.m&&!brush;$('at').hidden=!on;if(on)$('atv').dataset.visit=AT.id}s.innerHTML=h+'</g>';SH.now='';if(SH.hover||SH.held)shade(1);if(wet)bleed();const near=K&&z?[UP[z],...Object.keys(UP).filter(k=>UP[k]==z||UP[k]==UP[z]&&FARI.includes(k)&&FARI.includes(z))].filter(k=>k&&k!=z):[];$('nr').innerHTML=A?`<button data-cell="${st.ar}" data-all="1">색·사진</button>`:near.map(k=>`<button data-reg="${k}">${NAME[k]}</button>`).join('');$('map').classList.toggle('free',!!view);$('zo').disabled=!view;$('mKr').classList.toggle('on',st.m=='kr');$('mSe').classList.toggle('on',st.m=='se');$('back').hidden=!z&&!A&&!view;$('map').classList.toggle('zoom',!!z||!!A);$('seg').hidden=W();
 bar(A,z||st.m=='se'||near_&&!z);$('a2').hidden=!!brush||!$('at').hidden;$('map').classList.toggle('pan',!!view&&!z&&!A);if(z||A||view)st.hz=1;$('hint').innerHTML=A?cname(CELLS.wd[st.ar])+(A.ins.length?'<small>점선 안은 옮겨 그린 섬</small>':''):z?FULL[z]+(z=='울릉'?'<small>실제보다 크게 그렸어요</small>':''):st.hz||near_?'':st.m=='se'?'구를 눌러 보세요':'지도를 눌러 보세요'}

// ---- 배지: 기록과 미션에서 그때그때 계산한다
const vis=()=>[...DB.visits.keys()].map(byId).filter(inP),qst=()=>[...DB.missions.keys()].filter(id=>inP(byId(id))),tagN=c=>()=>vis().filter(p=>p.t.includes(c)).length;
const cells=()=>[...PAINT.kr.keys()].filter(i=>CELLS.kr[i][0]!='서울').length+PAINT.se.size;
const golds=()=>qst().map(byId).filter(gold).length;
const lands=(f=()=>true)=>new Set([...PAINT.wd.keys()].map(i=>CELLS.wd[i]).filter(c=>c[11]!='대한민국'&&f(c)).map(c=>c[11])),LANDS=new Set(CELLS.wd.map(c=>c[11])).size-1;
const CONT={동아시아:'아시아',일본:'아시아',동남아:'아시아','남·중앙아':'아시아',중동:'아시아',유럽:'유럽',아프리카:'아프리카',북미:'북아메리카',중남미:'남아메리카',카리브:'남아메리카',오세아니아:'오세아니아'},conts=()=>new Set([...PAINT.wd.keys()].map(i=>CELLS.wd[i]).filter(c=>c[11]!='대한민국').map(c=>CONT[c[1]])).size;
const FAR=['이스터섬','모레노 빙하','일룰리사트','요쿨살론','케이프타운','호바트'];
const END=['독도','마라도','백령도 두무진','해남 땅끝마을'];
// [그림, 이름, 설명, 단계별 목표, 세는 단위, 지금 값, 뽑기로 이어 줄 키워드 또는 지역]
const BADGES=[
['boat','첫걸음','첫 여행 기록을 남기면 받아요.',[1],'곳',()=>vis().length],
['train','발자국','다녀온 여행지를 기록할수록 올라가요.',[5,10,30,100],'곳',()=>vis().length],
['rainbow','색칠 부자','지도에 색칠한 지역이 늘면 올라가요.',[10,30,100,CELLS.kr.length-1+CELLS.se.length],'지역',cells],
['crown','팔도 유람','서울, 경기·인천, 강원, 충청, 전라, 경상, 제주를 골고루 다녀와요.',[3,5,7],' 지방',()=>Object.keys(GRPS.kr).slice(1).filter(g=>vis().some(p=>inG(p,g,[]))).length],
['beach','바다 사람','바다가 있는 여행지를 모아요.',[3,10,30],'곳',tagN('S'),{sel:'S'}],
['mtn','숲의 친구','산과 숲이 있는 여행지를 모아요.',[3,10,30],'곳',tagN('M'),{sel:'M'}],
['flower','꽃길만','꽃구경하기 좋은 여행지를 모아요.',[3,10,20],'곳',tagN('G'),{sel:'G'}],
['lantern','밤 산책','야경이 예쁜 여행지를 모아요.',[3,10,20],'곳',tagN('N'),{sel:'N'}],
['bowl','먹고 왔어요','맛집과 시장이 있는 여행지를 모아요.',[3,10,20],'곳',tagN('F'),{sel:'F'}],
['coffee','카페인 충전','카페 골목이 있는 여행지를 모아요.',[3,10,20],'곳',tagN('C'),{sel:'C'}],
['palace','시간 여행자','역사와 문화가 있는 여행지를 모아요.',[3,10,30],'곳',tagN('H'),{sel:'H'}],
['island','섬 하나','섬 여행지를 모아요.',[1,5,10],'곳',tagN('I'),{sel:'I'}],
['tangerine','제주 한 바퀴','제주 15칸을 모두 색칠해요.',[3,8,15],'칸',()=>[...PAINT.kr.keys()].filter(i=>CELLS.kr[i][1]=='제주').length,{grp:'제주'}],
['ntower','서울 한 바퀴','서울 25개 구를 모두 색칠해요.',[5,12,25],'구',()=>PAINT.se.size,{grp:'서울'}],
['light','땅끝까지','독도, 마라도, 백령도, 땅끝마을까지 우리나라 끝을 찾아가요.',[1,2,4],'곳',()=>vis().filter(p=>END.includes(p.n)).length],
['maple','사계절','봄, 여름, 가을, 겨울에 한 번씩 여행해요.',[2,4],'계절',()=>new Set([...DB.visits.values()].map(v=>+(v.date||'').slice(5,7)).filter(Boolean).map(m=>Math.floor(m%12/3))).size],
['scope','미션 해결사','여행 미션을 하나씩 끝내요.',[3,15,50,150],'개',()=>qst().reduce((s,id)=>s+doneOf(id).length,0)],
['tiger','금빛 조각','한 여행지의 미션을 모두 끝내요.',[1,5,20],'곳',golds],
['seal','비밀 임무','미션을 모두 끝내야 열리는 깜짝 미션을 해내요.',[1,5,20],'개',()=>qst().filter(id=>doneOf(id).includes('x')).length],
['book','여행 앨범','대표 사진을 남긴 기록을 모아요.',[1,10,30],'장',()=>[...DB.visits].filter(([id,v])=>okId(v.photo)&&inP(byId(id))).length]];
const BADGES_W=[
['passport','첫 출국','세계 여행을 처음 기록하면 받아요.',[1],'곳',()=>vis().length],
['suitcase','도장 수집가','여권에 찍힌 나라가 늘면 올라가요.',[3,10,30,60],'나라',()=>lands().size],
['globe','대륙 사이로','아시아, 유럽, 아프리카, 북아메리카, 남아메리카, 오세아니아를 밟아요.',[2,4,6],' 대륙',conts],
['torii','일본 한 바퀴','일본 9개 지방을 모두 색칠해요.',[3,6,9],'지방',()=>[...PAINT.wd.keys()].filter(i=>CELLS.wd[i][1]=='일본').length,{grp:'일본'}],
['tuktuk','동남아 단골','동남아시아 나라를 모아요.',[2,5,8],'나라',()=>lands(c=>c[1]=='동남아').size,{grp:'동남아'}],
['eiffel','유럽 산책','유럽 나라를 모아요.',[3,8,15],'나라',()=>lands(c=>c[1]=='유럽').size,{grp:'유럽'}],
['bigben','여행자들의 선택','트립어드바이저가 뽑은 여행지를 모아요.',[3,10,30],'곳',tagN('트'),{sel:'트'}],
['tart','미식가의 지도','미쉐린 가이드에 실린 도시를 모아요.',[2,8,20],'곳',tagN('미'),{sel:'미'}],
['crown','포브스 추천 여행','포브스가 추천한 여행지를 모아요.',[1,5,15],'곳',tagN('포'),{sel:'포'}],
['sagrada','세계유산 탐험가','유네스코 세계유산이 있는 여행지를 모아요.',[3,10,30,80],'곳',tagN('유'),{sel:'유'}],
['bungalow','휴양지 사람','바다가 있는 여행지를 모아요.',[3,8,20],'곳',tagN('S'),{sel:'S'}],
['alps','산을 넘어','산과 숲이 있는 여행지를 모아요.',[3,8,20],'곳',tagN('M'),{sel:'M'}],
['aurora','밤하늘 여행','야경과 밤하늘이 예쁜 여행지를 모아요.',[3,8,20],'곳',tagN('N'),{sel:'N'}],
['lion','동물 친구들','동물을 만나는 여행지를 모아요.',[1,4,10],'곳',tagN('A'),{sel:'A'}],
['plane','멀리멀리','인천에서 10시간 넘게 걸리는 곳을 다녀와요.',[1,5,15],'곳',tagN('c'),{sel:'c'}],
['moai','세상 끝까지','이스터섬, 모레노 빙하, 일룰리사트, 요쿨살론, 케이프타운, 호바트까지 세상 끝을 찾아가요.',[1,3,6],'곳',()=>vis().filter(p=>FAR.includes(p.n)).length],
...BADGES.slice(-4)];
const BD=()=>W()?BADGES_W:BADGES;
const levels=()=>BD().map(b=>{const v=b[5]();return b[3].filter(g=>v>=g).length});
// 물결 테두리 메달
const WAVE=(()=>{let d='';for(let i=0;i<=108;i++){const t=i/108*6.28319,r=46+2.6*Math.cos(t*18);d+=(i?'L':'M')+(50+r*Math.sin(t)).toFixed(1)+' '+(50-r*Math.cos(t)).toFixed(1)}return d+'z'})();
const medal=(b,l)=>{const top=l>=b[3].length,c=!l?['#ebe5e8','#d8cfd6']:top?['#ecc766','#c9952c']:l==1?['#d5c8e8','#a593c6']:['#efbfc8','#cc8797'];return`<svg viewBox="0 0 100 100" aria-hidden="true" class="${l?'':'lk'}"><path d="${WAVE}" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.500"/><circle cx="50" cy="50" r="36" fill="#fffdf7" stroke="${c[1]}" stroke-width="1.500" stroke-dasharray="2 3"/><g class="im">${spr(b[0],20,20,60)}</g></svg>`};
const pips=(b,l)=>`<span class="pip" aria-hidden="true">${b[3].map((_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</span>`;
function badges(){const lv=levels();$('bcnt').textContent=`${lv.filter(Boolean).length} / ${BD().length}`;$('bgrid').soft=BD().map((b,i)=>`<button data-bd="${i}" aria-label="${b[1]}, ${lv[i]?lv[i]+'단계':'아직 못 받음'}">${medal(b,lv[i])}<span>${b[1]}</span>${pips(b,lv[i])}</button>`).join('')}
function badge1(l,fresh){const lv=levels();$('bd').innerHTML=(fresh?`<p class="pen nw">새 배지를 받았어요!</p>`:'')+l.slice(0,3).map(i=>{const b=BD()[i],v=b[5](),n=lv[i],next=b[3][n],go=b[6];return`<div class="one ${l.length>1?'sm':''}">${medal(b,n)}<div><h2>${b[1]}</h2><p>${b[2]}</p>${pips(b,n)}${next?`<div class="bar one-b"><i style="--w:${Math.round(v/next*100)}%"></i><span>${v} / ${next}${b[4]}</span></div>`:'<p class="gd">마지막 단계까지 모두 모았어요.</p>'}</div></div>${go&&next&&!fresh?`<button class="cta" data-go="${i}">이 배지에 맞는 곳 뽑기</button>`:''}`}).join('')+(l.length>3?`<p class="mut">그리고 ${l.length-3}개 더 받았어요.</p>`:'');if(!$('bdg').open)$('bdg').showModal()}
// 꽃잎 날리기
function party(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const e=document.createElement('div');e.className='party';e.popover='manual';e.innerHTML=Array.from({length:30},(_,i)=>`<i style="left:${Math.random()*100}%;--d:${(Math.random()*.7).toFixed(2)}s;--t:${(1.7+Math.random()*1.3).toFixed(2)}s;--x:${Math.round(Math.random()*160-80)}px;--c:${['#efc3cb','#d5c8e8','#ecc766','#bcd6e2','#f6e3e6'][i%5]};--s:${8+Math.round(Math.random()*8)}px"></i>`).join('');document.body.append(e);try{e.showPopover()}catch{}setTimeout(()=>e.remove(),3600)}

// ---- 목록
const when=d=>/^\d{4}-\d\d-\d\d$/.test(d||'')?d.replace(/-0?/g,'. '):'날짜 없음';
const item=(p,v,sub,btn)=>`<div class="it">${face(p,v)}<div><b>${esc(p.n)}</b><span class="mut">${sub}</span></div>${btn}</div>`;
function lists(){
 const V=[...DB.visits].filter(([id])=>inP(byId(id))).sort((a,b)=>(b[1].date||'').localeCompare(a[1].date||''));
 const kn=[...PAINT.kr.keys()].filter(i=>CELLS.kr[i][0]!='서울').length,kt=CELLS.kr.length-1,sn=PAINT.se.size,stt=CELLS.se.length;
 $('sum').innerHTML=W()?`<b>${lands().size}</b>개 나라`:`<b>${st.m=='se'?sn:kn+(sn?1:0)}</b>곳`;$('bars').soft=(W()?[['나라',lands().size,LANDS,'나라·지역'],['대륙',conts(),6,'대륙']]:[['전국',kn,kt,'지역'],['서울',sn,stt,'구']]).map(([a,n,t,w])=>`<div class="bar"><span>${a}</span><i style="--w:${n?Math.max(4,n/t*100):0}%"></i><span>${n} / ${t}</span></div>`).join('');
 const has=V.filter(([id,v])=>okId(v.photo)&&byId(id)),not=V.filter(([id,v])=>!okId(v.photo)&&byId(id));
 $('pols').soft=has.map(([id,v])=>{const p=byId(id);return`<button class="pol" data-visit="${id}"><img src="_blob/${v.photo}" alt="${esc(p.n)} 대표 사진" loading="lazy"><div class="pen">${esc(v.memo||p.n)}</div><span>${v.memo?esc(p.n)+', ':''}${when(v.date)}</span></button>`}).join('');$('pols').hidden=!has.length;
 $('vlist').soft=not.map(([id,v])=>{const p=byId(id);return item(p,v,`${esc(town(p))}, ${when(v.date)}${mtag(p)}${v.memo?'<br>'+esc(v.memo):''}`,`<button class="sub" data-visit="${id}">열기</button>`)}).join('')||(has.length?'':`<div class="empty">${pk(6)}<p>아직 사진이 없어요</p><button class="cta" data-rec="1">첫 여행 기록하기</button></div>`);
ways();badges();stamps();
 $('mlist').soft=[...DB.mine.keys()].map(byId).filter(inP).map(p=>item(p,null,`${esc(town(p))}${p.t?', '+[...p.t].map(c=>L[c]).filter(Boolean).join(', '):''}`,`<button class="sub" data-del="${p.id}">삭제</button>`)).join('')||'<p class="mut">아직 추가한 곳이 없어요.</p>';find()}
function find(){const s=$('find').value.trim().replace(/\s/g,'');$('found').innerHTML=!s?'':all().filter(p=>(p.n+(NAME[p.r]||rn(p.r))+town(p)).replace(/\s/g,'').includes(s)).slice(0,12).map(p=>item(p,DB.visits.get(p.id),esc(town(p)),`<button class="sub" data-visit="${p.id}">${DB.visits.has(p.id)?'열기':'기록'}</button>`)).join('')||'<button type="button" class="sub wide" data-new="1">목록에 없어요. 직접 추가하기</button>'}
// 담아 둔 곳을 지역별로 묶고, 가까운 순서로 잇는다
function ways(){const l=[...DB.likes.keys()].map(byId).filter(inP),G=new Map;l.forEach(p=>{const k=p.m=='se'?'서울':p.m=='wd'?NAME[p.r]:rn(p.r);G.set(k,[...(G.get(k)||[]),p])});
 $('ways').soft=[...G].sort((a,b)=>b[1].length-a[1].length).map(([k,a])=>{a=[...a].sort((x,y)=>x.y-y.y);const o=[a.shift()];while(a.length){const c=o.at(-1);a.sort((x,y)=>Math.hypot(x.x-c.x,x.y-c.y)-Math.hypot(y.x-c.x,y.y-c.y));o.push(a.shift())}
 return`<div class="way"><h3>${k} <span class="mut">${o.length}곳</span></h3>${o.map((p,i)=>`<div class="it"><span class="no">${i+1}</span>${face(p,DB.visits.get(p.id))}<div><b>${esc(p.n)}</b><span class="mut">${esc(town(p))}${DB.visits.has(p.id)?', 다녀왔어요':''}${mtag(p)}</span></div><button class="sub" data-show="${p.id}">보기</button></div>`).join('')}</div>`}).join('')||`<div class="empty">${pk(11)}<p>아직 찜한 곳이 없어요</p><button class="cta" data-tab="0">여행지 뽑으러 가기</button></div>`}
// 여권: 다녀온 나라마다 입국 도장 하나
const INKW=['#a9586d','#3f6f96','#5f8a63','#8a6aa8','#b5743f'];
const stamp=(n,d,p,i)=>{const k=INKW[i%5],r=[-7,5,-3,8,-5,3][i%6],f=Math.min(17,84/n.length*1.05),s=i%3,date=/^\d{4}-\d\d-\d\d$/.test(d||'')?d.replace(/-/g,'.'):'',box=s==0?'<circle cx="60" cy="60" r="52" stroke-width="3"/><circle cx="60" cy="60" r="46" stroke-width="1" stroke-dasharray="3 2"/>':s==1?'<rect x="7" y="17" width="106" height="86" rx="8" stroke-width="3"/><rect x="13" y="23" width="94" height="74" rx="4" stroke-width="1"/>':'<path d="M32 12h56l27 48-27 48H32L5 60z" stroke-width="3" stroke-linejoin="round"/><path d="M36 19h48l23 41-23 41H36L13 60z" stroke-width="1"/>';
 return`<svg viewBox="0 0 120 120" role="img" aria-label="${esc(n)} 입국 도장" style="color:${k};transform:rotate(${r}deg)"><g fill="none" stroke="currentColor">${box}</g><g opacity=".9">${spr(p,46,26,28)}</g><text x="60" y="${68+f*.1}" font-size="${f}" font-weight="700">${esc(n)}</text><text x="60" y="${82}" font-size="10.500">${date||'다녀왔어요'}</text><text x="60" y="94" font-size="7" letter-spacing="2">ARRIVED</text></svg>`};
function stamps(){$('pass').hidden=!W();if(!W())return;const M=new Map;for(const i of PAINT.wd.keys()){const c=CELLS.wd[i];if(c[11]!='대한민국'&&!M.has(c[11]))M.set(c[11],{p:sight('wd',i)[0],d:''})}
 for(const[id,v]of DB.visits){const p=byId(id);if(p?.m!='wd'||p.ci==null)continue;const o=M.get(CELLS.wd[p.ci][11]);if(o&&v.date&&(!o.d||v.date<o.d))Object.assign(o,{d:v.date,p:icon(p)})}
 const l=[...M].sort((a,b)=>(a[1].d||'9').localeCompare(b[1].d||'9'));$('pn').textContent=l.length?`${l.length}개 나라`:'';$('pg').soft=l.length?l.map(([n,o],i)=>stamp(n,o.d,o.p,i)).join(''):`<div class="empty">${ico('passport')}<p>나라를 칠하면 도장이 찍혀요</p></div>`}
const SAYS={kr:['어떤 여행이 좋아요?','우리가 다녀온 곳','가고 싶은 곳'],wd:['어떤 여행이 좋아요?','우리가 다녀온 나라','언젠가 떠날 곳']};
function draw(){document.documentElement.dataset.pack=st.pk;['kr','wd'].forEach(k=>{$('p_'+k).setAttribute('aria-pressed',st.pk==k)});$('vs').lastElementChild.textContent=W()?'여권·배지':'배지';$('vs').style.setProperty('--v',st.v);[0,1,2].forEach(i=>{$('v'+i).hidden=st.v!=i;$('vs').children[i].classList.toggle('on',st.v==i);$('vs').children[i].setAttribute('aria-pressed',st.v==i)});gather();paint();[0,1,2].forEach(i=>{$('s'+i).hidden=st.tab!=i;$('t'+i).setAttribute('aria-selected',st.tab==i)});const b=$('say').children[0];$('nav').style.setProperty('--t',st.tab);const S=SAYS[st.pk][st.tab],said=b.textContent;b.textContent=S;if(said&&said!=S&&!RM())[b].forEach((e,i)=>e.animate([{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:460,delay:i*60,easing:'cubic-bezier(.22,.8,.3,1)',fill:'backwards'}));if(st.tab==0)keys();else lists();if($('res').open&&!$('out').hidden){const y=$('res').scrollTop;$('out').classList.add('still');out();$('res').scrollTop=y}if($('dlg').open&&cur)$('dsp').soft=spotBox(cur);map()}

// 색칠한 칸이 보이는 자리로: 이미 보고 있으면 그대로 둔다
const aim=(m,i)=>{const c=i!=null&&CELLS[m][i];if(m=='wd'&&areaOf(i)){if(st.tab==1&&!st.v&&st.ar==i)return;view=null;st.tab=1;st.v=0;st.m=m;st.ar=i;st.zoom=zoneOf(c);return}st.ar=null;if(st.tab==1&&!st.v&&st.m==m&&(view||m!='se'&&st.zoom&&c&&(zoneOf(c)==st.zoom||UP[zoneOf(c)]==st.zoom&&!SUBZ.includes(zoneOf(c)))))return;view=null;st.tab=1;st.v=0;st.m=m;st.zoom=m!='se'&&c?zoneOf(c):null};
// ---- 다녀온 기록 창
let cur=null,pic=null,drop=false,purl='';
function preview(){const v=DB.visits.get(cur.id);if(purl)URL.revokeObjectURL(purl);purl=pic?URL.createObjectURL(pic):'';const has=pic||(!drop&&okId(v?.photo));$('pv').innerHTML=pic?`<img src="${purl}" alt="고른 사진">`:has?`<img src="_blob/${v.photo}" alt="${esc(cur.n)} 대표 사진">`:badge(cur);$('noPic').hidden=!has;$('pickL').textContent=has?'사진 바꾸기':'사진 넣기'}
function open(id){cur=byId(id);if(!cur)return;const v=DB.visits.get(id),n=new Date;pic=null;drop=false;$('file').value='';$('dt').textContent=cur.n;$('dd').value=v?v.date||'':`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`;$('dm').value=v?.memo||'';$('dsp').innerHTML=spotBox(cur);$('ds').textContent='저장하기';$('dx').hidden=!v;$('dx').textContent='기록 지우기';$('dx').dataset.sure='';$('ds').disabled=false;preview();$('dlg').showModal()}
const shrink=async(file,max,sq)=>{const im=new Image,u=URL.createObjectURL(file);try{im.src=u;await im.decode();const w=im.naturalWidth,h=im.naturalHeight,c=document.createElement('canvas'),x=c.getContext('2d');if(sq){const m=Math.min(w,h);c.width=c.height=max;x.drawImage(im,(w-m)/2,(h-m)/2,m,m,0,0,max,max)}else{const k=Math.min(1,max/Math.max(w,h));c.width=Math.round(w*k);c.height=Math.round(h*k);x.drawImage(im,0,0,c.width,c.height)}return await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('blob')),'image/jpeg',.85))}finally{URL.revokeObjectURL(u)}};
const wipe=v=>{if(assets)for(const i of[v?.photo,v?.thumb])if(okId(i))assets.delete(i).catch(()=>{})};
$('file').onchange=e=>{const f=e.target.files[0];if(!f)return;if(!assets){toast('이 화면에서는 사진을 올릴 수 없어요.');return}pic=f;drop=false;preview();if(!DB.visits.has(cur.id))exif(f).then(x=>{if(x.date)$('dd').value=x.date})};
$('noPic').onclick=()=>{pic=null;drop=true;$('file').value='';preview()};
$('dc').onclick=()=>$('dlg').close();
$('df').onsubmit=async e=>{e.preventDefault();if(!can())return;const p=cur,old=DB.visits.get(p.id),b=$('ds');b.disabled=true;
 const v={place:slim(p),date:$('dd').value,memo:$('dm').value.trim()};if(old&&!drop&&old.photo){v.photo=old.photo;v.thumb=old.thumb}
 if(pic){b.textContent='사진 올리는 중';try{const big=await shrink(pic,1400),sm=await shrink(pic,240,true);v.photo=(await assets.upload(big)).id;v.thumb=(await assets.upload(sm)).id}catch(x){b.disabled=false;b.textContent='다시 저장';toast(x?.code=='quota_or_state'?'사진 저장 공간이 가득 찼어요.':'사진을 올리지 못했어요. 다른 사진으로 해 보세요.');return}}
 aim(p.m,p.ci);fresh=old||p.ci==null?null:{m:p.m,i:p.ci,a:aiOf(p)};const ok=await put('visits',p.id,v);b.disabled=false;b.textContent='저장';if(!ok)return;if(old&&(pic||drop))wipe(old);shut();toast(old?'저장했어요.':p.ci!=null?`${aiOf(p)!=null?areaOf(p.ci).C[aiOf(p)][0]:town(p)}, 색칠했어요!`:'기록했어요.');$('find').value='';draw();fresh=null;up()};
$('dx').onclick=async()=>{if(!can())return;if(!$('dx').dataset.sure){$('dx').dataset.sure=1;$('dx').textContent='한 번 더 누르면 지워져요';return}const v=DB.visits.get(cur.id);if(await put('visits',cur.id,null)){wipe(v);$('dlg').close()}};


// ---- 콕콕 칠하기: 켜 두면 누르는 곳이 바로 칠해지고, 같은 색으로 한 번 더 누르면 지워진다
function bar(A,near){const wd=W(),all=A&&PAINT.wd.get(st.ar)?.all,how=!near&&!A?wd?'먼저 대륙을 누르세요':'먼저 지역을 누르세요':wd&&brush=='a'&&!A?'나라를 눌러 들어가세요':'다녀온 곳을 콕콕 누르세요',B=(k,t)=>`<button type="button" class="${brush==k?'on':''}" data-br="${k}" aria-pressed="${brush==k}">${t}</button>`;
 $('br').soft=brush?`<div class="bp2"><p>${how}</p>${!wd?'':A?`<button type="button" class="sub wide" data-br="all">${all?'전체 지우기':'전체 칠하기'}</button>`:`<div class="seg two2">${B('c','나라')}${B('a','구역')}</div>`}<div class="pal" role="group" aria-label="칠할 색"><button type="button" class="mix" data-bk="" aria-pressed="${!bink}" aria-label="지역마다 다른 색"></button>${INKS.map((x,j)=>`<button type="button" style="background:${x}" data-bk="${x}" aria-pressed="${bink==x}" aria-label="색 ${j+1}"></button>`).join('')}</div><button type="button" class="cta" data-br="off">다 칠했어요</button></div>`:''}
const josa=w=>w+((w.charCodeAt(w.length-1)-44032)%28?'을':'를');
const lift=()=>{if(!brush)return;brush=null;$('map').classList.remove('br');const l=[...new Set(pend)];pend=[];if(l.length)setTimeout(()=>{badge1(l,true);party()},260)};
function hold_(b){if(b=='off'){lift();return map()}if(b=='all')return dab(st.ar);if(brush==b)return;if(!can())return;const first=!brush;brush=b;$('map').classList.add('br');map();if(first){const y=$('map').getBoundingClientRect().top+scrollY-14-(window.tripTop||0);if(scrollY<y-40)scrollTo({top:y,behavior:RM()?'auto':'smooth'})}}
async function dab(i,a=null){if(!can())return;const m=st.m;if(m=='wd'&&CELLS.wd[i][11]=='대한민국')return toast('우리나라는 국내 지도에서 색칠해요.');
 const A=m=='wd'?areaOf(i):null,c=a!=null?A.C[a]:CELLS[m][i],id=cid(m,i,a!=null?c[0]:''),f=DB.fills.get(id),whole=a==null&&!!A,inside=whole&&st.ar==i,look=()=>a!=null?PAINT.ar.get(i)?.has(a):PAINT[m].has(i),was=look(),ink=inside?'':bink,nm=whole&&inside?`${c[0]} 전체`:c[0];
 // 나라 전체를 바꿀 때는 이전 모습이 스르르 겹쳐 사라지게
 const old=inside&&!RM()?$('svg').querySelector('.cl:not(.old)')?.cloneNode(true):null,melt_=()=>{if(old&&$('hl')){old.classList.add('old');$('hl').before(old);setTimeout(()=>old.remove(),460)}};
 if(f&&(inside||(f.color||'')==ink)){
  if(okId(f.photo)||okId(f.thumb))return toast('사진을 넣어 둔 곳이라 지우지 않았어요. 칠하기를 끄고 누르면 바꿀 수 있어요.');
  const p=put('fills',id,null);melt_();if(await p)toast(look()?`${nm} 색을 지웠어요. 따로 칠한 구역이나 다녀온 기록은 남아요.`:`${nm} 색을 지웠어요.`);return}
 if(!f&&!ink&&a!=null&&PAINT.wd.get(i)?.all)return toast('나라 전체가 칠해져 있어요. 다른 색을 고르면 이 구역만 따로 칠할 수 있어요.');
 if(!f&&!ink&&was&&!whole)return toast(`${c[0]}, 다녀온 기록으로 이미 칠해져 있어요.`);
 fresh=was?null:{m,i,a};const p=put('fills',id,{plain:false,...(f||{}),place:{m,n:CELLS[m][i][0],r:c[1],...(a!=null?{a:c[0]}:{})},color:ink});fresh=null;melt_();if(await p)toast(f||was&&!whole?`${nm} 색을 바꿨어요.`:`${nm}, 칠했어요!`)}

// ---- 지역 칠하기 창
let R=null;
// 지금 칠하는 칸: 나라 전체이거나 그 안의 한 구역
const rc=()=>R.a!=null&&areaOf(R.i)?.C[R.a]||CELLS[R.m][R.i],rhue=()=>R.a!=null?ARH[rc()[11]]:hue(R.m,R.i),rsight=()=>R.a!=null?[arIcon(R.i,R.a)||'suitcase','']:sight(R.m,R.i);
const rsrc=()=>R.url||(okId(R.thumb)?'_blob/'+(okId(R.photo)||R.thumb):'');
function rview(){const c=rc(),P=Math.max(c[5],c[6])*.04,k=R.color||rhue(),src=rsrc(),[ik]=rsight(),S=Math.min(c[5],c[6])*.5,W=c[5]+2*P,H=c[6]+2*P;
 $('rv').setAttribute('viewBox',[c[3]-P,c[4]-P,W,H].join(' '));$('rv').classList.toggle('mv',!!src);
 $('rv').soft=`<path d="${c[2]}" style="fill:${k}"/><clipPath id="rl1"><path d="${c[2]}"/></clipPath><g clip-path="url(#rl1)"><image href="wash.webp?v=c77400c0" x="${c[3]}" y="${c[4]}" width="${Math.max(c[5],c[6])*1.6}" height="${Math.max(c[5],c[6])*1.6}"/></g>`+(src?photo(c,R,'rclip',src):spr(ik,c[7]-S*.42,c[8]-S*.42,S*.84));
 $('rno').hidden=$('rzl').hidden=!src;$('rpick').textContent=src?'사진 바꾸기':'사진 넣기';
 $('cols').soft=[rhue(),...INKS.filter(x=>x!=rhue()).slice(0,8)].map((x,j)=>`<button type="button" style="background:${x}" data-ink="${j?x:''}" aria-pressed="${(R.color||rhue())==x}" aria-label="${j?'색 '+j:'지역 기본색'}"></button>`).join('')}
function region(m,i,file,date,ar=null){if(ar!=null&&!areaOf(i))ar=null;R={m,i,a:ar};const c=rc(),f=DB.fills.get(cid(m,i,ar!=null?c[0]:'')),a=ar!=null?PAINT.ar.get(i)?.get(ar):PAINT[m].get(i);
 R={m,i,a:ar,date,color:okC(f?.color),photo:f?.photo,thumb:f?.thumb,ar:f?.ar,fx:f?.fx??.5,fy:f?.fy??.5,z:f?.z||1,plain:!!f?.plain,auto:false};
 if(!okId(R.thumb)&&a?.pic){R.thumb=a.pic.thumb;R.photo='';R.ar=1;R.auto=true}
 $('rt').textContent=c[0];$('rs').textContent=ar!=null?cname(CELLS.wd[i])+(c[10]&&c[10]!=c[0]?', '+c[10]:''):addr({m,r:c[1],gu:m=='se'?c[0]:'',ci:i});$('rh').textContent='갈 만한 곳';$('rw').innerHTML=warn({m,ci:i,t:''});$('rfile').value='';$('rz').value=R.z;$('rok').disabled=false;$('rok').textContent=a?'저장하기':'칠하기';$('rx').hidden=!f;
 $('rl').innerHTML=all().filter(p=>p.m==m&&p.ci==i&&(ar==null||aiOf(p)==ar)).sort((x,y)=>DB.visits.has(y.id)-DB.visits.has(x.id)).map(p=>item(p,DB.visits.get(p.id),mtag(p).replace(/^, /,''),`<button type="button" class="sub" data-visit="${p.id}">${DB.visits.has(p.id)?'기록 보기':'다녀왔어요'}</button>`)).join('')||`<button type="button" class="sub wide" data-here="1">여행지 추가하기</button>`;
 rview();SH.held=st.tab==1&&st.m==m&&(st.m!='wd'||st.ar==null||st.ar==i)?ar!=null?'a'+ar:'c'+i:'';shade();if(!$('dl2').open)$('dl2').showModal();$('dl2').scrollTop=0;if(file)rpic(file)}
async function rpic(f){if(!assets)return toast('이 화면에서는 사진을 올릴 수 없어요.');const u=URL.createObjectURL(f),im=new Image;im.src=u;try{await im.decode()}catch{URL.revokeObjectURL(u);return toast('이 사진은 열 수 없어요. 다른 사진으로 해 보세요.')}if(R.url)URL.revokeObjectURL(R.url);Object.assign(R,{file:f,url:u,ar:im.naturalWidth/im.naturalHeight,fx:.5,fy:.5,z:1,plain:false,auto:false});$('rz').value=1;rview()}
$('rfile').onchange=e=>e.target.files[0]&&rpic(e.target.files[0]);
$('rz').oninput=e=>{R.z=+e.target.value;R.auto=false;rview()};
$('rno').onclick=()=>{if(R.url)URL.revokeObjectURL(R.url);Object.assign(R,{url:'',file:null,photo:'',thumb:'',plain:true,auto:false});rview()};
$('cols').onclick=e=>{const b=e.target.closest('[data-ink]');if(b){R.color=b.dataset.ink;rview()}};
{let g=null;const v=$('rv');v.onpointerdown=e=>{if(!rsrc())return;g=[e.clientX,e.clientY];v.setPointerCapture(e.pointerId)};v.onpointermove=e=>{if(!g)return;const c=rc(),b=cover(c,R),k=1/v.getScreenCTM().a,mv=(d,o)=>o>.01?d*k/o:0;R.fx=Math.min(1,Math.max(0,R.fx-mv(e.clientX-g[0],b.W-c[5])));R.fy=Math.min(1,Math.max(0,R.fy-mv(e.clientY-g[1],b.H-c[6])));R.auto=false;g=[e.clientX,e.clientY];rview()};v.onpointerup=v.onpointercancel=()=>g=null}
$('rc').onclick=()=>$('dl2').close();$('dl2').addEventListener('close',()=>{SH.held='';SH.hover='';shade()});
$('rf').onsubmit=async e=>{e.preventDefault();if(!can())return;const{m,i}=R,ar=R.a,c=rc(),id=cid(m,i,ar!=null?c[0]:''),old=DB.fills.get(id),was=ar!=null?!!PAINT.ar.get(i)?.has(ar):PAINT[m].has(i),b=$('rok');b.disabled=true;
 const d={place:{m,n:CELLS[m][i][0],r:c[1],...(ar!=null?{a:c[0]}:{})},color:R.color,plain:R.plain};
 if(R.file){b.textContent='사진 올리는 중';try{d.photo=(await assets.upload(await shrink(R.file,1400))).id;d.thumb=(await assets.upload(await shrink(R.file,560))).id}catch(x){b.disabled=false;b.textContent='다시 저장';return toast(x?.code=='quota_or_state'?'사진 저장 공간이 가득 찼어요.':'사진을 올리지 못했어요. 다른 사진으로 해 보세요.')}}
 else if(!R.auto&&okId(R.thumb)){d.thumb=R.thumb;d.photo=okId(R.photo)||''}
 if(d.thumb)Object.assign(d,{ar:R.ar,fx:R.fx,fy:R.fy,z:R.z});
 aim(m,i);fresh=was?null:{m,i,a:ar};const ok=await put('fills',id,d);b.disabled=false;b.textContent='저장';if(!ok)return;
 if(old?.photo&&old.photo!=d.photo)wipe(old);shut();draw();fresh=null;toast(was?'저장했어요.':`${c[0]}, 색칠했어요!`)};
$('rx').onclick=async()=>{if(!can())return;const id=cid(R.m,R.i,R.a!=null?rc()[0]:''),f=DB.fills.get(id);if(await put('fills',id,null)){if(okId(f?.photo))wipe(f);$('dl2').close();toast((R.a!=null?PAINT.ar.get(R.i)?.has(R.a):PAINT[R.m].has(R.i))?'고른 색과 사진을 지웠어요. 다녀온 기록이 있어서 기본색은 남아요.':'색을 지웠어요.')}};

// ---- 사진 속 위치·날짜 읽기 (사진은 기기 안에서만 읽어요)
async function exif(file){const out={};try{const b=new DataView(await file.slice(0,400000).arrayBuffer()),n=b.byteLength;let T=-1;for(let i=0;i<n-14;i++)if(b.getUint32(i)==0x45786966&&b.getUint16(i+4)==0){T=i+6;break}if(T<0)return out;const le=b.getUint16(T)==0x4949,U=o=>b.getUint16(T+o,le),W=o=>b.getUint32(T+o,le);
 const ifd=o=>{const m={};for(let k=0,c=U(o);k<c;k++){const e=o+2+k*12;m[U(e)]={n:W(e+4),v:W(e+8),e:e+8}}return m},rat=o=>W(o)/(W(o+4)||1),deg=o=>rat(o)+rat(o+8)/60+rat(o+16)/3600,ch=o=>String.fromCharCode(b.getUint8(T+o));
 const a=ifd(W(4));if(a[0x8769]){const x=ifd(a[0x8769].v)[0x9003];if(x){let t='';for(let k=0;k<10;k++)t+=ch(x.v+k);t=t.replace(/:/g,'-');if(/^\d{4}-\d\d-\d\d$/.test(t))out.date=t}}
 if(a[0x8825]){const g=ifd(a[0x8825].v);if(g[2]&&g[4]){out.la=deg(g[2].v)*(g[1]&&ch(g[1].e)=='S'?-1:1);out.lo=deg(g[4].v)*(g[3]&&ch(g[3].e)=='W'?-1:1)}}}catch{}return out}
// 지도 윤곽은 바닷가를 조금 깎아 그렸다. 윤곽을 벗어난 자리는 가까운 여행지, 그다음 가까운 칸으로 본다
const close=(m,X,Y,d,f=()=>true)=>{let b=null;for(const p of BASE)if(p.m==m&&p.ci!=null&&f(p)){const e=Math.hypot(p.x-X,p.y-Y);if(e<d){d=e;b=p}}return b};
function locate(la,lo){const x=document.createElement('canvas').getContext('2d'),hit=(m,X,Y,l)=>{const P=CELLS[m].map(c=>new Path2D(c[2]));let i=P.findIndex(p=>x.isPointInPath(p,X,Y));for(const w of l){if(i>=0)break;x.lineWidth=w;i=P.findIndex(p=>x.isPointInStroke(p,X,Y))}return i};
 if(W()){if(Math.hypot(la-37.241,lo-131.866)<.08)return['wd',CELLS.wd.findIndex(c=>c[0]=='대한민국'),null];const eu=la>27&&lo>-32&&lo<0,X=((lo<-27&&!eu?lo+360:lo)+27)*Math.PI/180*160,my=a=>1.25*Math.log(Math.tan(Math.PI/4+.4*a*Math.PI/180)),Y=(my(83.7)-my(la))*160,q1=close('wd',X,Y,.06,p=>!window.AREA_W?.[CELLS.wd[p.ci][0]]?.[4]);if(q1)return['wd',q1.ci,aiOf(q1)];const kt=CELLS.wd.findIndex((c,i)=>{const T=window.AREA_W?.[c[0]]?.[4]&&areaOf(i);return T&&T.C.some(q=>x.isPointInPath(new Path2D(q[2]),X*T.k[0]+T.k[1],Y*T.k[0]+T.k[2]))}),k0=kt>=0?kt:hit('wd',X,Y,[.8]),q0=k0<0?close('wd',X,Y,1.6):null,k=q0?q0.ci:k0<0?hit('wd',X,Y,[1.6,3]):k0,A=areaOf(k<0?null:k);if(k<0)return null;if(q0)return['wd',k,aiOf(q0)];let ai=null;if(A){const P=A.C.map(c=>new Path2D(c[2])),m=A.k,U=m?X*m[0]+m[1]:X,V=m?Y*m[0]+m[2]:Y;ai=P.findIndex(p=>x.isPointInPath(p,U,V));if(ai<0){x.lineWidth=A.b[2]*.02;ai=P.findIndex(p=>x.isPointInStroke(p,U,V))}for(const b of A.ins){if(ai>=0||!b[4])continue;const p=b[4]*X+b[5],q=b[4]*Y+b[6];if(p<b[0]||p>b[0]+b[2]||q<b[1]||q>b[1]+b[3])continue;ai=P.findIndex(d=>x.isPointInPath(d,p,q));if(ai<0){x.lineWidth=A.b[2]*.02;ai=P.findIndex(d=>x.isPointInStroke(d,p,q))}}if(ai<0){const q=close('wd',X,Y,.9,p=>p.ci==k&&aiOf(p)!=null);ai=q?aiOf(q):null}}return['wd',k,ai]}
 const sx=(lo-126.75)*Math.cos(37.55*Math.PI/180)*1500,sy=(37.72-la)*1500,sp=close('se',sx,sy,4);if(sp)return['se',sp.ci];const s=hit('se',sx,sy,[9]);if(s>=0)return['se',s];
 const px=o=>(o-125.75)*Math.cos(36*Math.PI/180)*140,py=l=>(38.7-l)*140;let X=px(lo),Y=py(la);
 if(lo>131.5){X=503+(X-px(131.867))*16;Y=80+(Y-py(37.2407))*16}else if(lo>130.5){X=440+(X-px(130.866))*3;Y=50+(Y-py(37.503))*3}else if(lo<125.3&&la>37){X+=100;Y+=165}else if(X<0&&la<37)X*=.53;else if(la>33.85&&la<34.05&&lo>126.2&&lo<126.45)Y+=44;let p=close('kr',X,Y,.7);if(p)return['kr',p.ci];let k=hit('kr',X,Y,[2]);if(k<0){p=close('kr',X,Y,5);k=p?p.ci:hit('kr',X,Y,[4,8,14])}if(k>=0&&CELLS.kr[k][0]=='서울'){const j=hit('se',sx,sy,[24,60,120]);if(j>=0)return['se',j]}return k>=0?['kr',k]:null}
$('gps').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const x=await exif(f);if(x.la==null||!x.la&&!x.lo)return toast('이 사진에는 위치 정보가 없어요. 지도에서 지역을 직접 눌러 주세요.');try{await geoGet(geoK());if(W())await loadAreas()}catch{return toast('지도를 불러오지 못했어요. 인터넷을 확인하고 다시 해 주세요.')}const w=locate(x.la,x.lo);if(!w)return toast(W()?'어느 나라에서 찍은 사진인지 찾지 못했어요. 지도에서 직접 눌러 주세요.':'국내에서 찍은 사진이 아닌 것 같아요. 해외 사진이면 세계 지도에서 넣어 주세요.');if(w[0]=='wd'&&CELLS.wd[w[1]][0]=='대한민국')return toast('우리나라에서 찍은 사진이에요. 국내 지도에서 넣어 주세요.');$('rec').close();region(w[0],w[1],f,x.date,w[2])};

const mput=(id,x)=>{const o={done:doneOf(id),alt:altOf(id),off:offOf(id),...x},E=Object.keys(o.alt).length;return put('missions',id,o.done.length||E||o.off.length?{place:slim(byId(id)),done:o.done,...(E?{alt:o.alt}:{}),...(o.off.length?{off:o.off}:{})}:null)};
async function mission(id,key){if(!can())return;const p=byId(id),d=doneOf(id),on=d.includes(key),g=gold(p),l=on?d.filter(k=>k!=key):[...d,key];edQ=null;
 const f=document.activeElement?.dataset?.key,ok=await mput(id,{done:l});if(f)[...document.querySelectorAll('dialog[open] [data-key]')].find(b=>b.dataset.key==f)?.focus({preventScroll:true});
 if(!ok||on)return;if(!g&&gold(p)){party();toast('미션 완료! 지도 조각에 금테가 둘러졌어요.')}else if(key=='x'){party();toast('깜짝 미션까지 해냈어요!')}}
// 미션 바꾸기: 할 일 바꾸기, 어디서나 미션, 직접 쓰기, 빼기
async function edit(o,id,key){if(o=='open'){edQ=edQ&&edQ.id==id&&edQ.key==key?null:{id,key};return draw()}if(o=='w'){edQ={id,key,w:1};draw();return $('qw')?.focus()}
 if(!can())return;const p=byId(id),alt={...altOf(id)},c=alt[key],w0=gold(p);let off=offOf(id),msg='';
 if(o=='t')alt[key]={k:'t',i:c?.k=='t'?(+c.i||0)+1:0};
 else if(o=='e')alt[key]={k:'e',i:c?.k=='e'?(+c.i||0)+1:0};
 else if(o=='save'){const s=$('qw').value.trim();if(!s)return toast('미션을 한 줄 적어 주세요.');alt[key]={k:'w',s};edQ=null;msg='우리만의 미션으로 바꿨어요.'}
 else if(o=='undo'){delete alt[key];edQ=null}
 else if(o=='on'){off=[]}
 else if(o=='off'){if(live(p).length<2)return toast('하나는 남겨 두어야 해요. 다른 미션으로 바꿔 보세요.');off=[...off,key];edQ=null;msg='미션을 뺐어요. 남은 것만 다 하면 돼요.'}
 if(await mput(id,{alt,off})){if(!w0&&gold(byId(id))){party();msg='남은 미션을 모두 했어요! 지도 조각에 금테가 둘러졌어요.'}if(msg)toast(msg)}}

// ---- 누르기
document.addEventListener('touchstart',()=>{},{passive:true});
// 확장팩 바꾸기: 고른 조건만 비우고 기록은 그대로 둔다
const pack=(k,tab)=>{if(k==st.pk)return;AT=null;lift();Object.assign(st,{pk:k,m:k=='wd'?'wd':'kr',sel:[],grp:k=='wd'?'전세계':'전국',sub:[],mine:false,zoom:null,ar:null,cur:[],fk:[]});if(tab!=null)st.tab=tab;view=null;goal=null;flying++;hush();shut();remember();melt(()=>{opts();fkeys();draw();if(!RM()){const f=$('fly');f.classList.remove('on');void f.offsetWidth;f.classList.add('on')}})};
const mode=m=>{AT=null;if(st.m==m&&!st.zoom&&!view)return map();hush();goal=null;flying++;st.m=m;st.zoom=null;st.ar=null;view=null;remember();melt(draw,[$('map')])},go=i=>{AT=null;if(st.tab!=i){hush();lift()}goal=null;flying++;st.tab=i;st.v=0;st.zoom=null;st.ar=null;view=null;shut();draw();window.scrollTo(0,0)},rec=()=>{$('find').value='';find();$('rec').showModal()};
$('mKr').onclick=()=>mode('kr');$('mSe').onclick=()=>mode('se');$('back').onclick=()=>{if(view){const f=curV();view=null;goal=null;return fly(f,baseV())}if(st.ar==null)AT=null;focus(st.ar!=null?st.zoom:null)};$('bp').onclick=()=>hold_(W()&&st.ar==null?'c':'a');$('help').onclick=()=>{big(null);$('hlp').showModal()};$('zi').onclick=()=>step(1.8);$('zo').onclick=()=>step(1/1.8);
[0,1,2].forEach(i=>$('t'+i).onclick=()=>go(i));$('log2').onclick=rec;$('tomap').onclick=()=>go(1);$('seeall').onclick=seeall;$('draw').onclick=pick;
$('bReg').onclick=()=>$('dReg').showModal();$('bOpt').onclick=()=>$('dOpt').showModal();
document.addEventListener('click',e=>{const t=e.target.closest('[data-k],[data-g],[data-r],[data-n],[data-only],[data-reg],[data-cell],[data-like],[data-visit],[data-show],[data-del],[data-fk],[data-x],[data-ms],[data-bd],[data-go],[data-home],[data-pk],[data-ar],[data-here],[data-ed],[data-br],[data-bk],[data-v],[data-tab],[data-rec],[data-new],[data-loc],[data-at],[data-hq],[data-hset],#again');if(!t){if(['res','lst','rec','bdg','dHome'].includes(e.target.id)){const b=e.target.getBoundingClientRect();if(e.clientY<b.top||e.clientY>b.bottom||e.clientX<b.left||e.clientX>b.right)e.target.close()}return}const d=t.dataset;
 if(t.id=='again')pick();
 else if(d.hq)homeAsk();
 else if(d.hset){const[n,y,x]=d.hset.split('|');$('dHome').close();homeSet({n,y:+y,x:+x});toast(n.split(' ').pop()+', 우리 집으로 정했어요.')}
 else if(d.loc)showAt(d.loc);
 else if(d.at){if(!st.cur.includes(AT.id))st.cur=[AT.id];show()}
 else if(d.pk)pack(d.pk);
 else if(d.v){hush();lift();st.v=+d.v;draw()}
 else if(d.tab)go(+d.tab);
 else if(d.rec)rec();
 else if(d.new){const n=$('find').value.trim();go(2);$('add').open=true;$('fn').value=n;$('fn').focus();$('add').scrollIntoView({block:'start'})}
 else if(d.br)hold_(d.br);
 else if(d.bk!=null){bink=okC(d.bk);map()}
 else if(d.home&&brush)toast('우리나라는 국내 지도에서 색칠해요.');
 else if(d.home){toast('우리나라는 국내 지도에서 색칠해요.');pack('kr',1)}
 else if(d.ms)mission(d.ms,d.key);
 else if(d.ed)edit(d.ed,d.id,d.key);
 else if(d.bd)badge1([+d.bd]);
 else if(d.go){const g=BD()[d.go][6];Object.assign(st,{sel:g.sel?[g.sel]:[],grp:g.grp||G0(),sub:[],more:!!g.sel&&!PICS.includes(g.sel)&&!MKS.includes(g.sel)});remember();go(0)}
 else if('x'in d)t.closest('dialog').close();
 else if(d.k){st.sel=tog(st.sel,d.k);remember();keys()}
 else if(d.g){st.grp=d.g;st.sub=[];remember();keys()}
 else if(d.r){st.sub=tog(st.sub,d.r);remember();keys()}
 else if(d.n){st.n=+d.n;remember();keys()}
 else if(d.only){st.mine=!st.mine;keys()}
 else if(d.reg){if(d.reg=='서울')return mode('se');focus(d.reg)}
 else if(d.ar&&brush=='a')dab(st.ar,+d.ar);
 else if(d.ar)region('wd',st.ar,null,null,+d.ar);
 else if(d.here)addHere();
 else if(d.cell&&st.m=='wd'&&!d.all&&brush!='c'&&!window.AREA_W&&AR_W.includes(CELLS.wd[+d.cell][0]))soon(+d.cell);
 else if(d.cell&&brush&&!d.all&&(brush=='c'||st.m!='wd'||!areaOf(+d.cell)))dab(+d.cell);
 else if(d.cell){if(st.m=='wd'&&!d.all&&areaOf(+d.cell))enter(+d.cell);else region(st.m,+d.cell)}
 else if(d.visit){if($('dl2').open)$('dl2').close();open(d.visit)}
 else if(d.like){if(!can())return;const p=byId(d.like),h=DB.likes.has(p.id);put('likes',p.id,h?null:{place:slim(p)}).then(ok=>ok&&toast(h?'찜에서 뺐어요.':'찜했어요.'))}
 else if(d.show){$('lst').open&&$('lst').close();st.cur=[d.show];show()}
 else if(d.del){if(!can())return;if(!d.sure){d.sure=1;t.textContent='정말 삭제';return}put('mine',d.del,null)}
 else if(d.fk){st.fk=tog(st.fk,d.fk);fkeys()}});
$('clr').onclick=()=>{Object.assign(st,{sel:[],grp:G0(),sub:[],mine:false,n:1});remember();keys()};
$('skip').onchange=e=>{st.skip=e.target.checked;remember();keys()};
$('find').oninput=find;$('hq').oninput=hfind;$('hx').onclick=()=>{homeSet(null);$('dHome').close();toast('우리 집을 지웠어요.')};hmBtn();

// ---- 추가
// 지도에서 고른 자리를 그대로 들고 추가 창으로
let hereA=null;const addHere=()=>{const c=CELLS[R.m][R.i],v=`${R.m}|${c[1]}|${c[0]}`,a=R.a!=null?rc()[0]:'';go(2);$('add').open=true;$('fr').value=v;hereA=a?{v,a}:null;$('fa').hidden=!a;$('fa').textContent=a?`${a} 구역에 넣어요.`:'';$('fn').focus();$('add').scrollIntoView({block:'start'})};
$('fr').onchange=()=>{hereA=null;$('fa').hidden=true};
const opts=()=>{$('find').placeholder=W()?'예: 파리, 일본, 이스탄불':'예: 경주, 해운대, 궁';$('fn').placeholder=W()?'예: 신혼여행 간 작은 섬':'예: 우리 동네 저수지';$('bulk').placeholder=W()?'다낭 미케 해변, 베트남, 바다 산책\n괌 투몬 해변, 괌, 바다 둘이서':'간현유원지, 원주, 액티비티 산책\n안국역 골목, 종로구, 카페 산책 둘이서';$('bh').textContent=W()?'지역은 나라 이름으로, 일본·미국·중국처럼 나뉜 곳은 간사이·하와이·상하이처럼 써요.':'지역은 시·군이나 구 이름으로, 제주는 애월·성산처럼 써요.';$('fr').innerHTML=W()?REG.wd.map(z=>`<optgroup label="${NAME[z]}">${CELLS.wd.filter(c=>c[1]==z&&c[0]!='대한민국').sort((x,y)=>cname(x)<cname(y)?-1:1).map(c=>`<option value="wd|${z}|${c[0]}">${cname(c)}</option>`).join('')}</optgroup>`).join(''):REG.kr.map(r=>`<optgroup label="${rn(r)}">${CELLS.kr.filter(c=>c[1]==r).sort((x,y)=>cname(x)<cname(y)?-1:1).map(c=>`<option value="kr|${r}|${c[0]}">${cname(c)}</option>`).join('')}</optgroup>`).join('')+`<optgroup label="서울">${CELLS.se.map(c=>`<option value="se|${c[1]}|${c[0]}">${c[0]}</option>`).join('')}</optgroup>`};opts();
const fkeys=()=>$('fk').soft=Object.entries(L).filter(([c])=>!MKS.includes(c)&&!'abc'.includes(c)).map(([c,n])=>`<button type="button" class="chip ${st.fk.includes(c)?'on':''}" data-fk="${c}" aria-pressed="${st.fk.includes(c)}">${n}</button>`).join('');
const where=s=>{if(s.includes('|')){const[m,r,ce]=s.split('|');return{m,r,ce,gu:m=='se'?ce:''}}
 if(W()){const v=s.replace(/\s/g,''),C=CELLS.wd,z=x=>x.replace(/\s/g,''),hit=l=>l.length==1&&{m:'wd',r:l[0][1],ce:l[0][0],gu:''},al={사이판:'사이판',터키:'튀르키예',체코:'체코',미국령괌:'괌',발리:'발리·롬복',상하이:'상하이·화동',베이징:'베이징·화북',시드니:'시드니·뉴사우스웨일스',멜버른:'멜버른·빅토리아'}[v]||v,e=C.filter(c=>z(c[0])==z(al)||z(cname(c))==z(al)||c[0].split('·').includes(al)),n=C.filter(c=>z(c[11])==v);
  const b=BASE.find(p=>p.m=='wd'&&p.n.split('·').some(x=>z(x)==v));return hit(e)||hit(n)||(n.length?{m:'wd',r:n[0][1],ce:n[0][11],gu:''}:b?{m:'wd',r:b.r,ce:C[b.ci][0],gu:''}:hit(C.filter(c=>z(cname(c)).includes(v)))||null)}
 const T=s.trim().split(/\s+/).map(t=>t.replace(/(특별자치시|특별자치도|광역시|특별시)$/,'')),pr=T.map(t=>ALIAS[t]||REG.kr.find(r=>r==t)).find(Boolean),se=T.includes('서울');
 for(const t of [...T].reverse()){if(t=='제주')continue;const g=[t,t+'구'].find(x=>GU[x]);if(g&&(se||T.length==1))return{m:'se',r:GU[g],ce:g,gu:g};const own=pr&&T.length>1?pr:null,ct=T.slice(0,-1).find(x=>CITIES.includes(x)),f=l=>CELLS.kr.filter(c=>l.includes(c[0])&&c[0]!='서울'&&(!own||c[1]==own)&&(!ct||zoneOf(c)==ct));let k=f([t]);if(!k.length&&T.length<2&&(ALIAS[t]||REG.kr.includes(t)))continue;if(!k.length)k=f([t+'구',t+'시',t+'군',t+'읍',t+'면',t+'내',t+'시내']);if(!k.length&&/.[도군]$/.test(t)){const b=t.slice(0,-1);k=f([b+'군',b+'읍',b+'면',b+'시'])}if(k.length==1)return{m:'kr',r:k[0][1],ce:k[0][0],gu:''}}
 return pr?{m:'kr',r:pr,ce:T.length<2&&CITIES.includes(T[0])?T[0]:'',gu:''}:null};
const mk=(n,w,t,d)=>['m'+hash(w.m+n),{n,...w,t,d}],dup=(n,m)=>all().some(p=>p.m==m&&p.n==n);
$('f').onsubmit=async e=>{e.preventDefault();if(!can())return;const n=$('fn').value.trim(),w=where($('fr').value);if(hereA?.v==$('fr').value)w.a=hereA.a;if(!n)return;if(dup(n,w.m))return toast('이미 있는 여행지예요.');if(await put('mine',...mk(n,w,st.fk.join(''),$('fd').value.trim()))){$('fn').value=$('fd').value='';st.fk=[];fkeys();toast(`${n}, 추가했어요.`)}};
$('bgo').onclick=async()=>{if(!can())return;const left=[];let ok=0,same=0;$('bgo').disabled=true;for(const l of $('bulk').value.split('\n')){if(!l.trim())continue;const[n,r,k='',...d]=l.split(',').map(s=>s.trim()),w=r&&where(r);if(!n||!w){left.push(l);continue}if(dup(n,w.m)){same++;continue}const ws=k.split(/\s+/).filter(Boolean),t=Object.keys(L).filter(c=>ws.some(x=>SYN[x]==c||L[c]==x||L[c].split('·').includes(x)||L[c].replace(/ /g,'')==x)).join('');if(await put('mine',...mk(n.slice(0,40),w,t,d.join(', ').slice(0,80))))ok++;else left.push(l)}
 $('bulk').value=left.join('\n');$('bgo').disabled=false;$('bmsg').textContent=`${ok}곳을 추가했어요.${same?` 이미 있던 ${same}곳은 건너뛰었어요.`:''}${left.length?` 지역을 알 수 없는 ${left.length}줄은 위에 남겨 두었어요.`:''}`};


// ---- 글자 크기와 첫 안내
const big=v=>{try{if(v!=null)localStorage.setItem('trip-big',v?1:'');v=localStorage.getItem('trip-big')}catch{}document.documentElement.toggleAttribute('data-big',!!v);$('bigT').checked=!!v};
$('bigT').onchange=e=>{big(e.target.checked);map()};big(null);
try{if(!window.tripGuide&&!localStorage.getItem('trip-hi')){localStorage.setItem('trip-hi',1);setTimeout(()=>$('hlp').showModal(),500)}}catch{}

// ---- 시작
const ids=['fn','fr','fd','bulk','find'];
window.claude?.hot?.snapshot?.(()=>({st,v:ids.map(i=>$(i).value)}));
const start=d=>{if(d?.st)Object.assign(st,{...d.st,cur:[]});tidy();opts();d?.v?.forEach((v,i)=>{if(v)$(ids[i]).value=v});fkeys();draw()};
fkeys();draw();window.claude?.hot?.ready?.(start);
geoGet(geoK()).catch(()=>{});
const ahead=()=>setTimeout(()=>{document.documentElement.classList.add('rdy');const l=W()?['icons_w.webp?v=021ccdbf','wash.webp?v=c77400c0']:['icons.webp?v=727c5700','wash.webp?v=c77400c0'];l.forEach(f=>{const i=new Image;i.fetchPriority='low';i.src=f});if(!navigator.connection?.saveData)geoGet('wd').catch(()=>{})},1200);document.readyState=='complete'?ahead():addEventListener('load',ahead,{once:true});
const ro=new ResizeObserver(()=>map());ro.observe($('svg'));document.fonts?.ready.then(map);
(async()=>{try{
 const use=n=>window.claude?.use?window.claude.use(n):Promise.resolve(null);
 use('assets').then(a=>assets=a).catch(()=>{});db=await use('db');if(!db){failed=true;return}
 use('user').then(async u=>{const id=await u?.id?.();if(!id)return;const d=db.doc('data/users/'+id+'/home'),x=await d.get();if(x.exists){hmD=d;const v=x.data().home;if(v?.n&&JSON.stringify(v)!=JSON.stringify(HM)){HM={n:v.n,y:v.y,x:v.x};try{localStorage.setItem('trip-home',JSON.stringify(HM))}catch{}hmNew()}else if(!v&&HM)d.set({home:HM})}else if(!x.metadata?.fromCache){hmD=d;if(HM)d.set({home:HM})}}).catch(()=>{});
 const got=new Set,cj=o=>o&&typeof o=='object'?Array.isArray(o)?'['+o.map(cj)+']':'{'+Object.keys(o).sort().map(k=>k+':'+cj(o[k]))+'}':JSON.stringify(o)??'',sum=M=>[...M].map(([k,v])=>k+cj(v)).sort().join();let dq=0;
 const redraw=()=>{if(busy||$('dlg').open){dq=setTimeout(redraw,400);return}dq=0;draw()};
 for(const c of Object.keys(DB))db.collection(c).onSnapshot(s=>{const M=new Map(s.docs.map(x=>[x.id,x.data()])),same=sum(M)==sum(DB[c]);DB[c]=M;if(!s.metadata?.fromCache)got.add(c);if(got.size==Object.keys(DB).length)ready=true;if(!same&&!dq)dq=setTimeout(redraw,12)},()=>{failed=true});
}catch{failed=true}})();
}
