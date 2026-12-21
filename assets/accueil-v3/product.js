/* ==========================================================================
   SATONA GENESIS EDITION — Product v3 Interactions
   Gallery switcher, France/Europe Stripe checkout selector, Sticky mobile bar
   ========================================================================== */
(function () {
  'use strict';
  const I18N = (window.SATONA_I18N && window.SATONA_I18N.product) || null;

  /* ---------- 1. Studio Gallery ---------- */
  const stageImg = document.getElementById('prodStageImg');
  const stageCaption = document.getElementById('prodStageCaption');
  const thumbs = Array.from(document.querySelectorAll('[data-prod-thumb]'));
  const prevBtn = document.querySelector('[data-prod-prev]');
  const nextBtn = document.querySelector('[data-prod-next]');

  if (stageImg && thumbs.length) {
    let activeIdx = 0;

    function selectSlide(idx) {
      activeIdx = (idx + thumbs.length) % thumbs.length;
      const btn = thumbs[activeIdx];
      const src = btn.getAttribute('data-src');
      const alt = btn.getAttribute('data-alt') || '';
      const caption = btn.getAttribute('data-caption') || alt;

      thumbs.forEach((t, i) => {
        const isCurrent = i === activeIdx;
        t.classList.toggle('is-active', isCurrent);
        t.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      if (stageImg.getAttribute('src') !== src) {
        stageImg.classList.add('is-fading');
        window.setTimeout(() => {
          stageImg.src = src;
          stageImg.alt = alt;
          stageImg.classList.remove('is-fading');
        }, 120);
      }
      if (stageCaption) stageCaption.textContent = caption;
    }

    thumbs.forEach((btn, i) => {
      btn.addEventListener('click', () => selectSlide(i));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => selectSlide(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => selectSlide(activeIdx + 1));

    document.addEventListener('keydown', (e) => {
      const modal = document.getElementById('v3VideoModal');
      if (modal && !modal.hidden) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowLeft') selectSlide(activeIdx - 1);
      if (e.key === 'ArrowRight') selectSlide(activeIdx + 1);
    });
  }

  /* ---------- 2. Shipping Zone Selector (Verified Stripe Links) ---------- */
  const ZONES = (I18N && I18N.zones) || {
    france: {
      href: 'https://buy.stripe.com/5kQaEX87h0m063F4dL0oM01',
      cta: 'Commander en France · 49,90 €',
      stickyPrice: '49,90 €',
      stickyZone: 'France · Livraison offerte'
    },
    europe: {
      href: 'https://buy.stripe.com/fZuaEX5Z9b0EbnZaC90oM02',
      cta: 'Commander en Europe · 62,80 €',
      stickyPrice: '62,80 €',
      stickyZone: 'Europe · Livraison 12,90 € incluse'
    }
  };

  const zoneBtns = Array.from(document.querySelectorAll('[data-prod-zone]'));
  const buyCta = document.getElementById('prodBuyCta');
  const buyCtaLabel = document.getElementById('prodBuyCtaLabel');
  const stickyCta = document.getElementById('prodStickyCta');
  const stickyPrice = document.getElementById('prodStickyPrice');
  const stickyZone = document.getElementById('prodStickyZone');

  function setZone(key) {
    const cfg = ZONES[key] || ZONES.france;
    zoneBtns.forEach((b) => {
      const active = b.getAttribute('data-prod-zone') === key;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (buyCta) buyCta.href = cfg.href;
    if (buyCtaLabel) buyCtaLabel.textContent = cfg.cta;
    if (stickyCta) stickyCta.href = cfg.href;
    if (stickyPrice) stickyPrice.textContent = cfg.stickyPrice;
    if (stickyZone) stickyZone.textContent = cfg.stickyZone;
  }

  zoneBtns.forEach((b) => {
    b.addEventListener('click', () => setZone(b.getAttribute('data-prod-zone')));
  });

  /* ---------- 3. Sticky Mobile Buy Bar ---------- */
  const stickyBar = document.getElementById('prodStickyBar');
  if (stickyBar && buyCta) {
    function syncStickyBar() {
      const rect = buyCta.getBoundingClientRect();
      const passed = window.scrollY > 260 && rect.bottom < 0;
      stickyBar.classList.toggle('is-visible', passed);
      stickyBar.setAttribute('aria-hidden', passed ? 'false' : 'true');
    }
    window.addEventListener('scroll', syncStickyBar, { passive: true });
    window.addEventListener('resize', syncStickyBar, { passive: true });
    syncStickyBar();
  }
})();
