/* Router and project data. Views are switched by the URL hash (#cv, #contact, #hive ...). */
(function(){
var CFG={tannexSite:"https://www.tannexleather.com",behance:"https://www.behance.net/kaiftanveerxfx"};
/* Folder icon (frosted glass front, papers behind). One instance per folder, so ids carry a suffix. */
var FLAP='M40 56H100Q108 56 113 63L122 76Q127 83 135 83H196Q216 83 216 103V150Q216 168 198 168H42Q24 168 24 150V72Q24 56 40 56Z';
function folderScene(u,im){
 var back='<rect x="28" y="30" width="184" height="132" rx="16" fill="url(#bk'+u+')"/>';
 if(im){
  function pic(k,x,y,w,h,rot){var cx=x+w/2,cy=y+h/2;return '<g transform="rotate('+rot+' '+cx+' '+cy+')"><clipPath id="pc'+u+k+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6"/></clipPath><image href="'+im[k]+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc'+u+k+')"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="none" stroke="#fff" stroke-opacity=".35"/></g>';}
  return back+pic(0,40,24,62,86,-5)+pic(2,158,38,52,76,4)+pic(1,98,28,66,88,0);
 }
 return back+
 '<g transform="rotate(-3 92 62)"><rect x="46" y="22" width="92" height="82" rx="8" fill="#f4f4f5"/><rect x="58" y="34" width="62" height="7" rx="3.5" fill="#d2d2d5"/><rect x="58" y="50" width="70" height="4" rx="2" fill="#e0e0e3"/><rect x="58" y="60" width="54" height="4" rx="2" fill="#e0e0e3"/></g>'+
 '<rect x="110" y="30" width="46" height="72" rx="7" fill="#ececee"/><rect x="118" y="42" width="30" height="4" rx="2" fill="#d6d6d9"/><rect x="118" y="54" width="22" height="4" rx="2" fill="#d6d6d9"/>'+
 '<rect x="152" y="42" width="42" height="62" rx="7" fill="#f6f6f7"/><rect x="160" y="54" width="26" height="4" rx="2" fill="#dcdce0"/><rect x="160" y="64" width="20" height="4" rx="2" fill="#dcdce0"/>';
}
var FI={
 cremm:['assets/img/folders/cremm-1.jpg','assets/img/folders/cremm-2.jpg','assets/img/folders/cremm-3.jpg'],
 wallace:['assets/img/folders/wallace-1.jpg','assets/img/folders/wallace-2.jpg','assets/img/folders/wallace-3.jpg'],
 hive:['assets/img/folders/hive-1.jpg','assets/img/folders/hive-2.jpg','assets/img/folders/hive-3.jpg'],
 posters:['assets/img/folders/art-1.jpg','assets/img/folders/art-2.jpg','assets/img/folders/art-3.jpg'],
 tannex:['assets/img/folders/tannex-1.jpg','assets/img/folders/tannex-2.jpg','assets/img/folders/tannex-3.jpg'],
 dentora:['assets/img/folders/dentora-1.jpg','assets/img/folders/dentora-2.jpg','assets/img/folders/dentora-3.jpg'],
 brewn:['assets/img/folders/brewn-1.jpg','assets/img/folders/brewn-2.jpg','assets/img/folders/brewn-3.jpg'],
 primeshine:['assets/img/folders/primeshine-1.jpg','assets/img/folders/primeshine-2.jpg','assets/img/folders/primeshine-3.jpg']
};
function folderSVG(i,im){
 var u='f'+i;
 return '<svg viewBox="0 0 240 200" aria-hidden="true" focusable="false"><defs>'+
 '<linearGradient id="bk'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2e30"/><stop offset="1" stop-color="#151516"/></linearGradient>'+
 '<linearGradient id="fg'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".45" stop-color="#8a8a8d" stop-opacity=".38"/><stop offset="1" stop-color="#101011" stop-opacity=".80"/></linearGradient>'+
 '<clipPath id="fc'+u+'"><path d="'+FLAP+'"/></clipPath>'+
 '<filter id="bl'+u+'" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>'+
 '<filter id="sh'+u+'" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="6"/></filter>'+
 '<g id="sc'+u+'">'+folderScene(u,im)+'</g></defs>'+
 '<ellipse cx="120" cy="182" rx="84" ry="8" fill="#000" opacity=".28" filter="url(#sh'+u+')"/>'+
 '<use href="#sc'+u+'"/>'+
 '<g clip-path="url(#fc'+u+')"><g filter="url(#bl'+u+')"><use href="#sc'+u+'"/></g></g>'+
 '<path d="'+FLAP+'" fill="url(#fg'+u+')" stroke="#fff" stroke-opacity=".22"/></svg>';
}
var P={
 tannex:{t:"Tannex Leather",g:"Website Design · UI Design · Front-end Development",b:["An independent digital design and development project for Tannex Leather. From the overall visual direction to the interface and front-end implementation, the website was designed to establish a cohesive digital presence for the brand.","Alongside the website I developed brand identity assets and catalogue layouts for Tannex Leather, and manage its social media content."],l:"site",lt:"Visit the Tannex Leather website",back:["experiences","Back to digital experiences"],img:"assets/img/projects/tannex.jpg",alt:"The Tannex Leather website homepage"},
 cremm:{t:"Cremm Coffee House",g:"Brand identity",b:["A concept identity for a coffee house: logo, wordmark, packaging, signage-style visuals and social media assets.","The full brand case study is below: the logo and cup mark, the colour palette, mockups, the shopfront and poster designs."],l:"be",lt:"See Cremm on Behance",img:"assets/img/projects/cremm-case-study.jpg",alt:"Cremm Coffee House brand case study: logo, cup, colour palette, mockups, shopfront and poster designs"},
 wallace:{t:"WALLACE",g:"Brand identity",b:["A concept identity for a western denim label: logo mark, typography, colour and pattern guidelines.","The full brand case study is below: the logo, the leather label on a denim pocket, the logo grid, the campaign line and the photography."],l:"be",lt:"See WALLACE on Behance",img:"assets/img/projects/wallace-case-study.jpg",alt:"Wallace brand case study: the logo over a rider on horseback, the leather label on a denim pocket, the logo grid, the line Made to endure, and campaign photography"},
 hive:{t:"Hive",g:"Brand identity",b:["A concept identity for HIVE, a home-management platform that keeps household tasks, bills, groceries, schedules and reminders in one place. The logo mark is built to scale from an app icon up to product UI.","The full brand case study is below: the logo and its grid, the Honey Gold colour, the typography, the app icon in several colours, and the campaign."],l:"be",lt:"See Hive on Behance",imgs:["assets/img/projects/hive-case-study-1.jpg","assets/img/projects/hive-case-study-2.jpg"],alts:["Hive brand case study: the HIVE wordmark over an architects’ studio, the logo, the logo grid and the Honey Gold colour","Hive brand case study: typography, the H app icon in several colours, a phone home screen and the campaign line, a better way to track your bills"]},
 dentora:{t:"Dentora",g:"Website Design · UI Design",note:"Self-oriented project, not commercial",b:["Dentora is a website for a modern dental clinic. It introduces the clinic, its treatments and its dentists, and guides every visitor towards booking an appointment, with clear calls to action in the top banner, the navigation and the opening screen.","My role: I completely designed this website myself. That covers the full web design and all the creatives."],links:[["Visit the Dentora website","https://dentora-phi.vercel.app/"]],l:"none",img:"assets/img/shipped/dentora.jpg",alt:"Dentora website: the headline Your smile deserves a better kind of care, with a dentist at work in an arch-shaped photo",back:["experiences","Back to digital experiences"]},
 brewn:{t:"Brewn Cafe",g:"Website Design · UI Design",note:"Self-oriented project, not commercial",b:["Brewn is a website for a cafe in Vishnupuri, Kanpur. It shows the menu, the atmosphere and a photo gallery, tells visitors how to find the cafe, covers private events and table QR codes, and keeps a Book a Table button on every page.","My role: I completely designed this website myself. That covers the full web design and all the creatives."],links:[["Visit the Brewn website","https://brewnkanpur.vercel.app/"]],l:"none",img:"assets/img/shipped/brewn.jpg",alt:"Brewn Cafe website: a dark section with photos of a cafe interior, two coffees with cake, a burger with fries, and the headline A place to slow down, connect and enjoy",back:["experiences","Back to digital experiences"]},
 primeshine:{t:"PrimeShine Solutions",g:"Website Design · UI Design",note:"Self-oriented project, not commercial",b:["PrimeShine Solutions is a website for a nationwide cleaning and facility services company. It presents residential and commercial cleaning, the industries served, locations, pricing and a five-step process, and steers every visitor towards a free quote. All contact details, figures and prices on it are placeholders.","My role: I completely designed this website myself. That covers the full web design and all the creatives."],links:[["Visit the PrimeShine website","https://primeshinesoloutions.vercel.app/"]],l:"none",img:"assets/img/shipped/primeshine.jpg",alt:"PrimeShine Solutions website: the headline A cleaner space, a better standard over a photo of a technician running a floor scrubber",back:["experiences","Back to digital experiences"]},
 zoe:{t:"Zoe",g:"AI assistant · In progress",b:["An AI assistant for freelancers and small businesses. It helps manage clients, projects, deadlines and payments without doing everything by hand.","Most businesses don’t want another chatbot. They want to save time, avoid missed payments and keep client work organised, and Zoe is built around that.","Say a client writes: can you also make three more Instagram posts, and deliver everything by Friday. Zoe spots the new request and checks it against the original scope. It flags the extra work, estimates the effect on the deadline and drafts a professional reply for approval. Once approved, it updates the project.","Version 1 has five features:"],f:["AI client manager","Smart project tracker","Payment tracker","AI communication assistant","Business intelligence"],n:"Business intelligence answers questions like which client owes me the most, or which project is overdue.",x:"I am building it myself, from scratch. It is still in progress.",l:"none",art:"neural",imgs:["assets/img/zoe/zoe-code.jpg"],alts:["Photo of a laptop screen showing the Python code for Zoe, Creative Intelligence, version 0.1, in Visual Studio Code"]}
};
var C={
 graphic:{t:"Graphic design projects",i:[],s:[["Art Library","posters"]]},
 posters:{t:"Art Library",i:[],n:"Twenty-eight visual compositions, in sequence",grid:4,pids:[1,2,3,4,5,6,7,15,16,17,18,19,20,21,22,23,24,25,26,27,28,8,9,10,11,12,13,14],imgs:["assets/img/posters/poster-1.jpg", "assets/img/posters/poster-2.jpg", "assets/img/posters/poster-3.jpg", "assets/img/posters/poster-4.jpg", "assets/img/posters/poster-5.jpg", "assets/img/posters/poster-6.jpg", "assets/img/posters/poster-7.jpg", "assets/img/posters/poster-15.jpg", "assets/img/posters/poster-16.jpg", "assets/img/posters/poster-17.jpg", "assets/img/posters/poster-18.jpg", "assets/img/posters/poster-19.jpg", "assets/img/posters/poster-20.jpg", "assets/img/posters/poster-21.jpg","assets/img/posters/poster-22.jpg","assets/img/posters/poster-23.jpg","assets/img/posters/poster-24.jpg","assets/img/posters/poster-25.jpg","assets/img/posters/poster-26.jpg","assets/img/posters/poster-27.jpg","assets/img/posters/poster-28.jpg", "assets/img/posters/poster-8.jpg", "assets/img/posters/poster-9.jpg", "assets/img/posters/poster-10.jpg", "assets/img/posters/poster-11.jpg", "assets/img/posters/poster-12.jpg", "assets/img/posters/poster-13.jpg", "assets/img/posters/poster-14.jpg"],alts:["Poster for Terrain, personalized shoes: Go beyond the ordinary, find your wild side. A hiking boot in front of hikers on rocks", "Poster: A study in meat and heat, raw cut precision. Three slices of steak on a fork against an orange pattern", "Poster for Cetaphil Sun SPF 50+: a giant tube of sun gel on a beach with tiny sunbathers", "Poster for Lockwood Real Estate: a modern hillside house among trees, properties for sale", "Poster: Xbox Elite controller glowing green on a black background", "Poster for Tannex: a pair of brown leather Oxford shoes under the line about class", "Black Friday poster for Kross: 30% off on 27 November 2026, a model in a brown leather jacket and jeans", "Poster for a fitness and wellness brand: Train better, live stronger, with a red dumbbell on a cream background", "Poster for Design Studios: Design bigger, think bolder, with a yellow and navy statue head", "Poster for Matrix Network, global software system v2.0: a tall stack of server racks in red and navy halftone", "Poster for Quantum Intelligence, Aero.ai: a jet streaking through colourful light with layered yellow and cream type", "Poster for a university symposium: Think beyond limits, in maroon and cream with an open book, arches and a column", "Poster: Build, ship, scale, SaaS and cloud architecture, in white and red type on black with a wireframe sphere", "Poster for a cultural forum: Form and sound alive, in orange and indigo with a sculpted head and a trumpet", "Poster: Turning raw research into product clarity, in cream and mint type on deep green, with a frosted-glass folder of wireframes and the tags Research, Insights and Systems", "Poster: Dream big, build lean, launch fast, in white type on a black blueprint grid, crossed by orange warning-tape ribbons reading Nextgen Lab 2026 Edition", "Poster: See beyond noise, in black and blue type on warm paper, beside a grainy dark silhouette wearing a glowing blue visor", "Poster: Build systems that scale fast, from Nova Studio, on a frosted-glass folder panel in front of a glowing 3D blue spiral", "Poster: Pure Momentum, in huge white condensed type over flowing purple and chrome liquid shapes with grain", "Poster: Less is more. A hand holds a phone showing a profile card for Kaif Tanveer, Digital Brand and Web Designer, in front of large grey year numerals", "Poster: Aim high, in white-to-grey type over a soft-focus snowy mountain peak in blue light, with a K2 mark at the top and a thin white grid of lines across the image", "Poster for Forza Horizon 5: a white sports car on a dirt road heading toward a hillside town", "Poster for The Crisis: a soldier crouching with a rifle in an orange dust storm", "Poster for Ghost of Yōtei: a lone samurai in a straw hat standing in frosted grass under blue light", "Poster for Sekiro Shadows Reborn: a close-up of a warrior's face, half in shadow and half lit red", "Poster for The Outlaws: a man in a vest and white jacket with smoke across his face", "Poster for 007 First Light: a man aiming a pistol with a Land Rover Defender driving behind him", "Poster for Uncharted 4, A Thief's End: two men on a motorbike with an armoured truck behind them"],bk:["graphic","Back to graphic design projects"]},
 brand:{t:"Brand identity projects",i:[],s:[["Cremm Coffee House","cremm"],["WALLACE","wallace"],["Hive","hive"]]},
 digital:{t:"Digital design projects",i:[],s:[["Tannex Leather","tannex"],["Dentora","dentora"],["Brewn Cafe","brewn"],["PrimeShine Solutions","primeshine"]]},
 motion:{t:"Motion design projects",i:[],vids:[{t:"Kross Fit promo, 30 seconds",src:"assets/video/kross-fit-promo.mp4",poster:"assets/img/motion/kross-fit-promo.jpg",alt:"Kross Fit promo video, 30 seconds"},{t:"FIDES promo, 20 seconds",src:"assets/video/fides-promo.mp4",poster:"assets/img/motion/fides-promo.jpg",alt:"FIDES promo video, 20 seconds"}]},
 commercial:{t:"Commercial projects",i:[],s:[["Tannex Leather","tannex"]]},
 tech:{t:"Tech projects",i:[],s:[["Zoe","zoe"]]},
 threed:{t:"Three-dimensional visuals",i:[],s:[["Interior and exterior design","interior"],["Modeling","modeling"]],bk:["types","Back to all types"]},
 interior:{t:"Interior and exterior design",i:[],s:[["Room 01","room01"]],bk:["threed","Back to three-dimensional visuals"]},
 room01:{t:"Room 01",i:[],n:"Interior design visuals with textured materials",imgs:["assets/img/interior/bedroom.jpg","assets/img/interior/office-lounge.jpg","assets/img/interior/living-room.jpg"],alts:["Warm minimalist bedroom with a low upholstered bed, layered cushions, two bedside tables and a soft rug","Warm minimalist office lounge with a desk and leather office chair, two leather lounge chairs and a marble coffee table","Neutral living room with a leather sofa, a marble coffee table, a lounge chair and an arched floor lamp"],bk:["interior","Back to interior and exterior design"]},
 modeling:{t:"Modeling",i:[],n:"Three-dimensional modeling projects will appear here",bk:["threed","Back to three-dimensional visuals"]}
};
var F={};
function rowEl(i,x,link){
 var li=document.createElement('li'),e=document.createElement(link?'a':'div');e.className='row';if(link)e.href='#'+link;
 var n=document.createElement('span');n.className='n';n.textContent=('0'+(i+1)).slice(-2);
 var d=document.createElement('div'),h3=document.createElement('h3'),tg=document.createElement('span');
 h3.textContent=x.t;tg.className='t';tg.textContent=x.g;d.appendChild(h3);d.appendChild(tg);
 var q=document.createElement('p');q.textContent=x.b[0];
 e.appendChild(n);e.appendChild(d);e.appendChild(q);li.appendChild(e);return li;
}
function tiles(cg){
 var ts=[].slice.call(cg.querySelectorAll('.tile')),cols=(getComputedStyle(cg).gridTemplateColumns.split(' ').length)||7;
 ts.forEach(function(t,i){t._d=(i%cols)+Math.floor(i/cols);t.style.setProperty('--d',t._d);});
 function show(list){var base=Math.min.apply(null,list.map(function(t){return t._d;}));list.forEach(function(t){t.style.animationDelay=((t._d-base)*110)+'ms';t.classList.add('in');});}
 if(!('IntersectionObserver' in window)){show(ts);return;}
 var io=new IntersectionObserver(function(en){var v=en.filter(function(e){return e.isIntersecting;}).map(function(e){return e.target;});if(v.length){show(v);v.forEach(function(t){io.unobserve(t);});}},{threshold:.15});
 ts.forEach(function(t){io.observe(t);});
}
var h=document.getElementById('home'),c=document.getElementById('contactpage'),p=document.getElementById('projectpage'),cp=document.getElementById('catpage'),T=document.title;
var wasSub=false;
function jumpTo(y){var de=document.documentElement,old=de.style.scrollBehavior;de.style.scrollBehavior='auto';window.scrollTo(0,y);de.style.scrollBehavior=old;}
function r(){
 if(window.NN)window.NN.stop();
 var k=location.hash.slice(1),pr=P[k],cat=C[k],cv=k==='cv';
 h.hidden=!!(pr||cat||cv||k==='contact');c.hidden=k!=='contact';p.hidden=!pr;cp.hidden=!cat;document.getElementById('cvpage').hidden=!cv;
 if(cv){document.title='CV | Kaif Tanveer';jumpTo(0);}
 else if(cat){
  document.title=cat.t+' | Kaif Tanveer';
  document.getElementById('cTitle').textContent=cat.t;
  var ul=document.getElementById('cList'),nt=document.getElementById('cNote');ul.textContent='';
  cat.i.forEach(function(id,i){ul.appendChild(rowEl(i,P[id]||F[id],P[id]?id:null));});
  ul.hidden=!cat.i.length;nt.hidden=!cat.n;nt.textContent=cat.n||'';
  var cg=document.getElementById('cGallery');cg.textContent='';cg.className='gallery'+(cat.grid?' g7':'');
  (cat.imgs||[]).forEach(function(src,i){var im=document.createElement('img');im.src=src;im.loading='lazy';im.decoding='async';im.alt=(cat.alts&&cat.alts[i])||cat.t;if(cat.pids)im.dataset.p=cat.pids[i];im.onload=function(){im.style.maxWidth=Math.min(im.naturalHeight>im.naturalWidth?640:1100,im.naturalWidth*2)+'px';};var host=im;if(cat.grid){host=document.createElement('div');host.className='tile';host.appendChild(im);}cg.appendChild(host);});
  if(cat.grid)tiles(cg);
  (cat.vids||[]).forEach(function(v){var f=document.createElement('figure');f.className='vid';var vd=document.createElement('video');vd.controls=true;vd.preload='metadata';vd.playsInline=true;vd.poster=v.poster;vd.src=v.src;vd.setAttribute('aria-label',v.alt);var fc=document.createElement('figcaption');fc.textContent=v.t;f.appendChild(vd);f.appendChild(fc);cg.appendChild(f);});
  var sb=document.getElementById('cSub');sb.textContent='';sb.hidden=!cat.s;
  (cat.s||[]).forEach(function(x,i){var a=document.createElement(x[1]?'a':'span');a.className=x[1]?'fld':'fld off';if(x[1])a.href='#'+x[1];var fi=document.createElement('span');fi.className='fi';fi.innerHTML=folderSVG(i,x[1]?FI[x[1]]:null);var fl=document.createElement('span');fl.className='fl';fl.textContent=x[0];a.appendChild(fi);a.appendChild(fl);sb.appendChild(a);});
  var bk=document.getElementById('cBack');bk.href='#'+(cat.bk?cat.bk[0]:'types');bk.textContent=cat.bk?cat.bk[1]:'Back to all types';
  jumpTo(0);
 }else if(pr){
  document.title=pr.t+' | Kaif Tanveer';
  document.getElementById('pTags').textContent=pr.g;
  document.getElementById('pTitle').textContent=pr.t;var pn=document.getElementById('pNote');pn.textContent=pr.note||'';pn.hidden=!pr.note;
  var gal=document.getElementById('pGallery');gal.textContent='';
  (pr.imgs||(pr.img?[pr.img]:[])).forEach(function(src,i){
   var im=document.createElement('img');im.src=src;im.loading='lazy';im.decoding='async';
   im.alt=(pr.alts&&pr.alts[i])||(i?pr.t+' ('+(i+1)+')':pr.alt)||pr.t;
   im.onload=function(){im.style.maxWidth=Math.min(im.naturalHeight>im.naturalWidth?640:1100,im.naturalWidth*2)+'px';};
   gal.appendChild(im);
  });
  if(pr.art==='neural'&&window.NN){
   var nf=document.createElement('figure');nf.className='nnfig';
   var nc=document.createElement('canvas');nc.setAttribute('role','img');nc.setAttribute('aria-label','Colourful neural network artwork: neuron-like branching clusters on black');
   nf.appendChild(nc);gal.insertBefore(nf,gal.firstChild);
   var go=function(){window.NN.render(nc);};
   if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){io.disconnect();go();}},{threshold:.2});io.observe(nf);}else{go();}
  }
  var b=document.getElementById('pBody');b.textContent='';
  pr.b.forEach(function(s){var e=document.createElement('p');e.textContent=s;b.appendChild(e);});
  if(pr.f){var ul=document.createElement('ul');ul.className='chips';pr.f.forEach(function(s){var li=document.createElement('li');li.textContent=s;ul.appendChild(li);});b.appendChild(ul);}
  [pr.n,pr.x].forEach(function(s){if(s){var e=document.createElement('p');e.textContent=s;b.appendChild(e);}});
  var a=document.getElementById('pLink'),u=pr.l==='site'?CFG.tannexSite:(pr.l==='none'?'':CFG.behance);
  a.hidden=!u;if(u){a.href=u;a.textContent=pr.lt;}
  Array.prototype.forEach.call(document.querySelectorAll('#projectpage .xl'),function(n){n.remove();});
  if(pr.links){var bt=a.parentNode;pr.links.forEach(function(x,i){var l=document.createElement('a');l.className='btn '+(i?'s':'p')+' xl';l.href=x[1];l.textContent=x[0];l.target='_blank';l.rel='noopener noreferrer';bt.insertBefore(l,a);});}
  var pb=document.getElementById('pBack');pb.href='#'+(pr.back?pr.back[0]:'work');pb.textContent=pr.back?pr.back[1]:'Back to all work';
  jumpTo(0);
 }else if(k==='contact'){document.title='Contact | Kaif Tanveer';jumpTo(0);}
 else{document.title=T;var e=k&&document.getElementById(k);if(e){if(wasSub||k==='contact-section'){var tgt=(k==='types')?document.getElementById('typeCards'):e;var off=(k==='types')?24:0;jumpTo(tgt.getBoundingClientRect().top+window.pageYOffset-off);}else{e.scrollIntoView();}}}
 wasSub=!!(pr||cat||cv||k==='contact');
}
/* Hero buttons: See my work lands with all four type cards fully in view;
   Connect jumps instantly, no scroll journey. */
var sw=document.getElementById('seeWork');
if(sw)sw.addEventListener('click',function(ev){
 ev.preventDefault();
 var cards=document.getElementById('typeCards');if(!cards)return;
 var top=cards.getBoundingClientRect().top+window.pageYOffset;
 var room=window.innerHeight-cards.offsetHeight-32;
 var off=Math.max(16,Math.min(220,room));
 history.replaceState(null,'','#types');
 window.scrollTo({top:Math.max(0,top-off),behavior:'smooth'});
});
var cb=document.getElementById('connectBtn');
if(cb)cb.addEventListener('click',function(ev){
 ev.preventDefault();
 var e=document.getElementById('contact-section');if(!e)return;
 history.replaceState(null,'','#contact-section');
 jumpTo(e.getBoundingClientRect().top+window.pageYOffset);
});
addEventListener('hashchange',r);r();
})();
