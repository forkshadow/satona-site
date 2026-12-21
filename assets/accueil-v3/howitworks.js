/* ==========================================================================
   SATONA GENESIS EDITION — Mode d'emploi Interactive Workbench (howitworks.js)
   100% offline in browser · Exact physical 4-ring concentric geometry
   ========================================================================== */
(() => {
  const I18N = (window.SATONA_I18N && window.SATONA_I18N.howitworks) || null;
  const WORDS = Array.isArray(window.SATONA_BIP39_WORDS) ? window.SATONA_BIP39_WORDS : [];
  const WORD_TO_INDEX = new Map();
  WORDS.forEach((w, i) => WORD_TO_INDEX.set(w, i));

  const toBits = (idx) => idx.toString(2).padStart(11, '0');
  const pad4 = (idx) => String(idx).padStart(4, '0');

  /* Exact verified concentric ring geometry (1000×1000 orthographic coin viewBox)
     Center = (500, 500), Coin radius = 470
     Ring 1 (words 1..4 / 13..16): R = 405.0, step = 7.5°, starts at 7.5° + k*90°
     Ring 2 (words 5..7 / 17..19): R = 346.5, step = 10.0°, starts at 10.0° + k*120°
     Ring 3 (words 8..10 / 20..22): R = 287.5, step = 10.0°, starts at 10.0° + k*120°
     Ring 4 (words 11..12 / 23..24): R = 228.0, step = 15.0°, starts at 15.0° + k*180° */
  const WORD_SPECS = {};
  for (let w = 1; w <= 24; w++) {
    const face = w <= 12 ? 'recto' : 'verso';
    const local = w <= 12 ? w : w - 12;
    let ring, r, startDeg, stepDeg;
    if (local <= 4) {
      ring = 1; r = 405.0; stepDeg = 7.5; startDeg = (local - 1) * 90 + 7.5;
    } else if (local <= 7) {
      ring = 2; r = 346.5; stepDeg = 10.0; startDeg = (local - 5) * 120 + 10.0;
    } else if (local <= 10) {
      ring = 3; r = 287.5; stepDeg = 10.0; startDeg = (local - 8) * 120 + 10.0;
    } else {
      ring = 4; r = 228.0; stepDeg = 15.0; startDeg = (local - 11) * 180 + 15.0;
    }
    const cells = [];
    for (let b = 0; b < 11; b++) {
      const deg = startDeg + b * stepDeg;
      const rad = (deg * Math.PI) / 180;
      cells.push({
        bit: b,
        deg,
        x: 500 + r * Math.sin(rad),
        y: 500 - r * Math.cos(rad),
      });
    }
    WORD_SPECS[w] = { wordNum: w, face, ring, r, startDeg, endDeg: startDeg + 10 * stepDeg, stepDeg, cells };
  }

  const polarToXY = (r, deg) => {
    const rad = (deg * Math.PI) / 180;
    return [500 + r * Math.sin(rad), 500 - r * Math.cos(rad)];
  };

  const describeArc = (r, startDeg, endDeg) => {
    const [sx, sy] = polarToXY(r, startDeg);
    const [ex, ey] = polarToXY(r, endDeg);
    const largeArc = endDeg - startDeg > 180 ? 1 : 0;
    return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
  };

  /* -------------------- 1. MOBILE DRAWER & STICKY CHAPTER SPY -------------------- */
  const menuBtn = document.querySelector('[data-v3-menu]');
  const drawer = document.getElementById('v3MobileDrawer');
  if (menuBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
  }

  const chapterLinks = Array.from(document.querySelectorAll('.v3-chapter-pill[href^="#"]'));
  const sections = chapterLinks
    .map((a) => ({ a, el: document.querySelector(a.getAttribute('href')) }))
    .filter((x) => x.el);

  if (sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          chapterLinks.forEach((link) => {
            const active = link.getAttribute('href') === id;
            link.classList.toggle('is-active', active);
            if (active) link.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
          });
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 }
    );
    sections.forEach((s) => io.observe(s.el));
  }

  /* -------------------- 2. CINEMA VIDEO & SCHEMA LIGHTBOX MODALS -------------------- */
  const vModal = document.getElementById('hiwVideoModal');
  const vPlayer = vModal ? vModal.querySelector('video') : null;
  const vSource = vPlayer ? vPlayer.querySelector('source') : null;
  const vTitle = vModal ? vModal.querySelector('[data-vmodal-title]') : null;

  const openVideoModal = (src, poster, label) => {
    if (!vModal || !vPlayer) return;
    if (vPlayer.getAttribute('data-active-src') !== src) {
      vPlayer.setAttribute('data-active-src', src);
      vPlayer.src = src;
      if (vSource) vSource.setAttribute('src', src);
      if (poster) vPlayer.setAttribute('poster', poster);
      else vPlayer.removeAttribute('poster');
      vPlayer.load();
    }
    if (vTitle && label) vTitle.textContent = label;
    vModal.hidden = false;
    document.body.style.overflow = 'hidden';
    vPlayer.play().catch(() => {});
  };

  const closeVideoModal = () => {
    if (!vModal || vModal.hidden) return;
    vPlayer.pause();
    vModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-hiw-video]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openVideoModal(btn.dataset.hiwVideo, btn.dataset.hiwPoster || '', btn.dataset.hiwTitle || (I18N && I18N.defaultVideoTitle) || 'Vidéo SATONA');
    });
  });
  const b64VideoCache = new Map();
  let b64ManifestPromise = null;
  const loadB64VideoUrl = async (key) => {
    if (b64VideoCache.has(key)) return b64VideoCache.get(key);
    const vBase = (document.documentElement.lang === 'en' ? 'assets/accueil-v3/video/' : '../assets/accueil-v3/video/');
    if (!b64ManifestPromise) {
      b64ManifestPromise = fetch(vBase + 'howitworks_videos.json').then((r) => {
        if (!r.ok) throw new Error('manifest');
        return r.json();
      });
    }
    const manifest = await b64ManifestPromise;
    const parts = await Promise.all(
      (manifest[key] || []).map((f) =>
        fetch(vBase + f).then((r) => {
          if (!r.ok) throw new Error(f);
          return r.text();
        })
      )
    );
    const bin = atob(parts.join('').replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const blobUrl = URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
    b64VideoCache.set(key, blobUrl);
    return blobUrl;
  };

  document.querySelectorAll('[data-hiw-b64video]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const key = btn.dataset.hiwB64video;
      const origHtml = btn.innerHTML;
      if (!b64VideoCache.has(key)) btn.disabled = true;
      try {
        const blobUrl = await loadB64VideoUrl(key);
        openVideoModal(blobUrl, '', btn.dataset.hiwTitle || 'Animation 3D SATONA');
      } catch (_) {
        // Silent fallback
      } finally {
        btn.disabled = false;
        btn.innerHTML = origHtml;
      }
    });
  });

  if (vModal) {
    vModal.querySelectorAll('[data-v3-vclose]').forEach((el) => el.addEventListener('click', closeVideoModal));
  }

  const sModal = document.getElementById('hiwSchemaModal');
  const closeSchemaModal = () => {
    if (!sModal || sModal.hidden) return;
    sModal.hidden = true;
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-hiw-schema]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!sModal) return;
      sModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  if (sModal) {
    sModal.querySelectorAll('[data-sclose]').forEach((el) => el.addEventListener('click', closeSchemaModal));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeVideoModal();
      closeSchemaModal();
    }
  });

  /* -------------------- 3. INTERACTIVE 6-ITEM BOX CHECKLIST -------------------- */
  const checkBtns = Array.from(document.querySelectorAll('[data-kit-check]'));
  const checkCountEl = document.getElementById('kitCheckCount');
  const updateChecklist = () => {
    const done = checkBtns.filter((b) => b.classList.contains('is-checked')).length;
    if (checkCountEl) {
      checkCountEl.textContent = done === checkBtns.length ? (I18N && I18N.checkComplete ? I18N.checkComplete(done, checkBtns.length) : `${done} / ${checkBtns.length} · Complet ✓`) : (I18N && I18N.checkProgress ? I18N.checkProgress(done, checkBtns.length) : `${done} / ${checkBtns.length} vérifiés`);
      checkCountEl.classList.toggle('is-complete', done === checkBtns.length);
    }
  };
  checkBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const checked = btn.classList.toggle('is-checked');
      btn.setAttribute('aria-pressed', String(checked));
      updateChecklist();
    });
  });

  /* -------------------- 4. REAL ORTHOGRAPHIC COIN SIMULATOR -------------------- */
  const coinCard = document.getElementById('hiwCoinCard');
  const svgRecto = document.getElementById('coinOverlayRecto');
  const svgVerso = document.getElementById('coinOverlayVerso');
  const slotGrid = document.getElementById('hiwSlotGrid');
  const wordInput = document.getElementById('hiwWordInput');
  const suggestBox = document.getElementById('hiwSuggest');
  const faceBtns = Array.from(document.querySelectorAll('[data-face-btn]'));
  const faceCaption = document.getElementById('hiwFaceCaption');
  const readoutWord = document.getElementById('hiwReadoutWord');
  const readoutMeta = document.getElementById('hiwReadoutMeta');
  const readoutStrip = document.getElementById('hiwReadoutStrip');
  const punchCountEl = document.getElementById('hiwPunchCount');

  // State: slot 1..24 -> word string; default demo word "satoshi" on slot 1
  const slotWords = new Map([[1, 'satoshi']]);
  let activeSlot = 1;
  let activeFace = 'recto';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const elSvg = (tag, attrs = {}) => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    return node;
  };

  // Build clickable hit arcs & defs on both coin overlays
  const initOverlay = (svgEl, startWord, endWord) => {
    if (!svgEl) return;
    const defs = elSvg('defs');
    // Concave hammered brass dimple gradient (dark top-left shadow, bright champagne lower-right rim)
    const grad = elSvg('radialGradient', { id: `dimpleGrad_${startWord}`, cx: '38%', cy: '34%', r: '65%' });
    grad.appendChild(elSvg('stop', { offset: '0%', 'stop-color': '#181007' }));
    grad.appendChild(elSvg('stop', { offset: '42%', 'stop-color': '#3f2a10' }));
    grad.appendChild(elSvg('stop', { offset: '78%', 'stop-color': '#a8803c' }));
    grad.appendChild(elSvg('stop', { offset: '100%', 'stop-color': '#f3deb0' }));
    defs.appendChild(grad);
    svgEl.appendChild(defs);

    const hitLayer = elSvg('g', { 'data-layer': 'hits' });
    const activeLayer = elSvg('g', { 'data-layer': 'active' });
    const marksLayer = elSvg('g', { 'data-layer': 'marks' });
    svgEl.appendChild(hitLayer);
    svgEl.appendChild(activeLayer);
    svgEl.appendChild(marksLayer);

    for (let w = startWord; w <= endWord; w++) {
      const spec = WORD_SPECS[w];
      const arc = elSvg('path', {
        d: describeArc(spec.r, spec.startDeg - 2, spec.endDeg + 2),
        class: 'hiw-arc-hit',
        'data-hit-word': w,
      });
      const title = elSvg('title');
      title.textContent = I18N && I18N.wordSvgTitle ? I18N.wordSvgTitle(w, spec.face, spec.ring) : `Mot n° ${w} (${spec.face === 'recto' ? 'Recto' : 'Verso'} · Anneau ${spec.ring})`;
      arc.appendChild(title);
      arc.addEventListener('click', () => selectSlot(w));
      hitLayer.appendChild(arc);
    }
  };

  initOverlay(svgRecto, 1, 12);
  initOverlay(svgVerso, 13, 24);

  const renderSlotPills = () => {
    if (!slotGrid) return;
    const start = activeFace === 'recto' ? 1 : 13;
    const end = activeFace === 'recto' ? 12 : 24;
    slotGrid.innerHTML = '';
    for (let w = start; w <= end; w++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hiw-slot-pill' + (w === activeSlot ? ' is-active' : '') + (slotWords.has(w) ? ' has-word' : '');
      btn.textContent = String(w);
      btn.setAttribute('aria-label', I18N && I18N.selectSlotAria ? I18N.selectSlotAria(w) : `Sélectionner l'emplacement mot ${w}`);
      btn.addEventListener('click', () => selectSlot(w));
      slotGrid.appendChild(btn);
    }
  };

  const renderCoinFace = (svgEl, startWord, endWord) => {
    if (!svgEl) return;
    const activeLayer = svgEl.querySelector('[data-layer="active"]');
    const marksLayer = svgEl.querySelector('[data-layer="marks"]');
    activeLayer.innerHTML = '';
    marksLayer.innerHTML = '';

    // Highlight active slot arc if on this face
    if (activeSlot >= startWord && activeSlot <= endWord) {
      const spec = WORD_SPECS[activeSlot];
      activeLayer.appendChild(
        elSvg('path', {
          d: describeArc(spec.r, spec.startDeg - 2.2, spec.endDeg + 2.2),
          class: 'hiw-arc-active',
        })
      );
    }

    // Draw punched dimples for every assigned slot on this face
    for (let w = startWord; w <= endWord; w++) {
      const word = slotWords.get(w);
      if (!word || !WORD_TO_INDEX.has(word)) continue;
      const bits = toBits(WORD_TO_INDEX.get(word));
      const spec = WORD_SPECS[w];
      const isCurrent = w === activeSlot;

      spec.cells.forEach((cell, i) => {
        if (bits[i] === '1') {
          const g = elSvg('g', { class: 'hiw-dimple-group' });
          // Outer chamfered gold rim
          g.appendChild(
            elSvg('circle', {
              cx: cell.x.toFixed(2),
              cy: cell.y.toFixed(2),
              r: isCurrent ? '12.2' : '11.0',
              fill: isCurrent ? 'rgba(243, 222, 176, 0.36)' : 'rgba(201, 169, 110, 0.22)',
            })
          );
          // Concave metallic punched crater
          g.appendChild(
            elSvg('circle', {
              cx: cell.x.toFixed(2),
              cy: cell.y.toFixed(2),
              r: '9.4',
              fill: `url(#dimpleGrad_${startWord})`,
              stroke: isCurrent ? '#fff2d0' : '#d6b575',
              'stroke-width': isCurrent ? '1.8' : '1.2',
            })
          );
          // Inner deep punch point
          g.appendChild(
            elSvg('circle', {
              cx: (cell.x - 1.2).toFixed(2),
              cy: (cell.y - 1.2).toFixed(2),
              r: '3.2',
              fill: '#0e0904',
            })
          );
          marksLayer.appendChild(g);
        } else if (isCurrent) {
          // Subtle indicator on 0 cells of the active word so user sees untouched boxes clearly
          marksLayer.appendChild(
            elSvg('circle', {
              cx: cell.x.toFixed(2),
              cy: cell.y.toFixed(2),
              r: '7.6',
              class: 'hiw-cell-zero',
            })
          );
        }
      });
    }
  };

  const renderReadout = () => {
    const spec = WORD_SPECS[activeSlot];
    const word = slotWords.get(activeSlot);
    const valid = word && WORD_TO_INDEX.has(word);
    const idx = valid ? WORD_TO_INDEX.get(word) : null;
    const bits = valid ? toBits(idx) : '00000000000';
    const ones = valid ? [...bits].filter((b) => b === '1').length : 0;

    if (readoutWord) {
      readoutWord.innerHTML = valid
        ? `<small>#${pad4(idx)}</small>${word}`
        : `<small>Mot ${activeSlot}</small><span style="color:var(--steel)">En attente</span>`;
    }
    if (readoutMeta) {
      readoutMeta.innerHTML = I18N && I18N.slotMetaHtml ? I18N.slotMetaHtml(activeSlot, spec.face, spec.ring) : `Emplacement <strong>#${activeSlot}</strong> · ${spec.face === 'recto' ? 'Recto' : 'Verso'} · Anneau ${spec.ring}`;
    }
    if (readoutStrip) {
      readoutStrip.innerHTML = '';
      for (let i = 0; i < 11; i++) {
        const isOne = valid && bits[i] === '1';
        const div = document.createElement('div');
        div.className = 'hiw-bit-cell' + (isOne ? ' is-one' : '');
        div.innerHTML = `<span class="b-idx">b${i + 1}</span><span class="b-dot"></span><span class="b-val">${valid ? bits[i] : '·'}</span>`;
        readoutStrip.appendChild(div);
      }
    }
    if (punchCountEl) {
      punchCountEl.textContent = valid ? (I18N && I18N.punchCount ? I18N.punchCount(ones, bits) : `${ones} case${ones > 1 ? 's' : ''} à frapper · ${bits}`) : ((I18N && I18N.chooseWord) || 'Choisissez un mot BIP39');
    }
  };

  const setFace = (face) => {
    activeFace = face;
    if (coinCard) coinCard.classList.toggle('is-verso', face === 'verso');
    faceBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.faceBtn === face));
    if (faceCaption) {
      faceCaption.innerHTML =
        face === 'recto'
          ? ((I18N && I18N.faceCaptionRecto) || 'Face active : <strong>RECTO · Mots 1 à 12</strong>')
          : ((I18N && I18N.faceCaptionVerso) || 'Face active : <strong>VERSO · Mots 13 à 24 (Seed Never Dies)</strong>');
    }
    renderSlotPills();
  };

  const renderAll = () => {
    renderSlotPills();
    renderCoinFace(svgRecto, 1, 12);
    renderCoinFace(svgVerso, 13, 24);
    renderReadout();
  };

  const selectSlot = (w, keepInputSync = true) => {
    activeSlot = Math.max(1, Math.min(24, w));
    const neededFace = activeSlot <= 12 ? 'recto' : 'verso';
    if (neededFace !== activeFace) setFace(neededFace);
    if (keepInputSync && wordInput) {
      wordInput.value = slotWords.get(activeSlot) || '';
    }
    renderAll();
  };

  const applyWordToSlot = (rawWord) => {
    const clean = String(rawWord || '').trim().toLowerCase();
    if (!WORD_TO_INDEX.has(clean)) return false;
    slotWords.set(activeSlot, clean);
    if (wordInput) wordInput.value = clean;
    if (suggestBox) suggestBox.hidden = true;
    renderAll();
    return true;
  };

  faceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetFace = btn.dataset.faceBtn;
      if (targetFace === 'recto' && activeSlot > 12) activeSlot -= 12;
      if (targetFace === 'verso' && activeSlot <= 12) activeSlot += 12;
      setFace(targetFace);
      if (wordInput) wordInput.value = slotWords.get(activeSlot) || '';
      renderAll();
    });
  });

  document.getElementById('hiwFlipBtn')?.addEventListener('click', () => {
    const nextFace = activeFace === 'recto' ? 'verso' : 'recto';
    if (nextFace === 'recto' && activeSlot > 12) activeSlot -= 12;
    if (nextFace === 'verso' && activeSlot <= 12) activeSlot += 12;
    setFace(nextFace);
    if (wordInput) wordInput.value = slotWords.get(activeSlot) || '';
    renderAll();
  });

  document.getElementById('hiwPrevSlot')?.addEventListener('click', () => {
    selectSlot(activeSlot === 1 ? 24 : activeSlot - 1);
  });
  document.getElementById('hiwNextSlot')?.addEventListener('click', () => {
    selectSlot(activeSlot === 24 ? 1 : activeSlot + 1);
  });

  document.getElementById('hiwRandomWord')?.addEventListener('click', () => {
    if (!WORDS.length) return;
    const w = WORDS[Math.floor(Math.random() * WORDS.length)];
    applyWordToSlot(w);
  });

  document.getElementById('hiwResetCoin')?.addEventListener('click', () => {
    slotWords.clear();
    if (wordInput) wordInput.value = '';
    renderAll();
  });

  document.querySelectorAll('[data-demo-word]').forEach((btn) => {
    btn.addEventListener('click', () => applyWordToSlot(btn.dataset.demoWord));
  });

  if (wordInput && suggestBox) {
    wordInput.addEventListener('input', () => {
      const q = wordInput.value.trim().toLowerCase();
      if (!q) {
        suggestBox.hidden = true;
        return;
      }
      if (WORD_TO_INDEX.has(q)) {
        slotWords.set(activeSlot, q);
        renderAll();
      }
      const matches = [];
      for (let i = 0; i < WORDS.length && matches.length < 10; i++) {
        if (WORDS[i].startsWith(q)) matches.push([i, WORDS[i]]);
      }
      if (!matches.length) {
        for (let i = 0; i < WORDS.length && matches.length < 10; i++) {
          if (WORDS[i].includes(q)) matches.push([i, WORDS[i]]);
        }
      }
      if (!matches.length) {
        suggestBox.hidden = true;
        return;
      }
      suggestBox.innerHTML = '';
      matches.forEach(([idx, w]) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'hiw-suggest-item';
        item.innerHTML = `<strong>${w}</strong><span>#${pad4(idx)} · ${toBits(idx)}</span>`;
        item.addEventListener('click', () => applyWordToSlot(w));
        suggestBox.appendChild(item);
      });
      suggestBox.hidden = false;
    });

    wordInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        const first = suggestBox.querySelector('.hiw-suggest-item strong');
        if (!applyWordToSlot(wordInput.value) && first) {
          applyWordToSlot(first.textContent);
        }
      }
    });

    document.addEventListener('click', (e) => {
      if (!wordInput.contains(e.target) && !suggestBox.contains(e.target)) {
        suggestBox.hidden = true;
      }
    });
  }

  /* -------------------- 5. SEARCHABLE FULL BIP39 LIST DRAWER -------------------- */
  const bipSearch = document.getElementById('hiwBipSearch');
  const bipListEl = document.getElementById('hiwBipList');
  const bipCountEl = document.getElementById('hiwBipCount');

  const renderBipList = (query = '') => {
    if (!bipListEl) return;
    const q = query.trim().toLowerCase();
    const frag = document.createDocumentFragment();
    let count = 0;
    for (let i = 0; i < WORDS.length; i++) {
      const idxStr = pad4(i);
      if (!q || WORDS[i].includes(q) || idxStr.includes(q) || String(i) === q) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hiw-bip-row';
        btn.dataset.bipWord = WORDS[i];
        btn.innerHTML = `<span><span class="r-idx">#${idxStr}</span> <span class="r-word">${WORDS[i]}</span></span><span class="r-bits">${toBits(i)}</span>`;
        frag.appendChild(btn);
        count++;
      }
    }
    bipListEl.innerHTML = '';
    bipListEl.appendChild(frag);
    if (bipCountEl) {
      bipCountEl.textContent = q
        ? (I18N && I18N.bipCountQuery ? I18N.bipCountQuery(count) : `${count} résultat${count > 1 ? 's' : ''} sur 2 048 · cliquez pour graver`)
        : ((I18N && I18N.bipCountAll) || '2 048 mots affichés (0000 → 2047) · faites défiler ou filtrez');
    }
  };

  if (bipListEl) {
    bipListEl.addEventListener('click', (e) => {
      const row = e.target.closest('.hiw-bip-row');
      if (!row || !row.dataset.bipWord) return;
      applyWordToSlot(row.dataset.bipWord);
      document.getElementById('etape-1')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (bipSearch) {
    bipSearch.addEventListener('input', () => renderBipList(bipSearch.value));
    renderBipList('');
  }

  /* -------------------- 6. STEP 04: REVERSE BIT-TOGGLE DECODER -------------------- */
  const toggleStrip = document.getElementById('hiwToggleStrip');
  const decWordEl = document.getElementById('hiwDecoderWord');
  const decBitsEl = document.getElementById('hiwDecoderBits');
  const decBits = new Array(11).fill(0);

  const renderDecoder = () => {
    const bitsStr = decBits.join('');
    const idx = parseInt(bitsStr, 2);
    const word = WORDS[idx] || '—';
    if (decWordEl) decWordEl.textContent = word;
    if (decBitsEl) decBitsEl.textContent = `#${pad4(idx)} · ${bitsStr}`;
    if (toggleStrip) {
      Array.from(toggleStrip.children).forEach((btn, i) => {
        const on = decBits[i] === 1;
        btn.classList.toggle('is-on', on);
        btn.setAttribute('aria-pressed', String(on));
        btn.querySelector('.t-val').textContent = String(decBits[i]);
      });
    }
  };

  if (toggleStrip) {
    const weights = [1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1];
    for (let i = 0; i < 11; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hiw-toggle-bit';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', I18N && I18N.toggleCellAria ? I18N.toggleCellAria(i + 1, weights[i]) : `Basculer case ${i + 1} (poids ${weights[i]})`);
      btn.innerHTML = `<span class="t-pos">${weights[i]}</span><span class="t-dimple"></span><span class="t-val">0</span>`;
      btn.addEventListener('click', () => {
        decBits[i] = decBits[i] ? 0 : 1;
        renderDecoder();
      });
      toggleStrip.appendChild(btn);
    }
    renderDecoder();
  }

  document.getElementById('hiwDecoderReset')?.addEventListener('click', () => {
    decBits.fill(0);
    renderDecoder();
  });

  // Initial render
  if (wordInput) wordInput.value = 'satoshi';
  setFace('recto');
  renderAll();
})();
