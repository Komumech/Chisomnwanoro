
document.documentElement.classList.add('js');
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const progressTrack=$('#scrollProgress');
const progressThumb=$('span',progressTrack);
let progressFrame=0;
function updateScrollProgress(){
 const maxScroll=root.scrollHeight-innerHeight;
 const progress=maxScroll>0?Math.min(1,Math.max(0,scrollY/maxScroll)):0;
 progressThumb.style.transform=`translateY(${(progressTrack.clientHeight-progressThumb.offsetHeight)*progress}px)`;
}
function queueScrollProgress(){
 if(progressFrame)return;
 progressFrame=requestAnimationFrame(()=>{updateScrollProgress();progressFrame=0});
}
addEventListener('scroll',queueScrollProgress,{passive:true});
addEventListener('resize',queueScrollProgress,{passive:true});
updateScrollProgress();

/* ===== Content. Edit words here. Set `img` to a real cover/photo URL to replace any drawn plate. ===== */
const CONFIG={ portrait:'' };
const W=[
 {id:'3p',  cls:'a', tag:'Series', title:'3P', line:'Pieces, Peace & Purpose', full:'Pieces, Peace & Purpose', psub:'Pieces, Peace & Purpose', what:'Eight weeks on healing, compassion and finding purpose.', chips:['8 weeks','Series'], art:'three', w:900,h:660, rad:'20px', bg:'#f6d9bf', links:[]},
 {id:'lets-talk', cls:'b', tag:'Show', title:'Let’s Talk', line:'with Chisom', full:'Let’s Talk with Chisom', psub:'with Chisom', what:'Honest conversations on resilience, becoming and intentional living.', chips:['YouTube','Show'], art:'talk', play:true, w:700,h:700, rad:'28px', bg:'#d9cdf6', links:[['Watch','https://www.youtube.com/results?search_query=Let%27s+Talk+with+Chisom']]},
 {id:'six-plus-one', cls:'c', tag:'Book', title:'Six Plus One', line:'Lessons From the Eyes of the Storm', full:'Lessons From the Eyes of the Storm', psub:'Lessons From the Eyes of the Storm', what:'Turning life’s hardest seasons into ground to grow from.', chips:['Book'], img:'six-plusone.jpg', art:'six', w:829,h:1280, rad:'20px', bg:'#f6d9bf', links:[]},
 {id:'beauty-beyond-bruises', cls:'d', tag:'Book', title:'Beauty Beyond Bruises', line:'Reflection, hope, healing.', full:'Reflection, hope, healing.', what:'A story about finding hope, making space for healing and seeing beauty beyond what has been endured.', chips:['Book','Announced'], img:'beauty-beyond-bruises.jpg', art:'bbb', w:640,h:640, rad:'20px', bg:'#d9cdf6', links:[['See the announcement','https://www.instagram.com/p/Df6p9uFm_FO/']]},
 {id:'resilience', cls:'e', tag:'Project', title:'Project Resilience', line:'Restore. Rebuild. Rise.', full:'Restore. Rebuild. Rise.', what:'Building strength, steadiness and hope through life’s hardest seasons.', chips:['Project'], img:'prj-resilience.jpg', art:'dial', w:640,h:640, rad:'50%', bg:'#f6c39c', links:[]},
 {id:'faculty', cls:'f', tag:'Faculty', title:'3Ps Faculty', line:'The voices behind 3P.', full:'The voices behind 3P.', what:'The people who teach 3P.', chips:['Faculty'], art:'faculty', w:1000,h:520, rad:'20px', bg:'#b9a3ea', links:[]}
];
const SECTIONS=[['Who I am','about'],['Vision','vision'],['Mission','mission'],['Project Resilience','project-resilience']];
// Set image/video paths or a YouTube ID here to replace the gallery placeholders.
const GALLERY=[
 {type:'youtube',title:'The Burden Behind The Book',description:'Six Plus One Lessons: From the Eye of the Storm.',cover:'https://i.ytimg.com/vi/W_cgmNWKLMY/hqdefault.jpg',youtubeId:'W_cgmNWKLMY',link:'https://youtu.be/W_cgmNWKLMY',bg:'#d9cdf6'},
 {type:'image',title:'Six Plus One',description:'The story behind the book and the lessons within it.',cover:'image2.jpg',src:'image2.jpg',link:'https://youtu.be/Tt8kVzZHPfg',bg:'#f6c39c'},
 {type:'image',title:'Let’s Talk',description:'Honest conversation on becoming, healing and purpose.',cover:'image1.jpg',src:'image1.jpg',link:'https://youtu.be/W_cgmNWKLMY',bg:'#b9a3ea'},
 {type:'image',title:'Beyond the Conversation',description:'A closer look at the ideas shaping the work.',cover:'image3.jpg',src:'image3.jpg',link:'https://youtu.be/oF6aefoUcgk',bg:'#f2effb'}
];

