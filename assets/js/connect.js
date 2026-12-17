/* Menu and four-step project form. No server: the answers open in WhatsApp or email. */
(function(){
var $=function(i){return document.getElementById(i)};
var mb=$('menuBtn'),ml=$('menuList'),d=$('cf'),f=d.querySelector('form'),sets=f.querySelectorAll('fieldset'),lis=d.querySelectorAll('li'),n=0;
function menu(o){ml.hidden=!o;mb.setAttribute('aria-expanded',o)}
mb.onclick=function(){menu(ml.hidden)};
document.addEventListener('click',function(e){
 if(e.target!==mb)menu(false);
 if(e.target.closest('[data-connect]')){show(n);d.showModal();}
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false)});
function show(i){
 n=i;$('cfErr').textContent='';
 sets.forEach(function(s,k){s.hidden=k!==i});
 lis.forEach(function(l,k){l.classList.toggle('on',k===i)});
 $('cfStep').textContent='Step 0'+(i+1)+' of 04';$('cfNum').textContent='0'+(i+1)+' / 04';
 lis.forEach(function(l,k){l.classList.toggle('done',k<i)});
 $('cfBack').style.visibility=i?'visible':'hidden';
 $('cfMail').hidden=i<3;
 $('cfNext').textContent=i<3?'Continue →':'Send on WhatsApp';
}
$('cfX').onclick=function(){d.close()};
$('cfBack').onclick=function(){show(n-1)};
var t=new Date();t.setMinutes(t.getMinutes()-t.getTimezoneOffset());
f.elements['Meeting date'].min=t.toISOString().slice(0,10);
f.onsubmit=function(e){
 e.preventDefault();
 if(n===0&&!f.querySelector('[name=Services]:checked')){$('cfErr').textContent='Pick at least one service.';return}
 var bad=sets[n].querySelector(':invalid');
 if(bad){bad.reportValidity();return}
 if(n<3){show(n+1);return}
 var o={};new FormData(f).forEach(function(v,k){if(v.trim())o[k]=o[k]?o[k]+', '+v:v});
 var msg='New project enquiry\n'+Object.keys(o).map(function(k){return k+': '+o[k]}).join('\n');
 if(e.submitter&&e.submitter.value==='mail')location.href='mailto:kaiftnvr@gmail.com?subject='+encodeURIComponent('Project enquiry from '+o.Name)+'&body='+encodeURIComponent(msg);
 else window.open('https://wa.me/917652069454?text='+encodeURIComponent(msg),'_blank','noopener');
};
})();
