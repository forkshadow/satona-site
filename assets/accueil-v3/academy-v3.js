/* ==========================================================================
   SATONA ACADEMY v3 — Progression, XP, Search, Quizzes, Glossary & Simulator
   100 % local (localStorage: satona_academy_v3_progress) · Zero network calls
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'satona_academy_v3_progress';
  var TOTAL_LESSONS = 45;
  var MAX_XP = 3300; // 45 * 50 XP + 7 * 150 XP

  var RANKS = [
    { id: 'p0', name: 'Novice', code: 'N0', minExams: 0 },
    { id: 'p1', name: 'Initié', code: 'N1', minExams: 1 },
    { id: 'p2', name: 'Autonome', code: 'N2', minExams: 2 },
    { id: 'p3', name: 'Gardien', code: 'N3', minExams: 3 },
    { id: 'p4', name: 'Inaltérable', code: 'N4', minExams: 4 },
    { id: 'p5', name: 'Souverain', code: 'N5', minExams: 5 },
    { id: 'p6', name: 'Trader averti', code: 'N6', minExams: 6 }
  ];

  var PALIER_COUNTS = { p0: 5, p1: 6, p2: 6, p3: 8, p4: 6, p5: 6, p6: 8 };

  var GLOSSARY = {
    inflation: {
      title: 'Inflation',
      def: 'Hausse générale des prix dans le temps. Concrètement, 100 € achètent moins de biens aujourd’hui qu’il y a dix ans.'
    },
    blockchain: {
      title: 'Blockchain',
      def: 'Grand registre numérique partagé et vérifié par des milliers d’ordinateurs dans le monde. Une fois écrite, une ligne ne peut plus être effacée.'
    },
    bitcoin: {
      title: 'Bitcoin (BTC)',
      def: 'La première cryptomonnaie (2009), plafonnée à 21 millions d’unités. Elle permet d’envoyer et de conserver de la valeur sans banque.'
    },
    satoshi: {
      title: 'Satoshi (sat)',
      def: 'La plus petite fraction d’un bitcoin : 1 BTC = 100 000 000 satoshis. On peut donc acheter pour 10 € ou 20 € de bitcoin, pas besoin d’acheter 1 BTC entier.'
    },
    ethereum: {
      title: 'Ethereum (ETH)',
      def: 'Une blockchain programmable qui permet de créer des applications financières et des contrats automatiques (smart contracts).'
    },
    stablecoin: {
      title: 'Stablecoin',
      def: 'Cryptomonnaie conçue pour rester indexée sur une monnaie classique (comme l’euro ou le dollar, ex. EURC ou USDC) afin d’éviter les variations de prix.'
    },
    volatilite: {
      title: 'Volatilité',
      def: 'Amplitude des variations d’un prix à la hausse comme à la baisse. Un actif volatil peut gagner 10 % en une semaine… ou en perdre autant.'
    },
    liquidite: {
      title: 'Liquidité',
      def: 'Facilité avec laquelle on peut acheter ou vendre un actif rapidement sans faire bouger brutalement son prix.'
    },
    dca: {
      title: 'DCA (achat programmé)',
      def: 'Dollar-Cost Averaging : acheter un petit montant fixe à intervalle régulier (ex. 25 € par mois) pour lisser son prix moyen sans essayer de deviner le marché.'
    },
    spread: {
      title: 'Spread (écart de prix)',
      def: 'Différence entre le prix auquel une plateforme vous vend un actif et son vrai prix de marché. C’est souvent là que se cachent les frais des applis dites « gratuites ».'
    },
    wallet: {
      title: 'Wallet (portefeuille)',
      def: 'Application ou petit appareil qui garde vos clés privées et vous permet de signer vos transactions. Les bitcoins restent toujours sur la blockchain.'
    },
    seed: {
      title: 'Seed phrase (phrase de récupération)',
      def: 'Suite de 12 ou 24 mots (standard BIP39) qui permet de restaurer l’accès à votre wallet si votre téléphone ou appareil est perdu ou cassé.'
    },
    mica: {
      title: 'PSAN / MiCA',
      def: 'Cadre réglementaire français (PSAN) et européen (MiCA) qui encadre les plateformes crypto autorisées à opérer légalement en Europe.'
    },
    frais: {
      title: 'Frais de réseau',
      def: 'Petite commission versée aux participants qui sécurisent la blockchain pour valider et inscrire votre transaction dans un bloc.'
    }
  };

  function defaultState() {
    return {
      lessons: {},
      quizzes: {},
      exams: {},
      lastUrl: ''
    };
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      return {
        lessons: parsed && typeof parsed.lessons === 'object' ? parsed.lessons : {},
        quizzes: parsed && typeof parsed.quizzes === 'object' ? parsed.quizzes : {},
        exams: parsed && typeof parsed.exams === 'object' ? parsed.exams : {},
        lastUrl: parsed && typeof parsed.lastUrl === 'string' ? parsed.lastUrl : ''
      };
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .trim();
  }

  function computeStats(state) {
    var doneLessons = Object.keys(state.lessons).filter(function (k) { return !!state.lessons[k]; });
    var passedExams = Object.keys(state.exams).filter(function (k) { return state.exams[k] && state.exams[k].passed; });
    var xp = doneLessons.length * 50 + passedExams.length * 150;
    var rankIndex = Math.min(RANKS.length - 1, passedExams.length);
    var perPalier = {};
    Object.keys(PALIER_COUNTS).forEach(function (pid) {
      var prefix = pid.replace('p', '') + '.';
      var count = doneLessons.filter(function (id) { return id.indexOf(prefix) === 0; }).length;
      perPalier[pid] = {
        done: count,
        total: PALIER_COUNTS[pid],
        pct: Math.round((count / PALIER_COUNTS[pid]) * 100)
      };
    });
    return {
      doneCount: doneLessons.length,
      examCount: passedExams.length,
      xp: xp,
      pct: Math.min(100, Math.round((xp / MAX_XP) * 100)),
      rankIndex: rankIndex,
      rank: RANKS[rankIndex],
      perPalier: perPalier
    };
  }

  /* ---------- HUB INITIALIZATION ---------- */
  function initHub() {
    var dash = document.querySelector('[data-ac-dashboard]');
    if (!dash) return;

    function renderDashboard() {
      var state = loadState();
      var stats = computeStats(state);

      var crest = dash.querySelector('[data-ac-rank-crest]');
      var rName = dash.querySelector('[data-ac-rank-name]');
      var xpEl = dash.querySelector('[data-ac-xp]');
      var lesEl = dash.querySelector('[data-ac-lessons-done]');
      var exEl = dash.querySelector('[data-ac-exams-done]');
      var fillEl = dash.querySelector('[data-ac-xp-fill]');

      if (crest) crest.textContent = stats.rank.code;
      if (rName) rName.textContent = stats.rank.name;
      if (xpEl) xpEl.textContent = stats.xp + ' XP';
      if (lesEl) lesEl.textContent = stats.doneCount + ' / ' + TOTAL_LESSONS;
      if (exEl) exEl.textContent = stats.examCount + ' / 7';
      if (fillEl) fillEl.style.width = stats.pct + '%';

      dash.querySelectorAll('[data-ac-rank-chip]').forEach(function (chip, idx) {
        chip.classList.toggle('is-unlocked', idx <= stats.rankIndex);
        chip.classList.toggle('is-current', idx === stats.rankIndex);
      });

      // Resume button
      var resumeBtn = document.querySelector('[data-ac-resume]');
      if (resumeBtn) {
        if (stats.doneCount > 0 || state.lastUrl) {
          resumeBtn.style.display = 'inline-flex';
          resumeBtn.setAttribute('href', state.lastUrl || 'test-academy-palier-0-v3.html');
        } else {
          resumeBtn.style.display = 'none';
        }
      }

      // Per-palier progress bars
      document.querySelectorAll('[data-palier-card]').forEach(function (card) {
        var pid = card.getAttribute('data-palier-card');
        var info = stats.perPalier[pid];
        if (!info) return;
        var txt = card.querySelector('[data-palier-prog-text]');
        var bar = card.querySelector('[data-palier-prog-fill]');
        var cta = card.querySelector('[data-palier-cta]');
        if (txt) txt.textContent = info.done + ' / ' + info.total + ' leçons';
        if (bar) bar.style.width = info.pct + '%';
        if (cta && pid === 'p0' && info.done > 0) {
          cta.textContent = info.done >= info.total ? 'Revoir le Palier 0' : 'Continuer le Palier 0 (' + info.done + '/5)';
        }
      });
    }

    renderDashboard();

    // Reset button (2-click inline confirmation)
    var resetBtn = dash.querySelector('[data-ac-reset]');
    if (resetBtn) {
      var confirmTimer = null;
      resetBtn.addEventListener('click', function () {
        if (!resetBtn.classList.contains('is-confirm')) {
          resetBtn.classList.add('is-confirm');
          resetBtn.textContent = 'Confirmer la réinitialisation ?';
          confirmTimer = window.setTimeout(function () {
            resetBtn.classList.remove('is-confirm');
            resetBtn.textContent = 'Réinitialiser';
          }, 4000);
          return;
        }
        if (confirmTimer) window.clearTimeout(confirmTimer);
        saveState(defaultState());
        resetBtn.classList.remove('is-confirm');
        resetBtn.textContent = 'Réinitialiser';
        renderDashboard();
      });
    }

    // Search & Level Filters across all 45 lessons
    var searchInput = document.querySelector('[data-ac-search]');
    var clearBtn = document.querySelector('[data-ac-search-clear]');
    var resultsBox = document.querySelector('[data-ac-search-results]');
    var resultsCount = document.querySelector('[data-ac-search-count]');
    var resultsList = document.querySelector('[data-ac-search-list]');
    var filterPills = Array.prototype.slice.call(document.querySelectorAll('[data-ac-level]'));
    var palierCards = Array.prototype.slice.call(document.querySelectorAll('[data-palier-card]'));

    // Build flat lesson index from DOM
    var lessonIndex = [];
    palierCards.forEach(function (card) {
      var pid = card.getAttribute('data-palier-card');
      var level = card.getAttribute('data-level');
      var palierName = card.getAttribute('data-palier-name') || pid;
      var href = card.getAttribute('data-palier-href') || '';
      card.querySelectorAll('[data-lesson-item]').forEach(function (li) {
        lessonIndex.push({
          pid: pid,
          level: level,
          palierName: palierName,
          href: href,
          num: li.getAttribute('data-lnum') || '',
          title: li.getAttribute('data-ltitle') || '',
          focus: li.getAttribute('data-lfocus') || '',
          dur: li.getAttribute('data-ldur') || '',
          haystack: normalizeText((li.getAttribute('data-lnum') || '') + ' ' + (li.getAttribute('data-ltitle') || '') + ' ' + (li.getAttribute('data-lfocus') || '') + ' ' + palierName)
        });
      });
    });

    var activeLevel = 'all';

    function applyFilter() {
      var q = normalizeText(searchInput ? searchInput.value : '');
      if (clearBtn) clearBtn.classList.toggle('is-visible', q.length > 0);

      // Filter palier cards by level & query
      palierCards.forEach(function (card) {
        var lvl = card.getAttribute('data-level');
        var pid = card.getAttribute('data-palier-card');
        var levelMatch = activeLevel === 'all' || lvl === activeLevel;
        var queryMatch = true;
        if (q) {
          queryMatch = lessonIndex.some(function (item) {
            return item.pid === pid && item.haystack.indexOf(q) !== -1;
          });
        }
        card.classList.toggle('is-hidden', !(levelMatch && queryMatch));
      });

      // Render direct lesson matches when searching
      if (resultsBox && resultsList && resultsCount) {
        if (!q) {
          resultsBox.classList.remove('is-visible');
          resultsList.innerHTML = '';
        } else {
          var matches = lessonIndex.filter(function (item) {
            var levelMatch = activeLevel === 'all' || item.level === activeLevel;
            return levelMatch && item.haystack.indexOf(q) !== -1;
          });
          resultsBox.classList.add('is-visible');
          resultsCount.textContent = matches.length + (matches.length > 1 ? ' leçons trouvées' : ' leçon trouvée');
          if (!matches.length) {
            resultsList.innerHTML = '<p style="margin:0;color:var(--steel);font-size:0.88rem;">Aucune leçon ne correspond à « ' + (searchInput.value || '') + ' ». Essayez « bitcoin », « wallet », « seed » ou « trading ».</p>';
          } else {
            resultsList.innerHTML = matches.map(function (m) {
              var tag = m.href ? '<a class="ac-search-item" href="' + m.href + '#lecon-' + m.num.replace('.', '-') + '">' : '<div class="ac-search-item">';
              var closeTag = m.href ? '</a>' : '</div>';
              var badge = m.href ? 'Disponible · ' + m.dur : 'Bientôt · ' + m.dur;
              return tag +
                '<div class="ac-search-item-top"><span>' + m.palierName + ' · ' + m.num + '</span><span>' + badge + '</span></div>' +
                '<h3>' + m.title + '</h3>' +
                '<p>' + m.focus + '</p>' +
                closeTag;
            }).join('');
          }
        }
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyFilter);
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        applyFilter();
        searchInput.focus();
      });
    }
    filterPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        activeLevel = pill.getAttribute('data-ac-level') || 'all';
        filterPills.forEach(function (p) { p.classList.toggle('is-active', p === pill); });
        applyFilter();
      });
    });
  }

  /* ---------- PALIER COURSE PAGE INITIALIZATION ---------- */
  function initCoursePage() {
    var courseRoot = document.querySelector('[data-ac-course]');
    if (!courseRoot) return;

    var palierId = courseRoot.getAttribute('data-ac-course');
    var state = loadState();
    state.lastUrl = window.location.pathname.split('/').pop() || 'test-academy-palier-0-v3.html';
    saveState(state);

    // Sticky scroll reading progress
    var railFill = document.querySelector('[data-ac-read-fill]');
    function updateScrollRail() {
      if (!railFill) return;
      var doc = document.documentElement;
      var max = Math.max(1, doc.scrollHeight - window.innerHeight);
      var pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      railFill.style.width = pct + '%';
    }
    window.addEventListener('scroll', updateScrollRail, { passive: true });
    updateScrollRail();

    // Update UI from localStorage
    function syncCourseUI() {
      var st = loadState();
      var stats = computeStats(st);
      var pInfo = stats.perPalier[palierId] || { done: 0, total: 5, pct: 0 };

      var metaEl = document.querySelector('[data-ac-palier-meta]');
      if (metaEl) {
        metaEl.textContent = pInfo.done + ' / ' + pInfo.total + ' leçons · ' + stats.xp + ' XP';
      }

      document.querySelectorAll('[data-lesson-id]').forEach(function (sec) {
        var lid = sec.getAttribute('data-lesson-id');
        var isDone = !!st.lessons[lid];
        sec.classList.toggle('is-completed', isDone);
        var btn = sec.querySelector('[data-complete-lesson]');
        if (btn) {
          btn.classList.toggle('is-done', isDone);
          btn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
          btn.textContent = isDone ? '✓ Leçon terminée (+50 XP)' : 'Marquer la leçon comme terminée (+50 XP)';
        }
        var pill = document.querySelector('[data-step-pill="' + lid + '"]');
        if (pill) pill.classList.toggle('is-done', isDone);
      });
    }

    // Complete lesson buttons
    document.querySelectorAll('[data-complete-lesson]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lid = btn.getAttribute('data-complete-lesson');
        var st = loadState();
        st.lessons[lid] = !st.lessons[lid];
        saveState(st);
        syncCourseUI();
      });
    });

    // Lesson Mini-Quizzes (3 questions each, immediate feedback)
    document.querySelectorAll('[data-ac-quiz]').forEach(function (quiz) {
      var quizId = quiz.getAttribute('data-ac-quiz');
      var scoreEl = quiz.querySelector('[data-quiz-score]');
      var qCards = Array.prototype.slice.call(quiz.querySelectorAll('[data-q-card]'));

      function updateQuizScore() {
        var answered = 0;
        var correct = 0;
        qCards.forEach(function (card) {
          if (card.getAttribute('data-answered') === '1') {
            answered++;
            if (card.getAttribute('data-correct-hit') === '1') correct++;
          }
        });
        if (scoreEl) {
          scoreEl.textContent = 'Score : ' + correct + ' / ' + qCards.length;
        }
        if (answered === qCards.length) {
          var st = loadState();
          st.quizzes[quizId] = { score: correct, total: qCards.length };
          saveState(st);
        }
      }

      qCards.forEach(function (card) {
        var opts = Array.prototype.slice.call(card.querySelectorAll('[data-q-opt]'));
        var fb = card.querySelector('[data-q-feedback]');
        var okText = card.getAttribute('data-exp-ok') || 'Bonne réponse !';
        var errText = card.getAttribute('data-exp-err') || 'Pas tout à fait.';

        opts.forEach(function (opt) {
          opt.addEventListener('click', function () {
            if (card.getAttribute('data-answered') === '1') return;
            var isRight = opt.getAttribute('data-correct') === 'true';
            card.setAttribute('data-answered', '1');
            card.setAttribute('data-correct-hit', isRight ? '1' : '0');

            opts.forEach(function (o) {
              o.disabled = true;
              if (o.getAttribute('data-correct') === 'true') {
                o.classList.add('is-correct');
              }
            });
            if (!isRight) opt.classList.add('is-wrong');

            if (fb) {
              fb.classList.add('is-visible');
              fb.classList.toggle('is-ok', isRight);
              fb.classList.toggle('is-err', !isRight);
              fb.textContent = (isRight ? '✓ ' : '✕ ') + (isRight ? okText : errText);
            }
            updateQuizScore();
          });
        });
      });
    });

    // Palier Exam (5 questions, >= 4/5 unlocks next rank)
    var exam = document.querySelector('[data-ac-exam]');
    if (exam) {
      var examId = exam.getAttribute('data-ac-exam');
      var qCards = Array.prototype.slice.call(exam.querySelectorAll('[data-exam-q]'));
      var submitBtn = exam.querySelector('[data-exam-submit]');
      var resultBox = exam.querySelector('[data-exam-result]');

      qCards.forEach(function (card) {
        var opts = Array.prototype.slice.call(card.querySelectorAll('[data-exam-opt]'));
        opts.forEach(function (opt) {
          opt.addEventListener('click', function () {
            opts.forEach(function (o) { o.classList.remove('is-selected'); });
            opt.classList.add('is-selected');
            card.setAttribute('data-picked', opt.getAttribute('data-correct') === 'true' ? '1' : '0');
          });
        });
      });

      if (submitBtn && resultBox) {
        submitBtn.addEventListener('click', function () {
          var answered = qCards.filter(function (c) { return c.hasAttribute('data-picked'); }).length;
          if (answered < qCards.length) {
            resultBox.className = 'ac-exam-result is-visible is-fail';
            resultBox.innerHTML = '<strong>Il reste ' + (qCards.length - answered) + ' question(s) sans réponse.</strong> Sélectionnez une réponse pour chacune des 5 questions avant de valider.';
            return;
          }
          var score = 0;
          qCards.forEach(function (card) {
            var ok = card.getAttribute('data-picked') === '1';
            if (ok) score++;
            var fb = card.querySelector('[data-q-feedback]');
            card.querySelectorAll('[data-exam-opt]').forEach(function (o) {
              o.classList.remove('is-correct', 'is-wrong');
              if (o.getAttribute('data-correct') === 'true') o.classList.add('is-correct');
              else if (o.classList.contains('is-selected')) o.classList.add('is-wrong');
            });
            if (fb) {
              fb.classList.add('is-visible');
              fb.classList.toggle('is-ok', ok);
              fb.classList.toggle('is-err', !ok);
              fb.textContent = (ok ? '✓ ' : '✕ ') + (card.getAttribute('data-exp') || '');
            }
          });

          var passed = score >= 4;
          var st = loadState();
          st.exams[examId] = { score: score, total: qCards.length, passed: passed };
          saveState(st);
          syncCourseUI();

          if (passed) {
            resultBox.className = 'ac-exam-result is-visible is-pass';
            resultBox.innerHTML =
              '<p style="margin:0 0 8px;font-family:var(--font-mono);font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#9be8bc;">Examen réussi · ' + score + ' / 5 · +150 XP</p>' +
              '<h3 style="margin:0 0 8px;font-family:var(--font-serif);font-size:1.65rem;color:var(--ivory);">Félicitations ! Vous débloquez le rang « Initié ».</h3>' +
              '<p style="margin:0 0 16px;color:var(--ivory-soft);font-size:0.93rem;">Vous maîtrisez désormais les fondations de la monnaie numérique, les grandes familles de crypto, la volatilité et les pièges à éviter lors d’un premier achat.</p>' +
              '<div style="display:flex;flex-wrap:wrap;gap:10px;"><a class="btn-gold" href="test-academy-v3.html">Voir mon rang sur le Hub Academy</a><a class="btn-glass" href="test-bip39-v3.html">Explorer l’outil BIP39</a></div>';
          } else {
            resultBox.className = 'ac-exam-result is-visible is-fail';
            resultBox.innerHTML =
              '<p style="margin:0 0 6px;font-family:var(--font-mono);font-size:0.78rem;color:#ffb4b4;">Score : ' + score + ' / 5 (4/5 requis)</p>' +
              '<p style="margin:0;color:var(--ivory-soft);font-size:0.92rem;">Relisez les explications affichées sous chaque question et retentez votre chance tout de suite : l’important est de comprendre, pas de mémoriser par cœur.</p>';
          }
        });
      }
    }

    // Interactive Glossary Popover
    var pop = document.querySelector('[data-ac-glossary-pop]');
    if (pop) {
      var popTitle = pop.querySelector('[data-pop-title]');
      var popBody = pop.querySelector('[data-pop-body]');
      var popClose = pop.querySelector('[data-pop-close]');

      function closePop() {
        pop.classList.remove('is-open');
      }

      document.querySelectorAll('.ac-term[data-term]').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          var key = btn.getAttribute('data-term');
          var entry = GLOSSARY[key];
          if (!entry) return;
          if (popTitle) popTitle.textContent = entry.title;
          if (popBody) popBody.textContent = entry.def;
          pop.classList.add('is-open');

          var rect = btn.getBoundingClientRect();
          var popW = Math.min(340, window.innerWidth - 24);
          var left = Math.max(12, Math.min(rect.left, window.innerWidth - popW - 12));
          var top = rect.bottom + 10;
          if (top + 140 > window.innerHeight) {
            top = Math.max(12, rect.top - 135);
          }
          pop.style.left = left + 'px';
          pop.style.top = top + 'px';
        });
      });

      if (popClose) popClose.addEventListener('click', closePop);
      document.addEventListener('click', function (e) {
        if (pop.classList.contains('is-open') && !pop.contains(e.target)) closePop();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closePop();
      });
    }

    // Simulator Palier 0: "Mes premiers 50 €"
    var sim = document.querySelector('[data-ac-sim-p0]');
    if (sim) {
      var amount = 50;
      var scenario = 'dca';
      var marketPct = 0;

      var range = sim.querySelector('[data-sim-range]');
      var amtLabel = sim.querySelector('[data-sim-amount-label]');
      var amtBtns = Array.prototype.slice.call(sim.querySelectorAll('[data-sim-amt]'));
      var scenBtns = Array.prototype.slice.call(sim.querySelectorAll('[data-sim-scen]'));
      var mktBtns = Array.prototype.slice.call(sim.querySelectorAll('[data-sim-mkt]'));

      var outFees = sim.querySelector('[data-out-fees]');
      var outFeesSub = sim.querySelector('[data-out-fees-sub]');
      var outInvested = sim.querySelector('[data-out-invested]');
      var outValue = sim.querySelector('[data-out-value]');
      var outValueSub = sim.querySelector('[data-out-value-sub]');
      var outSov = sim.querySelector('[data-out-sov]');
      var outSovSub = sim.querySelector('[data-out-sov-sub]');
      var outTakeaway = sim.querySelector('[data-out-takeaway]');

      function fmtEur(n) {
        return n.toFixed(2).replace('.', ',') + ' €';
      }

      function renderSim() {
        var feePct = 0.005;
        var flatFee = 0;
        var sovLabel = 'Plateforme régulée';
        var sovSub = 'Garde déléguée (PSAN/MiCA)';
        var takeaway = '';

        if (scenario === 'app') {
          feePct = 0.03;
          flatFee = 0;
          sovLabel = 'Faible (garde appli)';
          sovSub = 'Vous détenez une créance, pas vos clés';
          takeaway = 'Les applications « 0 % de commission » se rémunèrent presque toujours sur un spread caché d’environ 2,5 % à 4 %. Sur ' + amount + ' €, vous démarrez déjà en négatif avant même que le marché ne bouge, et vos fonds restent chez l’intermédiaire.';
        } else if (scenario === 'dca') {
          feePct = 0.005;
          flatFee = 0;
          sovLabel = 'Intermédiaire';
          sovSub = 'Frais maîtrisés, idéal pour débuter';
          takeaway = 'Un achat récurrent (DCA) sur une plateforme européenne régulée limite les frais autour de 0,5 % et évite d’acheter sous le coup de l’émotion. Dès que votre épargne devient significative, l’étape suivante est de transférer vers votre propre wallet.';
        } else {
          feePct = 0.005;
          flatFee = 1.5;
          sovLabel = 'Totale (self-custody)';
          sovSub = 'Vos clés, votre souveraineté';
          takeaway = amount < 100
            ? 'La souveraineté est totale, mais sur un petit montant (' + amount + ' €), des frais de retrait réseau fixes (~1,50 €) pèsent plus lourd en pourcentage. Astuce : cumulez quelques achats DCA avant de transférer en une seule fois vers votre wallet personnel.'
            : 'À partir de ' + amount + ' €, les frais réseau fixes (~1,50 €) deviennent raisonnables en pourcentage et vous profitez d’une souveraineté complète : vos bitcoins ne dépendent plus d’aucune plateforme.';
        }

        var totalFees = Math.min(amount, amount * feePct + flatFee);
        var invested = Math.max(0, amount - totalFees);
        var effFeePct = (totalFees / amount) * 100;
        var finalVal = invested * (1 + marketPct / 100);
        var netDiff = finalVal - amount;

        if (amtLabel) amtLabel.textContent = amount + ' €';
        if (range) range.value = String(amount);
        amtBtns.forEach(function (b) { b.classList.toggle('is-active', Number(b.getAttribute('data-sim-amt')) === amount); });
        scenBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-sim-scen') === scenario); });
        mktBtns.forEach(function (b) { b.classList.toggle('is-active', Number(b.getAttribute('data-sim-mkt')) === marketPct); });

        if (outFees) outFees.textContent = fmtEur(totalFees);
        if (outFeesSub) outFeesSub.textContent = effFeePct.toFixed(1).replace('.', ',') + ' % de votre dépôt';
        if (outInvested) outInvested.textContent = fmtEur(invested);
        if (outValue) outValue.textContent = fmtEur(finalVal);
        if (outValueSub) outValueSub.textContent = (netDiff >= 0 ? '+' : '') + fmtEur(netDiff) + ' par rapport au dépôt';
        if (outSov) outSov.textContent = sovLabel;
        if (outSovSub) outSovSub.textContent = sovSub;
        if (outTakeaway) outTakeaway.textContent = takeaway;
      }

      amtBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          amount = Number(b.getAttribute('data-sim-amt')) || 50;
          renderSim();
        });
      });
      if (range) {
        range.addEventListener('input', function () {
          amount = Number(range.value) || 50;
          renderSim();
        });
      }
      scenBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          scenario = b.getAttribute('data-sim-scen') || 'dca';
          renderSim();
        });
      });
      mktBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          marketPct = Number(b.getAttribute('data-sim-mkt')) || 0;
          renderSim();
        });
      });

      renderSim();
    }

    syncCourseUI();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHub();
    initCoursePage();
  });
})();
