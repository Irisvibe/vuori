/* Activity list · Figma 2894:17379. Existing detail/booking flows remain authoritative. */
(function(){
const A=window.VuoriApp,{state:S,D,actions:H}=A,e=A.esc;
const asset=name=>'assets/activity2894/'+name;
const picture=(name,alt='',cls='')=>`<img src="${asset(name)}" alt="${e(alt)}" class="${cls}">`;
const go=id=>A.attr('go',{route:'U24',params:JSON.stringify({id})});
const themes=[['全部','全部','All'],['Run','跑步','Run.'],['Surf','冲浪','Surf.'],['Hike','徒步','Hike.'],['Train','训练','Train.'],['Chill','放松','Chill.']];
// Source artwork supplies five frozen demo states; existing activity IDs and bookings are retained.
const demos=[
 ['ec-run-shanghai','上海','进行中','open','run-video-poster.png.webp?v=20261130-pages','2026-07-18',true],
 ['ec-run-hangzhou','杭州','进行中','open','video-poster.png.webp?v=20261130-pages','2026-07-18',true],
 ['ec-run-upcoming','上海','未开始','upcoming','imgHeadlineOverlap1.png.webp?v=20261130-pages','2026-10-18',false],
 ['ec-run-ended','上海','已结束','ended','imgHeadlineOverlap2.png.webp?v=20261130-pages','2026-07-18',false],
 ['ec-run-subscribed','上海','未开始','upcoming','imgHeadlineOverlap1.png.webp?v=20261130-pages','2026-10-18',false]
].map(([id,city,status,mode,file,date,poster])=>({id,city,status,mode,image:'activity2894/'+file,date,time:'08:30–10:30',type:'Run',cn:'跑步',name:'火热跑步运动课',listSubtitle:'跑步活动 限定体验',place:'社区活动集合点',coach:'Alex',desc:'与社区伙伴一起参与跑步体验。场次及活动信息为本地演示。',designDemo:true,sourceNode:'2894:17379',posterIncludesShade:poster,initiallySubscribed:id==='ec-run-subscribed'}));
D.activities.unshift(...demos.filter(item=>!D.activities.some(a=>a.id===item.id)));
const subscriptionKey='vuori-activity-subscriptions';
try{const saved=JSON.parse(localStorage.getItem(subscriptionKey)||'[]');S.activitySubscriptions=Array.isArray(saved)?saved.filter(id=>typeof id==='string'&&D.activities.some(a=>a.id===id)):[];}catch{S.activitySubscriptions=[];}
const subscribed=a=>a.initiallySubscribed||(S.activitySubscriptions||[]).includes(a.id);
function card(a){
 const ended=a.mode==='ended'||a.status==='已结束',upcoming=a.mode==='upcoming',reminded=upcoming&&subscribed(a);
 const label=ended?'活动已结束':reminded?'已订阅活动':upcoming?'订阅活动':a.mode==='full'?'加入候补':'立即预约';
 const action=upcoming?A.attr('activity-remind',{id:a.id}):go(a.id);
 const date=a.designDemo?`${a.date.slice(5).replace('-','/')} 周六 ${a.time.replace('–','-')}`:`${a.date} ${a.time}`;
 return `<article class="activity-list-card${upcoming?' is-upcoming':''}${ended?' is-ended':''}${reminded?' is-subscribed':''}" aria-labelledby="activity-title-${e(a.id)}" data-activity="${e(a.id)}">
  <button class="activity-list-media" ${go(a.id)} aria-label="查看${e(a.name)}活动详情"><img src="assets/${e(a.image)}" alt="" loading="lazy">${a.posterIncludesShade?'':'<span class="activity-list-shade" aria-hidden="true"></span>'}</button>
  <div class="activity-list-meta"><div><p>${e(date)}</p><p>${e(a.city)}市</p></div>${A.badge(a.status)}</div>
  <div class="activity-list-copy"><div><h2 id="activity-title-${e(a.id)}">${e(a.name)}</h2><p>${e(a.listSubtitle||a.cn+'活动 限定体验')}</p></div><button class="activity-list-action" ${action} ${ended||reminded?'disabled':''}>${label}</button></div>
 </article>`;
}
function header(){return `<header class="activity-list-header">
 <div class="activity-list-status" aria-hidden="true"><span>9:41</span>${picture('imgCellularConnection.svg','','activity-list-signal')}${picture('imgWifi.svg','','activity-list-wifi')}<i class="activity-list-battery"><b></b></i>${picture('imgCap.svg','','activity-list-cap')}</div>
 <div class="activity-list-page-capsule"><button ${A.attr('back')} aria-label="返回">${picture('img.svg')}</button><i></i><button ${A.attr('root',{route:'U01'})} aria-label="首页">${picture('imgVector.svg')}</button></div>
 <button class="activity-list-wordmark" ${A.attr('root',{route:'U01'})} aria-label="Vuori 首页">${picture('imgGroup.svg','vuori')}</button>
 <div class="activity-list-system-capsule" aria-label="微信小程序菜单示意">${picture('imgFill43.svg','','activity-list-more')}<i></i>${picture('imgGroup2.svg','','activity-list-exit')}</div>
 </header>`;}
A.views.U23=()=>{
 const city=A.q('city','全部'),theme=A.q('theme','全部'),status=A.q('status','全部');
 const events=D.activities.filter(a=>(city==='全部'||a.city===city)&&(theme==='全部'||a.type===theme)&&(status==='全部'||a.status===status));
 return `<div class="activity-list-page" data-node-id="2894:17379">${header()}<h1 class="activity-list-visually-hidden">活动列表</h1>
 <div class="activity-list-controls"><div class="activity-theme-tabs" role="group" aria-label="活动主题">${themes.map(([value,label,en])=>`<button ${A.attr('activity-theme-filter',{value})} aria-pressed="${theme===value}">${theme===value?`<span class="activity-theme-english" aria-hidden="true">${en}</span>`:''}<span>${label}</span></button>`).join('')}</div>
 <div class="activity-list-filters">${[['city','城市',city],['status','状态',status]].map(([key,label,value])=>`<button ${A.attr('activity-list-filter',{key})} aria-label="筛选${label}，当前${e(value)}">${e(value==='全部'?label:value)}${picture('imgFrame2134299222.svg')}</button>`).join('')}</div></div>
 <div class="activity-list-cards">${events.length&&A.q('state')!=='empty'?events.map(card).join(''):A.empty('这里暂时没有活动','试试其他城市或主题，或订阅新活动。','clear-activity-filter',{},'重置筛选','community')}</div><div class="activity-list-home-indicator" aria-hidden="true"></div></div>`;
};
H['activity-list-filter']=({key})=>{
 if(!['city','status'].includes(key))return;
 const other=key==='city'?'status':'city',options=key==='city'?['全部',...new Set(D.activities.map(a=>a.city))]:['全部','进行中','未开始','已结束'];
 A.openSheet(key==='city'?'选择城市':'活动状态',`<form class="ux-form" data-form="activity-filters"><input type="hidden" name="${other}" value="${e(A.q(other,'全部'))}">${A.field(key==='city'?'城市':'状态',key,A.q(key,'全部'),{options})}<div class="ux-sheet-footer">${A.button('重置','clear-activity-filter',{},'outline')}<button class="ux-btn" type="submit">确认筛选</button></div></form>`);
};
H['activity-remind']=({id})=>{const a=A.activity(id);if(subscribed(a))return;A.openSheet('订阅活动',`<h3>${e(a.name)}</h3><p class="ux-spaced">订阅后可在活动开放时收到提醒。</p><p class="ux-note ux-spaced">本地仅演示订阅状态，不申请微信权限或发送通知。</p>${A.button('确认订阅','activity-remind-confirm',{id},'ux-gap')}`);};
H['activity-remind-confirm']=({id})=>{S.activitySubscriptions=[...new Set([...(S.activitySubscriptions||[]),id])];try{localStorage.setItem(subscriptionKey,JSON.stringify(S.activitySubscriptions));}catch{}A.closeSheet(true);A.render(false);};
const render=A.render;A.render=function(...args){document.body.classList.toggle('activity-list-mode',A.parse().id==='U23');render(...args);};
})();
