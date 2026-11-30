/* Store list 2894:16052. One information component for list and detail. */
(function(){const A=VuoriApp,D=A.D,e=A.esc,base='assets/stores2894/';
const sh=D.stores.find(s=>s.id==='sh');Object.assign(sh,{name:'上海国金店',address:'上海市浦东新区世纪大道 8 号 上海国金中心 L2-28 店铺',phone:'+86 21 5068 5529',hours:'10:00-22:00',days:'周一/周日',distance:'1.3km',nearest:true});
for(const s of [
 {id:'sh-grand-gateway',name:'上海港汇恒隆广场店',city:'上海',address:'上海市徐汇区虹桥路1号 港汇恒隆广场一层121-122号店铺',phone:'+86 21 5068 5529',hours:'10:00-22:00',days:'周一/周日',distance:'2.5km'},
 {id:'sh-plaza66',name:'上海恒隆店',city:'上海',address:'上海市静安区南京西路1266号 恒隆广场217店铺',phone:'+86 21 5068 5529',hours:'10:00-22:00',days:'周一/周日',distance:'5.2km'}
])if(!D.stores.some(x=>x.id===s.id))D.stores.push(s);
const icon=(name,cls='')=>`<span class="store-icon ${cls}"><img src="${base+name}.svg" alt=""></span>`;
const current=()=>D.stores.find(s=>s.id===A.q('id'))||D.stores[0];
const city=()=>A.q('city','上海');
const query=()=>A.q('query','');
const data=s=>({id:s.id});
function card(s,detail=false){return `<article class="store-info-card" data-store-id="${e(s.id)}"><div class="store-card-heading"><div class="store-title-group">${detail?`<h1>${e(s.name)}</h1>`:`<button class="store-name" ${A.attr('go',{route:'U38',params:JSON.stringify(data(s))})}>${e(s.name)}</button>`}${s.nearest?'<span class="store-nearest">距我最近</span>':''}</div><button type="button" class="store-distance" ${A.attr('store-map',data(s))} aria-label="导航至${e(s.name)}">${icon('img1')}${s.distance?`<span>${e(s.distance)}</span>`:''}</button></div><div class="store-card-body"><div class="store-info-line">${icon('imgFrame2134299228')}<p>${e(s.address)}</p></div><div class="store-card-bottom"><div class="store-hours-phone"><div class="store-info-line">${icon('imgFrame2134299229')}<p>${e(s.days||'周一至周日')} &nbsp;${e(s.hours)}</p></div><div class="store-info-line">${icon('imgDianhua1')}<button type="button" class="store-phone" ${A.attr('store-contact',data(s))}>${e(s.phone)}</button></div></div><button type="button" class="store-advisor" ${A.attr('store-advisor',data(s))}>专属顾问</button></div></div></article>`;}
A.storeInformation=card;
A.views.U37=()=>{const keyword=query().trim().toLocaleLowerCase(),stores=A.q('state')==='empty'?[]:D.stores.filter(s=>(city()==='全部'||s.city===city())&&(!keyword||[s.name,s.city,s.address].join(' ').toLocaleLowerCase().includes(keyword)));return `<div class="ux-page stores2894-page" data-source-node="2894:16052"><form class="store-search" data-form="store-search" role="search"><button type="button" class="store-city" ${A.attr('store-city')} aria-label="选择城市，当前${e(city())}"><span>${e(city())}</span>${icon('imgVector1170','store-chevron')}</button><img class="store-search-divider" src="${base}imgVector103.svg" alt=""><input type="search" name="storeQuery" value="${e(query())}" placeholder="请输入城市或门店名称" aria-label="城市或门店名称"><button type="submit" class="store-search-submit" aria-label="搜索门店">${icon('img8')}</button></form>${A.q('state')==='location-denied'?A.notice('定位未授权，你仍可手动选择城市。'):''}<div class="store-list">${stores.length?stores.map(s=>card(s)).join(''):A.empty('暂无相关门店','试试其他城市或门店名称。','store-search-reset',{},'查看全部门店','pin')}</div></div>`};
A.views.U38=()=>{const s=current();return `<div class="ux-page stores2894-page store-detail-page"><img class="ux-store-image" src="${e(s.image||'assets/store.webp.webp?v=20261130-pages')}" alt="${e(s.name)}"><div class="store-list">${card(s,true)}</div></div>`;};
const handle=A.handleForm;A.handleForm=async form=>{if(form.dataset.form==='store-search'){A.go('U37',{city:city(),query:form.elements.storeQuery.value.trim()},true);return;}return handle(form);};
A.actions['store-search-reset']=()=>A.go('U37',{city:'全部'},true);
A.actions['store-city']=()=>A.openSheet('选择城市',`<div class="ux-stack">${['全部',...new Set(D.stores.map(s=>s.city))].map(value=>`<button class="ux-listrow" ${A.attr('store-city-choose',{value})} aria-pressed="${city()===value}">${e(value)}</button>`).join('')}</div>`);
A.actions['store-city-choose']=d=>{A.closeSheet(true);A.go('U37',{city:d.value,query:query()},true);};
const store=d=>D.stores.find(s=>s.id===d.id)||current();
A.actions['store-map']=d=>{const s=store(d);A.openSheet('门店导航',`<h3>${e(s.name)}</h3><p class="ux-spaced">${e(s.address)}</p><p class="ux-note ux-spaced">当前为门店界面演示，未连接原生地图。</p>`);};
A.actions['store-contact']=d=>{const s=store(d);A.openSheet('联系门店',`<h3>${e(s.name)}</h3><p class="ux-spaced">${e(s.phone)}</p><p class="ux-note ux-spaced">当前预览不发起拨号。</p>`);};
A.actions['store-advisor']=d=>{const s=store(d);A.openSheet('专属顾问',`<h3>${e(s.name)}</h3><p class="ux-spaced">扫码或通过企业微信联系专属顾问。</p><div class="ux-code-demo" aria-label="非有效企微二维码的演示图"></div><p class="ux-note">演示顾问码，不可扫码添加。正式二维码由门店系统提供。</p>`);};
const page=D.pages.find(p=>p[0]==='U38');if(page)page[1]='门店详情';
})();
