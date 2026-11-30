/* Content follows the reference video's clipped height expansion/contraction. */
(function(){const running=new WeakMap();
function toggle(panel,force){
 const summary=panel.querySelector('summary'),previous=running.get(panel),expanded=force??!(previous?previous.expanded:panel.open),start=panel.getBoundingClientRect().height;
 const pid=panel.closest('.pdp-page')?.dataset.product,title=summary.querySelector('span')?.textContent.trim(),P=VuoriApp.PDP;
 if(pid&&title){P.accordionStates??={};P.accordionStates[pid]??={};P.accordionStates[pid][title]=expanded;if(title==='商品信息'){P.infoAutoHandled??={};P.infoAutoHandled[pid]=true;}}
 const artwork=panel.querySelector('.pdp3231-information'),wasExpanded=previous?previous.expanded:panel.open;
 const opacity=previous?.imageAnimation&&artwork?parseFloat(getComputedStyle(artwork).opacity):(expanded&&!wasExpanded?0:1);
 previous?.imageAnimation?.cancel();previous?.animation.cancel();panel.open=true;panel.dataset.expanded=String(expanded);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){panel.open=expanded;panel.style.height='';panel.style.overflow='';delete panel.dataset.expanded;running.delete(panel);return;}
 panel.style.height='auto';const end=expanded?panel.getBoundingClientRect().height:summary.getBoundingClientRect().height+parseFloat(getComputedStyle(panel).borderTopWidth)+parseFloat(getComputedStyle(panel).borderBottomWidth);panel.style.height=start+'px';panel.style.overflow='hidden';
 // Longer content gets more travel time, with gentle acceleration and deceleration.
 const duration=Math.round(Math.min(720,420+Math.sqrt(Math.abs(end-start))*4)*(expanded?1:.9));
 const animation=panel.animate([{height:start+'px'},{height:end+'px'}],{duration,easing:'cubic-bezier(.37,0,.63,1)',fill:'forwards'});
 const imageAnimation=artwork&&(!expanded||!wasExpanded||previous?.imageAnimation)?artwork.animate([{opacity},{opacity:expanded?1:0}],{duration:Math.round(duration*.85),delay:expanded?40:0,easing:'cubic-bezier(.25,.1,.25,1)',fill:'both'}):null;
 imageAnimation?.finished.catch(()=>{});
 running.set(panel,{animation,expanded,imageAnimation});
 animation.finished.then(()=>{if(running.get(panel)?.animation!==animation)return;panel.open=expanded;panel.style.height='';panel.style.overflow='';delete panel.dataset.expanded;running.delete(panel);animation.cancel();imageAnimation?.cancel();}).catch(()=>{});
}
VuoriApp.PDP.setAccordionOpen=(panel,open)=>toggle(panel,open);
document.addEventListener('click',event=>{const summary=event.target.closest('.pdp-accordion>summary');if(!summary||event.target.closest('button,a,input'))return;event.preventDefault();toggle(summary.parentElement);});
})();
