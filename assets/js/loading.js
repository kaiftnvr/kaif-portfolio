/* Loading screen: the signature writes itself in white until the page has loaded, then fades out and the hero animation starts. */
(function(){
var h=document.documentElement,gone=false;
h.classList.add('is-loading');
function done(){
 if(gone)return;gone=true;
 var l=document.getElementById('loader');
 h.classList.remove('is-loading');
 if(l){l.classList.add('out');setTimeout(function(){if(l.parentNode)l.parentNode.removeChild(l);},800);}
}
function ready(){var l=document.getElementById('loader'),rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,hold=rm?1200:(l&&parseInt(l.getAttribute('data-hold'),10))||1500;setTimeout(done,Math.max(0,hold-(window.performance&&performance.now?performance.now():0)));}
if(document.readyState==='complete')ready();else addEventListener('load',ready);
setTimeout(done,12000);
})();
