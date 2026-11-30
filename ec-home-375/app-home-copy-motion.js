/* Home editorial copy entrance, activated once on entering the viewport. */
(function(){const A=VuoriApp;let observer;
const render=A.render;A.render=function(...args){observer?.disconnect();render(...args);if(A.route.id!=='U01')return;
 const labels=[...document.querySelectorAll('.h344-new-copy')];
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('is-copy-entering');observer.unobserve(entry.target);}},{root:document.querySelector('#app-content'),threshold:.3});
 labels.forEach(el=>observer.observe(el));
};})();
