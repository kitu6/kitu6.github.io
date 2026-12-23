
const scene=document.querySelector('.scene');
const doors=[
 ['RVM',205,448,'#74ffe0','rvm'],
 ['STRŌ',626,874,'#ffe499','stro'],
 ['Value Adventure',1037,1275,'#fff3b2','value-adventure'],
 ['Seed Soul',1443,1685,'#cbff90','seed-soul']
];
const interior=[[195,225,257,370],[621,225,255,370],[1030,225,251,370],[1440,225,251,370]];
const pct=n=>100*n+'%';
doors.forEach(([title,x,end,color,slug],n)=>{
 const width=end-x,b=document.createElement('button');
 b.className='door d'+n;b.setAttribute('aria-pressed','false');b.dataset.project=slug;
 const [ix,iy,iw,ih]=interior[n];
 b.style.cssText='--x:'+pct(x/1902)+';--w:'+pct(width/1902)+';--light:'+color+';--closed:'+pct(1902/width)+' '+pct(827/375)+';--where:'+pct(x/(1902-width))+' '+pct(220/452)+';--size:'+pct(1902/iw)+' '+pct(827/ih)+';--pos:'+pct(ix/(1902-iw))+' '+pct(iy/(827-ih));
 b.innerHTML='<span class="portal" aria-hidden="true"><span class="world"></span><span class="fx"></span><span class="leaf left"></span><span class="leaf right"></span></span><span class="name">'+title+'</span>';
 for(let j=0;j<12;j++){let p=document.createElement('i');p.style.cssText='--l:'+(10+j*37%78)+'%;--t:-'+j*.41+'s';b.querySelector('.fx').append(p)}
 const peek=()=>{if(!b.classList.contains('active')) b.classList.add('peek')};
 const clear=()=>b.classList.remove('peek');
 b.onpointerenter=e=>{if(e.pointerType==='mouse')peek()};b.onpointerleave=clear;
 b.onfocus=()=>{if(b.matches(':focus-visible'))peek()};b.onblur=clear;
 b.onclick=()=>{clear();const open=b.classList.toggle('active');b.setAttribute('aria-pressed',String(open));b.dispatchEvent(new CustomEvent('garden-door',{bubbles:true,detail:{slug,open}}))};
 b.onkeydown=e=>{if(e.key==='Escape'){clear();if(b.classList.contains('active'))b.click()}};
 scene.append(b)
});

const q=s=>document.querySelector(s),view=q('.view'),buttons=[...document.querySelectorAll('.door')],motion=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:759px)');
let pending=null,timer,selected=0;
buttons.forEach((b,i)=>{
 const sub=document.createElement('b');sub.textContent=['Reverse vending machine','Crop straw into stationery','A cooperative game for children','A nursery for first-time growers'][i];b.querySelector('.name').append(sub);
 b.setAttribute('aria-label',doors[i][0]+' · '+sub.textContent);
});
function reset(){clearTimeout(timer);pending=null;buttons.forEach(b=>{b.classList.remove('active','peek');b.setAttribute('aria-pressed','false')})}
scene.addEventListener('garden-door',e=>{
 const b=e.target,open=e.detail.open;reset();if(!open)return;
 pending=b;b.classList.add('active');b.setAttribute('aria-pressed','true');
 const enter=()=>{if(pending!==b)return;try{sessionStorage.setItem('garden',JSON.stringify([scrollY,view.scrollLeft,buttons.indexOf(b)]))}catch{}location.assign('?project='+e.detail.slug)};
 if(motion.matches)enter();else timer=setTimeout(enter,990);
});
function update(){
 const center=view.scrollLeft+view.clientWidth/2;
 selected=buttons.reduce((best,b,i)=>Math.abs(b.offsetLeft+b.offsetWidth/2-center)<Math.abs(buttons[best].offsetLeft+buttons[best].offsetWidth/2-center)?i:best,0);
 q('.switch span').textContent='0'+(selected+1)+' / 04';
 q('header p').textContent=mobile.matches?'Swipe to explore. Tap a door to enter.':'Choose a door to explore a project.';
}
view.onscroll=update;window.addEventListener('resize',update);update();
document.querySelectorAll('.switch button').forEach((b,i)=>b.onclick=()=>{const target=buttons[(selected+(i?1:3))%4];view.scrollTo({left:target.offsetLeft+target.offsetWidth/2-view.clientWidth/2,behavior:motion.matches?'instant':'smooth'})});
window.addEventListener('pageshow',e=>{
 reset();try{let a=JSON.parse(sessionStorage.getItem('garden'));if(a&&(e.persisted||location.hash==='#work'||performance.getEntriesByType('navigation')[0]?.type==='back_forward')){sessionStorage.removeItem('garden');requestAnimationFrame(()=>{window.scrollTo({top:a[0],behavior:'instant'});view.scrollLeft=a[1];buttons[a[2]].focus({preventScroll:true});buttons[a[2]].classList.remove('peek')})}}catch{}
});
const menu=q('#menu'),links=q('#links');
function toggle(on){links.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'Close':'Menu'}
menu.onclick=()=>toggle(!links.classList.contains('open'));links.onclick=()=>toggle(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){reset();if(links.classList.contains('open')){toggle(false);menu.focus()}}});
q('#copy').onclick=async function(){try{await navigator.clipboard.writeText(q('[href^="mailto"]').textContent);this.textContent='Copied'}catch{this.textContent='Select the address to copy'}};
q('footer span').textContent=new Date().getFullYear();
const highlight=()=>{let active=[...document.querySelectorAll('section')].filter(s=>s.getBoundingClientRect().top<=innerHeight*.42).pop();if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=q('#contact');links.querySelectorAll('a').forEach(a=>{if(a.hash==='#'+active?.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})};
window.addEventListener('scroll',highlight,{passive:true});highlight();

