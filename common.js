const $=id=>document.getElementById(id);
const PR=window.PR_SETTINGS||{};
addEventListener('scroll',()=>$('header').classList.toggle('scrolled',scrollY>10),{passive:true});
const setMenu=o=>{$('nav').classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o)};
$('menu').onclick=e=>{e.stopPropagation();setMenu(!$('nav').classList.contains('open'))};
$('nav').onclick=e=>{if(e.target.tagName==='A')setMenu(false)};
addEventListener('click',e=>{if(!$('header').contains(e.target))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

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
