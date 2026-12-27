  (function () {
    /* five categories; rep = the front poster.
       Quantum Intelligence (18) tops the hero pack. */
    var CATS = [
      { name: 'Promotional', posters: [1, 2, 3, 4, 5, 7],             rep: 2 },
      { name: 'Travel',      posters: [29, 30, 31, 32, 33, 34, 35],   rep: 29 },
      { name: 'Real Estate', posters: [36, 37, 38, 39, 40, 41, 42],   rep: 37 },
      { name: 'Gaming',      posters: [8, 9, 10, 11, 12, 13, 14],     rep: 13 },
      { name: 'Typography',  posters: [15, 16, 17, 18, 19, 20, 21],   rep: 18 }
    ];
    var TITLES = {
      1: 'Terrain', 2: 'Raw Cut Precision', 3: 'Cetaphil Sun SPF 50+',
      4: 'Lockwood Real Estate', 5: 'Xbox Elite',
      7: 'Kross Black Friday', 8: 'Forza Horizon 5', 9: 'The Crisis',
      10: 'Ghost of Yōtei', 11: 'Sekiro: Shadows Reborn', 12: 'The Outlaws',
      13: '007: First Light', 14: 'Uncharted 4: A Thief’s End',
      15: 'Train Better, Live Stronger', 16: 'Design Bigger, Think Bolder',
      17: 'Matrix Network', 18: 'Quantum Intelligence Aerust', 19: 'Think Beyond Limits',
      20: 'Build, Ship, Scale', 21: 'Form & Sound Alive',
      29: 'Japan', 30: 'Dubai', 31: 'Maldives', 32: 'Bali',
      33: 'Vietnam', 34: 'Shanghai', 35: 'Kashmir',
      36: 'Live Above Ordinary', 37: 'Serenity in Greens',
      38: 'Crafted Living', 39: '10% Booking, 20 Years',
      40: 'Luxury Villa', 41: 'Live Calm', 42: 'New Villa Guide'
    };

    var hero = document.getElementById('hero');
    var stack = document.getElementById('stack');
    var headline = document.getElementById('headline');
    var foot = document.getElementById('foot');
    var hint = document.getElementById('hint');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var hoverable = window.matchMedia('(hover: hover)').matches;

    /* ---------- lightbox: any poster, full-screen ---------- */
    var lightbox = document.getElementById('lightbox');
    var lbImg = document.getElementById('lbImg');
    var lbCat = document.getElementById('lbCat');
    var lbTitle = document.getElementById('lbTitle');
    var lbState = { cat: 0, idx: 0 };

    function showLightbox() {
      var cat = CATS[lbState.cat];
      var id = cat.posters[lbState.idx];
      lbImg.src = posterSrc(id);
      lbImg.alt = TITLES[id] + ' — ' + cat.name.toLowerCase() + ' poster by Kaif Tanveer';
      lbCat.textContent = cat.name + ' · ' + (lbState.idx + 1) + ' / ' + cat.posters.length;
      lbTitle.textContent = TITLES[id];
      if (lbState.cat !== activeCat) selectCategory(lbState.cat, lbState.idx);
      else goTo(lbState.idx);
    }
    function openLightbox(ci, idx, skipNav) {
      lbState.cat = ci;
      lbState.idx = idx;
      showLightbox();
      if (!skipNav) navPushPoster(ci, idx);
      lightbox.hidden = false;
      requestAnimationFrame(function () { lightbox.classList.add('open'); });
      document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.hidden = true;
      /* stay locked while the folder page is open underneath */
      var fp = document.getElementById('folderPage');
      document.body.style.overflow = (fp && !fp.hidden) ? 'hidden' : '';
    }
    function stepLightbox(d) {
      var n = CATS[lbState.cat].posters.length;
      lbState.idx = (lbState.idx + d + n) % n;
      showLightbox();
      navReplacePoster(lbState.cat, lbState.idx);
    }
    document.getElementById('lbClose').addEventListener('click', function () { navBack(); });
    document.getElementById('lbPrev').addEventListener('click', function () { stepLightbox(-1); });
    document.getElementById('lbNext').addEventListener('click', function () { stepLightbox(1); });
    lightbox.addEventListener('click', function (e) {
      if (!e.target.closest('button')) navBack();
    });
    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') navBack();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    });

    /* ---------- poster shelf: 3D cover flow ---------- */
    var SHORT = ['Promo', 'Travel', 'Real Estate', 'Gaming', 'Type'];
    var panelEl = document.getElementById('shelfPanel');
    var stageEl = document.getElementById('shelfStage');
    var tabsEl = document.getElementById('catTabs');
    var catNameEl = document.getElementById('shelfCatName');
    var catSubEl = document.getElementById('shelfCatSub');
    var countEl = document.getElementById('shelfCount');
    var nowTitleEl = document.getElementById('shelfNowTitle');
    var nowThumbEl = document.getElementById('shelfNowThumb');
    var progressEl = document.getElementById('shelfProgress');
    var playBtn = document.getElementById('shelfPlay');
    var playIcon = document.getElementById('shelfPlayIcon');

    var activeCat = 2;               /* Real Estate first */
    var items = [];
    var tabBtns = [];
    var pos = 0;                     /* shelf position, fractional while moving */
    var target = 0;
    var rafId = null;
    var playing = !reduced;
    var galleryVisible = false;
    var sweptIn = false;
    var shownIdx = -1;
    var spreadNow = 0.76;

    function posterSrc(id) { return 'assets/img/posters/poster-' + id + (id > 28 ? '.svg' : '.jpg'); }
    function wrapOffset(d, n) {
      d = d % n;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return d;
    }
    function centreIdx() {
      var n = CATS[activeCat].posters.length;
      return ((Math.round(pos) % n) + n) % n;
    }

    function render() {
      if (!items.length) return;
      var n = items.length;
      var cw = items[0].el.offsetWidth || 300;
      var spread = stageEl.clientWidth < 640 ? 0.70 : 0.76;
      spreadNow = spread;
      items.forEach(function (it, i) {
        var d = wrapOffset(i - pos, n);
        var ad = Math.abs(d);
        var x = Math.sign(d) * cw * spread * Math.pow(ad, 0.94);
        var rot = Math.max(-62, Math.min(62, -d * 30));
        var z = -ad * 72;
        it.el.style.transform =
          'translate3d(' + x.toFixed(1) + 'px,0,' + z.toFixed(1) + 'px)';
        it.el.style.zIndex = String(Math.round(30 - ad * 5));
        it.el.style.opacity =
          ad > 3.2 ? '0' : String(1 - Math.max(0, ad - 2.65) * 1.1);
        it.el.style.pointerEvents = ad > 3.2 ? 'none' : 'auto';
        it.card.style.transform = 'rotateY(' + rot.toFixed(2) + 'deg)';
        it.shade.style.opacity = String(Math.min(0.42, ad * 0.14));
        it.label.style.opacity =
          String(ad < 0.5 ? 1 : Math.max(0.25, 0.95 - ad * 0.24));
      });
      var ci = centreIdx();
      if (ci !== shownIdx) {
        shownIdx = ci;
        var cat = CATS[activeCat];
        var id = cat.posters[ci];
        nowTitleEl.textContent = TITLES[id];
        nowThumbEl.src = posterSrc(id);
        countEl.textContent =
          ('0' + (ci + 1)).slice(-2) + ' / ' + ('0' + n).slice(-2);
        progressEl.style.width = ((ci + 1) / n * 100) + '%';
        stageEl.setAttribute('aria-label',
          cat.name + ' posters, showing ' + TITLES[id] + ', ' +
          (ci + 1) + ' of ' + n +
          '. Use the left and right arrow keys to browse, Enter to view full-screen.');
      }
    }

    function tick() {
      rafId = null;
      var diff = target - pos;
      if (Math.abs(diff) < 0.0015) {
        var n = CATS[activeCat].posters.length;
        pos = target = ((Math.round(target) % n) + n) % n;
        render();
        return;
      }
      pos += diff * 0.085;
      render();
      rafId = requestAnimationFrame(tick);
    }
    function startAnim() {
      if (reduced) { pos = target; render(); return; }
      if (!rafId) rafId = requestAnimationFrame(tick);
    }
    function stepShelf(d) {
      target = Math.round(target) + d;
      startAnim();
    }
    function goTo(idx) {
      var n = CATS[activeCat].posters.length;
      target = Math.round(target) + wrapOffset(idx - Math.round(target), n);
      startAnim();
    }

    function buildShelf() {
      var cat = CATS[activeCat];
      var existing = stageEl.querySelectorAll('.shelf-item');
      if (existing.length === cat.posters.length &&
          stageEl.dataset.cat === String(activeCat)) {
        items = Array.prototype.map.call(existing, function (el) {
          return {
            el: el,
            card: el.querySelector('.shelf-card'),
            shade: el.querySelector('.shelf-shade'),
            label: el.querySelector('.shelf-label')
          };
        });
        shownIdx = -1;
        return;
      }
      stageEl.dataset.cat = String(activeCat);
      stageEl.innerHTML = '';
      items = cat.posters.map(function (id, i) {
        var el = document.createElement('div');
        el.className = 'shelf-item';
        el.dataset.idx = String(i);

        var label = document.createElement('div');
        label.className = 'shelf-label';
        var strong = document.createElement('strong');
        strong.textContent = TITLES[id];
        var span = document.createElement('span');
        span.textContent = cat.name;
        label.appendChild(strong);
        label.appendChild(span);
        label.appendChild(document.createElement('i'));
        el.appendChild(label);

        var card = document.createElement('div');
        card.className = 'shelf-card';
        var img = document.createElement('img');
        img.src = posterSrc(id);
        img.alt = TITLES[id] + ' — ' + cat.name.toLowerCase() +
                  ' poster by Kaif Tanveer';
        img.decoding = 'async';
        img.fetchPriority = 'high';
        card.appendChild(img);
        var shade = document.createElement('div');
        shade.className = 'shelf-shade';
        card.appendChild(shade);
        el.appendChild(card);

        stageEl.appendChild(el);
        return { el: el, card: card, shade: shade, label: label };
      });
      shownIdx = -1;
    }

    function selectCategory(ci, startIdx) {
      activeCat = ci;
      var cat = CATS[ci];
      tabBtns.forEach(function (b, i) {
        b.classList.toggle('active', i === ci);
        b.setAttribute('aria-selected', i === ci ? 'true' : 'false');
      });
      catNameEl.textContent = cat.name;
      var WORDS = ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight'];
      catSubEl.textContent = (WORDS[cat.posters.length] || cat.posters.length) +
        ' posters \u00B7 by Kaif Tanveer';
      buildShelf();
      target = (typeof startIdx === 'number')
        ? startIdx : cat.posters.indexOf(cat.rep);
      pos = target;
      render();
    }

    CATS.forEach(function (cat, ci) {
      var b = document.createElement('button');
      b.className = 'cat-tab';
      b.setAttribute('role', 'tab');
      b.innerHTML = '<span class="long">' + cat.name + '</span>' +
                    '<span class="short">' + SHORT[ci] + '</span>';
      b.addEventListener('click', function () {
        if (ci === activeCat) return;
        selectCategory(ci);
        if (!reduced) { pos = target - 1.35; render(); startAnim(); }
      });
      tabsEl.appendChild(b);
      tabBtns.push(b);
    });
    selectCategory(activeCat);

    /* auto-play, like the player in the reference; pauses when the
       visitor drags or taps a poster, resumes from the play button */
    function setPlaying(on) {
      playing = on && !reduced;
      playBtn.setAttribute('aria-label',
        playing ? 'Pause auto-play' : 'Play auto-play');
      playIcon.innerHTML = playing
        ? '<path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/>'
        : '<path d="M8 5v14l11-7z"/>';
    }
    setPlaying(playing);
    playBtn.addEventListener('click', function () { setPlaying(!playing); });
    document.getElementById('shelfPrev').addEventListener('click', function () {
      setPlaying(false); stepShelf(-1);
    });
    document.getElementById('shelfNext').addEventListener('click', function () {
      setPlaying(false); stepShelf(1);
    });
    setInterval(function () {
      if (playing && galleryVisible && !document.hidden && lightbox.hidden) {
        stepShelf(1);
      }
    }, 3400);

    /* drag along the shelf; a tap on a side poster brings it to the
       centre, a tap on the centre poster opens it full-screen */
    var drag = null;
    stageEl.addEventListener('pointerdown', function (e) {
      drag = {
        x: e.clientX, startPos: pos, moved: false,
        cw: items.length ? items[0].el.offsetWidth : 300
      };
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      stageEl.setPointerCapture(e.pointerId);
    });
    stageEl.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) {
        drag.moved = true;
        stageEl.classList.add('dragging');
      }
      if (drag.moved) {
        pos = target = drag.startPos - dx / (drag.cw * spreadNow);
        render();
      }
    });
    function endDrag(e) {
      if (!drag) return;
      var wasDrag = drag.moved;
      drag = null;
      stageEl.classList.remove('dragging');
      if (wasDrag) {
        setPlaying(false);
        target = Math.round(pos);
        startAnim();
        return;
      }
      /* pointer capture retargets pointerup to the stage, so
         e.target is never the poster — hit-test the point instead */
      var hit = document.elementFromPoint(e.clientX, e.clientY);
      var item = hit && hit.closest ? hit.closest('.shelf-item') : null;
      if (!item) return;
      var idx = +item.dataset.idx;
      if (idx === centreIdx()) {
        openLightbox(activeCat, idx);
      } else {
        setPlaying(false);
        goTo(idx);
      }
    }
    stageEl.addEventListener('pointerup', endDrag);
    stageEl.addEventListener('pointercancel', function () {
      if (!drag) return;
      drag = null;
      stageEl.classList.remove('dragging');
      target = Math.round(pos);
      startAnim();
    });
    stageEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); setPlaying(false); stepShelf(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); setPlaying(false); stepShelf(-1); }
      else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(activeCat, centreIdx());
      }
    });
    window.addEventListener('resize', render);

    window.addEventListener('load', function () {
      var queue = [];
      CATS.forEach(function (cat, ci) {
        if (ci !== activeCat) queue = queue.concat(cat.posters);
      });
      (function next() {
        if (!queue.length) return;
        var im = new Image();
        im.onload = im.onerror = function () { setTimeout(next, 60); };
        im.src = posterSrc(queue.shift());
      })();
    });

    /* sweep in once, and only auto-play while on screen */
    if ('IntersectionObserver' in window) {
      var gio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          galleryVisible = entry.isIntersecting;
          if (galleryVisible && !sweptIn) {
            sweptIn = true;
            if (!reduced) { pos = target - 1.35; render(); startAnim(); }
          }
        });
      }, { threshold: 0.25 });
      gio.observe(panelEl);
    } else {
      galleryVisible = true;
    }

    /* ---------- hero pack: tap a poster, land on its category ---------- */
    document.querySelectorAll('#stage img.main').forEach(function (m) {
      var ci = +m.dataset.cat;
      if (!m.classList.contains('m-typo')) {
        m.setAttribute('aria-hidden', 'true');
        return;
      }
      m.tabIndex = 0;
      m.setAttribute('role', 'button');
      m.setAttribute('aria-label', 'Poster gallery — go to the gallery');
      function go() {
        selectCategory(ci);
        document.getElementById('gallery').scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth'
        });
      }
      m.addEventListener('click', go);
      m.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
      });
    });

    /* gentle cursor parallax on the pack */
    if (hoverable && !reduced) {
      hero.addEventListener('mousemove', function (e) {
        var x = (e.clientX / window.innerWidth - 0.5) * 14;
        var y = (e.clientY / window.innerHeight - 0.5) * 10;
        stack.style.translate = x.toFixed(1) + 'px ' + y.toFixed(1) + 'px';
      });
      hero.addEventListener('mouseleave', function () {
        stack.style.translate = '0px 0px';
      });
    }

    /* headline and footer drift away as the hero scrolls off */
    var ticking = false;
    function heroScroll() {
      ticking = false;
      var p = Math.min(1, window.scrollY / (window.innerHeight * 0.72));
      headline.style.opacity = (1 - p).toFixed(3);
      headline.style.transform = 'translateY(' + (p * 64).toFixed(1) + 'px)';
      foot.style.opacity = (1 - p).toFixed(3);
      hint.style.opacity = (1 - Math.min(1, p * 3)).toFixed(3);
      stack.style.opacity = (0.42 + p * 0.3).toFixed(3);
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(heroScroll); }
    }, { passive: true });
    heroScroll();

    document.getElementById('brandLink').addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    });

    /* reveal page sections as they enter the viewport */
    var revealEls = document.querySelectorAll('.rv');
    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach(function (el) { io.observe(el); });
    }

    /* ---------- More projects: gentle hover ----------
       Each card is driven by well-damped springs, so it tilts
       and drifts just a little toward the cursor and settles
       smoothly — no overshoot, no jumping, no big pop-up. The
       preview fan inside lags slightly behind the card, the
       title floats a touch the other way and a soft sheen
       follows the pointer. The other three cards dim a little.
       Touch gets the same on press. */
    var cardsWrap = document.querySelector('.project-cards');
    var projectCards = cardsWrap ?
      Array.prototype.slice.call(cardsWrap.querySelectorAll('.project-card')) : [];
    if (!reduced && projectCards.length) {
      cardsWrap.classList.add('liquid-on');

      function channel(k, d, start) {
        var v = (typeof start === 'number') ? start : 0;
        return { x: v, v: 0, t: v, k: k, d: d };
      }
      function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

      var liquid = projectCards.map(function (card, i) {
        return {
          el: card,
          img: card.querySelector('.card-peek'),
          title: card.querySelector('.card-top'),
          px: channel(.060, .68), py: channel(.060, .68),
          rx: channel(.060, .68), ry: channel(.060, .68),
          sc: channel(.060, .68, 1),
          ix: channel(.050, .70), iy: channel(.050, .70),
          is: channel(.060, .68, 1),
          tx: channel(.050, .70), ty: channel(.050, .70),
          gx: channel(.080, .65, 50), gy: channel(.080, .65, 50),
          gl: channel(.080, .65)
        };
      });
      var liquidKeys = ['px', 'py', 'rx', 'ry', 'sc', 'ix', 'iy',
                        'is', 'tx', 'ty', 'gx', 'gy', 'gl'];
      var activeCard = -1;
      var liquidRaf = null;

      function restTargets(s) {
        s.px.t = 0; s.py.t = 0; s.rx.t = 0; s.ry.t = 0; s.sc.t = 1;
        s.ix.t = 0; s.iy.t = 0; s.is.t = 1;
        s.tx.t = 0; s.ty.t = 0; s.gl.t = 0;
      }
      /* the card's resting box, undoing its current drift, so the
         tilt itself never moves the goalposts under the cursor */
      function cardBox(i) {
        var s = liquid[i];
        var rect = s.el.getBoundingClientRect();
        var w = s.el.offsetWidth, h = s.el.offsetHeight;
        var cx = rect.left + rect.width / 2 - s.px.x;
        var cy = rect.top + rect.height / 2 - s.py.x;
        return { left: cx - w / 2, top: cy - h / 2, width: w, height: h };
      }
      function aimCard(i, e) {
        var box = cardBox(i);
        var nx = clamp((e.clientX - box.left) / box.width - .5, -.5, .5);
        var ny = clamp((e.clientY - box.top) / box.height - .5, -.5, .5);
        liquid.forEach(function (s, j) {
          if (j === i) {
            s.ry.t = nx * 6;             /* slight tilt to the cursor */
            s.rx.t = -ny * 5;
            s.px.t = nx * 6;             /* drift after it, just a bit */
            s.py.t = ny * 5 - 2;         /* and lift a touch */
            s.sc.t = 1.02;               /* barely grows */
            s.ix.t = -nx * 5;            /* previews lag the other way */
            s.iy.t = -ny * 4;
            s.is.t = 1.015;
            s.tx.t = nx * 3;             /* title floats with it */
            s.ty.t = ny * 2 - 1;
            s.gx.t = (nx + .5) * 100;
            s.gy.t = (ny + .5) * 100;
            s.gl.t = 1;
          } else {
            /* neighbours make room, pushed gently away */
            restTargets(s);
            s.sc.t = .995;
            s.py.t = 2;
            s.px.t = (j < i ? -2 : 2);
            s.is.t = 1;
          }
        });
      }
      function activateCard(i, e) {
        activeCard = i;
        cardsWrap.classList.add('has-active');
        liquid.forEach(function (s, j) {
          s.el.classList.toggle('liquid-active', j === i);
        });
        aimCard(i, e);
        startLiquid();
      }
      function releaseCards() {
        activeCard = -1;
        cardsWrap.classList.remove('has-active');
        liquid.forEach(function (s) {
          s.el.classList.remove('liquid-active');
          restTargets(s);
        });
        startLiquid();
      }
      function startLiquid() {
        if (!liquidRaf) liquidRaf = requestAnimationFrame(liquidTick);
      }
      function liquidTick(now) {
        liquidRaf = null;
        var settled = activeCard < 0;
        liquid.forEach(function (s, i) {
          liquidKeys.forEach(function (key) {
            var c = s[key];
            c.v += (c.t - c.x) * c.k;
            c.v *= c.d;
            c.x += c.v;
            if (Math.abs(c.t - c.x) > .01 || Math.abs(c.v) > .01) {
              settled = false;
            }
          });
          s.el.style.transform =
            'translate3d(' + s.px.x.toFixed(2) + 'px,' +
                              s.py.x.toFixed(2) + 'px,0)' +
            ' rotateX(' + s.rx.x.toFixed(2) + 'deg)' +
            ' rotateY(' + s.ry.x.toFixed(2) + 'deg)' +
            ' scale(' + s.sc.x.toFixed(4) + ')';
          /* corners bulge toward the pointer, tighten away from it */
          var baseR = clamp(s.el.clientWidth * .09, 16, 26);
          var tl = clamp(baseR - s.ry.x * .5 + s.rx.x * .35, 12, 34);
          var tr = clamp(baseR + s.ry.x * .5 + s.rx.x * .35, 12, 34);
          var br = clamp(baseR + s.ry.x * .5 - s.rx.x * .35, 12, 34);
          var bl = clamp(baseR - s.ry.x * .5 - s.rx.x * .35, 12, 34);
          s.el.style.borderRadius =
            tl.toFixed(1) + 'px ' + tr.toFixed(1) + 'px ' +
            br.toFixed(1) + 'px ' + bl.toFixed(1) + 'px';
          if (s.img) {
            s.img.style.transform =
              'translate3d(' + s.ix.x.toFixed(2) + 'px,' +
                                s.iy.x.toFixed(2) + 'px,0)' +
              ' scale(' + s.is.x.toFixed(4) + ')';
          }
          if (s.title) {
            s.title.style.transform =
              'translate3d(' + s.tx.x.toFixed(2) + 'px,' +
                                s.ty.x.toFixed(2) + 'px,0)';
          }
          s.el.style.setProperty('--mx', s.gx.x.toFixed(1) + '%');
          s.el.style.setProperty('--my', s.gy.x.toFixed(1) + '%');
          s.el.style.setProperty('--glow', clamp(s.gl.x, 0, 1).toFixed(3));
        });
        if (settled) {
          /* fully home: hand the cards back to plain CSS */
          liquid.forEach(function (s) {
            s.el.style.transform = '';
            s.el.style.borderRadius = '';
            s.el.style.removeProperty('--mx');
            s.el.style.removeProperty('--my');
            s.el.style.removeProperty('--glow');
            if (s.img) s.img.style.transform = '';
            if (s.title) s.title.style.transform = '';
          });
          return;
        }
        liquidRaf = requestAnimationFrame(liquidTick);
      }

      /* hover is tracked on the row against each card's resting
         box (slightly expanded), so a tilting corner slipping out
         from under the cursor never flickers the hover off */
      cardsWrap.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var hit = -1;
        for (var i = 0; i < liquid.length; i++) {
          var b = cardBox(i);
          if (e.clientX >= b.left - 8 && e.clientX <= b.left + b.width + 8 &&
              e.clientY >= b.top - 8 && e.clientY <= b.top + b.height + 8) {
            hit = i;
            break;
          }
        }
        if (hit < 0) {
          if (activeCard >= 0) releaseCards();
        } else if (activeCard !== hit) {
          activateCard(hit, e);
        } else {
          aimCard(hit, e);
        }
      });
      cardsWrap.addEventListener('pointerleave', function (e) {
        if (e.pointerType === 'touch') return;
        if (activeCard >= 0) releaseCards();
      });
      window.addEventListener('scroll', function () {
        if (activeCard >= 0) releaseCards();
      }, { passive: true });

      projectCards.forEach(function (card, i) {
        /* touch: press and hold gives the same liquid pull */
        card.addEventListener('pointerdown', function (e) {
          if (e.pointerType !== 'touch') return;
          activateCard(i, e);
        });
        ['pointerup', 'pointercancel'].forEach(function (type) {
          card.addEventListener(type, function (e) {
            if (e.pointerType !== 'touch') return;
            if (activeCard === i) releaseCards();
          });
        });
      });
    }

    /* ---------- More projects: folders per card ----------
       Like the old website: tapping a card (Graphic Design, Web
       Development, Brand Identity, 3D & Visual Exploration) opens a
       page with frosted-glass folders, photos peeking out of
       each. Tapping a folder opens that project inside the page —
       poster folders show their posters, project folders show the
       work with its live link. Back steps out one level at a time. */
    var FOLDER_SETS = [
      { title: 'Graphic Design',
        sub: 'Five poster folders. Open one to see its posters — tap any poster to view it full-screen.',
        folders: [
          { name: 'Promotional', meta: '6 posters', cat: 0,
            papers: ['assets/img/posters/poster-1.jpg', 'assets/img/posters/poster-2.jpg', 'assets/img/posters/poster-3.jpg'] },
          { name: 'Travel', meta: '7 posters', cat: 1,
            papers: ['assets/img/posters/poster-29.svg', 'assets/img/posters/poster-30.svg', 'assets/img/posters/poster-31.svg'] },
          { name: 'Real Estate', meta: '7 posters', cat: 2,
            papers: ['assets/img/posters/poster-37.svg', 'assets/img/posters/poster-36.svg', 'assets/img/posters/poster-38.svg'] },
          { name: 'Gaming', meta: '7 posters', cat: 3,
            papers: ['assets/img/posters/poster-8.jpg', 'assets/img/posters/poster-13.jpg', 'assets/img/posters/poster-10.jpg'] },
          { name: 'Typography', meta: '7 posters', cat: 4,
            papers: ['assets/img/posters/poster-18.jpg', 'assets/img/posters/poster-15.jpg', 'assets/img/posters/poster-16.jpg'] }
        ] },
      { title: 'Web Development',
        sub: 'Four website folders — designed and built front to back. Open one to see the work and visit the live site.',
        folders: [
          { name: 'Tannex Leather', meta: 'Website design · UI · Front-end',
            papers: ['assets/img/folders/tannex-1.jpg', 'assets/img/folders/tannex-2.jpg', 'assets/img/folders/tannex-3.jpg'],
            imgs: ['assets/img/shipped/tannex.jpg'],
            alt: 'The Tannex Leather website homepage',
            body: ['An independent digital design and development project for Tannex Leather. From the overall visual direction to the interface and front-end implementation, the website was designed to establish a cohesive digital presence for the brand.',
                   'Alongside the website I developed brand identity assets and catalogue layouts for Tannex Leather, and manage its social media content.'],
            link: ['Visit live site', 'https://www.tannexleather.com'] },
          { name: 'Dentora', meta: 'Website design · UI design',
            note: 'Self-oriented project, not commercial',
            papers: ['assets/img/folders/dentora-1.jpg', 'assets/img/folders/dentora-2.jpg', 'assets/img/folders/dentora-3.jpg'],
            imgs: ['assets/img/shipped/dentora.jpg'],
            alt: 'Dentora website: the headline Your smile deserves a better kind of care, with a dentist at work',
            body: ['Dentora is a website for a modern dental clinic. It introduces the clinic, its treatments and its dentists, and guides every visitor towards booking an appointment, with clear calls to action in the top banner, the navigation and the opening screen.',
                   'My role: I completely designed this website myself. That covers the full web design and all the creatives.'],
            link: ['Visit live site', 'https://dentora-phi.vercel.app/'] },
          { name: 'Brewn Cafe', meta: 'Website design · UI design',
            note: 'Self-oriented project, not commercial',
            papers: ['assets/img/folders/brewn-1.jpg', 'assets/img/folders/brewn-2.jpg', 'assets/img/folders/brewn-3.jpg'],
            imgs: ['assets/img/shipped/brewn.jpg'],
            alt: 'Brewn Cafe website: cafe photos with the headline A place to slow down, connect and enjoy',
            body: ['Brewn is a website for a cafe in Vishnupuri, Kanpur. It shows the menu, the atmosphere and a photo gallery, tells visitors how to find the cafe, covers private events and table QR codes, and keeps a Book a Table button on every page.',
                   'My role: I completely designed this website myself. That covers the full web design and all the creatives.'],
            link: ['Visit live site', 'https://brewnkanpur.vercel.app/'] },
          { name: 'PrimeShine Solutions', meta: 'Website design · UI design',
            note: 'Self-oriented project, not commercial',
            papers: ['assets/img/folders/primeshine-1.jpg', 'assets/img/folders/primeshine-2.jpg', 'assets/img/folders/primeshine-3.jpg'],
            imgs: ['assets/img/shipped/primeshine.jpg'],
            alt: 'PrimeShine Solutions website: the headline A cleaner space, a better standard over a technician running a floor scrubber',
            body: ['PrimeShine Solutions is a website for a nationwide cleaning and facility services company. It presents residential and commercial cleaning, the industries served, locations, pricing and a five-step process, and steers every visitor towards a free quote. All contact details, figures and prices on it are placeholders.',
                   'My role: I completely designed this website myself. That covers the full web design and all the creatives.'],
            link: ['Visit live site', 'https://primeshinesoloutions.vercel.app/'] }
        ] },
      { title: '3D & Visual Exploration',
        sub: '',
        folders: [
          { name: 'Coming Soon', meta: '', soon: true,
            papers: ['assets/img/interior/living-room.jpg', 'assets/img/interior/bedroom.jpg', 'assets/img/interior/office-lounge.jpg'] }
        ] },
      { title: 'Brand Identity',
        sub: 'Four brand folders — logo, type, colour and the system that holds each brand together. Open one to see the case study.',
        folders: [
          { name: 'Cremm Coffee House', meta: 'Brand identity',
            papers: ['assets/img/folders/cremm-1.jpg', 'assets/img/folders/cremm-2.jpg', 'assets/img/folders/cremm-3.jpg'],
            imgs: ['assets/img/projects/cremm-case-study.jpg'],
            alt: 'Cremm Coffee House brand case study: logo, cup, colour palette, mockups, shopfront and poster designs',
            body: ['A concept identity for a coffee house: logo, wordmark, packaging, signage-style visuals and social media assets.',
                   'The full brand case study: the logo and cup mark, the colour palette, mockups, the shopfront and poster designs.'],
            link: ['See Cremm on Behance', 'https://www.behance.net/kaiftanveerxfx'] },
          { name: 'WALLACE', meta: 'Brand identity',
            papers: ['assets/img/folders/wallace-1.jpg', 'assets/img/folders/wallace-2.jpg', 'assets/img/folders/wallace-3.jpg'],
            imgs: ['assets/img/projects/wallace-case-study.jpg'],
            alt: 'WALLACE brand case study: the logo over a rider on horseback, the leather label on a denim pocket, the logo grid and campaign photography',
            body: ['A concept identity for a western denim label: logo mark, typography, colour and pattern guidelines.',
                   'The full brand case study: the logo, the leather label on a denim pocket, the logo grid, the campaign line and the photography.'],
            link: ['See WALLACE on Behance', 'https://www.behance.net/kaiftanveerxfx'] },
          { name: 'Hive', meta: 'Brand identity',
            papers: ['assets/img/folders/hive-1.jpg', 'assets/img/folders/hive-2.jpg', 'assets/img/folders/hive-3.jpg'],
            imgs: ['assets/img/projects/hive-case-study-1.jpg', 'assets/img/projects/hive-case-study-2.jpg'],
            alt: 'Hive brand case study: the HIVE wordmark, the logo and its grid, the Honey Gold colour, typography and the app icon',
            body: ['A concept identity for HIVE, a home-management platform that keeps household tasks, bills, groceries, schedules and reminders in one place. The logo mark is built to scale from an app icon up to product UI.',
                   'The full brand case study: the logo and its grid, the Honey Gold colour, the typography, the app icon in several colours, and the campaign.'],
            link: ['See Hive on Behance', 'https://www.behance.net/kaiftanveerxfx'] },
          { name: 'Tannex Leather', meta: 'Brand identity · Catalogue · Social',
            papers: ['assets/img/folders/tannex-1.jpg', 'assets/img/folders/tannex-2.jpg', 'assets/img/folders/tannex-3.jpg'],
            imgs: ['assets/img/shipped/tannex.jpg'],
            alt: 'The Tannex Leather website homepage with the Tannex wordmark',
            body: ['Brand identity assets, catalogue layouts and social media content for Tannex Leather, the Kanpur leather label — designed to give the brand one consistent face across print, web and social.'],
            link: ['Visit the Tannex website', 'https://www.tannexleather.com'] }
        ] }
    ];

    var folderPage = document.getElementById('folderPage');
    var folderScroll = document.getElementById('folderScroll');
    var folderTitle = document.getElementById('folderTitle');
    var folderSub = document.getElementById('folderSub');
    var folderGrid = document.getElementById('folderGrid');
    var folderDetail = document.getElementById('folderDetail');
    var folderBack = document.getElementById('folderBack');
    var folderBackLabel = document.getElementById('folderBackLabel');
    var folderCrumb = document.getElementById('folderCrumb');
    var folderSet = null;      /* which card's folders are open */
    var folderOpen = null;     /* which folder is open inside, if any */
    var folderReturnFocus = null;

    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    }
    /* one folder, drawn as vector after Kaif's reference image:
       matte black back panel, white document sheets (project
       photo printed on each, grey text lines under it) peeking
       out of the top, and a frosted-glass front flap whose tab
       slopes down on the right, light falling from the top-left
       and the papers ghosting through the glass */
    function folderArtSVG(f, uid) {
      var front = 'M86 206 H296 Q320 206 337 222 L359 240 ' +
                  'Q370 248 387 248 H514 Q542 248 542 277 ' +
                  'L524 423 Q520 452 491 452 H109 Q80 452 76 423 ' +
                  'L58 235 Q56 206 86 206 Z';
      function paper(src, x, y, w, h, rot, n) {
        var imgH = Math.round(h * .5), ly = y + 15 + imgH + 20;
        return '<g id="pap-' + uid + n + '">' +
          '<g transform="rotate(' + rot + ' ' + (x + w / 2) + ' ' + (y + h) + ')">' +
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
            '" rx="15" fill="url(#pg-' + uid + ')" stroke="rgba(0,0,0,.14)"/>' +
          '<clipPath id="pc-' + uid + n + '"><rect x="' + (x + 14) + '" y="' + (y + 14) +
            '" width="' + (w - 28) + '" height="' + imgH + '" rx="8"/></clipPath>' +
          '<image href="' + src + '" x="' + (x + 14) + '" y="' + (y + 14) +
            '" width="' + (w - 28) + '" height="' + imgH +
            '" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc-' + uid + n + ')"/>' +
          '<rect x="' + (x + 16) + '" y="' + ly + '" width="' + Math.round(w * .52) +
            '" height="10" rx="5" fill="#b9bbbe"/>' +
          '<rect x="' + (x + 16) + '" y="' + (ly + 24) + '" width="' + Math.round(w * .7) +
            '" height="7" rx="3.5" fill="#cfd1d4"/>' +
          '<rect x="' + (x + 16) + '" y="' + (ly + 42) + '" width="' + Math.round(w * .6) +
            '" height="7" rx="3.5" fill="#cfd1d4"/>' +
          '</g></g>';
      }
      return '<svg class="folder-svg" viewBox="0 62 600 432" aria-hidden="true" focusable="false">' +
        '<defs>' +
          paper(f.papers[2], 356, 134, 152, 218, 4, 3) +
          paper(f.papers[1], 282, 112, 168, 238, 1.5, 2) +
          paper(f.papers[0], 128, 102, 208, 262, -6, 1) +
          '<linearGradient id="bk-' + uid + '" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="#2b2b2d"/><stop offset=".18" stop-color="#1d1d1f"/>' +
            '<stop offset="1" stop-color="#0b0b0c"/></linearGradient>' +
          '<linearGradient id="pg-' + uid + '" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8e9eb"/></linearGradient>' +
          '<linearGradient id="gl-' + uid + '" x1="0" y1="0" x2=".3" y2="1">' +
            '<stop offset="0" stop-color="#dfe2e4" stop-opacity=".84"/>' +
            '<stop offset=".3" stop-color="#9fa2a5" stop-opacity=".78"/>' +
            '<stop offset=".58" stop-color="#55575a" stop-opacity=".86"/>' +
            '<stop offset=".82" stop-color="#262729" stop-opacity=".94"/>' +
            '<stop offset="1" stop-color="#101112" stop-opacity=".97"/></linearGradient>' +
          '<radialGradient id="hl-' + uid + '" cx=".5" cy=".5" r=".5">' +
            '<stop offset="0" stop-color="#ffffff" stop-opacity=".5"/>' +
            '<stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>' +
          '<filter id="bl-' + uid + '" x="-40%" y="-40%" width="180%" height="180%">' +
            '<feGaussianBlur stdDeviation="16"/></filter>' +
          '<filter id="sh-' + uid + '" x="-40%" y="-160%" width="180%" height="420%">' +
            '<feGaussianBlur stdDeviation="13"/></filter>' +
          '<filter id="fr-' + uid + '" x="-20%" y="-20%" width="140%" height="140%">' +
            '<feGaussianBlur stdDeviation="7"/></filter>' +
          '<clipPath id="fc-' + uid + '"><path d="' + front + '"/></clipPath>' +
        '</defs>' +
        '<ellipse cx="300" cy="458" rx="232" ry="24" fill="#000" opacity=".65" filter="url(#sh-' + uid + ')"/>' +
        '<rect x="82" y="118" width="436" height="322" rx="30" fill="url(#bk-' + uid + ')" ' +
          'stroke="rgba(255,255,255,.16)"/>' +
        '<path d="M112 119 H488" stroke="rgba(255,255,255,.28)" stroke-width="1.4" stroke-linecap="round"/>' +
        '<use class="paper-g pg3" href="#pap-' + uid + '3"/>' +
        '<use class="paper-g pg2" href="#pap-' + uid + '2"/>' +
        '<use class="paper-g pg1" href="#pap-' + uid + '1"/>' +
        '<g class="front-g">' +
          '<path d="' + front + '" fill="url(#gl-' + uid + ')"/>' +
          '<g clip-path="url(#fc-' + uid + ')">' +
            /* the same sheets again, blurred, so they ghost
               through the glass the way they do in the reference */
            '<g class="frost-g" filter="url(#fr-' + uid + ')" opacity=".34">' +
              '<use class="paper-g pg3" href="#pap-' + uid + '3"/>' +
              '<use class="paper-g pg2" href="#pap-' + uid + '2"/>' +
              '<use class="paper-g pg1" href="#pap-' + uid + '1"/>' +
            '</g>' +
            '<polygon points="118,196 308,196 214,462 92,462" fill="#ffffff" opacity=".16" filter="url(#bl-' + uid + ')"/>' +
            '<ellipse cx="196" cy="238" rx="190" ry="120" fill="url(#hl-' + uid + ')"/>' +
            '<ellipse cx="520" cy="452" rx="200" ry="130" fill="#000" opacity=".34" filter="url(#bl-' + uid + ')"/>' +
            '<ellipse cx="74" cy="452" rx="150" ry="120" fill="#000" opacity=".3" filter="url(#bl-' + uid + ')"/>' +
          '</g>' +
          '<path d="' + front + '" fill="none" stroke="rgba(255,255,255,.34)" stroke-width="1.4"/>' +
          '<path d="M88 207.5 H296 Q319 207.5 336 223 L358 241 Q369 249.5 387 249.5 H512" ' +
            'fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.6" stroke-linecap="round"/>' +
        '</g></svg>';
    }
    function renderFolders() {
      folderTitle.textContent = folderSet.title;
      folderSub.textContent = folderSet.sub;
      folderSub.hidden = !folderSet.sub;
      folderCrumb.textContent = 'More projects';
      folderBackLabel.textContent = 'More projects';
      folderDetail.hidden = true;
      folderDetail.innerHTML = '';
      folderGrid.innerHTML = '';
      folderGrid.hidden = false;
      folderGrid.classList.toggle('five', folderSet.folders.length === 5);
      folderGrid.classList.toggle('single', folderSet.folders.length === 1);
      folderSet.folders.forEach(function (f, i) {
        /* a Coming Soon folder is just a placeholder: not a
           button, nothing to open inside it yet */
        var b = el(f.soon ? 'div' : 'button', f.soon ? 'folder soon' : 'folder');
        if (!f.soon) {
          b.type = 'button';
          b.setAttribute('aria-label', 'Open the ' + f.name + ' folder');
          b.addEventListener('click', function () { openFolder(i); });
        }
        var art = el('span', 'folder-art');
        art.innerHTML = folderArtSVG(f, FOLDER_SETS.indexOf(folderSet) + '-' + i);
        b.appendChild(art);
        b.appendChild(el('span', 'folder-name', f.name));
        if (f.meta) b.appendChild(el('span', 'folder-meta', f.meta));
        folderGrid.appendChild(b);
      });
      folderScroll.scrollTop = 0;
    }
    function openFolder(i, skipNav) {
      var f = folderSet.folders[i];
      folderOpen = i;
      if (!skipNav) navPush({ view: 'folder', set: FOLDER_SETS.indexOf(folderSet), folder: i });
      folderTitle.textContent = f.name;
      folderCrumb.textContent = folderSet.title;
      folderBackLabel.textContent = folderSet.title;
      folderGrid.hidden = true;
      folderSub.hidden = false;
      folderDetail.innerHTML = '';
      folderDetail.hidden = false;
      folderDetail.classList.remove('in');
      void folderDetail.offsetWidth;
      folderDetail.classList.add('in');
      if (typeof f.cat === 'number') {
        /* poster folder: its posters, tap for full-screen */
        folderSub.textContent = f.meta + ' · tap a poster to view it full-screen.';
        var grid = el('div', 'poster-grid');
        CATS[f.cat].posters.forEach(function (id, idx) {
          var t = el('button', 'poster-tile');
          t.type = 'button';
          t.setAttribute('aria-label', 'View ' + TITLES[id] + ' full-screen');
          var im = document.createElement('img');
          im.src = posterSrc(id);
          im.alt = TITLES[id] + ' — ' + f.name.toLowerCase() + ' poster by Kaif Tanveer';
          im.loading = 'lazy';
          im.decoding = 'async';
          t.appendChild(im);
          t.appendChild(el('span', '', TITLES[id]));
          t.addEventListener('click', function () { openLightbox(f.cat, idx); });
          grid.appendChild(t);
        });
        folderDetail.appendChild(grid);
      } else {
        folderSub.textContent = f.meta;
        var wrap = el('div', 'detail-grid');
        var imgs = el('div', 'detail-imgs');
        f.imgs.forEach(function (src) {
          var im = document.createElement('img');
          im.src = src;
          im.alt = f.alt || f.name;
          im.loading = 'lazy';
          im.decoding = 'async';
          imgs.appendChild(im);
        });
        wrap.appendChild(imgs);
        var text = el('div', 'detail-text');
        text.appendChild(el('p', 'label', f.meta));
        if (f.note) text.appendChild(el('p', 'note', f.note));
        f.body.forEach(function (para) { text.appendChild(el('p', '', para)); });
        if (f.link) {
          var a = el('a', 'pro-btn primary', f.link[0] + ' ↗');
          a.href = f.link[1];
          a.target = '_blank';
          a.rel = 'noopener';
          text.appendChild(a);
        }
        wrap.appendChild(text);
        folderDetail.appendChild(wrap);
      }
      folderScroll.scrollTop = 0;
      folderBack.focus();
    }
    function openFolderPage(i, card, skipNav) {
      folderSet = FOLDER_SETS[i];
      folderOpen = null;
      if (!skipNav) navPush({ view: 'card', set: i });
      folderReturnFocus = card || null;
      renderFolders();
      folderPage.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { folderPage.classList.add('open'); });
      folderBack.focus();
    }
    function closeFolderPage(skipFocus) {
      folderPage.classList.remove('open');
      folderPage.hidden = true;
      document.body.style.overflow = '';
      folderSet = null;
      folderOpen = null;
      if (!skipFocus && folderReturnFocus) folderReturnFocus.focus();
    }
    folderBack.addEventListener('click', function () { navBack(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || folderPage.hidden || !lightbox.hidden) return;
      navBack();
    });
    document.querySelectorAll('.project-card[data-folders]').forEach(function (card) {
      var i = +card.dataset.folders;
      card.addEventListener('click', function () { openFolderPage(i, card); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openFolderPage(i, card);
        }
      });
    });


    /* ---------- browser history: back / forward ----------
       Every overlay step (More projects card -> folder -> poster,
       and the CV page) is a real history entry with its own hash,
       e.g. #more-projects/graphic-design/real-estate/poster-37.
       The browser back and forward buttons therefore step through
       the same levels as the on-screen Back button and Escape,
       and a refresh or a shared link reopens the same view.
       The site is separate files (index.html + CSS + this JS);
       the old bug was simply that these steps were never recorded
       in history, so back had nowhere to go. */
    var navCounter = 0;
    var navLastHash = null;
    function navSlug(text) {
      return String(text).toLowerCase().replace(/&/g, 'and')
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    }
    function navHash(st) {
      if (st.view === 'cv') return '#cv';
      if (st.view === 'card') {
        return '#more-projects/' + navSlug(FOLDER_SETS[st.set].title);
      }
      if (st.view === 'folder') {
        return '#more-projects/' + navSlug(FOLDER_SETS[st.set].title) +
               '/' + navSlug(FOLDER_SETS[st.set].folders[st.folder].name);
      }
      if (st.view === 'poster') {
        var pid = CATS[st.cat].posters[st.idx];
        if (st.from === 'folder') {
          return '#more-projects/' + navSlug(FOLDER_SETS[st.set].title) +
                 '/' + navSlug(FOLDER_SETS[st.set].folders[st.folder].name) +
                 '/poster-' + pid;
        }
        return '#poster/' + navSlug(CATS[st.cat].name) + '/poster-' + pid;
      }
      return st.hash || '#work';
    }
    function navPush(st) {
      st.kaif = 1;
      st.navIndex = ++navCounter;
      var hash = navHash(st);
      history.pushState(st, '', hash);
      navLastHash = hash;
    }
    function navPushPoster(ci, idx) {
      var st = { view: 'poster', cat: ci, idx: idx, from: 'shelf' };
      if (folderSet && folderOpen !== null && !folderPage.hidden) {
        st.from = 'folder';
        st.set = FOLDER_SETS.indexOf(folderSet);
        st.folder = folderOpen;
      }
      navPush(st);
    }
    function navReplacePoster(ci, idx) {
      var st = history.state;
      if (!st || !st.kaif || st.view !== 'poster') return;
      st.cat = ci;
      st.idx = idx;
      var hash = navHash(st);
      history.replaceState(st, '', hash);
      navLastHash = hash;
    }
    /* on-screen Back / Escape / close: go through history so the
       forward button can bring the view back */
    function navBack() {
      var st = history.state;
      if (st && st.kaif && st.navIndex > 0) {
        history.back();
        return;
      }
      /* landed here directly with no stack behind us: step to the
         parent view and rewrite this entry to match */
      var parent = { kaif: 1, view: 'page', hash: '#work', navIndex: 0 };
      if (st && st.view === 'poster' && st.from === 'folder') {
        parent = { kaif: 1, view: 'folder', set: st.set, folder: st.folder, navIndex: 0 };
      } else if (st && st.view === 'folder') {
        parent = { kaif: 1, view: 'card', set: st.set, navIndex: 0 };
      }
      history.replaceState(parent, '', navHash(parent));
      navLastHash = navHash(parent);
      navApply(parent);
    }
    function navApply(st) {
      if (!st || !st.kaif || st.view === 'page') {
        if (!lightbox.hidden) closeLightbox();
        if (!folderPage.hidden) closeFolderPage(true);
        if (!cvPage.hidden) closeCv(true);
        document.body.style.overflow = '';
        return;
      }
      if (st.view === 'cv') {
        if (!lightbox.hidden) closeLightbox();
        if (!folderPage.hidden) closeFolderPage(true);
        if (cvPage.hidden) openCv(true);
        return;
      }
      if (!cvPage.hidden) closeCv(true);
      if (st.view === 'card') {
        if (!lightbox.hidden) closeLightbox();
        openFolderPage(st.set, null, true);
        return;
      }
      if (st.view === 'folder') {
        if (!lightbox.hidden) closeLightbox();
        if (folderPage.hidden || folderSet !== FOLDER_SETS[st.set]) {
          openFolderPage(st.set, null, true);
        }
        openFolder(st.folder, true);
        return;
      }
      if (st.view === 'poster') {
        if (st.from === 'folder') {
          if (folderPage.hidden || folderSet !== FOLDER_SETS[st.set]) {
            openFolderPage(st.set, null, true);
          }
          if (folderOpen !== st.folder) openFolder(st.folder, true);
        } else if (!folderPage.hidden) {
          closeFolderPage(true);
        }
        openLightbox(st.cat, st.idx, true);
      }
    }
    function navParse(hash) {
      var parts = String(hash || '').replace(/^#/, '').split('/')
        .filter(function (x) { return x; });
      if (parts[0] === 'cv' && parts.length === 1) return { view: 'cv' };
      if (parts[0] === 'more-projects' && parts.length >= 2) {
        var si = -1, fi = -1;
        FOLDER_SETS.forEach(function (set, i) {
          if (navSlug(set.title) === parts[1]) si = i;
        });
        if (si < 0) return null;
        if (parts.length === 2) return { view: 'card', set: si };
        FOLDER_SETS[si].folders.forEach(function (f, i) {
          if (navSlug(f.name) === parts[2]) fi = i;
        });
        if (fi < 0 || FOLDER_SETS[si].folders[fi].soon) return null;
        if (parts.length === 3) return { view: 'folder', set: si, folder: fi };
        var cat = FOLDER_SETS[si].folders[fi].cat;
        if (parts.length === 4 && typeof cat === 'number') {
          var pid = parseInt(parts[3].replace(/^poster-/, ''), 10);
          var idx = CATS[cat].posters.indexOf(pid);
          if (idx >= 0) {
            return { view: 'poster', from: 'folder', set: si, folder: fi,
                     cat: cat, idx: idx };
          }
        }
        return null;
      }
      if (parts[0] === 'poster' && parts.length === 3) {
        var ci = -1;
        CATS.forEach(function (c, i) {
          if (navSlug(c.name) === parts[1]) ci = i;
        });
        if (ci < 0) return null;
        var id = parseInt(parts[2].replace(/^poster-/, ''), 10);
        var ix = CATS[ci].posters.indexOf(id);
        if (ix >= 0) return { view: 'poster', from: 'shelf', cat: ci, idx: ix };
      }
      return null;
    }
    window.addEventListener('popstate', function (e) {
      var st = e.state;
      if (st && st.kaif) {
        navLastHash = location.hash;
        if (st.navIndex > navCounter) navCounter = st.navIndex;
        navApply(st);
        return;
      }
      /* A hash typed, pasted or clicked in the same tab fires
         popstate (with no state) before hashchange. If that hash
         names an overlay view, open it here — otherwise the
         hashchange handler below would see the hash as already
         handled and the folder would never open. */
      var parsed = navParse(location.hash);
      navLastHash = location.hash;
      if (parsed) {
        parsed.kaif = 1;
        parsed.navIndex = ++navCounter;
        history.replaceState(parsed, '', location.hash);
        navApply(parsed);
      } else {
        /* an ordinary in-page anchor entry (Contact, Back to top):
           close any overlay, the browser restores the scroll spot */
        navApply(null);
      }
    });
    window.addEventListener('hashchange', function () {
      if (location.hash === navLastHash) return; /* popstate handled it */
      navLastHash = location.hash;
      var st = navParse(location.hash);
      if (st) {
        st.kaif = 1;
        st.navIndex = ++navCounter;
        history.replaceState(st, '', location.hash);
        navApply(st);
      } else {
        var page = { kaif: 1, view: 'page', hash: location.hash,
                     navIndex: ++navCounter };
        history.replaceState(page, '', location.hash || '#hero');
        navApply(page);
      }
    });
    function navInit() {
      navLastHash = location.hash;
      var st = navParse(location.hash);
      if (st) st.kaif = 1;
      if (!st) {
        history.replaceState(
          { kaif: 1, view: 'page', hash: location.hash, navIndex: 0 },
          '', location.hash || location.pathname);
        return;
      }
      /* direct link or refresh inside a folder: rebuild the stack
         underneath (page -> card -> folder -> poster) so browser
         back and forward walk the same levels as the clicks did */
      var base = st.view === 'cv' ? '#professional-title'
               : (st.view === 'poster' && st.from === 'shelf') ? '#gallery'
               : '#work';
      history.replaceState(
        { kaif: 1, view: 'page', hash: base, navIndex: 0 }, '', base);
      var chain = [];
      if (st.view === 'folder' || (st.view === 'poster' && st.from === 'folder')) {
        chain.push({ view: 'card', set: st.set });
        chain.push({ view: 'folder', set: st.set, folder: st.folder });
      } else if (st.view === 'card') {
        chain.push({ view: 'card', set: st.set });
      }
      if (st.view === 'poster' || st.view === 'cv') chain.push(st);
      chain.forEach(function (entry) {
        entry.kaif = 1;
        entry.navIndex = ++navCounter;
        history.pushState(entry, '', navHash(entry));
      });
      navLastHash = location.hash;
      navApply(st);
    }

    /* ---------- Connect with Kaif: Email / WhatsApp / Instagram
       rise up from below the button ---------- */
    var connectWrap = document.getElementById('connectWrap');
    var connectBtn = document.getElementById('connectBtn');
    var connectMenu = document.getElementById('connectMenu');
    var connectTimer = null;
    function setConnect(open) {
      connectBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      clearTimeout(connectTimer);
      if (open) {
        connectMenu.hidden = false;
        /* next frame, so the buttons transition up from below */
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            connectWrap.classList.add('open');
          });
        });
      } else {
        connectWrap.classList.remove('open');
        connectTimer = setTimeout(function () { connectMenu.hidden = true; }, 460);
      }
    }
    connectBtn.addEventListener('click', function () {
      setConnect(!connectWrap.classList.contains('open'));
    });
    connectWrap.querySelectorAll('.connect-opt').forEach(function (a) {
      a.addEventListener('click', function () { setConnect(false); });
    });
    document.addEventListener('click', function (e) {
      if (connectWrap.classList.contains('open') &&
          !connectWrap.contains(e.target)) setConnect(false);
    });

    /* ---------- CV page: particles gather into the CV sheet ---------- */
    var cvPage = document.getElementById('cvPage');
    var cvStage = document.getElementById('cvStage');
    var cvCanvas = document.getElementById('cvCanvas');
    var cvCtx = cvCanvas.getContext('2d');
    var cvParticles = [];
    var cvRaf = null;
    var cvW = 0, cvH = 0;
    var cvMouse = null;
    var cvStart = 0;

    /* draw the CV sheet (outline, big CV, name, text lines) on an
       off-screen canvas and sample it into particle targets */
    function cvTargets(w, h) {
      var sheetH = Math.min(h * 0.97, (w * 0.94) / 0.72);
      var sheetW = sheetH * 0.72;
      var x0 = (w - sheetW) / 2, y0 = (h - sheetH) / 2;
      var off = document.createElement('canvas');
      off.width = Math.max(2, Math.round(w));
      off.height = Math.max(2, Math.round(h));
      var c = off.getContext('2d');
      c.fillStyle = '#fff';
      c.strokeStyle = '#fff';
      c.lineWidth = Math.max(2, sheetW * 0.006);
      c.strokeRect(x0, y0, sheetW, sheetH);
      c.textAlign = 'center';
      c.textBaseline = 'top';
      c.font = '700 ' + Math.round(sheetW * 0.4) + 'px "SF Pro Display", ' +
               '-apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif';
      c.fillText('CV', w / 2, y0 + sheetH * 0.055);
      try { c.letterSpacing = Math.round(sheetW * 0.014) + 'px'; } catch (err) {}
      c.font = '600 ' + Math.max(11, Math.round(sheetW * 0.052)) + 'px ' +
               '"SF Pro Display", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif';
      c.fillText('KAIF TANVEER', w / 2, y0 + sheetH * 0.395);
      try { c.letterSpacing = '0px'; } catch (err) {}
      c.fillRect(w / 2 - sheetW * 0.28, y0 + sheetH * 0.472,
                 sheetW * 0.56, Math.max(2, sheetW * 0.005));
      var rows = [0.95, 1, 0.72, 0, 0.98, 0.86, 1, 0.6, 0, 0.92, 1, 0.68];
      var lineH = Math.max(3, sheetW * 0.015);
      var ly = y0 + sheetH * 0.525;
      rows.forEach(function (r) {
        if (!r) { ly += sheetH * 0.026; return; }
        c.fillRect(x0 + sheetW * 0.12, ly, sheetW * 0.76 * r, lineH);
        ly += sheetH * 0.033;
      });
      var step = Math.max(2, Math.round(sheetW / 165));
      var data = c.getImageData(0, 0, off.width, off.height).data;
      var pts = [];
      for (var y = 0; y < off.height; y += step) {
        for (var x = 0; x < off.width; x += step) {
          if (data[(y * off.width + x) * 4 + 3] > 140) pts.push({ x: x, y: y });
        }
      }
      if (pts.length > 9500) {
        var stride = pts.length / 9500, kept = [];
        for (var i = 0; i < pts.length; i += stride) kept.push(pts[Math.floor(i)]);
        pts = kept;
      }
      /* shuffle so neighbouring particles fly in from everywhere */
      for (var j = pts.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = pts[j]; pts[j] = pts[k]; pts[k] = tmp;
      }
      return pts;
    }

    function cvBuild(fresh) {
      cvW = cvStage.clientWidth;
      cvH = cvStage.clientHeight;
      if (!cvW || !cvH) return;
      var dpr = Math.min(1.75, window.devicePixelRatio || 1);
      cvCanvas.width = Math.round(cvW * dpr);
      cvCanvas.height = Math.round(cvH * dpr);
      cvCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var pts = cvTargets(cvW, cvH);
      var shades = ['rgba(244,244,242,.95)', 'rgba(216,216,212,.8)',
                    'rgba(154,154,150,.75)', 'rgba(255,255,255,1)'];
      cvParticles = pts.map(function (p, i) {
        var old = (!fresh && cvParticles[i]) ? cvParticles[i] : null;
        return {
          x: old ? old.x : Math.random() * cvW,
          y: old ? old.y : Math.random() * cvH,
          vx: old ? old.vx : 0,
          vy: old ? old.vy : 0,
          tx: p.x, ty: p.y,
          r: 0.8 + Math.random() * 0.9,
          shade: shades[Math.floor(Math.random() * shades.length)],
          phase: Math.random() * Math.PI * 2,
          delay: fresh ? Math.random() * 650 : 0,
          speed: 0.75 + Math.random() * 0.6
        };
      });
    }

    function cvDraw(now) {
      cvCtx.clearRect(0, 0, cvW, cvH);
      var byShade = {};
      cvParticles.forEach(function (p) {
        (byShade[p.shade] = byShade[p.shade] || []).push(p);
      });
      Object.keys(byShade).forEach(function (shade) {
        cvCtx.fillStyle = shade;
        cvCtx.beginPath();
        byShade[shade].forEach(function (p) {
          cvCtx.moveTo(p.x + p.r, p.y);
          cvCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        });
        cvCtx.fill();
      });
    }

    function cvTick(now) {
      if (cvPage.hidden) { cvRaf = null; return; }
      var t = now - cvStart;
      cvParticles.forEach(function (p) {
        if (t < p.delay) {
          p.x += Math.sin(now * 0.001 + p.phase) * 0.35;
          p.y += Math.cos(now * 0.0012 + p.phase) * 0.35;
          return;
        }
        var gx = p.tx + Math.sin(now * 0.0016 + p.phase) * 0.7;
        var gy = p.ty + Math.cos(now * 0.0013 + p.phase) * 0.7;
        p.vx += (gx - p.x) * 0.016 * p.speed;
        p.vy += (gy - p.y) * 0.016 * p.speed;
        if (cvMouse) {
          var dx = p.x - cvMouse.x, dy = p.y - cvMouse.y;
          var d2 = dx * dx + dy * dy;
          if (d2 < 8100 && d2 > 0.01) {
            var d = Math.sqrt(d2), f = (1 - d / 90) * 1.5;
            p.vx += (dx / d) * f;
            p.vy += (dy / d) * f;
          }
        }
        p.vx *= 0.85;
        p.vy *= 0.85;
        p.x += p.vx;
        p.y += p.vy;
      });
      cvDraw(now);
      cvRaf = requestAnimationFrame(cvTick);
    }

    function openCv(skipNav) {
      setConnect(false);
      if (!skipNav) navPush({ view: 'cv' });
      cvPage.hidden = false;
      document.body.style.overflow = 'hidden';
      cvBuild(true);
      cvStart = performance.now();
      if (reduced) {
        cvParticles.forEach(function (p) { p.x = p.tx; p.y = p.ty; });
        cvDraw(cvStart);
      } else if (!cvRaf) {
        cvRaf = requestAnimationFrame(cvTick);
      }
      requestAnimationFrame(function () { cvPage.classList.add('open'); });
      document.getElementById('cvBack').focus();
    }
    function closeCv(skipFocus) {
      cvPage.classList.remove('open');
      cvPage.hidden = true;
      document.body.style.overflow = '';
      if (cvRaf) { cancelAnimationFrame(cvRaf); cvRaf = null; }
      if (!skipFocus) document.getElementById('viewCvBtn').focus();
    }
    document.getElementById('viewCvBtn').addEventListener('click', function (e) {
      e.preventDefault();
      openCv();
    });
    document.getElementById('cvBack').addEventListener('click', function () { navBack(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!cvPage.hidden) navBack();
      else if (connectWrap.classList.contains('open')) setConnect(false);
    });
    cvStage.addEventListener('pointermove', function (e) {
      var rect = cvStage.getBoundingClientRect();
      cvMouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    });
    cvStage.addEventListener('pointerleave', function () { cvMouse = null; });
    var cvResizeTimer = null;
    window.addEventListener('resize', function () {
      if (cvPage.hidden) return;
      clearTimeout(cvResizeTimer);
      cvResizeTimer = setTimeout(function () {
        cvBuild(false);
        if (reduced) {
          cvParticles.forEach(function (p) { p.x = p.tx; p.y = p.ty; });
          cvDraw(performance.now());
        }
      }, 160);
    });
    /* Back to top: the hero is position:sticky, so a plain #hero
       anchor thinks it is already on screen and never scrolls —
       scroll explicitly, and record it like other page entries */
    var backToTop = document.querySelector('.site-foot a[href="#hero"]');
    if (backToTop) {
      backToTop.addEventListener('click', function (e) {
        e.preventDefault();
        navPush({ view: 'page', hash: '#hero' });
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      });
    }
    navInit();
  })();
