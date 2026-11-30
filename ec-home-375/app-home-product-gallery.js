/* Configured popular product images support native touch scrolling and mouse dragging. */
(function(){
const A=window.VuoriApp;
A.homeProductImages=p=>{
 const configured=Array.isArray(p.images)?p.images:Array.isArray(p.gallery)?p.gallery:[];
 return [...new Set([p.image,...configured].map(v=>typeof v==='string'?v:v?.src||v?.image).filter(Boolean).map(src=>/^(assets\/|https?:|data:|blob:)/.test(src)?src:'assets/'+src))];
};
let drag=null,suppress=null;
document.addEventListener('pointerdown',event=>{const el=event.target.closest('.h344-product-gallery');if(!el||event.button!==0)return;suppress=null;drag={el,x:event.clientX,y:event.clientY,left:el.scrollLeft,id:event.pointerId,moved:false,mouse:event.pointerType==='mouse'};});
document.addEventListener('pointermove',event=>{if(!drag||event.pointerId!==drag.id)return;const dx=event.clientX-drag.x,dy=event.clientY-drag.y;if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy))drag.moved=true;if(drag.mouse&&drag.moved){drag.el.setPointerCapture(event.pointerId);drag.el.style.scrollSnapType='none';drag.el.scrollLeft=drag.left-dx;event.preventDefault();}},{passive:false});
function finish(event){if(!drag||drag.id!==event.pointerId)return;const d=drag;drag=null;d.el.style.scrollSnapType='';if(d.moved){suppress=d.el;if(d.mouse){const width=d.el.clientWidth;d.el.scrollTo({left:Math.round(d.el.scrollLeft/width)*width,behavior:'instant'});}}}
document.addEventListener('pointerup',finish);document.addEventListener('pointercancel',finish);
document.addEventListener('click',event=>{if(suppress&&suppress.contains(event.target)){event.preventDefault();event.stopImmediatePropagation();suppress=null;}},true);
document.addEventListener('keydown',event=>{if(!event.target.matches('.h344-product-gallery')||!['ArrowLeft','ArrowRight'].includes(event.key))return;event.preventDefault();event.target.scrollBy({left:(event.key==='ArrowRight'?1:-1)*event.target.clientWidth,behavior:'instant'});});
})();
