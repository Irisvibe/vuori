/* China PDP: local demo service + injectable host adapters. No platform success is inferred. */
(function(){
const A=window.VuoriApp,S=A.state,H=A.actions,e=A.esc,Q=window.VuoriQuickBuy;
const P=A.PDP={selections:{},media:{},reviews:{},busy:false,modal:null,attempts:{},checkout:null,liked:new Set(),reviewState:'ready',host:window.VuoriPDPHost||null};
try{P.liked=new Set(JSON.parse(localStorage.getItem('vuori-pdp-likes')||'[]'))}catch{}
const newIcons={imgUnion:'3101-13745-imgUnion.svg',imgUnion1:'3101-13745-imgUnion1.svg',imgGroup:'3101-13867-imgGroup.svg',imgIcon6:'3101-13867-imgIcon.svg',imgIcon7:'3101-13867-imgIcon1.svg',imgIcon8:'3101-13745-imgIcon.svg',imgGroup8:'3101-13953-imgGroup.svg',imgIcon:'3101-13926-imgIcon.svg'};for(let i=1;i<=7;i++)newIcons['imgGroup'+i]='3101-13867-imgGroup'+i+'.svg';
const figmaAsset=(key,ext='svg')=>newIcons[key]?'assets/pdp3101/'+newIcons[key]:'assets/pdp1590-latest/'+key+'.'+ext;
const figmaImage=key=>figmaAsset(key,'png.webp');
const figmaIcon=(key,cls='')=>`<img class="pdp-source-icon ${cls}" src="${figmaAsset(key)}" alt="">`;
const attr=(a,d={})=>A.attr('pdp-'+a,d),img=p=>p.id==='h344-pop-4'?figmaImage('imgImage'):'assets/'+p.image,mode=()=>A.q('state','normal');
P.systemHTML=document.querySelector('.system')?.innerHTML||'';
const pdpHeaderIcon=(file,assetRoot='pdp2075')=>`<img class="pdp-source-icon" src="assets/${assetRoot}/${file}" alt="">`;
A.decorateShopHeader=({assetRoot='pdp2075',searchIcon='bag2075/header-search.svg',searchHint='摇粒绒外套',assets={}}={})=>{
 const system=A.$('.system'),header=A.$('#app-header');
 const headerIcon=(file,root=assetRoot)=>assets[file]?`<img class="pdp-source-icon" src="assets/${e(assets[file])}" alt="">`:pdpHeaderIcon(file,root);
 if(system)system.innerHTML=`<span class="time">9:41</span><span class="pdp-system-icons">${['signal.svg','wifi.svg','battery.svg'].map(file=>headerIcon(file)).join('')}</span>`;
 header.innerHTML=`<div class="pdp-nav-left" role="group" aria-label="页面导航">
  <button class="pdp-nav-back" ${A.attr('back')} aria-label="返回">${headerIcon('back.svg')}</button>
  <i aria-hidden="true"></i>
  <button class="pdp-nav-home" ${A.attr('root',{route:'U01'})} aria-label="首页">${headerIcon('header-home.svg','bag2075')}</button>
 </div>
 <button class="pdp-search" ${A.attr('go',{route:'U04'})} aria-label="搜索商品"><span>${e(searchHint)}</span><img class="pdp-source-icon" src="assets/${searchIcon}" alt=""></button>
 <div class="pdp-native-capsule" aria-label="微信小程序菜单">${headerIcon('menu-more.png.webp?v=20261130-pages','pdp2075')}<i></i>${headerIcon('menu-close.png.webp?v=20261130-pages','pdp2075')}</div>`;
};
function productTitle(p){const first=p.name.split(' ')[0],cn=p.cn.startsWith(first+' ')?p.cn.slice(first.length+1):p.cn;return `<span class="pdp-title-en">${e(p.name)}</span> <span class="pdp-title-cn">${e(cn)}</span>`}

P.animations=[];P.enter=(scope,selector)=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!scope)return;[...scope.querySelectorAll(selector)].slice(0,6).forEach((el,i)=>{const animation=el.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,delay:i*50,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});P.animations.push(animation);animation.finished.catch(()=>{}).finally(()=>P.animations=P.animations.filter(a=>a!==animation))})};
const wait=()=>new Promise(r=>setTimeout(r,300));
const product=id=>A.D.products.find(p=>p.id===id),current=()=>A.currentProduct();
function select(p){if(P.modal?.pid===p.id&&P.modal.wishlistSelection)return P.modal.wishlistSelection;return P.selections[p.id]||(P.selections[p.id]={color:Math.max(0,Math.min(Number(A.q('color',0))||0,p.colors.length-1)),size:'',extra:{},error:''})}
function config(p){
 if(p.pdpConfig)return {demo:false,extraGroups:[],tags:[],reviews:[],media:[],...p.pdpConfig};
 // All legacy catalog data are explicitly marked demo. Only configured color/size values are used.
 return {demo:true,limit:p.limit||p.stock||1,media:(A.homeProductImages?.(p)||[img(p)]).map((src,i)=>({type:'image',src,alt:p.galleryDemo&&i>0?'同系列演示图片 '+(i+1):p.cn})),tags:[],extraGroups:[],description:`${p.cn}，为运动与日常提供轻松的穿着选择。正式商品介绍待中国业务资料接入。`,attributes:[['系列',p.fabric],['品类',p.category]],fit:'版型资料待商品接口提供。',care:'正式成分与护理说明待商品资料接入，请以实物洗标为准。',sizeColumns:p.category==='长裤'?['尺码','腰围 cm','臀围 cm']:['尺码','胸围 cm','衣长 cm'],sizeChart:p.sizes.map((v,i)=>[v,64+i*4,92+i*4]),measurement:'演示测量说明：自然平放，腰围与臀围按一周长度展示。此表用于界面演示，不可作为实际选码依据。',reviews:demoReviews(p),recommendIds:A.D.products.filter(v=>v.id!==p.id&&!v.retired&&v.gender===p.gender).slice(0,3).map(v=>v.id),likeIds:A.D.products.filter(v=>v.id!==p.id&&!v.retired).slice(0,8).map(v=>v.id)};
}
function demoReviews(p){return [{id:'r1',anonymous:true,rating:5,text:'穿着舒适，活动时很自在。此条为评价演示数据。',images:[img(p)],reply:'谢谢你的反馈。此回复为演示内容。'},{id:'r2',name:'运动伙伴 · 示例',rating:4,text:'版型适合日常搭配，颜色以实物为准。此条为演示数据。',images:[]},{id:'r3',anonymous:true,rating:5,text:'面料触感柔软。此条为演示数据。',images:[]},{id:'r4',name:'小林 · 示例',rating:4,text:'尺码建议以正式商品尺码表为准。',images:[]}];}
function sku(p,s,cfg=config(p)){
 const force=mode();
 if(cfg.skus){
  const variant=cfg.skus.find(v=>v.color===s.color&&v.size===s.size&&Object.entries(s.extra||{}).every(([key,value])=>v.extra?.[key]===value));
  return variant&&force==='soldout'?{...variant,stock:0}:variant||null;
 }
 if(!p.sizes.includes(s.size)||s.color<0||s.color>=p.colors.length)return null;
 const stock=p.retired||force==='retired'||force==='soldout'?0:(s.color===1&&s.size===p.sizes[0]?0:p.stock);
 return {id:[p.id,s.color,s.size].join(':'),color:s.color,size:s.size,price:p.price,stock,limit:cfg.limit,image:cfg.colorImages?.[s.color]||img(p),extra:s.extra};
}
const unavailable=p=>p.retired||mode()==='retired';
function variants(p,color,cfg){
 const configured=cfg.skus?.filter(v=>v.color===color);
 if(configured)return mode()==='soldout'?configured.map(v=>({...v,stock:0})):configured;
 return p.sizes.map(size=>sku(p,{color,size},cfg)).filter(Boolean);
}
const soldOut=items=>items.length>0&&items.every(item=>item.stock===0);
const colorSoldOut=(p,s,cfg=config(p))=>soldOut(variants(p,s.color,cfg));
function notificationSku(p,s){
 if(!p||unavailable(p))return null;
 const cfg=config(p);
 if(!s.size||cfg.extraGroups.some(group=>!s.extra[group.key]))return null;
 const variant=sku(p,s,cfg);
 return variant?.stock===0&&variant.id&&variant.arrivalSupported!==false&&config(p).arrivalSupported!==false?variant:null;
}
function colorOptions(p,s,cfg){
 return {
  colors:p.colors,color:s.color,colorTextures:cfg.colorTextures||[],
  soldoutColors:unavailable(p)?[]:p.colors.flatMap((_,color)=>soldOut(variants(p,color,cfg))?[color]:[]),
  attrs:(action,data)=>attr(action,{pid:p.id,...data})
 };
}
function options(p,s){
 const cfg=config(p);
 const matches=variants(p,s.color,cfg);
 const disabledSizes=p.sizes.filter(size=>!matches.some(v=>v.size===size));
 const soldoutSizes=unavailable(p)?[]:p.sizes.filter(size=>soldOut(matches.filter(v=>
  v.size===size&&Object.entries(s.extra).every(([key,value])=>v.extra?.[key]===value))));
 const arrivalSizes=soldoutSizes.filter(size=>matches.some(v=>v.size===size&&v.stock===0&&v.arrivalSupported!==false&&cfg.arrivalSupported!==false&&Object.entries(s.extra).every(([key,value])=>v.extra?.[key]===value)));
 const result=Q.renderOptions({
  ...colorOptions(p,s,cfg),sizes:p.sizes,size:s.size,disabledSizes:[...new Set([...disabledSizes,...soldoutSizes.filter(size=>!arrivalSizes.includes(size))])],soldoutSizes,arrivalSizes
 });
 return result+cfg.extraGroups.map(g=>`<div class="pdp-extra"><p>${e(g.label)}：<span>${e(s.extra[g.key]||'请选择')}</span></p><div class="vui-qb-sizes">${g.values.map(v=>`<button ${attr('extra',{pid:p.id,key:g.key,value:v})} aria-pressed="${s.extra[g.key]===v}">${e(v)}</button>`).join('')}</div></div>`).join('');
}
function review(r){return `<article class="pdp-review"><div class="pdp-review-user">${r.avatar&&!r.anonymous?`<img src="${e(r.avatar)}" alt="">`:'<span class="pdp-avatar">'+A.icon('user')+'</span>'}<span>${e(r.anonymous?'匿名用户':r.name||'用户')}</span><span class="pdp-stars" aria-label="${r.rating}星">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></div><p>${e(r.text)}</p>${r.images?.length?`<div class="pdp-review-images">${r.images.map((v,i)=>`<button ${attr('review-image',{src:v})} aria-label="预览买家图片${i+1}"><img src="${e(v)}" alt="买家图片 · 演示"></button>`).join('')}</div>`:''}${r.reply?`<div class="pdp-reply"><span>商家回复</span><p>${e(r.reply)}</p></div>`:''}</article>`}
function reviews(p){if(mode()==='reviews-empty')return [];return config(p).reviews||[]}
function recs(p){const c=config(p),r=(c.recommendIds||[]).filter((v,i,a)=>v!==p.id&&a.indexOf(v)===i).map(product).filter(Boolean),l=(c.likeIds||[]).filter((v,i,a)=>v!==p.id&&!r.some(x=>x.id===v)&&a.indexOf(v)===i).map(product).filter(Boolean);return mode()==='no-recommendations'?{r:[],l:[]}:{r,l}}
function cards(title,ps,withColors=false){if(!ps.length)return '';return `<section class="pdp-section pdp-recommend" ${title==='推荐搭配'?'id="pdp-recommended-look" tabindex="-1"':''} data-source-node="${withColors?'1665:2127':'1648:1533'}"><h3>${title}</h3><div class="pdp-rail">${ps.map(p=>`<article class="pdp-card"><div class="pdp-card-media"><button class="pdp-card-image" ${attr('product',{pid:p.id})}><img src="${img(p)}" alt="${e(p.cn)}" loading="lazy"></button><button class="pdp-card-add" ${attr('open',{pid:p.id,intent:'add',quick:1})} aria-label="快速加购${e(p.cn)}">${figmaIcon('imgIcon')}</button></div>${withColors?`<div class="pdp-card-swatches">${p.colors.map(([name,tone],i)=>`<button style="--qb-tone:${tone}" ${attr('card-tone',{pid:p.id,color:i})} aria-label="${e(name)}" aria-pressed="${(P.cardTones?.[p.id]||0)===i}"><i>${p.cardTextures?.[i]?`<img src="${e(p.cardTextures[i])}" alt="">`:''}</i>${p.sourceSwatchSlash&&i===3?`<img class="pdp-card-swatch-slash" src="${e(p.sourceSwatchSlash)}" alt="暂不可用">`:''}</button>`).join('')}</div>`:''}<button class="pdp-card-name" ${attr('product',{pid:p.id})}><span>${e(p.fabric==='DreamKnit'?'DreamKnit™':p.name)}</span><span>${e(p.cn.replace(/^Halo /,''))}</span></button><span>${A.productPrice(p.price,p.compareAtPrice)}</span></article>`).join('')}</div></section>`}
function bottom(p,inModal=false){if(p.presale&&A.Presale)return A.Presale.bottom(p,inModal);const s=select(p),off=unavailable(p),sold=inModal?sku(p,s)?.stock===0:colorSoldOut(p,s),v=sku(p,s),missing=inModal&&(mode()==='price-error'||(v&&v.price==null));const reminded=v&&P.arrivals.has(v.id),noReminder=inModal&&sold&&!notificationSku(p,s);return `<div class="pdp-bottom"><button class="pdp-small-action pdp-service" ${A.attr('support')} aria-label="联系客服"><span class="pdp-service-icon"><img src="assets/pdp3101/3101-13953-imgVector3598.svg" alt=""></span></button><button class="pdp-small-action pdp-bag" ${attr('bag')} aria-label="购物袋 ${S.bag.reduce((n,v)=>n+v.qty,0)}件"><span class="pdp-bag-mark">${figmaIcon('imgGroup8')}</span>${S.bag.length?`<i>${S.bag.reduce((n,v)=>n+v.qty,0)}</i>`:''}</button>${off?'<button class="pdp-button" disabled>商品已下架</button>':sold?`<button class="pdp-button" ${attr(inModal?'arrival':'open',{pid:p.id,intent:'arrival'})} ${reminded||noReminder?'disabled':''}>${noReminder?'该尺码已售罄':reminded?'已设置提醒':'到货提醒'}</button>`:`<button class="pdp-button outline" ${attr(inModal?'confirm':'open',{pid:p.id,intent:'add'})} ${missing?'disabled':''}>加入购物袋</button><button class="pdp-button" ${attr(inModal?'buy':'open',{pid:p.id,intent:'buy'})} ${missing?'disabled':''}>立即购买</button>`}</div>`}

