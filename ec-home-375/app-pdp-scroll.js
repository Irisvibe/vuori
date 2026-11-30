/* PDP second-screen category navigation · Figma 3287:11845. */
(function(){const A=VuoriApp;let frame=0,lock=null;
const main=()=>document.querySelector('#app-content');
function sections(){const root=main()?.querySelector('.pdp-page');if(!root)return[];const panels=[...root.querySelectorAll('.pdp-accordion')],find=(...labels)=>panels.find(p=>labels.includes(p.querySelector('summary>span')?.textContent.trim()));
 const care=find('洗涤建议','面料及护理'),shopping=find('购物须知'),look=root.querySelector('#pdp-recommended-look'),similar=[...root.querySelectorAll('.pdp3231-recommend,.pdp-recommend')].find(p=>/^(同系列推荐|同系列商品推荐|猜你喜欢|相似推荐)$/.test(p.querySelector('h3,h4')?.textContent.trim()));
 return [{key:'info',label:'商品信息',element:find('商品信息','商品详情')},...(care?[{key:'care',label:'洗涤建议',element:care}]:[]),...(shopping?[{key:'shopping',label:'购物须知',element:shopping}]:[]),...(look?[{key:'look',label:'搭配推荐',element:look}]:[]),...(similar?[{key:'similar',label:'相似推荐',element:similar}]:[])];
}
function controls(){const page=document.querySelector('.page');if(A.route.id!=='U08'){page.querySelector('.pdp-back-top')?.remove();page.querySelector('.pdp-section-tabs')?.remove();lock=null;return;}
 if(!page.querySelector('.pdp-back-top')){const button=document.createElement('button');button.type='button';button.className='pdp-back-top';button.dataset.ux='pdp-back-top';button.setAttribute('aria-label','返回顶部');button.innerHTML='<img src="assets/pdp-sticky3287/back-top.svg" alt="">';page.append(button);}
 let nav=page.querySelector('.pdp-section-tabs');if(!nav){nav=document.createElement('nav');nav.className='pdp-section-tabs';nav.setAttribute('aria-label','商品详情分类');nav.dataset.nodeId='3290:12305';page.append(nav);}
 const list=sections();if(nav.dataset.keys!==list.map(s=>s.key).join(',')){nav.dataset.keys=list.map(s=>s.key).join(',');nav.innerHTML=list.map(s=>`<button type="button" ${A.attr('pdp-section',{section:s.key})} aria-current="${s.key==='info'?'location':'false'}">${s.label}</button>`).join('');}
}
function sync(){frame=0;const m=main(),page=document.querySelector('.page'),nav=page.querySelector('.pdp-section-tabs'),top=page.querySelector('.pdp-back-top');if(!nav||!m)return;const visible=A.route.id==='U08'&&m.scrollTop>=m.clientHeight;nav.hidden=!visible;if(top)top.hidden=!visible;
 nav.style.top=(m.getBoundingClientRect().top-page.getBoundingClientRect().top)+'px';
 let key='info';if(visible){if(lock&&performance.now()<lock.until)key=lock.key;else{lock=null;const boundary=m.getBoundingClientRect().top+48;for(const section of sections().slice(1))if(section.element.getBoundingClientRect().top<=boundary)key=section.key;}}
 nav.querySelectorAll('button').forEach(button=>button.setAttribute('aria-current',button.dataset.section===key?'location':'false'));
}
const schedule=()=>{if(!frame)frame=requestAnimationFrame(sync);};
function goTop(){lock={key:'info',until:performance.now()+1800};main()?.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});}
A.actions['pdp-back-top']=goTop;
A.actions['pdp-section']=data=>{const section=sections().find(s=>s.key===data.section);if(!section)return;if(section.element?.matches('details'))A.PDP.setAccordionOpen(section.element,true);if(section.key==='info'){goTop();return;}
 const m=main(),target=section.element;lock={key:section.key,until:performance.now()+1800};m.scrollTo({top:m.scrollTop+target.getBoundingClientRect().top-m.getBoundingClientRect().top-40,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});sync();};
const render=A.render;A.render=function(...args){render(...args);controls();sync();};
document.addEventListener('scroll',event=>{if(event.target===main())schedule();},true);
document.addEventListener('scrollend',event=>{if(event.target===main()){lock=null;schedule();}},true);
document.addEventListener('wheel',()=>{lock=null;},{passive:true});
window.addEventListener('resize',schedule);
})();
