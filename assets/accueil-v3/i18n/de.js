/* ==========================================================================
   SATONA v3 — Deutsch (DE) i18n-Wörterbuch (assets/accueil-v3/i18n/de.js)
   Modulares Wörterbuch für v3.js, howitworks.js, product.js, faq-v3.js,
   tools-v3.js & academy-v3.js. Identisches Schema wie en.js.
   ========================================================================== */
window.SATONA_I18N = {
  lang: 'de',
  locale: 'de-DE',

  v3: {
    casesToPunch: function (n) { return n + ' Feld' + (n !== 1 ? 'er' : '') + ' zu körnen'; },
    pause: '❚❚ Pause',
    play: '▶ Abspielen'
  },

  howitworks: {
    defaultVideoTitle: 'SATONA-Video',
    checkComplete: function (done, total) { return done + ' / ' + total + ' · Vollständig ✓'; },
    checkProgress: function (done, total) { return done + ' / ' + total + ' geprüft'; },
    wordSvgTitle: function (w, face, ring) { return 'Wort #' + w + ' (' + (face === 'recto' ? 'Vorderseite' : 'Rückseite') + ' · Ring ' + ring + ')'; },
    selectSlotAria: function (w) { return 'Wortplatz ' + w + ' auswählen'; },
    slotMetaHtml: function (slot, face, ring) { return 'Platz <strong>#' + slot + '</strong> · ' + (face === 'recto' ? 'Vorderseite' : 'Rückseite') + ' · Ring ' + ring; },
    punchCount: function (ones, bits) { return ones + ' Feld' + (ones !== 1 ? 'er' : '') + ' zu körnen · ' + bits; },
    chooseWord: 'BIP39-Wort auswählen',
    faceCaptionRecto: 'Aktive Seite: <strong>VORDERSEITE · Wörter 1 bis 12</strong>',
    faceCaptionVerso: 'Aktive Seite: <strong>RÜCKSEITE · Wörter 13 bis 24 (Seed Never Dies)</strong>',
    bipCountQuery: function (count) { return count + ' Ergebnis' + (count !== 1 ? 'se' : '') + ' von 2.048 · zum Körnen anklicken'; },
    bipCountAll: '2.048 Wörter angezeigt (0000 → 2047) · scrollen oder filtern',
    toggleCellAria: function (pos, weight) { return 'Feld ' + pos + ' umschalten (Wertigkeit ' + weight + ')'; }
  },

  product: {
    zones: {
      france: {
        href: 'https://buy.stripe.com/5kQaEX87h0m063F4dL0oM01',
        cta: 'In Frankreich bestellen · 49,90 €',
        stickyPrice: '49,90 €',
        stickyZone: 'Frankreich · Kostenloser Versand'
      },
      europe: {
        href: 'https://buy.stripe.com/fZuaEX5Z9b0EbnZaC90oM02',
        cta: 'In Europa bestellen · 62,80 €',
        stickyPrice: '62,80 €',
        stickyZone: 'Europa · inkl. 12,90 € Versand'
      }
    }
  },

  faq: {
    collapseAll: 'Alle einklappen',
    expandAll: 'Alle ausklappen',
    noResults: function (q) { return 'Keine Ergebnisse für „' + q + '“'; },
    resultsFor: function (n, q) { return n + (n !== 1 ? ' Ergebnisse' : ' Ergebnis') + ' für „' + q + '“'; },
    questionsShown: function (n) { return n + (n !== 1 ? ' Fragen angezeigt' : ' Frage angezeigt'); },
    secReady: function (done, total) { return 'Bereit für das Offline-Körnen (' + done + '/' + total + ')'; },
    secChecked: function (done, total) { return done + ' / ' + total + ' Punkte geprüft'; }
  },

  tools: {
    zeroSum: '0 = 0 (kein Feld gekörnt)',
    casesToMark: function (n) { return n + ' Feld' + (n !== 1 ? 'er' : '') + ' zu markieren'; },
    casesPunched: function (n) { return n + ' Feld' + (n !== 1 ? 'er' : '') + ' gekörnt'; },
    errEmpty: 'Geben Sie ein BIP39-Wort oder einen Index zwischen 0 und 2047 ein.',
    errSingleWord: 'Geben Sie jeweils nur ein einzelnes BIP39-Wort ein (niemals Ihre vollständige Seed Phrase).',
    errIndexRange: 'Der Index muss zwischen 0 und 2047 liegen.',
    errNotInBip39: function (w) { return '„' + w + '“ steht nicht in der offiziellen englischen BIP39-Wortliste.'; },
    errIntRange: 'Geben Sie eine ganze Zahl zwischen 0 und 2047 ein.',
    errBits11: 'Geben Sie genau 11 Zeichen ein, die nur aus 0 und 1 bestehen.',
    all: 'Alle',
    inspect: 'Prüfen',
    binaryLink: 'Binär →',
    coinLink: 'Platte →',
    noWordFound: 'Kein passendes Wort in der BIP39-Wortliste gefunden.',
    showingCap: function (cap, total) { return cap + ' von ' + total + ' passenden Wörtern angezeigt (vollständige Liste: 2.048 Wörter, 0000 → 2047).'; },
    wordsShown: function (n) { return n + ' Wort' + (n !== 1 ? 'e' : '') + ' von 2.048 angezeigt.'; },
    showAllResults: function (n) { return 'Alle Ergebnisse anzeigen (' + n + ')'; },
    keepTyping: 'Tippen Sie weiter oder wählen Sie ein Wort aus der BIP39-Wortliste.',
    toggleBitAria: function (bitNum, weight) { return 'Bit ' + bitNum + ' umschalten (Wertigkeit ' + weight + ')'; },
    dualViewHtml: 'Ansicht: <strong>VORDERSEITE (1–12) + RÜCKSEITE (13–24)</strong>',
    activeFaceRectoHtml: 'Aktive Seite: <strong>VORDERSEITE · Wörter 1 bis 12</strong>',
    activeFaceVersoHtml: 'Aktive Seite: <strong>RÜCKSEITE · Wörter 13 bis 24</strong>',
    wordSvgTitle: function (w, face, ring) { return 'Wort #' + w + ' (' + (face === 'recto' ? 'Vorderseite' : 'Rückseite') + ' · Ring ' + ring + ')'; },
    cellSvgTitle: function (w, bitNum, weight) { return 'Wort #' + w + ' · Bit ' + bitNum + ' (Wertigkeit ' + weight + ') — zum Umschalten klicken'; },
    wordLabel: 'Wort',
    emptySlotHtml: function (slot) { return '<small>Wort #' + slot + '</small><span style="color:var(--steel)">Leer — Wort eingeben oder Feld anklicken</span>'; },
    slotMeta: function (slot, face, ring) { return 'Platz #' + slot + ' · ' + (face === 'recto' ? 'Vorderseite' : 'Rückseite') + ' · Ring ' + ring; },
    slotBitAria: function (slot, bitNum, weight) { return 'Wort ' + slot + ', Bit ' + bitNum + ' (Wertigkeit ' + weight + ')'; },
    binaryPrefix: 'Binär',
    clickCellHint: 'Klicken Sie ein beliebiges Feld (1024 → 1) oder direkt auf die Platte, um live zu decodieren.',
    statsHtml: function (valid, punches) { return '<strong>' + valid + ' / 24</strong> gültige Wörter · <strong>' + punches + '</strong> Körnungen'; },
    wordPlaceholder: function (w) { return 'Wort ' + w; },
    wordInputAria: function (w) { return 'BIP39-Wort Nummer ' + w; },
    demo12: 'Pädagogisches 12-Wörter-Beispiel geladen (nur Vorderseite — öffentliche Demo-Wörter).',
    demo24: 'Pädagogisches 24-Wörter-Beispiel geladen (Vorderseite 1–12 + Rückseite 13–24 — öffentliche Demo-Wörter).',
    plateReset: 'Platte zurückgesetzt.'
  },

  academy: {
    ranks: ['Einsteiger', 'Eingeweihter', 'Autonom', 'Wächter', 'Unvergänglich', 'Souverän', 'Erfahrener Trader'],

    glossary: {
      inflation: {
        title: 'Inflation',
        def: 'Allgemeiner Anstieg des Preisniveaus im Laufe der Zeit. Praktisch bedeutet das: Mit 100 € kauft man heute weniger Güter als noch vor zehn Jahren.'
      },
      blockchain: {
        title: 'Blockchain',
        def: 'Ein gemeinsames digitales Register, das von tausenden Computern weltweit geprüft wird. Einmal geschrieben und bestätigt, lässt sich kein Eintrag mehr löschen.'
      },
      bitcoin: {
        title: 'Bitcoin (BTC)',
        def: 'Die erste Kryptowährung (2009), fest auf 21 Millionen Einheiten begrenzt. Sie ermöglicht das Senden und Aufbewahren von Wert ganz ohne Bank.'
      },
      satoshi: {
        title: 'Satoshi (sat)',
        def: 'Die kleinste Einheit eines Bitcoins: 1 BTC = 100.000.000 Satoshis. Sie können bereits für 10 € oder 20 € Bitcoin kaufen, ohne einen ganzen BTC zu benötigen.'
      },
      ethereum: {
        title: 'Ethereum (ETH)',
        def: 'Eine programmierbare Blockchain für dezentrale Finanzanwendungen und automatisierte Verträge (Smart Contracts).'
      },
      stablecoin: {
        title: 'Stablecoin',
        def: 'Eine Kryptowährung, die an eine klassische Währung (wie Euro oder US-Dollar, z. B. EURC oder USDC) gekoppelt ist, um Kursschwankungen zu minimieren.'
      },
      volatilite: {
        title: 'Volatilität',
        def: 'Die Schwankungsbreite des Kurses eines Vermögenswerts nach oben und unten. Ein volatiler Wert kann in einer Woche 10 % zulegen – oder ebenso viel verlieren.'
      },
      liquidite: {
        title: 'Liquidität',
        def: 'Die Leichtigkeit, mit der ein Vermögenswert schnell gekauft oder verkauft werden kann, ohne seinen Marktpreis stark zu bewegen.'
      },
      dca: {
        title: 'DCA (Dollar-Cost Averaging)',
        def: 'Regelmäßiger Kauf eines festen kleinen Betrags in festen Abständen (z. B. 25 € pro Monat), um den durchschnittlichen Einstiegspreis zu glätten statt den Markt zu timen.'
      },
      spread: {
        title: 'Spread',
        def: 'Die Differenz zwischen dem von einer Plattform angebotenen Preis und dem tatsächlichen Marktpreis. Genau dort verstecken „0 %-Gebühren“-Apps häufig ihre Kosten.'
      },
      wallet: {
        title: 'Wallet',
        def: 'Eine App oder ein dediziertes Gerät, das Ihre privaten Schlüssel verwaltet und Ihre Transaktionen signiert. Ihre Bitcoins verbleiben stets auf der Blockchain.'
      },
      seed: {
        title: 'Seed Phrase (Wiederherstellungsphrase)',
        def: 'Eine Folge aus 12 oder 24 Wörtern (BIP39-Standard), mit der Sie den vollständigen Zugriff auf Ihr Wallet wiederherstellen, falls Ihr Smartphone oder Hardware Wallet verloren geht oder defekt ist.'
      },
      mica: {
        title: 'MiCA / Regulierte Börsen',
        def: 'Der europäische Regulierungsrahmen (MiCA sowie nationale Zulassungen wie BaFin oder PSAN), der lizenzierte Krypto-Plattformen in Europa regelt.'
      },
      frais: {
        title: 'Netzwerkgebühren',
        def: 'Eine geringe Gebühr an die Teilnehmer, die die Blockchain absichern, damit Ihre Transaktion validiert und in einen Block aufgenommen wird.'
      },
      hash: {
        title: 'Hash (SHA-256-Fingerabdruck)',
        def: 'Ein eindeutiger 64-stelliger digitaler Fingerabdruck, der aus einem Datenblock berechnet wird. Ändert man ein einziges Zeichen, verändert sich der gesamte Hash: der Lawineneffekt.'
      },
      noeud: {
        title: 'Node (Netzwerkknoten)',
        def: 'Ein Computer, auf dem die Bitcoin-Software läuft, um jede Transaktion und jeden Block unabhängig anhand der Protokollregeln zu prüfen – ohne jemandem vertrauen zu müssen.'
      },
      minage: {
        title: 'Mining & Miner',
        def: 'Der Prozess, Transaktionen in Kandidatenblöcken zu bündeln und Rechenarbeit (Proof of Work) nachzuweisen, um sie der Blockchain vorzuschlagen.'
      },
      'preuve-de-travail': {
        title: 'Proof of Work',
        def: 'Ein Mechanismus, bei dem Miner echte, kostspielige Rechenleistung aufwenden müssen, um jeden Block zu versiegeln – das Umschreiben der Historie wird dadurch wirtschaftlich unmöglich.'
      },
      'cle-privee': {
        title: 'Privater Schlüssel (Private Key)',
        def: 'Ein kryptografisches Geheimnis, das die Signatur zur Freigabe einer Ausgabe erzeugt. Er darf niemals geteilt oder auf einer Website eingegeben werden.'
      },
      'cle-publique': {
        title: 'Öffentlicher Schlüssel (Public Key)',
        def: 'Ein mathematisch (in einer Richtung) aus dem privaten Schlüssel abgeleiteter Schlüssel. Er prüft Ihre Signaturen und erzeugt Ihre Empfangsadressen.'
      },
      adresse: {
        title: 'Bitcoin-Adresse',
        def: 'Eine öffentliche Kennung (wie eine IBAN), die Sie bedenkenlos teilen können, um Bitcoin zu empfangen. Wer eine Adresse kennt, kann damit niemals Guthaben ausgeben.'
      },
      signature: {
        title: 'Digitale Signatur',
        def: 'Ein kryptografischer Nachweis, den Ihr privater Schlüssel erstellt, um eine Transaktion zu autorisieren, ohne den privaten Schlüssel jemals im Netzwerk preiszugeben.'
      },
      utxo: {
        title: 'UTXO (Unspent Transaction Output)',
        def: 'Bitcoin führt keine klassischen Kontostände wie eine Bank, sondern einzelne digitale „Münzen“ aus früheren Transaktionen, die Ihr Wallet beim Ausgeben kombiniert.'
      },
      mempool: {
        title: 'Mempool (Warteschlange)',
        def: 'Der Speicherpool, in dem gültige, gesendete Bitcoin-Transaktionen warten, bis ein Miner sie in einen bestätigten Block aufnimmt.'
      },
      exchange: {
        title: 'Börse (Exchange)',
        def: 'Ein Unternehmen (z. B. Kraken, Coinbase, Bitpanda), bei dem Sie Krypto gegen Euro kaufen oder verkaufen. Solange Guthaben dort liegt, hält die Börse die Schlüssel.'
      },
      custodial: {
        title: 'Custodial (Fremdverwahrung)',
        def: 'Ein Dienst, bei dem ein Dritter (Börse, Bank oder App) Ihre privaten Schlüssel für Sie verwahrt. Bequem für den Einstieg, doch Sie bleiben von diesem Vermittler abhängig.'
      },
      'non-custodial': {
        title: 'Non-Custodial (Selbstverwahrung)',
        def: 'Ein persönliches Wallet, bei dem ausschließlich Sie Ihre privaten Schlüssel und Ihre Seed Phrase kontrollieren. Kein Unternehmen kann Ihr Guthaben einfrieren oder blockieren.'
      },
      'hot-wallet': {
        title: 'Hot Wallet',
        def: 'Ein Software-Wallet (Smartphone oder Desktop), das mit dem Internet verbunden ist. Praktisch für kleine Alltagsbeträge, aber stärker Malware ausgesetzt als ein Hardware Wallet.'
      },
      'cold-storage': {
        title: 'Cold Storage',
        def: 'Vollständig offline gehaltene Aufbewahrung privater Schlüssel (Hardware Wallet + physisches Metall-Backup), unerreichbar für Angriffe aus der Ferne.'
      },
      'hardware-wallet': {
        title: 'Hardware Wallet',
        def: 'Ein kleines dediziertes Elektronikgerät (z. B. Ledger, Trezor, BitBox02), das Ihre privaten Schlüssel offline isoliert und Transaktionen sicher signiert.'
      },
      entropie: {
        title: 'Kryptografische Entropie',
        def: 'Reiner Zufall zur Erzeugung einer Seed Phrase: 128 Bit für 12 Wörter, 256 Bit für 24 Wörter. Echter, unvorhersehbarer Zufall macht ein Erraten unmöglich.'
      },
      bip39: {
        title: 'BIP39-Standard',
        def: 'Bitcoin Improvement Proposal 39: der offene Standard, der Zufallsbits in 12 oder 24 Wörter aus einer offiziellen Liste von 2.048 englischen Wörtern umwandelt.'
      },
      checksum: {
        title: 'Prüfsumme (Checksum)',
        def: 'Ein 4-Bit- (12 Wörter) oder 8-Bit-SHA-256-Fingerabdruck (24 Wörter) im letzten Wort einer BIP39-Seed, damit Wallets Tippfehler oder falsche Reihenfolgen sofort erkennen.'
      },
      binaire: {
        title: '11-Bit-Binärcodierung',
        def: 'Darstellung jedes BIP39-Index (0 bis 2.047) über 11 Bits mit den Wertigkeiten 1024 bis 1 (2¹¹ = 2.048). Genau dieses Prinzip nutzt die SATONA-Platte: Jedes 1-Bit wird gekörnt.'
      },
      laiton: {
        title: 'Massives Messing (SATONA)',
        def: 'Eine dichte, korrosionsbeständige Metalllegierung (SATONA-Platte Ø 40 mm × 3 mm, 31 g, Schmelzpunkt ≈ 930 °C, Druckfestigkeit ≈ 100 MPa).'
      },
      phishing: {
        title: 'Phishing',
        def: 'Ein Betrugsversuch, bei dem eine Website, E-Mail oder ein angeblicher Support nachgeahmt wird, um Ihre Seed Phrase zu stehlen. Kein seriöser Support fragt jemals nach Ihren 12 oder 24 Wörtern.'
      },
      passphrase: {
        title: 'BIP39-Passphrase („25. Wort“)',
        def: 'Eine optionale geheime Zeichenfolge, die zusammen mit Ihrer Seed Phrase ein vollständig getrenntes, verstecktes Wallet erzeugt. Stark gegen physischen Diebstahl, fatal bei Vergessen.'
      },
      bip32: {
        title: 'BIP32 (HD-Wallet)',
        def: 'Standard für hierarchisch-deterministische Ableitung: Eine einzige Seed Phrase erzeugt deterministisch einen Baum aus Milliarden von Schlüsseln und Adressen.'
      },
      bip44: {
        title: 'BIP44 / Ableitungspfad',
        def: 'Eine Konvention zur Konto-Indexierung (z. B. m/84\'/0\'/0\'/0/0 für Bitcoin Native SegWit), mit der verschiedene Wallets aus derselben Seed exakt dieselben Adressen wiederherstellen.'
      },
      multisig: {
        title: 'Multisig (Mehrfachsignatur)',
        def: 'Eine Architektur, die M Signaturen aus N Schlüsseln (z. B. 2-aus-3) für eine Ausgabe verlangt. Beseitigt Single Points of Failure: Ein verlorener oder gestohlener Schlüssel gefährdet Ihr Vermögen nicht.'
      },
      xpub: {
        title: 'Erweiterter öffentlicher Schlüssel (xpub / zpub)',
        def: 'Ein abgeleiteter Schlüssel, mit dem sich neue Empfangsadressen erzeugen und Kontostände im Watch-only-Modus verfolgen lassen, ohne jemals eine Ausgabe signieren zu können.'
      },
      menace: {
        title: 'Bedrohungsmodell',
        def: 'Eine nüchterne Bewertung der realen Risiken für Ihr Vermögen (menschlicher Fehler, Brand, Diebstahl, Handlungsunfähigkeit), um die Sicherheit passend statt überkomplex zu gestalten.'
      },
      slippage: {
        title: 'Slippage',
        def: 'Die Abweichung zwischen dem erwarteten Preis bei einer Market-Order und dem tatsächlichen Ausführungspreis, wenn das Orderbuch nicht tief genug ist.'
      },
      'stop-loss': {
        title: 'Stop-Loss',
        def: 'Eine automatische Order, die eine Position schließt, sobald der Kurs eine vorab definierte Verlustgrenze erreicht, um Ihr verbleibendes Kapital zu schützen.'
      },
      'take-profit': {
        title: 'Take-Profit',
        def: 'Eine automatische Order, die eine Position ganz oder teilweise verkauft, sobald der Kurs das in Ihrem Trading-Plan festgelegte Gewinnziel erreicht.'
      },
      'ratio-rr': {
        title: 'Chance-Risiko-Verhältnis (R:R)',
        def: 'Das Verhältnis zwischen angestrebtem Gewinn und maximal akzeptiertem Verlust eines Trades. Ein R:R von 2:1 bedeutet: 2 € Gewinnziel pro 1 € Risiko.'
      },
      drawdown: {
        title: 'Drawdown',
        def: 'Der prozentuale Rückgang eines Portfolios vom Höchststand bis zum Tiefpunkt. Nach einem Drawdown von −50 % sind +100 % Gewinn nötig, um wieder den Ausgangswert zu erreichen.'
      },
      halving: {
        title: 'Bitcoin-Halving',
        def: 'Die fest programmierte Halbierung der Blockbelohnung für Miner alle 210.000 Blöcke (etwa alle 4 Jahre), die die Ausgabe neuer Bitcoins dauerhaft verlangsamt.'
      },
      'effet-de-levier': {
        title: 'Hebelwirkung (Leverage)',
        def: 'Das Leihen von Kapital bei einer Börse, um eine größere Position als die eigene Sicherheitsleistung zu eröffnen (z. B. ×5, ×10). Vergrößert mögliche Gewinne – und beschleunigt Verluste sowie Liquidationen drastisch.'
      },
      liquidation: {
        title: 'Liquidation',
        def: 'Automatische Zwangsschließung einer gehebelten Position durch die Börse, wenn die Verluste die hinterlegte Margin erreichen – nahezu die gesamte Margin geht dabei verloren.'
      },
      chandelier: {
        title: 'Japanische Kerze (Candlestick)',
        def: 'Chartdarstellung einer Zeiteinheit mit vier Schlüsselpreisen: Eröffnung und Schlusskurs (Kerzenkörper) sowie Hoch und Tief (Dochte).'
      },
      'carnet-ordres': {
        title: 'Orderbuch (Order Book)',
        def: 'Die Echtzeitliste aller offenen Kaufaufträge (Bid) und Verkaufsaufträge (Ask) an einem Markt, geordnet nach Preisniveau und Volumen.'
      },
      'maker-taker': {
        title: 'Maker / Taker',
        def: 'Ein Maker stellt dem Orderbuch über eine Limit-Order Liquidität bereit (meist niedrigere Gebühren); ein Taker entnimmt bestehende Liquidität über eine Market-Order (höhere Gebühren).'
      }
    },

    hub: {
      lessonsUnit: 'Lektionen',
      reviewPalier: function (pNum) { return 'Stufe ' + pNum + ' wiederholen'; },
      continuePalier: function (pNum, done, total) { return 'Stufe ' + pNum + ' fortsetzen (' + done + '/' + total + ')'; },
      confirmReset: 'Zurücksetzen bestätigen?',
      reset: 'Zurücksetzen',
      lessonsFound: function (n) { return n + (n !== 1 ? ' Lektionen gefunden' : ' Lektion gefunden'); },
      noLessonFound: function (q) { return 'Keine Lektion passt zu „' + q + '“. Versuchen Sie „Bitcoin“, „Wallet“, „Seed“ oder „Trading“.'; },
      available: 'Verfügbar',
      comingSoon: 'Demnächst'
    },

    course: {
      lessonDone: '✓ Lektion abgeschlossen (+50 XP)',
      markLessonDone: 'Lektion als abgeschlossen markieren (+50 XP)',
      scorePrefix: 'Ergebnis: ',
      defaultOk: 'Richtige Antwort!',
      defaultErr: 'Nicht ganz.',
      examUnanswered: function (rem, total) { return '<strong>Es ' + (rem !== 1 ? 'fehlen noch ' + rem + ' Antworten' : 'fehlt noch 1 Antwort') + '.</strong> Wählen Sie für alle ' + total + ' Fragen eine Antwort aus, bevor Sie abgeben.'; },
      examPassHeader: function (score, total) { return 'Prüfung bestanden · ' + score + ' / ' + total + ' · +150 XP'; },
      examPassTitle: function (rank) { return 'Herzlichen Glückwunsch! Sie haben den Rang „' + rank + '“ freigeschaltet.'; },
      examFailScore: function (score, total, minPass) { return 'Ergebnis: ' + score + ' / ' + total + ' (' + minPass + '/' + total + ' erforderlich)'; },
      examFailBody: 'Lesen Sie die Erklärungen unter jeder Frage in Ruhe durch und versuchen Sie es gleich noch einmal – echtes Verständnis zählt mehr als Auswendiglernen.',
      examMeta: {
        p0: {
          rank: 'Eingeweihter',
          summary: 'Sie beherrschen nun die Grundlagen digitalen Geldes, die großen Krypto-Kategorien, Volatilität sowie die typischen Fallstricke beim ersten Kauf.',
          nextHref: 'test-academy-palier-1-v3.html',
          nextLabel: 'Weiter zu Stufe 1 — Bitcoin →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Meinen Rang im Hub ansehen'
        },
        p1: {
          rank: 'Autonom',
          summary: 'Sie verstehen, wie Bitcoin im Kern funktioniert: SHA-256-verkettete Blöcke, Nodes und Miner, kryptografische Schlüssel sowie den gesamten Lebenszyklus einer Transaktion.',
          nextHref: 'test-academy-palier-2-v3.html',
          nextLabel: 'Weiter zu Stufe 2 — Wallets →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Meinen Rang im Hub ansehen'
        },
        p2: {
          rank: 'Wächter',
          summary: 'Sie wissen genau, wo Ihre Bitcoins liegen, warum die Kontrolle über Ihre Schlüssel entscheidend ist und wie ein Hardware Wallet Ihre Signaturen offline schützt.',
          nextHref: 'test-academy-palier-3-v3.html',
          nextLabel: 'Weiter zu Stufe 3 — Seed & BIP39 →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Meinen Rang im Hub ansehen'
        },
        p3: {
          rank: 'Unvergänglich',
          summary: 'Sie beherrschen den BIP39-Standard von Grund auf: 128/256-Bit-Entropie, die 2.048-Wörter-Liste, 11-Bit-Binärcodierung, Prüfsummen und Offline-Wiederherstellung.',
          nextHref: 'test-academy-palier-4-v3.html',
          nextLabel: 'Weiter zu Stufe 4 — Krypto schützen →',
          altHref: 'test-visualizer-v3.html',
          altLabel: '24-Wörter-Visualisierer testen'
        },
        p4: {
          rank: 'Souverän',
          summary: 'Sie wissen, wie Sie Ihr Backup gegen Feuer, Wasser, Zeit und Phishing absichern und eine diskrete, widerstandsfähige physische Aufbewahrung organisieren.',
          nextHref: 'test-academy-palier-5-v3.html',
          nextLabel: 'Weiter zu Stufe 5 — Souveränität & Architektur →',
          altHref: 'test-product-v3.html',
          altLabel: 'Das SATONA-Kit entdecken'
        },
        p5: {
          rank: 'Erfahrener Trader',
          summary: 'Sie beherrschen fortgeschrittene Souveränitätsarchitekturen: Passphrases, BIP32/BIP44, 2-aus-3-Multisig, Nachlassprotokolle und realistische Bedrohungsmodelle.',
          nextHref: 'test-academy-palier-6-v3.html',
          nextLabel: 'Weiter zu Stufe 6 — Märkte & Trading →',
          altHref: 'test-security-v3.html',
          altLabel: 'Sicherheits-Checkliste prüfen'
        },
        p6: {
          rank: 'Erfahrener Trader',
          summary: 'Gesamtes Curriculum gemeistert! Sie lesen Orderbücher und Candlesticks, bemessen Positionen diszipliniert, meiden Hebelfallen und sichern langfristiges Vermögen offline auf Hardware Wallet + SATONA.',
          nextHref: '#certificat-satona',
          nextLabel: 'Mein SATONA-Zertifikat erstellen →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Meinen Fortschritt im Hub ansehen'
        }
      }
    },

    simP0: {
      fmtEur: function (n) { return n.toFixed(2).replace('.', ',') + ' €'; },
      fmtAmt: function (n) { return n + ' €'; },
      pctOfDeposit: function (pct) { return pct.toFixed(1).replace('.', ',') + ' % Ihrer Einzahlung'; },
      vsDeposit: function (diff, fmt) { return (diff >= 0 ? '+' : '−') + fmt(Math.abs(diff)) + ' ggü. Einzahlung'; },
      app: {
        sovLabel: 'Niedrig (App-Verwahrung)',
        sovSub: 'Sie halten ein Versprechen, nicht Ihre Schlüssel',
        takeaway: function (amount) { return '„0 %-Gebühren“-Apps verlangen fast immer einen versteckten Spread von rund 2,5 % bis 4 %. Bei ' + amount + ' € starten Sie im Minus, noch bevor sich der Markt bewegt – und Ihre Mittel bleiben beim Vermittler.'; }
      },
      dca: {
        sovLabel: 'Mittel',
        sovSub: 'Überschaubare Gebühren, ideal für den Start',
        takeaway: function () { return 'Ein regelmäßiger Sparplan (DCA) über eine regulierte europäische Börse hält die Gebühren bei ca. 0,5 % und verhindert emotionales Timing. Sobald Ihr Bestand relevant wird, folgt der Wechsel auf Ihr eigenes Wallet.'; }
      },
      self: {
        sovLabel: 'Vollständig (Selbstverwahrung)',
        sovSub: 'Ihre Schlüssel, Ihre Souveränität',
        takeaway: function (amount) {
          return amount < 100
            ? 'Die Souveränität ist vollständig, doch bei einem kleinen Betrag (' + amount + ' €) fallen fixe Auszahlungsgebühren (~1,50 €) prozentual stärker ins Gewicht. Tipp: Mehrere DCA-Käufe bündeln und gesammelt auf das eigene Wallet auszahlen.'
            : 'Ab ' + amount + ' € bleiben fixe Netzwerkgebühren (~1,50 €) prozentual sehr moderat, und Sie genießen volle Souveränität: Ihre Bitcoins hängen von keiner Plattform mehr ab.';
        }
      }
    },

    simChain: {
      defaults: [
        'Alice sendet 0,25 BTC an Bob',
        'Bob sendet 0,10 BTC an Claire',
        'Claire zahlt 0,04 BTC an das SATONA-Atelier'
      ],
      tamperValue: 'Alice sendet 2,50 BTC an Bob',
      validPill: 'Gültige Kette',
      tamperedPill: 'Manipulierter Block',
      cascadePill: 'Kaskade gebrochen',
      statusBroken: function (blockNum) { return 'Kette unterbrochen / manipuliert — sofortige Erkennung ab Block #' + blockNum; },
      statusValid: 'Gültige Kette · 3 Blöcke versiegelt und per SHA-256 geprüft',
      explainValid: '<strong>Intakte Kette:</strong> Jeder Block bezieht den SHA-256-Hash des vorherigen Blocks in seine eigene Berechnung ein. Ändern Sie eine einzige Ziffer oder einen Buchstaben in <strong>Block #1</strong> (z. B. 0,25 auf 0,26), um den Dominoeffekt zu beobachten.',
      explainBroken: function (blockNum) { return '<strong>Kryptografischer Dominoeffekt erkannt!</strong> Die Änderung in Block #' + blockNum + ' hat dessen SHA-256-Fingerabdruck vollständig verändert. Da der nächste Block von diesem Fingerabdruck abhängt, wird der gesamte Rest der Kette für Bitcoin-Nodes sofort ungültig.'; }
    },

    walletWiz: {
      hybridTrade: {
        title: 'Hybride Architektur: liquides Konto (10–20 %) + Hardware Wallet & SATONA-Platte (80–90 %)',
        sov: 'Souveränität: Maximal für das Kernvermögen',
        summary: 'Vermischen Sie bei nennenswertem Kapital und regelmäßiger Aktivität niemals Ihr Trading-Budget mit langfristigen Ersparnissen. Halten Sie nur das aktiv benötigte Kapital auf einer regulierten Börse und sichern Sie den Kern Ihres Vermögens offline auf einem Hardware Wallet mit massivem Messing-Backup.',
        rules: [
          'Lassen Sie niemals mehr als 10–20 % Ihres Bestands auf einer Börse – egal wie renommiert sie ist.',
          'Erzeugen Sie Ihre Seed Phrase offline auf dem Hardware Wallet und körnen Sie sie in eine SATONA-Metallplatte (niemals als Foto oder in der Cloud).',
          'Prüfen Sie vor jeder Überweisung Empfangsadresse und Betrag direkt auf dem physischen Display Ihres Hardware Wallets.'
        ]
      },
      coldStorage: {
        title: 'Offline-Hardware-Wallet + physisches SATONA-Backup aus massivem Messing',
        sov: 'Souveränität: Maximal (Cold Storage)',
        summary: 'Ihre Priorität ist langfristiger Schutz. Ein Hardware Wallet (Ledger, Trezor, BitBox02 …) isoliert Ihre privaten Schlüssel vom Internet, während die 11-Bit-BIP39-Körnung auf SATONA-Messing Ihre Seed Phrase über Jahrzehnte gegen Feuer, Wasser und Alterung schützt.',
        rules: [
          'Kaufen Sie Ihr Hardware Wallet ausschließlich im offiziellen Shop des Herstellers – niemals gebraucht.',
          'Betrachten Sie das Gerät als ersetzbar und die Seed Phrase als unersetzlich: Testen Sie zuerst einen kleinen Betrag, bevor Sie größere Summen übertragen.',
          'Bewahren Sie Ihre SATONA-Platte an einem diskreten, sicheren Ort auf und tippen Sie Ihre 24 Wörter niemals auf einer Computertastatur ein.'
        ]
      },
      mobileStarter: {
        title: 'Seriöses Non-Custodial-Mobile-Wallet (z. B. BlueWallet / Green) — schrittweiser Einstieg',
        sov: 'Souveränität: Hoch (mobile Selbstverwahrung)',
        summary: 'Unter 200 € und mit Wunsch nach einfachem Einstieg benötigen Sie noch keine dedizierte Hardware. Ein bewährtes Non-Custodial-Mobile-Wallet vermittelt Ihnen ab heute die Kontrolle über Schlüssel und Seed Phrase bei begrenztem finanziellem Risiko.',
        rules: [
          'Notieren Sie Ihre 12 oder 24 Wörter sofort offline auf Papier (niemals einen Screenshot machen).',
          'Aktivieren Sie biometrische Sperre und eine eigene PIN auf Ihrem Smartphone.',
          'Sobald Ihr Bestand einige hundert Euro übersteigt, wechseln Sie auf ein Hardware Wallet mit Metall-Backup.'
        ]
      },
      twoPockets: {
        title: 'Zwei-Töpfe-Strategie: Regulierte Börse (MiCA) für Orders + eigenes Wallet zum Sichern von Gewinnen',
        sov: 'Souveränität: Kontrolliert hybrid',
        summary: 'Für häufiges Kaufen und Verkaufen mit moderaten Beträgen erspart eine regulierte Börse Netzwerkgebühren bei jeder Bewegung. Machen Sie es sich jedoch zur festen Regel, Gewinne regelmäßig auf Ihr eigenes Non-Custodial-Wallet auszulagern.',
        rules: [
          'Aktivieren Sie eine starke 2FA (TOTP-Authenticator-App oder Hardware-Sicherheitsschlüssel – niemals nur SMS) auf Ihrer Börse.',
          'Legen Sie eine feste Auszahlungsschwelle fest (z. B. Übertrag auf das eigene Wallet ab jeweils 500 €).',
          'Denken Sie an die goldene Regel: Solange Guthaben auf einer Börse liegt, hält die Börse die Schlüssel.'
        ]
      },
      dcaProgressive: {
        title: 'Schrittweises DCA-Sparen: Heute Non-Custodial-Wallet → ab Zielschwelle Hardware Wallet + SATONA',
        sov: 'Souveränität: Hoch & skalierbar',
        summary: 'Die ideale Balance aus Einfachheit und Autonomie: Kaufen Sie ruhig nach festem Plan, bündeln Sie Ihre Bitcoins auf einem Wallet, dessen Schlüssel nur Sie kontrollieren, und wechseln Sie ins Cold Storage (Hardware Wallet + Messingplatte), sobald der Betrag für Sie wirklich zählt.',
        rules: [
          'Bündeln Sie Auszahlungen von der Börse (z. B. vierteljährlich), um Netzwerkgebühren zu minimieren und saubere UTXOs zu behalten.',
          'Teilen Sie niemals Ihre Seed Phrase: Kein seriöser Support fragt jemals danach.',
          'Sobald Ihr Bestand es rechtfertigt, sichern Sie ihn über ein Hardware Wallet mit Backup auf massivem SATONA-Messing.'
        ]
      }
    },

    lab11: {
      zeroExpr: '0 (kein Feld gekörnt)',
      sumHtml: function (expr, padIdx, word, count) {
        return 'Binäre Zerlegung: <code>' + expr + '</code> → Index <code>#' + padIdx + '</code> → BIP39-Wort <strong>' + word + '</strong> (' + count + ' Körnschlag' + (count !== 1 ? 'e' : '') + ' auf der SATONA-Platte).';
      },
      indexRangeErr: 'Der BIP39-Index muss zwischen 0 und 2047 liegen.',
      prefixMatch: function (word, padIdx) { return 'Erste 4 Buchstaben erkannt → „' + word + '“ (#' + padIdx + ').'; },
      notFoundErr: 'Wort nicht in der offiziellen BIP39-Wortliste gefunden (2.048 englische Wörter).'
    },

    crashTest: {
      fire: {
        title: 'Szenario: Wohnungsbrand (~600 bis 800 °C)',
        desc: 'Ein Wohnungsbrand erreicht innerhalb weniger Minuten 600 bis 800 °C. Jedes brennbare oder Kunststoff-Medium ist vernichtet, noch bevor die Feuerwehr eintrifft.',
        cards: [
          { name: 'Papier / Notizbuch', status: 'fail', badge: 'Zerstört', text: 'Papier entzündet sich bei ca. 233 °C. Innerhalb von Sekunden werden alle 24 Wörter zu unlesbarer Asche.' },
          { name: 'USB-Stick / SSD', status: 'fail', badge: 'Zerstört', text: 'Das Kunststoffgehäuse schmilzt und Flash-Speicherzellen fallen weit unter 200 °C dauerhaft aus.' },
          { name: 'Cloud / Handyfoto', status: 'warn', badge: 'Kompromittiert', text: 'Die Datei überlebt auf fremden Servern, setzt Ihre Seed jedoch dauerhaft Online-Angreifern aus.' },
          { name: 'SATONA Massives Messing', status: 'ok', badge: 'Übersteht', isSatona: true, text: 'Schmelzpunkt ≈ 930 °C, 3 mm Stärke (31 g). Tief ins Metall geschlagene konische Körnungen bleiben nach dem Abkühlen lesbar.' }
        ]
      },
      water: {
        title: 'Szenario: Überschwemmung, Wasserschaden oder feuchter Keller',
        desc: 'Wasser, Schlamm, anhaltende Feuchtigkeit und Schimmel zerstören empfindliche Datenträger über Monate hinweg lautlos.',
        cards: [
          { name: 'Papier / Notizbuch', status: 'fail', badge: 'Zerstört', text: 'Tinte verläuft, Papier reißt oder schimmelt. Eine teilweise unlesbare Seed wird unbrauchbar.' },
          { name: 'USB-Stick / SSD', status: 'fail', badge: 'Zerstört', text: 'Schnelle Oxidation der Kontakte und interne Kurzschlüsse zerstören die Elektronik.' },
          { name: 'Cloud / Handyfoto', status: 'warn', badge: 'Kompromittiert', text: 'Vor Wasser zu Hause sicher, aber dauerhaft Kontoübernahmen, iCloud-/Google-Synchronisation und Datenlecks ausgesetzt.' },
          { name: 'SATONA Massives Messing', status: 'ok', badge: 'Übersteht', isSatona: true, text: 'Dichte, von Natur aus korrosionsbeständige Legierung – ohne Tinte, ohne Elektronik. Einfaches Abspülen genügt.' }
        ]
      },
      crush: {
        title: 'Szenario: Zerquetschung, Einsturz oder schwerer Aufprall',
        desc: 'Ein umstürzendes schweres Möbelstück, ein Teileinsturz oder ein grober Umzug setzen das Backup enormer mechanischer Belastung aus.',
        cards: [
          { name: 'Papier / Notizbuch', status: 'warn', badge: 'Empfindlich', text: 'Hält statischer Last stand, reißt aber unter feuchtem Schutt oder Abrieb sofort.' },
          { name: 'USB-Stick / SSD', status: 'fail', badge: 'Zerstört', text: 'Interne Leiterplatten und Lötstellen brechen bei Aufprall oder Druck sofort.' },
          { name: 'Cloud / Handyfoto', status: 'warn', badge: 'Kompromittiert', text: 'Das Smartphone zerbricht, während die Cloud die Datei behält – um den Preis dauerhafter Internet-Exposition.' },
          { name: 'SATONA Massives Messing', status: 'ok', badge: 'Übersteht', isSatona: true, text: 'Druckfestigkeit ≈ 100 MPa (massive Platte Ø 40 mm × 3 mm). Tief gekörnte Markierungen bleiben vollständig intakt.' }
        ]
      },
      time: {
        title: 'Szenario: Langzeitlagerung (10 bis 20 Jahre unberührt)',
        desc: 'Bitcoin-Ersparnisse sind für Jahrzehnte gedacht. Der leise Feind ist der langsame Materialverfall.',
        cards: [
          { name: 'Papier / Notizbuch', status: 'warn', badge: 'Gealtert', text: 'Vergilbung, verblassende Tinte durch Licht oder Luftfeuchtigkeit und brüchiges Papier über die Jahre.' },
          { name: 'USB-Stick / SSD', status: 'fail', badge: 'Zerstört', text: 'Stromloser Flash-Speicher verliert nach einigen Jahren allmählich seine elektrische Ladung (Bit Rot).' },
          { name: 'Cloud / Handyfoto', status: 'fail', badge: 'Riskant', text: 'Dienstabschaltung, verlorener Kontozugang, Tarifänderungen oder Lecks über ein Jahrzehnt: totale Abhängigkeit von Dritten.' },
          { name: 'SATONA Massives Messing', status: 'ok', badge: 'Übersteht', isSatona: true, text: 'Keine Batterie, keine Elektronik, kein Abo. Messingplatten bleiben über Jahrhunderte hinweg lesbar.' }
        ]
      },
      hack: {
        title: 'Szenario: Fernangriff, Malware oder Phishing',
        desc: 'Schadsoftware durchsucht Ihren PC oder Ihr Smartphone, oder ein Angreifer übernimmt Ihr E-Mail- oder Cloud-Konto.',
        cards: [
          { name: 'Papier / Notizbuch', status: 'ok', badge: 'Offline', text: 'Für Angreifer aus der Ferne unerreichbar – vorausgesetzt, es wurde nie fotografiert oder online eingetippt.' },
          { name: 'USB-Stick / SSD', status: 'fail', badge: 'Kompromittiert', text: 'Sobald der Stick an einen infizierten Computer angeschlossen wird, liest Malware die Datei in Millisekunden aus.' },
          { name: 'Cloud / Handyfoto', status: 'fail', badge: 'Kompromittiert', text: 'Ziel Nr. 1 für Angreifer: Automatisierte Skripte durchsuchen Fotogalerien (OCR) und Cloud-Laufwerke gezielt nach BIP39-Wörtern.' },
          { name: 'SATONA Massives Messing', status: 'ok', badge: 'Unangreifbar', isSatona: true, text: 'Von Natur aus 100 % offline und Air-gapped: kein Chip, kein USB-Anschluss, kein Funksignal. Aus der Ferne unhackbar.' }
        ]
      },
      theft: {
        title: 'Szenario: Neugierige Blicke oder Gelegenheitseinbruch',
        desc: 'Ein Fremder oder Besucher stößt bei einem kurzen Aufenthalt zufällig auf Ihr Versteck.',
        cards: [
          { name: 'Papier / Notizbuch', status: 'fail', badge: 'Kompromittiert', text: '24 englische Wörter auf Papier sind sofort als Seed erkennbar und in zwei Sekunden abfotografiert.' },
          { name: 'USB-Stick / SSD', status: 'warn', badge: 'Exponiert', text: 'Eine unverschlüsselte Datei ist sofort lesbar; eine verschlüsselte schafft das Risiko, das Passwort zu vergessen.' },
          { name: 'Cloud / Handyfoto', status: 'fail', badge: 'Kompromittiert', text: 'Ein entsperrtes Smartphone oder synchronisiertes Backup liefert die Wörter im Klartext sofort aus.' },
          { name: 'SATONA Massives Messing', status: 'ok', badge: 'Diskret', isSatona: true, text: 'Ø 40 mm Sammlermünzen-Format ohne ein einziges Klartextwort: 11-Bit-Binärpunkte fallen einem eiligen Einbrecher nicht ins Auge.' }
        ]
      }
    },

    threatModel: {
      multisig: {
        title: 'Geografisch verteilte 2-aus-3-Multisig-Architektur',
        resilience: 'Widerstandskraft: Sehr hoch (kein Single Point of Failure)',
        summary: 'Bei substanziellem Vermögen und erhöhtem Diebstahl- oder Katastrophenrisiko sorgt ein 2-aus-3-Quorum (drei getrennte Schlüssel über mindestens zwei Hardware-Hersteller an 3 verschiedenen Orten) dafür, dass kein einzelner Verlust oder Diebstahl Ihre Mittel gefährdet.',
        rules: function (isSolo) {
          return [
            'Sichern Sie jede 24-Wörter-Seed auf einer eigenen SATONA-Metallplatte an 3 geografisch unabhängigen Orten.',
            'Bewahren Sie bei jedem Backup stets eine Kopie des Output-Deskriptors / der xpubs auf: Ohne sie lässt sich der Tresor aus 2 Schlüsseln nicht einfach rekonstruieren.',
            'Führen Sie vor dem Transfer größerer Beträge einen vollständigen Wiederherstellungstest mit einer kleinen Summe durch.',
            isSolo
              ? 'Planen Sie einmal jährlich eine Prüfung aller 3 Standorte sowie Ihres Multisig-Deskriptors ein.'
              : 'Verfassen Sie eine klare Anleitung für Ihre Erben, wo 2 Schlüssel + Deskriptor zu finden sind – ohne die Seeds zu Lebzeiten offenzulegen.'
          ];
        }
      },
      inheritance: {
        title: 'Single-Sig Hardware Wallet + 2 SATONA-Metall-Backups + Nachlassprotokoll',
        resilience: 'Widerstandskraft: Hoch & problemlos übertragbar',
        summary: 'Wenn im Vordergrund steht, dass nicht-technische Angehörige im Ernstfall Ihr Guthaben wiederherstellen können, schlägt verlässliche Einfachheit jede Komplexität. Ein sauber dokumentiertes Standard-BIP39/BIP44-Wallet verhindert versehentlichen Verlust.',
        rules: [
          'Nutzen Sie ein bewährtes Open-Source-Hardware-Wallet (24-Wörter-BIP39, Native-SegWit-BIP84-Pfad) und verzichten Sie auf exotische Konstruktionen.',
          'Körnen Sie Ihre Seed in massives SATONA-Messing (keine Klartextwörter) und lagern Sie sie sicher dort, wo Ihre Vertrauensperson nur im Bedarfsfall Zugang hat.',
          'Verfassen Sie ein klares Begleitschreiben (ohne die Seed hineinzuschreiben!), das Wallet-Modell, Lagerort der SATONA-Platte und die 11-Bit-Decodierung mit der beiliegenden Karte erklärt.',
          'Prüfen Sie das Wiederherstellungsverfahren einmal im Jahr (Seed-Check / Trockentest), damit nichts fehlt.'
        ]
      },
      passphrase: {
        title: 'Single-Sig Hardware Wallet + getrennte BIP39-Passphrase (25. Wort)',
        resilience: 'Widerstandskraft: Hoch gegen physischen Diebstahl',
        summary: 'Eine zusätzliche BIP39-Passphrase („25. Wort“) erzeugt ein separates, verstecktes Wallet. Findet ein Einbrecher Ihre SATONA-Platte, sieht er nur ein Köder-Wallet mit geringem Guthaben, während Ihr Hauptvermögen geschützt bleibt.',
        rules: [
          'Körnen Sie Ihre 24 BIP39-Wörter auf Ihre SATONA-Platte und bewahren Sie die Passphrase auf einem separaten Medium an einem physisch getrennten Ort auf.',
          'Verlassen Sie sich niemals allein auf Ihr Gedächtnis: Eine vergessene Passphrase bedeutet den dauerhaften Verlust des Guthabens.',
          'Halten Sie einen kleinen, realistischen Betrag im Basis-Wallet (ohne Passphrase) als Frühwarnsystem, um eine Kompromittierung sofort zu bemerken.',
          'Wählen Sie eine Passphrase, die sich am Display Ihres Hardware Wallets sauber eingeben lässt (vermeiden Sie verwechselbare Sonderzeichen).'
        ]
      },
      dualSite: {
        title: 'Single-Sig Hardware Wallet + SATONA-Backup an zwei geografischen Standorten',
        resilience: 'Widerstandskraft: Stark gegen Brand, Wasser und lokalen Verlust',
        summary: 'Ein Hardware Wallet für tägliche Signaturen, kombiniert mit einem gekörnten Backup aus massivem SATONA-Messing (≈ 930 °C, ≈ 100 MPa) sowie – sobald der Betrag es rechtfertigt – einer zweiten Kopie an einem weiteren vertrauenswürdigen Ort (Vertrauensperson oder Bankschließfach).',
        rules: [
          'Erzeugen Sie Ihre 24-Wörter-Seed zu 100 % offline auf dem Hardware Wallet – niemals fotografieren oder am PC eintippen.',
          'Körnen Sie jedes Wort in 11-Bit-Binärcode auf SATONA und prüfen Sie jede Zeile doppelt anhand der Wertigkeitssumme (1024..1).',
          'Verifizieren Sie Ihr Backup über die „Recovery Check“-Funktion Ihres Hardware Wallets, bevor Sie größere Beträge senden.',
          'Begrenzen Sie Kopien auf 1 bis 2 wirklich kontrollierte Standorte, um Ihre Angriffsfläche nicht unnötig zu vergrößern.'
        ]
      },
      singleSig: {
        title: 'Sauberes Single-Sig: Hardware Wallet + 1 SATONA-Platte + Wiederherstellungstest',
        resilience: 'Widerstandskraft: Optimal für den Start ohne Bedienfehler',
        summary: 'Bei moderatem Betrag oder Einsteigerprofil ist nicht der Elite-Hacker das größte Risiko, sondern menschliche Fehler (verlorenes Papier, vergessene Passphrase, überkomplexe Konstruktionen). Eine klare, erprobte und getestete Architektur bietet das beste Verhältnis aus Sicherheit und Zuverlässigkeit.',
        rules: [
          'Verzichten Sie auf komplexe Passphrases und Multisig, bis Sie die reguläre BIP39-Wiederherstellung vollständig beherrschen.',
          'Ersetzen Sie Ihren Papierzettel durch eine dauerhafte 11-Bit-Binärkörnung auf massivem SATONA-Messing, diskret zu Hause gelagert.',
          'Vernichten Sie den Papierentwurf, sobald die Körnung geprüft und der Recovery-Check bestanden wurde.',
          'Geben Sie Ihre 24 Wörter niemals auf einer Website, in einer Drittanbieter-App oder auf Bitte eines angeblichen Supports ein.'
        ]
      }
    },

    tradingLab: {
      fmtEur: function (n) { return isFinite(n) ? Math.round(n).toLocaleString('de-DE') + ' €' : '—'; },
      fmtEurDec: function (n) { return isFinite(n) ? n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €' : '—'; },
      fmtPct: function (n, dec) { return n.toFixed(dec).replace('.', ',') + ' %'; },
      adjustTag: 'Parameter anpassen',
      adjustMsg: 'Setzen Sie Stop-Loss und Take-Profit auf gegenüberliegende Seiten des Einstiegspreises (z. B. bei Long: SL unter Einstieg, TP darüber).',
      invalidPos: 'Ungültige Position',
      noneSpot1: 'Keine (Spot ×1)',
      noneSpot: 'Keine (Spot)',
      spotNoLiq: 'Im Spot ×1 kann die Börse Ihre Position nicht liquidieren.',
      marginNote: function (m) { return ' · Margin ≈ ' + m; },
      spotCapNote: ' (im Spot auf Ihr Kapital begrenzt)',
      spot1Note: ' · Spot ×1',
      unitsLabel: function (u) { return u.toFixed(4).replace('.', ',') + ' Einheit(en)'; },
      rrFmt: function (rr) { return rr.toFixed(2).replace('.', ',') + ' : 1'; },
      liqBeforeSlAlert: function (pct) { return 'WARNUNG: Die Liquidation (≈ ' + pct.toFixed(1).replace('.', ',') + ' %) greift VOR Ihrem Stop-Loss!'; },
      liqAtDist: function (pct, lev) { return 'Bei ≈ ' + pct.toFixed(1).replace('.', ',') + ' % Abstand zum Einstiegspreis (Hebel ×' + lev + ').'; },
      verdictHealthyTag: 'Solide Disziplin',
      verdictHealthyMsg: function (riskPct, rr, wr) { return 'Kontrolliertes Risiko (' + riskPct + ' % des Kapitals), starkes R:R (' + rr.toFixed(2).replace('.', ',') + ':1) und maßvolles Engagement. Sie müssen nur in ' + wr.toFixed(1).replace('.', ',') + ' % der Fälle richtig liegen, um die Gewinnschwelle zu erreichen.'; },
      verdictLiqTag: 'Kritische Liquidationsgefahr',
      verdictCritTag: 'Kritisches Risiko — Konto in Gefahr',
      verdictLiqMsg: function (lev) { return 'Bei Hebel ×' + lev + ' wird die Liquidation ausgelöst, noch bevor Ihr Stop-Loss erreicht ist. Senken Sie den Hebel (ideal: ×1 Spot) oder ziehen Sie den Stop-Loss enger.'; },
      verdictCritMsg: function (riskPct, lev) { return 'Ein Risiko von ' + riskPct + ' % pro Trade oder Hebel ×' + lev + ' setzt das Konto einer ruinösen Verlustserie aus. Disziplinierte Trader bleiben bei 0,5–2 % und bevorzugen Spot.'; },
      verdictWarnTag: 'Erhöhtes Risiko — Vorsicht',
      verdictLowRRMsg: function (rr, wr) { return 'Ihr R:R-Verhältnis (' + rr.toFixed(2).replace('.', ',') + ':1) liegt unter 1,5:1: Sie benötigen eine hohe Trefferquote (' + wr.toFixed(1).replace('.', ',') + ' %), um profitabel zu bleiben.'; },
      verdictAggMsg: function (riskPct, lev) { return 'Aggressives Engagement (' + riskPct + ' % Risiko oder Hebel ×' + lev + '). Prüfen Sie, ob dieses Setup auch nach 5 Verlusttrades in Folge tragbar bleibt.'; },
      scenarios: {
        breakout: {
          title: 'Ausbruch mit hohem Volumen',
          timeframe: 'Lernbeispiel · 4H',
          levelLabel: 'Widerstand bei 82.000 € durchbrochen',
          asks: [
            { p: '84.150 €', q: '2,40 BTC', w: 58 },
            { p: '84.050 €', q: '1,65 BTC', w: 40 },
            { p: '83.960 €', q: '0,95 BTC', w: 24 }
          ],
          spread: 'Spread: 20 € (0,02 %)',
          bids: [
            { p: '83.940 €', q: '3,80 BTC', w: 86 },
            { p: '83.850 €', q: '4,20 BTC', w: 94 },
            { p: '83.700 €', q: '2,90 BTC', w: 68 }
          ],
          shows: 'Der Kurs konsolidiert unter 82.000 €, bricht dann sauber mit einer starken grünen Kerze und doppeltem Durchschnittsvolumen aus, gefolgt von einem ordentlichen Retest.',
          novice: 'Einsteiger kaufen oft zu spät an der Spitze der grünen Kerze ohne Stop-Loss oder verkaufen beim ersten kleinen Rücksetzer in Panik.',
          pro: 'Einen bestätigten Kerzenschluss über dem Niveau oder den Retest des früheren Widerstands als Unterstützung abwarten – mit klarem Stop-Loss unter 81.500 € und max. 1 % Risiko.'
        },
        rejection: {
          title: 'Abweisung am Widerstand (oberer Docht)',
          timeframe: 'Lernbeispiel · Tageschart',
          levelLabel: 'Starker Widerstand 85.000 €',
          asks: [
            { p: '81.350 €', q: '4,60 BTC', w: 96 },
            { p: '81.240 €', q: '3,90 BTC', w: 82 },
            { p: '81.150 €', q: '3,10 BTC', w: 66 }
          ],
          spread: 'Spread: 30 € (0,04 %)',
          bids: [
            { p: '81.120 €', q: '1,10 BTC', w: 28 },
            { p: '81.020 €', q: '1,40 BTC', w: 34 },
            { p: '80.900 €', q: '1,85 BTC', w: 46 }
          ],
          shows: 'Nahe 85.000 € bildet sich bei hohem Volumen ein langer oberer Docht: Verkäufer absorbieren den gesamten Kaufdruck und drücken den Kurs unter die Eröffnung zurück.',
          novice: 'Direkt in den Widerstand hinein kaufen aus Angst, „den Zug zu verpassen“, und dann den Rückgang aussitzen in der Hoffnung auf eine Erholung.',
          pro: 'Niemals direkt an einem großen Widerstand kaufen: Entweder einen bestätigten Ausbruch per Schlusskurs oder einen Rücksetzer an eine klare Unterstützung abwarten.'
        },
        squeeze: {
          title: 'FOMO-Falle / Squeeze (Fakeout)',
          timeframe: 'Lernbeispiel · 1H',
          levelLabel: 'Fehlausbruch 83.500 €',
          asks: [
            { p: '81.260 €', q: '3,40 BTC', w: 78 },
            { p: '81.180 €', q: '2,80 BTC', w: 66 },
            { p: '81.090 €', q: '2,25 BTC', w: 54 }
          ],
          spread: 'Spread: 60 € (volatil)',
          bids: [
            { p: '81.030 €', q: '0,90 BTC', w: 22 },
            { p: '80.920 €', q: '1,35 BTC', w: 34 },
            { p: '80.800 €', q: '2,10 BTC', w: 52 }
          ],
          shows: 'Ein vertikaler Spike lockt gehebelte FOMO-Käufer an, dann schnellt der Kurs scharf unter 83.500 € zurück und löst eine Kettenreaktion an Liquidationen aus.',
          novice: 'Nach +3 % in 15 Minuten per Market-Order mit Hebel ×10 einsteigen, weil „alle sagen, es bricht aus“.',
          pro: 'Niemals einer vertikalen Kerze hinterherlaufen. Den Markt verdauen lassen, ruhig mit Limit-Order arbeiten und langfristige Ersparnisse strikt getrennt auf dem Hardware Wallet halten.'
        }
      }
    },

    cert: {
      defaultName: 'Souveräner Absolvent',
      rankFinal: 'Erfahrener Trader (N6 · Abschlusszertifikat)',
      statusPassed: 'ABSCHLUSSPRÜFUNG STUFE 6 BESTANDEN',
      statusPreview: 'VORSCHAU IM FORTSCHRITT',
      eyebrow: 'SATONA ACADEMY · ABSCHLUSSZERTIFIKAT',
      title: 'Zertifikat für Souveränität &amp; Märkte',
      awardedTo: 'Lokal ausgestellt für',
      subtitle: 'Für den Abschluss des Lehrpfads in Bitcoin-Autonomie, BIP39-Sicherheit und Marktdisziplin.',
      boxRank: 'ERREICHTER RANG',
      boxLessons: 'ABGESCHLOSSENE LEKTIONEN',
      boxXp: 'GESAMTE ERFAHRUNG',
      issuedDate: 'AUSGESTELLT AM: ',
      footerNote: 'Rein pädagogisches Dokument, zu 100 % lokal in Ihrem Browser erzeugt — keine Datenübertragung.',
      statusUnlocked: function (xp) { return '✓ Abschlussprüfung bestanden · Rang „Erfahrener Trader“ (' + xp + ' XP)'; },
      statusCurrent: function (rank, done, total, xp) { return 'Aktueller Stand: ' + rank + ' · ' + done + ' / ' + total + ' Lektionen · ' + xp + ' XP'; },
      hidePreview: 'Vorschau ausblenden',
      showPreview: 'Zertifikat ansehen',
      filename: 'satona-academy-zertifikat.svg'
    }
  }
};
