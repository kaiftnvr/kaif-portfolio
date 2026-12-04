/* "Connect with Kaif": the button opens a small row of LinkedIn, WhatsApp and Email links in place. */
(function(){
var btn=document.getElementById('connectBtn'),box=document.getElementById('connectOpts');
if(!btn||!box)return;
var timer=0;
function open(){clearTimeout(timer);box.hidden=false;btn.setAttribute('aria-expanded','true');requestAnimationFrame(function(){requestAnimationFrame(function(){box.classList.add('open');});});}
function close(focus){box.classList.remove('open');btn.setAttribute('aria-expanded','false');clearTimeout(timer);timer=setTimeout(function(){box.hidden=true;},350);if(focus)btn.focus();}
btn.addEventListener('click',function(){if(btn.getAttribute('aria-expanded')==='true')close();else open();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&btn.getAttribute('aria-expanded')==='true')close(true);});
document.addEventListener('click',function(e){if(btn.getAttribute('aria-expanded')==='true'&&!e.target.closest('.connect'))close();});
window.addEventListener('hashchange',function(){if(btn.getAttribute('aria-expanded')==='true')close();});
})();
