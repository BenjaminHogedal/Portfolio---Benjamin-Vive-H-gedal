{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ro=matchMedia('(prefers-reduced-motion:reduce)').matches;
const klem=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const mobil=()=>innerWidth<=760;

const synlig=s=>{const e=$(s);return !!e&&!e.hidden};
const saet=(s,h)=>{const e=$(s);if(e)e.innerHTML=h};
const P=PROJEKTER,link=p=>`href="${p.u}"`;

saet('.stak',P.slice(0,4).map(p=>`<article class="panel" data-nav="${/^#[ed]|f/.test(p.p.slice(0,2))?'lys':'moerk'}" style="--p:${p.p};--i:${p.i}"><a ${link(p)}>${p.lag.map(l=>`<img class="lag ${l[6]}" data-l='${JSON.stringify(l)}' src="Images/ny/${l[0]}.webp" alt="">`).join('')}<div class="panel-t"><h3>${p.n}</h3><small>${p.m}</small><p>${p.t}</p><span class="se">Se projekt</span></div></a></article>`).join(''));
// boblerne rundt om "Alle projekter": [venstre %, top %, bredde, dybde] og [venstre, top, bredde] på telefon
const BOBLER=[[5,14,16,.9,4,12,29],[28,11,12,.4,37,9,27],[55,10,12.5,.6,69,13,28],[78,15,16.5,1,17,24.5,25],[82,56,13,.5,59,25.5,24],[62,73,14.5,.9,4,70,29],[25,74,13,.6,38,74,26],[4,57,15,.8,69,69,28]];
const alt=$('.alt');if(alt)alt.insertAdjacentHTML('beforeend',P.map((p,i)=>{const o=BOBLER[i];return `<a class="boble" data-p="${i}" data-d="${o[3]}" aria-label="${p.n}" ${link(p)} style="--l:${o[0]}%;--t:${o[1]}%;--w:${o[2]};--ml:${o[4]}%;--mt:${o[5]}%;--mw:${o[6]};--n:${i};--pos:${p.pos||50}%"><span><i data-blob><img src="Images/ny/${p.b}.webp" alt=""></i><b>${p.n}</b></span></a>`}).join(''));
saet('.vaeg',P.map((p,i)=>`<a data-p="${i}" ${link(p)}><span class="stoed" data-blob aria-hidden="true"></span><div class="form" data-blob><img data-par style="--pos:${p.pos||50}%" src="Images/ny/${p.b}.webp" alt="" loading="lazy"></div><h2>${p.n}</h2><small>${p.m}</small><p>${p.t}</p></a>`).join(''));
const ROLLER=[['2018-2019','Legohousemedarbejder','I Billund. Formidling, kreativitet og brugeroplevelse.'],['2022-2025','Lærervikar','Hos Firkløverskolen Give. Kommunikation, struktur og tilpasningsevne.'],['2026','Assistenttræner','Ved VSK U-17. Samarbejde, lederskab og planlægning.']];
const tsvg=(q,k,x='')=>`<svg class="${k}" ${x} viewBox="${q.box.join(' ')}" aria-hidden="true"><path d="${q.d}"/></svg>`;
saet('.tid ol',ROLLER.map((r,i)=>`<li><div class="tegn">${tsvg(TID[i*2],'ring')}${tsvg(TID[i<2?i*2+1:1],i<2?'streg':'streg kun-mobil','preserveAspectRatio="none"')}</div><time>${r[0]}</time><h3>${r[1]}</h3><p>${r[2]}</p></li>`).join(''));
$('.logo').innerHTML=`<svg viewBox="50 60 520 440" aria-hidden="true">${BVH.map(l=>`<path fill-rule="evenodd" d="${l.d}"/>`).join('')}</svg>`;

/* ---------- klippede former: polygoner med samme antal punkter kan glide over i hinanden ---------- */
const N=64;
const blob=(fro,amp,n)=>{let s='polygon(';for(let i=0;i<N;i++){const a=i/N*Math.PI*2,c=Math.cos(a),d=Math.sin(a);
 const r=1/((Math.abs(c)**n+Math.abs(d)**n)**(1/n));
 const k=1-amp*(.5+.25*Math.sin(2*a+fro)+.17*Math.sin(3*a+fro*2.3)+.08*Math.sin(5*a+fro*4.1));
 s+=`${(50+50*c*r*k).toFixed(2)}% ${(50+50*d*r*k).toFixed(2)}%${i<N-1?',':')'}`}return s};
$$('[data-blob]').forEach((e,i)=>{e.style.setProperty('--b1',blob(i*1.7+.4,.17,3.2));e.style.setProperty('--b2',blob(i*1.7+1.7,.17,2.9));e.style.setProperty('--b3',blob(0,0,40))});
const kant=f=>{let s='polygon(';for(let i=0;i<=40;i++)s+=`${i*2.5}% ${(13+7*Math.sin(i*.42+f)+5*Math.sin(i*.9+f*2)).toFixed(1)}px,`;return s+'100% 100%,0 100%)'};
$$('.panel').forEach((e,i)=>e.style.setProperty('--kant',kant(i*2+1)));$$('[data-kant]').forEach(e=>e.style.clipPath=kant(4));

/* ---------- ord der tænder ---------- */
const ud=$('#udsagn');if(ud)ud.innerHTML=ud.textContent.split(' ').map(o=>`<span class="ord">${o}</span>`).join(' ');const ord=$$('.ord');
const al=$('.alle a');if(al)al.innerHTML=al.textContent.split(' ').map((o,j,a)=>{const f=a.slice(0,j).join('').length;return `<b style="display:inline-block;white-space:nowrap;font-weight:inherit">${[...o].map((c,i)=>`<span style="--n:${f+i}">${c}</span>`).join('')}</b>`}).join(' ');

/* ---------- alt der følger scroll ---------- */
const hero=$('.hero'),hi=$('.hero img'),paneler=$$('.panel'),stak=$('.stak'),top_=$('.top'),nav=$$('[data-nav]'),par=$$('[data-par]'),elev=$('.elevator'),da=$('.doer.a'),db=$('.doer.b'),sider=$$('.side'),tid=$('.tid');
// iPhone: Safaris adresselinje ændrer højden under scroll, så højden låses til bredden skifter
let VH=innerHeight,VW=innerWidth;const tryk=matchMedia('(hover:none)').matches;
let forskyd=0; // i åbningen skubbes billedet, så ansigtet står bag bogstaverne
let mx=0,my=0,sx=0,sy=0;
// på telefon skrumper billederne, når skærmen er lav, så teksten altid har plads
const laeg=()=>{if(!paneler.length)return;const m=mobil(),h=paneler[0].offsetHeight,f=m?klem(h/innerWidth/1.8,.45,1):1;
 $$('.lag').forEach(e=>{const l=JSON.parse(e.dataset.l),k=m?7:1,g=l[0]==='r-bus'?1:f;e.style.left=l[k]*g+50*(1-g)+'%';e.style.top=l[k+1]+'%';e.style.width=l[k+2]*g+'vw';e.style.maxWidth='none'})};
function scroll(){
 const H=VH;
 if(synlig('#v-forside')){
  const p=klem(scrollY/H,0,1);
  if(p<1)hi.style.transform=ro?'':`translate3d(${sx*-14-forskyd*(innerWidth>innerHeight?innerWidth*.24:0)}px,${sy*-10}px,0) scale(${1.025+p*.16})`;
  const r=ud.getBoundingClientRect(),q=ro?1:klem((H*.86-r.top)/(r.height+H*.3));ord.forEach((o,i)=>o.classList.toggle('t',i<q*ord.length));
  if(!ro){const t0=stak.getBoundingClientRect().top;let y=0;
   paneler.forEach((e,i)=>{const h=e.offsetHeight,p=(t0+y)/h;y+=h;const naeste=i<3?klem(1-(t0+y)/h):0;
    if(p>1.1||naeste>=1)return;
    e.firstChild.style.transform=naeste?`scale(${1-naeste*.09}) rotate(${naeste*(i%2?1.6:-1.6)}deg)`:'';
    const ind=klem(p,-.4,1);
    $$('.lag',e).forEach(b=>{const l=JSON.parse(b.dataset.l);b.style.transform=`translate3d(${sx*l[4]*-26}px,${ind*l[4]*H*.75+sy*l[4]*-18}px,0) rotate(${l[5]*(1+ind*2.2)}deg)`})})}
 }
 if(synlig('#v-om')){
  const p=doer,e=p*p*(3-2*p),g=mobil()?5:4;
  da.style.transform=`translate3d(${-g-e*(101-g)}%,0,0)`;db.style.transform=`translate3d(${g+e*(101-g)}%,0,0)`;
  sider.forEach((s,i)=>{const a=klem((p-.55-i*.12)/.3);s.style.opacity=a;s.style.transform=`translateY(${(1-a)*40}px)`});
  elev.dataset.nav=p>.6&&!mobil()?'lys':'moerk';
  if(tid.getBoundingClientRect().top<H*.7)tid.classList.add('set');
 }
 if(!ro)par.forEach(e=>{const r=e.parentNode.getBoundingClientRect();if(r.bottom>0&&r.top<H)e.style.transform=`translate3d(0,${-klem((H-r.top)/(H+r.height))*(e.closest('.form')?7:15)}%,0)`});
 if(synlig('#v-projekter')&&vp.offsetHeight){tegnSnor();
  if(!ro&&scrollY<H)$$('.boble').forEach(e=>{const d=+e.dataset.d;e.style.transform=`translate3d(${sx*d*-20}px,${sy*d*-14-scrollY*d*.32}px,0)`})}
 let l='moerk';nav.forEach(e=>{if(!e.offsetParent&&e.offsetHeight===0)return;const r=e.getBoundingClientRect();if(r.top<=44&&r.bottom>44)l=e.dataset.nav});
 if(synlig('#v-projekter')&&aktiv>=0&&l==='lys')l=moerkP(P[aktiv].p)?'moerk':'lys';
 top_.classList.toggle('paa-moerk',l==='moerk');top_.classList.toggle('bund',scrollY>innerHeight*.12);
}
/* elevatordørene åbner af sig selv, så ingen skal gætte, at man skal scrolle */
let doer=0,doerNr=0;async function aabn(ms){const nr=++doerNr;doer=ro?1:0;scroll();if(ro)return;await new Promise(r=>setTimeout(r,ms));if(nr===doerNr)await koer(2300,t=>{if(nr===doerNr){doer=t;scroll()}})}
const spar=$('.spar');if(spar&&!ro){spar.classList.add('vent');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){spar.classList.remove('vent');o.disconnect()}},{threshold:.45}).observe(spar)}
let aktiv=-1;const moerkP=h=>{const v=parseInt(h.slice(1),16);return (v>>16)*.3+(v>>8&255)*.59+(v&255)*.11<120};
let venter=0;const bed=()=>{if(!venter){venter=1;requestAnimationFrame(()=>{venter=0;const a=mx-sx,b=my-sy;sx+=a*.08;sy+=b*.08;scroll();if(Math.abs(a)+Math.abs(b)>.004)bed()})}};
addEventListener('scroll',bed,{passive:true});addEventListener('resize',()=>{if(!tryk||innerWidth!==VW){VH=innerHeight;VW=innerWidth;laeg()}bed()});
if(!ro&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;bed()});
laeg();

