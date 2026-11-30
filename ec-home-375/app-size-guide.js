/* Size guide · Figma 3170:25859 / 3171:25949. */
(function(){
 const A=VuoriApp;
 const genders={women:{label:'女士',node:'3170:25859',width:330.556,height:367.174},men:{label:'男士',node:'3171:25949',width:330.192,height:273.467}};
 function markup(key){const g=genders[key];return `<section class="size-guide3170" data-node-id="${g.node}" data-gender="${key}" aria-label="${g.label}尺码指南">
  <button type="button" class="size-guide-grabber" ${A.attr('close-sheet')} aria-label="关闭尺码指南"><i></i></button>
  <div class="size-guide-heading"><h2>尺寸表 <small>厘米/公斤</small></h2><div class="size-guide-tabs" role="group" aria-label="选择尺码指南性别">${Object.entries(genders).map(([id,v])=>`<button type="button" ${A.attr('size-guide-gender',{gender:id})} aria-pressed="${id===key}">${v.label}</button>`).join('')}</div></div>
  <img class="size-guide-chart" src="assets/size-guide3170/${key}.png.webp?v=20261130-pages" width="${g.width}" height="${g.height}" alt="${g.label}上装与下装尺码表，单位厘米和公斤">
  <p class="size-guide-note">尺码表仅供参考，请根据个人身形选择合适的尺码，如需帮助请联系客服</p>
 </section>`;}
 function reportMarkup(){return `<section class="size-guide3239" data-node-id="3239:37172" aria-label="尺码指南与试穿报告"><button type="button" class="size-guide-grabber" ${A.attr('close-sheet')} aria-label="关闭尺码指南"><i></i></button><h2>尺码指南 <small>厘米/公斤</small></h2><div class="size-report-crop size-report-table"><img src="assets/size-guide3239/report-latest1126.png.webp?v=20261130-pages" alt="尺码指南：XXS至XXL胸围与中国尺码"></div><h2>试穿报告</h2><div class="size-report-crop size-report-fit"><img src="assets/size-guide3239/report-latest1126.png.webp?v=20261130-pages" alt="试穿报告：身高150至175厘米、体重40至75公斤对应尺码参考"></div><div class="size-report-crop size-report-tips"><img src="assets/size-guide3239/report-latest1126.png.webp?v=20261130-pages" alt="尺码选购贴士：尺码仅供参考，可联系顾问选择合适的尺码"></div></section>`;}
 function open(data={}){
  const pid=data.pid||A.PDP?.modal?.pid||A.route.params.id;
  const product=A.D.products.find(p=>p.id===pid);
  const key=data.gender==='men'||product?.gender==='男士'?'men':'women';
  A.openSheet('尺码指南',product?.pdpConfig?.sizeGuideReport?reportMarkup():markup(key),true);
 }
 A.actions['pdp-guide']=open;
 A.actions['size-guide']=open;
 A.actions['size-guide-gender']=({gender})=>{
  const section=document.querySelector('#ux-sheet .size-guide3170');
  if(!section||!genders[gender])return;
  section.outerHTML=markup(gender);
  A.positionSheet(document.querySelector('#ux-sheet'));
  document.querySelector(`#ux-sheet [data-gender="${gender}"][aria-pressed]`)?.focus({preventScroll:true});
 };
 A.SizeGuide={open};
})();
