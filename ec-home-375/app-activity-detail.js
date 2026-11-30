/* U24 · EF 40002147:31134. Layout is shared; activity identity and booking state stay dynamic. */
(function(){
const A=window.VuoriApp,S=A.state,H=A.actions,e=A.esc;
const base='assets/activity-detail31134/';
const img=(name,alt='',cls='')=>`<img src="${base+name}" alt="${e(alt)}"${cls?` class="${cls}"`:''}>`;
function chrome(){return `<header class="activity-detail-header"><div class="activity-detail-status" aria-hidden="true"><span>9:41</span>${img('imgCellularConnection.svg','','detail-signal')}${img('imgWifi.svg','','detail-wifi')}<i class="detail-battery"><b></b></i>${img('imgCap.svg','','detail-cap')}</div><button class="detail-back" ${A.attr('back')} aria-label="返回">${img('imgVector994.svg')}${img('imgVector995.svg')}</button><button class="detail-home" ${A.attr('root',{route:'U01'})} aria-label="首页">${img('imgGroup1912056219.svg')}</button><button class="detail-wordmark" ${A.attr('root',{route:'U01'})} aria-label="Vuori 首页">${img('imgVector.svg','vuori')}</button><div class="detail-system" aria-label="微信小程序菜单示意">${img('imgFill43.svg','','detail-more')}<i></i>${img('imgGroup2.svg','','detail-exit')}</div></header>`;}
const schedule=[['10:45 - 10:15','活动签到'],['10:15 - 10:30','跑前热身'],['10:30 - 11:20','主题运动课'],['11:20 - 11:30','放松 & 合影']];
const rules=['本期活动期间（X月X日至X月X日），每位会员限预约1场线下活动，城市及活动类型不限。','如报名成功因故无法参加，请提前取消预约。活动开始前3小时内取消或未签到到场，将暂停后续14天内的活动预约资格。'];
const qr=()=>`<span class="detail-qr">${img('imgImage13.png.webp?v=20261130-pages','设计稿门店企业微信二维码示意')}</span>`;
A.views.U24=()=>{
 const a=A.currentActivity(),mode=({full:'full',upcoming:'upcoming',ended:'ended',booked:'booked'})[A.q('state')]||a.mode;
 const booked=S.bookings.find(b=>b.aid===a.id&&['未使用','候补中'].includes(b.status)),isBooked=!!booked||mode==='booked',closed=['upcoming','ended'].includes(mode);
 const status=mode==='ended'?'已结束':mode==='upcoming'?'未开始':a.status==='进行中'||mode==='full'?'进行中':a.status;
 const hero=a.detailHero||(a.id==='ec-run-shanghai'?'activity-detail31134/hero-video-poster.png.webp?v=20261130-pages':a.image);
 const media=a.detailVideo?`<video class="detail-hero-image" poster="assets/${e(hero)}" src="${e(a.detailVideo)}" muted loop playsinline preload="metadata" ${matchMedia('(prefers-reduced-motion: reduce)').matches?'':'autoplay'} aria-label="${e(a.cn)}活动视频"></video>`:`<img class="detail-hero-image" src="assets/${e(hero)}" alt="${e(a.cn)}活动封面">`;
 const label=mode==='ended'?'活动已结束':mode==='upcoming'?'预约暂未开放':isBooked?'查看我的报名':mode==='full'?'名额已满，立即候补':'立即预约';
 const date=a.designDemo?`${a.date.slice(5).replace('-','/')} 周六 ${a.time.replace('–','-')}`:`${a.date} ${a.time}`;
 const place=a.detailAddress||(a.id==='ec-run-shanghai'?'上海市静安区XX':`${a.city}市 · ${a.place}`);
 const timeline=a.detailSchedule||schedule;
 return `<div class="activity-detail-page" data-node-id="40002147:31134">${chrome()}
 <section class="activity-detail-hero" aria-labelledby="activity-detail-title">${media}${a.posterIncludesShade||hero.endsWith('hero-video-poster.png.webp?v=20261130-pages')?'':'<span class="detail-hero-shade" aria-hidden="true"></span>'}<div class="detail-hero-copy"><div><h1 id="activity-detail-title">${e(a.name)}</h1><p>${e(a.listSubtitle||a.cn+'活动 限定体验')}</p></div><span class="detail-status-badge${status==='进行中'?' is-live':status==='已结束'?' is-ended':''}">${e(status)}</span></div></section>
 <div class="activity-detail-content"><section class="detail-about"><div class="detail-section-heading"><h2>关于活动</h2><button class="detail-share" ${A.attr('activity-detail-share',{id:a.id})} aria-label="分享活动"><span>${img('imgUnion1.svg')}</span></button></div><div class="detail-facts"><p><span>${img('imgGroup1739332053.svg')}</span><span>${e(place)}</span></p><p><span>${img('imgGroup1739332054.svg')}</span><span>${e(date)}</span></p></div></section>
 <section class="detail-poster-section"><h2>活动流程</h2><div class="detail-poster">${img('imgImage284428.png.webp?v=20261130-pages','Vuori 活动宣传海报')}</div></section>
 <section class="detail-schedule-section"><h2>活动流程</h2><div class="detail-schedule">${timeline.map(([time,text])=>`<div><span>${e(time)}</span><span>${e(text)}</span></div>`).join('')}</div></section>
 <section class="detail-rules"><h2>活动须知</h2><ol>${(a.detailRules||rules).map(text=>`<li>${e(text)}</li>`).join('')}</ol></section>
 <button class="detail-advisor" ${A.attr('activity-detail-advisor')} aria-label="查看门店企业微信示意">${qr()}<span class="detail-advisor-copy">${img('imgVuoriWordmarkWhite2.svg','vuori')}<span>长按添加 vuori 门店企业微信<br>获取最新活动资讯</span></span></button></div>
 <footer class="activity-detail-bottom"><div class="detail-deadline" aria-label="演示报名剩余时间"><span>${mode==='ended'?'报名已截止':mode==='upcoming'?'预约暂未开放':'离报名截止剩余'}</span><span>${closed?'—':e(a.registrationRemaining||'0天24时30分')}</span></div><button class="detail-book" ${A.attr(isBooked?'booking-open':'activity-book',{id:a.id})} ${closed?'disabled':''}><span>${label}</span>${img('imgArrowBack.svg')}</button></footer></div>`;
};
H['activity-detail-share']=({id})=>{const a=A.activity(id),url=new URL(location.href);url.hash=A.routeURL('U24',{id});A.openSheet('分享活动',`<p>${e(a.name)}</p><label class="ux-field ux-gap"><span>活动链接</span><input id="activity-share-url" readonly value="${e(url.href)}"></label>${A.button('复制链接','activity-detail-copy',{},'ux-gap')}<p class="ux-note ux-spaced">可复制当前原型链接；微信内的原生分享由正式小程序承接。</p>`);};
H['activity-detail-copy']=async()=>{const input=document.getElementById('activity-share-url');if(!input)return;try{await navigator.clipboard.writeText(input.value);A.toast('活动链接已复制');}catch{input.select();A.toast('请选择并复制活动链接');}};
H['activity-detail-advisor']=()=>A.openSheet('门店企业微信',`<div class="detail-advisor-preview">${qr()}</div><p class="ux-note ux-gap">此二维码为设计稿示意。原型不连接企业微信，正式门店顾问信息由活动系统提供。</p>`);
const render=A.render;A.render=function(...args){const route=A.parse();document.body.classList.toggle('activity-detail-mode',route.id==='U24'&&!['loading','error','offline'].includes(route.params.state));return render(...args);};
})();
