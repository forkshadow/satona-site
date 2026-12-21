/* ==========================================================================
   SATONA ACADEMY v3 — Progression, XP, Search, Quizzes, Glossary & Simulator
   100 % local (localStorage: satona_academy_v3_progress) · Zero network calls
   ========================================================================== */
(function () {
  'use strict';
  var IS_TEST_V3 = /test-[a-z0-9-]+-v3\.html$/i.test(window.location.pathname || '');
  function resolvePageHref(slug) {
    if (!slug || slug.charAt(0) === '#' || !IS_TEST_V3) return slug;
    var parts = slug.split('#');
    var base = parts[0];
    if (/^test-.*-v3\.html$/i.test(base)) return slug;
    var mapped = base === 'index.html' ? 'index.html' : ('test-' + base.replace(/\.html$/i, '') + '-v3.html');
    return parts.length > 1 ? mapped + '#' + parts[1] : mapped;
  }
  var I18N = (window.SATONA_I18N && window.SATONA_I18N.academy) || null;
  var LOCALE = (window.SATONA_I18N && window.SATONA_I18N.locale) || 'fr-FR';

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
  if (I18N && Array.isArray(I18N.ranks)) {
    RANKS.forEach(function (r, idx) { if (I18N.ranks[idx]) r.name = I18N.ranks[idx]; });
  }

  var PALIER_COUNTS = { p0: 5, p1: 6, p2: 6, p3: 8, p4: 6, p5: 6, p6: 8 };

  var GLOSSARY = (I18N && I18N.glossary) || {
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
    },
    hash: {
      title: 'Hash (empreinte SHA-256)',
      def: 'Empreinte numérique unique de 64 caractères calculée à partir d’un bloc de données. Modifier une seule lettre change entièrement le hash : c’est l’effet avalanche.'
    },
    noeud: {
      title: 'Nœud (Node)',
      def: 'Ordinateur exécutant le logiciel Bitcoin pour vérifier indépendamment chaque transaction et chaque bloc selon les règles du protocole, sans faire confiance à personne.'
    },
    minage: {
      title: 'Minage & Mineurs',
      def: 'Activité consistant à regrouper les transactions en blocs candidats et à prouver une dépense de calcul (preuve de travail) pour les proposer à la blockchain.'
    },
    'preuve-de-travail': {
      title: 'Preuve de travail (Proof of Work)',
      def: 'Mécanisme qui impose aux mineurs un effort de calcul réel et coûteux pour sceller chaque bloc, rendant toute falsification passée économiquement dissuasive.'
    },
    'cle-privee': {
      title: 'Clé privée',
      def: 'Secret cryptographique qui permet de produire une signature autorisant une dépense. Elle ne doit jamais être partagée ni saisie sur un site web.'
    },
    'cle-publique': {
      title: 'Clé publique',
      def: 'Clé dérivée mathématiquement de la clé privée (à sens unique). Elle sert à vérifier vos signatures et à construire vos adresses de réception.'
    },
    adresse: {
      title: 'Adresse Bitcoin',
      def: 'Identifiant public (comme un IBAN) que vous pouvez partager pour recevoir des bitcoins. Connaître une adresse ne permet jamais de dépenser les fonds.'
    },
    signature: {
      title: 'Signature numérique',
      def: 'Preuve cryptographique créée par votre clé privée pour autoriser une transaction, sans jamais révéler cette clé privée au réseau.'
    },
    utxo: {
      title: 'UTXO (sortie non dépensée)',
      def: 'Unspent Transaction Output : Bitcoin ne fonctionne pas avec des soldes bancaires classiques mais avec des « pièces » issues de transactions précédentes que votre wallet assemble quand vous dépensez.'
    },
    mempool: {
      title: 'Mempool (salle d’attente)',
      def: 'Zone mémoire où patientent les transactions Bitcoin valides déjà diffusées sur le réseau, en attendant qu’un mineur les inclue dans un bloc.'
    },
    exchange: {
      title: 'Exchange (plateforme d’échange)',
      def: 'Entreprise (ex. Kraken, Coinbase, Coinhouse) qui permet d’acheter ou vendre des cryptos contre des euros. Tant que vos fonds y restent, c’est elle qui détient les clés.'
    },
    custodial: {
      title: 'Custodial (dépositaire)',
      def: 'Service où un tiers (exchange, banque, appli) conserve les clés privées à votre place. Pratique pour débuter, mais vous dépendez de cet intermédiaire.'
    },
    'non-custodial': {
      title: 'Non-custodial (auto-garde)',
      def: 'Wallet personnel dans lequel vous seul contrôlez vos clés privées et votre seed phrase. Aucune entreprise ne peut bloquer vos fonds.'
    },
    'hot-wallet': {
      title: 'Hot wallet (portefeuille connecté)',
      def: 'Wallet logiciel (mobile ou ordinateur) connecté à Internet. Pratique pour de petits montants du quotidien, mais plus exposé aux malwares qu’un hardware wallet.'
    },
    'cold-storage': {
      title: 'Cold storage (stockage à froid)',
      def: 'Conservation des clés privées hors ligne (hardware wallet + sauvegarde physique gravée en métal), à l’abri des piratages à distance.'
    },
    'hardware-wallet': {
      title: 'Hardware wallet',
      def: 'Petit appareil électronique dédié (ex. Ledger, Trezor, BitBox02) qui garde vos clés privées isolées hors ligne et signe vos transactions en toute sécurité.'
    },
    entropie: {
      title: 'Entropie cryptographique',
      def: 'Quantité de hasard pur utilisée pour générer une seed phrase : 128 bits pour 12 mots, 256 bits pour 24 mots. Un vrai hasard imprévisible rend toute devinette impossible.'
    },
    bip39: {
      title: 'Standard BIP39',
      def: 'Bitcoin Improvement Proposal 39 : norme ouverte qui traduit une suite de bits aléatoires en 12 ou 24 mots issus d’une liste officielle de 2 048 mots anglais.'
    },
    checksum: {
      title: 'Checksum (somme de contrôle)',
      def: 'Empreinte SHA-256 de 4 bits (12 mots) ou 8 bits (24 mots) intégrée dans le dernier mot d’une seed BIP39. Elle permet au wallet de détecter immédiatement une erreur de saisie ou d’ordre.'
    },
    binaire: {
      title: 'Codage binaire 11 bits',
      def: 'Représentation d’un index BIP39 (0 à 2 047) par 11 bits de poids 1024 à 1 (2¹¹ = 2 048). C’est le principe exact utilisé sur la pièce SATONA : chaque bit à 1 est poinçonné.'
    },
    laiton: {
      title: 'Laiton massif (SATONA)',
      def: 'Alliage métallique dense et résistant à la corrosion (pièce SATONA Ø 40 mm × 3 mm, 31 g, point de fusion ≈ 930 °C, résistance à l’écrasement ≈ 100 MPa).'
    },
    phishing: {
      title: 'Phishing (hameçonnage)',
      def: 'Arnaque qui imite un site, un e-mail ou un faux support technique pour vous soutirer votre seed phrase. Aucun support légitime ne demandera jamais vos 12 ou 24 mots.'
    },
    passphrase: {
      title: 'Passphrase BIP39 (« 25e mot »)',
      def: 'Chaîne secrète optionnelle combinée à votre seed phrase pour dériver un portefeuille caché totalement distinct. Puissante contre le vol physique, mais fatale si elle est oubliée.'
    },
    bip32: {
      title: 'BIP32 (wallet HD)',
      def: 'Standard de dérivation hiérarchique déterministe (Hierarchical Deterministic) : une seule seed phrase engendre une arborescence reproductible de milliards de clés et d’adresses.'
    },
    bip44: {
      title: 'BIP44 / Chemin de dérivation',
      def: 'Convention de classement des comptes (ex. m/84\'/0\'/0\'/0/0 pour Bitcoin SegWit natif) qui permet à deux wallets différents de retrouver exactement les mêmes adresses à partir de la même seed.'
    },
    multisig: {
      title: 'Multisig (signature multiple)',
      def: 'Architecture exigeant M signatures sur N clés (ex. 2-sur-3) pour dépenser des fonds. Élimine le point de défaillance unique : une clé perdue ou volée seule ne compromet plus l’épargne.'
    },
    xpub: {
      title: 'Clé publique étendue (xpub / zpub)',
      def: 'Clé dérivée permettant de générer de nouvelles adresses de réception et de suivre son solde en lecture seule (watch-only), sans jamais pouvoir signer une dépense.'
    },
    menace: {
      title: 'Modèle de menace',
      def: 'Analyse pragmatique des risques réels qui pèsent sur votre épargne (erreur personnelle, incendie, vol, décès) afin d’adapter la sécurité sans tomber dans la sur-complexité.'
    },
    slippage: {
      title: 'Slippage (glissement de prix)',
      def: 'Écart entre le prix attendu lorsqu’on clique sur un ordre Market et le prix réellement exécuté quand le carnet d’ordres manque de liquidité.'
    },
    'stop-loss': {
      title: 'Stop-Loss (ordre stop)',
      def: 'Ordre automatique qui clôture une position si le prix atteint un seuil de perte défini à l’avance, afin de protéger le capital restant.'
    },
    'take-profit': {
      title: 'Take-Profit (prise de bénéfice)',
      def: 'Ordre automatique qui vend tout ou partie d’une position dès que le prix atteint l’objectif de gain fixé dans le plan de trade.'
    },
    'ratio-rr': {
      title: 'Ratio Risque / Récompense (R:R)',
      def: 'Rapport entre le gain visé et la perte maximale acceptée sur un trade. Un R:R de 2:1 signifie qu’on vise 2 € de gain pour 1 € risqué.'
    },
    drawdown: {
      title: 'Drawdown (perte maximale)',
      def: 'Baisse en pourcentage d’un capital entre son plus haut niveau et son point le plus bas. Après un drawdown de -50 %, il faut +100 % de gain juste pour revenir à l’équilibre.'
    },
    halving: {
      title: 'Halving Bitcoin',
      def: 'Diviseur programmé par deux de la récompense des mineurs tous les 210 000 blocs (environ tous les 4 ans), réduisant durablement l’émission de nouveaux bitcoins.'
    },
    'effet-de-levier': {
      title: 'Effet de levier',
      def: 'Emprunt de capital auprès d’une plateforme pour ouvrir une position plus grande que sa mise (ex. ×5, ×10). Il multiplie les gains potentiels… mais accélère brutalement les pertes et la liquidation.'
    },
    liquidation: {
      title: 'Liquidation',
      def: 'Fermeture forcée et automatique d’une position à effet de levier par la plateforme lorsque la perte approche la marge déposée, entraînant la perte quasi totale de cette marge.'
    },
    chandelier: {
      title: 'Chandelier japonais',
      def: 'Représentation graphique d’une unité de temps montrant quatre prix clés : ouverture, clôture (corps), plus haut et plus bas (mèches).'
    },
    'carnet-ordres': {
      title: 'Carnet d’ordres (Order Book)',
      def: 'Liste en temps réel des ordres d’achat (Bid) et de vente (Ask) en attente sur un marché, classés par niveau de prix et de volume.'
    },
    'maker-taker': {
      title: 'Maker / Taker',
      def: 'Un Maker ajoute de la liquidité au carnet avec un ordre Limit (frais souvent plus faibles) ; un Taker consomme la liquidité existante avec un ordre Market (frais plus élevés).'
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
          resumeBtn.setAttribute('href', resolvePageHref(state.lastUrl || 'academy-palier-0.html'));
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
        if (txt) txt.textContent = info.done + ' / ' + info.total + ' ' + ((I18N && I18N.hub && I18N.hub.lessonsUnit) || 'leçons');
        if (bar) bar.style.width = info.pct + '%';
        var palierHref = card.getAttribute('data-palier-href');
        if (cta && palierHref && info.done > 0) {
          var pNum = pid.replace('p', '');
          cta.textContent = info.done >= info.total
            ? (I18N && I18N.hub && I18N.hub.reviewPalier ? I18N.hub.reviewPalier(pNum) : 'Revoir le Palier ' + pNum)
            : (I18N && I18N.hub && I18N.hub.continuePalier ? I18N.hub.continuePalier(pNum, info.done, info.total) : 'Continuer le Palier ' + pNum + ' (' + info.done + '/' + info.total + ')');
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
          resetBtn.textContent = (I18N && I18N.hub && I18N.hub.confirmReset) || 'Confirmer la réinitialisation ?';
          confirmTimer = window.setTimeout(function () {
            resetBtn.classList.remove('is-confirm');
            resetBtn.textContent = (I18N && I18N.hub && I18N.hub.reset) || 'Réinitialiser';
          }, 4000);
          return;
        }
        if (confirmTimer) window.clearTimeout(confirmTimer);
        saveState(defaultState());
        resetBtn.classList.remove('is-confirm');
        resetBtn.textContent = (I18N && I18N.hub && I18N.hub.reset) || 'Réinitialiser';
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
          resultsCount.textContent = I18N && I18N.hub && I18N.hub.lessonsFound ? I18N.hub.lessonsFound(matches.length) : (matches.length + (matches.length > 1 ? ' leçons trouvées' : ' leçon trouvée'));
          if (!matches.length) {
            resultsList.innerHTML = '<p style="margin:0;color:var(--steel);font-size:0.88rem;">' + (I18N && I18N.hub && I18N.hub.noLessonFound ? I18N.hub.noLessonFound(searchInput.value || '') : 'Aucune leçon ne correspond à « ' + (searchInput.value || '') + ' ». Essayez « bitcoin », « wallet », « seed » ou « trading ».') + '</p>';
          } else {
            resultsList.innerHTML = matches.map(function (m) {
              var tag = m.href ? '<a class="ac-search-item" href="' + m.href + '#lecon-' + m.num.replace('.', '-') + '">' : '<div class="ac-search-item">';
              var closeTag = m.href ? '</a>' : '</div>';
              var badge = m.href ? ((I18N && I18N.hub && I18N.hub.available) || 'Disponible') + ' · ' + m.dur : ((I18N && I18N.hub && I18N.hub.comingSoon) || 'Bientôt') + ' · ' + m.dur;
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
    state.lastUrl = window.location.pathname.split('/').pop() || resolvePageHref('academy-palier-0.html');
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
        metaEl.textContent = pInfo.done + ' / ' + pInfo.total + ' ' + ((I18N && I18N.hub && I18N.hub.lessonsUnit) || 'leçons') + ' · ' + stats.xp + ' XP';
      }

      document.querySelectorAll('[data-lesson-id]').forEach(function (sec) {
        var lid = sec.getAttribute('data-lesson-id');
        var isDone = !!st.lessons[lid];
        sec.classList.toggle('is-completed', isDone);
        var btn = sec.querySelector('[data-complete-lesson]');
        if (btn) {
          btn.classList.toggle('is-done', isDone);
          btn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
          btn.textContent = isDone ? ((I18N && I18N.course && I18N.course.lessonDone) || '✓ Leçon terminée (+50 XP)') : ((I18N && I18N.course && I18N.course.markLessonDone) || 'Marquer la leçon comme terminée (+50 XP)');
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
          scoreEl.textContent = ((I18N && I18N.course && I18N.course.scorePrefix) || 'Score : ') + correct + ' / ' + qCards.length;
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
        var okText = card.getAttribute('data-exp-ok') || (I18N && I18N.course && I18N.course.defaultOk) || 'Bonne réponse !';
        var errText = card.getAttribute('data-exp-err') || (I18N && I18N.course && I18N.course.defaultErr) || 'Pas tout à fait.';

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
          var totalQ = qCards.length;
          var minPass = totalQ >= 6 ? 5 : 4;
          if (answered < totalQ) {
            resultBox.className = 'ac-exam-result is-visible is-fail';
            resultBox.innerHTML = I18N && I18N.course && I18N.course.examUnanswered ? I18N.course.examUnanswered(totalQ - answered, totalQ) : ('<strong>Il reste ' + (totalQ - answered) + ' question(s) sans réponse.</strong> Sélectionnez une réponse pour chacune des ' + totalQ + ' questions avant de valider.');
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

          var passed = score >= minPass;
          var st = loadState();
          st.exams[examId] = { score: score, total: qCards.length, passed: passed };
          saveState(st);
          syncCourseUI();

          var EXAM_META = (I18N && I18N.course && I18N.course.examMeta) || {
            p0: {
              rank: 'Initié',
              summary: 'Vous maîtrisez désormais les fondations de la monnaie numérique, les grandes familles de crypto, la volatilité et les pièges à éviter lors d’un premier achat.',
              nextHref: 'academy-palier-1.html',
              nextLabel: 'Passer au Palier 1 — Bitcoin →',
              altHref: 'academy.html',
              altLabel: 'Voir mon rang sur le Hub'
            },
            p1: {
              rank: 'Autonome',
              summary: 'Vous comprenez le fonctionnement interne de Bitcoin : blockchain chaînée par SHA-256, rôle des nœuds et mineurs, clés cryptographiques et cycle de vie d’une transaction.',
              nextHref: 'academy-palier-2.html',
              nextLabel: 'Passer au Palier 2 — Wallets →',
              altHref: 'academy.html',
              altLabel: 'Voir mon rang sur le Hub'
            },
            p2: {
              rank: 'Gardien',
              summary: 'Vous savez exactement où se trouvent vos bitcoins, pourquoi le contrôle des clés est décisif et comment un hardware wallet protège vos signatures hors ligne.',
              nextHref: 'academy-palier-3.html',
              nextLabel: 'Passer au Palier 3 — Seed & BIP39 →',
              altHref: 'academy.html',
              altLabel: 'Voir mon rang sur le Hub'
            },
            p3: {
              rank: 'Inaltérable',
              summary: 'Vous maîtrisez le standard BIP39 de bout en bout : entropie 128/256 bits, liste de 2 048 mots, codage binaire 11 bits, checksum et restauration hors ligne.',
              nextHref: 'academy-palier-4.html',
              nextLabel: 'Passer au Palier 4 — Protéger ses cryptos →',
              altHref: 'visualizer.html',
              altLabel: 'Tester le Visualiseur 24 mots'
            },
            p4: {
              rank: 'Souverain',
              summary: 'Vous savez protéger durablement votre sauvegarde contre le feu, l’eau, le temps et le phishing, et organiser un stockage physique discret et résilient.',
              nextHref: 'academy-palier-5.html',
              nextLabel: 'Passer au Palier 5 — Souveraineté & Architecture →',
              altHref: 'product.html',
              altLabel: 'Découvrir le coffret SATONA'
            },
            p5: {
              rank: 'Trader averti',
              summary: 'Vous maîtrisez les architectures avancées de souveraineté : passphrase, BIP32/BIP44, multisig 2-sur-3, protocole de transmission et modèle de menace sur mesure.',
              nextHref: 'academy-palier-6.html',
              nextLabel: 'Passer au Palier 6 — Marchés & Trading →',
              altHref: 'security.html',
              altLabel: 'Revoir la checklist Sécurité'
            },
            p6: {
              rank: 'Trader averti',
              summary: 'Parcours complet maîtrisé ! Vous savez lire un carnet d’ordres et un graphique, dimensionner une position avec discipline, éviter les pièges du levier et séparer votre coffre long terme hors ligne sur hardware wallet + SATONA.',
              nextHref: '#certificat-satona',
              nextLabel: 'Générer mon certificat SATONA →',
              altHref: 'academy.html',
              altLabel: 'Voir mon parcours sur le Hub'
            }
          };
          var meta = EXAM_META[examId] || EXAM_META.p0;
          if (typeof window.__satonaRefreshCert === 'function') window.__satonaRefreshCert(passed);
          if (passed) {
            resultBox.className = 'ac-exam-result is-visible is-pass';
            resultBox.innerHTML =
              '<p style="margin:0 0 8px;font-family:var(--font-mono);font-size:0.78rem;letter-spacing:0.12em;text-transform:uppercase;color:#9be8bc;">' + (I18N && I18N.course && I18N.course.examPassHeader ? I18N.course.examPassHeader(score, totalQ) : 'Examen réussi · ' + score + ' / ' + totalQ + ' · +150 XP') + '</p>' +
              '<h3 style="margin:0 0 8px;font-family:var(--font-serif);font-size:1.65rem;color:var(--ivory);">' + (I18N && I18N.course && I18N.course.examPassTitle ? I18N.course.examPassTitle(meta.rank) : 'Félicitations ! Vous débloquez le rang « ' + meta.rank + ' ».') + '</h3>' +
              '<p style="margin:0 0 16px;color:var(--ivory-soft);font-size:0.93rem;">' + meta.summary + '</p>' +
              '<div style="display:flex;flex-wrap:wrap;gap:10px;"><a class="btn-gold" href="' + resolvePageHref(meta.nextHref) + '">' + meta.nextLabel + '</a><a class="btn-glass" href="' + resolvePageHref(meta.altHref) + '">' + meta.altLabel + '</a></div>';
          } else {
            resultBox.className = 'ac-exam-result is-visible is-fail';
            resultBox.innerHTML =
              '<p style="margin:0 0 6px;font-family:var(--font-mono);font-size:0.78rem;color:#ffb4b4;">' + (I18N && I18N.course && I18N.course.examFailScore ? I18N.course.examFailScore(score, totalQ, minPass) : 'Score : ' + score + ' / ' + totalQ + ' (' + minPass + '/' + totalQ + ' requis)') + '</p>' +
              '<p style="margin:0;color:var(--ivory-soft);font-size:0.92rem;">' + ((I18N && I18N.course && I18N.course.examFailBody) || 'Relisez les explications affichées sous chaque question et retentez votre chance tout de suite : l’important est de comprendre, pas de mémoriser par cœur.') + '</p>';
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
        return I18N && I18N.simP0 && I18N.simP0.fmtEur ? I18N.simP0.fmtEur(n) : (n.toFixed(2).replace('.', ',') + ' €');
      }

      function renderSim() {
        var feePct = 0.005;
        var flatFee = 0;
        var sovLabel = 'Plateforme régulée';
        var sovSub = 'Garde déléguée (PSAN/MiCA)';
        var takeaway = '';

        var sp0 = I18N && I18N.simP0;
        if (scenario === 'app') {
          feePct = 0.03;
          flatFee = 0;
          sovLabel = (sp0 && sp0.app.sovLabel) || 'Faible (garde appli)';
          sovSub = (sp0 && sp0.app.sovSub) || 'Vous détenez une créance, pas vos clés';
          takeaway = (sp0 && sp0.app.takeaway) ? sp0.app.takeaway(amount) : 'Les applications « 0 % de commission » se rémunèrent presque toujours sur un spread caché d’environ 2,5 % à 4 %. Sur ' + amount + ' €, vous démarrez déjà en négatif avant même que le marché ne bouge, et vos fonds restent chez l’intermédiaire.';
        } else if (scenario === 'dca') {
          feePct = 0.005;
          flatFee = 0;
          sovLabel = (sp0 && sp0.dca.sovLabel) || 'Intermédiaire';
          sovSub = (sp0 && sp0.dca.sovSub) || 'Frais maîtrisés, idéal pour débuter';
          takeaway = (sp0 && sp0.dca.takeaway) ? sp0.dca.takeaway(amount) : 'Un achat récurrent (DCA) sur une plateforme européenne régulée limite les frais autour de 0,5 % et évite d’acheter sous le coup de l’émotion. Dès que votre épargne devient significative, l’étape suivante est de transférer vers votre propre wallet.';
        } else {
          feePct = 0.005;
          flatFee = 1.5;
          sovLabel = (sp0 && sp0.self.sovLabel) || 'Totale (self-custody)';
          sovSub = (sp0 && sp0.self.sovSub) || 'Vos clés, votre souveraineté';
          takeaway = (sp0 && sp0.self.takeaway) ? sp0.self.takeaway(amount) : (amount < 100
            ? 'La souveraineté est totale, mais sur un petit montant (' + amount + ' €), des frais de retrait réseau fixes (~1,50 €) pèsent plus lourd en pourcentage. Astuce : cumulez quelques achats DCA avant de transférer en une seule fois vers votre wallet personnel.'
            : 'À partir de ' + amount + ' €, les frais réseau fixes (~1,50 €) deviennent raisonnables en pourcentage et vous profitez d’une souveraineté complète : vos bitcoins ne dépendent plus d’aucune plateforme.');
        }

        var totalFees = Math.min(amount, amount * feePct + flatFee);
        var invested = Math.max(0, amount - totalFees);
        var effFeePct = (totalFees / amount) * 100;
        var finalVal = invested * (1 + marketPct / 100);
        var netDiff = finalVal - amount;

        if (amtLabel) amtLabel.textContent = (sp0 && sp0.fmtAmt) ? sp0.fmtAmt(amount) : (amount + ' €');
        if (range) range.value = String(amount);
        amtBtns.forEach(function (b) { b.classList.toggle('is-active', Number(b.getAttribute('data-sim-amt')) === amount); });
        scenBtns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-sim-scen') === scenario); });
        mktBtns.forEach(function (b) { b.classList.toggle('is-active', Number(b.getAttribute('data-sim-mkt')) === marketPct); });

        if (outFees) outFees.textContent = fmtEur(totalFees);
        if (outFeesSub) outFeesSub.textContent = (sp0 && sp0.pctOfDeposit) ? sp0.pctOfDeposit(effFeePct) : (effFeePct.toFixed(1).replace('.', ',') + ' % de votre dépôt');
        if (outInvested) outInvested.textContent = fmtEur(invested);
        if (outValue) outValue.textContent = fmtEur(finalVal);
        if (outValueSub) outValueSub.textContent = (sp0 && sp0.vsDeposit) ? sp0.vsDeposit(netDiff, fmtEur) : ((netDiff >= 0 ? '+' : '') + fmtEur(netDiff) + ' par rapport au dépôt');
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

    // Pure-JS SHA-256 (synchronous, works on HTTP local & HTTPS live)
    function sha256Hex(ascii) {
      function rightRotate(value, amount) {
        return (value >>> amount) | (value << (32 - amount));
      }
      var maxWord = Math.pow(2, 32);
      var i, j;
      var result = '';
      var words = [];
      var utf8 = unescape(encodeURIComponent(ascii));
      var bitLength = utf8.length * 8;
      var hash = [];
      var k = [];
      var primeCounter = 0;
      var isComposite = {};
      for (var candidate = 2; primeCounter < 64; candidate++) {
        if (!isComposite[candidate]) {
          for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
          hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
          k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
        }
      }
      utf8 += '\x80';
      while (utf8.length % 64 - 56) utf8 += '\x00';
      for (i = 0; i < utf8.length; i++) {
        j = utf8.charCodeAt(i);
        words[i >> 2] |= j << ((3 - i) % 4) * 8;
      }
      words[words.length] = (bitLength / maxWord) | 0;
      words[words.length] = bitLength;
      for (j = 0; j < words.length;) {
        var w = words.slice(j, (j += 16));
        var oldHash = hash.slice(0, 8);
        hash = hash.slice(0, 8);
        for (i = 0; i < 64; i++) {
          var w15 = w[i - 15], w2 = w[i - 2];
          var a = hash[0], e = hash[4];
          var temp1 = hash[7] +
            (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
            ((e & hash[5]) ^ ((~e) & hash[6])) +
            k[i] +
            (w[i] = (i < 16) ? w[i] : (
              w[i - 16] +
              (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
              w[i - 7] +
              (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
            ) | 0);
          var temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
            ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
          hash = [(temp1 + temp2) | 0].concat(hash);
          hash[4] = (hash[4] + temp1) | 0;
        }
        for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
      }
      for (i = 0; i < 8; i++) {
        for (j = 3; j + 1; j--) {
          var b = (hash[i] >> (j * 8)) & 255;
          result += ((b < 16) ? '0' : '') + b.toString(16);
        }
      }
      return result;
    }

    // Simulator Palier 1: Live SHA-256 Blockchain (3 chained blocks)
    var chainSim = document.querySelector('[data-ac-sim-chain]');
    if (chainSim) {
      var GENESIS_PREV = '0000000000000000000000000000000000000000000000000000000000000000';
      var sc1 = I18N && I18N.simChain;
      var DEFAULTS = (sc1 && sc1.defaults) || [
        'Alice envoie 0,25 BTC à Bob',
        'Bob envoie 0,10 BTC à Claire',
        'Claire paie 0,04 BTC à Atelier SATONA'
      ];
      var NONCES = ['48291', '71034', '95412'];
      var blockEls = Array.prototype.slice.call(chainSim.querySelectorAll('[data-chain-block]'));
      var statusEl = chainSim.querySelector('[data-chain-status]');
      var statusTextEl = chainSim.querySelector('[data-chain-status-text]');
      var explainEl = chainSim.querySelector('[data-chain-explain]');
      var resetBtn = chainSim.querySelector('[data-chain-reset]');
      var tamperBtn = chainSim.querySelector('[data-chain-tamper]');

      var sealedPrev = [];
      var sealedHash = [];
      for (var s = 0; s < DEFAULTS.length; s++) {
        var sp = s === 0 ? GENESIS_PREV : sealedHash[s - 1];
        sealedPrev.push(sp);
        sealedHash.push(sha256Hex('BLOC#' + (s + 1) + '|' + sp + '|' + DEFAULTS[s] + '|' + NONCES[s]));
      }

      function renderChain() {
        var prev = GENESIS_PREV;
        var anyBroken = false;
        var firstBrokenIdx = -1;

        blockEls.forEach(function (el, idx) {
          var input = el.querySelector('[data-block-tx]');
          var prevOut = el.querySelector('[data-block-prev]');
          var hashOut = el.querySelector('[data-block-hash]');
          var pill = el.querySelector('[data-block-pill]');
          var txVal = input ? input.value : DEFAULTS[idx];

          var currentHash = sha256Hex('BLOC#' + (idx + 1) + '|' + prev + '|' + txVal + '|' + NONCES[idx]);
          var isDirectTamper = txVal !== DEFAULTS[idx];
          var isPrevChanged = prev !== sealedPrev[idx];
          var isBroken = isDirectTamper || isPrevChanged || currentHash !== sealedHash[idx];

          if (isBroken) {
            anyBroken = true;
            if (firstBrokenIdx === -1) firstBrokenIdx = idx;
          }

          el.classList.toggle('is-broken', isBroken);
          if (prevOut) {
            prevOut.textContent = prev;
            prevOut.classList.toggle('is-changed', isPrevChanged);
          }
          if (hashOut) hashOut.textContent = currentHash;
          if (pill) {
            if (!isBroken) pill.textContent = (sc1 && sc1.validPill) || 'Chaîne valide';
            else if (isDirectTamper) pill.textContent = (sc1 && sc1.tamperedPill) || 'Bloc falsifié';
            else pill.textContent = (sc1 && sc1.cascadePill) || 'Rompu en cascade';
          }
          prev = currentHash;
        });

        if (statusEl) statusEl.classList.toggle('is-broken', anyBroken);
        if (statusTextEl) {
          statusTextEl.textContent = anyBroken
            ? (sc1 && sc1.statusBroken ? sc1.statusBroken(firstBrokenIdx + 1) : 'Chaîne rompue / falsifiée — détection instantanée à partir du Bloc #' + (firstBrokenIdx + 1))
            : ((sc1 && sc1.statusValid) || 'Chaîne valide · 3 blocs scellés et vérifiés par SHA-256');
        }
        if (explainEl) {
          if (!anyBroken) {
            explainEl.innerHTML = (sc1 && sc1.explainValid) || '<strong>Chaîne intègre :</strong> chaque bloc intègre dans son calcul le hash SHA-256 du bloc précédent. Essayez de modifier un seul chiffre ou une seule lettre dans le <strong>Bloc #1</strong> (par exemple remplacer 0,25 par 0,26) pour voir l’effet domino.';
          } else {
            explainEl.innerHTML = (sc1 && sc1.explainBroken ? sc1.explainBroken(firstBrokenIdx + 1) : '<strong>Effet domino cryptographique détecté !</strong> En modifiant le Bloc #' + (firstBrokenIdx + 1) + ', son empreinte SHA-256 a totalement changé. Comme le bloc suivant dépend de cette empreinte, toute la suite de la chaîne devient immédiatement invalide aux yeux des nœuds Bitcoin.');
          }
        }
      }

      blockEls.forEach(function (el) {
        var input = el.querySelector('[data-block-tx]');
        if (input) input.addEventListener('input', renderChain);
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          blockEls.forEach(function (el, idx) {
            var input = el.querySelector('[data-block-tx]');
            if (input) input.value = DEFAULTS[idx];
          });
          renderChain();
        });
      }

      if (tamperBtn) {
        tamperBtn.addEventListener('click', function () {
          var firstInput = blockEls[0] && blockEls[0].querySelector('[data-block-tx]');
          if (firstInput) firstInput.value = (sc1 && sc1.tamperValue) || 'Alice envoie 2,50 BTC à Bob';
          renderChain();
        });
      }

      renderChain();
    }

    // Simulator Palier 2: Interactive Wallet Assistant ("Quel wallet pour mon profil ?")
    var wiz = document.querySelector('[data-ac-wallet-wiz]');
    if (wiz) {
      var wizState = {
        amount: 'medium',
        freq: 'dca',
        tech: 'novice',
        prio: 'balance'
      };

      var outTitle = wiz.querySelector('[data-wiz-title]');
      var outSov = wiz.querySelector('[data-wiz-sov]');
      var outSummary = wiz.querySelector('[data-wiz-summary]');
      var outRules = wiz.querySelector('[data-wiz-rules]');

      function computeWalletAdvice() {
        var a = wizState.amount;
        var f = wizState.freq;
        var t = wizState.tech;
        var p = wizState.prio;

        var ww = I18N && I18N.walletWiz;
        if (a === 'large' || (a === 'medium' && (p === 'sovereign' || f === 'hodl'))) {
          if (f === 'trade') {
            if (ww && ww.hybridTrade) return ww.hybridTrade;
            return {
              title: 'Architecture hybride : poche liquide (10–20 %) + Hardware Wallet & plaque SATONA (80–90 %)',
              sov: 'Souveraineté : Maximale sur l’épargne',
              summary: 'Avec un capital significatif et une activité régulière, ne mélangez jamais votre poche de trading et votre épargne de fond. Gardez uniquement le strict nécessaire sur un exchange régulé, et verrouillez le cœur de votre patrimoine hors ligne sur un hardware wallet sauvegardé sur laiton massif.',
              rules: [
                'Ne laissez jamais plus de 10 à 20 % de votre patrimoine sur un exchange, même réputé.',
                'Générez votre seed phrase hors ligne sur votre hardware wallet et gravez-la sur support métallique SATONA (jamais en photo ni dans le cloud).',
                'Vérifiez systématiquement l’adresse et le montant sur l’écran physique de l’appareil avant chaque transfert.'
              ]
            };
          }
          if (ww && ww.coldStorage) return ww.coldStorage;
          return {
            title: 'Hardware Wallet hors ligne + sauvegarde physique en laiton massif SATONA',
            sov: 'Souveraineté : Maximale (Cold Storage)',
            summary: 'Votre priorité est la protection long terme. Un hardware wallet (Ledger, Trezor, BitBox02…) isole vos clés privées d’Internet, tandis que la gravure binaire BIP39 sur laiton SATONA protège votre seed phrase contre le feu, l’eau et l’oubli pendant des décennies.',
            rules: [
              'Achetez votre hardware wallet uniquement sur le site officiel du fabricant, jamais d’occasion.',
              'Considérez l’appareil comme remplaçable et la seed phrase comme irremplaçable : testez une réception d’un petit montant avant de transférer le gros de votre épargne.',
              'Stockez votre plaque SATONA dans un lieu sûr, à l’abri des regards, et ne saisissez jamais vos 24 mots sur un clavier d’ordinateur.'
            ]
          };
        }

        if (a === 'small' && p === 'simple' && t === 'novice') {
          if (ww && ww.mobileStarter) return ww.mobileStarter;
          return {
            title: 'Software Wallet mobile non-custodial réputé (ex. BlueWallet / Green) — apprentissage progressif',
            sov: 'Souveraineté : Élevée (auto-garde mobile)',
            summary: 'Pour moins de 200 € et une prise en main sans friction, inutile d’acheter tout de suite un matériel dédié. Un bon wallet mobile non-custodial vous apprend à contrôler vos clés et votre seed phrase dès aujourd’hui, avec un risque financier limité.',
            rules: [
              'Notez immédiatement vos 12 ou 24 mots sur papier hors ligne (jamais de capture d’écran).',
              'Activez le verrouillage biométrique et un code PIN distinct sur votre téléphone.',
              'Dès que votre épargne dépasse quelques centaines d’euros, passez sur un hardware wallet + sauvegarde métallique.'
            ]
          };
        }

        if (f === 'trade' && a !== 'large') {
          if (ww && ww.twoPockets) return ww.twoPockets;
          return {
            title: 'Répartition 2 poches : Exchange régulé (PSAN/MiCA) pour les ordres + Wallet personnel pour sécuriser les gains',
            sov: 'Souveraineté : Hybride maîtrisée',
            summary: 'Pour acheter et vendre souvent sur des montants modérés, un exchange régulé évite de payer des frais réseau à chaque mouvement. Prenez toutefois l’habitude de rapatrier régulièrement vos gains vers votre propre wallet non-custodial.',
            rules: [
              'Activez une double authentification forte (application TOTP ou clé physique, jamais par SMS seul) sur votre exchange.',
              'Fixez-vous un seuil de retrait automatique (ex. dès 500 € accumulés, transfert vers votre wallet personnel).',
              'Rappelez-vous la règle d’or : tant que vos fonds sont sur l’exchange, c’est lui qui contrôle les clés.'
            ]
          };
        }

        if (ww && ww.dcaProgressive) return ww.dcaProgressive;
        return {
          title: 'Épargne DCA progressive : Wallet non-custodial aujourd’hui → Hardware Wallet + SATONA dès le seuil atteint',
          sov: 'Souveraineté : Élevée & évolutive',
          summary: 'Un équilibre idéal entre simplicité et autonomie : vous achetez calmement à rythme régulier, puis vous consolidez vos bitcoins sur un wallet dont vous seul détenez les clés, avant de passer au stockage à froid (hardware wallet + plaque laiton) dès que la somme compte vraiment pour vous.',
          rules: [
            'Regroupez vos retraits depuis l’exchange (par exemple une fois par trimestre) pour limiter les frais de réseau et garder des UTXO propres.',
            'Ne partagez jamais votre seed phrase : aucun support technique ne vous la demandera jamais.',
            'Anticipez le passage au hardware wallet + sauvegarde métal SATONA avant que votre solde ne devienne trop important pour un simple téléphone.'
          ]
        };
      }

      function renderWiz() {
        wiz.querySelectorAll('[data-wiz-group]').forEach(function (group) {
          var key = group.getAttribute('data-wiz-group');
          group.querySelectorAll('[data-wiz-val]').forEach(function (btn) {
            btn.classList.toggle('is-active', btn.getAttribute('data-wiz-val') === wizState[key]);
          });
        });

        var res = computeWalletAdvice();
        if (outTitle) outTitle.textContent = res.title;
        if (outSov) outSov.textContent = res.sov;
        if (outSummary) outSummary.textContent = res.summary;
        if (outRules) {
          outRules.innerHTML = res.rules.map(function (r) {
            return '<li>' + r + '</li>';
          }).join('');
        }
      }

      wiz.querySelectorAll('[data-wiz-group]').forEach(function (group) {
        var key = group.getAttribute('data-wiz-group');
        group.querySelectorAll('[data-wiz-val]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            wizState[key] = btn.getAttribute('data-wiz-val');
            renderWiz();
          });
        });
      });

      renderWiz();
    }

    // ==================== PALIER 3: MINI-LABO 11 BITS BIP39 ====================
    var lab11 = document.querySelector('[data-ac-lab11]');
    if (lab11) {
      var WEIGHTS = [1024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1];
      var words = Array.isArray(window.SATONA_BIP39_WORDS) ? window.SATONA_BIP39_WORDS : [];
      var currentIndex = 1531; // "satoshi" (#1531)

      var inputEl = lab11.querySelector('[data-lab11-input]');
      var feedbackEl = lab11.querySelector('[data-lab11-feedback]');
      var bitBtns = Array.prototype.slice.call(lab11.querySelectorAll('[data-lab11-bit]'));
      var presetBtns = Array.prototype.slice.call(lab11.querySelectorAll('[data-lab11-preset]'));
      var outWord = lab11.querySelector('[data-lab11-word]');
      var outIndex = lab11.querySelector('[data-lab11-index]');
      var outBin = lab11.querySelector('[data-lab11-bin]');
      var outSum = lab11.querySelector('[data-lab11-sum]');
      var brassCells = Array.prototype.slice.call(lab11.querySelectorAll('[data-lab11-brass]'));
      var randomBtn = lab11.querySelector('[data-lab11-random]');
      var resetBtn = lab11.querySelector('[data-lab11-reset]');

      function pad4(n) {
        var s = String(n);
        while (s.length < 4) s = '0' + s;
        return s;
      }

      function renderLab11() {
        if (currentIndex < 0) currentIndex = 0;
        if (currentIndex > 2047) currentIndex = 2047;
        var bin = currentIndex.toString(2);
        while (bin.length < 11) bin = '0' + bin;
        var word = words.length === 2048 ? words[currentIndex] : '—';

        var activeWeights = [];
        for (var i = 0; i < 11; i++) {
          var isOn = bin.charAt(i) === '1';
          if (isOn) activeWeights.push(WEIGHTS[i]);
          if (bitBtns[i]) {
            bitBtns[i].classList.toggle('is-on', isOn);
            bitBtns[i].setAttribute('aria-pressed', isOn ? 'true' : 'false');
            var valEl = bitBtns[i].querySelector('.ac-lab11-bit-val');
            if (valEl) valEl.textContent = isOn ? '1' : '0';
          }
          if (brassCells[i]) {
            brassCells[i].classList.toggle('is-punched', isOn);
          }
        }

        if (outWord) outWord.textContent = word;
        if (outIndex) outIndex.textContent = '#' + pad4(currentIndex);
        if (outBin) outBin.textContent = bin;
        var l11 = I18N && I18N.lab11;
        if (outSum) {
          var expr = activeWeights.length ? activeWeights.join(' + ') + ' = ' + currentIndex : ((l11 && l11.zeroExpr) || '0 (aucune case poinçonnée)');
          outSum.innerHTML = (l11 && l11.sumHtml) ? l11.sumHtml(expr, pad4(currentIndex), word, activeWeights.length) : ('Décomposition binaire : <code>' + expr + '</code> → index <code>#' + pad4(currentIndex) + '</code> → mot BIP39 <strong>' + word + '</strong> (' + activeWeights.length + ' coup' + (activeWeights.length > 1 ? 's' : '') + ' de pointeau sur la pièce SATONA).');
        }
        presetBtns.forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-lab11-preset') === word);
        });
      }

      function applyInput(raw) {
        var q = String(raw || '').trim().toLowerCase();
        if (!q) {
          if (feedbackEl) feedbackEl.textContent = '';
          return;
        }
        if (/^#?d+$/.test(q)) {
          var num = parseInt(q.replace('#', ''), 10);
          if (num >= 0 && num <= 2047) {
            currentIndex = num;
            if (feedbackEl) feedbackEl.textContent = '';
            renderLab11();
          } else if (feedbackEl) {
            feedbackEl.textContent = (I18N && I18N.lab11 && I18N.lab11.indexRangeErr) || 'L’index BIP39 doit être compris entre 0 et 2047.';
          }
          return;
        }
        var exact = words.indexOf(q);
        if (exact !== -1) {
          currentIndex = exact;
          if (feedbackEl) feedbackEl.textContent = '';
          renderLab11();
          return;
        }
        if (q.length >= 4) {
          var prefix = -1;
          for (var i = 0; i < words.length; i++) {
            if (words[i].indexOf(q) === 0) { prefix = i; break; }
          }
          if (prefix !== -1) {
            currentIndex = prefix;
            if (feedbackEl) feedbackEl.textContent = (I18N && I18N.lab11 && I18N.lab11.prefixMatch) ? I18N.lab11.prefixMatch(words[prefix], pad4(prefix)) : ('4 premières lettres reconnues → « ' + words[prefix] + ' » (#' + pad4(prefix) + ').');
            renderLab11();
            return;
          }
        }
        if (feedbackEl) feedbackEl.textContent = (I18N && I18N.lab11 && I18N.lab11.notFoundErr) || 'Mot non trouvé dans la liste officielle BIP39 (2 048 mots anglais).';
      }

      bitBtns.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          currentIndex = currentIndex ^ WEIGHTS[idx];
          if (inputEl && words.length === 2048) inputEl.value = words[currentIndex];
          if (feedbackEl) feedbackEl.textContent = '';
          renderLab11();
        });
      });

      presetBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var w = btn.getAttribute('data-lab11-preset') || '';
          var idx = words.indexOf(w);
          if (idx !== -1) {
            currentIndex = idx;
            if (inputEl) inputEl.value = w;
            if (feedbackEl) feedbackEl.textContent = '';
            renderLab11();
          }
        });
      });

      if (inputEl) {
        inputEl.addEventListener('input', function () {
          applyInput(inputEl.value);
        });
      }
      if (randomBtn) {
        randomBtn.addEventListener('click', function () {
          currentIndex = Math.floor(Math.random() * 2048);
          if (inputEl && words.length === 2048) inputEl.value = words[currentIndex];
          if (feedbackEl) feedbackEl.textContent = '';
          renderLab11();
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          currentIndex = 0;
          if (inputEl) inputEl.value = 'abandon';
          if (feedbackEl) feedbackEl.textContent = '';
          renderLab11();
        });
      }

      renderLab11();
    }

    // ==================== PALIER 4: CRASH-TEST DE SAUVEGARDE ====================
    var crash = document.querySelector('[data-ac-crashtest]');
    if (crash) {
      var CRASH_DATA = (I18N && I18N.crashTest) || {
        fire: {
          title: 'Scénario : Incendie domestique (~600 à 800 °C)',
          desc: 'Un feu d’habitation atteint couramment 600 à 800 °C en quelques minutes. Tout support inflammable ou plastique disparaît avant l’arrivée des secours.',
          cards: [
            { name: 'Papier / Carnet', status: 'fail', badge: 'Détruit', text: 'Le papier s’enflamme dès ~233 °C. En quelques secondes, les 24 mots sont réduits en cendres illisibles.' },
            { name: 'Clé USB / SSD', status: 'fail', badge: 'Détruit', text: 'Le boîtier plastique fond et les cellules flash sont irrémédiablement endommagées bien en dessous de 200 °C.' },
            { name: 'Cloud / Photo smartphone', status: 'warn', badge: 'Compromis', text: 'Le fichier survit sur les serveurs distants, mais sa présence en ligne expose en permanence votre seed au piratage.' },
            { name: 'Laiton massif SATONA', status: 'ok', badge: 'Survit', isSatona: true, text: 'Point de fusion ≈ 930 °C, 3 mm d’épaisseur (31 g). Les poinçons coniques gravés dans la masse restent lisibles après refroidissement.' }
          ]
        },
        water: {
          title: 'Scénario : Inondation, dégât des eaux ou cave humide',
          desc: 'L’eau, la boue, l’humidité prolongée et les moisissures détruisent silencieusement les supports fragiles au fil des mois.',
          cards: [
            { name: 'Papier / Carnet', status: 'fail', badge: 'Détruit', text: 'L’encre bave, la pâte à papier se déchire ou moisit. Une seed partiellement effacée devient inutilisable.' },
            { name: 'Clé USB / SSD', status: 'fail', badge: 'Détruit', text: 'Oxydation rapide des connecteurs et court-circuit interne des composants électroniques.' },
            { name: 'Cloud / Photo smartphone', status: 'warn', badge: 'Compromis', text: 'Insensible à l’eau chez vous, mais reste vulnérable au vol de compte, à la synchronisation iCloud/Google et aux fuites.' },
            { name: 'Laiton massif SATONA', status: 'ok', badge: 'Survit', isSatona: true, text: 'Alliage dense, naturellement résistant à la corrosion et totalement dépourvu d’encre ou d’électronique. Un simple rinçage suffit.' }
          ]
        },
        crush: {
          title: 'Scénario : Écrasement, effondrement ou choc violent',
          desc: 'Chute d’un meuble lourd, effondrement partiel ou déménagement brutal : le support subit une forte contrainte mécanique.',
          cards: [
            { name: 'Papier / Carnet', status: 'warn', badge: 'Fragile', text: 'Résiste à une pression statique mais se déchire facilement sous l’effet des gravats humides ou du frottement.' },
            { name: 'Clé USB / SSD', status: 'fail', badge: 'Détruit', text: 'La carte électronique interne et les soudures cassent net sous un choc ou un écrasement.' },
            { name: 'Cloud / Photo smartphone', status: 'warn', badge: 'Compromis', text: 'Le téléphone casse mais le cloud conserve le fichier… au prix d’une exposition permanente à Internet.' },
            { name: 'Laiton massif SATONA', status: 'ok', badge: 'Survit', isSatona: true, text: 'Résistance à l’écrasement ≈ 100 MPa (pièce monobloc Ø 40 mm × 3 mm). Les marques poinçonnées en profondeur restent intactes.' }
          ]
        },
        time: {
          title: 'Scénario : Stockage longue durée (10 à 20 ans sans y toucher)',
          desc: 'Une épargne Bitcoin se pense sur des décennies. Le pire ennemi silencieux est la dégradation lente du support.',
          cards: [
            { name: 'Papier / Carnet', status: 'warn', badge: 'Dégradé', text: 'Jaunissement, encre qui pâlit à la lumière ou à l’humidité, papier qui devient cassant au bout de plusieurs années.' },
            { name: 'Clé USB / SSD', status: 'fail', badge: 'Détruit', text: 'Les mémoires flash non alimentées perdent progressivement leur charge électrique (bit rot) après quelques années.' },
            { name: 'Cloud / Photo smartphone', status: 'fail', badge: 'Risqué', text: 'Fermeture de service, perte d’accès au compte, changement d’offre ou compromission sur 10 ans : dépendance totale à un tiers.' },
            { name: 'Laiton massif SATONA', status: 'ok', badge: 'Survit', isSatona: true, text: 'Zéro batterie, zéro électronique, zéro abonnement. Les pièces de monnaie en laiton traversent les siècles tout en restant lisibles.' }
          ]
        },
        hack: {
          title: 'Scénario : Piratage à distance, malware ou phishing',
          desc: 'Un logiciel malveillant scanne votre PC/smartphone, ou un pirate compromet votre boîte mail / cloud.',
          cards: [
            { name: 'Papier / Carnet', status: 'ok', badge: 'Hors ligne', text: 'Hors de portée d’un pirate à distance — à condition de ne l’avoir jamais pris en photo ni saisi sur un site.' },
            { name: 'Clé USB / SSD', status: 'fail', badge: 'Compromis', text: 'Dès que la clé est branchée sur un ordinateur infecté, un malware peut lire et exfiltrer le fichier en une fraction de seconde.' },
            { name: 'Cloud / Photo smartphone', status: 'fail', badge: 'Compromis', text: 'Cible n° 1 des pirates : des scripts automatisés parcourent les galeries photos (OCR) et drives à la recherche de mots BIP39.' },
            { name: 'Laiton massif SATONA', status: 'ok', badge: 'Invulnérable', isSatona: true, text: '100 % hors ligne et air-gapped par nature : aucune puce, aucun port USB, aucun signal sans fil. Impossible à pirater à distance.' }
          ]
        },
        theft: {
          title: 'Scénario : Indiscrétion physique ou cambriolage opportuniste',
          desc: 'Un inconnu ou un visiteur tombe par hasard sur votre cachette lors d’un passage rapide.',
          cards: [
            { name: 'Papier / Carnet', status: 'fail', badge: 'Compromis', text: '24 mots anglais alignés sont immédiatement identifiables et peuvent être photographiés en deux secondes.' },
            { name: 'Clé USB / SSD', status: 'warn', badge: 'Exposé', text: 'Un fichier non chiffré est lisible aussitôt ; un fichier chiffré ajoute le risque d’oublier le mot de passe.' },
            { name: 'Cloud / Photo smartphone', status: 'fail', badge: 'Compromis', text: 'Un téléphone déverrouillé ou une sauvegarde synchronisée donne un accès instantané aux mots en clair.' },
            { name: 'Laiton massif SATONA', status: 'ok', badge: 'Discret', isSatona: true, text: 'Format pièce de collection Ø 40 mm sans aucun mot écrit en clair : le codage binaire 11 bits n’attire pas l’œil d’un cambrioleur pressé.' }
          ]
        }
      };

      var activeScenario = 'fire';
      var pills = Array.prototype.slice.call(crash.querySelectorAll('[data-crash-scenario]'));
      var bannerTitle = crash.querySelector('[data-crash-title]');
      var bannerDesc = crash.querySelector('[data-crash-desc]');
      var grid = crash.querySelector('[data-crash-grid]');

      function renderCrash() {
        var sc = CRASH_DATA[activeScenario] || CRASH_DATA.fire;
        pills.forEach(function (p) {
          var on = p.getAttribute('data-crash-scenario') === activeScenario;
          p.classList.toggle('is-active', on);
          p.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        if (bannerTitle) bannerTitle.textContent = sc.title;
        if (bannerDesc) bannerDesc.textContent = sc.desc;
        if (grid) {
          grid.innerHTML = sc.cards.map(function (c) {
            return '<div class="ac-crash-card' + (c.isSatona ? ' is-satona' : '') + '">' +
              '<div class="ac-crash-card-head">' +
                '<span class="ac-crash-card-title">' + c.name + '</span>' +
                '<span class="ac-crash-verdict is-' + c.status + '">' + c.badge + '</span>' +
              '</div>' +
              '<p>' + c.text + '</p>' +
            '</div>';
          }).join('');
        }
      }

      pills.forEach(function (p) {
        p.addEventListener('click', function () {
          activeScenario = p.getAttribute('data-crash-scenario') || 'fire';
          renderCrash();
        });
      });

      renderCrash();
    }

    // ==================== PALIER 5: CONSTRUCTEUR DE MODÈLE DE MENACE ====================
    var threat = document.querySelector('[data-ac-threat]');
    if (threat) {
      var tState = {
        amount: 'mid',
        family: 'couple',
        risk: 'loss',
        tech: 'mid'
      };

      var tTitle = threat.querySelector('[data-threat-title]');
      var tRes = threat.querySelector('[data-threat-resilience]');
      var tSummary = threat.querySelector('[data-threat-summary]');
      var tRules = threat.querySelector('[data-threat-rules]');

      function computeThreatPlan() {
        // High patrimoine + advanced or high theft/disaster risk -> Multisig 2-of-3
        var tm = I18N && I18N.threatModel;
        if ((tState.amount === 'high' && tState.tech === 'adv') || (tState.amount === 'high' && tState.risk === 'theft')) {
          if (tm && tm.multisig) return { title: tm.multisig.title, resilience: tm.multisig.resilience, summary: tm.multisig.summary, rules: tm.multisig.rules(tState.family === 'solo') };
          return {
            title: 'Architecture Multisig 2-sur-3 distribuée géographiquement',
            resilience: 'Résilience : Très élevée (sans point unique de défaillance)',
            summary: 'Pour un patrimoine conséquent avec un risque élevé de vol ou de sinistre, un quorum 2-sur-3 (trois clés distinctes sur au moins deux fabricants différents, conservées dans 3 lieux séparés) empêche qu’un seul vol ou un seul sinistre compromette vos fonds.',
            rules: [
              'Stockez chaque seed (24 mots) sur une pièce métallique SATONA dédiée, répartie dans 3 lieux géographiques indépendants.',
              'Conservez impérativement le fichier descripteur de sortie (output descriptor / xpub) avec chaque sauvegarde : sans lui, 2 clés seules ne suffisent pas à reconstruire facilement le coffre.',
              'Réalisez un test complet de récupération avec un petit montant avant de transférer le capital principal.',
              tState.family === 'solo'
                ? 'Planifiez une revue annuelle de vos 3 emplacements et de votre descripteur multisig.'
                : 'Rédigez un guide clair pour vos proches expliquant où trouver 2 clés + le descripteur, sans jamais exposer les seeds de votre vivant.'
            ]
          };
        }

        // Inheritance priority or family with non-tech relatives
        if (tState.risk === 'death' || (tState.family === 'family' && tState.tech !== 'adv')) {
          if (tm && tm.inheritance) return tm.inheritance;
          return {
            title: 'Single-sig Hardware Wallet + 2 sauvegardes métal SATONA + Protocole de transmission',
            resilience: 'Résilience : Élevée & transmissible sans friction',
            summary: 'Lorsque la priorité est que vos proches puissent récupérer l’épargne en cas d’imprévu sans être experts techniques, la simplicité fiable bat toujours l’usine à gaz. Un wallet standard BIP39/BIP44 bien documenté évite les pertes accidentelles.',
            rules: [
              'Utilisez un hardware wallet open-source standard (BIP39 24 mots, chemin natif SegWit BIP84) et évitez les schémas trop exotiques.',
              'Gravez votre seed sur laiton massif SATONA (aucun mot en clair) et rangez-la dans un lieu sûr connu de votre personne de confiance uniquement au moment opportun.',
              'Rédigez une lettre d’instructions claire (sans y écrire la seed !) indiquant quel wallet utiliser, où se trouve la pièce SATONA et comment décoder les 11 bits avec la carte fournie.',
              'Testez la procédure de restauration une fois par an (vérification de seed / dry-run) pour être certain qu’aucun détail ne manque.'
            ]
          };
        }

        // Theft priority with mid/high amount -> Single-sig + Passphrase séparée
        if (tState.risk === 'theft' || (tState.amount === 'high' && tState.tech === 'mid')) {
          if (tm && tm.passphrase) return tm.passphrase;
          return {
            title: 'Single-sig Hardware Wallet + Passphrase BIP39 (25e mot) séparée',
            resilience: 'Résilience : Élevée contre le vol physique',
            summary: 'Ajouter une passphrase BIP39 (25e mot) crée un portefeuille caché distinct. Si un cambrioleur trouve votre pièce SATONA, il ne voit qu’un portefeuille leurre contenant une petite somme, tandis que votre épargne principale reste protégée.',
            rules: [
              'Gravez vos 24 mots BIP39 sur votre pièce SATONA et conservez la passphrase sur un support séparé, dans un endroit physiquement distinct.',
              'Ne faites jamais confiance uniquement à votre mémoire : une passphrase oubliée équivaut à une perte définitive des fonds.',
              'Laissez un petit montant réaliste sur le portefeuille de base (sans passphrase) pour détecter immédiatement toute compromission.',
              'Vérifiez que votre passphrase est simple à saisir sur l’écran de votre hardware wallet (évitez les caractères spéciaux ambigus).'
            ]
          };
        }

        // Disaster priority -> Dual-site SATONA
        if (tState.risk === 'disaster' || tState.amount === 'mid') {
          if (tm && tm.dualSite) return tm.dualSite;
          return {
            title: 'Single-sig Hardware Wallet + Sauvegarde SATONA sur deux sites géographiques',
            resilience: 'Résilience : Forte contre incendie, inondation et perte locale',
            summary: 'Un hardware wallet pour signer au quotidien, couplé à une sauvegarde gravée sur laiton massif SATONA (≈ 930 °C, ≈ 100 MPa) et — dès que le montant le justifie — une seconde copie conservée dans un second lieu fiable (famille de confiance ou coffre).',
            rules: [
              'Générez votre seed 24 mots 100 % hors ligne sur le hardware wallet, sans jamais la photographier ni la taper sur un PC.',
              'Poinçonnez chaque mot en binaire 11 bits sur SATONA puis contrôlez chaque ligne avec la somme des poids (1024..1).',
              'Vérifiez votre sauvegarde via la fonction « Recovery Check » (test de récupération) de votre hardware wallet avant d’y envoyer des fonds importants.',
              'Limitez le nombre de copies à 1 ou 2 emplacements réellement maîtrisés pour ne pas élargir inutilement la surface d’exposition.'
            ]
          };
        }

        // Default: Beginner / modest amount / personal loss risk
        if (tm && tm.singleSig) return tm.singleSig;
        return {
          title: 'Single-sig simple : Hardware Wallet + 1 pièce SATONA + Test de restauration',
          resilience: 'Résilience : Optimale pour débuter sans erreur humaine',
          summary: 'Pour un montant modéré ou un profil débutant, le risque n° 1 n’est pas un pirate d’élite mais l’erreur humaine (perte du papier, oubli d’un mot complexe, usine à gaz). Une architecture simple, éprouvée et testée offre le meilleur rapport sécurité/fiabilité.',
          rules: [
            'Évitez les passphrases complexes et le multisig tant que vous n’êtes pas parfaitement à l’aise avec une restauration BIP39 standard.',
            'Remplacez votre feuille de papier par une gravure binaire permanente en laiton massif SATONA, stockée dans un endroit discret chez vous.',
            'Détruisez le brouillon papier une fois la gravure contrôlée et le test de restauration réussi.',
            'Ne saisissez jamais vos 24 mots sur un site web, une application tierce ou à la demande d’un prétendu support technique.'
          ]
        };
      }

      function renderThreat() {
        threat.querySelectorAll('[data-threat-group]').forEach(function (group) {
          var key = group.getAttribute('data-threat-group');
          group.querySelectorAll('[data-threat-val]').forEach(function (btn) {
            var active = tState[key] === btn.getAttribute('data-threat-val');
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
        });

        var plan = computeThreatPlan();
        if (tTitle) tTitle.textContent = plan.title;
        if (tRes) tRes.textContent = plan.resilience;
        if (tSummary) tSummary.textContent = plan.summary;
        if (tRules) {
          tRules.innerHTML = plan.rules.map(function (r) {
            return '<li>' + r + '</li>';
          }).join('');
        }
      }

      threat.querySelectorAll('[data-threat-group]').forEach(function (group) {
        var key = group.getAttribute('data-threat-group');
        group.querySelectorAll('[data-threat-val]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            tState[key] = btn.getAttribute('data-threat-val');
            renderThreat();
          });
        });
      });

      renderThreat();
    }


    // Interactive Lab Palier 6: Laboratoire Trading SATONA (100% local)
    var tLab = document.querySelector('[data-ac-trading-lab]');
    if (tLab) {
      var tabs = Array.prototype.slice.call(tLab.querySelectorAll('[data-tlab-tab]'));
      var panels = Array.prototype.slice.call(tLab.querySelectorAll('[data-tlab-panel]'));
      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var target = tab.getAttribute('data-tlab-tab');
          tabs.forEach(function (t) {
            var active = t === tab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          panels.forEach(function (p) {
            p.classList.toggle('is-active', p.getAttribute('data-tlab-panel') === target);
          });
        });
      });

      // Tab 1: Position Sizing, R:R & Liquidation Calculator
      var inCap = tLab.querySelector('[data-calc-capital]');
      var inRisk = tLab.querySelector('[data-calc-risk]');
      var inEntry = tLab.querySelector('[data-calc-entry]');
      var inSl = tLab.querySelector('[data-calc-sl]');
      var inTp = tLab.querySelector('[data-calc-tp]');
      var riskPills = Array.prototype.slice.call(tLab.querySelectorAll('[data-risk-preset]'));
      var levPills = Array.prototype.slice.call(tLab.querySelectorAll('[data-lev-preset]'));
      var currentLev = 1;

      var elRiskEur = tLab.querySelector('[data-out-risk-eur]');
      var elSlDist = tLab.querySelector('[data-out-sl-dist]');
      var elPosSize = tLab.querySelector('[data-out-pos-size]');
      var elPosUnits = tLab.querySelector('[data-out-pos-units]');
      var elRR = tLab.querySelector('[data-out-rr]');
      var elGain = tLab.querySelector('[data-out-gain]');
      var elWinrate = tLab.querySelector('[data-out-winrate]');
      var elLiq = tLab.querySelector('[data-out-liq]');
      var elLiqSub = tLab.querySelector('[data-out-liq-sub]');
      var elVerdict = tLab.querySelector('[data-out-verdict]');
      var elVerdictTag = tLab.querySelector('[data-out-verdict-tag]');
      var elVerdictText = tLab.querySelector('[data-out-verdict-text]');

      var tl = I18N && I18N.tradingLab;
      function fmtEur(n) {
        if (tl && tl.fmtEur) return tl.fmtEur(n);
        if (!isFinite(n)) return '—';
        return Math.round(n).toLocaleString('fr-FR') + ' €';
      }
      function fmtEurDec(n) {
        if (tl && tl.fmtEurDec) return tl.fmtEurDec(n);
        if (!isFinite(n)) return '—';
        return n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
      }

      function renderCalc() {
        var cap = Math.max(10, parseFloat(inCap && inCap.value) || 0);
        var riskPct = Math.max(0.1, Math.min(100, parseFloat(inRisk && inRisk.value) || 0));
        var entry = Math.max(0.01, parseFloat(inEntry && inEntry.value) || 0);
        var sl = Math.max(0.01, parseFloat(inSl && inSl.value) || 0);
        var tp = Math.max(0.01, parseFloat(inTp && inTp.value) || 0);

        riskPills.forEach(function (b) {
          b.classList.toggle('is-active', Math.abs(parseFloat(b.getAttribute('data-risk-preset')) - riskPct) < 0.01);
        });
        levPills.forEach(function (b) {
          b.classList.toggle('is-active', parseInt(b.getAttribute('data-lev-preset'), 10) === currentLev);
        });

        var isLong = sl < entry;
        var slDiff = Math.abs(entry - sl);
        var tpDiff = isLong ? (tp - entry) : (entry - tp);
        var slDistPct = (slDiff / entry) * 100;
        var riskEur = cap * (riskPct / 100);

        if (slDiff < 0.0001 || tpDiff <= 0) {
          if (elVerdict) elVerdict.className = 'ac-tlab-verdict is-warn';
          if (elVerdictTag) elVerdictTag.textContent = (tl && tl.adjustTag) || 'Paramètres à ajuster';
          if (elVerdictText) elVerdictText.textContent = (tl && tl.adjustMsg) || 'Placez le Stop-Loss et le Take-Profit de part et d’autre du prix d’entrée (ex. pour un achat : SL sous l’entrée, TP au-dessus).';
          if (elRiskEur) elRiskEur.textContent = fmtEurDec(riskEur);
          if (elSlDist) elSlDist.textContent = tl && tl.fmtPct ? tl.fmtPct(slDistPct, 2) : (slDistPct.toFixed(2).replace('.', ',') + ' %');
          if (elPosSize) elPosSize.textContent = '—';
          if (elPosUnits) elPosUnits.textContent = (tl && tl.invalidPos) || 'Position invalide';
          if (elRR) elRR.textContent = '—';
          if (elGain) elGain.textContent = '—';
          if (elWinrate) elWinrate.textContent = '—';
          if (elLiq) elLiq.textContent = currentLev === 1 ? ((tl && tl.noneSpot1) || 'Aucune (Spot ×1)') : '—';
          return;
        }

        var posEur = riskEur / (slDistPct / 100);
        var posUnits = posEur / entry;
        var rr = tpDiff / slDiff;
        var gainEur = riskEur * rr;
        var winRate = (1 / (1 + rr)) * 100;
        var marginReq = posEur / currentLev;

        // Approx liquidation price (95% of 1/lev for maintenance margin)
        var liqDistPct = currentLev > 1 ? (95 / currentLev) : 100;
        var liqPrice = currentLev > 1
          ? (isLong ? entry * (1 - liqDistPct / 100) : entry * (1 + liqDistPct / 100))
          : null;
        var liqBeforeSl = currentLev > 1 && liqDistPct <= slDistPct;

        if (elRiskEur) elRiskEur.textContent = fmtEurDec(riskEur);
        if (elSlDist) elSlDist.textContent = tl && tl.fmtPct ? tl.fmtPct(slDistPct, 2) : (slDistPct.toFixed(2).replace('.', ',') + ' %');
        if (elPosSize) elPosSize.textContent = fmtEur(posEur);
        if (elPosUnits) {
          var marginTxt = currentLev > 1
            ? (tl && tl.marginNote ? tl.marginNote(fmtEur(marginReq)) : ' · marge ≈ ' + fmtEur(marginReq))
            : (posEur > cap ? ((tl && tl.spotCapNote) || ' (plafonné au capital en Spot)') : ((tl && tl.spot1Note) || ' · Spot ×1'));
          elPosUnits.textContent = (tl && tl.unitsLabel ? tl.unitsLabel(posUnits) : posUnits.toFixed(4).replace('.', ',') + ' unité(s)') + marginTxt;
        }
        if (elRR) elRR.textContent = tl && tl.rrFmt ? tl.rrFmt(rr) : (rr.toFixed(2).replace('.', ',') + ' : 1');
        if (elGain) elGain.textContent = '+' + fmtEurDec(gainEur);
        if (elWinrate) elWinrate.textContent = tl && tl.fmtPct ? tl.fmtPct(winRate, 1) : (winRate.toFixed(1).replace('.', ',') + ' %');

        if (elLiq) {
          if (currentLev === 1) {
            elLiq.textContent = (tl && tl.noneSpot) || 'Aucune (Spot)';
            elLiq.className = 'ac-tlab-metric-v is-ok';
            if (elLiqSub) elLiqSub.textContent = (tl && tl.spotNoLiq) || 'En Spot ×1, impossible d’être liquidé par la plateforme.';
          } else {
            elLiq.textContent = fmtEur(Math.max(0, liqPrice));
            elLiq.className = 'ac-tlab-metric-v ' + (liqBeforeSl || currentLev >= 10 ? 'is-danger' : 'is-gold');
            if (elLiqSub) {
              elLiqSub.textContent = liqBeforeSl
                ? (tl && tl.liqBeforeSlAlert ? tl.liqBeforeSlAlert(liqDistPct) : 'ALERTE : liquidation (≈ ' + liqDistPct.toFixed(1).replace('.', ',') + ' %) atteinte AVANT le Stop-Loss !')
                : (tl && tl.liqAtDist ? tl.liqAtDist(liqDistPct, currentLev) : 'À ≈ ' + liqDistPct.toFixed(1).replace('.', ',') + ' % du prix d’entrée (levier ×' + currentLev + ').');
            }
          }
        }

        // Visual verdict
        var vClass = 'ac-tlab-verdict';
        var vTag = (tl && tl.verdictHealthyTag) || 'Discipline saine';
        var vMsg = tl && tl.verdictHealthyMsg ? tl.verdictHealthyMsg(riskPct, rr, winRate) : ('Risque maîtrisé (' + riskPct.toString().replace('.', ',') + ' % du capital), ratio R:R cohérent (' + rr.toFixed(2).replace('.', ',') + ':1) et exposition contrôlée. Il suffit d’avoir raison ' + winRate.toFixed(1).replace('.', ',') + ' % du temps pour être à l’équilibre.');

        if (liqBeforeSl || currentLev >= 10 || riskPct >= 5) {
          vClass = 'ac-tlab-verdict is-danger';
          vTag = liqBeforeSl ? ((tl && tl.verdictLiqTag) || 'Danger critique de liquidation') : ((tl && tl.verdictCritTag) || 'Risque critique — compte en danger');
          vMsg = liqBeforeSl
            ? (tl && tl.verdictLiqMsg ? tl.verdictLiqMsg(currentLev) : 'Avec un levier ×' + currentLev + ', la liquidation survient avant même votre Stop-Loss. Réduisez le levier (idéalement ×1 Spot) ou rapprochez le Stop-Loss.')
            : (tl && tl.verdictCritMsg ? tl.verdictCritMsg(riskPct, currentLev) : 'Risquer ' + riskPct.toString().replace('.', ',') + ' % par trade ou utiliser un levier ×' + currentLev + ' expose le compte à une série perdante destructrice. Les traders disciplinés restent à 0,5–2 % et privilégient le Spot.');
        } else if (riskPct > 2 || rr < 1.5 || currentLev >= 5) {
          vClass = 'ac-tlab-verdict is-warn';
          vTag = (tl && tl.verdictWarnTag) || 'Risque élevé — prudence';
          vMsg = rr < 1.5
            ? (tl && tl.verdictLowRRMsg ? tl.verdictLowRRMsg(rr, winRate) : 'Le ratio R:R (' + rr.toFixed(2).replace('.', ',') + ':1) est inférieur à 1,5:1 : il vous faudra un taux de réussite élevé (' + winRate.toFixed(1).replace('.', ',') + ' %) pour durer.')
            : (tl && tl.verdictAggMsg ? tl.verdictAggMsg(riskPct, currentLev) : 'Exposition agressive (risque ' + riskPct.toString().replace('.', ',') + ' % ou levier ×' + currentLev + '). Vérifiez que ce scénario reste supportable sur 5 pertes d’affilée.');
        }

        if (elVerdict) elVerdict.className = vClass;
        if (elVerdictTag) elVerdictTag.textContent = vTag;
        if (elVerdictText) elVerdictText.textContent = vMsg;
      }

      [inCap, inRisk, inEntry, inSl, inTp].forEach(function (inp) {
        if (inp) inp.addEventListener('input', renderCalc);
      });
      riskPills.forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (inRisk) inRisk.value = btn.getAttribute('data-risk-preset');
          renderCalc();
        });
      });
      levPills.forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentLev = parseInt(btn.getAttribute('data-lev-preset'), 10) || 1;
          renderCalc();
        });
      });
      renderCalc();

      // Tab 2: Candlesticks & Order Book Scenarios
      var SCENARIOS = {
        breakout: {
          title: 'Cassure sur volume (Breakout)',
          timeframe: 'Exemple pédagogique · 4H',
          levelY: 78,
          levelLabel: 'Résistance 82 000 € cassée',
          candles: [
            { o: 79200, h: 80100, l: 78800, c: 79800, v: 26 },
            { o: 79800, h: 80900, l: 79500, c: 80600, v: 32 },
            { o: 80600, h: 81700, l: 80300, c: 81300, v: 38 },
            { o: 81300, h: 81900, l: 80900, c: 81500, v: 30 },
            { o: 81500, h: 82000, l: 81100, c: 81800, v: 42 },
            { o: 81800, h: 83400, l: 81700, c: 83100, v: 88 },
            { o: 83100, h: 83600, l: 82100, c: 82400, v: 46 },
            { o: 82400, h: 84200, l: 82200, c: 83900, v: 74 }
          ],
          asks: [
            { p: '84 150 €', q: '2,40 BTC', w: 58 },
            { p: '84 050 €', q: '1,65 BTC', w: 40 },
            { p: '83 960 €', q: '0,95 BTC', w: 24 }
          ],
          spread: 'Spread : 20 € (0,02 %)',
          bids: [
            { p: '83 940 €', q: '3,80 BTC', w: 86 },
            { p: '83 850 €', q: '4,20 BTC', w: 94 },
            { p: '83 700 €', q: '2,90 BTC', w: 68 }
          ],
          shows: 'Le prix consolide sous 82 000 € puis casse nettement avec une grande bougie haussière et un volume 2× supérieur à la moyenne, suivi d’un retest propre.',
          novice: 'Les débutants achètent souvent trop tard en haut de la bougie verte sans Stop-Loss, ou vendent dans la panique dès le premier léger retest.',
          pro: 'Attendre la clôture au-dessus du niveau ou le retest de l’ancienne résistance devenue support, avec un Stop-Loss clair sous 81 500 € et un risque plafonné à 1 %.'
        },
        rejection: {
          title: 'Rejet sur résistance (Mèche haute)',
          timeframe: 'Exemple pédagogique · Daily',
          levelY: 64,
          levelLabel: 'Résistance majeure 85 000 €',
          candles: [
            { o: 80500, h: 81600, l: 80100, c: 81400, v: 35 },
            { o: 81400, h: 82800, l: 81200, c: 82500, v: 44 },
            { o: 82500, h: 83900, l: 82300, c: 83600, v: 50 },
            { o: 83600, h: 84600, l: 83400, c: 84300, v: 48 },
            { o: 84300, h: 85400, l: 83800, c: 84000, v: 82 },
            { o: 84000, h: 84400, l: 82400, c: 82700, v: 70 },
            { o: 82700, h: 83100, l: 81500, c: 81800, v: 62 },
            { o: 81800, h: 82200, l: 80800, c: 81100, v: 54 }
          ],
          asks: [
            { p: '81 350 €', q: '4,60 BTC', w: 96 },
            { p: '81 240 €', q: '3,90 BTC', w: 82 },
            { p: '81 150 €', q: '3,10 BTC', w: 66 }
          ],
          spread: 'Spread : 30 € (0,04 %)',
          bids: [
            { p: '81 120 €', q: '1,10 BTC', w: 28 },
            { p: '81 020 €', q: '1,40 BTC', w: 34 },
            { p: '80 900 €', q: '1,85 BTC', w: 46 }
          ],
          shows: 'À l’approche de 85 000 €, une longue mèche haute apparaît sur fort volume : les vendeurs absorbent tous les achats et repoussent le prix sous son ouverture.',
          novice: 'Acheter en plein sous la résistance par peur de « rater le train », puis subir la baisse en espérant que ça remonte.',
          pro: 'Ne jamais acheter directement contre une résistance majeure : attendre soit une vraie cassure clôturée, soit un retour sur un support inférieur bien défini.'
        },
        squeeze: {
          title: 'Piège FOMO / Squeeze (Fausse cassure)',
          timeframe: 'Exemple pédagogique · 1H',
          levelY: 72,
          levelLabel: 'Fausse cassure 83 500 €',
          candles: [
            { o: 81800, h: 82400, l: 81500, c: 82100, v: 28 },
            { o: 82100, h: 82900, l: 81900, c: 82700, v: 34 },
            { o: 82700, h: 83300, l: 82500, c: 83100, v: 40 },
            { o: 83100, h: 84600, l: 83000, c: 84400, v: 92 },
            { o: 84400, h: 84700, l: 82200, c: 82400, v: 98 },
            { o: 82400, h: 82700, l: 80600, c: 80900, v: 84 },
            { o: 80900, h: 81400, l: 80200, c: 80600, v: 58 },
            { o: 80600, h: 81200, l: 80300, c: 81000, v: 42 }
          ],
          asks: [
            { p: '81 260 €', q: '3,40 BTC', w: 78 },
            { p: '81 180 €', q: '2,80 BTC', w: 66 },
            { p: '81 090 €', q: '2,25 BTC', w: 54 }
          ],
          spread: 'Spread : 60 € (volatil)',
          bids: [
            { p: '81 030 €', q: '0,90 BTC', w: 22 },
            { p: '80 920 €', q: '1,35 BTC', w: 34 },
            { p: '80 800 €', q: '2,10 BTC', w: 52 }
          ],
          shows: 'Une flambée verticale attire les acheteurs en FOMO avec du levier, puis le prix réintègre violemment sous 83 500 € en déclenchant une cascade de liquidations.',
          novice: 'Sauter sur un ordre Market avec levier ×10 après +3 % en 15 minutes parce que « tout le monde dit que ça explose ».',
          pro: 'Ne jamais chasser une bougie verticale. Laisser le marché digérer, préférer un ordre Limit calme et garder son épargne long terme totalement séparée sur hardware wallet.'
        }
      };

      var scenBtns = Array.prototype.slice.call(tLab.querySelectorAll('[data-scen-btn]'));
      var svgHost = tLab.querySelector('[data-scen-svg]');
      var bookHost = tLab.querySelector('[data-scen-book]');
      var scenTitle = tLab.querySelector('[data-scen-title]');
      var scenTf = tLab.querySelector('[data-scen-tf]');
      var readShows = tLab.querySelector('[data-scen-shows]');
      var readNovice = tLab.querySelector('[data-scen-novice]');
      var readPro = tLab.querySelector('[data-scen-pro]');

      if (tl && tl.scenarios) {
        Object.keys(tl.scenarios).forEach(function (k) {
          if (SCENARIOS[k]) Object.assign(SCENARIOS[k], tl.scenarios[k]);
        });
      }
      function renderScenario(key) {
        var sc = SCENARIOS[key] || SCENARIOS.breakout;
        scenBtns.forEach(function (b) {
          var act = b.getAttribute('data-scen-btn') === key;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-pressed', act ? 'true' : 'false');
        });
        if (scenTitle) scenTitle.textContent = sc.title;
        if (scenTf) scenTf.textContent = sc.timeframe;
        if (readShows) readShows.textContent = sc.shows;
        if (readNovice) readNovice.textContent = sc.novice;
        if (readPro) readPro.textContent = sc.pro;

        if (svgHost) {
          var minP = Infinity;
          var maxP = -Infinity;
          sc.candles.forEach(function (c) {
            if (c.l < minP) minP = c.l;
            if (c.h > maxP) maxP = c.h;
          });
          var pad = (maxP - minP) * 0.12;
          minP -= pad;
          maxP += pad;
          var chartTop = 24;
          var chartBot = 178;
          var volTop = 192;
          var volBot = 236;
          function yOf(p) {
            return chartBot - ((p - minP) / (maxP - minP)) * (chartBot - chartTop);
          }

          var bars = sc.candles.map(function (c, i) {
            var x = 44 + i * 56;
            var up = c.c >= c.o;
            var col = up ? '#6be09d' : '#f07171';
            var yH = yOf(c.h);
            var yL = yOf(c.l);
            var yO = yOf(c.o);
            var yC = yOf(c.c);
            var bodyTop = Math.min(yO, yC);
            var bodyH = Math.max(4, Math.abs(yC - yO));
            var vH = (c.v / 100) * (volBot - volTop);
            return '' +
              '<line x1="' + x + '" y1="' + yH.toFixed(1) + '" x2="' + x + '" y2="' + yL.toFixed(1) + '" stroke="' + col + '" stroke-width="2" />' +
              '<rect x="' + (x - 12) + '" y="' + bodyTop.toFixed(1) + '" width="24" height="' + bodyH.toFixed(1) + '" rx="3" fill="' + col + '" />' +
              '<rect x="' + (x - 11) + '" y="' + (volBot - vH).toFixed(1) + '" width="22" height="' + vH.toFixed(1) + '" rx="2" fill="' + col + '" opacity="0.32" />';
          }).join('');

          svgHost.innerHTML =
            '<svg viewBox="0 0 490 250" role="img" aria-label="' + sc.title + '">' +
            '<g stroke="rgba(255,255,255,0.06)" stroke-width="1">' +
            '<line x1="16" y1="44" x2="474" y2="44"/><line x1="16" y1="96" x2="474" y2="96"/><line x1="16" y1="148" x2="474" y2="148"/><line x1="16" y1="186" x2="474" y2="186"/>' +
            '</g>' +
            '<line x1="16" y1="' + sc.levelY + '" x2="474" y2="' + sc.levelY + '" stroke="#c9a96e" stroke-width="1.4" stroke-dasharray="5 5" />' +
            '<text x="20" y="' + (sc.levelY - 6) + '" fill="#c9a96e" font-family="JetBrains Mono, monospace" font-size="10.5">' + sc.levelLabel + '</text>' +
            bars +
            '<text x="20" y="246" fill="#8b92a1" font-family="JetBrains Mono, monospace" font-size="9.5">VOLUMES</text>' +
            '</svg>';
        }

        if (bookHost) {
          var askHtml = sc.asks.map(function (r) {
            return '<div class="ac-book-row is-ask"><div class="ac-book-bar" style="width:' + r.w + '%"></div><span>' + r.p + '</span><span>' + r.q + '</span></div>';
          }).join('');
          var bidHtml = sc.bids.map(function (r) {
            return '<div class="ac-book-row is-bid"><div class="ac-book-bar" style="width:' + r.w + '%"></div><span>' + r.p + '</span><span>' + r.q + '</span></div>';
          }).join('');
          bookHost.innerHTML =
            '<div class="ac-book-rows">' + askHtml + '</div>' +
            '<div class="ac-book-spread"><span>' + sc.spread + '</span><span>BID / ASK</span></div>' +
            '<div class="ac-book-rows">' + bidHtml + '</div>';
        }
      }

      scenBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          renderScenario(btn.getAttribute('data-scen-btn'));
        });
      });
      renderScenario('breakout');
    }

    // Local SVG Certificate Generator (Palier 6)
    var certSec = document.querySelector('[data-ac-cert]');
    if (certSec) {
      var certInput = certSec.querySelector('[data-cert-name]');
      var certPreviewBtn = certSec.querySelector('[data-cert-preview-btn]');
      var certDownloadBtn = certSec.querySelector('[data-cert-download-btn]');
      var certWrap = certSec.querySelector('[data-cert-preview]');
      var certStatus = certSec.querySelector('[data-cert-status]');
      var certManualPreview = false;

      function escXml(str) {
        return String(str || '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&apos;');
      }

      function buildCertSvg() {
        var st = loadState();
        var stats = computeStats(st);
        var p6Passed = !!(st.exams && st.exams.p6 && st.exams.p6.passed);
        var ci = I18N && I18N.cert;
        var rawName = (certInput && certInput.value.trim()) || (ci && ci.defaultName) || 'Apprenant Souverain';
        var displayName = escXml(rawName.slice(0, 42));
        var rankLabel = p6Passed ? ((ci && ci.rankFinal) || 'Trader averti (N6 · Diplôme final)') : (stats.rank.name + ' (' + stats.rank.code + ')');
        var statusLabel = p6Passed ? ((ci && ci.statusPassed) || 'EXAMEN FINAL PALIER 6 VALIDÉ') : ((ci && ci.statusPreview) || 'APERÇU EN COURS DE PARCOURS');
        var today = new Date().toLocaleDateString(LOCALE, { day: '2-digit', month: 'long', year: 'numeric' });

        return [
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760" width="1200" height="760">',
          '<defs>',
          '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#07080b"/><stop offset="55%" stop-color="#0d1016"/><stop offset="100%" stop-color="#050608"/></linearGradient>',
          '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#9e7f47"/><stop offset="50%" stop-color="#e4c98f"/><stop offset="100%" stop-color="#b69356"/></linearGradient>',
          '<radialGradient id="glow" cx="50%" cy="22%" r="60%"><stop offset="0%" stop-color="#c9a96e" stop-opacity="0.18"/><stop offset="100%" stop-color="#c9a96e" stop-opacity="0"/></radialGradient>',
          '</defs>',
          '<rect width="1200" height="760" fill="url(#bg)"/>',
          '<rect width="1200" height="760" fill="url(#glow)"/>',
          '<rect x="28" y="28" width="1144" height="704" rx="18" fill="none" stroke="url(#gold)" stroke-width="2.2" opacity="0.85"/>',
          '<rect x="44" y="44" width="1112" height="672" rx="12" fill="none" stroke="#c9a96e" stroke-width="0.9" opacity="0.35"/>',
          // Geometric SATONA emblem
          '<g transform="translate(600,118)">',
          '<polygon points="0,-38 33,-19 33,19 0,38 -33,19 -33,-19" fill="none" stroke="url(#gold)" stroke-width="2.6"/>',
          '<circle cx="0" cy="0" r="19" fill="none" stroke="#c9a96e" stroke-width="1.2" opacity="0.65"/>',
          '<circle cx="0" cy="0" r="6" fill="#e4c98f"/>',
          '</g>',
          '<text x="600" y="192" text-anchor="middle" fill="#c9a96e" font-family="JetBrains Mono, monospace" font-size="14" letter-spacing="5">' + ((ci && ci.eyebrow) || 'SATONA ACADEMY · CERTIFICAT DE PARCOURS') + '</text>',
          '<text x="600" y="248" text-anchor="middle" fill="#f5f1e8" font-family="Cormorant Garamond, Georgia, serif" font-size="48" font-weight="600">' + ((ci && ci.title) || 'Certificat de Souveraineté &amp; Marchés') + '</text>',
          '<line x1="390" y1="274" x2="810" y2="274" stroke="url(#gold)" stroke-width="1.2" opacity="0.65"/>',
          '<text x="600" y="324" text-anchor="middle" fill="#9ea6b5" font-family="Plus Jakarta Sans, sans-serif" font-size="17">' + ((ci && ci.awardedTo) || 'Décerné localement à') + '</text>',
          '<text x="600" y="392" text-anchor="middle" fill="#e4c98f" font-family="Cormorant Garamond, Georgia, serif" font-size="56" font-weight="600">' + displayName + '</text>',
          '<text x="600" y="440" text-anchor="middle" fill="#d8d3c8" font-family="Plus Jakarta Sans, sans-serif" font-size="18">' + ((ci && ci.subtitle) || 'Pour son parcours pédagogique en autonomie Bitcoin, sécurité BIP39 et discipline de marché.') + '</text>',
          // Stats boxes
          '<g transform="translate(130,486)">',
          '<rect x="0" y="0" width="290" height="96" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(201,169,110,0.34)"/>',
          '<text x="145" y="34" text-anchor="middle" fill="#8b92a1" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="2">' + ((ci && ci.boxRank) || 'RANG ATTEINT') + '</text>',
          '<text x="145" y="68" text-anchor="middle" fill="#f5f1e8" font-family="Plus Jakarta Sans, sans-serif" font-size="18" font-weight="600">' + escXml(rankLabel) + '</text>',
          '<rect x="325" y="0" width="290" height="96" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(201,169,110,0.34)"/>',
          '<text x="470" y="34" text-anchor="middle" fill="#8b92a1" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="2">' + ((ci && ci.boxLessons) || 'LEÇONS VALIDÉES') + '</text>',
          '<text x="470" y="68" text-anchor="middle" fill="#e4c98f" font-family="JetBrains Mono, monospace" font-size="24" font-weight="600">' + stats.doneCount + ' / ' + TOTAL_LESSONS + '</text>',
          '<rect x="650" y="0" width="290" height="96" rx="12" fill="rgba(255,255,255,0.03)" stroke="rgba(201,169,110,0.34)"/>',
          '<text x="795" y="34" text-anchor="middle" fill="#8b92a1" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="2">' + ((ci && ci.boxXp) || 'EXPÉRIENCE TOTALE') + '</text>',
          '<text x="795" y="68" text-anchor="middle" fill="#f5f1e8" font-family="JetBrains Mono, monospace" font-size="24" font-weight="600">' + stats.xp + ' / ' + MAX_XP + ' XP</text>',
          '</g>',
          // Footer
          '<text x="130" y="646" fill="#8b92a1" font-family="JetBrains Mono, monospace" font-size="13">' + ((ci && ci.issuedDate) || 'DATE D’ÉDITION : ') + escXml(today.toUpperCase()) + '</text>',
          '<text x="600" y="646" text-anchor="middle" fill="' + (p6Passed ? '#9be8bc' : '#c9a96e') + '" font-family="JetBrains Mono, monospace" font-size="13">' + statusLabel + '</text>',
          '<text x="1070" y="646" text-anchor="end" fill="#c9a96e" font-family="JetBrains Mono, monospace" font-size="13">SEED NEVER DIES · SATONA.FR</text>',
          '<text x="600" y="686" text-anchor="middle" fill="#6f7787" font-family="Plus Jakarta Sans, sans-serif" font-size="12">' + ((ci && ci.footerNote) || 'Document strictement éducatif généré 100 % localement dans votre navigateur — aucune donnée transmise.') + '</text>',
          '</svg>'
        ].join('');
      }

      function renderCert(forceShow) {
        var st = loadState();
        var stats = computeStats(st);
        var p6Passed = !!(st.exams && st.exams.p6 && st.exams.p6.passed);
        if (forceShow) certManualPreview = true;
        var shouldShow = p6Passed || certManualPreview;

        if (certStatus) {
          certStatus.classList.toggle('is-unlocked', p6Passed);
          var ci2 = I18N && I18N.cert;
          certStatus.textContent = p6Passed
            ? (ci2 && ci2.statusUnlocked ? ci2.statusUnlocked(stats.xp) : '✓ Examen final validé · Rang « Trader averti » (' + stats.xp + ' XP)')
            : (ci2 && ci2.statusCurrent ? ci2.statusCurrent(stats.rank.name, stats.doneCount, TOTAL_LESSONS, stats.xp) : 'Statut actuel : ' + stats.rank.name + ' · ' + stats.doneCount + ' / ' + TOTAL_LESSONS + ' leçons · ' + stats.xp + ' XP');
        }
        if (certWrap) {
          certWrap.classList.toggle('is-visible', shouldShow);
          if (shouldShow) {
            certWrap.innerHTML = buildCertSvg();
          }
        }
      }

      window.__satonaRefreshCert = function (passed) {
        renderCert(!!passed);
      };

      if (certInput) {
        certInput.addEventListener('input', function () {
          renderCert(false);
        });
      }
      if (certPreviewBtn) {
        certPreviewBtn.addEventListener('click', function () {
          certManualPreview = !certManualPreview;
          certPreviewBtn.textContent = certManualPreview ? ((I18N && I18N.cert && I18N.cert.hidePreview) || 'Masquer l’aperçu') : ((I18N && I18N.cert && I18N.cert.showPreview) || 'Aperçu du certificat');
          renderCert(false);
        });
      }
      if (certDownloadBtn) {
        certDownloadBtn.addEventListener('click', function () {
          var svgStr = buildCertSvg();
          var blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = (I18N && I18N.cert && I18N.cert.filename) || 'certificat-satona-academy.svg';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        });
      }

      renderCert(false);
    }

    syncCourseUI();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHub();
    initCoursePage();
  });
})();