/* ===== Art plates (drawn in code so they stay crisp at any size) ===== */
let U=0;
const P=(cx,cy,r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
const arc=(cx,cy,r,a0,a1)=>{const s=P(cx,cy,r,a0),e=P(cx,cy,r,a1);return `M${s[0].toFixed(1)} ${s[1].toFixed(1)}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${e[0].toFixed(1)} ${e[1].toFixed(1)}`};
const grain=id=>`<filter id="g${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .1 0 0 0 0 .07 0 0 0 0 .2 0 0 0 .24 -.03"/></filter><rect width="100%" height="100%" filter="url(#g${id})" opacity=".5"/>`;
const marble=(id,seed,op)=>`<filter id="m${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".005 .011" numOctaves="5" seed="${seed}"/><feColorMatrix values="0 0 0 0 .62 0 0 0 0 .56 0 0 0 0 .66 0 0 0 -2.2 1.35"/></filter><rect width="100%" height="100%" filter="url(#m${id})" opacity="${op}"/>`;
const F='style="font-family:var(--sans)"';
const ART={
 six(){const id=++U;let dots='';for(let k=0;k<6;k++){const p=P(300,410,235,k*60-90);dots+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="27" fill="#1b1230"/>`}
  return `<svg viewBox="0 0 600 900" role="img" aria-label="Six Plus One cover"><rect width="600" height="900" fill="#b9a3ea"/>${marble(id,3,.4)}
  <g class="spin" style="transform-origin:300px 410px"><circle cx="300" cy="410" r="235" fill="none" stroke="#1b1230" stroke-opacity=".25" stroke-width="2"/>${dots}</g>
  <g class="spin r" style="transform-origin:300px 410px"><path d="${arc(300,410,168,200,330)}" stroke="#6a4fc4" stroke-width="34" fill="none" stroke-linecap="round"/><path d="${arc(300,410,168,20,140)}" stroke="#f2effb" stroke-width="34" fill="none" stroke-linecap="round"/></g>
  <circle cx="300" cy="410" r="96" fill="#ee8a1f"/><circle cx="300" cy="410" r="36" fill="#f2effb"/>
  <text x="46" y="790" font-size="74" font-weight="700" letter-spacing="-3" fill="#1b1230" ${F}>Six Plus One</text>
  <text x="48" y="840" font-size="22" font-weight="500" fill="#1b1230" ${F}>Chisom Nwanoro</text>${grain(id)}</svg>`},
 bbb(){const id=++U;let pet='',pet2='';for(let i=0;i<6;i++){pet+=`<ellipse cx="300" cy="252" rx="31" ry="72" transform="rotate(${i*60} 300 330)" fill="#f6c39c" fill-opacity=".55" stroke="#1b1230" stroke-width="3"/>`;pet2+=`<ellipse cx="300" cy="290" rx="16" ry="38" transform="rotate(${i*60+30} 300 330)" fill="none" stroke="#1b1230" stroke-width="2.4"/>`}
  return `<svg viewBox="0 0 600 900" role="img" aria-label="Beauty Beyond Bruises cover"><defs><linearGradient id="bg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c39c"/><stop offset="1" stop-color="#b9a3ea"/></linearGradient><filter id="bl${id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="30"/></filter></defs>
  <rect width="600" height="900" fill="url(#bg${id})"/>${marble(id,11,.3)}
  <g filter="url(#bl${id})"><circle cx="250" cy="310" r="150" fill="#6a4fc4" fill-opacity=".8"/><circle cx="335" cy="370" r="95" fill="#3d1f5c" fill-opacity=".55"/><circle cx="395" cy="250" r="100" fill="#e8c25a" fill-opacity=".65"/><circle cx="190" cy="420" r="85" fill="#8aa05a" fill-opacity=".55"/><circle cx="300" cy="200" r="80" fill="#ee8a1f" fill-opacity=".55"/></g>
  <g class="bloom">${pet}${pet2}<circle cx="300" cy="330" r="17" fill="#ee8a1f" stroke="#1b1230" stroke-width="3"/></g>
  <path d="M300 410C292 500 312 580 300 660" stroke="#1b1230" stroke-width="3" fill="none"/>
  <path d="M300 560C252 542 226 512 222 482 264 490 294 520 300 560Z" fill="#5f7a4e" fill-opacity=".85" stroke="#1b1230" stroke-width="3"/>
  <path d="M302 610C350 592 378 565 382 535 340 542 308 570 302 610Z" fill="#5f7a4e" fill-opacity=".85" stroke="#1b1230" stroke-width="3"/>
  <text x="46" y="768" font-size="56" font-weight="700" letter-spacing="-2.4" fill="#1b1230" ${F}>Beauty Beyond</text>
  <text x="46" y="824" font-size="56" font-weight="700" letter-spacing="-2.4" fill="#1b1230" ${F}>Bruises</text>
  <text x="48" y="868" font-size="21" font-weight="500" fill="#1b1230" ${F}>Chisom Nwanoro</text>${grain(id)}</svg>`},
 three(){const id=++U;let pieces='';[[8,72,0.8],[104,160,-0.9],[196,262,0.9],[286,346,-0.8]].forEach((a,i)=>{const mid=(a[0]+a[1])/2,v=P(0,0,26,mid);pieces+=`<path class="pc" style="--dx:${v[0].toFixed(1)}px;--dy:${v[1].toFixed(1)}px" d="${arc(170,330,108,a[0],a[1])}" stroke="#9d86e0" stroke-width="40" fill="none"/>`});
  const t=P(730,330,108,-50);
  return `<svg viewBox="0 0 900 660" role="img" aria-label="3P artwork"><rect width="900" height="660" fill="#ece7e2"/>${marble(id,8,.38)}
  ${pieces}<circle cx="450" cy="330" r="108" fill="none" stroke="#ee8a1f" stroke-width="40"/>
  <path d="${arc(730,330,108,-50,230)}" stroke="#5f7a4e" stroke-width="40" fill="none"/><circle cx="${t[0].toFixed(1)}" cy="${t[1].toFixed(1)}" r="30" fill="#1b1230"/>${grain(id)}</svg>`},
 talk(){return `<div class="talk-cover" aria-hidden="true"></div>`},
 dial(){const id=++U;let tk='';for(let a=135,i=0;a<=405.1;a+=10.5,i++){const m=i%4===0,p=P(350,350,m?236:244,a),q=P(350,350,256,a);tk+=`<path d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}" stroke="#1b1230" stroke-width="${m?4:2.5}"/>`}
  const top=P(350,350,200,270);
  return `<svg viewBox="0 0 700 700" role="img" aria-label="Project Resilience artwork"><rect width="700" height="700" fill="#dfe6cf"/>${marble(id,2,.28)}
  ${tk}<path d="${arc(350,350,200,135,405)}" stroke="#c4cfab" stroke-width="44" fill="none"/><path d="${arc(350,350,200,135,270)}" stroke="#5f7a4e" stroke-width="44" fill="none"/>
  <circle cx="${top[0]}" cy="${top[1]}" r="15" fill="#ee8a1f"/>
  <g class="needle"><path d="M350 350V176" stroke="#1b1230" stroke-width="10" stroke-linecap="round"/></g><circle cx="350" cy="350" r="26" fill="#1b1230"/><circle cx="350" cy="350" r="9" fill="#ee8a1f"/>${grain(id)}</svg>`},
 faculty(){const id=++U;const cols=['#b9a3ea','#ee8a1f','#f6c39c','#5f7a4e','#6a4fc4'],hs=[290,380,450,340,260],w=130,gap=36,x0=(1000-(5*w+4*gap))/2;let a='';
  cols.forEach((c,i)=>{const x=x0+i*(w+gap),h=hs[i],r=w/2;a+=`<path class="ar" style="--k:${[1,2,3,2,1][i]}" d="M${x} 470V${470-h+r}A${r} ${r} 0 0 1 ${x+w} ${470-h+r}V470Z" fill="${c}"/>`});
  return `<svg viewBox="0 0 1000 520" role="img" aria-label="3Ps Faculty artwork"><rect width="1000" height="520" fill="#ece7e2"/>${marble(id,14,.4)}<g class="arches">${a}</g><path d="M60 470H940" stroke="#1b1230" stroke-width="3"/>${grain(id)}</svg>`},
 portrait(){const id=++U;return `<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="pg${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c39c"/><stop offset="1" stop-color="#b9a3ea"/></linearGradient></defs><rect width="600" height="800" fill="url(#pg${id})"/>${marble(id,21,.3)}<circle cx="300" cy="300" r="105" fill="#f2effb" fill-opacity=".5"/><path d="M60 800C60 610 170 520 300 520S540 610 540 800Z" fill="#f2effb" fill-opacity=".5"/>${grain(id)}</svg>`}
};
const artOf=w=>w.img?`<img src="${w.img}" alt="">`:ART[w.art]();

/* ===== Build ===== */
$('#portrait').innerHTML=CONFIG.portrait?`<img src="${CONFIG.portrait}" alt="Chisom Nwanoro">`:ART.portrait();
const works=$('#works');
const workItems=$('#workItems');
if(works&&workItems){
 workItems.innerHTML=W.map((w,i)=>`<a class="item ${w.cls}" href="#${w.id}" data-i="${i}" style="--ar:${w.w}/${w.h}">
  <div class="media"><div class="frame" style="background:${w.bg}"><div class="art">${artOf(w)}</div>${w.play?'<span class="play-btn" aria-hidden="true"></span>':''}</div></div>
  <div class="cap"><span class="tag">${w.tag}</span><h3 class="t"><span class="ln"><span>${w.title}</span></span></h3><p class="sub">${w.line}</p></div></a>`).join('');
}
const galleryGrid=$('#galleryGrid');
if(galleryGrid){
 galleryGrid.innerHTML=GALLERY.map((item,i)=>{
  const cover=item.cover||item.src;
  const preview=cover?`<img src="${cover}" alt="">`:`<span class="gallery-placeholder"><span>${item.type==='image'?'Add an image':'Add a cover image'}</span></span>`;
  return `<button class="gallery-card" type="button" data-gallery="${i}" style="--card-bg:${item.bg}" aria-label="Open ${item.type}: ${item.title}">
   <span class="gallery-card-media">${preview}${item.type!=='image'?'<span class="play-btn" aria-hidden="true"></span>':''}</span>
   <span class="gallery-card-meta"><span class="gallery-card-type">${item.type==='youtube'?'YouTube':item.type}</span><span class="gallery-card-title">${item.title}</span><span class="gallery-card-description">${item.description}</span></span>
 </button>`;
 }).join('');
}
const menuListMarkup=$('#mList');
if(menuListMarkup){
 menuListMarkup.innerHTML=`<div><ul>${SECTIONS.map((s,i)=>`<li><button data-sec="${s[1]}" style="--d:${i}">${s[0]}</button></li>`).join('')}</ul></div>`;
}

/* ===== Boot ===== */
let booted=false;
function boot(){if(booted)return;booted=true;$('#ld').classList.add('go');setTimeout(()=>root.classList.add('ready'),380);setTimeout(()=>{const l=$('#ld');l&&l.remove()},1700)}
if(reduce){root.classList.add('ready');$('#ld').remove();booted=true}else{setTimeout(boot,2350);setTimeout(()=>{root.classList.add('ready')},5000)}

/* ===== Scroll reveals ===== */
const revealElements=$$('.item,.row,.rv,.gallery-card');
let revealFrame=0;
function updateRepeatingReveals(){
 revealFrame=0;
 const vh=innerHeight;
 revealElements.forEach(el=>{
  const rect=el.getBoundingClientRect();
  const visible=rect.top<vh*.88&&rect.bottom>vh*.12;
  el.classList.toggle('in',visible);
 });
}
window.updateRepeatingReveals=updateRepeatingReveals;
function queueRepeatingReveals(){
 if(revealFrame)return;
 revealFrame=requestAnimationFrame(updateRepeatingReveals);
}
addEventListener('scroll',queueRepeatingReveals,{passive:true});
addEventListener('resize',queueRepeatingReveals,{passive:true});
updateRepeatingReveals();

/* ===== Scroll chapters ===== */
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const stagedRows=$$('.row');
const stagedWorkItems=$$('.item');
const galleryCards=$$('.gallery-card');
let stagedFrame=0;
function updateStagedSections(){
 stagedFrame=0;
 if(innerWidth<=900){
  [...stagedRows,...stagedWorkItems,...galleryCards].forEach(el=>{el.style.opacity='';el.style.transform='';el.style.filter=''});
  $$('.who>.big,.section-heading,.gallery-heading').forEach(el=>{el.style.opacity='';el.style.transform='';el.style.filter=''});
  return;
 }
 const vh=innerHeight;
 const catalyst=$('.who>.big');
 const catalystRect=catalyst.getBoundingClientRect();
 const catalystP=clamp((vh*.72-catalystRect.top)/(vh*.40));
 catalyst.style.transform='';
 catalyst.style.opacity='1';
 catalyst.style.filter='none';
 $$('.ln>span',catalyst).forEach((line,index)=>{
  const enter=clamp((catalystP-index*.14)/.30);
  line.style.transform=`translate3d(0,${((1-enter)*28).toFixed(1)}px,0)`;
  line.style.opacity=(.68+.32*enter).toFixed(3);
 });
 stagedRows.forEach((el,index)=>{
  const r=el.getBoundingClientRect();
  const p=clamp((vh*.74-r.top)/(vh*.22));
  const direction=index%2===0?-1:1;
  el.style.opacity=(.72+.28*clamp(p/.32)).toFixed(3);
  el.style.transform=`translate3d(${(direction*(1-p)*32).toFixed(1)}px,${((1-p)*18).toFixed(1)}px,0) rotate(${(direction*(1-p)*.6).toFixed(2)}deg)`;
  el.style.filter='none';
 });

 const worksHeading=$('.works .section-heading');
 if(worksHeading){
  worksHeading.style.opacity='1';
  worksHeading.style.transform='';
  worksHeading.style.filter='none';
 }
 stagedWorkItems.forEach((el,index)=>{
  const r=el.getBoundingClientRect();
  const p=clamp((vh*.74-r.top)/(vh*.20)-index*.025);
  el.style.opacity=(.82+.18*clamp(p/.28)).toFixed(3);
  el.style.transform=`translate3d(${((index%2===0?-1:1)*(1-p)*52).toFixed(1)}px,${((1-p)*(index%3===0?28:-18)).toFixed(1)}px,0) scale(${(.94+.06*p).toFixed(3)})`;
  el.style.filter='none';
 });

 const galleryHeading=$('.gallery .gallery-heading');
 if(galleryHeading){
  galleryHeading.style.opacity='1';
  galleryHeading.style.transform='';
  galleryHeading.style.filter='none';
 }
 galleryCards.forEach((el,index)=>{
  const r=el.getBoundingClientRect();
  const p=clamp((vh*.74-r.top)/(vh*.18)-index*.02);
  const direction=index%2===0?-1:1;
  el.style.opacity=(.78+.22*clamp(p/.26)).toFixed(3);
  el.style.transform=`translate3d(${(direction*(1-p)*58).toFixed(1)}px,${((1-p)*(index%3===0?-22:22)).toFixed(1)}px,0) rotate(${(direction*(1-p)*1.2).toFixed(2)}deg) scale(${(.90+.10*p).toFixed(3)})`;
  el.style.filter='none';
 });
}
function queueStagedSections(){
 if(stagedFrame)return;
 stagedFrame=requestAnimationFrame(updateStagedSections);
}
addEventListener('scroll',queueStagedSections,{passive:true});
addEventListener('resize',queueStagedSections,{passive:true});
updateStagedSections();

/* ===== Smooth go-to ===== */
function go(id){const el=document.getElementById(id);if(el)el.scrollIntoView({behavior:reduce?'auto':'smooth',block:id==='hello'?'end':'start'})}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();go(a.dataset.go)}});

