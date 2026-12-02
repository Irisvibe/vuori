/* Presale prototype: fixed order snapshots, two independent payment stages. */
(function(){
 const A=VuoriApp,S=A.state,H=A.actions,V=A.views,e=A.esc,money=A.money;
 const storeKey='vuori-presale-v1',campaignKey='vuori-presale-campaign-v1',DAY=86400000;
 const P=A.Presale={now:()=>Date.now(),version:'2026-11-27',draft:null};
 let campaign;
 try{campaign=JSON.parse(localStorage.getItem(campaignKey))}catch{}
 if(!campaign||!Number.isFinite(campaign.balanceEnd)){
  const today=new Date();today.setHours(0,0,0,0);const t=today.getTime();
  campaign={id:'HALO-PRE-DEMO',deposit:100,discount:0,depositStart:t,depositEnd:t+7*DAY,balanceStart:t+8*DAY,balanceEnd:t+11*DAY,shipHours:48};
  try{localStorage.setItem(campaignKey,JSON.stringify(campaign))}catch{}
 }
 P.campaign=campaign;
 const source=A.product('pdp3231-demo'),product={...source,id:'presale-demo',name:'Halo Mini Full Zip Hoodie',cn:'女士短款连帽衫 · 预售',presale:campaign};
 product.pdpConfig={...source.pdpConfig,styleCode:'PRE-HALO-DEMO',autoExpandInfo:true,skus:source.pdpConfig.skus.map(s=>({...s,id:s.id.replace(source.id,product.id)}))};
 A.D.products.push(product);A.extraPopularIds=[product.id,...A.extraPopularIds];
 try{const saved=JSON.parse(localStorage.getItem(storeKey)||'[]');if(Array.isArray(saved))for(const o of saved)if(o?.presale&&o.items?.length&&typeof o.id==='string'&&!S.orders.some(v=>v.id===o.id))S.orders.unshift(o)}catch{}
 const save=()=>{try{localStorage.setItem(storeKey,JSON.stringify(S.orders.filter(o=>o.presale)))}catch{}};
 const originalSave=A.save;A.save=()=>{originalSave();save()};
 const get=id=>S.orders.find(o=>o.id===id&&o.presale);
 const current=()=>get(A.q('id'));
 const selection=p=>A.PDP.selections[p.id]||{color:0,size:'',extra:{}};
 const cents=n=>Math.round(Number(n)*100);
 const date=t=>new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(t).replaceAll('/','月').replace(' ','日 ');
 const fullDate=t=>new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(t);
 const route=(id,o)=>({route:id,params:JSON.stringify({id:o.id})});
 const button=(label,action,data={},kind='')=>A.button(label,action,data,kind);
 const link=(label,id,o,kind='outline')=>button(label,'go',route(id,o),kind);
 const gate=()=>`<div class="ux-page">${A.gate()}</div>`;
 function close(o,reason){o.status='已关闭';o.presale.closeReason=reason;o.presale.closedAt=P.now();o.presale.forfeited=!!o.presale.depositPaidAt;o.paymentResult=null;save()}
 function sync(o){
  if(!o?.presale||o.status==='已关闭'||o.presale.balancePaidAt)return o;
  const p=o.presale,t=P.now();
  if(!p.depositPaidAt&&t>=p.depositDeadline)close(o,'deposit-timeout');
  else if(p.depositPaidAt&&t>=p.balanceEnd)close(o,'balance-timeout');
  else o.status=p.depositPaidAt?'待付尾款':'待支付';
  return o;
 }
 P.sync=sync;
 function phase(o){sync(o);const p=o.presale;if(o.status==='已关闭')return 'closed';if(p.balancePaidAt)return 'paid';if(!p.depositPaidAt)return 'deposit';return P.now()<p.balanceStart?'waiting':'balance'}
 P.phase=phase;
 const stage=o=>o.presale.depositPaidAt?'balance':'deposit';
 const due=o=>stage(o)==='deposit'?o.presale.deposit:o.presale.balance;
 const paid=o=>(o.presale.depositPaidAt?o.presale.deposit:0)+(o.presale.balancePaidAt?o.presale.balance:0);
 const pending=o=>o.presale.paymentPending===stage(o);
 const status=o=>({deposit:pending(o)?'定金确认中':'待付定金',waiting:'待付尾款',balance:pending(o)?'尾款确认中':'待付尾款',closed:'已关闭',paid:o.status})[phase(o)];
 const countDown=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return (s>=86400?Math.floor(s/86400)+'天 ':'')+[Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':')};
 const row=(label,value)=>`<div class="pre-money-row"><span>${label}</span><strong>${money(value)}</strong></div>`;
 const method=()=>'<div class="checkout-method"><span><img src="../ui-library/assets/checkout-confirmation/wechat.svg" alt="">微信支付</span><img src="../ui-library/assets/checkout-confirmation/radio-on.svg" alt="已选择微信支付" data-component="VUORI Spec/Radio · On"></div>';
 function notice(o){const p=o.presale,f=phase(o);
  const text={deposit:`请于${fullDate(p.depositDeadline)}前完成定金支付，逾期订单自动取消。`,waiting:`尾款支付尚未开始。请于${fullDate(p.balanceStart)}至${fullDate(p.balanceEnd)}支付尾款。`,balance:`尾款支付已开始，请于${fullDate(p.balanceEnd)}前完成支付。`,paid:`尾款已支付，预计在尾款支付后${p.shipHours}小时内发货。`,closed:p.closeReason==='balance-timeout'?'尾款支付已截止，订单已自动取消。已支付定金不予返还。':p.closeReason==='deposit-timeout'?'定金支付超时，订单已自动取消，未扣除定金。':'订单已取消，未扣除定金。'}[f];
  return `<div class="pre-notice" role="status" data-pre-phase="${f}"><strong>${e(status(o))}</strong><p>${e(text)}</p>${['waiting','balance'].includes(f)?'<p>尾款须单独支付，不与其他商品合并优惠；超时未付，订单自动取消，定金不予返还。</p>':''}</div>`;
 }
 function breakdown(o){
  const p=o.presale,f=phase(o);
  const steps=[{label:'定金',amount:p.deposit,state:p.depositPaidAt?'paid':f==='closed'?'closed':'current'},
   {label:'尾款',amount:p.balance,state:p.balancePaidAt?'paid':f==='closed'?'closed':['waiting','deposit'].includes(f)?'locked':'current'}];
  const labels={paid:'已支付',current:'待支付',locked:'未开始',closed:'已关闭'};
  return `<section class="pre-breakdown" aria-label="预售付款明细"><ol class="pre-stepper" aria-label="分阶段付款进度">${steps.map((step,index)=>`<li class="pre-stage is-${step.state}" ${step.state==='current'?'aria-current="step"':''}><span class="pre-stage-marker" aria-hidden="true">${step.state==='paid'?A.icon('check'):step.state==='locked'?'<img src="assets/presale/lock.svg" alt="">':step.state==='closed'?A.icon('close'):''}</span><div class="pre-stage-content"><div class="pre-stage-heading"><span>${step.label}<small>${labels[step.state]}</small></span><strong>${money(step.amount)}</strong></div>${index===0?`<div class="pre-stage-adjustment"><span>预售优惠</span><span>${p.discount?'-':''}${money(p.discount||0)}</span></div>`:''}</div></li>`).join('')}</ol></section>`;
 }

 function actions(o,card=false){const f=phase(o),inline=card?' inline':'';
  if(f==='deposit')return pending(o)?button('查询支付结果','pre-query',{id:o.id},inline):button('取消订单','cancel-order',{id:o.id},'outline'+inline)+button('支付定金','pre-pay',{id:o.id},inline);
  if(f==='waiting')return button('尾款未开始','pre-wait',{id:o.id},'outline'+inline);
  if(f==='balance')return button(pending(o)?'查询支付结果':'支付尾款',pending(o)?'pre-query':'pre-pay',{id:o.id},inline);
  if(f==='paid')return (['待收货','已完成'].includes(o.status)?link('查看物流','U16',o,'outline'+inline):'')+(o.status==='待收货'?button('确认收货','receive-order',{id:o.id},inline):'')+(['待发货','待收货','已完成','待评价'].includes(o.status)?link('申请发票','U43',o,'outline'+inline):'');
  return '';
 }
 P.bottom=(p,inModal)=>{
  const c=p.presale,t=P.now(),s=selection(p),sku=A.PDP.sku(p,s),closed=t>=c.depositEnd,notYet=t<c.depositStart,off=p.retired||A.q('state')==='retired',sold=inModal&&sku?.stock===0;
  return `<div class="pdp-bottom pre-pdp-bottom"><button class="pdp-small-action pdp-service" ${A.attr('support')} aria-label="联系客服"><img src="assets/pdp3101/3101-13953-imgVector3598.svg" alt=""></button><div class="pre-deposit-price"><small>定金</small><strong>${money(c.deposit)}</strong></div><button class="pdp-button" ${A.attr('pre-terms',{pid:p.id,intent:'presale'})} ${closed||notYet||off||sold?'disabled':''}>${off?'商品已下架':closed?'预售已结束':notYet?'预售未开始':sold?'所选尺码已售罄':'立即付定金'}</button></div>`;
 };
 const viewPDP=V.U08;V.U08=()=>{
  const html=viewPDP(),p=A.currentProduct();if(!p.presale)return html;
  const c=p.presale;
  return html.replace('<div class="pdp-style-meta">',`<div class="pre-product-banner"><div><strong>预售商品</strong><span>定金 ${money(c.deposit)} · 尾款 ${money(p.price-c.deposit-c.discount)}</span></div></div><div class="pdp-style-meta">`);
 };
 function validLine(line){const p=A.D.products.find(p=>p.id===line?.pid);if(!p?.presale||p.retired||line.qty!==1)return false;const sku=A.PDP.sku(p,line);if(!sku||sku.stock<1||cents(sku.price)!==cents(p.price))return false;
  const held=S.orders.filter(o=>o.presale&&o.status!=='已关闭').flatMap(o=>o.items).filter(i=>i.pid===line.pid&&i.skuId===sku.id).reduce((n,i)=>n+i.qty,0);
  return held<sku.stock;
 }
 const termsText=c=>`<ol class="pre-terms-list"><li>选择预售商品规格，点击“立即付定金”并提交订单，在规定时间内完成定金支付。</li><li>尾款支付时间为${fullDate(c.balanceStart)}至${fullDate(c.balanceEnd)}。请在“我的 — 我的订单”中单独支付尾款。</li><li>定金及尾款均须在规定时间内支付，否则订单自动取消。尾款超时未付，已支付定金无法返还。</li><li>尾款支付成功后，可在“我的订单”查看处理进程，预计${c.shipHours}小时内发货。</li></ol>`;
 H['pre-rules']=d=>{const p=A.product(d.pid);A.openSheet('预售规则',`<div class="pre-terms"><h3>预售付款说明</h3>${termsText(p.presale)}<p>商品总价${money(p.price)}，定金${money(p.presale.deposit)}，尾款${money(p.price-p.presale.deposit-p.presale.discount)}。</p>${button('知道了','close-sheet',{},'ux-gap')}</div>`,true)};
 function selectedLine(p){const s=selection(p),sku=A.PDP.sku(p,s);return {pid:p.id,color:s.color,size:s.size,extra:{...s.extra},qty:1,price:sku?.price,skuId:sku?.id,selected:true}}
 function continueCheckout(d,line){
  S.orders.forEach(sync);
  if(P.now()<d.campaign.depositStart||P.now()>=d.campaign.depositEnd){A.toast('当前不在定金支付时间内');return}
  if(!validLine(line)){A.toast('所选规格暂不可购买，请重新选择');return}
  d.line=line;S.presaleCheckout=d;S.checkoutItems=[structuredClone(line)];S.checkoutSource='presale';S.coupon=null;A.PDP.modal=null;A.closeSheet(true);A.startDemoAuth('U10');
 }
 H['pre-terms']=d=>{
  const p=A.product(d.pid);if(!p.presale||p.retired)return;
  if(P.now()<p.presale.depositStart||P.now()>=p.presale.depositEnd){A.toast('当前不在定金支付时间内');A.render(false);return}
  const consent=document.querySelector('#ux-sheet[open] [data-pdp-sku]')?A.PDP.modal?.presaleConsent:null;
  if(consent?.pid===p.id&&consent.termsAccepted){
   if(!selection(p).size){A.toast('请选择尺码');return}
   continueCheckout(consent,selectedLine(p));return;
  }
  P.draft={pid:p.id,line:null,campaign:structuredClone(p.presale),termsAccepted:false};
  A.openSheet('VUORI 预售条款',`<div class="centered-confirm pre-terms pre-terms-dialog"><img src="assets/wishlist2193/confirm-wordmark.svg" alt="Vuori"><h3 id="pre-terms-title">VUORI 预售条款</h3>${termsText(p.presale)}<label class="pre-check"><input class="ux-check" type="checkbox" id="pre-terms-consent"><span>我已阅读并同意以上条款，知晓尾款逾期未付时定金不予返还。</span></label><div class="ux-sheet-footer">${button('取消','close-sheet',{},'outline')}${button('同意并继续','pre-accept',{},'pre-accept-button')}</div></div>`,!!A.PDP.modal);
  document.querySelector('[data-ux="pre-accept"]').disabled=true;
 };
 document.addEventListener('change',event=>{
  if(event.target.id==='pre-terms-consent'){const b=document.querySelector('[data-ux="pre-accept"]');if(b)b.disabled=!event.target.checked}
  if(event.target.id==='pre-checkout-consent'){const b=document.querySelector('[data-ux="submit-order"]');if(b)b.disabled=!event.target.checked||!A.checkoutAddress()}
 });
 H['pre-accept']=()=>{
  const d=P.draft;if(!d||!document.querySelector('#pre-terms-consent')?.checked)return;
  d.termsAccepted=true;d.acceptedAt=P.now();const p=A.product(d.pid);
  if(!selection(p).size){H['pdp-open']({pid:p.id,intent:'presale'});if(A.PDP.modal)A.PDP.modal.presaleConsent=d;return}
  continueCheckout(d,selectedLine(p));
 };
 function checkoutDraft(){return S.checkoutSource==='presale'&&S.presaleCheckout?.termsAccepted&&S.checkoutItems.length===1&&S.checkoutItems[0].pid===S.presaleCheckout.line.pid?S.presaleCheckout:null}
 const checkoutView=V.U10;V.U10=()=>{
  const d=checkoutDraft();if(!d)return checkoutView();if(!S.member)return gate();
  const a=A.checkoutAddress(),c=d.campaign,line=d.line,total=line.price-c.discount,balance=total-c.deposit;
  const temp={items:[line],status:'待支付',presale:{...c,balance,depositDeadline:c.depositEnd}};
  return `<div class="ux-page checkout-page checkout-confirmation pre-checkout">${A.heading('确认订单')}<section class="ux-section checkout-delivery"><div class="checkout-section-heading"><h3>配送地址</h3><button class="checkout-address-wechat" ${A.attr('address-wechat')}>微信授权</button></div><button class="ux-listrow checkout-row-surface checkout-address" ${A.attr('checkout-address-list')}><span>${a?`<strong>${e(a.name)}</strong><p>${e(a.phone)}</p><p>${e(a.region+' '+a.detail)}</p>`:'添加收货地址'}</span>${A.icon('chevron')}</button></section><section class="ux-section checkout-products"><div class="checkout-products-heading"><h3>预售商品</h3><span>1 件商品</span></div><div class="checkout-product-list">${A.orderProductRow(line)}</div></section><section class="ux-section"><h3>分阶段付款</h3>${breakdown(temp)}<div class="pre-notice"><p>尾款支付时间：${fullDate(c.balanceStart)} — ${fullDate(c.balanceEnd)}</p><p>请在“我的订单”单独支付尾款。逾期未付，订单自动取消，定金不予返还。</p></div></section><section class="ux-section">${row('商品总价',line.price)}${row('预售优惠',c.discount)}${row('配送费',0)}${row('本次应付（定金）',c.deposit)}</section><section class="ux-section checkout-payment-method"><h3>支付方式</h3>${method()}</section><div class="ux-bottom checkout-bottom"><label class="pre-check"><input class="ux-check" type="checkbox" id="pre-checkout-consent" ${d.checkoutAccepted?'checked':''}><span>我已核对收货信息，并同意<button type="button" class="ux-link" ${A.attr('pre-rules',{pid:line.pid})}>预售条款</button></span></label><div class="pre-money-row"><span>合计（定金）</span><strong>${money(c.deposit)}</strong></div><button class="ux-btn" ${A.attr('submit-order')} ${d.checkoutAccepted&&a?'':'disabled'}>立即付定金</button></div></div>`;
 };
 document.addEventListener('change',event=>{if(event.target.id==='pre-checkout-consent'&&checkoutDraft())checkoutDraft().checkoutAccepted=event.target.checked});
 const submitOrder=H['submit-order'];H['submit-order']=(...args)=>{
  const d=checkoutDraft();if(!d){if(S.checkoutItems.some(line=>A.product(line.pid).presale)){A.toast('预售商品须从商品详情单独付定金');return}return submitOrder(...args)}if(!S.member||!d.checkoutAccepted)return;
  if(d.orderId){const o=get(d.orderId);sync(o);A.go(phase(o)==='deposit'?'U45':'U15',{id:o.id});return}
  const c=d.campaign,t=P.now(),address=A.checkoutAddress();S.orders.forEach(sync);
  if(t<c.depositStart||t>=c.depositEnd){A.toast('定金支付时间已结束');return}
  if(!address?.name||!address?.phone||!address?.region||!address?.detail){A.toast('请补全收货地址');return}
  if(!validLine(d.line)){A.toast('库存或价格已变化，请返回商品页重新确认');return}
  const total=d.line.price-c.discount,presale={...structuredClone(c),balance:total-c.deposit,depositDeadline:Math.min(t+15*60000,c.depositEnd),termsVersion:P.version,termsAcceptedAt:d.acceptedAt};
  if(cents(presale.balance)<0||cents(presale.deposit)+cents(presale.balance)!==cents(total)){A.toast('预售金额暂不可用');return}
  const o={id:'PRE'+t+'-'+S.orders.length,status:'待支付',items:[{...structuredClone(d.line),name:product.name}],total,presale,address:structuredClone(address),created:new Date(t).toISOString(),source:'presale',reservationUntil:presale.depositDeadline,quote:{subtotal:d.line.price,itemDiscount:0,orderDiscount:c.discount,couponDiscount:0,shipping:0,total,merchandisePayable:total}};
  S.orders.unshift(o);d.orderId=o.id;save();A.go('U45',{id:o.id},true);
 };
 const paymentView=V.U45;V.U45=()=>{
  const o=current();if(!o)return paymentView();if(!S.member)return gate();const f=phase(o),p=o.presale,enabled=['deposit','balance'].includes(f),s=stage(o),amount=due(o);
  return `<div class="ux-page checkout-page payment-design pre-payment"><section class="payment-design-summary"><p class="pre-payment-caption">${s==='deposit'?'预售定金':'预售尾款'}</p><p class="payment-design-amount"><span>¥</span><strong>${Number(amount).toFixed(2)}</strong></p><p class="payment-design-time">${enabled?`剩余支付时间 <span data-pre-countdown role="timer">${countDown((s==='deposit'?p.depositDeadline:p.balanceEnd)-P.now())}</span>`:e(status(o))}</p></section><section class="payment-design-method">${method()}</section><section class="ux-section">${notice(o)}${breakdown(o)}</section><div class="ux-bottom payment-design-bottom">${row(s==='deposit'?'待支付定金':'待支付尾款',amount)}${enabled?button(pending(o)?'查询支付结果':'去支付',pending(o)?'pre-query':'pre-pay',{id:o.id}):link('查看订单','U15',o,'')}</div></div>`;
 };
 H['pre-wait']=d=>{const o=get(d.id);if(o)A.toast('尾款将于'+fullDate(o.presale.balanceStart)+'开始支付')};
 H['pre-pay']=d=>{
  const o=get(d.id);if(!S.member||!o)return;const f=phase(o);if(!['deposit','balance'].includes(f)){A.toast(f==='waiting'?'尾款支付尚未开始':'订单当前不可支付');A.render(false);return}if(pending(o)){H['pre-query'](d);return}
  const s=stage(o);A.openSheet(s==='deposit'?'支付预售定金':'支付预售尾款',`<div class="pre-pay-sheet"><p class="pre-payment-caption">微信支付 · 本地演示</p><p class="pre-pay-amount">${money(due(o))}</p><p>本次仅支付${s==='deposit'?'定金':'尾款'}。</p><div class="ux-stack ux-gap">${[['success','模拟支付成功'],['cancelled','取消支付'],['failed','模拟支付失败'],['pending','模拟结果确认中']].map(([value,label])=>button(label,'pre-payment-result',{id:o.id,value,stage:s},value==='success'?'':'outline')).join('')}</div></div>`);
 };
 H['pre-payment-result']=d=>{
  const o=get(d.id);if(!o||!S.member)return;const f=phase(o),s=stage(o);
  if(!['deposit','balance'].includes(f)||d.stage!==s){A.toast('支付时间或订单状态已变化');A.closeSheet(true);A.render(false);return}
  if(pending(o)&&d.query!=='1')return;
  if(!['success','cancelled','failed','pending'].includes(d.value))return;
  const p=o.presale;
  if(d.value==='success'){
   if(s==='deposit'){p.depositPaidAt=P.now();o.status='待付尾款';o.reservationUntil=p.balanceEnd}else{p.balancePaidAt=P.now();o.status='待发货'}
   p.paymentPending=null;
  }else p.paymentPending=d.value==='pending'?s:null;
  p.lastPayment={stage:s,value:d.value,amount:s==='deposit'?p.deposit:p.balance,at:P.now()};save();A.go('U13',{id:o.id},true);
 };
 H['pre-query']=d=>{
  const o=get(d.id);if(!o||!S.member)return;if(!['deposit','balance'].includes(phase(o))||!pending(o)){A.go('U15',{id:o.id});return}
  const s=stage(o);A.openSheet('查询支付结果',`<p>支付结果确认中，请勿重复支付。</p><p class="ux-note ux-spaced">本地演示不会推断真实到账状态。</p><div class="ux-stack ux-gap">${button('模拟查单已支付','pre-payment-result',{id:o.id,stage:s,value:'success',query:'1'})}${button('模拟查单未支付','pre-payment-result',{id:o.id,stage:s,value:'failed',query:'1'},'outline')}</div>`);
 };
 const payDemo=H['pay-demo'];H['pay-demo']=(d,...rest)=>get(d.id)?H['pre-pay'](d):payDemo(d,...rest);
 const checkoutPay=H['checkout-pay'];H['checkout-pay']=(d,...rest)=>get(d.id)?H['pre-pay'](d):checkoutPay(d,...rest);
 const payResult=H['pay-result'];H['pay-result']=(d,...rest)=>get(d.id)?H['pre-payment-result']({...d,stage:d.stage||stage(get(d.id))}):payResult(d,...rest);
 const query=H['query-payment'];H['query-payment']=(d,...rest)=>get(d.id)?H['pre-query'](d):query(d,...rest);
 const cancel=H['cancel-order'];H['cancel-order']=(d,...rest)=>{
  const o=get(d.id);if(!o)return cancel(d,...rest);if(!S.member||phase(o)!=='deposit'||pending(o)){A.toast('当前预售订单不可取消');return}
  A.confirm('取消预售订单','尚未支付定金，取消后订单将关闭。','pre-cancel-confirm',{id:o.id});
 };
 H['pre-cancel-confirm']=d=>{const o=get(d.id);if(!o||!S.member||phase(o)!=='deposit'||pending(o))return;close(o,'user-cancelled');A.closeSheet(true);A.render(false)};
 const cancelConfirm=H['cancel-order-confirm'];H['cancel-order-confirm']=(d,...rest)=>get(d.id)?H['pre-cancel-confirm'](d):cancelConfirm(d,...rest);
 const resultView=V.U13;V.U13=()=>{
  const o=current();if(!o)return resultView();if(!S.member)return gate();const p=o.presale,r=p.lastPayment,f=phase(o),success=r?.value==='success'&&f!=='closed',title=f==='closed'?'订单已关闭':r?.value==='pending'?'支付结果确认中':success?r.stage==='deposit'?'定金支付成功':'尾款支付成功':r?.value==='cancelled'?'支付已取消':'支付未完成';
  const retry=!success&&['deposit','balance'].includes(f);
  const primary=retry?button(pending(o)?'查询支付结果':'继续支付',pending(o)?'pre-query':'pre-pay',{id:o.id}):link('查看订单','U15',o,'');
  return `<div class="ux-page checkout-page pre-result">${A.heading(title)}<section class="ux-section"><div class="ux-result checkout-row-surface"><div class="ux-result-icon">${A.icon(success?'check':r?.value==='pending'?'clock':'order')}</div><p class="pre-pay-amount">${money(r?.amount||due(o))}</p><p>${success?r.stage==='deposit'?'请按时前往“我的订单”完成尾款支付。':'订单已进入待发货状态。':'可到订单详情查看当前状态。'}</p></div>${success?'':notice(o)}</section>${success&&r.stage==='deposit'?`<section class="ux-section pre-follow"><h3>关注 Vuori 公众号</h3><p>及时获取预售尾款支付与订单资讯。</p>${button('查看公众号','pre-follow',{},'outline ux-gap')}</section>`:''}<div class="ux-bottom checkout-bottom pre-result-actions">${primary}<div class="pre-result-links">${retry?link('查看订单','U15',o,'pre-text-link'):''}${button('继续选购','go',{route:'U01'},'pre-text-link')}</div></div></div>`;
 };
 H['pre-follow']=()=>A.openSheet('Vuori 公众号',`<div class="pre-terms"><h3>微信搜索「Vuori」</h3><p>请在微信中搜索并关注品牌官方公众号。</p><p class="ux-note ux-spaced">本地原型未连接公众号或消息订阅，不会发送真实尾款通知，请以订单展示的支付时间为准。</p>${button('知道了','close-sheet',{},'ux-gap')}</div>`);
 P.orderMatchesStatus=(o,filter)=>filter==='全部'||(filter==='待支付'?['deposit','waiting','balance'].includes(phase(o)):filter==='退货 / 售后'?S.refunds.some(r=>r.order===o.id):o.status===filter);
 P.orderCard=o=>{
  const p=o.presale,f=phase(o);return `<article class="ux-ordercard vui-order-card pre-order-card" data-order-id="${e(o.id)}"><div class="vui-order-panel"><div class="vui-order-card-heading">${A.orderMetadata(o,true)}<span class="vui-order-status">${e(status(o))}</span></div><p class="pre-order-kind">预售订单</p><div class="order-list-products">${o.items.map(A.orderProductRow).join('')}</div><div class="pre-card-note">${f==='waiting'?'尾款 '+date(p.balanceStart)+' 开始支付':f==='balance'?'尾款截止 '+fullDate(p.balanceEnd):f==='closed'?p.forfeited?'尾款超时未付，定金不予返还':'订单已关闭':f==='paid'?'尾款已支付，订单处理中':'请在 '+fullDate(p.depositDeadline)+' 前支付定金'}</div><div class="vui-order-summary"><span>已付定金 ${money(p.depositPaidAt?p.deposit:0)}</span><strong>合计 ${money(o.total)}</strong></div></div><div class="ux-order-actions vui-order-panel">${link('查看订单','U15',o,'outline inline')}${actions(o,true)}</div></article>`;
 };
 const orderView=V.U15;V.U15=()=>{
  const o=current();if(!o)return orderView();if(!S.member)return gate();const p=o.presale;
  return `<div class="ux-page vui-order-page order22484-page pre-order-detail"><div class="order22484-status"><h2>${e(status(o))}</h2></div><div class="order22484-card"><section class="order22484-address"><h3>收货信息</h3><p class="order22484-recipient"><span>${e(o.address.name)}</span><span>${e(o.address.phone)}</span></p><p>${e(o.address.region+' '+o.address.detail)}</p></section><section class="order22484-info"><h3>订单信息</h3>${A.orderMetadata(o)}<p class="pre-order-kind">预售订单 · 微信支付</p></section><section class="pre-order-stages">${notice(o)}${breakdown(o)}${p.depositPaidAt?`<p class="ux-note">定金支付 ${fullDate(p.depositPaidAt)}</p>`:''}${p.balancePaidAt?`<p class="ux-note">尾款支付 ${fullDate(p.balancePaidAt)}</p>`:''}</section><section class="order22484-products"><h3>订单商品</h3>${o.items.map(A.orderProductRow).join('')}</section><section class="order22484-amount"><h3>费用明细</h3>${row('商品金额',o.quote.subtotal)}${row('预售优惠',p.discount)}${row('配送费',0)}${row('订单总额',o.total)}<div class="order22484-total"><span>实付金额</span><strong>${money(paid(o))}</strong></div></section></div><div class="ux-bottom order22484-bottom">${actions(o)||button('继续选购','go',{route:'U01'},'outline')}</div></div>`;
 };
 const listView=V.U14;V.U14=()=>{S.orders.forEach(sync);return listView()};
 // Refresh only at stage boundaries; update the payment clock without replacing focused controls.
 let timer;
 const originalRender=A.render;A.render=function(...args){
  clearTimeout(timer);S.orders.forEach(sync);originalRender(...args);
  const visible=['U14','U15','U45','U13','U30'].includes(A.route.id);if(!visible)return;
  const boundary=()=>{
   const t=P.now();return S.orders.filter(o=>o.presale&&!['closed','paid'].includes(phase(o))).flatMap(o=>o.presale.depositPaidAt?[o.presale.balanceStart,o.presale.balanceEnd]:[o.presale.depositDeadline]).filter(v=>v>t).sort((a,b)=>a-b)[0];
  };
  const before=S.orders.filter(o=>o.presale).map(o=>o.id+':'+phase(o)).join('|');
  function tick(){
   S.orders.forEach(sync);const after=S.orders.filter(o=>o.presale).map(o=>o.id+':'+phase(o)).join('|');if(after!==before){A.render(false);return}
   const o=current(),clock=document.querySelector('[data-pre-countdown]');if(o&&clock)clock.textContent=countDown((stage(o)==='deposit'?o.presale.depositDeadline:o.presale.balanceEnd)-P.now());
   const next=boundary();if(next)timer=setTimeout(tick,Math.min(1000,Math.max(1,next-P.now())));
  }
  if(boundary())timer=setTimeout(tick,Math.min(1000,Math.max(1,boundary()-P.now())));
 };
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.orders.some(o=>o.presale))A.render(false)});
 // Prevent direct legacy buy/add calls from putting a presale SKU into a mixed shopping bag.
 const openSku=H.sku;H.sku=(d,...rest)=>{
  const p=A.product(d.pid);if(!p.presale)return openSku(d,...rest);
  const s=A.PDP.select(p);s.color=Number(d.color??S.cardColors[p.id]??s.color);
  H['pdp-open']({pid:p.id,intent:'presale',quick:'1'});
 };
 const buyCheckout=A.beginBuyCheckout;A.beginBuyCheckout=(line,...rest)=>{
  if(!A.product(line.pid).presale)return buyCheckout(line,...rest);
  Object.assign(A.PDP.select(A.product(line.pid)),{color:line.color,size:line.size,extra:line.extra||{}});
  H['pdp-open']({pid:line.pid,intent:'presale'});
 };
 for(const action of ['pdp-confirm','pdp-buy']){const original=H[action];H[action]=(...args)=>A.PDP.modal&&A.product(A.PDP.modal.pid).presale?H['pre-terms']({pid:A.PDP.modal.pid}):original(...args)}
})();
