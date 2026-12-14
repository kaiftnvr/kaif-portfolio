/* Poster viewer: tap a poster to enlarge it, then flip it to read the story behind it. */
(function(){
var INFO={
1:{t:'Terrain',k:'Footwear advertisement',w:'To sell a personalised boot through the feeling of the outdoors, not a list of features. The hikers climbing the rocks do the persuading.',m:'Earth tones from the rock and the leather run through the whole poster. The boots break out of the photo into the brown panel below, which gives depth, and one short line, “Find your wild side”, closes it.'},
2:{t:'Raw Cut Precision',k:'Food and grill campaign',w:'To make a steak feel like a precise, crafted object, in a category where posters usually shout about price.',m:'Tall condensed red type sits behind the three stacked slices on the fork, so the meat interrupts the words. Red on a soft orange pattern keeps the heat, and the small lines at the bottom add the fire-grilled finish.'},
3:{t:'Cetaphil Sun SPF 50+',k:'Product poster',w:'To make sun protection feel like shade you can stand in. A giant tube makes the product the hero without a line of explanation.',m:'Shot from above, the tube’s long shadow becomes the cool spot where people sit, while the bright sand shows what is outside it. The orange cap and blue umbrella echo the colours of the pack.'},
4:{t:'Lockwood Real Estate',k:'Property brand poster',w:'To give a real estate brand a calm, confident presence that reads as architecture, not as a classified ad.',m:'Huge condensed olive type takes its colour from the trees. The villa sits low and lets the sky breathe, and the small “Properties for sale!” tag leaves the call to action quiet.'},
5:{t:'Xbox Elite',k:'Product launch visual',w:'To present the controller as a precision tool for serious players, not as a toy.',m:'A dark field with a green glow, taken from the Xbox colour, lights the grip texture. The controller floats in front of the title, and pixel-block squares in the corners nod to gaming without adding noise.'},
6:{t:'Tannex Shoes',k:'Leather brand advertisement',w:'To show quality through one object. Two oxford shoes are all the poster needs to say class.',m:'Seen from above on a warm, grained surface that echoes leather, in the brand’s browns. A script wordmark and a soft-shadowed serif headline sit above the pair and tie the poster together.'},
7:{t:'Kross Black Friday',k:'Sale campaign',w:'To make a discount poster that still looks like fashion, not a flyer.',m:'Oversized red type fills the page and the model stands in front of it, so his cap overlaps the letters and adds depth. Black on white for the offer, date and small print keeps the message quick to read.'},
15:{t:'Train Better, Live Stronger',k:'Fitness brand poster',w:'To make discipline look bold, warm and approachable instead of punishing.',m:'One colour, red, on cream. Heavy condensed type stacks the message, with “Live” set in italic for a change of pace. A red dumbbell sits inside large arcs of the same colour, and the wide-spaced tagline keeps the ending calm.'},
16:{t:'Design Bigger, Think Bolder',k:'Creative studio poster',w:'To say what a studio believes using nothing but contrast.',m:'Thin, regular and ultra-bold weights of one typeface alternate line by line, so the words show the idea. A classical sculpted head in yellow and navy adds a human side, with circles and a stripe behind it.'},
17:{t:'Matrix Network',k:'Tech event poster',w:'To make software infrastructure feel like a piece of retro-futuristic print instead of another dark dashboard.',m:'A tower of server racks and a large halftone sphere are printed in just two inks, red and navy, on grainy cream paper. The skewed “Network” and the three dots of a loading bubble suggest messages travelling through the system.'},
18:{t:'Quantum Aero',k:'Aerospace startup launch poster',w:'To announce an autonomous flight company with the energy of a launch day.',m:'A jet streaks diagonally through light trails that run from deep blue to pink, while huge yellow and cream type overlaps it and is cut by the aircraft. Small mono details such as “Booting System 0.1” add the technical feel.'},
19:{t:'Think Beyond Limits',k:'University symposium poster',w:'To make an academic event feel inspiring instead of dry.',m:'Maroon and cream blocks form a grid in which giant serif letters share the cells with drawings of arches, a winged open book, an armillary sphere and a column. “Beyond” leans forward in italic to push past the grid.'},
20:{t:'Build, Ship, Scale',k:'SaaS and cloud poster',w:'To turn a three-word product philosophy into a poster that moves.',m:'Giant white and red words stack with offset dark shadows for depth, over translucent red beams and a wireframe sphere. The grid lines and the small mono label at the top give it the feel of an engineering diagram.'},
21:{t:'Form & Sound Alive',k:'Cultural forum poster',w:'To bring art and music together on one page.',m:'A diagonal split in orange and indigo, printed with halftone texture, runs through a sculpted bust holding a trumpet. Concentric circles suggest sound waves, and the tall condensed type is cut by the same diagonal.'},
22:{t:'Turning Raw Research into Product Clarity',k:'Editorial article cover',w:'To make a research guide feel approachable, as something worth reading instead of a report to file away.',m:'A deep green field with a soft glow sits behind a frosted-glass folder of wireframes and flow diagrams, so the messy middle of research looks orderly. Mint on the second headline line sets the promise apart, and the hashtag pills add an editorial feel.'},
23:{t:'Dream Big, Build Lean, Launch Fast',k:'Startup event poster',w:'To give a startup programme a bold, no-nonsense voice, with a three-line message that is easy to remember.',m:'Orange warning-tape ribbons cross the top and bottom of a black blueprint grid, like a build site, while the headline sits calmly in the centre and fades from white to a warm tone. The small logo and web address keep the call to action quiet.'},
24:{t:'See Beyond Noise',k:'Concept poster',w:'To say that clarity matters most when everything around is loud, using a single image.',m:'A grainy silhouette made of noise wears one glowing blue visor, and the blue beam and the word “Noise” tie the colour to the message. A condensed headline on warm paper keeps the rest calm, with small mono labels as the series marker.'},
25:{t:'Build Systems That Scale Fast',k:'Product studio poster',w:'To show a product-systems studio at the stage of building, with a poster that feels like software.',m:'A glowing 3D spiral rises behind a frosted-glass folder panel, so the headline sits on a calm surface. Bold and light weights split the line in two, and “Phase 02” in a small pill works as a progress cue.'},
26:{t:'Pure Momentum',k:'Music and visual experiment poster',w:'To capture speed and energy in an abstract piece for a sonic and visual experiment.',m:'Liquid chrome folds and purple light flow diagonally across the frame, softened by grain. A huge condensed headline holds the centre, and a small mono line with crop marks at the bottom gives it an editorial, volume-style label.'},
27:{t:'Less Is More',k:'Personal brand poster',w:'To introduce myself in a single image: my name, my role and the idea I design by.',m:'A hand holds a phone that shows a minimal profile card, with my name in dotted display type over a red brushstroke and my role underneath. Large grey year numerals sit behind the hand, so the red stroke is the only colour, and the bold line “Less is more.” anchors the bottom-left corner.'},
28:{t:'Aim High',k:'Motivational poster',w:'To say aim high with one image: a peak that is far away, hard to reach and worth the climb.',m:'A soft-focus K2 rises through cold blue light, and a thin white grid of lines runs across it like a layout guide, a nod to planning before climbing. The small K2 mark sits at the top between two lines, and “Aim high” is set in white-to-grey type in the lower band, where the mountain falls into shadow.'},
8:{t:'Forza Horizon 5',k:'Game key art',w:'To sell the freedom of an open road instead of the race.',m:'The car is small and seen from behind, centred on a dirt track that leads the eye to the town and the mountains under a bright sky. The logo sits in the open sky so it stays clear.'},
9:{t:'The Crisis',k:'Film-style poster',w:'To build tension with almost nothing: one figure and one dust storm.',m:'The whole frame is a single burnt orange, with the soldier as a dark silhouette in thick dust. Rough, distressed title type at the top right matches the grit, and a thin laser line hints at action.'},
10:{t:'Ghost of Yōtei',k:'Game key art',w:'To capture stillness and cold instead of showing combat.',m:'A lone figure in a straw hat, seen from behind among frosted grass, in blues from deep navy to white. The title sits above in clean black strokes, with the small golden mark as the only warm point.'},
11:{t:'Sekiro: Shadows Reborn',k:'Game key art',w:'To introduce a darker, more intense take on the character through a single close-up face.',m:'Half of the face falls into black and the other half is lit in sharp red, which gives a feeling of danger and rebirth. The title is small and pale at the bottom so the face leads.'},
12:{t:'The Outlaws',k:'Western-themed poster',w:'To open a story about outlaws with a human, thoughtful moment instead of a gunfight.',m:'The character looks down at a glowing ember while smoke curls across his face, which blurs the line between portrait and atmosphere. Heavy stencil-style title letters at the bottom bring the western feel.'},
13:{t:'007: First Light',k:'Game and car partnership poster',w:'To bring a spy-action game and a car brand into one scene.',m:'The agent takes aim in the top half while the Land Rover Defender kicks up dust below, both in warm gold tones that blend into one atmosphere. The two logos sit in opposite top corners for balance.'},
14:{t:'Uncharted 4: A Thief’s End',k:'Game key art',w:'To show adventure in motion and the thrill of a chase.',m:'Two brothers race towards the viewer on a motorbike with an armoured truck right behind them, under a bright blue sky. Mud spray and sharp detail show speed, and the title spans the top of the sky.'}
};
var lb,flip,backEl,fbtn,cbtn,img,last=null,flipped=false;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function build(){
 lb=el('div');lb.id='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Poster viewer');
 var wrap=el('div','lbwrap'),scene=el('div','lbscene');flip=el('div','lbflip');
 var front=el('div','lbface lbfront');img=document.createElement('img');img.alt='';front.appendChild(img);
 backEl=el('div','lbface lbback');
 flip.appendChild(front);flip.appendChild(backEl);scene.appendChild(flip);
 var bt=el('div','lbbtns');fbtn=el('button','lbpill','Flip');fbtn.type='button';fbtn.setAttribute('aria-pressed','false');
 bt.appendChild(fbtn);wrap.appendChild(scene);wrap.appendChild(bt);lb.appendChild(wrap);
 cbtn=el('button','lbclose');cbtn.type='button';cbtn.setAttribute('aria-label','Close');cbtn.innerHTML='<span aria-hidden="true"></span>';lb.appendChild(cbtn);
 document.body.appendChild(lb);
 fbtn.addEventListener('click',toggle);
 cbtn.addEventListener('click',close);
 lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lbwrap'))close();});
 document.addEventListener('keydown',function(e){
  if(!lb.classList.contains('open'))return;
  if(e.key==='Escape'){close();}
  else if(e.key==='Tab'){var a=[fbtn,cbtn],i=a.indexOf(document.activeElement);e.preventDefault();a[(i+(e.shiftKey?-1:1)+2)%2].focus();}
 });
}
function setBack(d){
 backEl.textContent='';
 backEl.appendChild(el('p','lbk','Poster back'));
 backEl.appendChild(el('h3','lbh',d.t));
 backEl.appendChild(el('p','lbm',d.k));
 backEl.appendChild(el('h4','lbq','Why I made it'));
 backEl.appendChild(el('p','lbp',d.w));
 backEl.appendChild(el('h4','lbq','What I had in mind'));
 backEl.appendChild(el('p','lbp',d.m));
}
function setFlip(f){flipped=f;flip.classList.toggle('flipped',f);fbtn.setAttribute('aria-pressed',String(f));backEl.setAttribute('aria-hidden',String(!f));img.parentNode.setAttribute('aria-hidden',String(f));}
function toggle(){setFlip(!flipped);}
function open(src){
 var d=INFO[src.dataset.p];if(!d)return;
 if(!lb)build();
 last=document.activeElement;
 img.src=src.currentSrc||src.src;img.alt=src.alt||d.t;
 setBack(d);setFlip(false);backEl.scrollTop=0;
 document.documentElement.classList.add('lb-open');
 lb.classList.add('open');fbtn.focus();
}
function close(){if(!lb)return;lb.classList.remove('open');document.documentElement.classList.remove('lb-open');if(last&&last.focus)last.focus();}
document.addEventListener('click',function(e){
 var im=e.target.closest&&e.target.closest('img[data-p]');if(!im)return;
 var st=im.closest('.pstage');if(st&&st.dataset.dragged)return;
 open(im);
});
addEventListener('hashchange',close);
})();
