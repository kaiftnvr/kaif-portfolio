/* Poster scroll-reveal: the black section pins while scrolling; the 28 posters
   appear one by one at fixed random places (overlap allowed, all straight).
   After all 28 are visible the section releases and the page continues.
   Scrolling back up hides them again in reverse. */
(function(){
var track=document.getElementById('prTrack'),stage=document.getElementById('prStage');
if(!track||!stage)return;
var im=[].slice.call(stage.querySelectorAll('.prp')),N=im.length;
/* seeded pseudo-random so the layout is stable */
var seed=20261220;
function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
var spots=im.map(function(){
 return {x:2+rnd()*82,y:2+rnd()*62,w:13+rnd()*13};
});
function layout(){
 var W=stage.clientWidth,H=stage.clientHeight,mob=W<720;
 im.forEach(function(e,i){
  var sp=spots[i],w=(mob?Math.max(26,sp.w*1.9):sp.w)/100*W;
  w=Math.min(w,H*.62);
  e.style.width=w+'px';
  e.style.left=Math.min(sp.x/100*W,W-w-6)+'px';
  e.style.top=Math.min(sp.y/100*H,H-w*4/3-6)+'px';
  e.style.zIndex=i+1;
 });
}
var ticking=false;
function update(){
 ticking=false;
 var r=track.getBoundingClientRect();
 var total=track.offsetHeight-window.innerHeight;
 var prog=total>0?Math.min(1,Math.max(0,-r.top/total)):1;
 var shown=Math.round(prog*N);
 im.forEach(function(e,i){e.classList.toggle('on',i<shown);});
}
function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
layout();update();
window.addEventListener('resize',function(){layout();update();});
window.addEventListener('scroll',onScroll,{passive:true});
})();
