/* Full-page product image viewer · Figma 3208:30725. */
(function(){const A=VuoriApp;let dialog,ctx,origin,afterClose,scale=1,tx=0,ty=0,drag,pinch;const pointers=new Map();
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function place(){if(!dialog?.open)return;const r=document.querySelector('.page').getBoundingClientRect();dialog.style.left=r.left+'px';dialog.style.top=r.top+'px';dialog.style.width=r.width+'px';dialog.style.height=r.height+'px';}
function transform(){const stage=dialog.querySelector('.piv-stage'),image=stage.querySelector('img');tx=clamp(tx,-stage.clientWidth*(scale-1)/2,stage.clientWidth*(scale-1)/2);ty=clamp(ty,-stage.clientHeight*(scale-1)/2,stage.clientHeight*(scale-1)/2);image.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`;stage.classList.toggle('is-zoomed',scale>1);}
function reset(){scale=1;tx=ty=0;pointers.clear();drag=pinch=null;}
function close(){if(!dialog?.open)return;
 const selected=ctx&&{pid:ctx.product.id,index:ctx.mediaIndices[ctx.index]};
 if(selected&&A.route.id==='U08'&&A.route.params.id===selected.pid){
  A.actions['pdp-media-index'](selected);
  A.PDP.media[selected.pid]=selected.index;
 }
 dialog.close();ctx=null;reset();
 const focus=origin?.isConnected?origin:document.querySelector('.pdp-media-open');
 focus?.focus({preventScroll:true});
}
function requestClose(next){afterClose=next;if(history.state?.pdpImageViewer){history.back();}else{close();afterClose=null;next?.();}}
function select(index){if(!ctx||index<0||index>=ctx.images.length)return;ctx.index=index;reset();const image=dialog.querySelector('.piv-stage>img');image.src=ctx.images[index];image.alt=`${ctx.product.cn||ctx.product.name}，第${index+1}张`;dialog.querySelector('.piv-count').textContent=`${index+1} / ${ctx.images.length}`;dialog.querySelector('.piv-progress').innerHTML=ctx.images.map((_,i)=>`<button type="button" ${A.attr('image-viewer-index',{index:i})} aria-label="第${i+1}张图片" aria-pressed="${i===index}"></button>`).join('');transform();if(A.route.id==='U08')A.actions['pdp-media-index']({pid:ctx.product.id,index:ctx.mediaIndices[index]});}
function ensure(){if(dialog)return;dialog=document.createElement('dialog');dialog.id='pdp-image-viewer';dialog.className='pdp-image-viewer3208';dialog.setAttribute('aria-label','商品大图预览');dialog.dataset.nodeId='3208:30725';document.body.append(dialog);
 dialog.addEventListener('cancel',event=>{event.preventDefault();requestClose();});
 dialog.addEventListener('keydown',event=>{if(!ctx)return;if(event.target.matches('.piv-stage')&&['Enter',' '].includes(event.key)){event.preventDefault();requestClose();return;}if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();if(event.key==='Home')select(0);else if(event.key==='End')select(ctx.images.length-1);else select(ctx.index+(event.key==='ArrowRight'?1:-1));}else if(['+','=','-','0'].includes(event.key)){event.preventDefault();scale=event.key==='0'?1:clamp(scale+(event.key==='-'?-.5:.5),1,3.5);transform();}});
 dialog.addEventListener('pointerdown',event=>{const stage=event.target.closest('.piv-stage');if(!stage||event.button!==0||event.target.closest('button'))return;pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});stage.setPointerCapture(event.pointerId);if(pointers.size===2){const[a,b]=[...pointers.values()];pinch={distance:Math.hypot(a.x-b.x,a.y-b.y),scale};drag=null;}else drag={x:event.clientX,y:event.clientY,tx,ty,moved:false};});
 dialog.addEventListener('pointermove',event=>{if(!pointers.has(event.pointerId))return;pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});if(pointers.size===2&&pinch){const[a,b]=[...pointers.values()];scale=clamp(pinch.scale*Math.hypot(a.x-b.x,a.y-b.y)/pinch.distance,1,3.5);transform();event.preventDefault();return;}if(!drag)return;const dx=event.clientX-drag.x,dy=event.clientY-drag.y;drag.moved ||= Math.hypot(dx,dy)>8;if(scale>1){tx=drag.tx+dx;ty=drag.ty+dy;transform();event.preventDefault();}});
 const end=event=>{if(!pointers.has(event.pointerId))return;const wasPinch=Boolean(pinch),d=drag;pointers.delete(event.pointerId);if(wasPinch){if(!pointers.size)pinch=null;drag=null;return;}drag=null;if(!d)return;const dx=event.clientX-d.x,dy=event.clientY-d.y;if(scale===1&&Math.abs(dx)>38&&Math.abs(dx)>Math.abs(dy)){select(ctx.index+(dx<0?1:-1));}else if(!d.moved){requestClose();}};
 dialog.addEventListener('pointerup',end);dialog.addEventListener('pointercancel',()=>{pointers.clear();drag=pinch=null;});
 dialog.addEventListener('error',event=>{if(event.target.matches('.piv-stage>img'))dialog.querySelector('.piv-error').hidden=false;},true);
}
A.actions['pdp-media']=(data,button)=>{
 const product=A.D.products.find(p=>p.id===(data.pid||A.route.params.id));if(!product)return;
 const config=A.PDP.productConfig(product),selection=A.PDP.select(product),media=config.media?.length?config.media:[{type:'image',src:'assets/'+product.image}];
 const first=config.colorImages?.[selection.color]||'assets/'+product.image,images=[],mediaIndices=[];
 media.forEach((item,i)=>{if(item.type==='video')return;const src=config.previewImages?.[i]||(i===0?first:item.src);if(src&&!images.includes(src)){images.push(src);mediaIndices.push(i);}});
 if(data.src&&!config.previewImages&&!images.includes(data.src)){images.unshift(data.src);mediaIndices.unshift(0);}if(!images.length)return;
 if(A.PDP.host?.previewImages){A.PDP.host.previewImages({urls:images,current:data.src||images[0]});return;}
 ensure();dialog.dataset.nodeId=config.previewSource||'3208:30725';origin=button||document.activeElement;ctx={product,images,mediaIndices,index:config.previewImages?Math.max(0,media.findIndex(item=>item.src===data.src)):Math.max(0,images.indexOf(data.src))};
 const back='image-viewer-close';dialog.innerHTML=`<header class="piv-header">${A.ECNavigation.status('light','Keyword')}${A.ECNavigation.row({kind:'Keyword',theme:'light',back})}</header><div class="piv-stage" tabindex="0" role="group" aria-label="商品大图，点击图片退出，左右滑动切换，双指缩放"><img draggable="false" alt=""><button class="piv-error" ${A.attr('image-viewer-retry')} hidden>图片暂未加载，点击重试</button><span class="piv-count" role="status"></span></div><div class="piv-actions">${product.presale?`<button class="ux-btn" ${A.attr('image-viewer-shop',{intent:'presale'})}>立即付定金</button>`:`<button class="ux-btn outline" ${A.attr('image-viewer-shop',{intent:'add'})}>加入购物袋</button><button class="ux-btn" ${A.attr('image-viewer-shop',{intent:'buy'})}>立即购买</button>`}</div><div class="piv-progress" role="group" aria-label="切换商品图片"></div>`;
 history.pushState({...history.state,pdpImageViewer:true},'',location.href);dialog.showModal();place();select(ctx.index);dialog.querySelector('.piv-stage').focus({preventScroll:true});
};
A.actions['image-viewer-close']=()=>requestClose();
A.actions['image-viewer-index']=data=>select(Number(data.index));
A.actions['image-viewer-retry']=()=>{dialog.querySelector('.piv-error').hidden=true;dialog.querySelector('.piv-stage>img').src=ctx.images[ctx.index];};
A.actions['image-viewer-shop']=data=>{const pid=ctx?.product.id;if(pid)A.actions['pdp-open']({pid,intent:data.intent});};
window.addEventListener('popstate',()=>{if(!history.state?.pdpImageViewer&&dialog?.open){close();const next=afterClose;afterClose=null;if(next)setTimeout(next,0);}});
window.addEventListener('resize',place);
const render=A.render;A.render=function(...args){close();return render(...args);};
})();