;
  /* contact form: this page has no server, so the form composes
     the visitor's message into WhatsApp or their email app */
  (function () {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var nameEl = document.getElementById('cfName');
    var emailEl = document.getElementById('cfEmail');
    var typeEl = document.getElementById('cfType');
    var msgEl = document.getElementById('cfMessage');
    var errorEl = document.getElementById('cfError');

    function validate() {
      var name = nameEl.value.trim();
      var email = emailEl.value.trim();
      var message = msgEl.value.trim();
      nameEl.classList.toggle('invalid', !name);
      msgEl.classList.toggle('invalid', !message);
      var emailBad = !!email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      emailEl.classList.toggle('invalid', emailBad);
      if (!name || !message) {
        errorEl.textContent = 'Please add your name and a short message first.';
        errorEl.classList.add('show');
        (!name ? nameEl : msgEl).focus();
        return null;
      }
      if (emailBad) {
        errorEl.textContent = 'That email address does not look right — please check it, or leave it blank.';
        errorEl.classList.add('show');
        emailEl.focus();
        return null;
      }
      errorEl.classList.remove('show');
      return { name: name, email: email, type: typeEl.value, message: message };
    }

    [nameEl, emailEl, msgEl].forEach(function (el) {
      el.addEventListener('input', function () {
        el.classList.remove('invalid');
        errorEl.classList.remove('show');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = validate();
      if (!d) return;
      var lines = [
        'Hi Kaif, I saw your portfolio.',
        '',
        'Name: ' + d.name,
        'I need: ' + d.type
      ];
      if (d.email) lines.push('Email: ' + d.email);
      lines.push('', d.message);
      window.open('https://wa.me/917652069454?text=' +
        encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });

    document.getElementById('cfEmailBtn').addEventListener('click', function () {
      var d = validate();
      if (!d) return;
      var body = [
        'Hi Kaif, I saw your portfolio.',
        '',
        'Name: ' + d.name,
        'I need: ' + d.type,
        '',
        d.message
      ].join('\n');
      window.location.href = 'mailto:kaiftnvr@gmail.com' +
        '?subject=' + encodeURIComponent(d.type + ' — enquiry from ' + d.name) +
        '&body=' + encodeURIComponent(body);
    });
  })();