function featureIcon(kind){if(kind!=='wicking')return figmaIcon('imgGroup');return `<span class="pdp-wicking-icon">${[['imgGroup1',.6168,15.8736],['imgGroup2',11.4864,5.5536],['imgGroup3',8.3664,4.9368],['imgGroup4',3.84,.6168],['imgGroup5',.72,0],['imgGroup4',19.1304,.6168],['imgGroup6',16.0104,0],['imgGroup7',10.8696,20.88],['imgGroup7',3.2232,20.88],['imgGroup7',18.5496,20.88]].map(([key,x,y])=>`<img src="${figmaAsset(key)}" style="left:${x}px;top:${y}px" alt="">`).join('')}</span>`}
function accord(title,html,open=false,summaryAction=''){return `<details class="pdp-accordion" ${open?'open':''}><summary><span>${title}</span>${summaryAction}<span class="pdp-accordion-mark">${figmaIcon('imgIcon6','is-open')}${figmaIcon('imgIcon7','is-closed')}</span></summary><div class="pdp-accordion-content">${html}</div></details>`}
function description(p,cfg){if(cfg.richSections)return `<section class="pdp-description">${cfg.richSections.map(section=>accord(section.title,section.html,P.accordionStates?.[p.id]?.[section.title]??section.open)).join('')}</section>`;const features=cfg.features||(cfg.demo?[{label:'四面弹力',icon:'stretch'},{label:'吸湿排汗',icon:'wicking'}]:[]);return `<section class="pdp-description" data-source-node="1648:1466">${accord('商品详情',`<p>${e(cfg.description||'正式商品描述待接入')}</p>${features.length?`<ul class="pdp-feature-list">${features.map(f=>`<li>${featureIcon(f.icon)}<span>${e(f.label)}</span></li>`).join('')}</ul>`:''}`,false)}${cfg.fit?accord('版型说明',`<p>${e(cfg.fit)}</p>`):''}${cfg.care?accord('面料及护理',`<p>${e(cfg.care)}</p>`):''}${accord('产品特性',`${cfg.attributes?.length?`<dl>${cfg.attributes.map(([a,b])=>`<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>`:'<p>产品特性资料待接入</p>'}${cfg.detailImages?.map(src=>`<img class="pdp-detail-image" src="${e(src)}" alt="商品细节">`).join('')||''}`)}</section>`}
function mediaGallery(p,s,cfg,v){
 const fallback={type:'image',src:img(p),alt:p.cn};
 const media=mode()==='video-demo'?[{type:'video',src:'assets/brand-film.mp4',poster:img(p),alt:'视频交互测试片段，非商品视频'}]:cfg.media.length?cfg.media:[fallback];
 const index=Math.min(P.media[p.id]||0,media.length-1),item=media[index];
 const image=(index===0&&(v?.image||cfg.colorImages?.[s.color]))||item.src||fallback.src;
 return `<section class="pdp-media" aria-label="商品媒体" data-pid="${e(p.id)}" data-media-count="${media.length}">
  ${item.type==='video'?`<video controls playsinline preload="none" poster="${e(item.poster||img(p))}" aria-label="${e(item.alt||'商品视频')}"><source src="${e(item.src)}"></video>`:
  `<button class="pdp-media-open" ${attr('media',{pid:p.id,src:image})} aria-label="预览${e(item.alt||p.cn)}"><img src="${mode()==='image-error'&&!P.imageRetry?'assets/unconfigured-image.png.webp?v=20261130-pages':e(image)}" alt="${e(item.alt||p.cn)}" data-pdp-image draggable="false"></button>`}
  ${mode()==='video-demo'?'<span class="pdp-video-demo-note">视频控件测试 · 品牌片段，非该商品视频</span>':''}
  <div class="pdp-media-progress" role="group" aria-label="切换商品媒体">${media.map((item,i)=>`<button ${attr('media-index',{pid:p.id,index:i})} aria-label="第 ${i+1} ${item.type==='video'?'项视频':'张图片'}" aria-pressed="${i===index}"></button>`).join('')}</div>
  ${recs(p).r.length?`<button class="pdp-shop-look" ${attr('scroll-look')} aria-controls="pdp-recommended-look">推荐搭配</button>`:''}
  <span class="pdp-media-count" role="status">${index+1} / ${media.length}</span>
 </section>`;
}
A.views.U08=()=>{const p=current(),s=select(p),cfg=config(p),v=sku(p,s),rec=recs(p);
 return `<div class="ux-page pdp-page" data-product="${p.id}" data-source-node="3101:13635">${mediaGallery(p,s,cfg,v)}<section class="pdp-summary"><div class="pdp-title-row"><h1>${productTitle(p)}</h1></div><div class="pdp-price-row"><p class="pdp-price">${A.productPrice(mode()==='price-error'?null:v?.price??p.price,v?.compareAtPrice??p.compareAtPrice)}</p></div><div class="pdp-style-meta"><button class="pdp-style-code" ${attr('copy-code',{pid:p.id})}>款号 ${e(cfg.styleCode||p.styleCode||p.id)}<span><img src="assets/pdp3101/3101-13745-imgGroup2147214723.svg" alt="复制款号"></span></button><div class="pdp-meta-actions"><button ${attr('favorite',{pid:p.id})} aria-label="${P.liked.has(p.id)?'取消收藏':'收藏'}" aria-pressed="${P.liked.has(p.id)}">${P.liked.has(p.id)?pdpHeaderIcon('favorite-filled.svg'):figmaIcon('imgIcon8')}</button><i></i><button class="pdp-share" ${attr('share',{pid:p.id})} aria-label="分享商品"><span class="pdp-share-mark">${figmaIcon('imgUnion1')}</span></button></div></div>${cfg.tags?.filter(t=>!t.expires||new Date(t.expires)>new Date()).length?`<div class="pdp-tags">${cfg.tags.filter(t=>!t.expires||new Date(t.expires)>new Date()).map(t=>`<span>${e(t.label)}</span>`).join('')}</div>`:''}${unavailable(p)?'<p class="pdp-inline">该商品已下架，暂不可购买或订阅。</p>':colorSoldOut(p,s,cfg)?'<p class="pdp-inline">所选颜色暂时售罄，可订阅到货通知。</p>':''}<div class="vui-sku-options pdp-options">${Q.renderColors(colorOptions(p,s,cfg))}<button class="pdp-summary-guide" ${attr('guide',{pid:p.id})}>尺码指南</button></div></section>${description(p,cfg)}${cfg.recommendationHTML||(cards('推荐搭配',rec.r,true)+cards('同系列商品推荐',(cfg.seriesIds||[]).map(product).filter(Boolean).length?(cfg.seriesIds||[]).map(product).filter(Boolean):rec.r,true)+cards('猜你喜欢',rec.l,true))}<p class="pdp-caption pdp-data-note">原型演示 · 图稿影像、价格、规格及特性说明均为演示资料，正式商品数据待接入。</p>${bottom(p)}</div>`};
// 商品评价已按用户要求移除，不再提供页面入口。
A.views.U39=()=>{const p=current(),data=reviews(p),state=P.reviewState,shown=P.reviews[p.id]||2;return `<div class="ux-page pdp-review-page"><p class="pdp-demo-note">评价及回复为演示数据 · 只读展示</p><div class="pdp-section"><h3>${e(p.cn)}</h3>${state==='loading'?'<p role="status" class="pdp-empty">正在加载评价…</p>':state==='failed'?`<div class="pdp-empty"><p>评价暂未加载成功</p><button class="pdp-link" ${attr('review-retry')}>重新加载</button></div>`:!data.length?'<p class="pdp-empty">暂无评价</p>':`${data.slice(0,shown).map(review).join('')}${shown<data.length?`<button class="pdp-button outline" ${attr('review-more',{pid:p.id})}>继续加载</button>`:'<p class="pdp-caption">已展示全部评价</p>'}`}</div></div>`};
function refresh(){if(A.route.id==='U08'||A.route.id==='U39'){const main=A.$('#app-content'),y=main.scrollTop;main.querySelectorAll('video').forEach(v=>v.pause());main.innerHTML=A.views[A.route.id]();main.scrollTop=y;bindImages();}}
function bindImages(){A.$('#app-content').querySelectorAll('video').forEach(v=>{v.addEventListener('error',()=>{let msg=v.parentElement.querySelector('.pdp-video-error');if(!msg){msg=document.createElement('p');msg.className='pdp-video-error';msg.textContent='视频暂未加载，请稍后重新进入播放。';v.after(msg)}},true)});A.$('#app-content').querySelectorAll('[data-pdp-image]').forEach(i=>{i.onerror=()=>{const b=i.closest('.pdp-media-open');b.dataset.ux='pdp-image-retry';b.innerHTML='<span class="pdp-image-error">图片暂未加载<br>点击重新加载</span>'}})}
function modal(){const ctx=P.modal;if(!ctx)return;const p=product(ctx.pid),s=select(p),v=sku(p,s),cfg=config(p);const attrs=(a,d)=>attr(a,{pid:p.id,...d});let html=Q.render({title:A.quickBuyTitle(p),price:mode()==='price-error'?null:v?.price??p.price,image:v?.image||cfg.colorImages?.[s.color]||img(p),colors:p.colors,color:s.color,sizes:p.sizes,size:s.size,error:s.error,attrs});const first=html.indexOf('<p class="vui-qb-color-label">'),end=html.indexOf('<p class="vui-qb-error"');html=html.slice(0,first)+options(p,s)+html.slice(end);html=html.replace(/<div class="vui-qb-footer">[\s\S]*?<\/div><\/section>$/,bottom(p,true)+'</section>').replace('data-component="quick-buy"','data-component="quick-buy" data-pdp-sku data-source-node="3101:14326"');html=html.replace(/<h4>[\s\S]*?<\/h4>/,`<h4><span>${e(p.fabric==='DreamKnit'?'DreamKnit™':p.name)}</span><span>${e(p.cn.replace(/^Halo /,''))}</span></h4>`).replace(/(<button[^>]*class="vui-qb-close"[^>]*>)[\s\S]*?<\/button>/,`$1<img src="assets/pdp3101/3104-21229-imgIcon.svg" alt=""></button>`);if(P.busy)html=html.replace(/<button /g,'<button disabled ');A.openSheet('选择商品规格',html);}

function change(pid,fn){const p=product(pid),s=select(p);fn(s);const cfg=config(p);if(s.size&&cfg.skus&&!cfg.skus.some(v=>v.color===s.color&&v.size===s.size&&Object.entries(s.extra).every(([k,val])=>v.extra?.[k]===val))){s.size='';s.error='原尺码在此颜色下不存在，请重新选择。'}refresh();if(A.$('#ux-sheet').open&&P.modal)modal()}
H['pdp-color']=d=>change(d.pid,s=>{if(s.color!==Number(d.color))P.media[d.pid]=0;s.color=Number(d.color);s.error=''});
H['pdp-size']=d=>change(d.pid,s=>{s.size=d.value;s.error=''});
H['pdp-extra']=d=>change(d.pid,s=>{s.extra[d.key]=d.value;s.error=''});
H['pdp-open']=d=>{
 const p=product(d.pid);
 if(P.busy||!p||unavailable(p))return;
 P.modal={pid:d.pid,intent:d.intent||'browse',quick:d.quick==='1',checkoutReady:false};
 if(d.wishlist){
  const color=Math.max(0,Math.min(Number(d.color)||0,p.colors.length-1));
  P.modal.wishlistSelection={color,size:'',extra:{},error:''};
 }
 modal();P.enter(A.$('#ux-sheet'),'.vui-qb-product,.vui-qb-color-label,.vui-qb-swatches,.vui-qb-size-heading,.vui-qb-sizes');
};
H['pdp-close']=()=>{if(P.busy)return;P.modal=null;A.closeSheet(true)};
H['pdp-product']=d=>{P.modal=null;A.go('U08',{id:d.pid})};H['pdp-bag']=()=>A.go('U09');
H['pdp-guide']=d=>{const p=product(d.pid),cfg=config(p);A.openSheet('尺码表 · cm',`<div class="pdp-size-sheet"><h3>${e(p.cn)}</h3><p class="pdp-caption">${cfg.demo?'演示尺寸，不作为实际选码依据':'单位：cm'}</p>${cfg.sizeChart?.length?`<table class="ux-table"><thead><tr>${(cfg.sizeColumns||['尺码','腰围 cm','臀围 cm']).map(v=>`<th>${e(v)}</th>`).join('')}</tr></thead><tbody>${cfg.sizeChart.map(row=>`<tr>${row.map(v=>`<td>${e(v)}</td>`).join('')}</tr>`).join('')}</tbody></table><p>${e(cfg.measurement||'测量说明待接入')}</p>`:'<p>该商品尺码表待接入。</p>'}</div>`,true)};
P.arrivals=new Set();
H['pdp-copy-code']=async({pid})=>{const p=product(pid),code=config(p).styleCode||p.styleCode||p.id;try{await navigator.clipboard.writeText(code);A.toast('款号已复制')}catch{A.openSheet('商品款号',`<p>${e(code)}</p>`)}};
H['pdp-arrival']=({pid})=>arrival(pid);
const closeSheetAction=H['close-sheet'];H['close-sheet']=(...args)=>{if(A.$('#ux-sheet')?.open&&A.$('#ux-sheet .pdp-arrival')&&P.modal&&!P.busy){modal();return;}return closeSheetAction(...args);};
function arrival(pid){
 const p=product(pid),s=select(p),variant=notificationSku(p,s);
 if(!variant)return;
 const cfg=config(p);
 const specs=[p.colors[s.color][0],s.size,...cfg.extraGroups.map(group=>s.extra[group.key])];
 A.openSheet('到货通知',`<div class="pdp-arrival">
  <div class="pdp-arrival-product"><img src="${e(variant.image||img(p))}" alt="${e(p.cn)}"><div><h3>${e(p.cn)}</h3><p>${e(specs.join(' / '))}</p></div></div>
  <p>${P.host?.requestArrival?'订阅所选规格，到货后可在微信「服务通知」中收到提醒。':'当前可体验所选规格的到货提醒，不发送真实微信通知。'}</p>
  <p role="status" id="pdp-arrival-status"></p>
  <button class="pdp-button" ${attr('subscribe',{pid,sku:variant.id})} ${P.arrivals.has(variant.id)?'disabled':''}>${P.arrivals.has(variant.id)?'已设置提醒':P.host?.requestArrival?'授权并订阅到货提醒':'设置到货提醒（演示）'}</button>
 </div>`,true);
}
H['pdp-subscribe']=async(data,button)=>{
 if(P.busy||button.disabled)return;
 const status=button.closest('.pdp-arrival').querySelector('[role="status"]');
 const p=product(data.pid);
 const variant=p&&notificationSku(p,select(p));
 if(!variant||String(variant.id)!==data.sku){
  status.textContent='该规格状态已变化，请返回确认后重试。';
  return;
 }
 if(!P.host?.requestArrival){
  P.arrivals.add(variant.id);status.textContent='已保存本地提醒（演示），不会发送微信通知。';button.textContent='已设置提醒（演示）';button.disabled=true;
  return;
 }

 P.busy=true;
 button.disabled=true;
 status.textContent='等待微信授权与订阅登记…';
 let registered=false;
 try{
  const result=await P.host.requestArrival({productId:p.id,sku:variant});
  registered=result?.status==='registered';
  status.textContent=({
   registered:'订阅成功，到货后将通过微信服务通知提醒。',
   denied:'你已拒绝授权，可再次尝试订阅。',
   cancelled:'已取消订阅操作。',
   failed:'登记未完成，请重试。'
  })[result?.status]||'未收到有效登记结果，请重试。';
  if(registered){P.arrivals.add(variant.id);button.textContent='已订阅';}
 }catch{
  status.textContent='订阅未完成，请重试。';
 }finally{
  P.busy=false;
  if(!registered)button.disabled=false;
 }
};
async function add(intent){if(P.busy||!P.modal)return;const ctx=P.modal,p=product(ctx.pid),s=select(p),v=sku(p,s),cfg=config(p);if(unavailable(p))return;if(!s.size){s.error='请选择尺码';modal();return}if(!v){s.error='当前规格组合不存在，请重新选择。';modal();return}if(cfg.extraGroups.some(g=>!s.extra[g.key])){s.error='请补全规格';modal();return}if(v.stock===0){arrival(p.id);return}if(v.price==null||mode()==='price-error'){s.error='价格暂不可用，请稍后重试。';modal();return}if(1>Math.min(v.stock,v.limit||Infinity)){s.error='该规格库存不足，请更换规格。';modal();return}
 P.busy=true;s.error='';modal();await wait();try{
 const attemptKey=p.id+':'+mode(),attempt=(P.attempts[attemptKey]||0)+1;P.attempts[attemptKey]=attempt;
 if(mode()==='add-error'&&attempt===1)throw Error('加购未完成，请重试。已保留你的选择。');
 if(mode()==='stock-change'&&attempt===1)throw Error('库存已变化，请确认后重试。');
 if(intent==='buy'&&ctx.checkoutReady){return checkout(ctx)}
 const line={pid:p.id,color:s.color,size:s.size,extra:{...s.extra},qty:1,price:v.price,selected:true,skuId:v.id};
 const same=S.bag.find(x=>x.pid===line.pid&&x.color===line.color&&x.size===line.size&&JSON.stringify(x.extra||{})===JSON.stringify(line.extra));
 const pending=S.checkoutItems[0];
 const resumingGuestBuy=intent==='buy'&&!S.member&&same&&S.checkoutSource==='buy-with-bag-line'
  &&pending?.skuId===line.skuId&&pending.pid===line.pid;
 if(!resumingGuestBuy){
  if((same?.qty||0)+line.qty>v.stock)throw Error('购物车中已有此规格，合计数量超过演示库存。');
  if(P.host?.addToCart)await P.host.addToCart({line,idempotencyKey:ctx.operationId||(ctx.operationId=crypto.randomUUID())});
  if(same)same.qty+=line.qty;else S.bag.push({...line});
  A.save();
 }
 if(intent==='buy'){ctx.checkoutReady=true;ctx.checkoutLine={...line};return checkout(ctx)}
 if(ctx.wishlistSelection){
  let removed=true;
  try{await A.setFavorite(p.id,false)}catch{removed=false}
  if(P.modal===ctx){A.closeSheet(true);P.modal=null;A.render(false)}
  A.toast(removed?'已加入购物袋':'已加入购物袋，收藏暂未移除');
  return;
 }
 A.closeSheet(true);P.modal=null;refresh();A.toast('已加入购物车 · 本地演示');
 }catch(err){s.error=err.message||'暂未完成，请重试。';modal()}finally{P.busy=false;if(P.modal&&A.$('#ux-sheet').open&&A.$('[data-pdp-sku]'))modal()}}
function checkout(ctx){if(mode()==='checkout-error'&&!ctx.checkoutRetried){ctx.checkoutRetried=true;throw Error('已加入购物车，结算承接暂未加载。重试不会重复加购。')}P.checkout={...ctx.checkoutLine};P.modal=null;A.beginBuyCheckout(ctx.checkoutLine,{addedToBag:true})}
H['pdp-confirm']=()=>add(P.modal?.intent==='buy'?'buy':'add');H['pdp-buy']=()=>add('buy');
A.setFavorite=async(pid,value)=>{
 if(P.liked.has(pid)===value)return;
 if(mode()==='favorite-error')throw Error('收藏未保存，请重试。');
 await P.host?.favorite?.({productId:pid,value});
 const next=new Set(P.liked);
 if(value)next.add(pid);else next.delete(pid);
 localStorage.setItem('vuori-pdp-likes',JSON.stringify([...next]));
 if(value)P.liked.add(pid);else P.liked.delete(pid);
};
H['pdp-favorite']=async d=>{
 if(P.busy)return;
 const value=!P.liked.has(d.pid);
 P.busy=true;
 try{
  await wait();
  await A.setFavorite(d.pid,value);
  refresh();
  A.toast(value?'已收藏 · 本地演示':'已取消收藏 · 本地演示');
 }catch(err){A.toast(err.message)}finally{P.busy=false}
};
H['pdp-share']=async d=>{const p=product(d.pid),payload={title:p.cn,imageUrl:img(p),path:'/pages/product/detail?id='+encodeURIComponent(p.id)};try{if(P.host?.shareToFriend){await P.host.shareToFriend(payload);return}A.openSheet('微信好友分享',`<p>请在微信小程序宿主中使用好友分享。浏览器原型不会打开或仿造微信原生分享面板。</p><p class="pdp-caption">待接入分享标题、图片与有效小程序路径。</p><p>${e(payload.title)}</p><p class="pdp-caption">${e(payload.path)}</p>`)}catch{A.toast('分享暂未打开，请重试。')}};
H['pdp-scroll-look']=()=>{const main=A.$('#app-content'),target=main?.querySelector('#pdp-recommended-look');if(!target)return;main.scrollTo({top:main.scrollTop+target.getBoundingClientRect().top-main.getBoundingClientRect().top-16,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});target.focus({preventScroll:true});};
H['pdp-image-retry']=()=>{P.imageRetry=true;refresh()};
H['pdp-media']=d=>{const src=d.src||img(product(d.pid));if(P.host?.previewImages){P.host.previewImages({urls:[src],current:src});return}A.openSheet('图片预览',`<div class="pdp-image-view"><img src="${e(src)}" alt="商品图片，双击切换放大" tabindex="0"><button class="pdp-link" ${attr('zoom')}>放大 / 还原</button></div>`)};
H['pdp-zoom']=()=>A.$('.pdp-image-view')?.classList.toggle('zoomed');H['pdp-review-image']=d=>H['pdp-media']({src:d.src});
H['pdp-media-index']=(d,el)=>{
 const gallery=A.$('.pdp-media'),p=current(),index=Number(d.index);
 if(!gallery||p.id!==d.pid||index<0||index>=Number(gallery.dataset.mediaCount)||index===(P.media[p.id]||0))return;
 const restoreFocus=el===document.activeElement;
 gallery.querySelector('video')?.pause();
 P.media[p.id]=index;
 const s=select(p),cfg=config(p);
 gallery.outerHTML=mediaGallery(p,s,cfg,sku(p,s,cfg));
 bindImages();
 if(restoreFocus)A.$('.pdp-media-progress [aria-pressed="true"]')?.focus({preventScroll:true});
};
let mediaDrag;
document.addEventListener('pointerdown',event=>{
 const media=event.target.closest('.pdp-media-open');
 if(event.button===0&&media&&Number(media.parentElement.dataset.mediaCount)>1)mediaDrag={media,x:event.clientX,y:event.clientY,id:event.pointerId};
});
document.addEventListener('pointercancel',()=>{mediaDrag=null});
document.addEventListener('pointerup',event=>{
 const drag=mediaDrag;
 mediaDrag=null;
 if(!drag||drag.id!==event.pointerId||event.target.closest('.pdp-media-open')!==drag.media)return;
 const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
 if(Math.abs(dx)<38||Math.abs(dx)<=Math.abs(dy))return;
 const {pid,mediaCount}=drag.media.parentElement.dataset;
 const index=Math.max(0,Math.min(Number(mediaCount)-1,(P.media[pid]||0)+(dx<0?1:-1)));
 if(index===(P.media[pid]||0)){
  drag.media.addEventListener('click',e=>e.stopPropagation(),{once:true});
  return;
 }
 H['pdp-media-index']({pid,index});
});
H['pdp-card-tone']=d=>{P.cardTones=P.cardTones||{};P.cardTones[d.pid]=Number(d.color);select(product(d.pid)).color=Number(d.color);refresh()};
H['pdp-reviews']=d=>{P.reviewState=mode()==='reviews-error'?'failed':'loading';A.go('U39',{id:d.pid,...(mode()==='reviews-empty'?{state:'reviews-empty'}:{})});if(P.reviewState==='loading')setTimeout(()=>{P.reviewState='ready';if(A.route.id==='U39')refresh()},350)};
H['pdp-review-retry']=async()=>{P.reviewState='loading';refresh();await wait();P.reviewState='ready';refresh()};H['pdp-review-more']=async d=>{P.reviewState='loading';refresh();await wait();P.reviews[d.pid]=(P.reviews[d.pid]||2)+2;P.reviewState='ready';refresh()};
const oldSku=H.sku;H.sku=d=>A.route.id==='U08'&&d.origin!=='search'?H['pdp-open']({pid:d.pid,intent:d.mode==='buy'?'buy':'add',quick:'1'}):oldSku(d);
const originalRender=A.render;A.render=function(...args){P.animations.forEach(a=>a.cancel());P.animations=[];document.querySelectorAll('video').forEach(v=>v.pause());const next=A.parse();document.body.classList.toggle('pdp-mode',next.id==='U08'||next.id==='U39');P.modal=null;originalRender(...args);bindImages();if(next.id!=='U08'){const system=document.querySelector('.system');if(system)system.innerHTML=P.systemHTML;}if(next.id==='U08'){A.decorateShopHeader({searchIcon:'pdp3101/3101-13636-imgIcon3.svg',assets:{'signal.svg':'pdp3101/3101-13636-imgIcon.svg','wifi.svg':'pdp3101/3101-13636-imgIcon1.svg','battery.svg':'pdp3101/3101-13636-imgIcon2.svg','back.svg':'pdp3101/3101-13636-img.svg','header-home.svg':'pdp3101/3101-13636-imgVector.svg','menu-more.png.webp?v=20261130-pages':'pdp3101/3101-13636-imgImage.png.webp?v=20261130-pages','menu-close.png.webp?v=20261130-pages':'pdp3101/3101-13636-imgImage1.png.webp?v=20261130-pages'}});P.enter(A.$('.pdp-summary'),'.pdp-title-row,.pdp-price-row');const panel=next.params.panel,key=location.hash;if(panel&&P.previewKey!==key){P.previewKey=key;setTimeout(()=>{if(A.route.id!=='U08')return;const p=current(),s=select(p);if(panel==='sku'){H['pdp-open']({pid:p.id,intent:'browse'})}if(panel==='size')H['pdp-guide']({pid:p.id});if(panel==='quick'){const target=recs(p).r[0]||recs(p).l[0];if(target)H['pdp-open']({pid:target.id,intent:'add',quick:'1'})}if(panel==='arrival'){s.color=Math.min(1,p.colors.length-1);s.size=p.sizes[0];H['pdp-open']({pid:p.id,intent:'add'});arrival(p.id)}if(panel==='media')H['pdp-media']({pid:p.id})},50)}}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(v=>v.pause())});document.addEventListener('dblclick',event=>{if(event.target.matches('.pdp-image-view img'))event.target.parentElement.classList.toggle('zoomed')});
A.errorVariants.U08.push('favorite-error','stock-change','checkout-error','no-recommendations','image-error','video-demo');
P.productConfig=config;P.select=select;P.sku=sku;P.refresh=refresh;P.reviewMarkup=review;
})();
