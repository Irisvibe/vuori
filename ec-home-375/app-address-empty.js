/* Address management empty state · Figma 2894:20470. */
(function(){
 const A=VuoriApp,base='assets/address-empty2894/',image=(n,cls='')=>`<img class="${cls}" src="${base+n}.svg" alt="">`;
 const original=A.views.U11;
 A.views.U11=()=>{
  const html=original();
  if(!html.includes('class="address-empty"')){
   if(!html.includes('class="ux-page address-management"'))return html;
   const choose=A.q('choose')==='1',selected=A.checkoutAddressChoice();
   const add=`<button type="button" class="ux-btn ${choose?'outline':''}" ${A.attr('address-form')}>添加新地址</button>`;
   return html.replace('ux-page address-management','ux-page address-management address-filled-design').replace(/<button class="ux-btn [^"]*address-primary[^"]*"[^>]*>添加新地址<\/button>/,'').replace(/<div class="ux-bottom address-select-footer">[\s\S]*?<\/div>/,'').replace(/<\/div>$/,`<div class="address-filled-footer">${add}${choose?`<button type="button" class="ux-btn" ${A.attr('address-choose',{id:selected?.id||''})} ${selected?'':'disabled'}>确认选择</button>`:''}</div></div>`);
  }
  return `<div class="ux-page address-management address-empty-design" data-node-id="2894:20470">
   <div class="address-page-heading"><h1>地址管理</h1><button type="button" class="address-link" ${A.attr('address-wechat')}>授权微信地址</button></div>
   <div class="address-empty-content" role="status"><div class="address-empty-symbol" aria-hidden="true">${image('imgEllipse1661','address-empty-ring')}${image('imgGroup','address-empty-pin')}</div><p>您还没有添加地址</p></div>
   <div class="address-empty-footer"><button type="button" class="ux-btn" ${A.attr('address-form')}>添加新地址</button></div>
  </div>`;
 };
 const render=A.render;
 A.render=function(...args){
  render(...args);
  const active=Boolean(document.querySelector('.address-empty-design'));
  const filled=Boolean(document.querySelector('.address-filled-design'));
  document.body.classList.toggle('address-empty-mode',active);
  document.body.classList.toggle('address-filled-mode',filled);
  if(filled){
   const im=n=>`<img src="assets/address-filled2894/${n}.svg" alt="">`;
   document.querySelector('#app-header').innerHTML=`<div class="address-empty-nav"><button type="button" ${A.attr('back')} aria-label="返回">${im('img')}</button><i></i><button type="button" ${A.attr('root',{route:'U01'})} aria-label="首页">${im('imgVector')}</button></div>${im('imgGroup')}<div class="address-empty-menu" aria-label="微信小程序菜单"><span>${im('imgIcon6')}</span><i></i><span>${im('imgIcon7')}</span></div>`;
   document.querySelector('.system').innerHTML=`<span class="time">9:41</span><span class="checkout-system-icons address-source-status">${[[0,1],[2,3],[4,5]].map(([mask,icon],i)=>`<span class="address-status-icon status-${i}"><span class="status-mask">${im('imgIcon'+icon)}</span></span>`).join('')}</span>`;
  }
  if(!active)return;
  document.querySelector('#app-header').innerHTML=`<div class="address-empty-nav"><button type="button" ${A.attr('back')} aria-label="返回">${image('imgEA')}</button><i></i><button type="button" ${A.attr('root',{route:'U01'})} aria-label="首页">${image('imgImage')}</button></div><div class="address-empty-menu" aria-label="微信小程序菜单"><span>${image('imgIcon6')}</span><i></i><span>${image('imgIcon7')}</span></div>`;
  document.querySelector('.system').innerHTML=`<span class="time">9:41</span><span class="checkout-system-icons address-source-status">${[[0,1],[2,3],[4,5]].map(([mask,icon],i)=>`<span class="address-status-icon status-${i}"><span class="status-mask">${image('imgIcon'+icon)}</span></span>`).join('')}</span>`;
 };
})();