/* ---------- alle projekter: siden skifter farve ved hover ---------- */
const vp=$('#v-projekter');
let ramt=-1,over=-1; // ramt = projektet stregen er ved, over = projektet musen er på
const farve=i=>{aktiv=i;for(const [k,v] of [['--bg','p'],['--ink','i'],['--snor','i']])i<0?vp.style.removeProperty(k):vp.style.setProperty(k,P[i][v]);bed()};
if(matchMedia('(hover:hover)').matches)$$('[data-p]').forEach(a=>{a.addEventListener('pointerenter',()=>{over=+a.dataset.p;farve(over)});a.addEventListener('pointerleave',()=>{over=-1;farve(ramt)})});
// stregen rammer et kort: siden skifter farve, kortet hopper og retter sig ud, og der går en bølge ud fra det
const kort=$$('.vaeg a');
function ram(i,stille){if(i===ramt)return;ramt=i;kort.forEach((k,j)=>k.classList.toggle('ramt',j===i));
 if(over<0)farve(i);if(i<0||stille||ro)return;
 const k=kort[i];k.classList.add('her');
 $('.stoed',k).animate([{transform:'scale(.96)',opacity:.55},{transform:'scale(1.2)',opacity:0}],{duration:1100,easing:'cubic-bezier(.15,.7,.3,1)'});
 $('.form',k).animate([{transform:'scale(1)'},{transform:'scale(.95) rotate(-1deg)',offset:.18},{transform:'scale(1.045) rotate(.6deg)',offset:.5},{transform:'scale(1)'}],{duration:900,easing:'ease-out'});
 const sp=$('.spids svg',snor);if(sp)sp.animate([{transform:'scale(1)'},{transform:'scale(1.7)',offset:.3},{transform:'scale(1)'}],{duration:700,easing:'ease-out'})}

