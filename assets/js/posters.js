/* Posters section: each row of posters drifts sideways on its own. A poster fades in at one edge, is fully visible at the centre
   and fades out at the other edge. The first row moves left to right, a row with data-dir="-1" moves right to left.
   Visitors can also grab a row with the mouse or a finger and drag it either way, or flick it to speed it up.
   When they let go, the row slows back down to its own speed and direction. */
(function(){
function row(st){
var DIR=st.getAttribute('data-dir')==='-1'?-1:1;
var im=[].slice.call(st.querySelectorAll('.pp')),N=im.length,W=0,pw=0,slot=0,L=0,mob=false,raf=0,vis=true,last=0,off=0,vel=0,
 RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches,SLOT_SECONDS=2.6,HOVER_SCALE=1.45,
 hov=-1,leaveT=0,settleT=0,dragging=false,pid=null,sx=0,lastX=0,samples=[];
im.forEach(function(e){e.draggable=false;});
function size(){
 W=st.clientWidth;mob=W<720;
 pw=mob?Math.round(W*.42):Math.max(96,Math.min(230,W*.17));
 slot=mob?W*.36:W/N;L=mob?slot*N:W;
 st.style.height=Math.round(pw*4/3+(mob?28:40))+'px';
 im.forEach(function(e){e.style.width=pw+'px';});
}
function draw(){
 for(var i=0;i<N;i++){
  var xc=mob?(((W/2+(i-(N-1)/2)*slot+off)%L+L)%L):(((i+.5)*slot+off)%W+W)%W,p=xc/W,o=Math.max(0,1-Math.pow(Math.abs(2*p-1),2.4)),s=.8+.2*o,z=Math.round(o*100),e=im[i],live=o>=.15;
  if(hov>=0){
   if(i===hov){s=HOVER_SCALE;o=1;z=300;var hw=pw*s/2;xc=Math.max(hw,Math.min(W-hw,xc));live=true;}
   else{o*=.4;}
  }
  e.style.pointerEvents=live?'auto':'none';
  e.style.opacity=o.toFixed(3);
  e.style.zIndex=z;
  e.style.transform='translate3d('+(xc-pw/2).toFixed(1)+'px,-50%,0) scale('+s.toFixed(3)+')';
 }
}
function setHover(i){
 if(hov===i)return;
 hov=i;
 clearTimeout(settleT);st.classList.add('anim');
 if(i>=0){if(raf){cancelAnimationFrame(raf);raf=0;}}
 draw();
 if(i<0){kick();settleT=setTimeout(function(){st.classList.remove('anim');},460);}
}
function loop(now){
 raf=0;
 if(!last)last=now;
 var dt=Math.min(.05,(now-last)/1000);last=now;
 if(!dragging){
  off+=((RM?0:DIR*slot/SLOT_SECONDS)+vel)*dt;
  vel*=Math.exp(-2*dt);if(Math.abs(vel)<1)vel=0;
 }
 draw();
 if(vis&&!dragging&&hov<0&&(!RM||vel!==0))raf=requestAnimationFrame(loop);
}
function kick(){if(!raf&&vis&&hov<0&&!dragging&&(!RM||vel!==0)){last=0;raf=requestAnimationFrame(loop);}}
/* hover: stop the row and enlarge the poster under the cursor */
im.forEach(function(e,i){
 e.addEventListener('mouseenter',function(){if(dragging)return;clearTimeout(leaveT);setHover(i);});
 e.addEventListener('mouseleave',function(){leaveT=setTimeout(function(){setHover(-1);},80);});
});
document.addEventListener('touchstart',function(e){if(hov>=0&&!st.contains(e.target))setHover(-1);},{passive:true});
/* drag: follow the mouse or finger, flick to add speed, let go and the row returns to its own pace */
st.addEventListener('pointerdown',function(e){
 if(e.pointerType==='mouse'&&e.button!==0)return;
 pid=e.pointerId;sx=lastX=e.clientX;samples=[[e.timeStamp,e.clientX]];
});
st.addEventListener('pointermove',function(e){
 if(e.pointerId!==pid)return;
 if(!dragging){
  if(Math.abs(e.clientX-sx)<6)return;
  dragging=true;vel=0;lastX=sx;st.dataset.dragged='1';
  st.classList.add('drag');
  setHover(-1);
  if(raf){cancelAnimationFrame(raf);raf=0;}
  try{st.setPointerCapture(pid);}catch(x){}
 }
 off+=e.clientX-lastX;lastX=e.clientX;
 samples.push([e.timeStamp,e.clientX]);
 while(samples.length>2&&e.timeStamp-samples[0][0]>120)samples.shift();
 draw();
});
function end(e){
 if(e.pointerId!==pid)return;
 pid=null;
 if(!dragging)return;
 dragging=false;st.classList.remove('drag');setTimeout(function(){delete st.dataset.dragged;},150);
 var a=samples[0],b=samples[samples.length-1],dtm=b[0]-a[0],v=0;
 if(dtm>10&&e.timeStamp-b[0]<80)v=(b[1]-a[1])/(dtm/1000);
 vel=RM?0:Math.max(-3500,Math.min(3500,v));
 kick();
}
st.addEventListener('pointerup',end);
st.addEventListener('pointercancel',end);
size();draw();
window.addEventListener('resize',function(){size();draw();});
if('IntersectionObserver' in window){new IntersectionObserver(function(en){vis=en[0].isIntersecting;if(vis)kick();}).observe(st);}else{kick();}
kick();
}
[].slice.call(document.querySelectorAll('.pstage')).forEach(row);
})();
