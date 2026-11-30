/* First visit: collapsed panels, then reveal product information once on scroll. */
(function(){const A=VuoriApp,P=A.PDP;let activeProduct=null,frame=0,lastTop=0;
function reveal(){frame=0;if(A.route.id!=='U08')return;const m=document.querySelector('#app-content'),pid=A.route.params.id,p=A.D.products.find(p=>p.id===pid);if(!m||!p?.pdpConfig?.autoExpandInfo)return;
 const top=m.scrollTop,down=top>lastTop;lastTop=top;if(!down||top<=0||P.infoAutoHandled?.[pid]||document.querySelector('dialog[open]'))return;
 const panel=[...m.querySelectorAll('.pdp-accordion')].find(el=>el.querySelector('summary>span')?.textContent.trim()==='商品信息');if(!panel)return;
 const summary=panel.querySelector('summary'),r=summary.getBoundingClientRect(),mr=m.getBoundingClientRect(),footer=m.querySelector('.pdp-bottom')?.getBoundingClientRect(),visibleBottom=Math.min(mr.bottom,footer?.top??mr.bottom),trigger=mr.top+(visibleBottom-mr.top)*.65;
 if(r.top+r.height/2<=trigger&&r.bottom>mr.top){P.infoAutoHandled??={};P.infoAutoHandled[pid]=true;if(!panel.open)P.setAccordionOpen(panel,true);}
}
const render=A.render;A.render=function(...args){const next=A.parse(),pid=next.id==='U08'?next.params.id:null;if(pid!==activeProduct){if(pid){P.accordionStates??={};P.accordionStates[pid]={};P.infoAutoHandled??={};P.infoAutoHandled[pid]=false;}activeProduct=pid;}render(...args);lastTop=document.querySelector('#app-content')?.scrollTop||0;};
document.addEventListener('scroll',event=>{if(event.target.id==='app-content'&&!frame)frame=requestAnimationFrame(reveal);},true);
})();