/* ---------- stregen: snor sig ned bag projekterne med ringen fra tidslinjen i spidsen ---------- */
const snor=$('.snor');let traef=[],sti=null,stykker=[],vaad=0,sidst=0,laengder=[],snorH=0;
function lavSnor(){if(!snor||!vp.offsetHeight)return;
 const R=vp.getBoundingClientRect(),W=vp.offsetWidth,H=vp.offsetHeight,m=mobil(),pos=e=>{let x=0,y=0;for(;e&&e!==vp;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return[x,y]};
 const t=$('.alt-t'),[,ty]=pos(t),pk=[[W/2,ty+t.offsetHeight+(m?26:46)]];
 $$('.vaeg a').forEach((a,i)=>{const f=$('.form',a),[x,y]=pos(f),w=f.offsetWidth,h=f.offsetHeight;
  if(m){pk.push([x+w*(i%2?.8:.2),y+h*.5]);pk.push([x+w*.98,y+h+a.offsetHeight*.17])}
  else{pk.push([x+w*.5,y+h*(i%2?.62:.4)]);if(i%2)pk.push([x+w*1.02,y+h+110])}});
 pk.push([W/2,H-40]);for(let i=1;i<pk.length;i++)pk[i][1]=Math.max(pk[i][1],pk[i-1][1]+30);
 let d=`M${pk[0]}`;for(let i=1;i<pk.length;i++){const[a,b]=pk[i-1],[c,e]=pk[i],k=(e-b)*.5;d+=`C${a} ${b+k} ${c} ${e-k} ${c} ${e}`}
 snor.innerHTML=`<svg class="linje-svg" width="${W}" height="${H}"><path d="${d}" fill="none"/><g></g></svg><div class="spids">${tsvg(TID[0],'')}</div>`;
 sti=$('path',snor);const L=sti.getTotalLength(),n=Math.ceil(L/22),b=m?9:clampB(W);laengder=[];let ud='',q=sti.getPointAtLength(0);laengder.push([q.y,q.x]);
 for(let i=1;i<=n;i++){const p=sti.getPointAtLength(L*i/n);laengder.push([p.y,p.x]);
  ud+=`<line x1="${q.x.toFixed(1)}" y1="${q.y.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" stroke-width="${(b*(1+.16*Math.sin(i*.21)+.1*Math.sin(i*.53))).toFixed(1)}"/>`;q=p}
 $('g',snor).innerHTML=ud;stykker=$$('line',snor);sidst=0;snorH=H;
 // hvor på stregen hvert kort bliver ramt: første punkt inde på billedet
 traef=$$('.vaeg .form').map(f=>{const[x,y]=pos(f),w=f.offsetWidth,h=f.offsetHeight,k=laengder.findIndex(p=>p[1]>x+w*.06&&p[1]<x+w*.94&&p[0]>y+h*.05&&p[0]<y+h);return k<0?1e9:k});
 tegnSnor(true)}
const clampB=W=>klem(W*.011,10,26);
function tegnSnor(straks){if(!stykker.length)return;
 const top=-vp.getBoundingClientRect().top,maal=Math.max(laengder[0][0]+VH*.05,top+VH*.62)+(top+VH>=snorH?VH*.38:0);
 let a=0,b=laengder.length-1;while(a<b){const k=a+b+1>>1;laengder[k][0]<=maal?a=k:b=k-1}
 if(ro)a=stykker.length;vaad=straks||ro?a:vaad+(a-vaad)*.13;
 const nu=Math.round(vaad);if(nu>sidst)for(let i=sidst;i<nu;i++)stykker[i].style.visibility='visible';else for(let i=nu;i<sidst;i++)stykker[i].style.visibility='hidden';sidst=nu;
 let hit=-1;traef.forEach((t,k)=>{if(vaad>=t)hit=k});ram(hit,straks);
 const i=Math.min(Math.floor(vaad),laengder.length-1),f=vaad-i,p=laengder[i],q=laengder[Math.min(i+1,laengder.length-1)],s=$('.spids',snor),w=s.offsetWidth/2;
 s.style.transform=`translate3d(${p[1]+(q[1]-p[1])*f-w}px,${p[0]+(q[0]-p[0])*f-w*.83}px,0) rotate(${vaad*5}deg)`;
 if(!straks&&Math.abs(a-vaad)>.3)bed()}
if(snor)new ResizeObserver(()=>{if(vp.offsetHeight&&(vp.offsetHeight!==snorH||snorB!==vp.offsetWidth)){snorB=vp.offsetWidth;lavSnor()}}).observe(vp);let snorB=0;

/* ---------- ting kommer stille og roligt ind ---------- */
if(!ro){const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('her');io2.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px',threshold:.05});
 const ind=(sel,trin=0)=>$$(sel).forEach((e,i)=>{e.classList.add('ind');if(trin)e.style.setProperty('--vent',(i%2)*trin+'s');io2.observe(e)});
 ind('.vaeg a',.12);ind('.teaser>*',.15);ind('.afsnit>*',.15);ind('.tid h3,.tid time,.tid p')}

/* ---------- de fire former på forsiden: tryk åbner dem på telefon ---------- */
if(tryk)$$('.fakta li').forEach(li=>li.addEventListener('click',()=>{const a=!li.classList.contains('aaben');$$('.fakta .aaben').forEach(x=>x.classList.remove('aaben'));li.classList.toggle('aaben',a)}));

/* ---------- fotobunken ---------- */
{let z=5;$$('.bunke img').forEach(im=>{let s=null,X=0,Y=0,sx0=0,sy0=0;
 im.addEventListener('pointerdown',e=>{s=[e.clientX-X,e.clientY-Y];sx0=e.clientX;sy0=e.clientY;im.style.zIndex=++z;im.setPointerCapture(e.pointerId);im.classList.add('tag')});
 im.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')im.classList.add('frem')});im.addEventListener('pointerleave',()=>im.classList.remove('frem'));
 im.addEventListener('click',e=>{if(!tryk||Math.hypot(e.clientX-sx0,e.clientY-sy0)>8)return;const f=!im.classList.contains('frem');$$('.bunke .frem').forEach(x=>x.classList.remove('frem'));if(f)setTimeout(()=>im.classList.add('frem'))});
 im.addEventListener('pointermove',e=>{if(!s)return;X=e.clientX-s[0];Y=e.clientY-s[1];im.style.setProperty('--x',X+'px');im.style.setProperty('--y',Y+'px')});
 for(const n of['pointerup','pointercancel'])im.addEventListener(n,()=>{s=null;im.classList.remove('tag')})})}

/* ---------- BVH-tæppet: bogstaverne er huller, man zoomer igennem ---------- */
const tc=$('#taeppe'),tx=tc.getContext('2d'),former=BVH.map(l=>new Path2D(l.d)),F=BVH.reduce((a,b)=>b.f[2]>a.f[2]?b:a).f;
function tegn(e,pop){
 const d=Math.min(devicePixelRatio||1,1.5),W=tc.clientWidth,H=tc.clientHeight;
 if(tc.width!==Math.round(W*d)){tc.width=Math.round(W*d)}if(tc.height!==Math.round(H*d))tc.height=Math.round(H*d);
 const s0=Math.min(W*.72/520,H*.58/440),s1=Math.hypot(W,H)/2/(F[2]*.85),s=s0*(s1/s0)**e,k=klem(e*2.2),cx=310+(F[0]-310)*k,cy=282+(F[1]-282)*k;
 tx.setTransform(d,0,0,d,0,0);tx.globalCompositeOperation='source-over';tx.fillStyle='#53463b';tx.fillRect(0,0,W,H);tx.globalCompositeOperation='destination-out';
 former.forEach((f,i)=>{const b=BVH[i].box,bx=b[0]+b[2]/2,by=b[1]+b[3]/2,q=pop?pop(i):1;if(q<=0)return;
  tx.setTransform(d*s,0,0,d*s,d*(W/2-cx*s),d*(H/2-cy*s));tx.translate(bx,by);tx.rotate((1-q)*(i%2?.7:-.7));tx.scale(q,q);tx.translate(-bx,-by);tx.fill(f,'evenodd')})}
const koer=(ms,f)=>new Promise(ok=>{const t0=performance.now();let faerdig=0;const slut=()=>{if(!faerdig){faerdig=1;f(1);ok()}};setTimeout(slut,ms+400);const t=n=>{if(faerdig)return;const p=(n-t0)/ms;if(p>=1)return slut();f(klem(p));requestAnimationFrame(t)};requestAnimationFrame(t)});
const bag=t=>1+2.4*(t-1)**3+1.4*(t-1)**2,io=t=>t<.5?4*t**3:1-(-2*t+2)**3/2;
async function intro(){if(ro){tc.hidden=true;return}
 const pop=t=>i=>{const p=klem((t*1.5-i*.22)/.9);return p?bag(p):0};
 forskyd=1;scroll();tegn(0,()=>0);await koer(1000,t=>tegn(0,pop(t)));await koer(220,()=>{});
 setTimeout(()=>hero.classList.remove('vent'),520);
 await koer(1000,t=>{forskyd=1-io(klem(t*1.6));scroll();tegn(io(t))});tc.hidden=true}

/* ---------- skift mellem sider: tæppet lukker, næste side åbner det igen ---------- */
const husk=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch{}};
let travlt=0;
document.addEventListener('click',async e=>{
 const a=e.target.closest('a[href]');if(!a||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const h=a.getAttribute('href');
 if(h==='#contact'){e.preventDefault();$('#contact').scrollIntoView({behavior:ro?'auto':'smooth'});return}
 if(!/^(index|projects|about)\.html$/.test(h))return;
 if(a.getAttribute('aria-current')||h==='index.html'&&hero){e.preventDefault();scrollTo({top:0,behavior:ro?'auto':'smooth'});return}
 if(ro)return;e.preventDefault();if(travlt)return;travlt=1;tc.hidden=false;
 await koer(620,t=>tegn(1-io(t)));husk('bvh-skift','1');location.href=h});
// tilbage-knappen: siden kan komme frem fra hukommelsen med tæppet lukket
addEventListener('pageshow',e=>{if(e.persisted){tc.hidden=true;travlt=0;husk('bvh-skift',null)}});

const rod=document.documentElement,skift=husk('bvh-skift');husk('bvh-skift',null);
if(!rod.classList.contains('lukket')||ro){tc.hidden=true;if(hero)hero.classList.remove('vent')}
else if(skift){tegn(0);rod.classList.remove('lukket');if(hero)setTimeout(()=>hero.classList.remove('vent'),450);koer(120,()=>{}).then(()=>koer(760,t=>tegn(io(t)))).then(()=>{tc.hidden=true})}
else{husk('bvh-intro','1');tegn(0,()=>0);rod.classList.remove('lukket');intro()}
if(alt){lavSnor();setTimeout(()=>alt.classList.remove('vent'),skift?450:60)}
if(da)aabn(skift?1700:900);
if(location.hash==='#contact'){const ned=()=>$('#contact').scrollIntoView();ned();addEventListener('load',ned)}
scroll();

/* ---------- bogstaver med tyngdekraft i kontakt ---------- */
{const kc=$('.kontakt canvas'),k=kc.getContext('2d'),boks=$('.kontakt'),M=window.Matter;let W=0,H=0,mot=null,krop=[],vaegge=[],igang=0,farver=['#faf7f6','#a88673','#2e2620'];
if(M){
 const byg=()=>{W=boks.clientWidth;H=boks.clientHeight;const d=Math.min(devicePixelRatio||1,2);kc.width=W*d;kc.height=H*d;k.setTransform(d,0,0,d,0,0);
  mot=M.Engine.create();mot.gravity.y=1.1;const s=klem(W/2600,.24,.95),antal=9;
  const v=(x,y,w,h)=>M.Bodies.rectangle(x,y,w,h,{isStatic:true});vaegge=[v(W/2,H+100,W*3,200),v(-100,0,200,H*6),v(W+100,0,200,H*6)];
  krop=[...Array(antal)].map((_,i)=>{const l=BVH[i%3],z=s*(i<3?1.35:.85),b=M.Body.create({parts:l.c.map(c=>M.Bodies.circle(c[0]*z,c[1]*z,c[2]*z,{},10)),restitution:.25,friction:.4,frictionAir:.012});
   const o={b,l:former[i%3],z,cx:b.position.x/z,cy:b.position.y/z,f:farver[(i/3|0)%3]};
   M.Body.setPosition(b,{x:W*(.12+.76*((i*.37)%1)),y:-120-i*H*.2});M.Body.setAngle(b,(i*1.3)%2-1);return o});
  M.Composite.add(mot.world,[...vaegge,...krop.map(o=>o.b)])};
 const tegnK=()=>{k.clearRect(0,0,W,H);for(const o of krop){k.save();k.translate(o.b.position.x,o.b.position.y);k.rotate(o.b.angle);k.scale(o.z,o.z);k.translate(-o.cx,-o.cy);k.fillStyle=o.f;k.fill(o.l,'evenodd');k.restore()}};
 const loekke=()=>{if(!igang)return;M.Engine.update(mot,1000/60);tegnK();requestAnimationFrame(loekke)};
 new IntersectionObserver(es=>{const s=es[0].isIntersecting;if(s&&!mot){byg();if(ro){for(let i=0;i<500;i++)M.Engine.update(mot,1000/60);tegnK();return}}if(ro)return;if(s&&!igang){igang=1;loekke()}else if(!s)igang=0},{threshold:.15}).observe(boks);
 let gw=innerWidth;addEventListener('resize',()=>{if(mot&&innerWidth!==gw){gw=innerWidth;byg();if(ro){for(let i=0;i<500;i++)M.Engine.update(mot,1000/60);tegnK()}}});
}}
}
