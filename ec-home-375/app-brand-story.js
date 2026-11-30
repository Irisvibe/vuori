/* Brand story · Figma 2894:16318. */
(function(){const A=VuoriApp,original=A.views.U07,base='assets/story2894/';
const image=(name,alt='',cls='')=>`<img src="${base+name}" alt="${A.esc(alt)}" class="${cls}">`;
A.views.U07=()=>{
 if(!['brand','story'].includes(A.q('type','brand')))return original();
 return `<article class="brand-story2894" data-node-id="2894:16318">
 <section class="brand-story-hero">${image('imgSubtract.png.webp?v=20261130-pages','','brand-story-horizon')}<h1>A New Perspective On<br>Performance Apparel<sup>™</sup></h1>${image('imgFrame2147217058.svg','','brand-story-waves')}</section>
 <div class="brand-story-intro"><p>VUORI源自美国加州海岸<br>从健身、冲浪、运动与艺术交融中汲取灵感<br>秉持「面料优先」理念，<br>将柔软舒适的触感，出色的运动性能<br>与简约考究的设计融于日常穿着<br>以全新视角，探索运动休闲服饰的更多可能性</p></div>
 <div class="brand-story-body">${image('imgFrame2147217520.svg','vuori','brand-story-display-wordmark')}
 <figure class="brand-story-film">${image('film-poster.png.webp?v=20261130-pages','Vuori 品牌影片封面')}</figure>
 <div class="brand-story-rise">${image('imgGroup.svg','Vuori 标识')}<p>The Rise. The Shine.</p></div>
 <div class="brand-story-themes" aria-label="品牌故事主题">${[['imgImageMovement.png.webp?v=20261130-pages','运动 MOVEMENT'],['imgImageNature.png.webp?v=20261130-pages','自然 NATURE'],['imgImageFabric.png.webp?v=20261130-pages','面料 FABRIC']].map(([file,alt])=>image(file,alt)).join('')}</div></div>
 <div class="brand-story-footer" aria-hidden="true">${image('imgImageFromCaliforniaCoast.png.webp?v=20261130-pages')}${image('imgImageFromCaliforniaCoast1.png.webp?v=20261130-pages')}</div>
 </article>`;
};
const render=A.render;A.render=function(...args){const parsed=A.parse();document.body.classList.toggle('brand-story-mode',parsed.id==='U07'&&['brand','story'].includes(parsed.params.type||'brand'));return render(...args);};
})();