/* ===== Media gallery ===== */
const galleryViewer=$('#galleryViewer');
const galleryViewerTitle=$('#galleryViewerTitle');
const galleryViewerContent=$('#galleryViewerContent');
let galleryFocus=null;
function openGalleryItem(index){
 const item=GALLERY[index];
 if(!item)return;
 if(item.type==='image'&&item.link){
  window.open(item.link,'_blank','noopener,noreferrer');
  return;
 }
 galleryFocus=document.activeElement;
 galleryViewerTitle.textContent=item.title;
 if(item.type==='youtube'&&item.youtubeId){
  galleryViewerContent.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.youtubeId)}?autoplay=1&rel=0" title="${item.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
 }else if(item.type==='video'&&item.src){
  galleryViewerContent.innerHTML=`<video controls autoplay playsinline${item.cover?` poster="${item.cover}"`:''}><source src="${item.src}">Your browser does not support video playback.</video>`;
 }else if(item.type==='image'&&item.src){
  galleryViewerContent.innerHTML=`<img src="${item.src}" alt="${item.title}">`;
 }else{
  const prompt=item.type==='youtube'?'Add a YouTube video ID to embed it here.':'Add a media file path in the GALLERY list in script.js.';
  galleryViewerContent.innerHTML=`<div class="gallery-viewer-placeholder"><span class="tag">${item.type==='youtube'?'YouTube':item.type}</span><p>${prompt}</p>${item.link?`<a href="${item.link}" target="_blank" rel="noopener">Open ${item.type==='youtube'?'YouTube':'link'} ↗</a>`:''}</div>`;
 }
 galleryViewer.classList.add('show');
 galleryViewer.setAttribute('aria-hidden','false');
 root.classList.add('lock');
 $('#galleryViewerClose').focus({preventScroll:true});
}
function closeGallery(){
 if(!galleryViewer.classList.contains('show'))return;
 galleryViewer.classList.remove('show');
 galleryViewer.setAttribute('aria-hidden','true');
 galleryViewerContent.replaceChildren();
 if(!$('#panel').classList.contains('show')&&!$('#menu').classList.contains('show'))root.classList.remove('lock');
 if(galleryFocus&&galleryFocus.focus)galleryFocus.focus({preventScroll:true});
}
if(galleryGrid){galleryGrid.addEventListener('click',e=>{
 const card=e.target.closest('[data-gallery]');
 if(card)openGalleryItem(+card.dataset.gallery);
});}
$('#galleryViewerClose').addEventListener('click',closeGallery);
galleryViewer.addEventListener('click',e=>{if(e.target===galleryViewer)closeGallery()});

