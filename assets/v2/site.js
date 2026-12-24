(()=>{'use strict';
const D=document,$=(q,e=D)=>e.querySelector(q),$$=(q,e=D)=>[...e.querySelectorAll(q)];
const A=D.documentElement.dataset.assets,still=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const see=(el,f,o)=>new IntersectionObserver(s=>s.forEach(x=>f(x.isIntersecting)),o||{}).observe(el);
const mix=(a,b,t)=>a+(b-a)*t,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* 顔。数はどれも、描いた立体の線を高さごとに数えた物 */
const hero=$('.hero');
if(hero){
 const pin=$('.pin'),paper=$('.paper'),holo=$('.holo'),cut=$('.cut'),num=$('.cut span'),vid=$('video',holo);
 const say=$('.say',paper).cloneNode(true);$$('[id]',say).forEach(e=>e.removeAttribute('id'));$$('a',say).forEach(a=>a.tabIndex=-1);
 const h=$('h1',say),d=D.createElement('div');d.className='h1';h.replaceWith(Object.assign(D.createElement('h1'),{innerHTML:h.innerHTML}));holo.append(say);
 const L=JSON.parse($('#lines').textContent),T=JSON.parse($('#marks').textContent);
 let W,H,G,map,base,cur,tgt,t0=performance.now(),user=null,run=false;
 const lay=()=>{W=pin.clientWidth;H=pin.clientHeight;const tall=matchMedia('(max-aspect-ratio:4/5)').matches;G=L[tall?'m':'w'];
  const iw=tall?2:16,ih=tall?3:9,ox=tall?.16:.5,s=Math.max(W/iw,H/ih);pin.style.setProperty('--ox',ox*100+'%');
  map=p=>[p[0]*iw*s-(iw*s-W)*ox,p[1]*ih*s-(ih*s-H)*.5];map.inv=y=>(y+(ih*s-H)*.5)/(ih*s);
  base=tall?.735:.60;const M=parseFloat(getComputedStyle($('.say')).paddingLeft),ax=W-M;
  let o='';const P=(d,c,x='')=>o+=`<path class="${c}" d="${d}" ${x}/>`;
  // 奥: 軸の中心線と、高さごとの線の数
  const a=map(G.pts.axis0),b=map(G.pts.axis1),k=(b[1]-a[1])/(b[0]-a[0]),y=x=>a[1]+(x-a[0])*k;P(`M0 ${y(0)}L${W} ${y(W)}`,'far','stroke-dasharray="30 7 3 7"');
  const bw=Math.min(W*.085,150),mx=Math.max(...G.n);let q='';G.n.forEach((v,i)=>{if(v){const yy=map([0,i/100])[1];q+=`M${ax} ${yy}h${-Math.max(1,v/mx*bw)}`}});if(!tall)o+=`<svg class="hist" width="${W}" height="${H}"><path class="far" d="${q}"/></svg>`;
  let t='';for(let i=0;i<=100;i+=2){const yy=map([0,i/100])[1];if(yy>70&&yy<H-6)t+=`M${ax} ${yy}h${i%10?5:12}`}P(t,'mid');
  const mk=n=>{let s=o;for(const m of T){if(tall&&!m.tall)continue;const p=map(G.pts[m.at]||m.at),e=tall?m.tall:m.to,x=e[0]*W,yy=e[1]*H,w=n?m.holo:m.paper,left=m.left&&!tall;
   if(left){s+=`<circle cx="${p[0]}" cy="${p[1]}" r="4"/><path class="mid" d="M${p[0]-4} ${p[1]}L${x+(p[0]-x)*.62} ${yy}H${M}"/><text x="${M}" y="${yy-9}">${w}</text>`}
   else{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="4"/><path class="mid" d="M${p[0]+(x>p[0]?3:-3)} ${p[1]-3}L${x} ${yy}h${tall?0:22}"/><text x="${x+(tall?0:28)}" y="${yy+(tall?-8:5)}" ${tall?'text-anchor="middle"':''}>${w}</text>`}}return s};
  [[paper,0],[holo,1]].forEach(([e,n])=>{const g=$('.draw',e);g.setAttribute('viewBox',`0 0 ${W} ${H}`);g.innerHTML=mk(n)});go()};
 const paint=()=>{const px=cur*H;pin.style.setProperty('--y',cur*100+'%');cut.style.setProperty('--ypx',px+'px');
  const u=map.inv(px)*100,i=Math.floor(u),v=u<0||u>100?0:Math.round(mix(G.n[i]||0,G.n[i+1]||0,u-i));num.textContent=v.toLocaleString('en');cut.style.opacity=cl((px-60)/50)};
 let last=0;const tick=n=>{const dt=Math.min(50,n-last);last=n;const p=cl(-hero.getBoundingClientRect().top/(hero.offsetHeight-H||1));let e=(n-t0)/1000,on=false;
  if(!still&&e<2.6){on=true;tgt=cur=e<1.5?mix(1,.27,eio(cl((e-.15)/1.35))):mix(.27,user??base,eio(cl((e-1.5)/1.1)))}
  else tgt=mix(user??base,0,cl(p*1.25));
  if(!on){const g=1-Math.exp(-dt/85);cur+=(tgt-cur)*g;if(Math.abs(tgt-cur)<.0004)cur=tgt;else on=true}
  paint();if(on)requestAnimationFrame(tick);else run=false};
 const go=()=>{if(!run){run=true;last=performance.now();requestAnimationFrame(tick)}};
 cur=still?.6:1;lay();addEventListener('resize',lay);addEventListener('scroll',go,{passive:true});
 if(fine){pin.addEventListener('pointermove',e=>{user=cl((e.clientY-pin.getBoundingClientRect().top)/H,.13,.985);go()});pin.addEventListener('pointerleave',()=>{user=null;go()})}
 see(hero,v=>{if(!still)v?vid.play().catch(()=>{}):vid.pause()});
}

/* 12 体。外の輪で選び、引いて回す */
const turn=$('.turn');
if(turn){
 const names=JSON.parse($('#names').textContent),box=$('.names',turn),ring=$('.ring',turn),deg=$('.deg',turn);let vs=$$('video',turn),k=5,f=0,hold=null,vis=false;
 let s='<g>';for(let i=0;i<360;i++){const l=i%10?i%5?7:11:17;s+=`<line x1="500" y1="4" x2="500" y2="${4+l}" transform="rotate(${i} 500 500)" stroke-width="${i%10?1:1.6}" opacity="${i%10?.32:.75}"/>`;if(i%10===0)s+=`<text x="500" y="35" transform="rotate(${i} 500 500)">${i}</text>`}ring.innerHTML=s+'</g>';const g=ring.firstChild;
 names.forEach(([id,n],i)=>{const b=D.createElement('button');b.type='button';b.style.setProperty('--i',i);b.innerHTML=`<span>${n}</span>`;b.onclick=()=>pick(i);box.append(b)});const bs=$$('button',box);
 const mark=()=>{bs.forEach((b,i)=>{b.setAttribute('aria-pressed',i===k);b.style.visibility=Math.abs(i-k)>4?'hidden':''});const a=parseFloat(getComputedStyle(box.parentNode).getPropertyValue('--a'));box.style.setProperty('--o',-k*a+'deg')};
 const pick=i=>{if(i===k||i<0||i>=names.length)return;k=i;mark();const o=vs[f],n=vs[f^=1],at=o.currentTime;n.preload='auto';n.src=A+'turn_'+names[i][0]+'.mp4';n.load();n.addEventListener('loadeddata',()=>{if(vs[f]!==n)return;n.currentTime=at;n.classList.add('on');o.classList.remove('on');setTimeout(()=>{if(vs[f]!==o)o.pause()},460);if(vis&&!still&&!hold)n.play().catch(()=>{})},{once:true})};
 mark();addEventListener('resize',mark);
 const show=()=>{const v=vs[f],a=(v.currentTime/(v.duration||4)*360)%360;g.style.transform=`rotate(${-a}deg)`;deg.textContent=Math.round(a)%360+'°'};
 const loop=()=>{if(!vis)return;show();requestAnimationFrame(loop)};
 see(turn,v=>{vis=v;const x=vs[f];if(v){if(!x.src)x.src=A+'turn_'+names[k][0]+'.mp4';if(!still)x.play().catch(()=>{});loop()}else vs.forEach(y=>y.pause())});
 turn.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;const v=vs[f];v.pause();hold={x:e.clientX,t:v.currentTime,d:v.duration||4};turn.classList.add('hold');turn.setPointerCapture(e.pointerId)});
 turn.addEventListener('pointermove',e=>{if(!hold)return;const v=vs[f];if(v.seeking)return;v.currentTime=(((hold.t-(e.clientX-hold.x)/Math.min(900,innerWidth)*hold.d*.75)%hold.d)+hold.d)%hold.d});
 const end=()=>{if(!hold)return;hold=null;turn.classList.remove('hold');if(vis&&!still)vs[f].play().catch(()=>{})};turn.addEventListener('pointerup',end);turn.addEventListener('pointercancel',end);
 turn.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){pick(k+d);bs[k].focus({preventScroll:true});e.preventDefault()}});
}

/* 表が立ち上がる所は、見えた時に頭から */
const cv=$('.csv video');if(cv)see(cv,v=>{if(v){if(!still){cv.currentTime=0;cv.play().catch(()=>{})}}else cv.pause()},{threshold:.35});

/* 品の一覧: 行と絵を一本の線でつなぐ */
const shelf=$('.shelf');
if(shelf){
 const rows=$$('.row',shelf),glass=$('.glass',shelf),wire=$('.wire',shelf),cap=$('.eye p',shelf);let on=-1,lock=false,seen=false;
 const wide=()=>innerWidth>900;const els=[];
 const media=i=>{if(els[i])return els[i];const r=rows[i],im=$('img',r);let e;if(r.dataset.v&&!still){e=D.createElement('video');e.muted=e.loop=e.playsInline=true;e.poster=im.dataset.src||im.src;e.src=A+r.dataset.v}else{e=new Image();e.src=im.src;e.alt=''}glass.append(e);return els[i]=e};
 const line=()=>{if(!wide())return;const b=shelf.getBoundingClientRect(),r=rows[on].getBoundingClientRect(),nm=$('.pr',rows[on]).getBoundingClientRect(),v=glass.getBoundingClientRect(),x0=nm.right-b.left+12,y0=nm.top+nm.height/2-b.top,x1=v.left-b.left,ya=v.top-b.top,yb=v.bottom-b.top,yt=cl(y0,ya+26,yb-26),c=20,xr=v.right-b.left,p=9;
  wire.innerHTML=`<path d="M${x0+5} ${y0}H${x0+(x1-p-x0)*.34}L${x0+(x1-p-x0)*.72} ${yt}H${x1-p}"/><circle cx="${x0}" cy="${y0}" r="4"/><path class="cn" d="M${x1-p} ${ya-p+c}V${ya-p}H${x1-p+c}M${xr+p-c} ${ya-p}H${xr+p}V${ya-p+c}M${xr+p} ${yb+p-c}V${yb+p}H${xr+p-c}M${x1-p+c} ${yb+p}H${x1-p}V${yb+p-c}M${x1-p} ${yt-9}v18"/>`};
 const set=i=>{if(i===on)return;const o=els[on];if(o){o.classList.remove('on');if(o.pause)o.pause()}if(rows[on])rows[on].classList.remove('on');on=i;rows[i].classList.add('on');const e=media(i);requestAnimationFrame(()=>e.classList.add('on'));if(e.play&&seen)e.play().catch(()=>{});cap.innerHTML=`<span>${$('.nm',rows[i]).textContent}</span><span>${rows[i].dataset.at}</span>`;line()};
 const near=()=>{if(!wide()||!seen)return;if(!lock){const c=innerHeight/2;let b=0,m=1e9;rows.forEach((r,i)=>{const q=r.getBoundingClientRect(),d=Math.abs(q.top+q.height/2-c);if(d<m)m=d,b=i});set(b)}line()};
 if(wide()){shelf.classList.add('live');set(0)}
 rows.forEach((r,i)=>{r.addEventListener('pointerenter',()=>{if(fine&&wide()){lock=true;set(i)}});r.addEventListener('focus',()=>{if(wide()){lock=true;set(i)}})});
 addEventListener('scroll',()=>{lock=false;near()},{passive:true});addEventListener('resize',()=>{shelf.classList.toggle('live',wide());if(wide()){if(on<0)set(0);line()}});
 see(shelf,v=>{seen=v;const e=els[on];if(e&&e.play)v?e.play().catch(()=>{}):e.pause();near()});addEventListener('load',line);
}
})();
