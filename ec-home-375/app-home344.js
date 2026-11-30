(function(){
const A=window.VuoriApp,S=A.state,H=A.actions,M={...window.VuoriHome344Assets,...window.VuoriHomeLatestAssets,...window.VuoriHome753Assets};
const asset=(node,name)=>M[node+':'+name],img=(src,alt,cls='',eager=false)=>`<img class="${cls}" src="${src}" alt="${alt}" loading="${eager?'eager':'lazy'}">`;
const g=(id,params={})=>A.attr('go',{route:id,params:JSON.stringify(params)});
const genders=(section,def='女士')=>`<div class="h344-genders">${['女士','男士'].map(x=>`<button class="${(S['h344'+section]||def)===x?'selected':''}" ${A.attr('h344-gender',{section,value:x})}>${x}</button>`).join('')}</div>`;
const heading=(title,section,def)=>`<div class="h344-heading"><h2>${title}</h2>${section?genders(section,def):''}</div>`;
const more=(route,params={},label='探索更多',node='')=>`<button type="button" class="h344-more${node?' vui-button--explore':''}" ${node?`data-node-id="${node}"`:''} ${g(route,params)}>${label}</button>`;
const colors=[['樱桃深红','#4a1627'],['云雾灰','#abb3b5'],['浅驼色','#bdb5ac'],['暖棕色','#bd9467']];
function seed(id,src){if(A.D.products.some(p=>p.id===id))return;A.D.products.push({id,name:'Halo Essential',cn:'Halo 女士柔软阔腿长裤',price:980,gender:'女士',category:'长裤',fabric:'DreamKnit',scene:'日常',image:src.replace(/^assets\//,''),colors,sizes:['XS','S','M','L','XL'],stock:8,home344:true});}
const news=['imgImageWomanWearingAlltheformLegging','imgImageWomanWearingAlltheformLegging1','imgImageWomanWearingAlltheformLegging2'].map((name,i)=>{const id='h344-new-'+i;seed(id,asset('344-8120',name));return id});
const popular=['imgImage','imgImageWomanWearingAlltheformLegging2','imgImageWomanWearingAlltheformLegging2','imgImageWomanWearingAlltheformLegging3','imgImageWomanWearingAlltheformLegging4','imgImageWomanWearingAlltheformLegging5','imgImageWomanWearingAlltheformLegging6','imgImageWomanWearingAlltheformLegging4'].map((name,i)=>{const id='h344-pop-'+i;seed(id,asset('344-8216',name));return id});
// Additional local images only for the requested PDP gallery interaction demo.
Object.assign(A.product('h344-pop-6'),{gallery:['assets/halo-studio.png.webp?v=20261130-pages','assets/halo-pant.png.webp?v=20261130-pages'],galleryDemo:true});
// Match the source swatch sets while retaining the existing dynamic product/color handlers.
for(const [i,id] of news.entries()){const p=A.product(id);p.moreColors=i===0?'+2':i===2?'+5':'';if(i===1)p.colors=[colors[0],['太平洋蓝','#95b8cc'],colors[2]];if(i===2)p.colors=[colors[0],['炭灰黑','#333333'],colors[2],colors[3]];}
for(const [i,id] of popular.entries()){const p=A.product(id);p.colors=i===0||i===3?[colors[0],['炭灰黑','#333333'],['暖沙色','#e7d2ba'],colors[2],['浅粉色','#d2a8b3']]:i===4||i===7?[colors[0],['炭灰黑','#333333'],colors[3]]:[colors[0],['炭灰黑','#333333'],['暖沙色','#e7d2ba'],colors[2]];p.moreColors='';}
function card(id,pop=false,variant=''){const p=A.product(id),selected=S.cardColors[id]||0,photos=pop&&!variant?(A.homeProductImages?.(p)||[]):[];return `<article class="h344-product ${pop?'popular':''} ${variant}"><button class="h344-product-media${photos.length>1?' h344-product-gallery':''}" ${photos.length>1?`aria-label="查看${A.esc(p.cn)}，可左右滑动浏览${photos.length}张图片"`:""} ${A.attr('product',{id,color:selected})}>${photos.length>1?photos.map((src,i)=>`<img src="${A.esc(src)}" alt="${A.esc(p.cn)} · ${i+1}/${photos.length}" loading="lazy" draggable="false">`).join(''):img('assets/'+p.image,p.cn)}</button>${pop?`<button class="h344-card-add" ${A.attr('sku',{pid:id})} aria-label="选码加购 ${A.esc(p.cn)}">${img(asset(variant==='outfit-card'?'344-8235':'344-8216','imgIcon'),'')}</button>`:''}<div class="h344-swatches">${p.colors.map(([name,tone],i)=>`<button style="--tone:${tone}" aria-label="${name}" aria-pressed="${selected===i}" ${A.attr('h344-color',{id,color:i})}><i></i></button>`).join('')}${p.moreColors?`<small>${p.moreColors}</small>`:''}</div><button class="h344-product-name" ${A.attr('product',{id,color:selected})}>${id===news[2]?'Halo Essential Wideleg':p.cn}</button><p class="h344-price">${A.productPrice(p.price,p.compareAtPrice)}</p></article>`;}

const catNames=['运动短袖','连帽衫','毛衣','运动短袖','运动短袖','运动短袖','运动短袖'];
const catAssets=['imgImageManRunningInVuori','imgImageManWearingVuoriSeaside','imgImageManWearingVuoriClothing','imgImageManWearingVuoriShort1','imgImageManWearingVuoriShort','imgImageManWearingVuoriShort2','imgImageManWearingVuoriShort3'];
const womenCategoryPhotos=[15,17,16,18,19];
function categories(){
 const gender=S.h344Categories||'女士';
 return `<section class="h344-section h344-categories" data-node-id="1843:1404">
  ${heading('热门分类','Categories','女士')}
  <div class="h344-rail">${catAssets.map((name,i)=>{
   const photo=gender==='女士'&&womenCategoryPhotos[i]?'assets/home1843/category-'+womenCategoryPhotos[i]+'.png.webp?v=20261130-pages':asset('344-8072',name);
   return `<button class="h344-category" ${g('U03',{gender,title:catNames[i],category:i<3?'上装':''})}>${img(photo,catNames[i])}<span>${catNames[i]}</span></button>`;
  }).join('')}</div>
  <div class="h1843-training">${['女士','男士'].map(value=>more('U03',{gender:value,scene:'训练',title:value+'训练专区'},value+'训练专区')).join('')}</div>
 </section>`;
}
function hero(){return A.kv366HTML(`<section class="h344-kv" data-node-id="344:8055">${img(asset('344-8055','imgSection'),'BlissBlend 系列运动影像','h344-kv-image',true)}<video class="h344-kv-video" src="assets/brand-film.mp4" poster="${asset('344-8055','imgSection')}" muted loop playsinline preload="none"></video><div class="h344-status"><span>9:41</span><span>${['imgIcon','imgIcon1','imgIcon2'].map(n=>img(asset('344-8830',n),'')).join('')}</span></div><header class="h344-header"><button ${A.attr('subscribe')}>${img(asset('344-8830','imgGroup'),'')}订阅活动</button>${img(asset('344-8830','imgImageVuori'),'vuori','h344-logo',true)}<div class="h344-capsule">${img(asset('344-8830','imgIcon3'),'微信菜单')}<i></i>${img(asset('344-8830','imgIcon4'),'小程序')}</div></header><div class="h344-kv-copy"><h1><span>Bliss</span>Blend<span>™</span></h1><h2>轻若无物，感受自在</h2><button ${g('U05',{id:'blissblend'})}>探索系列</button></div><div class="h344-media-controls"><button ${A.attr('h344-mute')} aria-label="开启影片声音" aria-pressed="false">${img(asset('344-8055','imgSilentControl'),'')}</button><button class="h344-progress" ${A.attr('h344-play')} aria-label="播放品牌影片"><i></i></button><button ${A.attr('h344-play')} aria-label="播放品牌影片" aria-pressed="false">${img(asset('344-8055','imgSingleControl'),'')}</button></div></section>`);}
// Featured item uses the banner photograph; SKU and price are prototype merchandising data.
const featuredNewId='h344-new-feature';
if(!A.D.products.some(p=>p.id===featuredNewId))A.D.products.push({id:featuredNewId,name:'条纹拼接训练紧身裤',cn:'女士训练紧身裤',price:980,gender:'女士',category:'长裤',fabric:'训练',scene:'训练',image:asset('344-8120','imgImage').replace(/^assets\//,''),colors:[['深海蓝','#26343e']],sizes:['XS','S','M','L','XL'],stock:8,home344:true});
Object.assign(A.product(featuredNewId),{name:'Restore 半拉链卫衣',cn:'Restore 女士半拉链卫衣',category:'上装',colors:[['丝绒紫','#494166']],fabric:'Restore'});
function brandNew(){
 const gender=S.h344New||'女士',male=gender==='男士';
 return `<section class="h344-section h344-brand-new" data-node-id="344:8120">
  ${heading('品牌上新','New')}
  <button class="h344-new-visual h344-bleed" ${g('U05',{id:'new'})} aria-label="探索品牌上新系列">
   ${img(male?'assets/men.jpg.webp?v=20261130-pages':asset('344-8120','imgImage'),male?'男士日常穿搭':'DreamKnit 系列丝绒紫穿搭')}
   <span class="h344-new-copy"><strong>DreamKnit™系列</strong><span>柔软新标准</span></span>
  </button>
  <div class="h344-rail h344-new-products" aria-label="品牌上新商品">${(male?['strato','polo']:news).map(id=>card(id,false,'brand-new-card')).join('')}</div>
  ${more('U03',{title:'甄选新品',collection:'new',gender})}
 </section>`;
}

function popularity(){return `<section class="h344-section" data-node-id="344:8216">${heading('人气之选','Popular')}<div class="h344-popular-scroll"><div class="h344-popular-grid">${(S.h344Popular==='男士'?['strato','polo']:[...(A.extraPopularIds||[]),...popular]).map(id=>card(id,true)).join('')}</div></div>${more('U03',{title:'人气之选',catalog:S.h344Popular==='男士'?'popular-men':'popular-women',gender:S.h344Popular||'女士'})}</section>`;}
const outfitIds=['imgImageWomanWearingAlltheformLegging2','imgImageWomanWearingAlltheformLegging3','imgImageWomanWearingAlltheformLegging4','imgImageWomanWearingAlltheformLegging5'].map((name,i)=>{const id='h753-outfit-'+i;seed(id,asset('344-8235',name));A.product(id).colors=i===0?[colors[0],['炭灰黑','#333333'],colors[3]]:[colors[0],['炭灰黑','#333333'],colors[2],colors[3]];A.product(id).moreColors='';return id});
A.currentOutfitIds=()=>S.h344Outfit==='男士'?['strato','polo']:outfitIds.slice(0,3);
const outfitHotspots=[
 [109,83.7,'2066:23251'],[143,312.24,'2066:23268'],[138.73,171.24,'2066:23285']
];
const outfitScenes=['日常','训练','户外'];
function outfit(){
 const scene=S.h344Scene||'日常',ids=A.currentOutfitIds();
 const photo=scene==='日常'?asset('344-8235','imgImage1'):scene==='训练'?asset('344-8120','imgImage'):asset('344-8235','imgImage');
 return `<section class="h344-section h753-outfit" data-node-id="2066:23176">
  ${heading('搭配推荐','Outfit')}
  <div class="h344-outfit h344-bleed">
   ${img(photo,'搭配穿着影像')}
   ${outfitHotspots.slice(0,ids.length).map(([x,y,node],i)=>`<button class="h344-hotspot" style="left:${x/375*100}%;top:${y}px" ${A.attr('pdp-open',{pid:ids[i],intent:'add',quick:'1'})} aria-label="选购搭配单品 ${i+1}"><span class="h344-hotspot-ring" data-node-id="${node}"><i></i></span></button>`).join('')}
   ${outfitScenes.indexOf(scene)>0?`<button class="h753-outfit-arrow h753-outfit-prev" ${A.attr('h753-outfit-prev')} aria-label="返回上一套搭配">${img(asset('344-8235','imgIcon1'),'')}</button>`:''}
   <button class="h753-outfit-arrow h753-outfit-next" ${A.attr('h753-outfit-next')} aria-label="切换下一套搭配">${img(asset('344-8235','imgIcon1'),'')}</button>
  </div>
  <div class="h344-rail h753-outfit-products" aria-label="搭配推荐商品">${(S.h344Outfit==='男士'?ids:outfitIds).map(id=>card(id,true,'outfit-card')).join('')}</div>
  <button class="h344-more" ${A.attr('outfit-bundle')}>一键加购</button>
 </section>`;
}
H['h753-outfit-next']=()=>{
 const index=outfitScenes.indexOf(S.h344Scene||'日常');
 H['h344-scene']({value:outfitScenes[(index+1)%outfitScenes.length]});
};
H['h753-outfit-prev']=()=>{
 const index=outfitScenes.indexOf(S.h344Scene||'日常');
 if(index>0)H['h344-scene']({value:outfitScenes[index-1]});
};

function colorSection(){const names=['海岸蓝','浆果红','棕椰咖','Green','Navy','Red'];return `<section class="h344-section" data-node-id="344:8299">${heading('色彩选购','Color')}<div class="h344-rail h344-color-rail">${names.map((name,i)=>`<button class="h344-color-card" ${g('U03',{color:name,title:name+'色系',gender:S.h344Color||'女士'})}>${img(asset('344-8299',i?'imgImage'+i:'imgImage'),name+'穿搭')}<span>${name}</span></button>`).join('')}</div>${more('U03',{title:'色彩之选',gender:S.h344Color||'女士'})}</section>`;}
function fabric(){const id=S.h344Fabric||'interlock',f=A.fabrics.find(f=>f.id===id),def=id==='interlock';return `<section class="h344-section h344-fabric" data-node-id="447:11964"><div class="h344-heading"><h2>面料特辑</h2><button class="h344-compare-link" ${A.attr('h344-compare')}>比较面料 ${A.icon('chevron')}</button></div><div class="h344-tabs">${[['interlock','BreatheInterlock™'],['dream','DreamKnit™'],['bliss','Vuori BlissBlend™']].map(([key,name])=>`<button class="${id===key?'selected':''}" ${A.attr('h344-fabric',{id:key})}>${name}</button>`).join('')}</div><button class="h344-fabric-banner h344-bleed" ${g('U07',{type:'fabric',fabric:id})}>${def?`<picture class="h344-fabric-motion"><source media="(prefers-reduced-motion: reduce)" srcset="${asset('447-11964','imgVideo')}"><img src="assets/fabric-motion/breathe-interlock.gif" alt="BreatheInterlock 面料纹理缓缓起伏" loading="lazy"></picture>`:img('assets/fabric-'+(id==='dream'?'dreamknit':'blissblend')+'.png.webp?v=20261130-pages',f.name+'面料纹理')}<span>${def?'<em>Breathe</em>Interlock<sup>™</sup>':f.name}</span><div class="h753-fabric-features">${[['imgImage4WayStretchIcon','四面弹力'],['imgImageMoistureWickingIcon','吸湿排汗'],['imgImageQuickDryIcon','速干'],['imgImageRecycleChasingArrowsIcon','再生材料']].map(([icon,text])=>`<span>${img(asset('447-11964',icon),'')}${text}</span>`).join('')}</div></button><div class="h344-rail h344-fabric-photos">${(def?[asset('447-11964','imgImageBreatheInterlock1'),asset('447-11964','imgImageBreatheInterlock2')]:['assets/'+f.image,'assets/'+f.image]).map(src=>`<button ${g('U07',{type:'fabric',fabric:id})}>${img(src,f.name+'穿着影像')}</button>`).join('')}</div>${more('U07',{type:'fabric',fabric:id},'选购 '+f.name)}</section>`;}

function story(){return `<section class="h344-section h344-story-heading">${heading('品牌故事')}<div class="h344-story h344-bleed" data-node-id="1867:4179"><div class="h344-story-background">${img(asset('446-11928','imgBackgroundMedia1'),'')}</div><div class="h344-story-body"><div class="h1843-story-rail" tabindex="0" aria-label="左右滑动浏览品牌故事">${['Vuori 运动生活方式','Vuori 品牌故事影像'].map(alt=>img(asset('446-11928','imgBackgroundMedia1'),alt,'h344-story-photo')).join('')}</div><div><h3>为运动，也为生活。</h3><p>Vuori以活跃的加州沿海生活方式为灵感，制作优质的性能服装；集健身、冲浪、运动和艺术于一体。我们正在改变传统运动服的定义。</p></div>${img(asset('446-11928','imgImageVuori'),'vuori','h344-story-logo')}</div></div>${more('U07',{type:'brand'},'探索更多','2957:6809')}</section>`;}
const sceneId='home-latest-scene';seed(sceneId,asset('448-12891','imgImageHaloEssentialWideleg'));A.product(sceneId).colors=[['樱桃深红','#4a1627'],['炭灰黑','#333333'],['浅驼色','#bdb5ac'],['雾蓝色','#acb5bd'],['暖沙色','#dab58c']];
const sceneProductIds=['imgImageWomanWearingAlltheformLegging2','imgImageHalo','imgImageWomanWearingAlltheformLegging4'].map((name,i)=>{const id='h753-scene-'+i;seed(id,asset('448-12891',name));A.product(id).gender='男士';A.product(id).moreColors=i===0?'+2':i===2?'+5':'';if(i===1)A.product(id).colors=[colors[0],['太平洋蓝','#95b8cc'],colors[2]];return id});
const sceneModes=[['Run.','跑步'],['Surf.','冲浪'],['Hike.','徒步'],['Train.','训练'],['Chill.','日常']];
const scene448Asset=name=>'assets/scene448/'+name+'.png.webp?v=20261130-pages';
const sceneWomenIds=['imgImageWomanWearingAlltheformLegging3','imgImageHalo1','imgImageWomanWearingAlltheformLegging4'].map((name,i)=>{const id='h448-scene-women-'+i;seed(id,scene448Asset(name));const p=A.product(id);Object.assign(p,{gender:'女士',cn:i===2?'Halo Essential Wideleg':'Halo 女士柔软阔腿长裤',name:i===2?'Halo Essential Wideleg':'Halo 女士柔软阔腿长裤',moreColors:i===0?'+2':i===2?'+5':''});p.colors=i===1?[colors[0],['太平洋蓝','#95b8cc'],colors[2]]:i===2?[colors[0],['炭灰黑','#333333'],colors[2],colors[3]]:colors;return id});

function sceneRecommendation(){const active=S.h753Scene||0,images=[(S.h344SceneGender||S.homeGender||'女士')==='男士'?asset('448-12891','imgImageManAndWomanRunningInVuoriClothing1'):scene448Asset('imgImageManAndWomanRunningInVuoriClothing'),'assets/surf.png.webp?v=20261130-pages','assets/community.png.webp?v=20261130-pages','assets/training.png.webp?v=20261130-pages','assets/yoga.png.webp?v=20261130-pages'],male=(S.h344SceneGender||S.homeGender||'女士')==='男士';return `<section class="h344-section hl-scene h753-scene" data-node-id="448:12891">${heading('场景穿搭','SceneGender','女士')}<div class="h753-scene-stage h344-bleed">${img(images[active],(male?'男士':'女士')+sceneModes[active][1]+'场景穿搭')}<div class="h753-scene-shade"></div><div class="h753-scene-controls"><div class="h753-scene-modes">${sceneModes.map(([name],i)=>`<button class="${i===active?'active':''}" ${A.attr('h753-scene',{index:i})} aria-pressed="${i===active}">${name}</button>`).join('')}</div><div class="h753-scene-lines">${sceneModes.map(([name],i)=>`<button class="${i===active?'active':''}" ${A.attr('h753-scene',{index:i})} aria-label="${name}" aria-pressed="${i===active}"><i></i></button>`).join('')}</div></div></div><div class="h344-rail h753-scene-products">${(male?sceneProductIds:sceneWomenIds).map(id=>card(id,false,male?'scene-men-card':'scene-women-card')).join('')}</div>${more('U03',{title:sceneModes[active][1]+'场景',scene:sceneModes[active][1],gender:male?'男士':'女士'})}</section>`}
A.sceneRecommendationHTML=sceneRecommendation;
H['h753-scene']=d=>{S.h753Scene=Number(d.index);A.render(false)};

const giftNames=['女士休闲卫衣','女士运动短袖','女士运动内衣','女士休闲马甲','女士运动背心','女士短款外套','女士休闲长裤','女士紧身长裤','运动短袜'];
const giftIds=['imgImage1','imgImage2','imgImage3','imgImage4','imgImage','imgImage5','imgImage6','imgImage7','imgImage8'].map((name,i)=>{const id='home-latest-gift-'+i;seed(id,asset('344-8360',name));Object.assign(A.product(id),{name:giftNames[i],cn:giftNames[i],category:i===6||i===7?'长裤':'上装'});return id});
function gifts(){const male=S.h344Gifts==='男士',pool=male?['strato','polo']:(S.hlGiftPage?news.concat(popular).slice(0,9):giftIds);return `<section class="h344-section hl-gifts" data-node-id="344:8360">${heading('礼物甄选','Gifts')}<div class="hl-gift-grid">${pool.map(id=>{const p=A.product(id);return `<button ${A.attr('product',{id})} aria-label="查看${A.esc(p.cn)}">${img('assets/'+p.image,p.cn)}</button>`}).join('')}</div><button class="hl-gift-refresh" ${A.attr('hl-gift-refresh')}>${img(asset('344-8360','imgGroup1912056228'),'')}换一换</button>${more('U03',{title:'礼物甄选',gender:male?'男士':'女士'})}</section>`}
function membership(){return `<section class="hl-membership" data-node-id="448:12837"><button ${g('U30')}><span><strong>Vuori 会员中心</strong><small>发现新品、专属体验与更多运动生活灵感</small></span>${img(asset('448-12837','imgIcon'),'')}</button></section>`}
H['hl-scene-close']=()=>{S.hlSceneClosed=true;A.render(false)};H['hl-scene-open']=()=>{S.hlSceneClosed=false;A.render(false)};H['hl-gift-refresh']=()=>{S.hlGiftPage=!S.hlGiftPage;A.render(false)};
A.views.U01=()=>`<div class="h344-home h1843-home" data-node-id="1843:1377">${hero()}${categories()}${brandNew()}${popularity()}${A.colorStoryHTML()}${outfit()}${fabric()}${story()}<button class="h344-chat" ${A.attr('support')} aria-label="联系客服">${img('assets/home344/chat.png.webp?v=20261130-pages','')}</button></div>`;
H['h344-gender']=d=>{S['h344'+d.section]=d.value;A.render(false)};H['h344-scene']=d=>{S.h344Scene=d.value;A.render(false)};H['h344-fabric']=d=>{S.h344Fabric=d.id;A.render(false)};
H['h344-color']=(d,el)=>{S.cardColors[d.id]=Number(d.color);el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===el?'true':'false'));const card=el.closest('.h344-product');card.querySelectorAll('[data-ux="product"]').forEach(b=>b.dataset.color=d.color)};
H['h344-play']=()=>{const v=document.querySelector('.h344-kv-video');if(!v)return;if(v.paused){v.play().then(()=>{v.classList.add('playing');document.querySelectorAll('[data-ux="h344-play"]').forEach(b=>{b.setAttribute('aria-pressed','true');b.setAttribute('aria-label','暂停品牌影片')})}).catch(()=>A.toast('影片暂未播放，请重试'));}else{v.pause();document.querySelectorAll('[data-ux="h344-play"]').forEach(b=>{b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','继续播放品牌影片')})}};
H['h344-mute']=(d,el)=>{const v=document.querySelector('.h344-kv-video');v.muted=!v.muted;el.setAttribute('aria-pressed',String(!v.muted));el.setAttribute('aria-label',v.muted?'开启影片声音':'关闭影片声音');A.toast(v.muted?'影片已静音':'影片声音已开启')};
H['h344-compare']=()=>{A.openSheet('选择两种面料',`<div class="h344-compare-select">${['dream','bliss','form','interlock'].map(id=>`<div data-compare-control="${id}">${A.fabricCompareControl(id)}</div>`).join('')}<div class="fabric-compare-bar">${A.fabricCompareBar()}</div></div>`)};
A.brandBottomNavHTML=(active='U01',icons={})=>{const items=[['U01','首页','imgGroup1912056219'],['U02','分类','imgGroup'],['U22','活动','imgVuoriCircleV1LogoDark2'],['U09','购物袋','imgGroup1'],['U30','我的','imgGroup1912056220']];return items.map(([route,label,key])=>`<button ${A.attr('root',{route})} aria-label="${label}" aria-current="${route===active?'page':'false'}" class="${route===active?'active':''}"><span class="h344-nav-icon">${icons[route]||img(asset('344-8667',key),'')}</span><span>${label}</span>${route==='U09'&&A.validBag().length?`<i class="bag-count">${A.validBag().length}</i>`:''}</button>`).join('')};
A.home344Decorate=()=>{A.bindKV366?.();A.bindColorStory?.();const page=document.querySelector('.page'),home=A.route.id==='U01';page.querySelector(':scope>.h344-chat')?.remove();page.classList.toggle('home344',home);A.home753Decorate?.();if(!home)return;const chat=page.querySelector('.h344-chat');if(chat)page.append(chat);const nav=document.querySelector('#app-nav');nav.innerHTML=A.brandBottomNavHTML('U01');const main=document.querySelector('#app-content');main.onscroll=()=>A.home753Scroll?.();A.home753Scroll?.();};
})();
