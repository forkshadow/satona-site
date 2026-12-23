/* ==========================================================================
   SATONA GENESIS EDITION — Flagship v3 Interactions
   - Lightweight 60fps golden embers canvas
   - Dacia-style scroll-lit manifesto & hero backdrop darkening
   - Active chapter pill spy on sticky sub-navbar
   - Live BIP39 0000–2047 watchmaking reel + 11-bit brass punch strip
   ========================================================================== */
(function () {
  'use strict';
  const I18N = (window.SATONA_I18N && window.SATONA_I18N.v3) || null;

  /* ---------- 1. Mobile Menu Drawer ---------- */
  const menuBtn = document.querySelector('[data-v3-menu]');
  const drawer = document.getElementById('v3MobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.textContent = open ? '✕' : '☰';
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = '☰';
      });
    });
  }

  /* ---------- 2. Subtle Golden Embers Canvas (Hero Bokeh) ---------- */
  const emberCanvas = document.getElementById('emberCanvas');
  if (emberCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = emberCanvas.getContext('2d');
    let W = 0;
    let H = 0;
    const count = window.innerWidth <= 768 ? 22 : 36;
    const embers = [];

    function resize() {
      const rect = emberCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width || window.innerWidth;
      H = rect.height || window.innerHeight;
      emberCanvas.width = Math.round(W * dpr);
      emberCanvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(randomY) {
      return {
        x: Math.random() * W,
        y: randomY ? Math.random() * H : H + Math.random() * 40,
        r: 0.9 + Math.random() * 2.4,
        vy: -(0.18 + Math.random() * 0.42),
        vx: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.42
      };
    }

    resize();
    for (let i = 0; i < count; i++) embers.push(spawn(true));
    window.addEventListener('resize', resize, { passive: true });

    let heroVisible = true;
    const heroStage = document.querySelector('.hero-stage');
    if ('IntersectionObserver' in window && heroStage) {
      new IntersectionObserver((entries) => {
        heroVisible = entries[0].isIntersecting;
      }).observe(heroStage);
    }

    let t = 0;
    function tick() {
      if (heroVisible) {
        t += 0.016;
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < embers.length; i++) {
          const e = embers[i];
          e.y += e.vy;
          e.x += e.vx + Math.sin(t + e.phase) * 0.18;
          if (e.y < -20 || e.x < -20 || e.x > W + 20) {
            embers[i] = spawn(false);
            continue;
          }
          const flicker = 0.72 + 0.28 * Math.sin(t * 2.4 + e.phase);
          const a = e.alpha * flicker;
          const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.4);
          grad.addColorStop(0, 'rgba(255, 224, 165, ' + a.toFixed(3) + ')');
          grad.addColorStop(0.45, 'rgba(222, 148, 68, ' + (a * 0.55).toFixed(3) + ')');
          grad.addColorStop(1, 'rgba(201, 100, 30, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- 3. Dacia-Style Scroll-Lit Manifesto & Hero Scrim ---------- */
  const scrimScroll = document.querySelector('.hero-scrim-scroll');
  const manifestoScreen = document.querySelector('.manifesto-screen');
  const manifestoLines = Array.from(document.querySelectorAll('.manifesto-line'));

  function updateScrollEffects() {
    const vh = window.innerHeight || 800;

    if (scrimScroll && manifestoScreen) {
      const rect = manifestoScreen.getBoundingClientRect();
      // Start darkening as manifesto enters from bottom, reach 0.78 when centered
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.85)));
      scrimScroll.style.opacity = (progress * 0.78).toFixed(3);
    }

    if (manifestoLines.length) {
      const center = vh * 0.52;
      manifestoLines.forEach((line) => {
        const r = line.getBoundingClientRect();
        const mid = r.top + r.height * 0.5;
        const dist = Math.abs(mid - center);
        const norm = Math.max(0, 1 - dist / (vh * 0.42));
        // Smooth ease
        const lit = 0.22 + 0.78 * (norm * norm * (3 - 2 * norm));
        line.style.opacity = lit.toFixed(3);
        line.style.transform = 'translateY(' + ((1 - norm) * 8).toFixed(1) + 'px)';
      });
    }
  }

  window.addEventListener('scroll', updateScrollEffects, { passive: true });
  window.addEventListener('resize', updateScrollEffects, { passive: true });
  updateScrollEffects();

  /* ---------- 4. Sticky Chapter Sub-Navbar Scroll Spy ---------- */
  const pills = Array.from(document.querySelectorAll('.v3-chapter-pill'));
  const sections = pills
    .map((p) => document.querySelector(p.getAttribute('href')))
    .filter(Boolean);

  // Never use scrollIntoView here: it can drag the whole window (iOS Safari,
  // keyboard open/close) and fought the user's scroll on every scroll event.
  // Only the horizontal chapter strip is scrolled, and only when the active pill changes.
  let lastActivePill = null;
  function setActivePill(id) {
    pills.forEach((p) => {
      const match = p.getAttribute('href') === '#' + id;
      p.classList.toggle('is-active', match);
      if (match && p !== lastActivePill) {
        lastActivePill = p;
        const strip = p.closest('.v3-chapters') || p.parentElement;
        if (strip && window.innerWidth <= 768 && strip.scrollWidth > strip.clientWidth) {
          const pr = p.getBoundingClientRect(), sr = strip.getBoundingClientRect();
          const left = strip.scrollLeft + (pr.left - sr.left) - (strip.clientWidth / 2) + (pr.width / 2);
          strip.scrollLeft = Math.max(0, Math.min(left, strip.scrollWidth - strip.clientWidth));
        }
      }
    });
  }

  function spyChapters() {
    const offset = 140;
    let current = sections[0] ? sections[0].id : '';
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= offset) {
        current = sections[i].id;
      }
    }
    if (current) setActivePill(current);
  }

  window.addEventListener('scroll', spyChapters, { passive: true });
  spyChapters();

  /* ---------- 5. Live BIP39 0000–2047 Watchmaking Reel ---------- */
  const WORDS = window.SATONA_BIP39_WORDS || [];
  const reelRowsEl = document.getElementById('reelRows');
  const punchCellsEl = document.getElementById('punchCells');
  const activeWordEl = document.getElementById('punchActiveWord');
  const activeCountEl = document.getElementById('punchActiveCount');
  const toggleBtn = document.getElementById('reelToggle');
  const searchInput = document.getElementById('reelSearch');
  const instrumentEl = document.getElementById('reelInstrument');
  const sampleBtns = Array.from(document.querySelectorAll('.sample-btn'));

  if (WORDS.length === 2048 && reelRowsEl && punchCellsEl) {
    const WEIGHTS = [1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1];
    let currentIdx = 1485; // Start on an evocative mid-list word (rifle) or river (1491)
    const riverIdx = WORDS.indexOf('river');
    if (riverIdx >= 0) currentIdx = riverIdx;

    let playing = true;
    let timer = null;

    // Build 7 static row elements + 11 static punch cells for zero-jank updates
    const rowNodes = [];
    for (let offset = -3; offset <= 3; offset++) {
      const row = document.createElement('div');
      row.className = 'reel-row' + (offset === 0 ? ' is-center' : '');
      row.innerHTML = '<span class="r-idx"></span><span class="r-word"></span><span class="r-bits"></span>';
      reelRowsEl.appendChild(row);
      rowNodes.push({ offset, el: row, idxEl: row.children[0], wordEl: row.children[1], bitsEl: row.children[2] });
    }

    const cellNodes = [];
    for (let b = 0; b < 11; b++) {
      const cell = document.createElement('div');
      cell.className = 'p-cell';
      cell.innerHTML =
        '<div class="p-brass" aria-hidden="true"></div>' +
        '<span class="p-bit">0</span>' +
        '<span class="p-weight">' + WEIGHTS[b] + '</span>';
      punchCellsEl.appendChild(cell);
      cellNodes.push({ el: cell, bitEl: cell.children[1] });
    }

    function pad4(n) {
      return String(n).padStart(4, '0');
    }

    function to11Bits(n) {
      return n.toString(2).padStart(11, '0');
    }

    function renderIndex(idx) {
      currentIdx = ((idx % 2048) + 2048) % 2048;

      for (let i = 0; i < rowNodes.length; i++) {
        const rn = rowNodes[i];
        const wi = ((currentIdx + rn.offset) % 2048 + 2048) % 2048;
        rn.idxEl.textContent = pad4(wi);
        rn.wordEl.textContent = WORDS[wi];
        rn.bitsEl.textContent = to11Bits(wi);
      }

      const word = WORDS[currentIdx];
      const bits = to11Bits(currentIdx);
      let ones = 0;

      for (let b = 0; b < 11; b++) {
        const isOne = bits[b] === '1';
        if (isOne) ones++;
        cellNodes[b].el.classList.toggle('is-one', isOne);
        cellNodes[b].bitEl.textContent = bits[b];
      }

      if (activeWordEl) {
        activeWordEl.innerHTML = '<span>#' + pad4(currentIdx) + '</span>' + word.toUpperCase();
      }
      if (activeCountEl) {
        activeCountEl.textContent = I18N && I18N.casesToPunch ? I18N.casesToPunch(ones) : (ones + ' case' + (ones > 1 ? 's' : '') + ' à frapper');
      }

      sampleBtns.forEach((btn) => {
        btn.classList.toggle('is-active', btn.dataset.word === word);
      });
    }

    function startReel() {
      if (timer) clearInterval(timer);
      playing = true;
      if (instrumentEl) instrumentEl.classList.remove('is-paused');
      if (toggleBtn) toggleBtn.textContent = (I18N && I18N.pause) || '❚❚ Pause';
      timer = setInterval(() => {
        renderIndex(currentIdx + 1);
      }, 620);
    }

    function pauseReel() {
      if (timer) clearInterval(timer);
      timer = null;
      playing = false;
      if (instrumentEl) instrumentEl.classList.add('is-paused');
      if (toggleBtn) toggleBtn.textContent = (I18N && I18N.play) || '▶ Lecture';
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (playing) pauseReel();
        else startReel();
      });
    }

    sampleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = (btn.dataset.word || '').toLowerCase();
        const found = WORDS.indexOf(w);
        if (found >= 0) {
          pauseReel();
          renderIndex(found);
          if (searchInput) searchInput.value = w;
        }
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) return;
        // Exact match or prefix match or numeric index 0..2047
        if (/^\d{1,4}$/.test(q)) {
          const n = parseInt(q, 10);
          if (n >= 0 && n < 2048) {
            pauseReel();
            renderIndex(n);
            return;
          }
        }
        let idx = WORDS.indexOf(q);
        if (idx < 0) {
          idx = WORDS.findIndex((w) => w.startsWith(q));
        }
        if (idx >= 0) {
          pauseReel();
          renderIndex(idx);
        }
      });
    }

    renderIndex(currentIdx);
    startReel();
  }
})();

