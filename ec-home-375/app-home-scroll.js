/* Home scroll controls: support left, back-to-top right, idle tab bar. */
(function(){
 const A=VuoriApp;
 A.backTopIcon='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20V4M5.5 10.5 12 4l6.5 6.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 let idleTimer,lastTop=0,active=false;
 const main=()=>document.querySelector('#app-content');
 const page=()=>document.querySelector('.page');
 function restoreTabs(){
  page()?.classList.remove('home-tabs-scrolling');
  const nav=document.querySelector('#app-nav');
  if(nav?.dataset.scrollHidden==='1'){nav.removeAttribute('inert');delete nav.dataset.scrollHidden;}
 }
 function syncTop(){
  const scroll=main(),button=document.querySelector('.home-back-top');
  if(button)button.hidden=!active||!scroll||scroll.scrollTop<scroll.clientHeight;
 }
 function onScroll(event){
  if(!active||event.target!==main())return;
  const top=event.target.scrollTop;
  syncTop();
  if(Math.abs(top-lastTop)>1){
   page().classList.add('home-tabs-scrolling');
   const nav=document.querySelector('#app-nav');
   nav.setAttribute('inert','');nav.dataset.scrollHidden='1';
   clearTimeout(idleTimer);idleTimer=setTimeout(restoreTabs,700);
  }
  lastTop=top;
 }
 A.actions['home-back-top']=()=>{
  if(!active)return;
  main()?.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 const render=A.render;
 A.render=function(...args){
  render(...args);
  const next=A.route.id==='U01';
  if(!next){clearTimeout(idleTimer);restoreTabs();page()?.querySelector('.home-back-top')?.remove();}
  if(next&&!page().querySelector('.home-back-top')){
   const button=document.createElement('button');
   button.type='button';button.className='home-back-top';button.dataset.ux='home-back-top';button.setAttribute('aria-label','返回顶部');
   button.innerHTML=A.backTopIcon;
   page().append(button);
  }
  active=next;lastTop=main()?.scrollTop||0;syncTop();
 };
 document.addEventListener('scroll',onScroll,true);
 document.addEventListener('scrollend',event=>{if(active&&event.target===main()){clearTimeout(idleTimer);idleTimer=setTimeout(restoreTabs,700);syncTop();}},true);
 window.addEventListener('resize',syncTop);
})();