/* ===== Panel ===== */
const panel=$('#panel');let cur=-1,anim=null,lastFocus=null;
function fill(i){const w=W[i],n=W[(i+1)%W.length];
  panel.style.background=w.bg;
  const pa=$('#pArt');pa.innerHTML=artOf(w);pa.style.setProperty('--ar',`${w.w}/${w.h}`);pa.style.setProperty('--arn',(w.w/w.h).toFixed(3));pa.style.setProperty('--rad',w.rad);
  $('#pTag').textContent=w.tag;$('#pTitle').textContent=w.title;
  $('#pFull').textContent=w.psub||'';
  $('#pWhat').textContent=w.what;
  $('#pActs').innerHTML=w.links.map(l=>`<a class="chip" href="${l[1]}" target="_blank" rel="noopener" style="background:var(--ink);color:var(--bg)">${l[0]} ↗</a>`).join('');
  $('#pNextT').textContent=n.title;
  panel.scrollTop=0}
function rectFrom(el){if(el){const r=el.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)return r}return{top:innerHeight/2-2,left:innerWidth/2-2,right:innerWidth/2+2,bottom:innerHeight/2+2}}
const clipFor=(r,rad)=>`inset(${Math.max(0,r.top)}px ${Math.max(0,innerWidth-r.right)}px ${Math.max(0,innerHeight-r.bottom)}px ${Math.max(0,r.left)}px round ${rad})`;
function openWork(i,fromEl,fromHash){
  if(cur===i&&panel.classList.contains('on'))return;
  if(panel.classList.contains('on')){swap(i);return}
  lastFocus=document.activeElement;cur=i;fill(i);
  const r=rectFrom(fromEl||$(`.item[data-i="${i}"] .frame`));
  panel.classList.add('show');root.classList.add('lock');
  if(anim)anim.cancel();
  anim=reduce?null:panel.animate([{clipPath:clipFor(r,W[i].rad==='50%'?'50%':'20px')},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:1150,easing:'cubic-bezier(.76,0,.24,1)',fill:'both'});
  requestAnimationFrame(()=>panel.classList.add('on'));
  if(!fromHash&&location.hash!=='#'+W[i].id){
    const url=new URL(location.href);url.hash=W[i].id;
    history.replaceState(history.state,'',url);
  }
  setTimeout(()=>$('#pClose').focus({preventScroll:true}),400)}