/* ===== Video modal ===== */
(function(){
  var m=document.getElementById('v3VideoModal'); if(!m) return;
  var v=m.querySelector('video'); var last=null;
  function open(e){ if(e) e.preventDefault(); last=document.activeElement; m.hidden=false; document.documentElement.classList.add('v3-noscroll');
    var d=document.getElementById('v3MobileDrawer'); if(d) d.classList.remove('is-open');
    m.querySelector('.v3-vmodal-close').focus(); try{v.currentTime=0;}catch(_){} var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  function close(){ if(m.hidden) return; v.pause(); try{v.currentTime=0;}catch(_){} m.hidden=true; document.documentElement.classList.remove('v3-noscroll'); if(last&&last.focus) last.focus(); }
  document.querySelectorAll('[data-v3-video]').forEach(function(b){ b.addEventListener('click',open); });
  m.querySelectorAll('[data-v3-vclose]').forEach(function(b){ b.addEventListener('click',close); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
})();

/* Genesis 360: 180 unique views at 24 fps. One revolution in 7.5 s. */
(function () {
  'use strict';
  const video = document.getElementById('v3HeroVideo');
  const control = document.querySelector('.hero-spin');
  if (!video || !control) return;
  const screen = control.parentElement;
  const media = matchMedia('(max-width: 768px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const base = new URL('spin-v3/', document.currentScript.src);
  const lengths = { desktop: 10, mobile: 8 };
  let pointer = null, originX, originTime, span, resumeTime = 0;
  let visible = true, paused = reduced.matches, ready = false;
  let request, url, pending = null, tick = 0;
  function position() {
    // Match object-fit: cover, including the responsive mobile offset.
    const mobile = media.matches;
    const w = video.clientWidth, h = video.clientHeight;
    const scale = Math.max(w / (mobile ? 1080 : 1920), h / (mobile ? 1920 : 1080));
    const size = scale * (mobile ? 672 : 560);
    const offset = mobile ? 0 : Math.min(352 * scale, Math.max(0, (w - size) / 2 - 8));
    const crop = scale * 1920 - w;
    if (!mobile && crop > 0) video.style.objectPosition = (50 + 100 * (352 * scale - offset) / crop) + '% center';
    else video.style.objectPosition = '';
    control.style.width = size + 'px';
    control.style.left = (screen.clientWidth / 2 + offset) + 'px';
    control.style.top = (video.getBoundingClientRect().top - screen.getBoundingClientRect().top + h / 2 - (mobile ? 226 : 40) * scale) + 'px';
  }
  function sync() {
    control.setAttribute('aria-pressed', String(paused));
    if (!ready || !visible || document.hidden || paused || pointer !== null) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }
  function seek() {
    tick = 0;
    if (pending === null || !ready || video.seeking) return;
    video.currentTime = pending;
    pending = null;
  }
  video.addEventListener('seeked', seek);
  function release(e) {
    if (pointer === null || (e && e.pointerId !== pointer)) return;
    pointer = null;
    control.classList.remove('dragging');
    if (tick) cancelAnimationFrame(tick);
    seek();
    sync();
  }
  control.addEventListener('pointerdown', e => {
    if (!ready || pointer !== null || !e.isPrimary || e.button !== 0) return;
    control.setPointerCapture(e.pointerId);
    pointer = e.pointerId;
    video.pause();
    originTime = pending ?? video.currentTime;
    originX = e.clientX;
    span = Math.max(180, control.clientWidth * 1.55);
    control.classList.add('dragging');
  });
  control.addEventListener('pointermove', e => {
    if (e.pointerId !== pointer) return;
    const turns = originTime / video.duration + (e.clientX - originX) / span;
    pending = Math.min(video.duration - 1/48, (turns - Math.floor(turns)) * video.duration);
    if (!tick) tick = requestAnimationFrame(seek);
  });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(name => control.addEventListener(name, release));
  control.addEventListener('contextmenu', e => e.preventDefault());
  control.addEventListener('click', e => {
    if (e.detail === 0) { paused = !paused; sync(); }
  });
  control.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    paused = true;
    sync();
    const d = video.duration;
    pending = ((pending ?? video.currentTime) + d + (e.key === 'ArrowLeft' ? -1 : 1) * d / 24) % d;
    seek();
  });
  window.addEventListener('blur', () => release());
  document.addEventListener('visibilitychange', () => { if (document.hidden) release(); sync(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) release();
      sync();
    }).observe(screen.closest('.hero-stage'));
  }
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(position);
    observer.observe(video);
    observer.observe(screen);
  }
  window.addEventListener('resize', position);
  window.addEventListener('scroll', () => {
    if (ready && visible && pointer === null) position();
  }, { passive: true });
  video.addEventListener('loadeddata', () => {
    if (!url || video.currentSrc !== url || !Number.isFinite(video.duration)) return;
    ready = true;
    if (resumeTime) video.currentTime = resumeTime % video.duration;
    position();
    control.hidden = false;
    video.classList.add('is-ready');
    sync();
  });
  async function load() {
    if (request) request.abort();
    const { signal } = request = new AbortController();
    const name = media.matches ? 'mobile' : 'desktop';
    if (ready) resumeTime = video.currentTime;
    ready = false;
    release();
    pending = null;
    control.hidden = true;
    video.classList.remove('is-ready');
    video.pause();
    if (url) URL.revokeObjectURL(url);
    url = null;
    try {
      const parts = await Promise.all(Array.from({ length: lengths[name] }, async (_, i) => {
        const path = name + '.part' + String(i).padStart(2, '0');
        const res = await fetch(new URL(path, base), { signal });
        if (!res.ok) throw new Error(path);
        return res.blob();
      }));
      if (signal.aborted) return;
      url = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
      video.muted = true;
      video.src = url;
      video.load();
    } catch (error) {
      if (!signal.aborted) console.warn('SATONA 360', error);
    }
  }
  media.addEventListener('change', load);
  reduced.addEventListener('change', () => { paused = reduced.matches; sync(); });
  load();
})();

