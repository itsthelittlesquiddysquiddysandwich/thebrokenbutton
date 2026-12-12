(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=TBBQ;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const toast=m=>{const t=$('#toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',3500)};
const dnf=(t='DATA NOT FOUND',c='')=>`<span class="dnf ${c}" data-t="${t}">${t}</span>`;
const SL={released:['Released',''],progress:['In progress','wip']};
// nav toggle
const mb=$('#menu'),nv=$('#nav');
mb.onclick=()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
// ticker + fake network status
const n=[...D.notices].sort(()=>Math.random()-.5).map(x=>`<span>${x}</span>`).join('');
$('.ticker div').innerHTML=n+n;
const st=$('.status');let i=0;
setInterval(()=>{i=(i+1)%D.statuses.length;st.textContent=D.statuses[i]},6000);
// easter egg: tap the sun 5 times
const sun=$('.sun');if(sun){let c=0;sun.onclick=()=>{if(++c>=5){c=0;document.body.classList.toggle('glitch');toast('> HIDDEN PROCESS FOUND. HAVE A NICE DAY!')}}}
// render helpers
const art=(src,alt,cls)=>src?`<img class="ph ${cls}" src="${src}" alt="${alt}">`:`<div class="ph ${cls}" role="img" aria-label="Artwork placeholder: data not found">${dnf()}</div>`;
const epCard=e=>{const [l,c]=SL[e.status]||['Unknown','unk'];
 const btn=e.url?`<a class="btn" href="${e.url}" target="_blank" rel="noopener">Watch</a>`:`<span class="btn" aria-disabled="true">Link coming soon</span>`;
 return `<article class="card ep"><div>${art(e.thumb,'Episode '+e.n+' thumbnail','')}</div><div class="pad"><span class="tag ${c}">${l}</span>${e.date?` <small>${e.date}</small>`:''}<h3>Ep ${e.n}: ${e.title}</h3><p>${e.desc||dnf('[DATA NOT FOUND]')}</p>${btn}</div></article>`};
const ea=$('#episodes');
if(ea){const draw=f=>{ea.innerHTML=D.episodes.filter(e=>f==='all'||e.status===f).map(epCard).join('');reveal()};draw('all');
 $$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.f)})}
const le=$('#latest');
if(le){const r=D.episodes.filter(e=>e.status==='released').pop();if(r)le.innerHTML=epCard(r)}
const ch=$('#chars');
if(ch)ch.innerHTML=D.characters.map(c=>`<article class="card" style="${c.accent?`box-shadow:6px 6px 0 ${c.accent}`:''}">${art(c.art,c.name,'tall')}<div class="pad"><h3>${c.name}</h3><details><summary>Profile</summary><dl><dt>Nationality:</dt><dd>${c.nation||dnf()}</dd><dt>Role:</dt><dd>${c.role||dnf()}</dd><dt>Personality:</dt><dd>${dnf()}</dd><dt>Sync:</dt><dd class="bad-txt">CLASSIFIED</dd></dl></details></div></article>`).join('');
const nb=$('#newsboard');
if(nb)nb.innerHTML=D.news.map(x=>{const u=D.links[x.url]||x.url;return `<div class="note"><small>${x.date}</small><h3>${x.t}</h3><p>${x.x}</p>${u?`<a href="${u}" target="_blank" rel="noopener">Open link</a>`:''}</div>`}).join('');
const ar=$('#archives');
if(ar)ar.innerHTML=D.archives.map(g=>`<section><h2>${g.cat}</h2>${g.items.map(i=>`<details><summary>${i.t} <span class="tag ${{classified:'cls',unknown:'unk',corrupted:'bad'}[i.s]||''}">${i.s.toUpperCase()}</span></summary><p class="${i.s==='corrupted'?'bad-txt':''}">${i.x}</p></details>`).join('')}</section>`).join('');
$$('[data-link]').forEach(a=>a.href=D.links[a.dataset.link]);
// scroll reveal
let io;
function reveal(){
 const els=$$('main .card,main .note,main h1,main h2,main details,main .term,main .filters,main .links li').filter(e=>!e.classList.contains('rv'));
 if(RM||!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('rv','in'));return}
 io=io||new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
 els.forEach(e=>{e.classList.add('rv');e.style.setProperty('--i',Math.min([...e.parentNode.children].indexOf(e),6));io.observe(e)})}
reveal();
// parallax: scroll + gentle mouse drift, eased
const L=$$('[data-p]');
if(L.length&&!RM){let tx=0,ty=0,mx=0,my=0,sy=scrollY,ts=scrollY,run=0;
 const tick=()=>{mx+=(tx-mx)*.08;my+=(ty-my)*.08;sy+=(ts-sy)*.12;
  L.forEach(e=>{const p=+e.dataset.p,m=+(e.dataset.m||0);e.style.transform=`translate3d(${(mx*m).toFixed(2)}px,${(sy*p+my*m).toFixed(2)}px,0)`});
  if(Math.abs(tx-mx)+Math.abs(ty-my)+Math.abs(ts-sy)>.01)requestAnimationFrame(tick);else run=0};
 const go=()=>{if(!run){run=1;requestAnimationFrame(tick)}};
 addEventListener('scroll',()=>{ts=scrollY;go()},{passive:true});
 document.addEventListener('mousemove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;go()});go()}
})();
