// Resolve links shared before the product catalog moved to its own page.
function legacyLink() {
 const key=location.hash.slice(1);
 const pages={page1:'home',page2:'about',page3:'products',page4:'applications',page5:'manufacturing',page6:'contact',projects:'real-projects'};
 if(Object.hasOwn(pages,key)){
  const dest=document.getElementById(pages[key]);
  history.replaceState(null,'',location.pathname+location.search+'#'+dest.id);
  window.scrollTo(0,dest.offsetTop-document.querySelector('header').offsetHeight);
 }else if(/^(?:layout-|spec-)/.test(key)||['calculator','project-inquiry','specTableContainer'].includes(key)){
  location.replace('engineering.html'+location.search+location.hash);
 }
}
legacyLink();
window.addEventListener('hashchange',legacyLink);
const $=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const sections=all('main>section'), reduced=matchMedia('(prefers-reduced-motion:reduce)'),desktop=matchMedia('(min-width:1061px) and (min-height:670px) and (pointer:fine)');
const rail=$('#rail'),nav=$('#nav'),dialog=$('#search'),menu=$('#hamburger'),langs=$('.langs .drop');
const media=$('#xx-media');
const names=['Home','About Xuxiang','Products','Applications','Installation gallery','Manufacturing','Factory visits','Credentials','Buying guide','Contact'];
const zhNames=['首页','关于旭翔','产品中心','行业应用','装机实景','生产制造','工厂参观','资质档案','采购问答','联系我们'];
let chinese=false,here=-1,animation=0,locked=false,lastRoll=0,roll=0,dir=0,scrollQueued=false;
sections.forEach((p,i)=>{
 const l=document.createElement('a'); l.href='#'+p.id;l.setAttribute('aria-label',names[i]);l.innerHTML='<span data-cn="'+zhNames[i]+'">'+names[i]+'</span>';rail.append(l);
});
const items=all('[data-cn]');items.forEach(el=>el.dataset.en=el.innerHTML);
function language(cn){
 chinese=cn;document.documentElement.lang=cn?'zh-CN':'en';
 items.forEach(el=>el.innerHTML=cn?el.dataset.cn:el.dataset.en);
 $('#lang span').textContent=cn?'中':'EN';
 all('a',rail).forEach((a,i)=>a.setAttribute('aria-label',(cn?zhNames:names)[i]));
 $('#query').placeholder=cn?'P1.25、P3.91、户外…':'P1.25, P3.91, outdoor…';
 try{sessionStorage.setItem('xxLang',cn?'zh':'en')}catch{}
 closeMenus();
}
function closeMenus(){
 nav.classList.remove('open');menu.setAttribute('aria-expanded','false');
 langs.hidden=true;$('#lang').setAttribute('aria-expanded','false');
}
$('#lang').onclick=()=>{const was=langs.hidden;closeMenus();langs.hidden=!was;$('#lang').setAttribute('aria-expanded',String(was))};
all('[data-lang]').forEach(b=>b.onclick=()=>language(b.dataset.lang==='zh'));
menu.onclick=()=>{const was=!nav.classList.contains('open');closeMenus();nav.classList.toggle('open',was);menu.setAttribute('aria-expanded',String(was))};
document.addEventListener('click',e=>{if(!e.target.closest('.langs,#hamburger'))closeMenus()});
try{if(sessionStorage.getItem('xxLang')==='zh')language(true)}catch{}
const bar=()=>$('header').offsetHeight, pos=el=>Math.max(0,el.offsetTop-bar());
function refresh(){
 scrollQueued=false;const focus=scrollY+bar()+(innerHeight-bar())*.43;
 let i=sections.findLastIndex(el=>el.offsetTop<=focus);
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)i=sections.length-1;
 i=Math.max(0,i);
 if(here===i)return;
 here=i;
 const sel=sections[i];
 rail.classList.toggle('white',sel.matches('.dark,.xx-field'));
 all('a',rail).forEach((a,n)=>a.classList.toggle('here',n===i));
 all('.nitem>a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(['credentials','global-clients'].includes(sel.id)?'about':sel.id==='led-buying-faq'?'manufacturing':sel.id)));
}
function stop(){cancelAnimationFrame(animation);locked=false;roll=0}
function go(el,hash=true){
 stop();const start=scrollY,end=pos(el),dist=end-start;
 const dur=Math.min(1480,1030+Math.abs(dist)/innerHeight*72);
 if(hash)history.replaceState(null,'','#'+el.id);
 if(reduced.matches||Math.abs(dist)<2){scrollTo(0,end);refresh();return}
 locked=true;const t0=performance.now();
 function frame(t){
  const x=Math.max(0,Math.min(1,(t-t0)/dur)),y=x*x*x*(10+x*(6*x-15));
  scrollTo(0,Math.round(start+dist*y));
  if(x<1)animation=requestAnimationFrame(frame);
  else{locked=false;refresh()}
 }
 animation=requestAnimationFrame(frame);
}
window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(refresh)}},{passive:true});
window.addEventListener('resize',()=>{stop();refresh()});
['touchstart','pointerdown'].forEach(k=>addEventListener(k,stop,{passive:true}));
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 const p=document.getElementById(a.hash.slice(1));if(!p||e.ctrlKey||e.metaKey)return;
 e.preventDefault();a.blur();closeMenus();go(p);
}));
addEventListener('wheel',e=>{
 if(!desktop.matches||dialog.open||media.open||reduced.matches||e.ctrlKey||e.metaKey||Math.abs(e.deltaY)<Math.abs(e.deltaX))return;
 const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1),now=performance.now(),gap=now-lastRoll;
 lastRoll=now;
 if(locked){e.preventDefault();return}
 refresh();
 const current=sections[here],sign=Math.sign(delta),target=sections[here+sign];
 if((current.offsetHeight>innerHeight-bar()+4)&&((sign>0&&scrollY+innerHeight<current.offsetTop+current.offsetHeight-2)||(sign<0&&scrollY>pos(current)+2)))return;
 if(!target)return;
 e.preventDefault();if(gap>150||sign!==dir)roll=0;
 dir=sign;roll+=Math.abs(delta);
 if(roll>=32){roll=0;go(target,false)}
},{passive:false});
addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeMenus();stop();return}
 if(dialog.open||media.open||e.metaKey||e.altKey||e.ctrlKey||e.target.closest('input,textarea,button,summary,select'))return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)&&sections[here]?.id==='home'){e.preventDefault();slide(sections[here],e.key==='ArrowLeft'?-1:1);return}
 if(!desktop.matches)return;
 const n=({ArrowDown:here+1,PageDown:here+1,ArrowUp:here-1,PageUp:here-1,End:sections.length-1,Home:0})[e.key];
 if(sections[n]){e.preventDefault();go(sections[n])}
});
function slide(p,dir){
 const stories=all('.story',p),imgs=all('.plane',p);
 const n=(stories.findIndex(x=>x.classList.contains('on'))+dir+stories.length)%stories.length;
 stories.forEach((el,i)=>{el.classList.toggle('on',i===n);el.inert=i!==n;imgs[i].classList.toggle('on',i===n)});
 $('.ordinal',p).textContent='0'+(n+1);$('.meter i',p).style.transform='translateX('+100*n+'%)';
}
all('[data-move]').forEach(b=>b.onclick=()=>slide(b.closest('section'),Number(b.dataset.move)));
const folds=all('.fold');let intent;
function pick(i){clearTimeout(intent);folds.forEach((el,k)=>{el.classList.toggle('active',i===k);$('button',el).setAttribute('aria-expanded',String(i===k));$('.foldmore',el).inert=i!==k})}
folds.forEach((el,i)=>{
 el.onpointerenter=e=>{if(e.pointerType==='mouse'){clearTimeout(intent);intent=setTimeout(()=>pick(i),75)}};
 el.onpointerleave=()=>clearTimeout(intent);
 $('button',el).onclick=()=>pick(i);$('button',el).onfocus=()=>pick(i);
});pick(0);
const steps=all('#manufacturing details');steps.forEach((d,i)=>$('summary',d).onclick=e=>{
 e.preventDefault();steps.forEach((step,n)=>step.open=i===n);
 all('.process-shot img').forEach((p,n)=>p.classList.toggle('on',i===n));
});
const fields=all('[data-count]');let tick;
function count(){
 cancelAnimationFrame(tick);const t0=performance.now();
 function animate(t){const q=reduced.matches?1:Math.min(1,Math.max(0,(t-t0)/2350));
 fields.forEach(f=>f.textContent=Math.round(Number(f.dataset.count)*(1-Math.pow(1-q,3))).toLocaleString('en-US'));
 if(q<1)tick=requestAnimationFrame(animate)}
 animate(t0);
}
document.documentElement.classList.add('motion');
const io=new IntersectionObserver(changes=>changes.forEach(c=>{
 const el=c.target;
 if(c.isIntersecting&&c.intersectionRatio>.14&&!el.classList.contains('seen')){
  el.classList.add('seen');if(el.id==='about')count();
 }else if(!c.isIntersecting&&desktop.matches)el.classList.remove('seen');
}),{threshold:[0,.15,.26],rootMargin:'-5% 0px 0px'});
sections.forEach(el=>io.observe(el));
refresh();
const paths={'S3P1.25':'p1-25-indoor-led-display','S3P1.53':'p1-53-indoor-led-display','S4P4':'p4-outdoor-fixed-led-display','S2P3.91':'p3-91-outdoor-rental-led-screen','S1P2.976':'p2-976-indoor-rental-led-panel'};
const series={S1:'indoor-rental',S2:'outdoor-rental',S3:'indoor-fixed',S4:'outdoor-fixed'};
function results(){
 const q=$('#query').value.trim().toLowerCase().replace('1.538','1.53').split(/\s+/);
 const hits=models.filter(m=>q.every(term=>(m.join(' ')+' '+series[m[0]].replace('-',' ')).toLowerCase().includes(term)));
 $('#results').innerHTML=hits.map(([id,en,cn,m])=>{
 const u=paths[id+m]?'products/'+paths[id+m]+'.html':'engineering.html#spec-'+series[id]+'/'+m;
 return '<a href="'+u+'"><span><b>'+m+'</b> &nbsp; '+(chinese?cn:en)+'</span>↗</a>';
 }).join('')||'<p>'+(chinese?'没有找到该型号，请尝试其他点间距。':'No matches. Try another pitch or series.')+'</p>';
}
$('#query').oninput=results;
$('#find').onclick=()=>{stop();closeMenus();dialog.showModal();$('#query').focus();results()};
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&e.clientY<dialog.getBoundingClientRect().top)dialog.close()};
dialog.addEventListener('close',()=>document.body.style.overflow='');
$('#find').addEventListener('click',()=>document.body.style.overflow='hidden');
window.addEventListener('load',()=>{const el=document.getElementById(location.hash.slice(1));if(el&&sections.includes(el)){scrollTo(0,pos(el));refresh()}});