/* ===== Lazy 3D mechanical videos (poincon & percussion) on HomePage ===== */
(function () {
  var vids = document.querySelectorAll('video[data-v3-b64video]');
  if (!vids.length) return;
  var base = (document.documentElement.lang === 'en' ? 'assets/accueil-v3/video/' : '../assets/accueil-v3/video/');
  var manifestPromise = null;
  var blobCache = {};

  function getBlobUrl(key) {
    if (blobCache[key]) return blobCache[key];
    if (!manifestPromise) {
      manifestPromise = fetch(base + 'howitworks_videos.json?v=hd3').then(function (r) {
        if (!r.ok) throw new Error('manifest');
        return r.json();
      });
    }
    blobCache[key] = manifestPromise.then(function (m) {
      var list = m[key] || [];
      if (!list.length) throw new Error('missing:' + key);
      return Promise.all(list.map(function (f) {
        return fetch(base + f).then(function (r) {
          if (!r.ok) throw new Error(f);
          return r.text();
        });
      }));
    }).then(function (parts) {
      var bin = atob(parts.join('').replace(/\s+/g, ''));
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
    });
    return blobCache[key];
  }

  function setupVideo(v) {
    var key = v.getAttribute('data-v3-b64video');
    if (!key) return;
    v.muted = true;
    v.defaultMuted = true;
    v.setAttribute('muted', '');
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.loop = true;
    v.autoplay = true;

    var loaded = false;
    var inView = false;

    function tryPlay() {
      if (!inView || !v.src) return;
      v.muted = true;
      var p = v.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    }

    function reveal() {
      v.classList.add('is-ready');
      tryPlay();
    }

    function startLoad() {
      if (loaded) return;
      loaded = true;
      getBlobUrl(key).then(function (blobUrl) {
        v.addEventListener('loadeddata', reveal, { once: true });
        v.addEventListener('canplay', reveal, { once: true });
        v.addEventListener('playing', reveal, { once: true });
        v.src = blobUrl;
        v.load();
        if (v.readyState >= 2) reveal();
        else tryPlay();
      }).catch(function () {});
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            inView = true;
            startLoad();
            tryPlay();
          } else {
            inView = false;
            if (v.src && !v.paused) v.pause();
          }
        });
      }, { rootMargin: '240px 0px', threshold: 0.01 }).observe(v);
    } else {
      inView = true;
      startLoad();
    }
  }

  for (var i = 0; i < vids.length; i++) setupVideo(vids[i]);
})();

