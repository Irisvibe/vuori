/* Bundle SKU selections are isolated from PDP/individual quick-buy selections. */
(function(){
const A=window.VuoriApp,S=A.state,H=A.actions,e=A.esc;
let draft=null;
const available=(p,row,size)=>!p.retired&&p.price!=null&&A.skuStock(p,row.color,size)>0;
function renderItem(row,index){
 const product=A.product(row.pid);
 const colors=product.colors.map(([name,tone],color)=>`
  <button type="button" style="--tone:${e(tone)}" ${A.attr('ob-color',{index,color})}
   aria-label="${e(name)}" aria-pressed="${row.color===color}" ${row.selected?'':'disabled'}><i></i></button>`).join('');
 const sizes=product.sizes.map(size=>`
  <button type="button" ${A.attr('ob-size',{index,size})} aria-pressed="${row.size===size}"
   ${row.selected&&available(product,row,size)?'':'disabled'}>${e(size)}</button>`).join('');

 return `<article class="ob-item">
  <div class="ob-summary">
   <button type="button" class="ob-check" ${A.attr('ob-toggle',{index})} aria-pressed="${row.selected}"
    aria-label="${row.selected?'不选':'选中'}${e(product.cn)}"></button>
   <img src="assets/${e(product.image)}" alt="${e(product.cn)}">
   <div><h3>${e(product.cn)}</h3>${A.productPrice(product.price,product.compareAtPrice)}</div>
  </div>
  <div class="ob-options">
   <p class="ob-color-label">颜色：<span>${e(product.colors[row.color][0])}</span></p>
   <div class="ob-colors" role="group" aria-label="${e(product.cn)}颜色">${colors}</div>
   <div class="ob-size-heading">
    <p>尺码：<span>${e(row.size||'请选择')}</span></p>
    <button type="button" ${A.attr('ob-guide',{index})}>尺码指南</button>
   </div>
   <div class="ob-sizes vui-size-targets" role="group" aria-label="${e(product.cn)}尺码">${sizes}</div>
  </div>
 </article>`;
}

function draw(focus){
 const dialog=document.querySelector('#ux-sheet');
 const scroll=dialog.querySelector('.ob-items')?.scrollTop||0;
 const selected=draft.rows.filter(row=>row.selected);
 const ready=selected.length>0&&selected.every(row=>row.size&&available(A.product(row.pid),row,row.size));
 const total=selected.reduce((sum,row)=>sum+(A.product(row.pid).price||0),0);
 const status=draft.error||(!selected.length?'请至少选择一件单品':!ready?'请为每件选中单品选择尺码':'');

 A.openSheet('搭配一键加购',`<div class="ob-panel" data-component="outfit-bundle" data-node-id="2243:27796">
  ${window.VuoriQuickBuy.renderClose(()=>A.attr('close-sheet'),'assets/plp-filter-close.svg')}
  <div class="ob-items">${draft.rows.map(renderItem).join('')}</div>
  <div class="ob-footer">
   <p class="ob-error" role="status" aria-live="polite">${e(status)}</p>
   <div class="ob-total"><span>已选 ${selected.length} 件</span><strong>合计 ${A.money(total)}</strong></div>
   <button type="button" class="ob-submit" ${A.attr('ob-submit')} ${ready?'':'disabled'}>确认加购（${selected.length}）</button>
  </div>
 </div>`);
 dialog.querySelector('.ob-items').scrollTop=scroll;
 if(focus)dialog.querySelector(focus)?.focus({preventScroll:true});
}
H['outfit-bundle']=()=>{draft={rows:[...new Set(A.currentOutfitIds())].map(pid=>({pid,color:S.cardColors[pid]||0,size:'',selected:true})),error:''};draw()};
H['ob-toggle']=d=>{const r=draft?.rows[Number(d.index)];if(!r)return;r.selected=!r.selected;draft.error='';draw(`[data-ux="ob-toggle"][data-index="${d.index}"]`)};
H['ob-color']=d=>{const r=draft?.rows[Number(d.index)];if(!r)return;r.color=Number(d.color);if(r.size&&!available(A.product(r.pid),r,r.size))r.size='';draft.error='';draw(`[data-ux="ob-color"][data-index="${d.index}"][data-color="${d.color}"]`)};
H['ob-size']=d=>{const r=draft?.rows[Number(d.index)];if(!r||!available(A.product(r.pid),r,d.size))return;r.size=d.size;draft.error='';draw(`[data-ux="ob-size"][data-index="${d.index}"][data-size="${d.size}"]`)};
H['ob-guide']=d=>{const r=draft?.rows[Number(d.index)];if(r)H['pdp-guide']?H['pdp-guide']({pid:r.pid}):H['size-guide']()};
H['ob-submit']=()=>{
 if(!draft||draft.busy)return;
 const rows=draft.rows.filter(r=>r.selected);if(!rows.length)return;
 const next=structuredClone(S.bag);
 for(const r of rows){const p=A.product(r.pid);if(!r.size||!available(p,r,r.size)){draft.error='部分规格暂不可购，请重新选择尺码。';draw();return}
 const same=next.find(x=>x.pid===r.pid&&x.color===r.color&&x.size===r.size&&Object.keys(x.extra||{}).length===0);
 if((same?.qty||0)+1>A.skuStock(p,r.color,r.size)){draft.error=e(p.cn)+'的购物袋数量已达到库存上限，请调整规格。';draw();return}
 if(same)same.qty++;else next.push({pid:r.pid,color:r.color,size:r.size,qty:1,price:p.price,selected:true,extra:{}});
 }
 if(A.q('state')==='add-error'&&!draft.retried){draft.retried=true;draft.error='加购未完成，请重试。已保留所有选择。';draw();return}
 draft.busy=true;S.bag=next;A.save();A.track('outfit_bundle_add_success',{items:rows.map(r=>({pid:r.pid,size:r.size,color:r.color}))});const count=rows.length;A.closeSheet(true);A.render(false);A.toast(`已将 ${count} 件单品加入购物袋 · 本地演示`);draft=null;
};
})();