for(const el of [$('#home')]){
 let origin=null;
 el.addEventListener('touchstart',ev=>{origin=ev.touches.length===1?ev.touches[0]:null},{passive:true});
 el.addEventListener('touchend',ev=>{
  if(!origin)return;
  const {clientX,clientY}=ev.changedTouches[0],dx=origin.clientX-clientX,dy=origin.clientY-clientY;
  if(Math.abs(dx)>52 && Math.abs(dx)>Math.abs(dy)*1.65)slide(el,Math.sign(dx));
  origin=null;
 },{passive:true});
}

// Media is local until the visitor explicitly starts a film.
all('.xx-toggle button').forEach(btn=>btn.addEventListener('click',()=>{
 all('.xx-toggle button').forEach(tab=>{
  tab.setAttribute('aria-pressed',String(btn===tab));
  document.getElementById(tab.getAttribute('aria-controls')).hidden=btn!==tab;
 });
}));
const stage=$('#xx-content'), originLink=$('#xx-source');
function showMedia(link) {
 stop();
 const movie=link.dataset.video;
 let content;
 if(movie) {
  const title=$('.xx-caption span',link).textContent;
  content=document.createElement('iframe');
  content.title=title;
  content.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  content.referrerPolicy='strict-origin-when-cross-origin';
  content.allowFullscreen=true;
  content.src='https://www.youtube-nocookie.com/embed/'+movie+'?autoplay=1&rel=0';
  originLink.href=link.href;
  $('#xx-media-title').textContent=title;
 } else if(link.hasAttribute('data-local')) {
  content=document.createElement('video');
  content.controls=true;
  content.muted=true;
  content.playsInline=true;
  content.autoplay=true;
  content.src=link.href;
  $('#xx-media-title').textContent=$('span',link).textContent;
 } else {
  content=new Image();
  content.src=link.href;
  content.alt=$('img',link).alt;
  $('#xx-media-title').textContent=($('.xx-caption span',link)||$('h3',link.closest('article'))).textContent;
 }
 originLink.hidden=!movie;
 stage.replaceChildren(content);
 media.showModal();
 document.body.style.overflow='hidden';
}
all('a[data-video],a[data-photo],a[data-local]').forEach(link=>link.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 if(link.dataset.video&&location.protocol==='file:')return;
 if(link.dataset.video&&!/^[a-zA-Z0-9_-]{11}$/.test(link.dataset.video))return;
 e.preventDefault();showMedia(link);
}));
$('#xx-dismiss').onclick=()=>media.close();
media.addEventListener('close',()=>{stage.replaceChildren();document.body.style.overflow=''});
media.addEventListener('click',e=>{
 const r=media.getBoundingClientRect();
 if(e.target===media&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))media.close();
});
