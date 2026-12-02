/* Home entry · Figma 3408:22703 → 3409:23897. One entrance per app load. */
(function(){
 const A=VuoriApp,asset='assets/home-entry3408/';
 const timing={duration:2900,delay:100,expandedAt:900,hold:700,retractAt:1600,copyAt:2300,settledAt:2900};
 const entry=A.HomeEntry={timing,phase:'idle',events:[],played:false,finish:()=>finish()};
 let active=null;
 const page=()=>document.querySelector('.page');
 const main=()=>document.querySelector('#app-content');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function phase(value){entry.phase=value;entry.events.push({phase:value,at:performance.now()})}
 function finish(){
  if(active){active.abort.abort();active.animations.forEach(a=>a.cancel());active=null;}
  page()?.classList.remove('home-entry-pending','home-entry-running');
  const button=document.querySelector('.home-membership');
  if(button){button.dataset.phase='rest';button.querySelector('img').src=asset+'member-logo.svg';}
  if(entry.phase!=='rest')phase('rest');
 }
 function syncVisibility(){
  const button=document.querySelector('.home-membership'),scroll=main();
  const hero=scroll?.querySelector('.h344-kv');
  if(button){
   button.hidden=A.route.id!=='U01'||!!A.state.member||!scroll||!hero;
   const leaving=!!scroll&&scroll.scrollTop>=Math.max(0,(hero?.offsetHeight||scroll.clientHeight)-100);
   button.classList.toggle('is-leaving-first-screen',leaving);
   button.inert=leaving;
  }
 }
 const pause=(ms,signal)=>new Promise(resolve=>{const id=setTimeout(resolve,ms);signal.addEventListener('abort',()=>{clearTimeout(id);resolve()},{once:true})});
 async function play(button){
  const abort=new AbortController(),signal=abort.signal,scope=page(),animations=[];
  active={abort,animations};scope.classList.add('home-entry-pending','home-entry-running');button.dataset.phase='entering';phase('kv-only');
  const logo=button.querySelector('img');
  await Promise.all([logo.decode().catch(()=>{}),document.fonts.ready]);
  if(signal.aborted||A.route.id!=='U01'||!button.isConnected)return;
  await pause(timing.delay,signal);if(signal.aborted)return;
  const width=scope.clientWidth,wide=width-32,peak=width-16,dock=width-15.5-48,d=timing.duration;
  const animate=(element,frames,options={})=>{const a=element.animate(frames,{duration:d,fill:'both',...options});animations.push(a);return a};
  phase('expanding');
  animate(button,[
   {offset:0,left:'16px',right:'auto',width:'68px',height:'59px',backgroundColor:'rgb(90 90 90 / 60%)',boxShadow:'inset 0 0 0 0px rgb(0 0 0 / 0%)',borderRadius:'2px',backdropFilter:'blur(12.5px)',opacity:0,easing:'linear'},
   {offset:(57.5*1.5)/d,left:'16px',width:(68+(peak-68)*.105)+'px',height:'59px',backgroundColor:'rgb(90 90 90 / 60%)',boxShadow:'inset 0 0 0 0px rgb(0 0 0 / 0%)',borderRadius:'2px',backdropFilter:'blur(12.5px)',opacity:1},
   {offset:(546.756*1.5)/d,left:'16px',width:peak+'px',height:'59px',backgroundColor:'rgb(90 90 90 / 60%)',boxShadow:'inset 0 0 0 0px rgb(0 0 0 / 0%)',borderRadius:'2px',backdropFilter:'blur(12.5px)',opacity:1,easing:'ease-in-out'},
   {offset:timing.expandedAt/d,left:'16px',width:wide+'px',height:'59px',backgroundColor:'rgb(90 90 90 / 60%)',boxShadow:'inset 0 0 0 0px rgb(0 0 0 / 0%)',borderRadius:'2px',backdropFilter:'blur(12.5px)',opacity:1},
   {offset:timing.retractAt/d,left:'16px',width:wide+'px',height:'59px',backgroundColor:'rgb(90 90 90 / 60%)',boxShadow:'inset 0 0 0 0px rgb(0 0 0 / 0%)',borderRadius:'2px',backdropFilter:'blur(12.5px)',opacity:1,easing:'ease-in-out'},
   {offset:(timing.retractAt+1000.011)/d,left:(dock-20)+'px',width:'68px',height:'48px',backgroundColor:'rgb(90 90 90 / 80%)',boxShadow:'inset 0 0 0 .5px rgb(0 0 0 / 12%)',borderRadius:'24px',backdropFilter:'blur(2px)',opacity:1,easing:'ease-in-out'},
   {offset:1,left:dock+'px',width:'48px',height:'48px',backgroundColor:'rgb(90 90 90 / 80%)',boxShadow:'inset 0 0 0 .5px rgb(0 0 0 / 12%)',borderRadius:'24px',backdropFilter:'blur(2px)',opacity:1}
  ]);
  animate(button.querySelector('.home-membership-logo'),[
   {offset:0,transform:'rotate(0rad)',right:'16px',easing:'cubic-bezier(.5,0,.5,1)'},
   {offset:(546.756*1.5)/d,transform:'rotate(6.170341rad)',right:'16px'},
   {offset:timing.expandedAt/d,transform:'rotate(6.170341rad)',right:'16px'},
   {offset:timing.retractAt/d,transform:'rotate(6.170341rad)',right:'16px',easing:'cubic-bezier(.5,0,.5,1)'},
   {offset:(timing.retractAt+1000.011)/d,transform:'rotate(0rad)',right:'16px'},
   {offset:1,transform:'rotate(0rad)',right:'6.5px'}
  ]);
  animate(button.querySelector('.home-membership-copy'),[
   {offset:0,width:'1.206px',opacity:0,easing:'step-end'},
   {offset:(546.756*1.5)/d,width:'161px',opacity:1},
   {offset:timing.expandedAt/d,width:'161px',opacity:1},
   {offset:timing.retractAt/d,width:'161px',opacity:1,easing:'ease-in-out'},
   {offset:(timing.retractAt+679)/d,width:'0px',opacity:0},{offset:1,width:'0px',opacity:0}
  ]);
  await pause(timing.expandedAt,signal);if(signal.aborted)return;phase('expanded');
  await pause(timing.hold,signal);if(signal.aborted)return;phase('retracting');
  await pause(timing.copyAt-timing.retractAt,signal);if(signal.aborted)return;
  scope.classList.remove('home-entry-pending');phase('revealing');
  await pause(timing.duration-timing.copyAt,signal);if(signal.aborted)return;
  finish();syncVisibility();
 }
 document.addEventListener('scroll',event=>{if(event.target!==main())return;if(active&&event.target.scrollTop>24)finish();syncVisibility()},true);
 window.addEventListener('resize',()=>{if(active)finish();syncVisibility()});
 reduced.addEventListener('change',()=>{if(reduced.matches)finish()});
 A.actions['home-join']=()=>A.startDemoAuth('U30');
 const render=A.render;
 A.render=function(...args){
  if(active)finish();render(...args);
  const root=page(),home=A.route.id==='U01';
  if(!home){root?.classList.remove('home-entry-pending','home-entry-running');root?.querySelector('.home-membership')?.remove();return;}
  const member=A.state.member;
  let button=root.querySelector(':scope>.home-membership');
  if(member){button?.remove();entry.played=true;return;}
  if(!button){
   button=document.createElement('button');button.type='button';button.className='home-membership';button.dataset.ux='home-join';button.dataset.nodeId='3408:23871';button.setAttribute('aria-label','立即入会');button.dataset.phase='rest';
   button.innerHTML=`<span class="home-membership-copy"><span class="home-membership-login">登录</span><span class="home-membership-or">或</span><span class="home-membership-login">注册</span> VUORI会员</span><span class="home-membership-logo"><img src="${asset}member-logo.svg" alt="" width="35" height="35"></span>`;
   root.append(button);
  }
  syncVisibility();
  if(!entry.played){entry.played=true;if(!reduced.matches&&!document.body.classList.contains('export-mode')&&main().scrollTop<120){button.querySelector('img').src=asset+'banner-logo.svg';play(button);}else finish();}
 };
})();
