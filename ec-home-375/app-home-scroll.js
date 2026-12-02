/* Home scroll controls: second-screen support and back-to-top, idle tab bar. */
(function(){
 const A=VuoriApp;
 A.backTopIcon='<img src="assets/back-top3504/arrow.svg" alt="">';
 let idleTimer,revealTimer,lastTop=0,active=false;
 const main=()=>document.querySelector('#app-content');
 const page=()=>document.querySelector('.page');
 function restoreTabs(){
  page()?.classList.remove('home-tabs-scrolling');
  const nav=document.querySelector('#app-nav');
  if(nav?.dataset.scrollHidden==='1'){nav.removeAttribute('inert');delete nav.dataset.scrollHidden;}
 }
 function syncTop(){
  const scroll=main(),hero=scroll?.querySelector('.h344-kv');
  const membership=page()?.querySelector('.home-membership');
  const waitingForMembership=membership&&!membership.hidden&&Number(getComputedStyle(membership).opacity)>0;
  const secondScreen=active&&scroll&&scroll.scrollTop>=(hero?.offsetHeight||scroll.clientHeight);
  const hidden=!secondScreen||waitingForMembership;
  if(secondScreen&&waitingForMembership&&!revealTimer)revealTimer=setTimeout(()=>{revealTimer=null;syncTop()},420);
  if(!secondScreen){clearTimeout(revealTimer);revealTimer=null;}
  page()?.querySelectorAll('.home-back-top,.home-scroll-support').forEach(button=>button.hidden=hidden);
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
  if(!next){clearTimeout(idleTimer);restoreTabs();page()?.querySelectorAll('.home-back-top,.home-scroll-support').forEach(button=>button.remove());}
  if(next&&!page().querySelector('.home-back-top')){
   const button=document.createElement('button');
   button.type='button';button.className='home-back-top';button.dataset.nodeId='3605:26873';button.dataset.ux='home-back-top';button.setAttribute('aria-label','返回顶部');
   button.innerHTML='<img src="assets/home-scroll3605/back-top.svg" alt="">';
   page().append(button);
  }
  if(next&&!page().querySelector('.home-scroll-support')){
   const button=document.createElement('button');
   button.type='button';button.className='home-scroll-support';button.dataset.nodeId='3631:27154';button.dataset.ux='support';button.setAttribute('aria-label','联系客服');
   button.innerHTML='<img src="assets/home-scroll3605/support.svg" alt="">';
   page().append(button);
  }
  active=next;lastTop=main()?.scrollTop||0;syncTop();
 };
 document.addEventListener('scroll',onScroll,true);
 document.addEventListener('scrollend',event=>{if(active&&event.target===main()){clearTimeout(idleTimer);idleTimer=setTimeout(restoreTabs,700);syncTop();}},true);
 window.addEventListener('resize',syncTop);
})();