function swap(i){
  panel.classList.add('swap');
  setTimeout(()=>{cur=i;fill(i);panel.classList.remove('swap');panel.classList.remove('on');void panel.offsetWidth;panel.classList.add('on')},reduce?0:380);
  if(location.hash!=='#'+W[i].id){
    const url=new URL(location.href);url.hash=W[i].id;
    history.replaceState(history.state,'',url);
  }}
function closeWork(fromHash){
  if(!panel.classList.contains('show'))return;
  const el=$(`.item[data-i="${cur}"] .frame`);const r=rectFrom(el);panel.classList.remove('on');
  const done=()=>{panel.classList.remove('show');root.classList.remove('lock');if(anim){anim.cancel();anim=null}if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})};
  if(reduce||!anim){done()}else{anim.reverse();anim.onfinish=done;
    // reverse() target is the rect captured at open; refresh it for current scroll
    anim.effect.setKeyframes([{clipPath:clipFor(r,W[cur].rad==='50%'?'50%':'20px')},{clipPath:'inset(0px 0px 0px 0px round 0px)'}]);}
  if(!fromHash&&location.hash){
    const url=new URL(location.href);url.hash='';
    history.replaceState(history.state,'',url);
  }}
if(works){works.addEventListener('click',e=>{const a=e.target.closest('.item');if(!a)return;e.preventDefault();openWork(+a.dataset.i,$('.frame',a))});}
$('#pClose').addEventListener('click',()=>closeWork());
$('#pNext').addEventListener('click',()=>swap((cur+1)%W.length));
$('#pPrev').addEventListener('click',()=>swap((cur-1+W.length)%W.length));
addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(galleryViewer.classList.contains('show'))closeGallery();else if(menu.classList.contains('show'))closeMenu();else closeWork()}
  if(panel.classList.contains('on')){if(e.key==='ArrowRight')swap((cur+1)%W.length);if(e.key==='ArrowLeft')swap((cur-1+W.length)%W.length)}});
