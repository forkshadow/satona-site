/* ==========================================================================
   SATONA GENESIS EDITION — FAQ & Security Interactive Utilities (faq-v3.js)
   - Accent-insensitive instant French FAQ search
   - Category filter pills + live result count + empty state
   - Accessible aria-expanded accordions + Expand/Collapse all + hash deep-link
   - Local-only "Checklist avant gravure" on test-security-v3.html
   ========================================================================== */
(function () {
  'use strict';
  const I18N = (window.SATONA_I18N && window.SATONA_I18N.faq) || null;

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* ---------- 1. FAQ Interactive Controller ---------- */
  const faqRoot = document.querySelector('[data-faq-root]');
  if (faqRoot) {
    const searchInput = document.getElementById('faqSearch');
    const clearBtn = document.getElementById('faqSearchClear');
    const filterBtns = Array.from(document.querySelectorAll('[data-faq-filter]'));
    const toggleAllBtn = document.getElementById('faqToggleAll');
    const countEl = document.getElementById('faqCount');
    const emptyEl = document.getElementById('faqEmpty');
    const resetEmptyBtn = document.getElementById('faqResetEmpty');
    const groups = Array.from(faqRoot.querySelectorAll('[data-faq-group]'));
    const items = Array.from(faqRoot.querySelectorAll('[data-faq-item]'));

    let activeCategory = 'all';

    // Pre-compute normalized search text for instant filtering
    const index = items.map((item) => {
      const btn = item.querySelector('.p3-faq-trigger');
      const panel = item.querySelector('.p3-faq-panel');
      return {
        item,
        btn,
        panel,
        cat: item.getAttribute('data-faq-cat') || '',
        text: normalizeText((btn ? btn.textContent : '') + ' ' + (panel ? panel.textContent : ''))
      };
    });

    function setItemOpen(entry, open) {
      entry.item.classList.toggle('is-open', open);
      if (entry.btn) entry.btn.setAttribute('aria-expanded', String(open));
      if (entry.panel) entry.panel.hidden = !open;
    }

    function updateToggleAllLabel() {
      if (!toggleAllBtn) return;
      const visible = index.filter((e) => !e.item.hidden);
      const allOpen = visible.length > 0 && visible.every((e) => e.item.classList.contains('is-open'));
      toggleAllBtn.textContent = allOpen ? ((I18N && I18N.collapseAll) || 'Tout replier') : ((I18N && I18N.expandAll) || 'Tout déplier');
      toggleAllBtn.setAttribute('aria-pressed', String(allOpen));
    }

    function applyFilters() {
      const rawQuery = searchInput ? searchInput.value.trim() : '';
      const q = normalizeText(rawQuery);
      const terms = q ? q.split(' ') : [];

      if (clearBtn) clearBtn.hidden = rawQuery.length === 0;

      let visibleCount = 0;
      index.forEach((entry) => {
        const catMatch = activeCategory === 'all' || entry.cat === activeCategory;
        const textMatch = terms.length === 0 || terms.every((t) => entry.text.includes(t));
        const show = catMatch && textMatch;
        entry.item.hidden = !show;
        if (show) {
          visibleCount++;
          if (terms.length > 0) setItemOpen(entry, true);
        }
      });

      groups.forEach((group) => {
        const hasVisible = Array.from(group.querySelectorAll('[data-faq-item]')).some((el) => !el.hidden);
        group.hidden = !hasVisible;
      });

      if (emptyEl) emptyEl.hidden = visibleCount > 0;

      if (countEl) {
        if (rawQuery) {
          countEl.textContent =
            visibleCount === 0
              ? (I18N && I18N.noResults ? I18N.noResults(rawQuery) : 'Aucun résultat pour « ' + rawQuery + ' »')
              : (I18N && I18N.resultsFor ? I18N.resultsFor(visibleCount, rawQuery) : visibleCount + (visibleCount > 1 ? ' résultats' : ' résultat') + ' pour « ' + rawQuery + ' »');
        } else {
          countEl.textContent = I18N && I18N.questionsShown ? I18N.questionsShown(visibleCount) : (visibleCount + (visibleCount > 1 ? ' questions affichées' : ' question affichée'));
        }
      }

      updateToggleAllLabel();
    }

    // Accordion clicks
    index.forEach((entry) => {
      if (!entry.btn) return;
      entry.btn.addEventListener('click', () => {
        const isOpen = entry.item.classList.contains('is-open');
        setItemOpen(entry, !isOpen);
        updateToggleAllLabel();
      });
    });

    // Search input
    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        applyFilters();
        searchInput.focus();
      });
    }

    // Category pills
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-faq-filter') || 'all';
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        applyFilters();
      });
    });

    // Toggle all
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        const visible = index.filter((e) => !e.item.hidden);
        const shouldOpen = !visible.every((e) => e.item.classList.contains('is-open'));
        visible.forEach((e) => setItemOpen(e, shouldOpen));
        updateToggleAllLabel();
      });
    }

    // Reset from empty state
    if (resetEmptyBtn) {
      resetEmptyBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        activeCategory = 'all';
        filterBtns.forEach((b) => {
          const isAll = b.getAttribute('data-faq-filter') === 'all';
          b.classList.toggle('is-active', isAll);
          b.setAttribute('aria-pressed', String(isAll));
        });
        applyFilters();
      });
    }

    // Deep-link hash support (#q-...)
    function openFromHash() {
      const hash = window.location.hash ? window.location.hash.slice(1) : '';
      if (!hash) return;
      const target = document.getElementById(hash);
      if (!target) return;
      const entry = index.find((e) => e.item === target);
      if (!entry) return;
      if (entry.item.hidden) {
        if (searchInput) searchInput.value = '';
        activeCategory = 'all';
        filterBtns.forEach((b) => {
          const isAll = b.getAttribute('data-faq-filter') === 'all';
          b.classList.toggle('is-active', isAll);
          b.setAttribute('aria-pressed', String(isAll));
        });
        applyFilters();
      }
      setItemOpen(entry, true);
      updateToggleAllLabel();
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    applyFilters();
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  }

  /* ---------- 2. Security Local-Only Checklist ---------- */
  const checklistRoot = document.querySelector('[data-sec-checklist]');
  if (checklistRoot) {
    const checkboxes = Array.from(checklistRoot.querySelectorAll('input[type="checkbox"]'));
    const statusEl = checklistRoot.querySelector('[data-sec-status]');
    const fillEl = checklistRoot.querySelector('[data-sec-progress]');
    const resetBtn = checklistRoot.querySelector('[data-sec-reset]');

    function updateChecklist() {
      const total = checkboxes.length;
      let done = 0;
      checkboxes.forEach((cb) => {
        const label = cb.closest('.p3-check-item');
        if (cb.checked) done++;
        if (label) label.classList.toggle('is-checked', cb.checked);
      });
      const pct = total ? Math.round((done / total) * 100) : 0;
      if (fillEl) fillEl.style.width = pct + '%';
      if (statusEl) {
        statusEl.textContent =
          done === total
            ? (I18N && I18N.secReady ? I18N.secReady(done, total) : 'Prêt pour la gravure hors ligne (' + done + '/' + total + ')')
            : (I18N && I18N.secChecked ? I18N.secChecked(done, total) : done + ' / ' + total + ' vérifications cochées');
      }
    }

    checkboxes.forEach((cb) => cb.addEventListener('change', updateChecklist));

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        checkboxes.forEach((cb) => {
          cb.checked = false;
        });
        updateChecklist();
      });
    }

    updateChecklist();
  }
})();
