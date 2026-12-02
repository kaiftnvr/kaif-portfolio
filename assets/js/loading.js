/* Loading screen: the white logo glows and dulls until the page has loaded, then fades out and the hero animation starts. */
(function(){
var h=document.documentElement,gone=false;
h.classList.add('is-loading');
function done(){
 if(gone)return;gone=true;
 var l=document.getElementById('loader');
 h.classList.remove('is-loading');
 if(l){l.classList.add('out');setTimeout(function(){if(l.parentNode)l.parentNode.removeChild(l);},800);}
}
function ready(){setTimeout(done,Math.max(0,1500-(window.performance&&performance.now?performance.now():0)));}
if(document.readyState==='complete')ready();else addEventListener('load',ready);
setTimeout(done,8000);
})();
