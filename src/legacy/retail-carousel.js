(()=>{
 const root=document.getElementById('retailCarousel');
 if(!root)return;
 const slides=[...root.querySelectorAll('.retail-slide')];
 const dots=[...root.querySelectorAll('.retail-dots button')];
 const prev=document.getElementById('retailPrev');
 const next=document.getElementById('retailNext');
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const hoverAvailable=window.matchMedia('(hover: hover)').matches;
 const intervalMs=4500;
 let active=0,startX=null,timer=null;
 const show=(index)=>{
  active=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>{
   slide.classList.toggle('is-active',i===active);
   slide.setAttribute('aria-hidden',i===active?'false':'true');
  });
  dots.forEach((dot,i)=>{
   dot.classList.toggle('is-active',i===active);
   dot.setAttribute('aria-pressed',i===active?'true':'false');
  });
 };
 const stop=()=>{if(timer){clearInterval(timer);timer=null}};
 const start=()=>{
  if(reducedMotion||timer||document.hidden||(hoverAvailable&&root.matches(':hover'))||root.contains(document.activeElement))return;
  timer=setInterval(()=>show(active+1),intervalMs);
 };
 const navigate=(index)=>{show(index);stop();start()};
 prev.addEventListener('click',()=>navigate(active-1));
 next.addEventListener('click',()=>navigate(active+1));
 dots.forEach(dot=>dot.addEventListener('click',()=>navigate(Number(dot.dataset.slide))));
 root.addEventListener('keydown',ev=>{
  if(ev.key==='ArrowLeft'){ev.preventDefault();navigate(active-1)}
  if(ev.key==='ArrowRight'){ev.preventDefault();navigate(active+1)}
 });
 root.setAttribute('aria-roledescription','carousel');
 root.setAttribute('aria-label','Retail application screenshots');
 root.tabIndex=0;
 root.addEventListener('pointerenter',ev=>{if(ev.pointerType==='mouse')stop()});
 root.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse')start()});
 root.addEventListener('focusin',stop);
 root.addEventListener('focusout',()=>setTimeout(start,0));
 document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
 root.addEventListener('touchstart',ev=>{startX=ev.touches[0].clientX},{passive:true});
 root.addEventListener('touchend',ev=>{
  if(startX===null)return;
  const dx=ev.changedTouches[0].clientX-startX;startX=null;
  if(Math.abs(dx)>35)navigate(active+(dx<0?1:-1));
 },{passive:true});
 show(0);
 start();
})();
