/* Smooth scroll animations: sections rise and fade in as they enter the screen, and the hero drifts slightly as you scroll. */
(function(){
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var home=document.getElementById('home');if(!home||!('IntersectionObserver' in window))return;
var html=document.documentElement;html.classList.add('mo');
var SEL=['#home section:not(#top) .label','#home section:not(#top) h2','#home section:not(#top) .pl','#home section:not(#top) .sh','#home section:not(#top) .sh2',
 '#about .cols > div','#toolkit .skl dt','#toolkit .skl dd','#home .hrow li','#home .cats a','#experiences .card','#home section:not(#top) .btns','#posters .pb','#philosophy .shot','#process .shot'].join(',');
var els=[].slice.call(home.querySelectorAll(SEL));
els.forEach(function(e){e.classList.add('rv');});
var io=new IntersectionObserver(function(en){
 var v=en.filter(function(x){return x.isIntersecting;}).sort(function(a,b){return a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left;});
 v.forEach(function(x,i){
  var e=x.target,d=Math.min(i,6)*90;io.unobserve(e);
  e.style.transitionDelay=d+'ms';
  requestAnimationFrame(function(){e.classList.add('in');});
  setTimeout(function(){e.classList.remove('rv','in');e.style.transitionDelay='';},d+1700);
 });
},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
els.forEach(function(e){io.observe(e);});
/* hero depth on scroll */
var h1=document.querySelector('#top h1'),me=document.querySelector('#top .me'),lede=document.querySelector('#top .lede'),raf=0;
function tick(){raf=0;if(home.hidden)return;var y=window.pageYOffset||0,vh=window.innerHeight||800;if(y>vh*1.3)return;
 if(h1)h1.style.transform='translate3d(0,'+(y*.09).toFixed(1)+'px,0)';
 if(me)me.style.transform='translate3d(0,'+(y*.16).toFixed(1)+'px,0)';
 if(lede)lede.style.opacity=(1-Math.min(1,y/(vh*.75))*.65).toFixed(3);}
addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(tick);},{passive:true});
})();
