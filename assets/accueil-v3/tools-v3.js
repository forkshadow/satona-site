/* ==========================================================================
   SATONA GENESIS EDITION — Interactive Tools v3 (tools-v3.js)
   100% offline in browser · Zero network calls · Zero storage
   Powers: test-bip39-v3.html · test-binary-v3.html · test-visualizer-v3.html
   ========================================================================== */
(() => {
  'use strict';
  const IS_TEST_V3 = /test-[a-z0-9-]+-v3\.html$/i.test(window.location.pathname || '');
  const pageUrl = (slug) => (IS_TEST_V3 ? 'test-' + slug.replace(/\.html$/i, '') + '-v3.html' : slug);
  const I18N = (window.SATONA_I18N && window.SATONA_I18N.tools) || null;

  const WORDS = Array.isArray(window.SATONA_BIP39_WORDS) ? window.SATONA_BIP39_WORDS : [];
  const WORD_TO_INDEX = new Map();
  WORDS.forEach((w, i) => WORD_TO_INDEX.set(w, i));

  const WEIGHTS = [1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1];
  const toBits = (idx) => (idx & 2047).toString(2).padStart(11, '0');
  const pad4 = (idx) => String(idx).padStart(4, '0');

  const formatSum = (idx) => {
    const bits = toBits(idx);
    const parts = [];
    for (let i = 0; i < 11; i++) {
      if (bits[i] === '1') parts.push(WEIGHTS[i]);
    }
    if (!parts.length) return (I18N && I18N.zeroSum) || '0 = 0 (aucune case marquée)';
    return `${parts.join(' + ')} = ${idx}`;
  };

  const escapeHtml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const renderMiniBitsHtml = (bits) => {
    let html = '<span class="t3-mini-bits" aria-hidden="true">';
    for (let i = 0; i < 11; i++) {
      html += `<span class="t3-mini-sq${bits[i] === '1' ? ' is-on' : ''}"></span>`;
    }
    html += '</span>';
    return html;
  };

  const findSuggestions = (query, limit = 8) => {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return [];
    const out = [];
    if (/^\d+$/.test(q)) {
      const n = parseInt(q, 10);
      if (n >= 0 && n < WORDS.length) out.push([n, WORDS[n]]);
      return out;
    }
    for (let i = 0; i < WORDS.length && out.length < limit; i++) {
      if (WORDS[i].startsWith(q)) out.push([i, WORDS[i]]);
    }
    if (out.length < limit) {
      for (let i = 0; i < WORDS.length && out.length < limit; i++) {
        if (!WORDS[i].startsWith(q) && WORDS[i].includes(q)) out.push([i, WORDS[i]]);
      }
    }
    return out;
  };

  /* ========================================================================
     1. PAGE BIP39 (test-bip39-v3.html)
     ======================================================================== */
  const initBip39Page = () => {
    const form = document.getElementById('bip39QuickForm');
    const input = document.getElementById('bip39QuickInput');
    const suggest = document.getElementById('bip39QuickSuggest');
    const errEl = document.getElementById('bip39QuickError');
    const resWord = document.getElementById('bip39ResWord');
    const resIdx = document.getElementById('bip39ResIdx');
    const resBin = document.getElementById('bip39ResBin');
    const resStrip = document.getElementById('bip39ResStrip');
    const resSum = document.getElementById('bip39ResSum');
    const resCount = document.getElementById('bip39ResCount');
    const linkBin = document.getElementById('bip39LinkBinary');
    const linkVis = document.getElementById('bip39LinkVisualizer');

    const renderQuickWord = (idx) => {
      if (idx < 0 || idx >= WORDS.length) return;
      const word = WORDS[idx];
      const bits = toBits(idx);
      const ones = [...bits].filter((b) => b === '1').length;
      if (resWord) resWord.textContent = word;
      if (resIdx) resIdx.textContent = `#${pad4(idx)} (index ${idx})`;
      if (resBin) resBin.textContent = bits;
      if (resSum) resSum.textContent = formatSum(idx);
      if (resCount) resCount.textContent = I18N && I18N.casesToMark ? I18N.casesToMark(ones) : `${ones} case${ones > 1 ? 's' : ''} à marquer`;
      if (linkBin) linkBin.href = `${pageUrl('binary.html')}?word=${encodeURIComponent(word)}`;
      if (linkVis) linkVis.href = `${pageUrl('visualizer.html')}?w1=${encodeURIComponent(word)}`;
      if (resStrip) {
        resStrip.innerHTML = '';
        for (let i = 0; i < 11; i++) {
          const on = bits[i] === '1';
          const cell = document.createElement('div');
          cell.className = 't3-bit-cell' + (on ? ' is-on' : '');
          cell.innerHTML = `<span class="t3-bit-weight">${WEIGHTS[i]}</span><span class="t3-bit-square" aria-hidden="true"></span><span class="t3-bit-val">${bits[i]}</span>`;
          resStrip.appendChild(cell);
        }
      }
      if (errEl) errEl.textContent = '';
    };

    const resolveInput = (raw) => {
      const clean = String(raw || '').trim().toLowerCase();
      if (!clean) return { error: (I18N && I18N.errEmpty) || 'Saisissez un mot BIP39 ou un index entre 0 et 2047.' };
      if (clean.includes(' ')) return { error: (I18N && I18N.errSingleWord) || 'Saisissez un seul mot BIP39 à la fois (jamais votre phrase complète).' };
      if (/^\d+$/.test(clean)) {
        const n = parseInt(clean, 10);
        if (n >= 0 && n < WORDS.length) return { idx: n };
        return { error: (I18N && I18N.errIndexRange) || 'L’index doit être compris entre 0 et 2047.' };
      }
      if (WORD_TO_INDEX.has(clean)) return { idx: WORD_TO_INDEX.get(clean) };
      return { error: I18N && I18N.errNotInBip39 ? I18N.errNotInBip39(clean) : `« ${clean} » ne figure pas dans la liste anglaise BIP39.` };
    };

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const r = resolveInput(input.value);
        if (r.error) {
          if (errEl) errEl.textContent = r.error;
          return;
        }
        renderQuickWord(r.idx);
        if (suggest) suggest.hidden = true;
      });

      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        if (WORD_TO_INDEX.has(q)) renderQuickWord(WORD_TO_INDEX.get(q));
        else if (/^\d+$/.test(q) && parseInt(q, 10) < WORDS.length) renderQuickWord(parseInt(q, 10));

        if (!suggest) return;
        const matches = findSuggestions(q, 8);
        if (!matches.length) {
          suggest.hidden = true;
          return;
        }
        suggest.innerHTML = '';
        matches.forEach(([idx, w]) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 't3-suggest-item';
          btn.innerHTML = `<strong>${w}</strong><span>#${pad4(idx)} · ${toBits(idx)}</span>`;
          btn.addEventListener('click', () => {
            input.value = w;
            renderQuickWord(idx);
            suggest.hidden = true;
          });
          suggest.appendChild(btn);
        });
        suggest.hidden = false;
      });

      document.addEventListener('click', (e) => {
        if (suggest && !input.contains(e.target) && !suggest.contains(e.target)) suggest.hidden = true;
      });
    }

    document.querySelectorAll('[data-bip-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.bipPreset;
        const idx = val === '__random__' ? Math.floor(Math.random() * WORDS.length) : WORD_TO_INDEX.get(val);
        if (idx !== undefined) {
          if (input) input.value = WORDS[idx];
          renderQuickWord(idx);
        }
      });
    });

    // Initial quick word from URL ?word= or default "ability" (index 1)
    const params = new URLSearchParams(window.location.search);
    const paramWord = (params.get('word') || '').trim().toLowerCase();
    const initIdx = WORD_TO_INDEX.has(paramWord) ? WORD_TO_INDEX.get(paramWord) : 1;
    if (input) input.value = WORDS[initIdx] || 'ability';
    renderQuickWord(initIdx);

    // Full 2,048-word interactive explorer
    const expSearch = document.getElementById('bipExplorerSearch');
    const alphaBar = document.getElementById('bipAlphaBar');
    const expGrid = document.getElementById('bipExplorerGrid');
    const expCount = document.getElementById('bipExplorerCount');
    const expMoreBtn = document.getElementById('bipExplorerMore');

    let activeLetter = 'ALL';
    let showLimit = 96;

    const buildAlphaBar = () => {
      if (!alphaBar) return;
      const letters = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];
      alphaBar.innerHTML = '';
      letters.forEach((L) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 't3-alpha-btn' + (L === activeLetter ? ' is-active' : '');
        btn.textContent = L === 'ALL' ? ((I18N && I18N.all) || 'Tous') : L;
        btn.setAttribute('aria-pressed', String(L === activeLetter));
        btn.addEventListener('click', () => {
          activeLetter = L;
          showLimit = L === 'ALL' ? 96 : 300;
          alphaBar.querySelectorAll('.t3-alpha-btn').forEach((b) => {
            const on = b === btn;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-pressed', String(on));
          });
          renderExplorer();
        });
        alphaBar.appendChild(btn);
      });
    };

    const renderExplorer = () => {
      if (!expGrid) return;
      const q = (expSearch ? expSearch.value : '').trim().toLowerCase();
      const matches = [];
      for (let i = 0; i < WORDS.length; i++) {
        const w = WORDS[i];
        if (activeLetter !== 'ALL' && !w.startsWith(activeLetter.toLowerCase())) continue;
        if (q) {
          const idxStr = pad4(i);
          if (!w.includes(q) && !idxStr.includes(q) && String(i) !== q) continue;
        }
        matches.push(i);
      }

      const cap = q ? Math.min(matches.length, 240) : Math.min(matches.length, showLimit);
      const frag = document.createDocumentFragment();
      for (let k = 0; k < cap; k++) {
        const idx = matches[k];
        const w = WORDS[idx];
        const bits = toBits(idx);
        const card = document.createElement('article');
        card.className = 't3-word-row';
        card.innerHTML = `
          <div class="t3-word-row-top">
            <span class="t3-word-name">${escapeHtml(w)}</span>
            <span class="t3-word-idx">#${pad4(idx)}</span>
          </div>
          <div class="t3-word-row-mid">
            ${renderMiniBitsHtml(bits)}
            <span class="t3-word-bits-txt">${bits}</span>
          </div>
          <div class="t3-word-row-actions">
            <button type="button" class="t3-word-link" data-inspect-idx="${idx}">${(I18N && I18N.inspect) || 'Inspecter'}</button>
            <a class="t3-word-link" href="${pageUrl('binary.html')}?word=${encodeURIComponent(w)}">${(I18N && I18N.binaryLink) || 'Binaire →'}</a>
            <a class="t3-word-link" href="${pageUrl('visualizer.html')}?w1=${encodeURIComponent(w)}">${(I18N && I18N.coinLink) || 'Pièce →'}</a>
          </div>
        `;
        frag.appendChild(card);
      }
      expGrid.innerHTML = '';
      expGrid.appendChild(frag);

      if (expCount) {
        if (!matches.length) {
          expCount.textContent = (I18N && I18N.noWordFound) || 'Aucun mot trouvé dans la liste BIP39.';
        } else if (cap < matches.length) {
          expCount.textContent = I18N && I18N.showingCap ? I18N.showingCap(cap, matches.length) : `Affichage de ${cap} sur ${matches.length} mots correspondants (liste complète : 2 048 mots, 0000 → 2047).`;
        } else {
          expCount.textContent = I18N && I18N.wordsShown ? I18N.wordsShown(matches.length) : `${matches.length} mot${matches.length > 1 ? 's' : ''} affiché${matches.length > 1 ? 's' : ''} sur 2 048.`;
        }
      }

      if (expMoreBtn) {
        expMoreBtn.hidden = cap >= matches.length;
        expMoreBtn.textContent = I18N && I18N.showAllResults ? I18N.showAllResults(matches.length) : `Afficher tous les résultats (${matches.length})`;
      }
    };

    if (expGrid) {
      expGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-inspect-idx]');
        if (!btn) return;
        const idx = parseInt(btn.dataset.inspectIdx, 10);
        if (input) input.value = WORDS[idx] || '';
        renderQuickWord(idx);
        document.getElementById('convertisseur')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    if (expSearch) expSearch.addEventListener('input', () => renderExplorer());
    if (expMoreBtn) {
      expMoreBtn.addEventListener('click', () => {
        showLimit = WORDS.length;
        renderExplorer();
      });
    }

    buildAlphaBar();
    renderExplorer();
  };

  /* ========================================================================
     2. PAGE BINARY (test-binary-v3.html)
     ======================================================================== */
  const initBinaryPage = () => {
    const wordInput = document.getElementById('binWordInput');
    const suggest = document.getElementById('binWordSuggest');
    const posInput = document.getElementById('binPosInput');
    const bitsInput = document.getElementById('binBitsInput');
    const stripEl = document.getElementById('binInteractiveStrip');
    const sumEl = document.getElementById('binSumEquation');
    const punchEl = document.getElementById('binPunchCount');
    const statWord = document.getElementById('binStatWord');
    const statIdx = document.getElementById('binStatIdx');
    const statBits = document.getElementById('binStatBits');
    const msgEl = document.getElementById('binConverterMsg');
    const linkVis = document.getElementById('binLinkVisualizer');
    const linkBip = document.getElementById('binLinkBip39');

    let currentIdx = 86; // 64 + 16 + 4 + 2 = 86 ("angle") — matches pedagogical example

    const syncAll = (idx, source = 'init') => {
      currentIdx = Math.max(0, Math.min(2047, idx | 0));
      const word = WORDS[currentIdx] || '—';
      const bits = toBits(currentIdx);
      const ones = [...bits].filter((b) => b === '1').length;

      if (source !== 'word' && wordInput) wordInput.value = word;
      if (source !== 'pos' && posInput) posInput.value = String(currentIdx);
      if (source !== 'bits' && bitsInput) bitsInput.value = bits;

      if (statWord) statWord.textContent = word;
      if (statIdx) statIdx.textContent = `#${pad4(currentIdx)} (${currentIdx})`;
      if (statBits) statBits.textContent = bits;
      if (sumEl) sumEl.textContent = formatSum(currentIdx);
      if (punchEl) punchEl.textContent = I18N && I18N.casesPunched ? I18N.casesPunched(ones) : `${ones} case${ones > 1 ? 's' : ''} poinçonnée${ones > 1 ? 's' : ''}`;
      if (msgEl) msgEl.textContent = '';
      if (linkVis) linkVis.href = `${pageUrl('visualizer.html')}?w1=${encodeURIComponent(word)}`;
      if (linkBip) linkBip.href = `${pageUrl('bip39.html')}?word=${encodeURIComponent(word)}`;

      if (stripEl) {
        Array.from(stripEl.children).forEach((btn, i) => {
          const on = bits[i] === '1';
          btn.classList.toggle('is-on', on);
          btn.setAttribute('aria-pressed', String(on));
          const valNode = btn.querySelector('.t3-bit-val');
          if (valNode) valNode.textContent = bits[i];
        });
      }
    };

    if (stripEl) {
      stripEl.innerHTML = '';
      for (let i = 0; i < 11; i++) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 't3-bit-cell';
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('aria-label', I18N && I18N.toggleBitAria ? I18N.toggleBitAria(i + 1, WEIGHTS[i]) : `Basculer le bit ${i + 1} (poids ${WEIGHTS[i]})`);
        btn.innerHTML = `<span class="t3-bit-weight">${WEIGHTS[i]}</span><span class="t3-bit-square" aria-hidden="true"></span><span class="t3-bit-val">0</span>`;
        btn.addEventListener('click', () => {
          const mask = 1 << (10 - i);
          syncAll(currentIdx ^ mask, 'strip');
        });
        stripEl.appendChild(btn);
      }
    }

    if (wordInput) {
      wordInput.addEventListener('input', () => {
        const q = wordInput.value.trim().toLowerCase();
        if (WORD_TO_INDEX.has(q)) {
          syncAll(WORD_TO_INDEX.get(q), 'word');
        } else if (q && msgEl) {
          msgEl.textContent = (I18N && I18N.keepTyping) || 'Continuez à taper ou choisissez un mot dans la liste BIP39.';
        }

        if (!suggest) return;
        const matches = findSuggestions(q, 8);
        if (!matches.length) {
          suggest.hidden = true;
          return;
        }
        suggest.innerHTML = '';
        matches.forEach(([idx, w]) => {
          const item = document.createElement('button');
          item.type = 'button';
          item.className = 't3-suggest-item';
          item.innerHTML = `<strong>${w}</strong><span>#${pad4(idx)} · ${toBits(idx)}</span>`;
          item.addEventListener('click', () => {
            syncAll(idx, 'preset');
            suggest.hidden = true;
          });
          suggest.appendChild(item);
        });
        suggest.hidden = false;
      });

      wordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const q = wordInput.value.trim().toLowerCase();
          if (WORD_TO_INDEX.has(q)) {
            syncAll(WORD_TO_INDEX.get(q), 'preset');
            if (suggest) suggest.hidden = true;
          } else if (suggest) {
            const first = suggest.querySelector('.t3-suggest-item strong');
            if (first && WORD_TO_INDEX.has(first.textContent)) {
              syncAll(WORD_TO_INDEX.get(first.textContent), 'preset');
              suggest.hidden = true;
            }
          }
        }
      });

      document.addEventListener('click', (e) => {
        if (suggest && !wordInput.contains(e.target) && !suggest.contains(e.target)) suggest.hidden = true;
      });
    }

    if (posInput) {
      posInput.addEventListener('input', () => {
        const raw = posInput.value.trim();
        if (!raw) return;
        const n = Number(raw);
        if (!Number.isInteger(n) || n < 0 || n > 2047) {
          if (msgEl) msgEl.textContent = (I18N && I18N.errIntRange) || 'Saisissez un nombre entier entre 0 et 2047.';
          return;
        }
        syncAll(n, 'pos');
      });
    }

    if (bitsInput) {
      bitsInput.addEventListener('input', () => {
        const raw = bitsInput.value.trim();
        if (!/^[01]{11}$/.test(raw)) {
          if (msgEl) msgEl.textContent = (I18N && I18N.errBits11) || 'Saisissez exactement 11 caractères composés uniquement de 0 et 1.';
          return;
        }
        syncAll(parseInt(raw, 2), 'bits');
      });
    }

    document.querySelectorAll('[data-bin-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.binPreset;
        if (val === '__random__') {
          syncAll(Math.floor(Math.random() * WORDS.length), 'preset');
        } else if (val === '__zero__') {
          syncAll(0, 'preset');
        } else if (WORD_TO_INDEX.has(val)) {
          syncAll(WORD_TO_INDEX.get(val), 'preset');
        }
      });
    });

    // URL param support (?word=... or ?index=...)
    const params = new URLSearchParams(window.location.search);
    const pw = (params.get('word') || '').trim().toLowerCase();
    const pi = params.get('index');
    if (WORD_TO_INDEX.has(pw)) currentIdx = WORD_TO_INDEX.get(pw);
    else if (pi !== null && /^\d+$/.test(pi) && parseInt(pi, 10) <= 2047) currentIdx = parseInt(pi, 10);

    syncAll(currentIdx, 'init');
  };

  /* ========================================================================
     3. PAGE VISUALIZER 24 MOTS (test-visualizer-v3.html)
     ======================================================================== */
  const initVisualizerPage = () => {
    // Exact verified 4-ring concentric geometry (1000×1000 orthographic coin viewBox)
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

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const elSvg = (tag, attrs = {}) => {
      const n = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
      return n;
    };

    // Public non-secret educational demo words (all verified valid BIP39 English words)
    const DEMO_12 = [
      'abandon', 'ability', 'able', 'about',
      'satoshi', 'vault', 'brass', 'shield',
      'gold', 'key', 'proof', 'trust'
    ];
    const DEMO_24 = [
      ...DEMO_12,
      'anchor', 'bridge', 'castle', 'crystal',
      'flame', 'hammer', 'legend', 'marble',
      'metal', 'orbit', 'steel', 'zoo'
    ];

    const layoutEl = document.getElementById('visLayout');
    const coinCard = document.getElementById('visCoinCard');
    const zoomWrap = document.getElementById('visZoomWrap');
    const faceLabel = document.getElementById('visFaceLabel');
    const statsLabel = document.getElementById('visStatsLabel');
    const inspWord = document.getElementById('visInspWord');
    const inspMeta = document.getElementById('visInspMeta');
    const inspStrip = document.getElementById('visInspStrip');
    const inspSum = document.getElementById('visInspSum');
    const gridRecto = document.getElementById('visGridRecto');
    const gridVerso = document.getElementById('visGridVerso');
    const statusBanner = document.getElementById('visStatusMsg');

    const overlays = [
      { el: document.getElementById('visOverlayRecto'), start: 1, end: 12, prefix: 'sr' },
      { el: document.getElementById('visOverlayVerso'), start: 13, end: 24, prefix: 'sv' },
      { el: document.getElementById('visDualRecto'), start: 1, end: 12, prefix: 'dr' },
      { el: document.getElementById('visDualVerso'), start: 13, end: 24, prefix: 'dv' },
    ];

    const slotValues = new Array(25).fill(''); // 1..24
    const slotInputs = new Array(25).fill(null);
    const slotBoxes = new Array(25).fill(null);
    let activeSlot = 1;
    let activeFace = 'recto';
    let isDualMode = false;
    let zoomLevel = 1;

    const getSlotIdx = (w) => {
      const val = (slotValues[w] || '').trim().toLowerCase();
      return WORD_TO_INDEX.has(val) ? WORD_TO_INDEX.get(val) : null;
    };

    const setFace = (face) => {
      activeFace = face;
      if (coinCard) coinCard.classList.toggle('is-verso', face === 'verso');
      document.querySelectorAll('[data-vis-face]').forEach((b) => {
        b.classList.toggle('is-active', !isDualMode && b.dataset.visFace === face);
      });
      if (faceLabel) {
        faceLabel.innerHTML = isDualMode
          ? ((I18N && I18N.dualViewHtml) || 'Vue : <strong>RECTO (1–12) + VERSO (13–24)</strong>')
          : face === 'recto'
            ? ((I18N && I18N.activeFaceRectoHtml) || 'Face active : <strong>RECTO · Mots 1 à 12</strong>')
            : ((I18N && I18N.activeFaceVersoHtml) || 'Face active : <strong>VERSO · Mots 13 à 24</strong>');
      }
    };

    const toggleBitOnSlot = (w, bitIdx) => {
      const current = getSlotIdx(w);
      const base = current === null ? 0 : current;
      const mask = 1 << (10 - bitIdx);
      const nextIdx = base ^ mask;
      const nextWord = WORDS[nextIdx];
      slotValues[w] = nextWord;
      if (slotInputs[w]) slotInputs[w].value = nextWord;
      selectSlot(w, false);
    };

    const initOverlay = ({ el, start, end, prefix }) => {
      if (!el) return;
      const defs = elSvg('defs');
      const grad = elSvg('radialGradient', { id: `visDimple_${prefix}`, cx: '38%', cy: '34%', r: '65%' });
      grad.appendChild(elSvg('stop', { offset: '0%', 'stop-color': '#181007' }));
      grad.appendChild(elSvg('stop', { offset: '42%', 'stop-color': '#3f2a10' }));
      grad.appendChild(elSvg('stop', { offset: '78%', 'stop-color': '#a8803c' }));
      grad.appendChild(elSvg('stop', { offset: '100%', 'stop-color': '#f3deb0' }));
      defs.appendChild(grad);
      el.appendChild(defs);

      const hitLayer = elSvg('g', { 'data-layer': 'hits' });
      const activeLayer = elSvg('g', { 'data-layer': 'active' });
      const marksLayer = elSvg('g', { 'data-layer': 'marks' });
      const cellHitLayer = elSvg('g', { 'data-layer': 'cellhits' });
      el.appendChild(hitLayer);
      el.appendChild(activeLayer);
      el.appendChild(marksLayer);
      el.appendChild(cellHitLayer);

      for (let w = start; w <= end; w++) {
        const spec = WORD_SPECS[w];
        const arc = elSvg('path', {
          d: describeArc(spec.r, spec.startDeg - 2, spec.endDeg + 2),
          class: 't3-arc-hit',
        });
        const t = elSvg('title');
        t.textContent = I18N && I18N.wordSvgTitle ? I18N.wordSvgTitle(w, spec.face, spec.ring) : `Mot #${w} (${spec.face === 'recto' ? 'Recto' : 'Verso'} · Anneau ${spec.ring})`;
        arc.appendChild(t);
        arc.addEventListener('click', () => selectSlot(w));
        hitLayer.appendChild(arc);

        spec.cells.forEach((cell) => {
          const hit = elSvg('circle', {
            cx: cell.x.toFixed(2),
            cy: cell.y.toFixed(2),
            r: '13.5',
            class: 't3-cell-hit',
          });
          const ct = elSvg('title');
          ct.textContent = I18N && I18N.cellSvgTitle ? I18N.cellSvgTitle(w, cell.bit + 1, WEIGHTS[cell.bit]) : `Mot #${w} · Bit ${cell.bit + 1} (poids ${WEIGHTS[cell.bit]}) — cliquer pour basculer`;
          hit.appendChild(ct);
          hit.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBitOnSlot(w, cell.bit);
          });
          cellHitLayer.appendChild(hit);
        });
      }
    };

    overlays.forEach(initOverlay);

    const renderOverlay = ({ el, start, end, prefix }) => {
      if (!el) return;
      const activeLayer = el.querySelector('[data-layer="active"]');
      const marksLayer = el.querySelector('[data-layer="marks"]');
      activeLayer.innerHTML = '';
      marksLayer.innerHTML = '';

      if (activeSlot >= start && activeSlot <= end) {
        const spec = WORD_SPECS[activeSlot];
        activeLayer.appendChild(
          elSvg('path', {
            d: describeArc(spec.r, spec.startDeg - 2.2, spec.endDeg + 2.2),
            class: 't3-arc-active',
          })
        );
      }

      for (let w = start; w <= end; w++) {
        const idx = getSlotIdx(w);
        const spec = WORD_SPECS[w];
        const isCurrent = w === activeSlot;

        if (idx === null) {
          if (isCurrent) {
            spec.cells.forEach((cell) => {
              marksLayer.appendChild(
                elSvg('circle', { cx: cell.x.toFixed(2), cy: cell.y.toFixed(2), r: '7.4', class: 't3-cell-zero' })
              );
            });
          }
          continue;
        }

        const bits = toBits(idx);
        spec.cells.forEach((cell, i) => {
          if (bits[i] === '1') {
            const g = elSvg('g', { style: 'pointer-events:none' });
            g.appendChild(
              elSvg('circle', {
                cx: cell.x.toFixed(2),
                cy: cell.y.toFixed(2),
                r: isCurrent ? '12.2' : '11.0',
                fill: isCurrent ? 'rgba(243, 222, 176, 0.36)' : 'rgba(201, 169, 110, 0.22)',
              })
            );
            g.appendChild(
              elSvg('circle', {
                cx: cell.x.toFixed(2),
                cy: cell.y.toFixed(2),
                r: '9.4',
                fill: `url(#visDimple_${prefix})`,
                stroke: isCurrent ? '#fff2d0' : '#d6b575',
                'stroke-width': isCurrent ? '1.8' : '1.2',
              })
            );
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
            marksLayer.appendChild(
              elSvg('circle', { cx: cell.x.toFixed(2), cy: cell.y.toFixed(2), r: '7.4', class: 't3-cell-zero' })
            );
          }
        });
      }
    };

    const renderInspector = () => {
      const spec = WORD_SPECS[activeSlot];
      const idx = getSlotIdx(activeSlot);
      const valid = idx !== null;
      const word = valid ? WORDS[idx] : '';
      const bits = valid ? toBits(idx) : '00000000000';

      if (inspWord) {
        inspWord.innerHTML = valid
          ? `<small>#${pad4(idx)}</small>${escapeHtml(word)}`
          : (I18N && I18N.emptySlotHtml ? I18N.emptySlotHtml(activeSlot) : `<small>Mot #${activeSlot}</small><span style="color:var(--steel)">Vide — saisissez un mot ou cliquez une case</span>`);
      }
      if (inspMeta) {
        inspMeta.textContent = I18N && I18N.slotMeta ? I18N.slotMeta(activeSlot, spec.face, spec.ring) : `Emplacement #${activeSlot} · ${spec.face === 'recto' ? 'Recto' : 'Verso'} · Anneau ${spec.ring}`;
      }
      if (inspStrip) {
        inspStrip.innerHTML = '';
        for (let i = 0; i < 11; i++) {
          const on = valid && bits[i] === '1';
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 't3-bit-cell' + (on ? ' is-on' : '');
          btn.setAttribute('aria-pressed', String(on));
          btn.setAttribute('aria-label', I18N && I18N.slotBitAria ? I18N.slotBitAria(activeSlot, i + 1, WEIGHTS[i]) : `Mot ${activeSlot}, bit ${i + 1} (poids ${WEIGHTS[i]})`);
          btn.innerHTML = `<span class="t3-bit-weight">${WEIGHTS[i]}</span><span class="t3-bit-square" aria-hidden="true"></span><span class="t3-bit-val">${valid ? bits[i] : '0'}</span>`;
          btn.addEventListener('click', () => toggleBitOnSlot(activeSlot, i));
          inspStrip.appendChild(btn);
        }
      }
      if (inspSum) {
        inspSum.textContent = valid ? `${formatSum(idx)} · ${(I18N && I18N.binaryPrefix) || 'binaire'} ${bits}` : ((I18N && I18N.clickCellHint) || 'Cliquez sur une case (1024 → 1) ou sur la pièce pour décoder en direct.');
      }
    };

    const updateSlotsUI = () => {
      let validCount = 0;
      let totalPunches = 0;
      for (let w = 1; w <= 24; w++) {
        const raw = (slotValues[w] || '').trim().toLowerCase();
        const box = slotBoxes[w];
        if (!box) continue;
        const isValid = WORD_TO_INDEX.has(raw);
        const isInvalid = raw.length > 0 && !isValid;
        box.classList.toggle('is-active', w === activeSlot);
        box.classList.toggle('is-valid', isValid);
        box.classList.toggle('is-invalid', isInvalid);
        const st = box.querySelector('.t3-slot-status');
        if (st) st.textContent = isValid ? '✓' : isInvalid ? '!' : '';
        if (isValid) {
          validCount++;
          const bits = toBits(WORD_TO_INDEX.get(raw));
          for (let i = 0; i < 11; i++) if (bits[i] === '1') totalPunches++;
        }
      }
      if (statsLabel) {
        statsLabel.innerHTML = I18N && I18N.statsHtml ? I18N.statsHtml(validCount, totalPunches) : `<strong>${validCount} / 24</strong> mots valides · <strong>${totalPunches}</strong> poinçons`;
      }
    };

    const renderAll = () => {
      overlays.forEach(renderOverlay);
      renderInspector();
      updateSlotsUI();
    };

    const selectSlot = (w, autoFlip = true) => {
      activeSlot = Math.max(1, Math.min(24, w));
      if (autoFlip && !isDualMode) {
        const target = activeSlot <= 12 ? 'recto' : 'verso';
        if (target !== activeFace) setFace(target);
      }
      renderAll();
    };

    // Build 24 slot inputs (1-12 Recto, 13-24 Verso)
    const buildSlots = (container, start, end) => {
      if (!container) return;
      container.innerHTML = '';
      for (let w = start; w <= end; w++) {
        const box = document.createElement('div');
        box.className = 't3-slot';
        box.innerHTML = `
          <span class="t3-slot-num">${String(w).padStart(2, '0')}</span>
          <input type="text" class="t3-slot-input" name="word${w}" placeholder="${I18N && I18N.wordPlaceholder ? I18N.wordPlaceholder(w) : 'Mot ' + w}" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="${I18N && I18N.wordInputAria ? I18N.wordInputAria(w) : 'Mot BIP39 numéro ' + w}">
          <span class="t3-slot-status" aria-hidden="true"></span>
          <div class="t3-suggest" hidden></div>
        `;
        const inp = box.querySelector('input');
        const sug = box.querySelector('.t3-suggest');

        slotBoxes[w] = box;
        slotInputs[w] = inp;

        box.addEventListener('mouseenter', () => {
          if (activeSlot !== w) {
            activeSlot = w;
            overlays.forEach(renderOverlay);
            renderInspector();
            updateSlotsUI();
          }
        });

        inp.addEventListener('focus', () => selectSlot(w, true));

        inp.addEventListener('input', () => {
          slotValues[w] = inp.value.trim().toLowerCase();
          selectSlot(w, true);
          const matches = findSuggestions(slotValues[w], 6);
          if (!matches.length || WORD_TO_INDEX.has(slotValues[w])) {
            sug.hidden = true;
            return;
          }
          sug.innerHTML = '';
          matches.forEach(([idx, word]) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 't3-suggest-item';
            btn.innerHTML = `<strong>${word}</strong><span>#${pad4(idx)}</span>`;
            btn.addEventListener('mousedown', (e) => {
              e.preventDefault();
              slotValues[w] = word;
              inp.value = word;
              sug.hidden = true;
              selectSlot(w, true);
            });
            sug.appendChild(btn);
          });
          sug.hidden = false;
        });

        inp.addEventListener('blur', () => {
          setTimeout(() => { sug.hidden = true; }, 120);
        });

        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            const first = sug.querySelector('.t3-suggest-item strong');
            if (!WORD_TO_INDEX.has(slotValues[w]) && first) {
              slotValues[w] = first.textContent;
              inp.value = first.textContent;
            }
            sug.hidden = true;
            if (w < 24 && slotInputs[w + 1]) slotInputs[w + 1].focus();
            renderAll();
          }
        });

        container.appendChild(box);
      }
    };

    buildSlots(gridRecto, 1, 12);
    buildSlots(gridVerso, 13, 24);

    const loadWordArray = (arr, label) => {
      for (let w = 1; w <= 24; w++) {
        const val = arr[w - 1] || '';
        slotValues[w] = val;
        if (slotInputs[w]) slotInputs[w].value = val;
      }
      selectSlot(1, true);
      if (statusBanner) statusBanner.textContent = label;
    };

    document.getElementById('visDemo12')?.addEventListener('click', () => {
      loadWordArray(DEMO_12, (I18N && I18N.demo12) || 'Exemple pédagogique 12 mots chargé (Recto uniquement — mots publics de démonstration).');
    });

    document.getElementById('visDemo24')?.addEventListener('click', () => {
      loadWordArray(DEMO_24, (I18N && I18N.demo24) || 'Exemple pédagogique 24 mots chargé (Recto 1–12 + Verso 13–24 — mots publics de démonstration).');
    });

    document.getElementById('visClearAll')?.addEventListener('click', () => {
      loadWordArray([], (I18N && I18N.plateReset) || 'Plaque réinitialisée.');
    });

    // Face & dual view controls
    document.querySelectorAll('[data-vis-face]').forEach((btn) => {
      btn.addEventListener('click', () => {
        isDualMode = false;
        if (layoutEl) layoutEl.classList.remove('is-dual');
        document.getElementById('visDualBtn')?.classList.remove('is-active');
        const target = btn.dataset.visFace;
        if (target === 'recto' && activeSlot > 12) activeSlot -= 12;
        if (target === 'verso' && activeSlot <= 12) activeSlot += 12;
        setFace(target);
        renderAll();
      });
    });

    document.getElementById('visDualBtn')?.addEventListener('click', (e) => {
      isDualMode = !isDualMode;
      if (layoutEl) layoutEl.classList.toggle('is-dual', isDualMode);
      e.currentTarget.classList.toggle('is-active', isDualMode);
      setFace(activeFace);
      renderAll();
    });

    // Zoom controls
    const setZoom = (z) => {
      zoomLevel = Math.max(1, Math.min(1.6, z));
      if (zoomWrap) zoomWrap.style.transform = zoomLevel === 1 ? '' : `scale(${zoomLevel.toFixed(2)})`;
      document.querySelectorAll('[data-vis-zoom]').forEach((b) => {
        b.classList.toggle('is-active', parseFloat(b.dataset.visZoom) === zoomLevel);
      });
    };
    document.querySelectorAll('[data-vis-zoom]').forEach((b) => {
      b.addEventListener('click', () => setZoom(parseFloat(b.dataset.visZoom)));
    });

    // URL query params (?w1=satoshi etc.) or default empty with slot 1 selected
    const params = new URLSearchParams(window.location.search);
    let loadedFromUrl = false;
    for (let w = 1; w <= 24; w++) {
      const pw = (params.get(`w${w}`) || (w === 1 ? params.get('word') : '') || '').trim().toLowerCase();
      if (WORD_TO_INDEX.has(pw)) {
        slotValues[w] = pw;
        if (slotInputs[w]) slotInputs[w].value = pw;
        loadedFromUrl = true;
      }
    }
    if (!loadedFromUrl) {
      // Preload slot 1 with "satoshi" so the coin immediately shows a real punch pattern on arrival
      slotValues[1] = 'satoshi';
      if (slotInputs[1]) slotInputs[1].value = 'satoshi';
    }
    setFace('recto');
    renderAll();
  };

  const pageType = document.body.dataset.toolPage;
  if (pageType === 'bip39') initBip39Page();
  else if (pageType === 'binary') initBinaryPage();
  else if (pageType === 'visualizer') initVisualizerPage();
})();
