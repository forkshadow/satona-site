/* ==========================================================================
   SATONA v3 — English (EN) i18n Dictionary (assets/accueil-v3/i18n/en.js)
   Modular dictionary read by v3.js, howitworks.js, product.js, faq-v3.js,
   tools-v3.js & academy-v3.js. Same schema reusable for de.js, it.js, es.js.
   ========================================================================== */
window.SATONA_I18N = {
  lang: 'en',
  locale: 'en-US',

  v3: {
    casesToPunch: function (n) { return n + ' cell' + (n > 1 ? 's' : '') + ' to punch'; },
    pause: '❚❚ Pause',
    play: '▶ Play'
  },

  howitworks: {
    defaultVideoTitle: 'SATONA Video',
    checkComplete: function (done, total) { return done + ' / ' + total + ' · Complete ✓'; },
    checkProgress: function (done, total) { return done + ' / ' + total + ' verified'; },
    wordSvgTitle: function (w, face, ring) { return 'Word #' + w + ' (' + (face === 'recto' ? 'Front' : 'Back') + ' · Ring ' + ring + ')'; },
    selectSlotAria: function (w) { return 'Select word slot ' + w; },
    slotMetaHtml: function (slot, face, ring) { return 'Slot <strong>#' + slot + '</strong> · ' + (face === 'recto' ? 'Front' : 'Back') + ' · Ring ' + ring; },
    punchCount: function (ones, bits) { return ones + ' cell' + (ones > 1 ? 's' : '') + ' to punch · ' + bits; },
    chooseWord: 'Choose a BIP39 word',
    faceCaptionRecto: 'Active side: <strong>FRONT · Words 1 to 12</strong>',
    faceCaptionVerso: 'Active side: <strong>BACK · Words 13 to 24 (Seed Never Dies)</strong>',
    bipCountQuery: function (count) { return count + ' result' + (count > 1 ? 's' : '') + ' out of 2,048 · click to punch'; },
    bipCountAll: '2,048 words displayed (0000 → 2047) · scroll or filter',
    toggleCellAria: function (pos, weight) { return 'Toggle cell ' + pos + ' (weight ' + weight + ')'; }
  },

  product: {
    zones: {
      france: {
        href: 'https://buy.stripe.com/5kQaEX87h0m063F4dL0oM01',
        cta: 'Order in France · €49.90',
        stickyPrice: '€49.90',
        stickyZone: 'France · Free shipping'
      },
      europe: {
        href: 'https://buy.stripe.com/fZuaEX5Z9b0EbnZaC90oM02',
        cta: 'Order in Europe · €62.80',
        stickyPrice: '€62.80',
        stickyZone: 'Europe · €12.90 shipping included'
      }
    }
  },

  faq: {
    collapseAll: 'Collapse all',
    expandAll: 'Expand all',
    noResults: function (q) { return 'No results for "' + q + '"'; },
    resultsFor: function (n, q) { return n + (n > 1 ? ' results' : ' result') + ' for "' + q + '"'; },
    questionsShown: function (n) { return n + (n > 1 ? ' questions shown' : ' question shown'); },
    secReady: function (done, total) { return 'Ready for offline punching (' + done + '/' + total + ')'; },
    secChecked: function (done, total) { return done + ' / ' + total + ' checks completed'; }
  },

  tools: {
    zeroSum: '0 = 0 (no cell punched)',
    casesToMark: function (n) { return n + ' cell' + (n > 1 ? 's' : '') + ' to mark'; },
    casesPunched: function (n) { return n + ' cell' + (n > 1 ? 's' : '') + ' punched'; },
    errEmpty: 'Enter a BIP39 word or an index between 0 and 2047.',
    errSingleWord: 'Enter one BIP39 word at a time (never your full recovery phrase).',
    errIndexRange: 'Index must be between 0 and 2047.',
    errNotInBip39: function (w) { return '"' + w + '" is not in the official English BIP39 wordlist.'; },
    errIntRange: 'Enter a whole number between 0 and 2047.',
    errBits11: 'Enter exactly 11 characters made only of 0 and 1.',
    all: 'All',
    inspect: 'Inspect',
    binaryLink: 'Binary →',
    coinLink: 'Coin →',
    noWordFound: 'No matching word found in the BIP39 wordlist.',
    showingCap: function (cap, total) { return 'Showing ' + cap + ' of ' + total + ' matching words (full list: 2,048 words, 0000 → 2047).'; },
    wordsShown: function (n) { return n + ' word' + (n > 1 ? 's' : '') + ' shown out of 2,048.'; },
    showAllResults: function (n) { return 'Show all results (' + n + ')'; },
    keepTyping: 'Keep typing or select a word from the BIP39 wordlist.',
    toggleBitAria: function (bitNum, weight) { return 'Toggle bit ' + bitNum + ' (weight ' + weight + ')'; },
    dualViewHtml: 'View: <strong>FRONT (1–12) + BACK (13–24)</strong>',
    activeFaceRectoHtml: 'Active side: <strong>FRONT · Words 1 to 12</strong>',
    activeFaceVersoHtml: 'Active side: <strong>BACK · Words 13 to 24</strong>',
    wordSvgTitle: function (w, face, ring) { return 'Word #' + w + ' (' + (face === 'recto' ? 'Front' : 'Back') + ' · Ring ' + ring + ')'; },
    cellSvgTitle: function (w, bitNum, weight) { return 'Word #' + w + ' · Bit ' + bitNum + ' (weight ' + weight + ') — click to toggle'; },
    wordLabel: 'Word',
    emptySlotHtml: function (slot) { return '<small>Word #' + slot + '</small><span style="color:var(--steel)">Empty — enter a word or click a cell</span>'; },
    slotMeta: function (slot, face, ring) { return 'Slot #' + slot + ' · ' + (face === 'recto' ? 'Front' : 'Back') + ' · Ring ' + ring; },
    slotBitAria: function (slot, bitNum, weight) { return 'Word ' + slot + ', bit ' + bitNum + ' (weight ' + weight + ')'; },
    binaryPrefix: 'binary',
    clickCellHint: 'Click any cell (1024 → 1) or directly on the coin to decode live.',
    statsHtml: function (valid, punches) { return '<strong>' + valid + ' / 24</strong> valid words · <strong>' + punches + '</strong> punches'; },
    wordPlaceholder: function (w) { return 'Word ' + w; },
    wordInputAria: function (w) { return 'BIP39 word number ' + w; },
    demo12: '12-word educational example loaded (Front only — public demo words).',
    demo24: '24-word educational example loaded (Front 1–12 + Back 13–24 — public demo words).',
    plateReset: 'Coin reset.'
  },

  academy: {
    ranks: ['Novice', 'Initiate', 'Autonomous', 'Guardian', 'Unalterable', 'Sovereign', 'Seasoned Trader'],

    glossary: {
      inflation: {
        title: 'Inflation',
        def: 'General rise in prices over time. In practice, €100 buys fewer goods today than it did ten years ago.'
      },
      blockchain: {
        title: 'Blockchain',
        def: 'A shared digital ledger verified by thousands of computers worldwide. Once written and confirmed, an entry cannot be erased.'
      },
      bitcoin: {
        title: 'Bitcoin (BTC)',
        def: 'The first cryptocurrency (2009), hard-capped at 21 million units. It lets you send and store value without a bank.'
      },
      satoshi: {
        title: 'Satoshi (sat)',
        def: 'The smallest unit of a bitcoin: 1 BTC = 100,000,000 satoshis. You can buy €10 or €20 of bitcoin without needing a whole BTC.'
      },
      ethereum: {
        title: 'Ethereum (ETH)',
        def: 'A programmable blockchain enabling decentralized financial applications and automated agreements (smart contracts).'
      },
      stablecoin: {
        title: 'Stablecoin',
        def: 'A cryptocurrency designed to track a traditional currency (such as the euro or US dollar, e.g. EURC or USDC) to minimize price swings.'
      },
      volatilite: {
        title: 'Volatility',
        def: 'The size of an asset’s price swings up and down. A volatile asset can gain 10% in a week — or lose just as much.'
      },
      liquidite: {
        title: 'Liquidity',
        def: 'How easily an asset can be bought or sold quickly without sharply moving its market price.'
      },
      dca: {
        title: 'DCA (Dollar-Cost Averaging)',
        def: 'Buying a fixed small amount at regular intervals (e.g. €25 per month) to smooth your average entry price instead of trying to time the market.'
      },
      spread: {
        title: 'Spread',
        def: 'The gap between the price a platform quotes you and the true market price. This is often where "zero-commission" apps hide their fees.'
      },
      wallet: {
        title: 'Wallet',
        def: 'An app or dedicated device that holds your private keys and signs your transactions. Your bitcoins always stay on the blockchain.'
      },
      seed: {
        title: 'Seed phrase (recovery phrase)',
        def: 'A sequence of 12 or 24 words (BIP39 standard) that restores full access to your wallet if your phone or hardware device is lost or broken.'
      },
      mica: {
        title: 'MiCA / Regulated Exchanges',
        def: 'The European regulatory framework (MiCA, alongside national registrations such as PSAN in France) governing licensed crypto platforms in Europe.'
      },
      frais: {
        title: 'Network fees',
        def: 'A small fee paid to the participants who secure the blockchain to validate and include your transaction in a block.'
      },
      hash: {
        title: 'Hash (SHA-256 fingerprint)',
        def: 'A unique 64-character digital fingerprint computed from a block of data. Changing a single letter transforms the entire hash: the avalanche effect.'
      },
      noeud: {
        title: 'Node',
        def: 'A computer running Bitcoin software to independently verify every transaction and block against protocol rules, without trusting anyone.'
      },
      minage: {
        title: 'Mining & Miners',
        def: 'The process of bundling transactions into candidate blocks and proving computational work (Proof of Work) to propose them to the blockchain.'
      },
      'preuve-de-travail': {
        title: 'Proof of Work',
        def: 'A mechanism requiring miners to expend real, costly computing effort to seal each block, making rewriting history economically prohibitive.'
      },
      'cle-privee': {
        title: 'Private key',
        def: 'A cryptographic secret that generates the signature authorizing a spend. It must never be shared or typed onto a website.'
      },
      'cle-publique': {
        title: 'Public key',
        def: 'A key mathematically derived from your private key (one-way). It verifies your signatures and generates your receiving addresses.'
      },
      adresse: {
        title: 'Bitcoin address',
        def: 'A public identifier (like an IBAN) that you can safely share to receive bitcoin. Knowing an address never lets anyone spend its funds.'
      },
      signature: {
        title: 'Digital signature',
        def: 'A cryptographic proof created by your private key to authorize a transaction without ever revealing that private key to the network.'
      },
      utxo: {
        title: 'UTXO (Unspent Transaction Output)',
        def: 'Bitcoin does not use bank-style balances; it tracks discrete digital "coins" from previous transactions that your wallet combines when you spend.'
      },
      mempool: {
        title: 'Mempool (waiting room)',
        def: 'The memory pool where valid broadcast Bitcoin transactions wait until a miner includes them in a confirmed block.'
      },
      exchange: {
        title: 'Exchange',
        def: 'A company (e.g. Kraken, Coinbase, Coinhouse) where you buy or sell crypto for fiat. While your funds stay there, the exchange holds the keys.'
      },
      custodial: {
        title: 'Custodial',
        def: 'A service where a third party (exchange, bank, or app) holds your private keys for you. Convenient to start, but you depend on that intermediary.'
      },
      'non-custodial': {
        title: 'Non-custodial (self-custody)',
        def: 'A personal wallet where only you control your private keys and seed phrase. No company can freeze or block your funds.'
      },
      'hot-wallet': {
        title: 'Hot wallet',
        def: 'A software wallet (mobile or desktop) connected to the Internet. Handy for small everyday amounts, but more exposed to malware than a hardware wallet.'
      },
      'cold-storage': {
        title: 'Cold storage',
        def: 'Keeping private keys completely offline (hardware wallet + physical metal backup), out of reach of remote attackers.'
      },
      'hardware-wallet': {
        title: 'Hardware wallet',
        def: 'A small dedicated electronic device (e.g. Ledger, Trezor, BitBox02) that keeps your private keys isolated offline and signs transactions securely.'
      },
      entropie: {
        title: 'Cryptographic entropy',
        def: 'Pure randomness used to generate a seed phrase: 128 bits for 12 words, 256 bits for 24 words. True unpredictable randomness makes guessing impossible.'
      },
      bip39: {
        title: 'BIP39 standard',
        def: 'Bitcoin Improvement Proposal 39: the open standard converting random bits into 12 or 24 words from an official list of 2,048 English words.'
      },
      checksum: {
        title: 'Checksum',
        def: 'A 4-bit (12 words) or 8-bit (24 words) SHA-256 fingerprint embedded in the final word of a BIP39 seed so wallets instantly catch typos or wrong order.'
      },
      binaire: {
        title: '11-bit binary encoding',
        def: 'Representing any BIP39 index (0 to 2,047) with 11 bits weighted 1024 down to 1 (2¹¹ = 2,048). This is the exact principle used on the SATONA coin: every 1 bit is punched.'
      },
      laiton: {
        title: 'Solid brass (SATONA)',
        def: 'A dense, corrosion-resistant metal alloy (SATONA coin Ø 40 mm × 3 mm, 31 g, melting point ≈ 930 °C, crush resistance ≈ 100 MPa).'
      },
      phishing: {
        title: 'Phishing',
        def: 'A scam imitating a website, email, or fake support agent to steal your seed phrase. No legitimate support team will ever ask for your 12 or 24 words.'
      },
      passphrase: {
        title: 'BIP39 Passphrase ("25th word")',
        def: 'An optional secret string combined with your seed phrase to derive a completely separate hidden wallet. Strong against physical theft, fatal if forgotten.'
      },
      bip32: {
        title: 'BIP32 (HD wallet)',
        def: 'Hierarchical Deterministic derivation standard: one single seed phrase deterministically generates a tree of billions of keys and addresses.'
      },
      bip44: {
        title: 'BIP44 / Derivation path',
        def: 'An account indexing convention (e.g. m/84\'/0\'/0\'/0/0 for Bitcoin Native SegWit) allowing different wallets to recover the exact same addresses from one seed.'
      },
      multisig: {
        title: 'Multisig (multi-signature)',
        def: 'An architecture requiring M signatures out of N keys (e.g. 2-of-3) to spend funds. Eliminates single points of failure: one lost or stolen key cannot compromise your savings.'
      },
      xpub: {
        title: 'Extended public key (xpub / zpub)',
        def: 'A derived key that generates new receiving addresses and tracks your balance in watch-only mode without ever being able to sign a spend.'
      },
      menace: {
        title: 'Threat model',
        def: 'A practical assessment of the real risks facing your savings (human error, fire, theft, incapacity) so you tailor security without over-engineering.'
      },
      slippage: {
        title: 'Slippage',
        def: 'The gap between your expected price when placing a Market order and the actual fill price when the order book lacks depth.'
      },
      'stop-loss': {
        title: 'Stop-Loss',
        def: 'An automated order that closes a position if price hits a predefined loss threshold, protecting your remaining capital.'
      },
      'take-profit': {
        title: 'Take-Profit',
        def: 'An automated order that sells all or part of a position once price reaches the target gain set in your trading plan.'
      },
      'ratio-rr': {
        title: 'Risk / Reward Ratio (R:R)',
        def: 'The ratio between target profit and maximum accepted loss on a trade. A 2:1 R:R means targeting €2 of profit for every €1 risked.'
      },
      drawdown: {
        title: 'Drawdown',
        def: 'The percentage drop of a portfolio from its peak to its trough. After a -50% drawdown, you need a +100% gain just to break even.'
      },
      halving: {
        title: 'Bitcoin Halving',
        def: 'The programmed 50% reduction in miner block rewards every 210,000 blocks (roughly every 4 years), permanently slowing new bitcoin issuance.'
      },
      'effet-de-levier': {
        title: 'Leverage',
        def: 'Borrowing capital from an exchange to open a position larger than your margin (e.g. ×5, ×10). It magnifies potential gains — and sharply accelerates losses and liquidation.'
      },
      liquidation: {
        title: 'Liquidation',
        def: 'Forced automatic closure of a leveraged position by the exchange when losses approach posted margin, wiping out nearly all of that margin.'
      },
      chandelier: {
        title: 'Japanese candlestick',
        def: 'A chart representation of one timeframe showing four key prices: open and close (body), plus high and low (wicks).'
      },
      'carnet-ordres': {
        title: 'Order Book',
        def: 'The live list of pending buy orders (Bid) and sell orders (Ask) on a market, sorted by price level and volume.'
      },
      'maker-taker': {
        title: 'Maker / Taker',
        def: 'A Maker adds liquidity to the book with a Limit order (typically lower fees); a Taker removes existing liquidity with a Market order (higher fees).'
      }
    },

    hub: {
      lessonsUnit: 'lessons',
      reviewPalier: function (pNum) { return 'Review Tier ' + pNum; },
      continuePalier: function (pNum, done, total) { return 'Continue Tier ' + pNum + ' (' + done + '/' + total + ')'; },
      confirmReset: 'Confirm reset?',
      reset: 'Reset',
      lessonsFound: function (n) { return n + (n > 1 ? ' lessons found' : ' lesson found'); },
      noLessonFound: function (q) { return 'No lesson matches "' + q + '". Try "bitcoin", "wallet", "seed", or "trading".'; },
      available: 'Available',
      comingSoon: 'Coming soon'
    },

    course: {
      lessonDone: '✓ Lesson completed (+50 XP)',
      markLessonDone: 'Mark lesson as completed (+50 XP)',
      scorePrefix: 'Score: ',
      defaultOk: 'Correct answer!',
      defaultErr: 'Not quite.',
      examUnanswered: function (rem, total) { return '<strong>' + rem + ' unanswered question' + (rem > 1 ? 's' : '') + ' remaining.</strong> Select an answer for all ' + total + ' questions before submitting.'; },
      examPassHeader: function (score, total) { return 'Exam passed · ' + score + ' / ' + total + ' · +150 XP'; },
      examPassTitle: function (rank) { return 'Congratulations! You unlocked the "' + rank + '" rank.'; },
      examFailScore: function (score, total, minPass) { return 'Score: ' + score + ' / ' + total + ' (' + minPass + '/' + total + ' required)'; },
      examFailBody: 'Review the explanations shown beneath each question and try again right away — understanding matters more than memorization.',
      examMeta: {
        p0: {
          rank: 'Initiate',
          summary: 'You now master the foundations of digital money, the major crypto families, volatility, and the pitfalls to avoid on a first purchase.',
          nextHref: 'test-academy-palier-1-v3.html',
          nextLabel: 'Continue to Tier 1 — Bitcoin →',
          altHref: 'test-academy-v3.html',
          altLabel: 'View my rank on the Hub'
        },
        p1: {
          rank: 'Autonomous',
          summary: 'You understand how Bitcoin works under the hood: SHA-256 chained blocks, nodes and miners, cryptographic keys, and a transaction’s full lifecycle.',
          nextHref: 'test-academy-palier-2-v3.html',
          nextLabel: 'Continue to Tier 2 — Wallets →',
          altHref: 'test-academy-v3.html',
          altLabel: 'View my rank on the Hub'
        },
        p2: {
          rank: 'Guardian',
          summary: 'You know exactly where your bitcoins live, why holding your keys is decisive, and how a hardware wallet protects your signatures offline.',
          nextHref: 'test-academy-palier-3-v3.html',
          nextLabel: 'Continue to Tier 3 — Seed & BIP39 →',
          altHref: 'test-academy-v3.html',
          altLabel: 'View my rank on the Hub'
        },
        p3: {
          rank: 'Unalterable',
          summary: 'You master the BIP39 standard end to end: 128/256-bit entropy, the 2,048-word list, 11-bit binary encoding, checksums, and offline recovery.',
          nextHref: 'test-academy-palier-4-v3.html',
          nextLabel: 'Continue to Tier 4 — Protecting Your Crypto →',
          altHref: 'test-visualizer-v3.html',
          altLabel: 'Try the 24-Word Visualizer'
        },
        p4: {
          rank: 'Sovereign',
          summary: 'You know how to protect your backup against fire, water, time, and phishing, and how to organize discreet, resilient physical storage.',
          nextHref: 'test-academy-palier-5-v3.html',
          nextLabel: 'Continue to Tier 5 — Sovereignty & Architecture →',
          altHref: 'test-product-v3.html',
          altLabel: 'Explore the SATONA Kit'
        },
        p5: {
          rank: 'Seasoned Trader',
          summary: 'You master advanced sovereignty architectures: passphrases, BIP32/BIP44, 2-of-3 multisig, inheritance protocols, and tailored threat modeling.',
          nextHref: 'test-academy-palier-6-v3.html',
          nextLabel: 'Continue to Tier 6 — Markets & Trading →',
          altHref: 'test-security-v3.html',
          altLabel: 'Review the Security Checklist'
        },
        p6: {
          rank: 'Seasoned Trader',
          summary: 'Full curriculum mastered! You can read an order book and candlestick chart, size a position with discipline, avoid leverage traps, and keep long-term savings offline on a hardware wallet + SATONA.',
          nextHref: '#certificat-satona',
          nextLabel: 'Generate my SATONA Certificate →',
          altHref: 'test-academy-v3.html',
          altLabel: 'View my progress on the Hub'
        }
      }
    },

    simP0: {
      fmtEur: function (n) { return '€' + n.toFixed(2); },
      fmtAmt: function (n) { return '€' + n; },
      pctOfDeposit: function (pct) { return pct.toFixed(1) + '% of your deposit'; },
      vsDeposit: function (diff, fmt) { return (diff >= 0 ? '+' : '-') + fmt(Math.abs(diff)) + ' vs. deposit'; },
      app: {
        sovLabel: 'Low (app custody)',
        sovSub: 'You hold an IOU, not your keys',
        takeaway: function (amount) { return '"0% commission" apps almost always charge a hidden spread of around 2.5% to 4%. On €' + amount + ', you start in the red before the market even moves, and your funds remain with the intermediary.'; }
      },
      dca: {
        sovLabel: 'Intermediate',
        sovSub: 'Controlled fees, ideal to begin',
        takeaway: function () { return 'A recurring buy (DCA) on a regulated European exchange keeps fees around 0.5% and removes emotional timing. Once your savings grow meaningful, the next step is moving to your own wallet.'; }
      },
      self: {
        sovLabel: 'Full (self-custody)',
        sovSub: 'Your keys, your sovereignty',
        takeaway: function (amount) {
          return amount < 100
            ? 'Sovereignty is complete, but on a small amount (€' + amount + '), fixed network withdrawal fees (~€1.50) take a larger percentage share. Tip: batch a few DCA purchases before withdrawing in one transfer to your personal wallet.'
            : 'From €' + amount + ' upward, fixed network fees (~€1.50) become reasonable in percentage terms and you enjoy full sovereignty: your bitcoins no longer depend on any platform.';
        }
      }
    },

    simChain: {
      defaults: [
        'Alice sends 0.25 BTC to Bob',
        'Bob sends 0.10 BTC to Claire',
        'Claire pays 0.04 BTC to SATONA Workshop'
      ],
      tamperValue: 'Alice sends 2.50 BTC to Bob',
      validPill: 'Valid chain',
      tamperedPill: 'Tampered block',
      cascadePill: 'Broken in cascade',
      statusBroken: function (blockNum) { return 'Chain broken / tampered — instant detection from Block #' + blockNum; },
      statusValid: 'Valid chain · 3 blocks sealed and verified by SHA-256',
      explainValid: '<strong>Intact chain:</strong> each block includes the previous block’s SHA-256 hash in its own calculation. Try editing a single digit or letter in <strong>Block #1</strong> (for example changing 0.25 to 0.26) to watch the domino effect.',
      explainBroken: function (blockNum) { return '<strong>Cryptographic domino effect detected!</strong> Editing Block #' + blockNum + ' completely changed its SHA-256 fingerprint. Because the next block depends on that fingerprint, the entire rest of the chain becomes instantly invalid to Bitcoin nodes.'; }
    },

    walletWiz: {
      hybridTrade: {
        title: 'Hybrid architecture: liquid pocket (10–20%) + Hardware Wallet & SATONA coin (80–90%)',
        sov: 'Sovereignty: Maximum on core savings',
        summary: 'With significant capital and regular activity, never mix your trading pocket with your long-term savings. Keep only what you actively need on a regulated exchange, and lock the core of your wealth offline on a hardware wallet backed up on solid brass.',
        rules: [
          'Never leave more than 10–20% of your holdings on an exchange, however reputable.',
          'Generate your seed phrase offline on your hardware wallet and punch it onto a SATONA metal coin (never in a photo or cloud folder).',
          'Always verify the receiving address and amount on your hardware wallet’s physical screen before every transfer.'
        ]
      },
      coldStorage: {
        title: 'Offline Hardware Wallet + SATONA solid brass physical backup',
        sov: 'Sovereignty: Maximum (Cold Storage)',
        summary: 'Your priority is long-term protection. A hardware wallet (Ledger, Trezor, BitBox02…) isolates your private keys from the Internet, while 11-bit BIP39 punching on SATONA brass protects your seed phrase against fire, water, and decay for decades.',
        rules: [
          'Buy your hardware wallet only from the manufacturer’s official store — never second-hand.',
          'Treat the device as replaceable and the seed phrase as irreplaceable: test receiving a small amount before moving major savings.',
          'Store your SATONA coin in a discreet, secure location and never type your 24 words on a computer keyboard.'
        ]
      },
      mobileStarter: {
        title: 'Reputable non-custodial mobile wallet (e.g. BlueWallet / Green) — gradual learning',
        sov: 'Sovereignty: High (mobile self-custody)',
        summary: 'Under €200 and looking for frictionless onboarding, you do not need dedicated hardware right away. A solid non-custodial mobile wallet teaches you to control your keys and seed phrase today with limited financial exposure.',
        rules: [
          'Write down your 12 or 24 words offline on paper immediately (never take a screenshot).',
          'Enable biometric lock and a dedicated PIN on your phone.',
          'Once your savings exceed a few hundred euros, upgrade to a hardware wallet + metal backup.'
        ]
      },
      twoPockets: {
        title: 'Two-pocket split: Regulated exchange (MiCA) for orders + Personal wallet to lock in gains',
        sov: 'Sovereignty: Controlled hybrid',
        summary: 'For frequent buying and selling with moderate amounts, a regulated exchange avoids paying network fees on every move. Make it a habit, however, to sweep gains regularly to your own non-custodial wallet.',
        rules: [
          'Enable strong 2FA (TOTP authenticator app or hardware security key — never SMS alone) on your exchange.',
          'Set an automatic withdrawal threshold (e.g. sweep to your personal wallet every €500 accumulated).',
          'Remember the golden rule: while funds sit on an exchange, the exchange holds the keys.'
        ]
      },
      dcaProgressive: {
        title: 'Progressive DCA savings: Non-custodial wallet today → Hardware Wallet + SATONA once threshold reached',
        sov: 'Sovereignty: High & scalable',
        summary: 'An ideal balance of simplicity and autonomy: buy calmly on a schedule, consolidate your bitcoin onto a wallet whose keys only you control, then move to cold storage (hardware wallet + brass coin) as soon as the amount truly matters to you.',
        rules: [
          'Batch exchange withdrawals (e.g. quarterly) to minimize network fees and keep clean UTXOs.',
          'Never share your seed phrase: no legitimate support agent will ever ask for it.',
          'As soon as your holdings justify it, move to a hardware wallet backed up on SATONA solid brass.'
        ]
      }
    },

    lab11: {
      zeroExpr: '0 (no cell punched)',
      sumHtml: function (expr, padIdx, word, count) {
        return 'Binary breakdown: <code>' + expr + '</code> → index <code>#' + padIdx + '</code> → BIP39 word <strong>' + word + '</strong> (' + count + ' punch strike' + (count > 1 ? 's' : '') + ' on the SATONA coin).';
      },
      indexRangeErr: 'BIP39 index must be between 0 and 2047.',
      prefixMatch: function (word, padIdx) { return 'First 4 letters matched → "' + word + '" (#' + padIdx + ').'; },
      notFoundErr: 'Word not found in the official BIP39 wordlist (2,048 English words).'
    },

    crashTest: {
      fire: {
        title: 'Scenario: House fire (~600 to 800 °C)',
        desc: 'A residential fire commonly reaches 600 to 800 °C within minutes. Any flammable or plastic medium is gone before firefighters arrive.',
        cards: [
          { name: 'Paper / Notebook', status: 'fail', badge: 'Destroyed', text: 'Paper ignites around ~233 °C. Within seconds, all 24 words turn into unreadable ash.' },
          { name: 'USB Drive / SSD', status: 'fail', badge: 'Destroyed', text: 'The plastic casing melts and flash memory cells fail permanently well below 200 °C.' },
          { name: 'Cloud / Phone Photo', status: 'warn', badge: 'Compromised', text: 'The file survives on remote servers, but keeping it online exposes your seed permanently to hackers.' },
          { name: 'SATONA Solid Brass', status: 'ok', badge: 'Survives', isSatona: true, text: 'Melting point ≈ 930 °C, 3 mm thick (31 g). Conical punch marks struck deep into the metal remain legible after cooling.' }
        ]
      },
      water: {
        title: 'Scenario: Flood, water damage, or damp basement',
        desc: 'Water, mud, prolonged humidity, and mold silently ruin fragile storage media over months.',
        cards: [
          { name: 'Paper / Notebook', status: 'fail', badge: 'Destroyed', text: 'Ink bleeds, paper pulp tears or molds. A partially illegible seed becomes unusable.' },
          { name: 'USB Drive / SSD', status: 'fail', badge: 'Destroyed', text: 'Rapid connector oxidation and internal short circuits kill the electronics.' },
          { name: 'Cloud / Phone Photo', status: 'warn', badge: 'Compromised', text: 'Unaffected by water at home, yet permanently exposed to account takeover, iCloud/Google sync, and breaches.' },
          { name: 'SATONA Solid Brass', status: 'ok', badge: 'Survives', isSatona: true, text: 'Dense alloy, naturally corrosion-resistant, with zero ink and zero electronics. A simple rinse is all it needs.' }
        ]
      },
      crush: {
        title: 'Scenario: Crushing, structural collapse, or heavy impact',
        desc: 'A fallen piece of heavy furniture, partial collapse, or rough move subjects the backup to severe mechanical force.',
        cards: [
          { name: 'Paper / Notebook', status: 'warn', badge: 'Fragile', text: 'Survives static weight but tears easily under damp rubble or abrasion.' },
          { name: 'USB Drive / SSD', status: 'fail', badge: 'Destroyed', text: 'Internal circuit boards and solder joints snap cleanly under impact or crushing.' },
          { name: 'Cloud / Phone Photo', status: 'warn', badge: 'Compromised', text: 'The phone shatters while the cloud keeps the file — at the cost of permanent Internet exposure.' },
          { name: 'SATONA Solid Brass', status: 'ok', badge: 'Survives', isSatona: true, text: 'Crush resistance ≈ 100 MPa (solid Ø 40 mm × 3 mm coin). Deeply punched marks stay completely intact.' }
        ]
      },
      time: {
        title: 'Scenario: Long-term storage (10 to 20 years untouched)',
        desc: 'Bitcoin savings are meant for decades. The silent enemy is slow material degradation.',
        cards: [
          { name: 'Paper / Notebook', status: 'warn', badge: 'Degraded', text: 'Yellowing, ink fading from light or humidity, and brittle paper over the years.' },
          { name: 'USB Drive / SSD', status: 'fail', badge: 'Destroyed', text: 'Unpowered flash memory gradually loses its electrical charge (bit rot) after a few years.' },
          { name: 'Cloud / Phone Photo', status: 'fail', badge: 'Risky', text: 'Service shutdown, lost account access, plan changes, or breaches over a decade: total third-party dependence.' },
          { name: 'SATONA Solid Brass', status: 'ok', badge: 'Survives', isSatona: true, text: 'Zero battery, zero electronics, zero subscription. Brass coins remain legible across centuries.' }
        ]
      },
      hack: {
        title: 'Scenario: Remote hack, malware, or phishing',
        desc: 'Malware scans your PC or smartphone, or an attacker compromises your email or cloud account.',
        cards: [
          { name: 'Paper / Notebook', status: 'ok', badge: 'Offline', text: 'Out of reach of remote attackers — provided it was never photographed or typed on any website.' },
          { name: 'USB Drive / SSD', status: 'fail', badge: 'Compromised', text: 'The moment the drive is plugged into an infected computer, malware can read and exfiltrate the file in milliseconds.' },
          { name: 'Cloud / Phone Photo', status: 'fail', badge: 'Compromised', text: 'Target #1 for attackers: automated scripts scan photo galleries (OCR) and cloud drives for BIP39 words.' },
          { name: 'SATONA Solid Brass', status: 'ok', badge: 'Invulnerable', isSatona: true, text: '100% offline and air-gapped by nature: no chip, no USB port, no wireless signal. Impossible to hack remotely.' }
        ]
      },
      theft: {
        title: 'Scenario: Physical snooping or opportunistic burglary',
        desc: 'A stranger or visitor stumbles upon your hiding spot during a quick visit.',
        cards: [
          { name: 'Paper / Notebook', status: 'fail', badge: 'Compromised', text: '24 English words lined up on paper are instantly recognizable and can be photographed in two seconds.' },
          { name: 'USB Drive / SSD', status: 'warn', badge: 'Exposed', text: 'An unencrypted file is readable immediately; an encrypted file adds the risk of forgetting the password.' },
          { name: 'Cloud / Phone Photo', status: 'fail', badge: 'Compromised', text: 'An unlocked phone or synced backup hands over plaintext words immediately.' },
          { name: 'SATONA Solid Brass', status: 'ok', badge: 'Discreet', isSatona: true, text: 'Ø 40 mm collectible coin format with zero plaintext words: 11-bit binary dots do not catch a hurried burglar’s eye.' }
        ]
      }
    },

    threatModel: {
      multisig: {
        title: 'Geographically distributed 2-of-3 Multisig architecture',
        resilience: 'Resilience: Very high (no single point of failure)',
        summary: 'For substantial wealth facing elevated theft or disaster risk, a 2-of-3 quorum (three separate keys across at least two hardware manufacturers, stored in 3 distinct locations) ensures no single theft or disaster compromises your funds.',
        rules: function (isSolo) {
          return [
            'Store each 24-word seed on its own SATONA metal coin across 3 independent geographic locations.',
            'Always keep a copy of the output descriptor / xpubs alongside each backup: without it, 2 keys alone cannot easily reconstruct the vault.',
            'Run a full recovery test with a small amount before moving primary capital.',
            isSolo
              ? 'Schedule an annual audit of all 3 locations and your multisig descriptor.'
              : 'Write a clear guide for your heirs explaining where to find 2 keys + the descriptor, without exposing the seeds during your lifetime.'
          ];
        }
      },
      inheritance: {
        title: 'Single-sig Hardware Wallet + 2 SATONA metal backups + Inheritance protocol',
        resilience: 'Resilience: High & frictionless to pass on',
        summary: 'When the priority is allowing non-technical loved ones to recover savings if anything happens to you, reliable simplicity always beats complexity. A well-documented standard BIP39/BIP44 wallet prevents accidental loss.',
        rules: [
          'Use a standard open-source hardware wallet (24-word BIP39, Native SegWit BIP84 path) and avoid exotic schemes.',
          'Punch your seed onto SATONA solid brass (no plaintext words) and store it safely where your trusted person can access it only when needed.',
          'Write a clear letter of instructions (never writing the seed inside!) naming the wallet to use, where the SATONA coin is kept, and how to decode the 11 bits with the included card.',
          'Test the recovery procedure once a year (seed verification / dry-run) to be sure nothing is missing.'
        ]
      },
      passphrase: {
        title: 'Single-sig Hardware Wallet + Separate BIP39 Passphrase (25th word)',
        resilience: 'Resilience: High against physical theft',
        summary: 'Adding a BIP39 passphrase ("25th word") creates a separate hidden wallet. If a burglar finds your SATONA coin, they only see a decoy wallet with a small balance while your main savings stay protected.',
        rules: [
          'Punch your 24 BIP39 words onto your SATONA coin and store the passphrase on a separate medium in a physically distinct location.',
          'Never rely on memory alone: a forgotten passphrase means permanent loss of funds.',
          'Keep a small, realistic balance on the base wallet (without passphrase) as a canary to detect compromise immediately.',
          'Ensure your passphrase is easy to enter on your hardware wallet screen (avoid ambiguous special characters).'
        ]
      },
      dualSite: {
        title: 'Single-sig Hardware Wallet + SATONA backup across two geographic sites',
        resilience: 'Resilience: Strong against fire, flood, and local loss',
        summary: 'A hardware wallet for everyday signing, paired with a backup punched into SATONA solid brass (≈ 930 °C, ≈ 100 MPa) and — once the amount justifies it — a second copy stored in another trusted location (trusted family or safe deposit box).',
        rules: [
          'Generate your 24-word seed 100% offline on the hardware wallet — never photograph it or type it on a PC.',
          'Punch each word in 11-bit binary on SATONA, then double-check every row using the weight sum (1024..1).',
          'Verify your backup via your hardware wallet’s "Recovery Check" feature before sending substantial funds.',
          'Limit copies to 1 or 2 genuinely controlled locations so you do not unnecessarily widen your exposure surface.'
        ]
      },
      singleSig: {
        title: 'Clean Single-sig: Hardware Wallet + 1 SATONA coin + Recovery test',
        resilience: 'Resilience: Optimal to start with zero human error',
        summary: 'For a moderate amount or beginner profile, the #1 risk is not an elite hacker — it is human error (losing paper, forgetting a complex word, over-engineered setups). A clean, proven, tested architecture gives the best security-to-reliability ratio.',
        rules: [
          'Avoid complex passphrases and multisig until you are completely comfortable with standard BIP39 recovery.',
          'Replace your paper sheet with permanent 11-bit binary punching on SATONA solid brass, stored discreetly at home.',
          'Destroy the paper draft once the punching is verified and the recovery check succeeds.',
          'Never enter your 24 words on a website, third-party app, or at the request of a supposed support agent.'
        ]
      }
    },

    tradingLab: {
      fmtEur: function (n) { return isFinite(n) ? '€' + Math.round(n).toLocaleString('en-US') : '—'; },
      fmtEurDec: function (n) { return isFinite(n) ? '€' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—'; },
      fmtPct: function (n, dec) { return n.toFixed(dec) + '%'; },
      adjustTag: 'Adjust parameters',
      adjustMsg: 'Place the Stop-Loss and Take-Profit on opposite sides of the entry price (e.g. for a long: SL below entry, TP above).',
      invalidPos: 'Invalid position',
      noneSpot1: 'None (Spot ×1)',
      noneSpot: 'None (Spot)',
      spotNoLiq: 'In Spot ×1, the exchange cannot liquidate your position.',
      marginNote: function (m) { return ' · margin ≈ ' + m; },
      spotCapNote: ' (capped at capital in Spot)',
      spot1Note: ' · Spot ×1',
      unitsLabel: function (u) { return u.toFixed(4) + ' unit(s)'; },
      rrFmt: function (rr) { return rr.toFixed(2) + ' : 1'; },
      liqBeforeSlAlert: function (pct) { return 'ALERT: liquidation (≈ ' + pct.toFixed(1) + '%) hits BEFORE your Stop-Loss!'; },
      liqAtDist: function (pct, lev) { return 'At ≈ ' + pct.toFixed(1) + '% from entry price (×' + lev + ' leverage).'; },
      verdictHealthyTag: 'Sound discipline',
      verdictHealthyMsg: function (riskPct, rr, wr) { return 'Controlled risk (' + riskPct + '% of capital), solid R:R (' + rr.toFixed(2) + ':1), and measured exposure. You only need to be right ' + wr.toFixed(1) + '% of the time to break even.'; },
      verdictLiqTag: 'Critical liquidation danger',
      verdictCritTag: 'Critical risk — account in danger',
      verdictLiqMsg: function (lev) { return 'At ×' + lev + ' leverage, liquidation triggers before your Stop-Loss is even reached. Lower leverage (ideally ×1 Spot) or tighten your Stop-Loss.'; },
      verdictCritMsg: function (riskPct, lev) { return 'Risking ' + riskPct + '% per trade or using ×' + lev + ' leverage exposes the account to a ruinous losing streak. Disciplined traders stay at 0.5–2% and favor Spot.'; },
      verdictWarnTag: 'Elevated risk — caution',
      verdictLowRRMsg: function (rr, wr) { return 'Your R:R ratio (' + rr.toFixed(2) + ':1) is below 1.5:1: you will need a high win rate (' + wr.toFixed(1) + '%) to stay profitable.'; },
      verdictAggMsg: function (riskPct, lev) { return 'Aggressive exposure (' + riskPct + '% risk or ×' + lev + ' leverage). Verify that this setup stays tolerable across 5 consecutive losses.'; },
      scenarios: {
        breakout: {
          title: 'High-Volume Breakout',
          timeframe: 'Educational example · 4H',
          levelLabel: '€82,000 resistance broken',
          asks: [
            { p: '€84,150', q: '2.40 BTC', w: 58 },
            { p: '€84,050', q: '1.65 BTC', w: 40 },
            { p: '€83,960', q: '0.95 BTC', w: 24 }
          ],
          spread: 'Spread: €20 (0.02%)',
          bids: [
            { p: '€83,940', q: '3.80 BTC', w: 86 },
            { p: '€83,850', q: '4.20 BTC', w: 94 },
            { p: '€83,700', q: '2.90 BTC', w: 68 }
          ],
          shows: 'Price consolidates beneath €82,000, then breaks cleanly with a strong bullish candle and 2× average volume, followed by a tidy retest.',
          novice: 'Beginners often buy too late at the top of the green candle with no Stop-Loss, or panic-sell on the first minor retest.',
          pro: 'Wait for a confirmed close above the level or a retest of former resistance turned support, with a clear Stop-Loss below €81,500 and risk capped at 1%.'
        },
        rejection: {
          title: 'Resistance Rejection (Upper Wick)',
          timeframe: 'Educational example · Daily',
          levelLabel: 'Major resistance €85,000',
          asks: [
            { p: '€81,350', q: '4.60 BTC', w: 96 },
            { p: '€81,240', q: '3.90 BTC', w: 82 },
            { p: '€81,150', q: '3.10 BTC', w: 66 }
          ],
          spread: 'Spread: €30 (0.04%)',
          bids: [
            { p: '€81,120', q: '1.10 BTC', w: 28 },
            { p: '€81,020', q: '1.40 BTC', w: 34 },
            { p: '€80,900', q: '1.85 BTC', w: 46 }
          ],
          shows: 'Approaching €85,000, a long upper wick prints on heavy volume: sellers absorb all buying pressure and push price back below its open.',
          novice: 'Buying straight into resistance out of fear of "missing the train", then riding the drop hoping it bounces back.',
          pro: 'Never buy directly into major resistance: wait either for a confirmed breakout close or a pullback to well-defined lower support.'
        },
        squeeze: {
          title: 'FOMO Trap / Squeeze (Fakeout)',
          timeframe: 'Educational example · 1H',
          levelLabel: 'Fakeout €83,500',
          asks: [
            { p: '€81,260', q: '3.40 BTC', w: 78 },
            { p: '€81,180', q: '2.80 BTC', w: 66 },
            { p: '€81,090', q: '2.25 BTC', w: 54 }
          ],
          spread: 'Spread: €60 (volatile)',
          bids: [
            { p: '€81,030', q: '0.90 BTC', w: 22 },
            { p: '€80,920', q: '1.35 BTC', w: 34 },
            { p: '€80,800', q: '2.10 BTC', w: 52 }
          ],
          shows: 'A vertical spike lures leveraged FOMO buyers, then price snaps sharply back below €83,500, triggering a cascade of liquidations.',
          novice: 'Jumping into a ×10 Market order after +3% in 15 minutes because "everyone says it’s breaking out".',
          pro: 'Never chase a vertical candle. Let the market digest, prefer a calm Limit order, and keep long-term savings completely separate on a hardware wallet.'
        }
      }
    },

    cert: {
      defaultName: 'Sovereign Learner',
      rankFinal: 'Seasoned Trader (N6 · Final Diploma)',
      statusPassed: 'TIER 6 FINAL EXAM PASSED',
      statusPreview: 'IN-PROGRESS PREVIEW',
      eyebrow: 'SATONA ACADEMY · CERTIFICATE OF COMPLETION',
      title: 'Certificate of Sovereignty &amp; Markets',
      awardedTo: 'Awarded locally to',
      subtitle: 'For completing the educational track in Bitcoin autonomy, BIP39 security, and market discipline.',
      boxRank: 'RANK ACHIEVED',
      boxLessons: 'LESSONS COMPLETED',
      boxXp: 'TOTAL EXPERIENCE',
      issuedDate: 'ISSUED ON: ',
      footerNote: 'Strictly educational document generated 100% locally in your browser — no data transmitted.',
      statusUnlocked: function (xp) { return '✓ Final exam passed · "Seasoned Trader" rank (' + xp + ' XP)'; },
      statusCurrent: function (rank, done, total, xp) { return 'Current status: ' + rank + ' · ' + done + ' / ' + total + ' lessons · ' + xp + ' XP'; },
      hidePreview: 'Hide preview',
      showPreview: 'Preview certificate',
      filename: 'satona-academy-certificate.svg'
    }
  }
};
