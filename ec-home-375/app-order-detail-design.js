/* Order detail · Figma 2894:22484. Data and transaction handlers stay dynamic. */
(function(){const A=VuoriApp,S=A.state,e=A.esc,original=A.views.U15;
function item(row){const p=A.product(row.pid),name=(p.cn||p.name).replace(/^Halo /,''),collection=p.fabric==='DreamKnit'?'DreamKnit™':p.name,rawImage=row.image||p.image,source=/^(assets\/|https?:|data:|blob:)/.test(rawImage)?rawImage:'assets/'+rawImage;return `<article class="order22484-item"><img src="${e(source)}" alt="${e(name)}"><div class="order22484-product-info"><p>${e(collection)}</p><p>${e(name)}</p><p class="order22484-sku"><span>${e(p.colors[row.color]?.[0]||'')}</span><span class="order22484-size"> / ${e(row.size||'')}</span></p><div><span>${A.money(row.price??p.price)}</span><span>× ${row.qty}</span></div></div></article>`;}
A.orderProductRow=item;
A.views.U15=()=>{
 const storeOrder=S.storeOrders?.find(order=>order.id===A.q('id'));
 if(S.member&&storeOrder)return `<div class="ux-page vui-order-page order22484-page store-order-detail"><div class="order22484-status"><h2>${e(storeOrder.status)}</h2></div><div class="order22484-card"><section class="order22484-info"><h3>订单信息</h3>${A.orderMetadata(storeOrder)}${A.orderPlacedAt(storeOrder)}<p class="order-store-name"><span>下单门店</span><span>${e(storeOrder.storeName)}</span></p></section><section class="order22484-products"><h3>订单商品</h3>${storeOrder.items.map(item).join('')}</section><section class="order22484-amount"><div class="order22484-total"><span>实付金额</span><strong>${A.money(storeOrder.total)}</strong></div></section></div><div class="ux-bottom order22484-bottom">${A.button('查看下单门店','go',{route:'U38',params:JSON.stringify({id:storeOrder.storeId})},'outline')}</div></div>`;
 const previous=original();if(!S.member)return previous;
 const order=A.currentOrder();if(!order)return previous;
 const map={unpaid:'待支付',partial:'部分发货',refund:'售后处理中',unknown:'支付确认中'};
 const status=map[A.q('state')]||(order.status==='待支付'&&order.paymentResult==='pending'?'支付确认中':order.status);
 const qty=order.items.reduce((n,row)=>n+Number(row.qty),0),address=order.address;
 const quote=order.quote,subtotal=quote?.subtotal??A.total(order.items),shipping=quote?.shipping??0,paid=order.total??quote?.total??subtotal;
 const discount=quote?Number(quote.itemDiscount||0)+Number(quote.orderDiscount||0)+Number(quote.couponDiscount||0):Math.max(0,subtotal+shipping-paid);
 const eligible=['待发货','待收货','待评价','已完成'].includes(status),tracking=['待收货','已完成','部分发货'].includes(status);
 const button=(label,action,data={},kind='outline')=>A.button(label,action,data,kind);
 let actions=eligible?button(A.MemberCenter.invoices[order.id]?'查看发票申请':'申请发票','go',{route:'U43',params:JSON.stringify({id:order.id})}):'';
 if(tracking)actions+=button('查看物流','go',{route:'U16',params:JSON.stringify({id:order.id})});
 if(status==='待收货')actions+=button('确认收货','receive-order',{id:order.id},'');
 else if(status==='待支付')actions+=button('取消订单','cancel-order',{id:order.id})+button('立即付款','pay-demo',{id:order.id},'');
 else if(status==='支付确认中')actions+=button('查询支付结果','query-payment',{id:order.id},'');
 else if(status==='待发货')actions+=button('取消订单','cancel-order',{id:order.id});
 if(!actions)actions=button('继续选购','go',{route:'U03'},'');
 const extra=A.orderReturnActions(order),records=S.refunds.some(r=>r.order===order.id);
 return `<div class="ux-page vui-order-page order22484-page" data-node-id="2894:22484"><div class="order22484-status"><h2>${e(status)}</h2></div>
 <div class="order22484-card"><section class="order22484-address"><h3>收货信息</h3><p class="order22484-recipient"><span>${e(address?.name||'体验用户')}</span><span>${e((address?.phone||'13800000000').replace(/(\d{3})\d{4}/,'$1 **** '))}</span></p><p class="order22484-address-line">${e(address?address.region+' '+address.detail:'示例收货地址 · 仅用于界面演示')}</p></section>
 <section class="order22484-info"><h3>订单信息</h3><div class="order22484-number"><span>订单号</span><span>${e(order.id)}</span><button type="button" ${A.attr('copy-demo',{value:order.id,label:'订单号'})} aria-label="复制订单号"><img src="assets/order-detail2894/order-reference.svg" alt=""></button></div>${A.orderPlacedAt(order)}</section>
 <section class="order22484-products"><div class="order22484-heading"><h3>订单商品</h3><span>${qty} 件商品</span></div>${order.items.map(item).join('')}</section>
 <section class="order22484-amount"><h3>费用明细</h3>${[['商品金额',subtotal],['优惠金额',discount],['配送费',shipping]].map(([label,value])=>`<p><span>${label}</span><span>${A.money(value)}</span></p>`).join('')}<div class="order22484-total"><span>${status==='待支付'?'应付金额':'实付金额'}</span><strong>${A.money(paid)}</strong></div></section></div>
 ${extra||records?`<div class="order22484-services">${extra?`<div class="ux-order-actions">${extra}</div>`:''}${records?A.row('退货 / 退款记录','go',{route:'U17',params:JSON.stringify({order:order.id})}):''}</div>`:''}
 <div class="ux-bottom order22484-bottom">${actions}</div></div>`;
};})();