/* iOS/Chrome iOS: no input zoom + reset zoom when keyboard closes */
(function(){
  if(!('ontouchstart' in window) && !(navigator.maxTouchPoints>0)) return;
  var SEL='input, textarea, select';
  function mobile(){ return window.innerWidth <= 768; }
  document.addEventListener('focusin', function(e){
    var el=e.target; if(!el || !el.matches || !el.matches(SEL) || !mobile()) return;
    try{ if(parseFloat(getComputedStyle(el).fontSize) < 16) el.style.fontSize='16px'; }catch(_){}
  }, true);
  var t=null;
  document.addEventListener('focusout', function(e){
    var el=e.target; if(!el || !el.matches || !el.matches(SEL) || !mobile()) return;
    clearTimeout(t);
    t=setTimeout(function(){
      var a=document.activeElement; if(a && a.matches && a.matches(SEL)) return;
      var vv=window.visualViewport;
      if(vv && !(vv.scale > 1.01)) return;
      var m=document.querySelector('meta[name="viewport"]'); if(!m) return;
      var orig=m.getAttribute('content') || 'width=device-width, initial-scale=1';
      m.setAttribute('content','width=device-width, initial-scale=1, maximum-scale=1');
      setTimeout(function(){ m.setAttribute('content', orig); }, 150);
    }, 60);
  }, true);
})();
