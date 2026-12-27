const $=id=>document.getElementById(id);
const PR=window.PR_SETTINGS||{};
addEventListener('scroll',()=>$('header').classList.toggle('scrolled',scrollY>10),{passive:true});
const setMenu=o=>{$('nav').classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o)};
const menuBtn=$('menu'),navEl=$('nav'),toTopBtn=$('toTop');
const setMenu=o=>{navEl.classList.toggle('open',o);menuBtn.setAttribute('aria-expanded',o)};
menuBtn.onclick=e=>{e.stopPropagation();setMenu(!navEl.classList.contains('open'))};
navEl.onclick=e=>{if(e.target.tagName==='A')setMenu(false)};
addEventListener('click',e=>{if(!navEl.contains(e.target)&&e.target!==menuBtn)setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const darkZones=[...document.querySelectorAll('.level.full,.way:nth-child(3),footer')];
const heroSec=document.querySelector('.vol');
let uiRaf=0;
const syncUI=()=>{
  uiRaf=0;
  const heroEnd=heroSec?heroSec.offsetTop+heroSec.offsetHeight:320;
  if(toTopBtn)toTopBtn.classList.toggle('show',scrollY>Math.max(260,heroEnd-120));
  [menuBtn,toTopBtn].forEach(btn=>{
    if(!btn)return;
    const r=btn.getBoundingClientRect(),cy=r.top+r.height/2;
    btn.classList.toggle('on-dark',darkZones.some(z=>{const zr=z.getBoundingClientRect();return cy>=zr.top&&cy<=zr.bottom}));
  });
};
const queueUI=()=>{if(!uiRaf)uiRaf=requestAnimationFrame(syncUI)};
addEventListener('scroll',queueUI,{passive:true});
addEventListener('resize',queueUI,{passive:true});
if(toTopBtn)toTopBtn.onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
syncUI();

// address of this page once it is really online ('' while previewing)
function liveAddress(file){
  if(PR.siteAddress)return new URL(file,PR.siteAddress.replace(/\/?$/,'/')).href;
  if(/^https?:$/.test(location.protocol)&&!/claude|anthropic|localhost|^127\./.test(location.hostname))return location.href.split(/[?#]/)[0];
  return '';
}
function addQR(title,note,url,fileName){
  const card=document.createElement('figure');card.className='qr';
  card.innerHTML='<div class="code" role="img"></div><figcaption><b></b><span></span></figcaption>';
  card.querySelector('.code').innerHTML=window.PRQR(url);
  card.querySelector('.code').setAttribute('aria-label','QR code: '+title);
  card.querySelector('b').textContent=title;card.querySelector('span').textContent=note;
  if(liveAddress('x')){
    const a=document.createElement('a');a.className='btn';a.textContent='Download QR';a.download=fileName+'.png';
    const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=c.height=1200;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(img,0,0,1200,1200);a.href=c.toDataURL('image/png')};
    img.src='data:image/svg+xml,'+encodeURIComponent(window.PRQR(url).replace('<svg ','<svg width="1200" height="1200" '));
    card.appendChild(a);
  }
  $('codes').appendChild(card);$('scan').hidden=false;
}
