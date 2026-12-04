/* BakeFlow Product Design Case Study · interactions and animations (converted from the Claude case study, unchanged) */
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const R=document.documentElement;
if(!reduce&&'IntersectionObserver' in window)R.classList.add('js');else R.classList.add('nojs');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv,#stage,#stagesline').forEach(el=>io.observe(el));
addEventListener('beforeprint',()=>document.querySelectorAll('.rv,#stage,#stagesline').forEach(el=>el.classList.add('in')));
/* count-up */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);if(reduce)return;const el=e.target,to=+el.dataset.count,t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
/* nav */
const links=[...document.querySelectorAll('.nav nav a')];
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));const on=links.find(a=>a.classList.contains('on'));if(on)on.parentElement.scrollTo({left:on.offsetLeft-40,behavior:'smooth'})}}),{rootMargin:'-45% 0px -50% 0px'});
links.forEach(a=>{const s=document.querySelector(a.getAttribute('href'));if(s)nio.observe(s)});
/* journey */
const jsteps=[...document.querySelectorAll('.jstep')],jbar=document.getElementById('jbar');
const jset=i=>{jsteps.forEach((n,k)=>{n.classList.toggle('on',k===i);n.classList.toggle('done',k<i)});if(jbar)jbar.style.width=((i+1)/jsteps.length*100)+'%'};
jsteps.forEach((n,k)=>n.addEventListener('mouseenter',()=>jset(k)));
if(reduce){jset(jsteps.length-1)}else{let started=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;let k=0;jset(0);const t=setInterval(()=>{k++;if(k>=jsteps.length){clearInterval(t);return}jset(k)},900)}},{threshold:.25}).observe(document.getElementById('jgrid'))}
/* swaps */
document.querySelectorAll('[data-swap]').forEach(sw=>{const imgs=[...sw.querySelectorAll('img')];if(imgs.length<2||reduce)return;const lab=sw.dataset.label?document.querySelector('[data-state="'+sw.dataset.label+'"]'):null;let i=0,vis=false;new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.3}).observe(sw);setInterval(()=>{if(!vis)return;imgs[i].classList.remove('on');i=(i+1)%imgs.length;imgs[i].classList.add('on');if(lab)lab.textContent=imgs[i].dataset.s||''},sw.dataset.label?2400:3600)});
/* before/after */
const ba=document.getElementById('ba'),rng=ba.querySelector('input');const setX=v=>ba.style.setProperty('--x',v+'%');
rng.addEventListener('input',()=>setX(rng.value));
if(!reduce){let done=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!done){done=true;const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/2200);const v=50+38*Math.sin(p*Math.PI*2)*(1-p);setX(v);rng.value=v;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}},{threshold:.5}).observe(ba)}

/* v11 motion: staggered groups, photo parallax */
if(!reduce){
const groups='.stats,.brief,.trio,.solrows,.ledger,.qroles,.qthemes,.mplan,.kcards,.opps,.prio,.fcards,.who,.recs,.rules3,.brandsw,.statsw,.typex,.compx,.mcards2,.roles4,.tasks,.crit,.lim,.route,.learn,.verify,.sims,.upi,.cust,.u12,.rolecols,.tri,.jl,.open,.avp,.foundx,.pi-meta,.qual';
document.querySelectorAll(groups).forEach(g=>{g.classList.add('stag');[...g.children].forEach((c,i)=>c.style.setProperty('--i',Math.min(i,8)));io.observe(g)});
document.querySelectorAll('.chead').forEach(el=>io.observe(el));
const px=[...document.querySelectorAll('.trio .slot img,.pic .slot img')];
const vis=new Set();const pio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target)),{rootMargin:'10% 0px'});
px.forEach(i=>pio.observe(i));let tk2=false;
const upd=()=>{vis.forEach(img=>{const r=img.parentElement.getBoundingClientRect();const c=(r.top+r.height/2-innerHeight/2)/innerHeight;img.style.setProperty('--py',(c*-18).toFixed(1)+'px')});tk2=false};
addEventListener('scroll',()=>{if(!tk2){tk2=true;requestAnimationFrame(upd)}},{passive:true});upd();
requestAnimationFrame(()=>R.classList.add('ready'));
}

/* v18 hero intro: start only once the page is loaded, visible and the hero is on screen */
const hero=document.querySelector('.hero');let heroSeen=false,loaded=document.readyState==='complete',went=false;
const go=()=>{if(went||!loaded||!heroSeen||document.visibilityState!=='visible')return;went=true;setTimeout(()=>requestAnimationFrame(()=>R.classList.add('hero-go')),220)};
if(!reduce&&hero){
 new IntersectionObserver(es=>{if(es[0].isIntersecting){heroSeen=true;go()}},{threshold:.2}).observe(hero);
 addEventListener('load',()=>{loaded=true;go()});document.addEventListener('visibilitychange',go);
 setTimeout(()=>{loaded=true;go()},3000);
}else R.classList.add('hero-go');
/* v18 system diagram: highlight the hovered connection */
const eco2=document.querySelector('.eco2');
if(eco2)eco2.querySelectorAll('.xcard').forEach(c=>{c.addEventListener('mouseenter',()=>eco2.dataset.hl=c.dataset.n);c.addEventListener('mouseleave',()=>delete eco2.dataset.hl)});
/* subtle parallax on hero photo */
const hp=document.querySelector('#stage .bg img');
if(!reduce&&hp){let tk=false;addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{const y=Math.min(scrollY,800);hp.style.transform='scale(1.03) translateY('+(y*0.02)+'px)';tk=false})},{passive:true})}
}

/* Standalone fix: if images load while the page smooth-scrolls to a section link,
   the layout above grows and the scroll stops short. Re-align once scrolling settles. */
(function(){
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', function(e){
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    let last = -1, tries = 0;
    const check = function(){
      const y = Math.round(window.scrollY);
      if (y !== last) { last = y; setTimeout(check, 160); return; }
      const want = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top = target.getBoundingClientRect().top;
      if (Math.abs(top - want) > 4 && tries < 3) {
        tries++; last = -1;
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        setTimeout(check, 300);
      }
    };
    setTimeout(check, 350);
  });
})();
