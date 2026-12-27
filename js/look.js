// Day or night, from the viewer's own clock: day from 7 AM to 7 PM. The round button switches it. The choice stays until the next change of day.
{const R=document.documentElement;R.classList.add('js');
const auto=()=>{const h=new Date().getHours();return h>=7&&h<19?'day':'night'};
const next=()=>{const d=new Date(),h=d.getHours();d.setHours(h<7?7:h<19?19:31,0,0,0);return +d};            // the next 7 o'clock
const read=()=>{try{const [l,t]=(localStorage.getItem('look')||'').split('|');if(l&&Date.now()<+t)return l;localStorage.removeItem('look')}catch(e){}return auto()};
const paint=()=>{const l=read();if(R.dataset.look!==l)R.dataset.look=l;const b=document.querySelector('.look');if(b)b.setAttribute('aria-label',l==='night'?'Switch to the day look':'Switch to the night look'),b.title=b.getAttribute('aria-label')};
paint();setInterval(paint,60000);document.addEventListener('visibilitychange',paint);
document.addEventListener('DOMContentLoaded',()=>{paint();
const b=document.querySelector('.look');if(b)b.onclick=()=>{const l=R.dataset.look==='night'?'day':'night';R.classList.add('swap');try{l===auto()?localStorage.removeItem('look'):localStorage.setItem('look',l+'|'+next())}catch(e){}R.dataset.look=l;b.setAttribute('aria-label',l==='night'?'Switch to the day look':'Switch to the night look');b.title=b.getAttribute('aria-label');setTimeout(()=>R.classList.remove('swap'),800)};
document.addEventListener('click',e=>{const m=document.querySelector('.menu[open]');if(m&&(!m.contains(e.target)||e.target.closest('.menu a')))m.open=false});
for(const h of document.querySelectorAll('.wrap h2,.how h2,.night h2,.band h2'))h.insertAdjacentHTML('beforeend','<svg class="mark" viewBox="0 0 210 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 9C48 3 96 12 206 5"/></svg>');
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches){for(const h of document.querySelectorAll('h2'))h.classList.add('seen');return}
let wait=[...document.querySelectorAll('h2')],busy=0;                                     // everything at or above the bottom of the screen shows, so a fast jump never leaves a gap
const see=()=>{busy=0;wait=wait.filter(e=>{if(e.getBoundingClientRect().top>innerHeight*.95)return 1;e.classList.add('seen');if(e.classList.contains('show'))setTimeout(()=>e.classList.remove('show','seen'),1300)})};
for(const g of document.querySelectorAll('.tiles,.grid,.how ol,.items,.sheetlist,.two-up'))[...g.children].forEach((e,i)=>{if(e.getBoundingClientRect().top<innerHeight)return;e.style.setProperty('--i',i%4);e.classList.add('show');wait.push(e)});
const go=()=>{if(!busy){busy=1;requestAnimationFrame(see)}};for(const n of ['scroll','resize','load','hashchange'])addEventListener(n,go,{passive:true});go();
if(document.getElementById('q'))document.getElementById('q').addEventListener('input',()=>setTimeout(go));
addEventListener('beforeprint',()=>{for(const e of wait)e.classList.remove('show')});
const s=document.querySelector('.sky');if(s){const m=new Date().getMonth(),n=m<3||m>9?(innerWidth<700?18:44):0,H=s.offsetHeight;for(let i=0;i<n;i++){const f=document.createElement('i');f.className='flake';const z=3+Math.random()*6,t=9+Math.random()*10,x=Math.random()*104-2;f.style.cssText=`left:${x}%;--o:${innerWidth<900?.28:x<54?.35:.95};width:${z}px;height:${z}px;--dx:${Math.random()*90-20}px;--dy:${H+20}px;animation-duration:${t}s;animation-delay:${-Math.random()*t}s`;s.append(f)}
new IntersectionObserver(L=>s.classList.toggle('off',!L[0].isIntersecting)).observe(s)}
})}
