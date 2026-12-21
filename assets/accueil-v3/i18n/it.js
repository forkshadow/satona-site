/* ==========================================================================
   SATONA v3 — Dizionario i18n Italiano (IT) (assets/accueil-v3/i18n/it.js)
   Dizionario modulare letto da v3.js, howitworks.js, product.js, faq-v3.js,
   tools-v3.js e academy-v3.js. Stesso schema di en.js.
   ========================================================================== */
window.SATONA_I18N = {
  lang: 'it',
  locale: 'it-IT',

  v3: {
    casesToPunch: function (n) { return n + ' casell' + (n > 1 ? 'e' : 'a') + ' da punzonare'; },
    pause: '❚❚ Pausa',
    play: '▶ Riproduci'
  },

  howitworks: {
    defaultVideoTitle: 'Video SATONA',
    checkComplete: function (done, total) { return done + ' / ' + total + ' · Completo ✓'; },
    checkProgress: function (done, total) { return done + ' / ' + total + ' verificati'; },
    wordSvgTitle: function (w, face, ring) { return 'Parola #' + w + ' (' + (face === 'recto' ? 'Fronte' : 'Retro') + ' · Corona ' + ring + ')'; },
    selectSlotAria: function (w) { return 'Seleziona la posizione della parola ' + w; },
    slotMetaHtml: function (slot, face, ring) { return 'Posizione <strong>#' + slot + '</strong> · ' + (face === 'recto' ? 'Fronte' : 'Retro') + ' · Corona ' + ring; },
    punchCount: function (ones, bits) { return ones + ' casell' + (ones > 1 ? 'e' : 'a') + ' da punzonare · ' + bits; },
    chooseWord: 'Scegli una parola BIP39',
    faceCaptionRecto: 'Lato attivo: <strong>FRONTE · Parole da 1 a 12</strong>',
    faceCaptionVerso: 'Lato attivo: <strong>RETRO · Parole da 13 a 24 (Seed Never Dies)</strong>',
    bipCountQuery: function (count) { return count + ' risultat' + (count > 1 ? 'i' : 'o') + ' su 2.048 · clicca per punzonare'; },
    bipCountAll: '2.048 parole visualizzate (0000 → 2047) · scorri o filtra',
    toggleCellAria: function (pos, weight) { return 'Attiva/disattiva casella ' + pos + ' (peso ' + weight + ')'; }
  },

  product: {
    zones: {
      france: {
        href: 'https://buy.stripe.com/5kQaEX87h0m063F4dL0oM01',
        cta: 'Ordina in Francia · 49,90 €',
        stickyPrice: '49,90 €',
        stickyZone: 'Francia · Spedizione gratuita'
      },
      europe: {
        href: 'https://buy.stripe.com/fZuaEX5Z9b0EbnZaC90oM02',
        cta: 'Ordina in Europa · 62,80 €',
        stickyPrice: '62,80 €',
        stickyZone: 'Europa · 12,90 € di spedizione inclusi'
      }
    }
  },

  faq: {
    collapseAll: 'Comprimi tutto',
    expandAll: 'Espandi tutto',
    noResults: function (q) { return 'Nessun risultato per "' + q + '"'; },
    resultsFor: function (n, q) { return n + (n > 1 ? ' risultati' : ' risultato') + ' per "' + q + '"'; },
    questionsShown: function (n) { return n + (n > 1 ? ' domande visualizzate' : ' domanda visualizzata'); },
    secReady: function (done, total) { return 'Pronto per la punzonatura offline (' + done + '/' + total + ')'; },
    secChecked: function (done, total) { return done + ' / ' + total + ' verifiche completate'; }
  },

  tools: {
    zeroSum: '0 = 0 (nessuna casella punzonata)',
    casesToMark: function (n) { return n + ' casell' + (n > 1 ? 'e' : 'a') + ' da segnare'; },
    casesPunched: function (n) { return n + ' casell' + (n > 1 ? 'e' : 'a') + ' punzonat' + (n > 1 ? 'e' : 'a'); },
    errEmpty: 'Inserisci una parola BIP39 o un indice compreso tra 0 e 2047.',
    errSingleWord: 'Inserisci una sola parola BIP39 alla volta (mai la tua intera frase di recupero).',
    errIndexRange: 'L’indice deve essere compreso tra 0 e 2047.',
    errNotInBip39: function (w) { return '"' + w + '" non è presente nella lista ufficiale BIP39 in inglese.'; },
    errIntRange: 'Inserisci un numero intero compreso tra 0 e 2047.',
    errBits11: 'Inserisci esattamente 11 caratteri composti solo da 0 e 1.',
    all: 'Tutte',
    inspect: 'Analizza',
    binaryLink: 'Binario →',
    coinLink: 'Moneta →',
    noWordFound: 'Nessuna parola corrispondente nella lista BIP39.',
    showingCap: function (cap, total) { return 'Visualizzate ' + cap + ' parole su ' + total + ' corrispondenti (lista completa: 2.048 parole, 0000 → 2047).'; },
    wordsShown: function (n) { return n + ' parol' + (n > 1 ? 'e visualizzate' : 'a visualizzata') + ' su 2.048.'; },
    showAllResults: function (n) { return 'Mostra tutti i risultati (' + n + ')'; },
    keepTyping: 'Continua a digitare o seleziona una parola dalla lista BIP39.',
    toggleBitAria: function (bitNum, weight) { return 'Attiva/disattiva bit ' + bitNum + ' (peso ' + weight + ')'; },
    dualViewHtml: 'Vista: <strong>FRONTE (1–12) + RETRO (13–24)</strong>',
    activeFaceRectoHtml: 'Lato attivo: <strong>FRONTE · Parole da 1 a 12</strong>',
    activeFaceVersoHtml: 'Lato attivo: <strong>RETRO · Parole da 13 a 24</strong>',
    wordSvgTitle: function (w, face, ring) { return 'Parola #' + w + ' (' + (face === 'recto' ? 'Fronte' : 'Retro') + ' · Corona ' + ring + ')'; },
    cellSvgTitle: function (w, bitNum, weight) { return 'Parola #' + w + ' · Bit ' + bitNum + ' (peso ' + weight + ') — clicca per attivare/disattivare'; },
    wordLabel: 'Parola',
    emptySlotHtml: function (slot) { return '<small>Parola #' + slot + '</small><span style="color:var(--steel)">Vuota — inserisci una parola o clicca una casella</span>'; },
    slotMeta: function (slot, face, ring) { return 'Posizione #' + slot + ' · ' + (face === 'recto' ? 'Fronte' : 'Retro') + ' · Corona ' + ring; },
    slotBitAria: function (slot, bitNum, weight) { return 'Parola ' + slot + ', bit ' + bitNum + ' (peso ' + weight + ')'; },
    binaryPrefix: 'binario',
    clickCellHint: 'Clicca una casella (1024 → 1) o direttamente sulla moneta per decodificare in tempo reale.',
    statsHtml: function (valid, punches) { return '<strong>' + valid + ' / 24</strong> parole valide · <strong>' + punches + '</strong> punzonature'; },
    wordPlaceholder: function (w) { return 'Parola ' + w; },
    wordInputAria: function (w) { return 'Parola BIP39 numero ' + w; },
    demo12: 'Esempio didattico da 12 parole caricato (solo Fronte — parole pubbliche di prova).',
    demo24: 'Esempio didattico da 24 parole caricato (Fronte 1–12 + Retro 13–24 — parole pubbliche di prova).',
    plateReset: 'Moneta azzerata.'
  },

  academy: {
    ranks: ['Principiante', 'Iniziato', 'Autonomo', 'Custode', 'Inalterabile', 'Sovrano', 'Trader esperto'],

    glossary: {
      inflation: {
        title: 'Inflazione',
        def: 'Aumento generale dei prezzi nel tempo. In concreto, 100 € oggi acquistano meno beni rispetto a dieci anni fa.'
      },
      blockchain: {
        title: 'Blockchain',
        def: 'Registro digitale condiviso e verificato da migliaia di computer nel mondo. Una volta scritta e confermata, una registrazione non può essere cancellata.'
      },
      bitcoin: {
        title: 'Bitcoin (BTC)',
        def: 'La prima criptovaluta (2009), limitata per codice a 21 milioni di unità. Consente di inviare e custodire valore senza intermediari bancari.'
      },
      satoshi: {
        title: 'Satoshi (sat)',
        def: 'La frazione più piccola di un bitcoin: 1 BTC = 100.000.000 satoshi. Puoi acquistare 10 € o 20 € di bitcoin senza dover possedere un intero BTC.'
      },
      ethereum: {
        title: 'Ethereum (ETH)',
        def: 'Blockchain programmabile che consente applicazioni finanziarie decentralizzate e accordi automatizzati (smart contract).'
      },
      stablecoin: {
        title: 'Stablecoin',
        def: 'Criptovaluta progettata per replicare il valore di una valuta tradizionale (come euro o dollaro USA, es. EURC o USDC) riducendo la volatilità.'
      },
      volatilite: {
        title: 'Volatilità',
        def: 'Ampiezza delle oscillazioni di prezzo di un asset, sia al rialzo che al ribasso. Un asset volatile può guadagnare il 10% in una settimana — o perderlo.'
      },
      liquidite: {
        title: 'Liquidità',
        def: 'Facilità con cui un asset può essere acquistato o venduto rapidamente senza alterarne in modo significativo il prezzo di mercato.'
      },
      dca: {
        title: 'DCA (Dollar-Cost Averaging)',
        def: 'Acquisto ricorrente di un piccolo importo fisso a intervalli regolari (es. 25 € al mese) per mediare il prezzo di ingresso senza inseguire il timing perfetto.'
      },
      spread: {
        title: 'Spread',
        def: 'Differenza tra il prezzo proposto da una piattaforma e il prezzo reale di mercato. È spesso qui che le app «a zero commissioni» nascondono i propri costi.'
      },
      wallet: {
        title: 'Wallet',
        def: 'Applicazione o dispositivo dedicato che custodisce le tue chiavi private e firma le transazioni. I tuoi bitcoin restano sempre sulla blockchain.'
      },
      seed: {
        title: 'Seed phrase (frase di recupero)',
        def: 'Sequenza di 12 o 24 parole (standard BIP39) che consente di ripristinare l’accesso completo al tuo wallet in caso di smarrimento o rottura del dispositivo.'
      },
      mica: {
        title: 'MiCA / Exchange regolamentati',
        def: 'Quadro normativo europeo (MiCA, insieme alle registrazioni nazionali) che disciplina le piattaforme crypto autorizzate in Europa.'
      },
      frais: {
        title: 'Commissioni di rete',
        def: 'Piccola commissione pagata ai partecipanti che proteggono la blockchain per validare e includere la tua transazione in un blocco.'
      },
      hash: {
        title: 'Hash (impronta SHA-256)',
        def: 'Impronta digitale univoca di 64 caratteri calcolata da un blocco di dati. Modificare una sola lettera trasforma l’intero hash: è l’effetto valanga.'
      },
      noeud: {
        title: 'Nodo (Node)',
        def: 'Computer che esegue il software Bitcoin per verificare in modo indipendente ogni transazione e ogni blocco secondo le regole del protocollo, senza fidarsi di terzi.'
      },
      minage: {
        title: 'Mining e Miner',
        def: 'Processo che raccoglie le transazioni in blocchi candidati e dimostra un lavoro computazionale (Proof of Work) per proporli alla blockchain.'
      },
      'preuve-de-travail': {
        title: 'Proof of Work',
        def: 'Meccanismo che impone ai miner un reale sforzo computazionale ed energetico per sigillare ogni blocco, rendendo economicamente proibitiva la riscrittura della storia.'
      },
      'cle-privee': {
        title: 'Chiave privata',
        def: 'Segreto crittografico che genera la firma per autorizzare una spesa. Non deve mai essere condivisa né digitata su un sito web.'
      },
      'cle-publique': {
        title: 'Chiave pubblica',
        def: 'Chiave derivata matematicamente dalla chiave privata (a senso unico). Permette di verificare le firme e generare gli indirizzi di ricezione.'
      },
      adresse: {
        title: 'Indirizzo Bitcoin',
        def: 'Identificativo pubblico (simile a un IBAN) che puoi condividere liberamente per ricevere bitcoin. Conoscere un indirizzo non consente mai di spenderne i fondi.'
      },
      signature: {
        title: 'Firma digitale',
        def: 'Prova crittografica generata dalla chiave privata per autorizzare una transazione senza mai rivelare la chiave stessa alla rete.'
      },
      utxo: {
        title: 'UTXO (Unspent Transaction Output)',
        def: 'Bitcoin non usa saldi bancari tradizionali, ma traccia singole «monete» digitali provenienti da transazioni precedenti che il wallet combina quando spendi.'
      },
      mempool: {
        title: 'Mempool (sala d’attesa)',
        def: 'Area di memoria in cui le transazioni Bitcoin valide appena trasmesse attendono di essere incluse da un miner in un blocco confermato.'
      },
      exchange: {
        title: 'Exchange',
        def: 'Piattaforma (es. Kraken, Coinbase, Coinhouse) su cui acquisti o vendi crypto in valuta tradizionale. Finché i fondi restano lì, è l’exchange a detenere le chiavi.'
      },
      custodial: {
        title: 'Custodial',
        def: 'Servizio in cui una terza parte (exchange, banca o app) custodisce le tue chiavi private al posto tuo. Comodo per iniziare, ma dipendi dall’intermediario.'
      },
      'non-custodial': {
        title: 'Non-custodial (autocustodia)',
        def: 'Wallet personale in cui solo tu controlli le chiavi private e la seed phrase. Nessuna azienda può congelare o bloccare i tuoi fondi.'
      },
      'hot-wallet': {
        title: 'Hot wallet',
        def: 'Wallet software (mobile o desktop) connesso a Internet. Pratico per piccoli importi quotidiani, ma più esposto a malware rispetto a un Hardware Wallet.'
      },
      'cold-storage': {
        title: 'Cold storage',
        def: 'Conservazione delle chiavi private completamente offline (Hardware Wallet + backup fisico su metallo), fuori dalla portata degli attacchi remoti.'
      },
      'hardware-wallet': {
        title: 'Hardware Wallet',
        def: 'Piccolo dispositivo elettronico dedicato (es. Ledger, Trezor, BitBox02) che isola le chiavi private offline e firma le transazioni in sicurezza.'
      },
      entropie: {
        title: 'Entropia crittografica',
        def: 'Casualità pura utilizzata per generare una seed phrase: 128 bit per 12 parole, 256 bit per 24 parole. Una vera casualità imprevedibile rende impossibile indovinarla.'
      },
      bip39: {
        title: 'Standard BIP39',
        def: 'Bitcoin Improvement Proposal 39: lo standard aperto che converte bit casuali in 12 o 24 parole tratte dalla lista ufficiale di 2.048 parole inglesi.'
      },
      checksum: {
        title: 'Checksum',
        def: 'Impronta SHA-256 da 4 bit (12 parole) o 8 bit (24 parole) integrata nell’ultima parola di una seed BIP39, che permette al wallet di rilevare subito errori di trascrizione o ordine.'
      },
      binaire: {
        title: 'Codifica binaria a 11 bit',
        def: 'Rappresentazione di qualsiasi indice BIP39 (da 0 a 2.047) con 11 bit di peso da 1024 a 1 (2¹¹ = 2.048). È il principio esatto della moneta SATONA: ogni bit 1 viene punzonato.'
      },
      laiton: {
        title: 'Ottone massiccio (SATONA)',
        def: 'Lega metallica densa e resistente alla corrosione (moneta SATONA Ø 40 mm × 3 mm, 31 g, punto di fusione ≈ 930 °C, resistenza allo schiacciamento ≈ 100 MPa).'
      },
      phishing: {
        title: 'Phishing',
        def: 'Truffa che imita un sito web, un’e-mail o un falso operatore di supporto per rubare la tua seed phrase. Nessun supporto legittimo ti chiederà mai le tue 12 o 24 parole.'
      },
      passphrase: {
        title: 'Passphrase BIP39 («25ª parola»)',
        def: 'Stringa segreta opzionale combinata con la seed phrase per derivare un wallet nascosto completamente separato. Efficace contro il furto fisico, fatale se dimenticata.'
      },
      bip32: {
        title: 'BIP32 (wallet HD)',
        def: 'Standard di derivazione gerarchica deterministica: un’unica seed phrase genera in modo deterministico un albero di miliardi di chiavi e indirizzi.'
      },
      bip44: {
        title: 'BIP44 / Percorso di derivazione',
        def: 'Convenzione di indicizzazione dei conti (es. m/84\'/0\'/0\'/0/0 per Bitcoin Native SegWit) che permette a wallet diversi di recuperare gli stessi indirizzi dalla stessa seed.'
      },
      multisig: {
        title: 'Multisig (firma multipla)',
        def: 'Architettura che richiede M firme su N chiavi (es. 2 su 3) per spendere i fondi. Elimina il singolo punto di vulnerabilità: una chiave persa o rubata non compromette i risparmi.'
      },
      xpub: {
        title: 'Chiave pubblica estesa (xpub / zpub)',
        def: 'Chiave derivata che genera nuovi indirizzi di ricezione e monitora il saldo in sola lettura (watch-only), senza mai poter firmare una spesa.'
      },
      menace: {
        title: 'Modello di minaccia',
        def: 'Valutazione concreta dei rischi reali cui sono esposti i tuoi risparmi (errore umano, incendio, furto, indisponibilità) per calibrare la sicurezza senza complicazioni eccessive.'
      },
      slippage: {
        title: 'Slippage',
        def: 'Scostamento tra il prezzo atteso al momento dell’invio di un ordine Market e il prezzo effettivo di esecuzione quando il book ha poca profondità.'
      },
      'stop-loss': {
        title: 'Stop-Loss',
        def: 'Ordine automatico che chiude una posizione se il prezzo raggiunge una soglia di perdita predefinita, proteggendo il capitale residuo.'
      },
      'take-profit': {
        title: 'Take-Profit',
        def: 'Ordine automatico che vende in tutto o in parte una posizione quando il prezzo raggiunge l’obiettivo di profitto fissato nel piano operativo.'
      },
      'ratio-rr': {
        title: 'Rapporto Rischio / Rendimento (R:R)',
        def: 'Rapporto tra il profitto atteso e la perdita massima accettata su un’operazione. Un R:R di 2:1 significa puntare a 2 € di guadagno per ogni 1 € rischiato.'
      },
      drawdown: {
        title: 'Drawdown',
        def: 'Calo percentuale di un portafoglio dal picco massimo al minimo successivo. Dopo un drawdown del -50%, serve un +100% solo per tornare in pari.'
      },
      halving: {
        title: 'Halving di Bitcoin',
        def: 'Riduzione programmata del 50% della ricompensa per blocco dei miner ogni 210.000 blocchi (circa ogni 4 anni), che rallenta in modo permanente l’emissione di nuovi bitcoin.'
      },
      'effet-de-levier': {
        title: 'Leva finanziaria',
        def: 'Prestito di capitale da parte di un exchange per aprire una posizione superiore al proprio margine (es. ×5, ×10). Amplifica i guadagni potenziali, ma accelera drasticamente perdite e liquidazione.'
      },
      liquidation: {
        title: 'Liquidazione',
        def: 'Chiusura forzata automatica di una posizione a leva da parte dell’exchange quando le perdite si avvicinano al margine depositato, azzerando quasi tutto il margine.'
      },
      chandelier: {
        title: 'Candela giapponese',
        def: 'Rappresentazione grafica di un intervallo temporale che mostra quattro prezzi chiave: apertura e chiusura (corpo), più massimo e minimo (ombre).'
      },
      'carnet-ordres': {
        title: 'Book ordini (Order Book)',
        def: 'Elenco in tempo reale degli ordini di acquisto (Bid) e di vendita (Ask) in attesa su un mercato, ordinati per livello di prezzo e volume.'
      },
      'maker-taker': {
        title: 'Maker / Taker',
        def: 'Il Maker aggiunge liquidità al book con un ordine Limit (commissioni di norma più basse); il Taker rimuove liquidità esistente con un ordine Market (commissioni più alte).'
      }
    },

    hub: {
      lessonsUnit: 'lezioni',
      reviewPalier: function (pNum) { return 'Rivedi il Livello ' + pNum; },
      continuePalier: function (pNum, done, total) { return 'Continua il Livello ' + pNum + ' (' + done + '/' + total + ')'; },
      confirmReset: 'Confermare il reset?',
      reset: 'Azzera',
      lessonsFound: function (n) { return n + (n > 1 ? ' lezioni trovate' : ' lezione trovata'); },
      noLessonFound: function (q) { return 'Nessuna lezione corrisponde a "' + q + '". Prova con "bitcoin", "wallet", "seed" o "trading".'; },
      available: 'Disponibile',
      comingSoon: 'In arrivo'
    },

    course: {
      lessonDone: '✓ Lezione completata (+50 XP)',
      markLessonDone: 'Segna lezione come completata (+50 XP)',
      scorePrefix: 'Punteggio: ',
      defaultOk: 'Risposta corretta!',
      defaultErr: 'Non esattamente.',
      examUnanswered: function (rem, total) { return '<strong>Resta' + (rem > 1 ? 'no ' + rem + ' domande senza risposta' : ' 1 domanda senza risposta') + '.</strong> Seleziona una risposta per tutte le ' + total + ' domande prima di inviare.'; },
      examPassHeader: function (score, total) { return 'Esame superato · ' + score + ' / ' + total + ' · +150 XP'; },
      examPassTitle: function (rank) { return 'Complimenti! Hai sbloccato il grado «' + rank + '».'; },
      examFailScore: function (score, total, minPass) { return 'Punteggio: ' + score + ' / ' + total + ' (' + minPass + '/' + total + ' richiesti)'; },
      examFailBody: 'Rileggi le spiegazioni sotto ogni domanda e riprova subito: comprendere davvero conta più che imparare a memoria.',
      examMeta: {
        p0: {
          rank: 'Iniziato',
          summary: 'Ora padroneggi le basi della moneta digitale, le grandi famiglie di criptovalute, la volatilità e le trappole da evitare al primo acquisto.',
          nextHref: 'test-academy-palier-1-v3.html',
          nextLabel: 'Passa al Livello 1 — Bitcoin →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Vedi il mio grado sull’Hub'
        },
        p1: {
          rank: 'Autonomo',
          summary: 'Comprendi il funzionamento interno di Bitcoin: blocchi concatenati in SHA-256, nodi e miner, chiavi crittografiche e ciclo completo di una transazione.',
          nextHref: 'test-academy-palier-2-v3.html',
          nextLabel: 'Passa al Livello 2 — Wallet →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Vedi il mio grado sull’Hub'
        },
        p2: {
          rank: 'Custode',
          summary: 'Sai esattamente dove si trovano i tuoi bitcoin, perché possedere le chiavi è decisivo e come un Hardware Wallet protegge le firme offline.',
          nextHref: 'test-academy-palier-3-v3.html',
          nextLabel: 'Passa al Livello 3 — Seed & BIP39 →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Vedi il mio grado sull’Hub'
        },
        p3: {
          rank: 'Inalterabile',
          summary: 'Padroneggi lo standard BIP39 in ogni dettaglio: entropia a 128/256 bit, lista di 2.048 parole, codifica binaria a 11 bit, checksum e ripristino offline.',
          nextHref: 'test-academy-palier-4-v3.html',
          nextLabel: 'Passa al Livello 4 — Proteggere le proprie crypto →',
          altHref: 'test-visualizer-v3.html',
          altLabel: 'Prova il Visualizzatore 24 parole'
        },
        p4: {
          rank: 'Sovrano',
          summary: 'Sai proteggere il tuo backup da fuoco, acqua, tempo e phishing, e organizzare una custodia fisica discreta e resistente.',
          nextHref: 'test-academy-palier-5-v3.html',
          nextLabel: 'Passa al Livello 5 — Sovranità & Architettura →',
          altHref: 'test-product-v3.html',
          altLabel: 'Scopri il Kit SATONA'
        },
        p5: {
          rank: 'Trader esperto',
          summary: 'Padroneggi le architetture avanzate di sovranità: passphrase, BIP32/BIP44, multisig 2 su 3, protocolli di trasmissione ereditaria e modello di minaccia su misura.',
          nextHref: 'test-academy-palier-6-v3.html',
          nextLabel: 'Passa al Livello 6 — Mercati & Trading →',
          altHref: 'test-security-v3.html',
          altLabel: 'Rivedi la Checklist Sicurezza'
        },
        p6: {
          rank: 'Trader esperto',
          summary: 'Percorso completo padroneggiato! Sai leggere un book ordini e le candele giapponesi, dimensionare una posizione con disciplina, evitare le trappole della leva e custodire il risparmio di lungo periodo offline su Hardware Wallet + SATONA.',
          nextHref: '#certificat-satona',
          nextLabel: 'Genera il mio Certificato SATONA →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Vedi i miei progressi sull’Hub'
        }
      }
    },

    simP0: {
      fmtEur: function (n) { return n.toFixed(2).replace('.', ',') + ' €'; },
      fmtAmt: function (n) { return n + ' €'; },
      pctOfDeposit: function (pct) { return pct.toFixed(1).replace('.', ',') + '% del tuo deposito'; },
      vsDeposit: function (diff, fmt) { return (diff >= 0 ? '+' : '-') + fmt(Math.abs(diff)) + ' rispetto al deposito'; },
      app: {
        sovLabel: 'Bassa (custodia dell’app)',
        sovSub: 'Detieni una promessa, non le tue chiavi',
        takeaway: function (amount) { return 'Le app «a 0% di commissioni» applicano quasi sempre uno Spread nascosto tra il 2,5% e il 4%. Su ' + amount + ' €, parti già in perdita prima ancora che il mercato si muova, e i fondi restano presso l’intermediario.'; }
      },
      dca: {
        sovLabel: 'Intermedia',
        sovSub: 'Costi contenuti, ideale per iniziare',
        takeaway: function () { return 'Un acquisto ricorrente (DCA) su un exchange europeo regolamentato mantiene le commissioni intorno allo 0,5% ed elimina le decisioni emotive. Quando l’importo diventa significativo, il passo successivo è il trasferimento sul tuo wallet personale.'; }
      },
      self: {
        sovLabel: 'Totale (autocustodia)',
        sovSub: 'Le tue chiavi, la tua sovranità',
        takeaway: function (amount) {
          return amount < 100
            ? 'La sovranità è totale, ma su un importo contenuto (' + amount + ' €) le commissioni fisse di prelievo sulla rete (~1,50 €) incidono di più in percentuale. Consiglio: accumula alcuni acquisti DCA prima di prelevare in un’unica operazione verso il tuo wallet personale.'
            : 'A partire da ' + amount + ' €, le commissioni fisse di rete (~1,50 €) diventano molto contenute in percentuale e ottieni la piena sovranità: i tuoi bitcoin non dipendono più da alcuna piattaforma.';
        }
      }
    },

    simChain: {
      defaults: [
        'Alice invia 0,25 BTC a Bob',
        'Bob invia 0,10 BTC a Chiara',
        'Chiara paga 0,04 BTC a SATONA Atelier'
      ],
      tamperValue: 'Alice invia 2,50 BTC a Bob',
      validPill: 'Catena valida',
      tamperedPill: 'Blocco alterato',
      cascadePill: 'Spezzata a cascata',
      statusBroken: function (blockNum) { return 'Catena spezzata / alterata — rilevamento immediato dal Blocco #' + blockNum; },
      statusValid: 'Catena valida · 3 blocchi sigillati e verificati tramite SHA-256',
      explainValid: '<strong>Catena integra:</strong> ogni blocco integra l’hash SHA-256 del blocco precedente nel proprio calcolo. Prova a modificare una sola cifra o lettera nel <strong>Blocco #1</strong> (per esempio cambiando 0,25 in 0,26) per osservare l’effetto domino.',
      explainBroken: function (blockNum) { return '<strong>Effetto domino crittografico rilevato!</strong> Modificare il Blocco #' + blockNum + ' ha cambiato completamente la sua impronta SHA-256. Poiché il blocco successivo dipende da quell’impronta, l’intero resto della catena diventa subito invalido per i nodi Bitcoin.'; }
    },

    walletWiz: {
      hybridTrade: {
        title: 'Architettura ibrida: quota liquida (10–20%) + Hardware Wallet e moneta SATONA (80–90%)',
        sov: 'Sovranità: Massima sul patrimonio principale',
        summary: 'Con un capitale significativo e un’operatività regolare, non mescolare mai la quota di trading con i risparmi di lungo periodo. Lascia su un exchange regolamentato solo ciò che ti serve davvero e custodisci il cuore del patrimonio offline su Hardware Wallet con backup in ottone massiccio.',
        rules: [
          'Non lasciare mai più del 10–20% dei tuoi fondi su un exchange, per quanto solido sia.',
          'Genera la seed phrase offline sul tuo Hardware Wallet e punzonala su una moneta metallica SATONA (mai foto né cloud).',
          'Verifica sempre l’indirizzo di ricezione e l’importo sullo schermo fisico del tuo Hardware Wallet prima di ogni invio.'
        ]
      },
      coldStorage: {
        title: 'Hardware Wallet offline + Backup fisico in ottone massiccio SATONA',
        sov: 'Sovranità: Massima (Cold Storage)',
        summary: 'La tua priorità è la protezione nel lungo periodo. Un Hardware Wallet (Ledger, Trezor, BitBox02…) isola le chiavi private da Internet, mentre la punzonatura BIP39 a 11 bit su ottone SATONA protegge la seed phrase da fuoco, acqua e tempo per decenni.',
        rules: [
          'Acquista il tuo Hardware Wallet esclusivamente sullo store ufficiale del produttore — mai usato.',
          'Considera il dispositivo sostituibile e la seed phrase insostituibile: esegui un test di ricezione con un piccolo importo prima di trasferire somme importanti.',
          'Conserva la tua moneta SATONA in un luogo discreto e sicuro e non digitare mai le tue 24 parole su una tastiera.'
        ]
      },
      mobileStarter: {
        title: 'Wallet mobile non-custodial affidabile (es. BlueWallet / Green) — apprendimento graduale',
        sov: 'Sovranità: Elevata (autocustodia mobile)',
        summary: 'Sotto i 200 € e cercando un avvio semplice, non ti serve subito un dispositivo dedicato. Un buon wallet mobile non-custodial ti insegna fin da oggi a gestire chiavi e seed phrase con un’esposizione finanziaria contenuta.',
        rules: [
          'Trascrivi subito le 12 o 24 parole offline su carta (non fare mai uno screenshot).',
          'Attiva il blocco biometrico e un PIN dedicato sullo smartphone.',
          'Quando il saldo supera qualche centinaio di euro, passa a un Hardware Wallet + backup su metallo.'
        ]
      },
      twoPockets: {
        title: 'Due comparti distinti: Exchange regolamentato (MiCA) per gli ordini + Wallet personale per mettere al sicuro i profitti',
        sov: 'Sovranità: Ibrida controllata',
        summary: 'Per acquisti e vendite frequenti con importi moderati, un exchange regolamentato evita di pagare commissioni di rete a ogni operazione. Prendi però l’abitudine di trasferire regolarmente i profitti verso il tuo wallet non-custodial.',
        rules: [
          'Attiva una 2FA robusta (app di autenticazione TOTP o chiave hardware — mai solo SMS) sull’exchange.',
          'Fissa una soglia automatica di prelievo (es. trasferisci sul tuo wallet personale ogni 500 € accumulati).',
          'Ricorda la regola d’oro: finché i fondi restano su un exchange, le chiavi sono in mano all’exchange.'
        ]
      },
      dcaProgressive: {
        title: 'Risparmio DCA progressivo: Wallet non-custodial oggi → Hardware Wallet + SATONA al raggiungimento della soglia',
        sov: 'Sovranità: Elevata ed evolutiva',
        summary: 'Equilibrio ideale tra semplicità e autonomia: acquisti con calma a cadenza regolare, consolidi i bitcoin su un wallet di cui solo tu controlli le chiavi e passi al cold storage (Hardware Wallet + moneta in ottone) appena la cifra diventa importante per te.',
        rules: [
          'Raggruppa i prelievi dall’exchange (es. ogni trimestre) per ridurre le commissioni di rete e mantenere UTXO puliti.',
          'Non condividere mai la tua seed phrase: nessun operatore legittimo te la chiederà mai.',
          'Appena l’importo lo giustifica, passa a un Hardware Wallet con backup su ottone massiccio SATONA.'
        ]
      }
    },

    lab11: {
      zeroExpr: '0 (nessuna casella punzonata)',
      sumHtml: function (expr, padIdx, word, count) {
        return 'Scomposizione binaria: <code>' + expr + '</code> → indice <code>#' + padIdx + '</code> → parola BIP39 <strong>' + word + '</strong> (' + count + ' colp' + (count > 1 ? 'i' : 'o') + ' di punzone sulla moneta SATONA).';
      },
      indexRangeErr: 'L’indice BIP39 deve essere compreso tra 0 e 2047.',
      prefixMatch: function (word, padIdx) { return 'Prime 4 lettere riconosciute → "' + word + '" (#' + padIdx + ').'; },
      notFoundErr: 'Parola non trovata nella lista ufficiale BIP39 (2.048 parole inglesi).'
    },

    crashTest: {
      fire: {
        title: 'Scenario: Incendio domestico (~600–800 °C)',
        desc: 'Un incendio domestico raggiunge facilmente 600–800 °C in pochi minuti. Qualsiasi supporto infiammabile o plastico è perso prima dell’arrivo dei vigili del fuoco.',
        cards: [
          { name: 'Carta / Taccuino', status: 'fail', badge: 'Distrutto', text: 'La carta prende fuoco intorno a ~233 °C. In pochi secondi tutte le 24 parole diventano cenere illeggibile.' },
          { name: 'Chiavetta USB / SSD', status: 'fail', badge: 'Distrutto', text: 'La scocca in plastica fonde e le celle di memoria flash si guastano irreversibilmente ben sotto i 200 °C.' },
          { name: 'Cloud / Foto su telefono', status: 'warn', badge: 'Compromesso', text: 'Il file sopravvive sui server remoti, ma conservarlo online espone costantemente la tua seed agli hacker.' },
          { name: 'Ottone massiccio SATONA', status: 'ok', badge: 'Sopravvive', isSatona: true, text: 'Punto di fusione ≈ 930 °C, spessore 3 mm (31 g). Le impronte coniche punzonate in profondità nel metallo restano leggibili dopo il raffreddamento.' }
        ]
      },
      water: {
        title: 'Scenario: Alluvione, infiltrazione o cantina umida',
        desc: 'Acqua, fango, umidità prolungata e muffa rovinano silenziosamente i supporti fragili nel giro di pochi mesi.',
        cards: [
          { name: 'Carta / Taccuino', status: 'fail', badge: 'Distrutto', text: 'L’inchiostro sbava, la carta si strappa o ammuffisce. Una seed anche solo parzialmente illeggibile diventa inutilizzabile.' },
          { name: 'Chiavetta USB / SSD', status: 'fail', badge: 'Distrutto', text: 'Ossidazione rapida dei contatti e cortocircuiti interni rendono l’elettronica irrecuperabile.' },
          { name: 'Cloud / Foto su telefono', status: 'warn', badge: 'Compromesso', text: 'Immune all’acqua in casa, ma esposto in permanenza a furti di account, sincronizzazioni iCloud/Google e violazioni.' },
          { name: 'Ottone massiccio SATONA', status: 'ok', badge: 'Sopravvive', isSatona: true, text: 'Lega densa, naturalmente resistente alla corrosione, senza inchiostro né elettronica. Basta un semplice risciacquo.' }
        ]
      },
      crush: {
        title: 'Scenario: Schiacciamento, crollo strutturale o urto violento',
        desc: 'La caduta di un mobile pesante, un crollo parziale o un trasloco brusco sottopongono il backup a forti sollecitazioni meccaniche.',
        cards: [
          { name: 'Carta / Taccuino', status: 'warn', badge: 'Fragile', text: 'Regge un peso statico, ma si lacera facilmente sotto macerie umide o abrasioni.' },
          { name: 'Chiavetta USB / SSD', status: 'fail', badge: 'Distrutto', text: 'Circuiti stampati e saldature interne si spezzano nettamente in caso di urto o schiacciamento.' },
          { name: 'Cloud / Foto su telefono', status: 'warn', badge: 'Compromesso', text: 'Il telefono si distrugge mentre il cloud conserva il file — al prezzo di un’esposizione permanente su Internet.' },
          { name: 'Ottone massiccio SATONA', status: 'ok', badge: 'Sopravvive', isSatona: true, text: 'Resistenza allo schiacciamento ≈ 100 MPa (moneta massiccia Ø 40 mm × 3 mm). Le punzonature profonde restano intatte.' }
        ]
      },
      time: {
        title: 'Scenario: Conservazione a lungo termine (10–20 anni senza toccarlo)',
        desc: 'Il risparmio in Bitcoin si pensa su decenni. Il nemico silenzioso è il lento degrado dei materiali.',
        cards: [
          { name: 'Carta / Taccuino', status: 'warn', badge: 'Degradato', text: 'Ingiallimento, sbiadimento dell’inchiostro dovuto a luce o umidità e carta fragile con il passare degli anni.' },
          { name: 'Chiavetta USB / SSD', status: 'fail', badge: 'Distrutto', text: 'Le memorie flash non alimentate perdono progressivamente la carica elettrica (bit rot) dopo alcuni anni.' },
          { name: 'Cloud / Foto su telefono', status: 'fail', badge: 'Rischioso', text: 'Chiusura del servizio, perdita di accesso all’account, cambi di abbonamento o data breach in un decennio: dipendenza totale da terzi.' },
          { name: 'Ottone massiccio SATONA', status: 'ok', badge: 'Sopravvive', isSatona: true, text: 'Zero batterie, zero elettronica, zero abbonamenti. Le monete in ottone restano leggibili per secoli.' }
        ]
      },
      hack: {
        title: 'Scenario: Attacco remoto, malware o phishing',
        desc: 'Un malware analizza il tuo PC o smartphone, oppure un attaccante compromette la tua e-mail o il tuo cloud.',
        cards: [
          { name: 'Carta / Taccuino', status: 'ok', badge: 'Offline', text: 'Fuori dalla portata degli attacchi remoti — a patto di non averla mai fotografata né digitata su alcun sito.' },
          { name: 'Chiavetta USB / SSD', status: 'fail', badge: 'Compromesso', text: 'Nel momento in cui la chiavetta viene collegata a un computer infetto, un malware può leggere ed esfiltrare il file in millisecondi.' },
          { name: 'Cloud / Foto su telefono', status: 'fail', badge: 'Compromesso', text: 'Bersaglio n. 1 degli attaccanti: script automatici scansionano gallerie foto (OCR) e archivi cloud alla ricerca di parole BIP39.' },
          { name: 'Ottone massiccio SATONA', status: 'ok', badge: 'Invulnerabile', isSatona: true, text: '100% offline e air-gapped per natura: nessun chip, nessuna porta USB, nessun segnale wireless. Impossibile da violare da remoto.' }
        ]
      },
      theft: {
        title: 'Scenario: Curiosità fisica o furto opportunistico',
        desc: 'Un estraneo o un visitatore si imbatte nel tuo nascondiglio durante un passaggio rapido.',
        cards: [
          { name: 'Carta / Taccuino', status: 'fail', badge: 'Compromesso', text: '24 parole inglesi allineate su carta sono immediatamente riconoscibili e fotografabili in due secondi.' },
          { name: 'Chiavetta USB / SSD', status: 'warn', badge: 'Esposto', text: 'Un file non cifrato è leggibile subito; uno cifrato aggiunge il rischio di dimenticare la password.' },
          { name: 'Cloud / Foto su telefono', status: 'fail', badge: 'Compromesso', text: 'Un telefono sbloccato o un backup sincronizzato consegna immediatamente le parole in chiaro.' },
          { name: 'Ottone massiccio SATONA', status: 'ok', badge: 'Discreto', isSatona: true, text: 'Formato moneta da collezione Ø 40 mm senza parole in chiaro: punti binari a 11 bit non attirano lo sguardo di un ladro di fretta.' }
        ]
      }
    },

    threatModel: {
      multisig: {
        title: 'Architettura Multisig 2 su 3 distribuita geograficamente',
        resilience: 'Resilienza: Molto elevata (nessun punto singolo di vulnerabilità)',
        summary: 'Per un patrimonio rilevante esposto a rischi elevati di furto o sinistro, un quorum 2 su 3 (tre chiavi distinte su almeno due produttori di Hardware Wallet, custodite in 3 luoghi separati) garantisce che nessun singolo furto o incidente comprometta i fondi.',
        rules: function (isSolo) {
          return [
            'Custodisci ciascuna seed da 24 parole sulla propria moneta metallica SATONA in 3 luoghi geografici indipendenti.',
            'Conserva sempre una copia del descrittore di output / xpub insieme a ciascun backup: senza di esso, 2 chiavi da sole non ricostruiscono facilmente il vault.',
            'Esegui un test completo di ripristino con un piccolo importo prima di trasferire il capitale principale.',
            isSolo
              ? 'Programma una verifica annuale dei 3 luoghi e del tuo descrittore multisig.'
              : 'Redigi una guida chiara per i tuoi eredi che spieghi dove trovare 2 chiavi + il descrittore, senza esporre le seed finché sei in vita.'
          ];
        }
      },
      inheritance: {
        title: 'Hardware Wallet single-sig + 2 backup metallici SATONA + Protocollo ereditario',
        resilience: 'Resilienza: Elevata e semplice da trasmettere',
        summary: 'Quando la priorità è consentire a persone care non tecniche di recuperare i risparmi in caso di imprevisto, la semplicità affidabile batte sempre la complessità. Un wallet standard BIP39/BIP44 ben documentato evita perdite accidentali.',
        rules: [
          'Usa un Hardware Wallet standard open source (BIP39 a 24 parole, percorso Native SegWit BIP84) evitando schemi esotici.',
          'Punzona la seed su ottone massiccio SATONA (senza parole in chiaro) e custodiscila dove la tua persona di fiducia possa accedervi solo al bisogno.',
          'Scrivi una lettera di istruzioni chiara (senza mai scrivervi la seed!) indicando il wallet da usare, dove si trova la moneta SATONA e come decodificare gli 11 bit con la scheda inclusa.',
          'Verifica la procedura di ripristino una volta l’anno (controllo seed / simulazione) per assicurarti che non manchi nulla.'
        ]
      },
      passphrase: {
        title: 'Hardware Wallet single-sig + Passphrase BIP39 separata (25ª parola)',
        resilience: 'Resilienza: Elevata contro il furto fisico',
        summary: 'Aggiungere una passphrase BIP39 («25ª parola») crea un wallet nascosto separato. Se un ladro trova la tua moneta SATONA, vede solo un wallet esca con un piccolo saldo, mentre il patrimonio principale resta protetto.',
        rules: [
          'Punzona le 24 parole BIP39 sulla moneta SATONA e conserva la passphrase su un supporto separato in un luogo fisicamente distinto.',
          'Non affidarti mai solo alla memoria: una passphrase dimenticata comporta la perdita definitiva dei fondi.',
          'Mantieni un piccolo saldo realistico sul wallet base (senza passphrase) come sentinella per rilevare subito un’eventuale compromissione.',
          'Assicurati che la passphrase sia facile da inserire sullo schermo del tuo Hardware Wallet (evita caratteri speciali ambigui).'
        ]
      },
      dualSite: {
        title: 'Hardware Wallet single-sig + Backup SATONA su due siti geografici',
        resilience: 'Resilienza: Forte contro incendio, alluvione e perdita locale',
        summary: 'Un Hardware Wallet per la firma quotidiana, abbinato a un backup punzonato su ottone massiccio SATONA (≈ 930 °C, ≈ 100 MPa) e — quando l’importo lo giustifica — una seconda copia custodita in un altro luogo fidato (familiare di fiducia o cassetta di sicurezza).',
        rules: [
          'Genera la tua seed da 24 parole 100% offline sull’Hardware Wallet — mai fotografarla né digitarla su PC.',
          'Punzona ogni parola in binario a 11 bit su SATONA, poi ricontrolla ogni riga con la somma dei pesi (1024..1).',
          'Verifica il backup tramite la funzione «Recovery Check» del tuo Hardware Wallet prima di inviare fondi rilevanti.',
          'Limita le copie a 1 o 2 luoghi davvero sotto il tuo controllo per non ampliare inutilmente la superficie di esposizione.'
        ]
      },
      singleSig: {
        title: 'Single-sig essenziale: Hardware Wallet + 1 moneta SATONA + Test di ripristino',
        resilience: 'Resilienza: Ottimale per iniziare senza errori umani',
        summary: 'Per un importo moderato o un profilo iniziale, il rischio n. 1 non è un hacker d’élite, ma l’errore umano (carta smarrita, parola complessa dimenticata, configurazione troppo elaborata). Un’architettura pulita, collaudata e testata offre il miglior rapporto tra sicurezza e affidabilità.',
        rules: [
          'Evita passphrase complesse e multisig finché non padroneggi perfettamente il ripristino standard BIP39.',
          'Sostituisci il foglio di carta con la punzonatura permanente binaria a 11 bit su ottone massiccio SATONA, custodita con discrezione in casa.',
          'Distruggi la bozza cartacea una volta verificata la punzonatura e completato il controllo di ripristino.',
          'Non inserire mai le tue 24 parole su un sito web, un’app di terze parti o su richiesta di un presunto operatore di assistenza.'
        ]
      }
    },

    tradingLab: {
      fmtEur: function (n) { return isFinite(n) ? Math.round(n).toLocaleString('it-IT') + ' €' : '—'; },
      fmtEurDec: function (n) { return isFinite(n) ? n.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €' : '—'; },
      fmtPct: function (n, dec) { return n.toFixed(dec).replace('.', ',') + '%'; },
      adjustTag: 'Regola i parametri',
      adjustMsg: 'Posiziona Stop-Loss e Take-Profit sui lati opposti del prezzo di ingresso (es. per un long: SL sotto l’ingresso, TP sopra).',
      invalidPos: 'Posizione non valida',
      noneSpot1: 'Nessuna (Spot ×1)',
      noneSpot: 'Nessuna (Spot)',
      spotNoLiq: 'In Spot ×1, l’exchange non può liquidare la tua posizione.',
      marginNote: function (m) { return ' · margine ≈ ' + m; },
      spotCapNote: ' (limitata al capitale in Spot)',
      spot1Note: ' · Spot ×1',
      unitsLabel: function (u) { return u.toFixed(4).replace('.', ',') + ' unità'; },
      rrFmt: function (rr) { return rr.toFixed(2).replace('.', ',') + ' : 1'; },
      liqBeforeSlAlert: function (pct) { return 'ALLERTA: la liquidazione (≈ ' + pct.toFixed(1).replace('.', ',') + '%) scatta PRIMA del tuo Stop-Loss!'; },
      liqAtDist: function (pct, lev) { return 'A ≈ ' + pct.toFixed(1).replace('.', ',') + '% dal prezzo di ingresso (leva ×' + lev + ').'; },
      verdictHealthyTag: 'Disciplina sana',
      verdictHealthyMsg: function (riskPct, rr, wr) { return 'Rischio controllato (' + riskPct + '% del capitale), R:R solido (' + rr.toFixed(2).replace('.', ',') + ':1) ed esposizione misurata. Ti basta avere ragione nel ' + wr.toFixed(1).replace('.', ',') + '% dei casi per raggiungere il pareggio.'; },
      verdictLiqTag: 'Pericolo critico di liquidazione',
      verdictCritTag: 'Rischio critico — conto in pericolo',
      verdictLiqMsg: function (lev) { return 'Con leva ×' + lev + ', la liquidazione scatta prima ancora che venga raggiunto il tuo Stop-Loss. Riduci la leva (idealmente ×1 Spot) o avvicina lo Stop-Loss.'; },
      verdictCritMsg: function (riskPct, lev) { return 'Rischiare il ' + riskPct + '% per operazione o usare una leva ×' + lev + ' espone il conto a una serie negativa rovinosa. I trader disciplinati restano tra lo 0,5% e il 2% e privilegiano lo Spot.'; },
      verdictWarnTag: 'Rischio elevato — prudenza',
      verdictLowRRMsg: function (rr, wr) { return 'Il tuo rapporto R:R (' + rr.toFixed(2).replace('.', ',') + ':1) è inferiore a 1,5:1: ti servirà una percentuale di successo elevata (' + wr.toFixed(1).replace('.', ',') + '%) per restare profittevole.'; },
      verdictAggMsg: function (riskPct, lev) { return 'Esposizione aggressiva (' + riskPct + '% di rischio o leva ×' + lev + '). Verifica che questo assetto resti sostenibile anche dopo 5 perdite consecutive.'; },
      scenarios: {
        breakout: {
          title: 'Breakout con volumi elevati',
          timeframe: 'Esempio didattico · 4H',
          levelLabel: 'Resistenza 82.000 € superata',
          asks: [
            { p: '84.150 €', q: '2,40 BTC', w: 58 },
            { p: '84.050 €', q: '1,65 BTC', w: 40 },
            { p: '83.960 €', q: '0,95 BTC', w: 24 }
          ],
          spread: 'Spread: 20 € (0,02%)',
          bids: [
            { p: '83.940 €', q: '3,80 BTC', w: 86 },
            { p: '83.850 €', q: '4,20 BTC', w: 94 },
            { p: '83.700 €', q: '2,90 BTC', w: 68 }
          ],
          shows: 'Il prezzo consolida sotto gli 82.000 €, poi rompe con decisione con una forte candela rialzista e volumi pari a 2× la media, seguiti da un retest ordinato.',
          novice: 'Il principiante compra spesso troppo tardi in cima alla candela verde senza Stop-Loss, oppure vende in preda al panico al primo leggero retest.',
          pro: 'Attende una chiusura confermata sopra il livello o un retest dell’ex resistenza diventata supporto, con Stop-Loss chiaro sotto 81.500 € e rischio limitato all’1%.'
        },
        rejection: {
          title: 'Rifiuto su resistenza (ombra superiore)',
          timeframe: 'Esempio didattico · Giornaliero',
          levelLabel: 'Resistenza maggiore 85.000 €',
          asks: [
            { p: '81.350 €', q: '4,60 BTC', w: 96 },
            { p: '81.240 €', q: '3,90 BTC', w: 82 },
            { p: '81.150 €', q: '3,10 BTC', w: 66 }
          ],
          spread: 'Spread: 30 € (0,04%)',
          bids: [
            { p: '81.120 €', q: '1,10 BTC', w: 28 },
            { p: '81.020 €', q: '1,40 BTC', w: 34 },
            { p: '80.900 €', q: '1,85 BTC', w: 46 }
          ],
          shows: 'In prossimità degli 85.000 €, si forma una lunga ombra superiore con forti volumi: i venditori assorbono tutta la pressione in acquisto e respingono il prezzo sotto l’apertura.',
          novice: 'Compra direttamente contro la resistenza per paura di «perdere il treno», poi subisce la discesa sperando in un rimbalzo.',
          pro: 'Non compra mai direttamente contro una resistenza maggiore: attende una chiusura di rottura confermata oppure un ritracciamento verso un supporto inferiore ben definito.'
        },
        squeeze: {
          title: 'Trappola FOMO / Squeeze (falsa rottura)',
          timeframe: 'Esempio didattico · 1H',
          levelLabel: 'Falsa rottura 83.500 €',
          asks: [
            { p: '81.260 €', q: '3,40 BTC', w: 78 },
            { p: '81.180 €', q: '2,80 BTC', w: 66 },
            { p: '81.090 €', q: '2,25 BTC', w: 54 }
          ],
          spread: 'Spread: 60 € (volatile)',
          bids: [
            { p: '81.030 €', q: '0,90 BTC', w: 22 },
            { p: '80.920 €', q: '1,35 BTC', w: 34 },
            { p: '80.800 €', q: '2,10 BTC', w: 52 }
          ],
          shows: 'Un’accelerazione verticale attira gli acquirenti FOMO a leva, poi il prezzo rientra bruscamente sotto gli 83.500 €, innescando una cascata di liquidazioni.',
          novice: 'Entra con un ordine Market in leva ×10 dopo un +3% in 15 minuti perché «tutti dicono che sta esplodendo».',
          pro: 'Non insegue mai una candela verticale. Lascia sfogare il mercato, privilegia un ordine Limit ragionato e tiene i risparmi di lungo periodo completamente separati su Hardware Wallet.'
        }
      }
    },

    cert: {
      defaultName: 'Studente Sovrano',
      rankFinal: 'Trader esperto (L6 · Diploma finale)',
      statusPassed: 'ESAME FINALE LIVELLO 6 SUPERATO',
      statusPreview: 'ANTEPRIMA IN CORSO',
      eyebrow: 'SATONA ACADEMY · ATTESTATO DI COMPLETAMENTO',
      title: 'Certificato di Sovranità &amp; Mercati',
      awardedTo: 'Rilasciato localmente a',
      subtitle: 'Per aver completato il percorso formativo su autonomia Bitcoin, sicurezza BIP39 e disciplina sui mercati.',
      boxRank: 'GRADO RAGGIUNTO',
      boxLessons: 'LEZIONI COMPLETATE',
      boxXp: 'ESPERIENZA TOTALE',
      issuedDate: 'EMESSO IL: ',
      footerNote: 'Documento strettamente didattico generato al 100% localmente nel browser — nessun dato trasmesso.',
      statusUnlocked: function (xp) { return '✓ Esame finale superato · Grado «Trader esperto» (' + xp + ' XP)'; },
      statusCurrent: function (rank, done, total, xp) { return 'Stato attuale: ' + rank + ' · ' + done + ' / ' + total + ' lezioni · ' + xp + ' XP'; },
      hidePreview: 'Nascondi anteprima',
      showPreview: 'Anteprima certificato',
      filename: 'satona-academy-certificato.svg'
    }
  }
};