function fromHash(){const id=location.hash.slice(1);const i=W.findIndex(w=>w.id===id);
  if(i>-1){if(menu.classList.contains('show'))closeMenu(true);openWork(i,null,true)}else if(panel.classList.contains('show')&&panel.classList.contains('on'))closeWork(true)}
addEventListener('hashchange',fromHash);

/* ===== Menu ===== */
const menu=$('#menu');let manim=null;
function openMenu(){const b=$('#menuBtn').getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2;
  menu.classList.add('show');root.classList.add('lock');
  if(manim)manim.cancel();
  manim=reduce?null:menu.animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${Math.hypot(innerWidth,innerHeight)}px at ${x}px ${y}px)`}],{duration:1100,easing:'cubic-bezier(.76,0,.24,1)',fill:'both'});
  requestAnimationFrame(()=>menu.classList.add('on'));setTimeout(()=>$('#mClose').focus({preventScroll:true}),300)}
function closeMenu(instant){menu.classList.remove('on');
  const done=()=>{menu.classList.remove('show');if(!panel.classList.contains('show'))root.classList.remove('lock');if(manim){manim.cancel();manim=null}const menuBtn=$('#menuBtn');if(menuBtn)menuBtn.focus({preventScroll:true})};
  if(reduce||instant||!manim){done()}else{manim.reverse();manim.onfinish=done}}
const menuBtn=$('#menuBtn');
if(menuBtn)menuBtn.addEventListener('click',openMenu);
$('#mClose').addEventListener('click',()=>closeMenu());
const mList=$('#mList');
if(mList)mList.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.sec){
    if(b.dataset.sec==='project-resilience'){closeMenu(true);location.href='project-resilience.html';return}
    closeMenu();setTimeout(()=>go(b.dataset.sec),reduce?0:650)
  }
  else if(b.dataset.open){const i=+b.dataset.open;closeMenu(true);setTimeout(()=>{go('works');openWork(i,null)},reduce?0:60)}});

/* ===== Cursor ===== */
const cu=$('#cur');
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  addEventListener('pointermove',e=>{
    cu.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%) scale(1)`;
  },{passive:true});
  if(works){
    works.addEventListener('pointerover',e=>{if(e.target.closest('.item'))cu.classList.add('on')});
    works.addEventListener('pointerout',e=>{
      if(e.target.closest('.item')&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('.item')))cu.classList.remove('on');
    });
  }
}

