/* Figma 3315:13060 — guest membership entry, original looping GIF. */
(function(){
 const A=VuoriApp;
 function syncVisibility(){
  const button=document.querySelector('.home-membership');
  const main=document.querySelector('#app-content');
  if(button)button.hidden=A.route.id!=='U01'||!!A.state.member||!main||main.scrollTop>=main.clientHeight;
 }
 document.addEventListener('scroll',event=>{if(event.target.id==='app-content')syncVisibility()},true);
 window.addEventListener('resize',syncVisibility);
 A.actions['home-join']=()=>A.startDemoAuth('U30');
 const render=A.render;
 A.render=function(...args){
  render(...args);
  const page=document.querySelector('.page');
  const visible=A.route.id==='U01'&&!A.state.member;
  if(!visible){page?.querySelector('.home-membership')?.remove();return;}
  if(!page.querySelector('.home-membership')){
   const button=document.createElement('button');
   button.type='button';button.className='home-membership';button.dataset.ux='home-join';
   button.setAttribute('aria-label','立即入会');button.dataset.nodeId='3316:26247';
   button.innerHTML='<span class="home-membership-icon"><img src="assets/membership3315/join-original.gif" alt="" width="512" height="512"></span><span>立即入会</span>';
   page.append(button);
  }
  syncVisibility();
 };
})();
