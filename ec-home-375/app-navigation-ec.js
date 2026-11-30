/* Shared EC top navigation · Figma 2743:37, seven scene variants. */
(function(){const A=VuoriApp,base='assets/navigation2743/',darkBase='assets/story2894/';
const im=(name,alt='')=>`<img src="${base+name}" alt="${alt}">`;
const dark=n=>`<img src="${darkBase+n}.svg" alt="">`;
function status(theme='light',kind='Brand'){return `<div class="ec-status" data-theme="${theme}" data-kind="${kind}"><span>9:41</span><span class="ec-status-icons">${theme==='dark'?['imgIcon','imgIcon1','imgIcon2'].map(dark).join(''):['imgIcon','imgIcon1','imgIcon2'].map(n=>im('light-'+n+'.svg')).join('')}</span></div>`;}
function row({kind='Brand',theme='light',title='',back='back',keyword='摇粒绒外套',homeOnly=false}={}){
 const isDark=theme==='dark',sub=kind==='Subscription',search=kind==='Search',category=kind==='Category';const categoryImage=n=>`<img src="assets/category-nav2894/${n}.svg" alt="">`;
 const left=category?`<div class="ec-page-capsule ec-category-capsule"><button ${A.attr('root',{route:'U01'})} aria-label="首页">${im('pdp-home.svg')}</button><i></i><button ${A.attr('go',{route:'U04'})} aria-label="搜索商品">${categoryImage('imgIcon')}</button></div>`:sub?`<button class="ec-subscribe" ${A.attr('subscribe')}>${im('subscription-imgGroup.svg')}<span>订阅活动</span></button>`:search?`<button class="ec-search-action" ${A.attr('go',{route:'U04'})} aria-label="搜索商品">${im('keyword-imgIcon.svg')}</button>`:`<div class="ec-page-capsule" role="group" aria-label="页面导航"><button ${A.attr(back)} aria-label="返回">${isDark?dark('img'):im('light-img.svg')}</button><i></i><button ${A.attr('root',{route:'U01'})} aria-label="首页">${im('pdp-home.svg')}</button></div>`;
 const navigationLeft=homeOnly?`<div class="ec-page-capsule ec-home-only" role="group" aria-label="页面导航"><button ${A.attr('root',{route:'U01'})} aria-label="首页">${im('pdp-home.svg')}</button></div>`:left;
 const center=kind==='Title'?`<span class="ec-nav-title">${A.esc(title)}</span>`:kind==='Keyword'?`<button class="ec-keyword" ${A.attr('go',{route:'U04'})} aria-label="搜索商品"><span>${A.esc(keyword)}</span>${im('keyword-imgIcon.svg')}</button>`:['Brand','Search','Subscription','Category'].includes(kind)?`<span class="ec-nav-logo">${category?categoryImage('imgGroup1'):sub?im('subscription-imgGroup1.svg','vuori'):im('light-imgGroup.svg','vuori')}</span>`:'';
 const menu=category?`${categoryImage('imgIcon1')}<i></i>${categoryImage('imgIcon2')}`:isDark?`${dark('imgFrame2147217504')}<i></i>${dark('imgIcon3')}`:kind==='Keyword'||kind==='Base'?`${im('keyword-imgImage.png.webp?v=20261130-pages')}<i></i>${im('keyword-imgImage1.png.webp?v=20261130-pages')}`:`${im('light-imgIcon3.svg')}<i></i>${im('light-imgIcon4.svg')}`;
 return `<div class="ec-nav-row" data-kind="${kind}" data-theme="${theme}">${navigationLeft}${center}<div class="ec-menu-capsule" aria-label="微信小程序菜单">${menu}</div></div>`;
}
function top(options){return `<div class="ec-top-navigation" data-ec-navigation="${options.kind}" data-theme="${options.theme||'light'}">${status(options.theme,options.kind)}${row(options)}</div>`;}
A.ECNavigation={status,row,top};
const render=A.render;A.render=function(...args){
 render(...args);
 const id=A.route.id,main=document.querySelector('#app-content');
 const custom=[['.activity-detail-header','Immersive'],['.activity-list-header','Immersive'],['.community-entry-header','Subscription'],['.m1725-chrome','Immersive']].find(([selector])=>main.querySelector(selector));
 document.body.classList.toggle('ec-navigation-inline',Boolean(custom)||id==='U01'||document.body.classList.contains('brand-story-mode'));
 if(custom){const root=main.querySelector(custom[0]);root.classList.add('ec-custom-navigation');root.innerHTML=top({kind:custom[1],theme:'dark',homeOnly:id==='U30'});}
 if(document.body.classList.contains('brand-story-mode')){
  main.querySelector('.brand-story-hero')?.insertAdjacentHTML('afterbegin',top({kind:'Immersive',theme:'dark'}));
 }
 if(id==='U01'){
  main.querySelectorAll('.h344-kv').forEach(hero=>{hero.querySelector('.h344-status')?.remove();hero.querySelector('.h344-header')?.remove();hero.insertAdjacentHTML('afterbegin',top({kind:'Subscription',theme:'dark'}));});
  const sticky=document.querySelector('.h753-sticky');if(sticky)sticky.innerHTML=top({kind:'Subscription',theme:'light'});
 }
 const header=document.querySelector('#app-header'),system=document.querySelector('.page>.system');
 if(!header||!system)return;
 const existingTitle=header.querySelector('.ux-headtitle,.vui-order-title,.vui-order-header-title,strong')?.textContent||A.D.pages.find(p=>p[0]===id)?.[1]||'';
 let kind=['U14','U37','U38'].includes(id)?'Brand':['U01','U22'].includes(id)?'Subscription':['U03','U08'].includes(id)?'Keyword':['U02','U09'].includes(id)?'Search':header.querySelector('.vui-order-title,.vui-order-header-title,.ux-headtitle')?'Title':'Brand';
 if(id==='U02')kind='Category';
 if(['U11','U12'].includes(id))kind=main.querySelector('.address-empty-design')?'Base':'Brand';
 const immersive=['U46','U47'].includes(id);
 if(immersive)kind='Immersive';
 const opts={kind,theme:immersive?'dark':'light',title:existingTitle,back:id==='U12'?'address-form-back':immersive?'auth-cancel':'back'};
 if(['U01','U02','U09','U22','U30'].includes(id)){
  const count=A.q('state')==='empty'&&id==='U09'?0:A.validBag().reduce((n,item)=>n+Number(item.qty||0),0);
  const bag=document.querySelector('#app-nav [data-route="U09"]');
  if(bag&&count){const mark=bag.querySelector('.h344-nav-icon,.bag1733-nav-icon,.m1725-nav-icon')||bag.firstElementChild;
   if(mark){mark.classList.add('ec-nav-bag-mark');mark.innerHTML=`<img src="assets/bag2075/nav-bag-count.svg" alt=""><span class="ec-nav-bag-count" aria-hidden="true">${count>99?'99+':count}</span>`;}
   bag.querySelectorAll('.bag-count,.m1725-bag-count').forEach(el=>el.remove());bag.setAttribute('aria-label',`购物袋，${count}件商品`);
  }
 }
 system.classList.add('ec-system');system.innerHTML=status(opts.theme,kind);
 header.classList.add('ec-unified-header');header.dataset.ecKind=kind;header.innerHTML=row(opts);
};
})();