/* ===== Weighted parallax ===== */
const items=$$('.item').map(el=>({el,m:$('.media',el),c:$('.cap',el),v:0,k:+(.7+Math.random()*0)}));
const speeds=[.07,.12,.05,.1,.08,.06];
const topEl=$('#top'),t1=$('#t1'),t2=$('#t2'),heroEl=$('.hero'),whoEl=$('#about');let tp=reduce?1:0;
function layoutTrail(){const W=topEl.clientWidth,hH=heroEl.offsetHeight,wH=whoEl.offsetHeight;
  const narrow=innerWidth<=700;
  t1.setAttribute('stroke-width',(narrow?Math.max(28,Math.min(W*.09,58)):Math.max(44,Math.min(W*.095,150))).toFixed(0));
  t2.setAttribute('stroke-width',(narrow?Math.max(20,Math.min(W*.065,42)):Math.max(30,Math.min(W*.065,104))).toFixed(0));
  const f=n=>n.toFixed(1);
  t1.setAttribute('d',`M${f(-.14*W)} ${f(.16*hH)}C${f(.34*W)} ${f(.06*hH)} ${f(.7*W)} ${f(.5*hH)} ${f(.56*W)} ${f(hH)}C${f(.5*W)} ${f(hH+.26*wH)} ${f(.2*W)} ${f(hH+.3*wH)} ${f(.2*W)} ${f(hH+.88*wH)}`);
  t2.setAttribute('d',`M${f(1.14*W)} ${f(-.04*hH)}C${f(.88*W)} ${f(.12*hH)} ${f(.8*W)} ${f(.5*hH)} ${f(.9*W)} ${f(.96*hH)}C${f(.97*W)} ${f(hH+.3*wH)} ${f(.84*W)} ${f(hH+.55*wH)} ${f(.9*W)} ${f(hH+.9*wH)}`)}
layoutTrail();new ResizeObserver(layoutTrail).observe(topEl);addEventListener('load',layoutTrail);
function trailStep(){const H=topEl.offsetHeight,tgt=reduce?1:Math.min(1,Math.max(0,(scrollY+innerHeight*1.12)/(H*.96)));
  if(root.classList.contains('ready')||reduce)tp+=(tgt-tp)*(reduce?1:.035);
  const o=tp<.012?0:1;[t1,t2].forEach(t=>{t.style.strokeDasharray='1';t.style.strokeDashoffset=(1-tp).toFixed(4);t.style.opacity=o})}
function loop(){
  const vh=innerHeight,wide=innerWidth>900;
  items.forEach((o,i)=>{const r=o.el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;
    const d=(r.top+r.height/2-vh/2),t=d*speeds[i]*(wide?1:.5);o.v+=(t-o.v)*.075;
    o.m.style.transform=`translate3d(0,${(-o.v).toFixed(2)}px,0)`;
    if(o.c)o.c.style.transform=`translate3d(0,${(o.v*.55).toFixed(2)}px,0)`});
  trailStep();
  requestAnimationFrame(loop)}
// Decorative trail and work-card parallax were removed from the cleaner layout.
// Keeping the page on reveal and scroll-progress effects avoids a long-running animation loop.
if(location.hash)setTimeout(fromHash,reduce?0:2400);
})();
