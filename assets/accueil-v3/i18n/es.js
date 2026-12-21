/* ==========================================================================
   SATONA v3 — Diccionario i18n Español (ES) (assets/accueil-v3/i18n/es.js)
   Diccionario modular leído por v3.js, howitworks.js, product.js, faq-v3.js,
   tools-v3.js y academy-v3.js. Mismo esquema que en.js.
   ========================================================================== */
window.SATONA_I18N = {
  lang: 'es',
  locale: 'es-ES',

  v3: {
    casesToPunch: function (n) { return n + ' casilla' + (n > 1 ? 's' : '') + ' por punzonar'; },
    pause: '❚❚ Pausa',
    play: '▶ Reproducir'
  },

  howitworks: {
    defaultVideoTitle: 'Vídeo SATONA',
    checkComplete: function (done, total) { return done + ' / ' + total + ' · Completo ✓'; },
    checkProgress: function (done, total) { return done + ' / ' + total + ' verificados'; },
    wordSvgTitle: function (w, face, ring) { return 'Palabra #' + w + ' (' + (face === 'recto' ? 'Anverso' : 'Reverso') + ' · Anillo ' + ring + ')'; },
    selectSlotAria: function (w) { return 'Seleccionar posición de la palabra ' + w; },
    slotMetaHtml: function (slot, face, ring) { return 'Posición <strong>#' + slot + '</strong> · ' + (face === 'recto' ? 'Anverso' : 'Reverso') + ' · Anillo ' + ring; },
    punchCount: function (ones, bits) { return ones + ' casilla' + (ones > 1 ? 's' : '') + ' por punzonar · ' + bits; },
    chooseWord: 'Elige una palabra BIP39',
    faceCaptionRecto: 'Cara activa: <strong>ANVERSO · Palabras 1 a 12</strong>',
    faceCaptionVerso: 'Cara activa: <strong>REVERSO · Palabras 13 a 24 (Seed Never Dies)</strong>',
    bipCountQuery: function (count) { return count + ' resultado' + (count > 1 ? 's' : '') + ' de 2 048 · haz clic para punzonar'; },
    bipCountAll: '2 048 palabras mostradas (0000 → 2047) · desplázate o filtra',
    toggleCellAria: function (pos, weight) { return 'Alternar casilla ' + pos + ' (peso ' + weight + ')'; }
  },

  product: {
    zones: {
      france: {
        href: 'https://buy.stripe.com/5kQaEX87h0m063F4dL0oM01',
        cta: 'Pedir en Francia · 49,90 €',
        stickyPrice: '49,90 €',
        stickyZone: 'Francia · Envío incluido'
      },
      europe: {
        href: 'https://buy.stripe.com/fZuaEX5Z9b0EbnZaC90oM02',
        cta: 'Pedir en Europa · 62,80 €',
        stickyPrice: '62,80 €',
        stickyZone: 'Europa · Envío 12,90 € incluido'
      }
    }
  },

  faq: {
    collapseAll: 'Contraer todo',
    expandAll: 'Desplegar todo',
    noResults: function (q) { return 'Sin resultados para «' + q + '»'; },
    resultsFor: function (n, q) { return n + (n > 1 ? ' resultados' : ' resultado') + ' para «' + q + '»'; },
    questionsShown: function (n) { return n + (n > 1 ? ' preguntas mostradas' : ' pregunta mostrada'); },
    secReady: function (done, total) { return 'Listo para el punzonado sin conexión (' + done + '/' + total + ')'; },
    secChecked: function (done, total) { return done + ' / ' + total + ' comprobaciones completadas'; }
  },

  tools: {
    zeroSum: '0 = 0 (ninguna casilla punzonada)',
    casesToMark: function (n) { return n + ' casilla' + (n > 1 ? 's' : '') + ' por marcar'; },
    casesPunched: function (n) { return n + ' casilla' + (n > 1 ? 's' : '') + ' punzonada' + (n > 1 ? 's' : ''); },
    errEmpty: 'Introduce una palabra BIP39 o un índice entre 0 y 2047.',
    errSingleWord: 'Introduce una sola palabra BIP39 a la vez (nunca tu frase de recuperación completa).',
    errIndexRange: 'El índice debe estar comprendido entre 0 y 2047.',
    errNotInBip39: function (w) { return '«' + w + '» no figura en la lista oficial BIP39 en inglés.'; },
    errIntRange: 'Introduce un número entero entre 0 y 2047.',
    errBits11: 'Introduce exactamente 11 caracteres compuestos únicamente por 0 y 1.',
    all: 'Todas',
    inspect: 'Inspeccionar',
    binaryLink: 'Binario →',
    coinLink: 'Pieza →',
    noWordFound: 'No se ha encontrado ninguna palabra en la lista BIP39.',
    showingCap: function (cap, total) { return 'Mostrando ' + cap + ' de ' + total + ' palabras coincidentes (lista completa: 2 048 palabras, 0000 → 2047).'; },
    wordsShown: function (n) { return n + ' palabra' + (n > 1 ? 's' : '') + ' mostrada' + (n > 1 ? 's' : '') + ' de 2 048.'; },
    showAllResults: function (n) { return 'Mostrar todos los resultados (' + n + ')'; },
    keepTyping: 'Sigue escribiendo o selecciona una palabra de la lista BIP39.',
    toggleBitAria: function (bitNum, weight) { return 'Alternar bit ' + bitNum + ' (peso ' + weight + ')'; },
    dualViewHtml: 'Vista: <strong>ANVERSO (1–12) + REVERSO (13–24)</strong>',
    activeFaceRectoHtml: 'Cara activa: <strong>ANVERSO · Palabras 1 a 12</strong>',
    activeFaceVersoHtml: 'Cara activa: <strong>REVERSO · Palabras 13 a 24</strong>',
    wordSvgTitle: function (w, face, ring) { return 'Palabra #' + w + ' (' + (face === 'recto' ? 'Anverso' : 'Reverso') + ' · Anillo ' + ring + ')'; },
    cellSvgTitle: function (w, bitNum, weight) { return 'Palabra #' + w + ' · Bit ' + bitNum + ' (peso ' + weight + ') — haz clic para alternar'; },
    wordLabel: 'Palabra',
    emptySlotHtml: function (slot) { return '<small>Palabra #' + slot + '</small><span style="color:var(--steel)">Vacía — introduce una palabra o haz clic en una casilla</span>'; },
    slotMeta: function (slot, face, ring) { return 'Posición #' + slot + ' · ' + (face === 'recto' ? 'Anverso' : 'Reverso') + ' · Anillo ' + ring; },
    slotBitAria: function (slot, bitNum, weight) { return 'Palabra ' + slot + ', bit ' + bitNum + ' (peso ' + weight + ')'; },
    binaryPrefix: 'binario',
    clickCellHint: 'Haz clic en cualquier casilla (1024 → 1) o directamente sobre la pieza para decodificar en tiempo real.',
    statsHtml: function (valid, punches) { return '<strong>' + valid + ' / 24</strong> palabras válidas · <strong>' + punches + '</strong> impactos'; },
    wordPlaceholder: function (w) { return 'Palabra ' + w; },
    wordInputAria: function (w) { return 'Palabra BIP39 número ' + w; },
    demo12: 'Ejemplo didáctico de 12 palabras cargado (solo Anverso — palabras públicas de demostración).',
    demo24: 'Ejemplo didáctico de 24 palabras cargado (Anverso 1–12 + Reverso 13–24 — palabras públicas de demostración).',
    plateReset: 'Pieza reiniciada.'
  },

  academy: {
    ranks: ['Principiante', 'Iniciado', 'Autónomo', 'Guardián', 'Inalterable', 'Soberano', 'Trader experimentado'],

    glossary: {
      inflation: {
        title: 'Inflación',
        def: 'Aumento generalizado de los precios a lo largo del tiempo. En la práctica, 100 € permiten comprar menos bienes hoy que hace diez años.'
      },
      blockchain: {
        title: 'Blockchain',
        def: 'Registro digital compartido y verificado por miles de ordenadores en todo el mundo. Una vez escrita y confirmada, una anotación no puede borrarse.'
      },
      bitcoin: {
        title: 'Bitcoin (BTC)',
        def: 'La primera criptomoneda (2009), limitada estrictamente a 21 millones de unidades. Permite enviar y conservar valor sin intermediario bancario.'
      },
      satoshi: {
        title: 'Satoshi (sat)',
        def: 'La unidad más pequeña de un bitcoin: 1 BTC = 100 000 000 satoshis. Puedes adquirir 10 € o 20 € de bitcoin sin necesidad de comprar un BTC entero.'
      },
      ethereum: {
        title: 'Ethereum (ETH)',
        def: 'Blockchain programable que permite ejecutar aplicaciones financieras descentralizadas y acuerdos automatizados (smart contracts).'
      },
      stablecoin: {
        title: 'Stablecoin',
        def: 'Criptomoneda diseñada para replicar el valor de una moneda tradicional (como el euro o el dólar, por ejemplo EURC o USDC) y limitar así las fluctuaciones.'
      },
      volatilite: {
        title: 'Volatilidad',
        def: 'Amplitud de las variaciones al alza y a la baja del precio de un activo. Un activo volátil puede subir un 10 % en una semana — o caer en la misma proporción.'
      },
      liquidite: {
        title: 'Liquidez',
        def: 'Facilidad con la que un activo puede comprarse o venderse rápidamente sin alterar de forma brusca su precio de mercado.'
      },
      dca: {
        title: 'DCA (Dollar-Cost Averaging)',
        def: 'Compra periódica de un importe fijo a intervalos regulares (por ejemplo, 25 € al mes) para promediar el precio de entrada sin intentar adivinar el momento exacto.'
      },
      spread: {
        title: 'Spread',
        def: 'Diferencia entre el precio que te ofrece una plataforma y el precio real de mercado. Suele ser ahí donde las aplicaciones «sin comisiones» ocultan sus costes.'
      },
      wallet: {
        title: 'Wallet (monedero)',
        def: 'Aplicación o dispositivo dedicado que custodia tus claves privadas y firma tus transacciones. Tus bitcoins permanecen siempre en la blockchain.'
      },
      seed: {
        title: 'Seed phrase (frase de recuperación)',
        def: 'Secuencia de 12 o 24 palabras (estándar BIP39) que permite restaurar el acceso íntegro a tu wallet en caso de pérdida o rotura de tu teléfono o dispositivo.'
      },
      mica: {
        title: 'MiCA / Plataformas reguladas',
        def: 'Marco regulatorio europeo (MiCA, junto con registros nacionales) que supervisa a los proveedores autorizados de servicios de criptoactivos en Europa.'
      },
      frais: {
        title: 'Comisiones de red',
        def: 'Pequeña tarifa abonada a los participantes que aseguran la blockchain para validar e incluir tu transacción en un bloque.'
      },
      hash: {
        title: 'Hash (huella SHA-256)',
        def: 'Huella digital única de 64 caracteres calculada a partir de un conjunto de datos. Cambiar una sola letra transforma el hash por completo: es el efecto avalancha.'
      },
      noeud: {
        title: 'Nodo',
        def: 'Ordenador que ejecuta el software de Bitcoin para verificar de manera independiente cada transacción y cada bloque según las reglas del protocolo, sin confiar en terceros.'
      },
      minage: {
        title: 'Minería y mineros',
        def: 'Proceso que agrupa las transacciones en bloques candidatos y aporta una prueba de cálculo (Proof of Work) para proponerlos a la blockchain.'
      },
      'preuve-de-travail': {
        title: 'Prueba de trabajo (Proof of Work)',
        def: 'Mecanismo que exige a los mineros realizar un esfuerzo computacional real y costoso para sellar cada bloque, haciendo económicamente inviable reescribir el historial.'
      },
      'cle-privee': {
        title: 'Clave privada',
        def: 'Secreto criptográfico que genera la firma necesaria para autorizar un gasto. Nunca debe compartirse ni introducirse en una página web.'
      },
      'cle-publique': {
        title: 'Clave pública',
        def: 'Clave derivada matemáticamente de tu clave privada (en un solo sentido). Sirve para verificar tus firmas y generar tus direcciones de recepción.'
      },
      adresse: {
        title: 'Dirección Bitcoin',
        def: 'Identificador público (similar a un IBAN) que puedes compartir sin riesgo para recibir bitcoins. Conocer una dirección nunca permite gastar sus fondos.'
      },
      signature: {
        title: 'Firma digital',
        def: 'Prueba criptográfica generada por tu clave privada para autorizar una transacción sin revelar jamás dicha clave a la red.'
      },
      utxo: {
        title: 'UTXO (Unspent Transaction Output)',
        def: 'Bitcoin no utiliza saldos bancarios clásicos, sino «monedas» digitales independientes procedentes de transacciones anteriores que tu wallet combina al gastar.'
      },
      mempool: {
        title: 'Mempool (sala de espera)',
        def: 'Memoria temporal en la que las transacciones Bitcoin válidas y difundidas aguardan a que un minero las incluya en un bloque confirmado.'
      },
      exchange: {
        title: 'Exchange',
        def: 'Empresa (por ejemplo Kraken, Coinbase, Bitvavo) donde compras o vendes criptomonedas con euros. Mientras tus fondos permanecen allí, la plataforma custodia las claves.'
      },
      custodial: {
        title: 'Custodial',
        def: 'Servicio en el que un tercero (exchange, banco o aplicación) custodia tus claves privadas por ti. Resulta cómodo para empezar, pero dependes de ese intermediario.'
      },
      'non-custodial': {
        title: 'No custodial (autocustodia)',
        def: 'Wallet personal en el que solo tú controlas tus claves privadas y tu frase de recuperación. Ninguna empresa puede congelar ni bloquear tus fondos.'
      },
      'hot-wallet': {
        title: 'Hot wallet',
        def: 'Wallet de software (móvil u ordenador) conectado a Internet. Práctico para pequeños importes cotidianos, pero más expuesto al malware que un Hardware Wallet.'
      },
      'cold-storage': {
        title: 'Cold storage (almacenamiento en frío)',
        def: 'Custodia de las claves privadas completamente fuera de línea (Hardware Wallet + copia física en metal), fuera del alcance de ataques remotos.'
      },
      'hardware-wallet': {
        title: 'Hardware Wallet',
        def: 'Pequeño dispositivo electrónico dedicado (por ejemplo Ledger, Trezor, BitBox02) que mantiene tus claves privadas aisladas sin conexión y firma las transacciones de forma segura.'
      },
      entropie: {
        title: 'Entropía criptográfica',
        def: 'Aleatoriedad pura utilizada para generar una seed phrase: 128 bits para 12 palabras y 256 bits para 24 palabras. Una aleatoriedad impredecible hace imposible adivinarla.'
      },
      bip39: {
        title: 'Estándar BIP39',
        def: 'Bitcoin Improvement Proposal 39: estándar abierto que convierte bits aleatorios en 12 o 24 palabras extraídas de una lista oficial de 2 048 palabras en inglés.'
      },
      checksum: {
        title: 'Checksum (suma de comprobación)',
        def: 'Huella SHA-256 de 4 bits (12 palabras) u 8 bits (24 palabras) integrada en la última palabra de una semilla BIP39 para detectar al instante errores tipográficos o de orden.'
      },
      binaire: {
        title: 'Codificación binaria de 11 bits',
        def: 'Representación de cualquier índice BIP39 (de 0 a 2 047) mediante 11 bits con pesos de 1024 a 1 (2¹¹ = 2 048). Es el principio exacto de la pieza SATONA: cada bit 1 se punzona.'
      },
      laiton: {
        title: 'Latón macizo (SATONA)',
        def: 'Aleación metálica densa y resistente a la corrosión (pieza SATONA Ø 40 mm × 3 mm, 31 g, punto de fusión ≈ 930 °C, resistencia al aplastamiento ≈ 100 MPa).'
      },
      phishing: {
        title: 'Phishing',
        def: 'Estafa que imita una web, un correo o un falso soporte técnico para robarte la seed phrase. Ningún soporte legítimo te pedirá jamás tus 12 o 24 palabras.'
      },
      passphrase: {
        title: 'Passphrase BIP39 («25.ª palabra»)',
        def: 'Cadena secreta opcional que se combina con tu seed phrase para derivar un wallet oculto totalmente independiente. Muy eficaz frente al robo físico, pero fatal si se olvida.'
      },
      bip32: {
        title: 'BIP32 (wallet HD)',
        def: 'Estándar de derivación jerárquica determinista: una única seed phrase genera de forma determinista un árbol de miles de millones de claves y direcciones.'
      },
      bip44: {
        title: 'BIP44 / Ruta de derivación',
        def: 'Convención de indexación de cuentas (por ejemplo m/84\'/0\'/0\'/0/0 para Bitcoin Native SegWit) que permite a distintos wallets recuperar exactamente las mismas direcciones desde una sola semilla.'
      },
      multisig: {
        title: 'Multisig (multifirma)',
        def: 'Arquitectura que exige M firmas de entre N claves (por ejemplo 2 de 3) para gastar fondos. Elimina los puntos únicos de fallo: perder o sufrir el robo de una clave no compromete tus ahorros.'
      },
      xpub: {
        title: 'Clave pública extendida (xpub / zpub)',
        def: 'Clave derivada que permite generar nuevas direcciones de recepción y consultar tu saldo en modo solo lectura (watch-only) sin poder firmar jamás un gasto.'
      },
      menace: {
        title: 'Modelo de amenazas',
        def: 'Evaluación realista de los riesgos que afrontan tus ahorros (error humano, incendio, robo, incapacidad) para adaptar tu seguridad sin caer en una complejidad innecesaria.'
      },
      slippage: {
        title: 'Slippage (deslizamiento)',
        def: 'Diferencia entre el precio esperado al lanzar una orden de mercado (Market) y el precio real de ejecución cuando el libro de órdenes tiene poca profundidad.'
      },
      'stop-loss': {
        title: 'Stop-Loss',
        def: 'Orden automática que cierra una posición si el precio alcanza un umbral de pérdida predefinido, protegiendo el capital restante.'
      },
      'take-profit': {
        title: 'Take-Profit',
        def: 'Orden automática que vende total o parcialmente una posición cuando el precio alcanza el objetivo de beneficio fijado en tu plan.'
      },
      'ratio-rr': {
        title: 'Ratio Riesgo / Beneficio (R:R)',
        def: 'Relación entre la ganancia prevista y la pérdida máxima aceptada en una operación. Un R:R de 2:1 busca ganar 2 € por cada 1 € arriesgado.'
      },
      drawdown: {
        title: 'Drawdown',
        def: 'Caída porcentual de una cartera desde su máximo hasta su mínimo. Tras un drawdown del -50 %, se necesita una subida del +100 % solo para volver al punto de partida.'
      },
      halving: {
        title: 'Halving de Bitcoin',
        def: 'Reducción programada del 50 % en la recompensa por bloque de los mineros cada 210 000 bloques (aproximadamente cada 4 años), ralentizando de forma permanente la emisión de nuevos bitcoins.'
      },
      'effet-de-levier': {
        title: 'Apalancamiento',
        def: 'Préstamo de capital concedido por un exchange para abrir una posición superior a tu margen (por ejemplo ×5, ×10). Multiplica las ganancias potenciales, pero acelera drásticamente las pérdidas y la liquidación.'
      },
      liquidation: {
        title: 'Liquidación',
        def: 'Cierre automático forzoso de una posición apalancada por parte del exchange cuando las pérdidas se aproximan al margen depositado, consumiendo prácticamente todo ese margen.'
      },
      chandelier: {
        title: 'Vela japonesa',
        def: 'Representación gráfica de un periodo de tiempo que muestra cuatro precios clave: apertura y cierre (cuerpo), además de máximo y mínimo (mechas).'
      },
      'carnet-ordres': {
        title: 'Libro de órdenes (Order Book)',
        def: 'Lista en tiempo real de las órdenes de compra (Bid) y venta (Ask) pendientes en un mercado, clasificadas por nivel de precio y volumen.'
      },
      'maker-taker': {
        title: 'Maker / Taker',
        def: 'Un Maker aporta liquidez al libro con una orden Limit (comisiones habitualmente más bajas); un Taker consume liquidez existente con una orden Market (comisiones más altas).'
      }
    },

    hub: {
      lessonsUnit: 'lecciones',
      reviewPalier: function (pNum) { return 'Repasar Nivel ' + pNum; },
      continuePalier: function (pNum, done, total) { return 'Continuar Nivel ' + pNum + ' (' + done + '/' + total + ')'; },
      confirmReset: '¿Confirmar reinicio?',
      reset: 'Reiniciar',
      lessonsFound: function (n) { return n + (n > 1 ? ' lecciones encontradas' : ' lección encontrada'); },
      noLessonFound: function (q) { return 'Ninguna lección coincide con «' + q + '». Prueba con «bitcoin», «wallet», «seed» o «trading».'; },
      available: 'Disponible',
      comingSoon: 'Próximamente'
    },

    course: {
      lessonDone: '✓ Lección completada (+50 XP)',
      markLessonDone: 'Marcar lección como completada (+50 XP)',
      scorePrefix: 'Puntuación: ',
      defaultOk: '¡Respuesta correcta!',
      defaultErr: 'No del todo.',
      examUnanswered: function (rem, total) { return '<strong>Queda' + (rem > 1 ? 'n ' + rem + ' preguntas' : ' 1 pregunta') + ' sin responder.</strong> Selecciona una respuesta para las ' + total + ' preguntas antes de validar.'; },
      examPassHeader: function (score, total) { return 'Examen aprobado · ' + score + ' / ' + total + ' · +150 XP'; },
      examPassTitle: function (rank) { return '¡Enhorabuena! Has desbloqueado el rango «' + rank + '».'; },
      examFailScore: function (score, total, minPass) { return 'Puntuación: ' + score + ' / ' + total + ' (' + minPass + '/' + total + ' necesarias)'; },
      examFailBody: 'Revisa las explicaciones que aparecen bajo cada pregunta y vuelve a intentarlo ahora mismo: lo esencial es comprender, no memorizar.',
      examMeta: {
        p0: {
          rank: 'Iniciado',
          summary: 'Ya dominas las bases del dinero digital, las grandes familias de criptoactivos, la volatilidad y las trampas que debes evitar en una primera compra.',
          nextHref: 'test-academy-palier-1-v3.html',
          nextLabel: 'Pasar al Nivel 1 — Bitcoin →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Ver mi rango en el Hub'
        },
        p1: {
          rank: 'Autónomo',
          summary: 'Comprendes cómo funciona Bitcoin por dentro: bloques encadenados con SHA-256, nodos y mineros, claves criptográficas y el ciclo completo de una transacción.',
          nextHref: 'test-academy-palier-2-v3.html',
          nextLabel: 'Pasar al Nivel 2 — Wallets →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Ver mi rango en el Hub'
        },
        p2: {
          rank: 'Guardián',
          summary: 'Sabes exactamente dónde se encuentran tus bitcoins, por qué controlar tus claves es decisivo y cómo un Hardware Wallet protege tus firmas fuera de línea.',
          nextHref: 'test-academy-palier-3-v3.html',
          nextLabel: 'Pasar al Nivel 3 — Seed y BIP39 →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Ver mi rango en el Hub'
        },
        p3: {
          rank: 'Inalterable',
          summary: 'Dominas el estándar BIP39 de principio a fin: entropía de 128/256 bits, lista de 2 048 palabras, codificación binaria de 11 bits, checksum y recuperación sin conexión.',
          nextHref: 'test-academy-palier-4-v3.html',
          nextLabel: 'Pasar al Nivel 4 — Proteger tus criptos →',
          altHref: 'test-visualizer-v3.html',
          altLabel: 'Probar el Visualizador de 24 palabras'
        },
        p4: {
          rank: 'Soberano',
          summary: 'Sabes proteger tu copia de seguridad frente al fuego, el agua, el tiempo y el phishing, y organizar un almacenamiento físico discreto y duradero.',
          nextHref: 'test-academy-palier-5-v3.html',
          nextLabel: 'Pasar al Nivel 5 — Soberanía y Arquitectura →',
          altHref: 'test-product-v3.html',
          altLabel: 'Descubrir el Kit SATONA'
        },
        p5: {
          rank: 'Trader experimentado',
          summary: 'Dominas las arquitecturas avanzadas de soberanía: passphrase, BIP32/BIP44, multisig 2 de 3, protocolos de transmisión y modelado de amenazas a medida.',
          nextHref: 'test-academy-palier-6-v3.html',
          nextLabel: 'Pasar al Nivel 6 — Mercados y Trading →',
          altHref: 'test-security-v3.html',
          altLabel: 'Consultar la Lista de Seguridad'
        },
        p6: {
          rank: 'Trader experimentado',
          summary: '¡Recorrido completo superado! Sabes leer un libro de órdenes y un gráfico de velas, calcular el tamaño de posición con rigor, evitar las trampas del apalancamiento y mantener tu ahorro a largo plazo sin conexión en Hardware Wallet + SATONA.',
          nextHref: '#certificat-satona',
          nextLabel: 'Generar mi Certificado SATONA →',
          altHref: 'test-academy-v3.html',
          altLabel: 'Ver mi progreso en el Hub'
        }
      }
    },

    simP0: {
      fmtEur: function (n) { return n.toFixed(2).replace('.', ',') + ' €'; },
      fmtAmt: function (n) { return n + ' €'; },
      pctOfDeposit: function (pct) { return pct.toFixed(1).replace('.', ',') + ' % de tu depósito'; },
      vsDeposit: function (diff, fmt) { return (diff >= 0 ? '+' : '-') + fmt(Math.abs(diff)) + ' frente al depósito'; },
      app: {
        sovLabel: 'Baja (custodia en la app)',
        sovSub: 'Tienes un apunte, no tus claves',
        takeaway: function (amount) { return 'Las aplicaciones «0 % comisión» casi siempre aplican un Spread oculto de entre el 2,5 % y el 4 %. Sobre ' + amount + ' €, empiezas en negativo antes siquiera de que el mercado se mueva, y tus fondos siguen en manos del intermediario.'; }
      },
      dca: {
        sovLabel: 'Intermedia',
        sovSub: 'Comisiones controladas, ideal para empezar',
        takeaway: function () { return 'Una compra recurrente (DCA) en un exchange europeo regulado mantiene las comisiones en torno al 0,5 % y elimina el factor emocional. En cuanto el ahorro adquiere entidad, el siguiente paso es trasladarlo a tu propio wallet.'; }
      },
      self: {
        sovLabel: 'Total (autocustodia)',
        sovSub: 'Tus claves, tu soberanía',
        takeaway: function (amount) {
          return amount < 100
            ? 'La soberanía es total, pero con un importe reducido (' + amount + ' €), las comisiones fijas de retirada en red (~1,50 €) pesan más en porcentaje. Consejo: agrupa varias compras DCA antes de retirarlas en una sola transferencia hacia tu wallet personal.'
            : 'A partir de ' + amount + ' €, las comisiones fijas de red (~1,50 €) resultan razonables en porcentaje y disfrutas de soberanía plena: tus bitcoins ya no dependen de ninguna plataforma.';
        }
      }
    },

    simChain: {
      defaults: [
        'Alicia envía 0,25 BTC a Bruno',
        'Bruno envía 0,10 BTC a Clara',
        'Clara paga 0,04 BTC al Taller SATONA'
      ],
      tamperValue: 'Alicia envía 2,50 BTC a Bruno',
      validPill: 'Cadena válida',
      tamperedPill: 'Bloque alterado',
      cascadePill: 'Roto en cascada',
      statusBroken: function (blockNum) { return 'Cadena rota / alterada — detección instantánea a partir del Bloque #' + blockNum; },
      statusValid: 'Cadena válida · 3 bloques sellados y verificados mediante SHA-256',
      explainValid: '<strong>Cadena íntegra:</strong> cada bloque incorpora el hash SHA-256 del bloque anterior en su propio cálculo. Prueba a cambiar una sola cifra o letra en el <strong>Bloque #1</strong> (por ejemplo, 0,25 por 0,26) para observar el efecto dominó.',
      explainBroken: function (blockNum) { return '<strong>¡Efecto dominó criptográfico detectado!</strong> Modificar el Bloque #' + blockNum + ' ha cambiado por completo su huella SHA-256. Como el bloque siguiente depende de esa huella, todo el resto de la cadena queda invalidado al instante ante los nodos de Bitcoin.'; }
    },

    walletWiz: {
      hybridTrade: {
        title: 'Arquitectura híbrida: bolsillo líquido (10–20 %) + Hardware Wallet y pieza SATONA (80–90 %)',
        sov: 'Soberanía: Máxima sobre el ahorro principal',
        summary: 'Con un capital relevante y operativa habitual, nunca mezcles tu bolsillo de trading con tu ahorro a largo plazo. Conserva en un exchange regulado solo lo estrictamente necesario y resguarda el grueso de tu patrimonio sin conexión en un Hardware Wallet respaldado en latón macizo.',
        rules: [
          'Nunca dejes más del 10–20 % de tus tenencias en un exchange, por muy reputado que sea.',
          'Genera tu seed phrase sin conexión en tu Hardware Wallet y punzónala en una pieza metálica SATONA (nunca en foto ni en la nube).',
          'Verifica siempre la dirección de recepción y el importe en la pantalla física de tu Hardware Wallet antes de cada transferencia.'
        ]
      },
      coldStorage: {
        title: 'Hardware Wallet sin conexión + copia física SATONA en latón macizo',
        sov: 'Soberanía: Máxima (Cold Storage)',
        summary: 'Tu prioridad es la preservación a largo plazo. Un Hardware Wallet (Ledger, Trezor, BitBox02…) aísla tus claves privadas de Internet, mientras que el punzonado binario BIP39 de 11 bits sobre latón SATONA protege tu seed phrase frente al fuego, el agua y el paso de las décadas.',
        rules: [
          'Compra tu Hardware Wallet únicamente en la tienda oficial del fabricante, nunca de segunda mano.',
          'Considera el dispositivo reemplazable y la seed phrase insustituible: prueba primero con un pequeño importe antes de mover un ahorro importante.',
          'Guarda tu pieza SATONA en un lugar discreto y seguro, y nunca teclees tus 24 palabras en un ordenador.'
        ]
      },
      mobileStarter: {
        title: 'Wallet móvil no custodial de referencia (ej. BlueWallet / Green) — aprendizaje progresivo',
        sov: 'Soberanía: Alta (autocustodia móvil)',
        summary: 'Por debajo de 200 € y buscando empezar sin fricción, no necesitas hardware dedicado de inmediato. Un wallet móvil no custodial sólido te permite aprender hoy mismo a controlar tus claves y tu seed phrase con un riesgo financiero acotado.',
        rules: [
          'Anota tus 12 o 24 palabras en papel fuera de línea desde el primer minuto (nunca hagas captura de pantalla).',
          'Activa el bloqueo biométrico y un PIN específico en tu teléfono.',
          'En cuanto tus ahorros superen unos cientos de euros, da el salto a un Hardware Wallet con copia metálica.'
        ]
      },
      twoPockets: {
        title: 'Separación en dos bolsillos: Exchange regulado (MiCA) para operar + Wallet personal para asegurar ganancias',
        sov: 'Soberanía: Híbrida controlada',
        summary: 'Para compras y ventas frecuentes con importes moderados, un exchange regulado evita pagar comisiones de red en cada movimiento. Adopta sin embargo el hábito de retirar periódicamente las ganancias hacia tu propio wallet no custodial.',
        rules: [
          'Activa una autenticación 2FA robusta (aplicación TOTP o llave de seguridad física, nunca solo SMS) en tu exchange.',
          'Fija un umbral automático de retirada (por ejemplo, transferir a tu wallet personal cada 500 € acumulados).',
          'Recuerda la regla de oro: mientras los fondos permanecen en el exchange, las claves están en sus manos.'
        ]
      },
      dcaProgressive: {
        title: 'Ahorro DCA progresivo: Wallet no custodial hoy → Hardware Wallet + SATONA al alcanzar tu umbral',
        sov: 'Soberanía: Alta y escalable',
        summary: 'Un equilibrio ideal entre sencillez y autonomía: compras con calma a ritmo fijo, consolidas tus bitcoins en un wallet cuyas claves solo tú controlas y pasas al almacenamiento en frío (Hardware Wallet + pieza de latón) en cuanto el importe adquiere peso real.',
        rules: [
          'Agrupa las retiradas del exchange (por ejemplo, una vez al trimestre) para reducir comisiones de red y mantener UTXO limpios.',
          'No compartas nunca tu seed phrase: ningún servicio técnico legítimo te la solicitará.',
          'En cuanto tus tenencias lo justifiquen, pasa a un Hardware Wallet respaldado en latón macizo SATONA.'
        ]
      }
    },

    lab11: {
      zeroExpr: '0 (ninguna casilla punzonada)',
      sumHtml: function (expr, padIdx, word, count) {
        return 'Descomposición binaria: <code>' + expr + '</code> → índice <code>#' + padIdx + '</code> → palabra BIP39 <strong>' + word + '</strong> (' + count + ' impacto' + (count > 1 ? 's' : '') + ' de punzón en la pieza SATONA).';
      },
      indexRangeErr: 'El índice BIP39 debe estar comprendido entre 0 y 2047.',
      prefixMatch: function (word, padIdx) { return 'Primeras 4 letras reconocidas → «' + word + '» (#' + padIdx + ').'; },
      notFoundErr: 'Palabra no encontrada en la lista oficial BIP39 (2 048 palabras en inglés).'
    },

    crashTest: {
      fire: {
        title: 'Escenario: Incendio doméstico (~600 a 800 °C)',
        desc: 'Un incendio residencial alcanza fácilmente entre 600 y 800 °C en pocos minutos. Cualquier soporte inflamable o plástico desaparece antes de que lleguen los bomberos.',
        cards: [
          { name: 'Papel / Cuaderno', status: 'fail', badge: 'Destruido', text: 'El papel arde en torno a ~233 °C. En cuestión de segundos, las 24 palabras quedan reducidas a cenizas ilegibles.' },
          { name: 'Memoria USB / SSD', status: 'fail', badge: 'Destruido', text: 'La carcasa de plástico se funde y las celdas de memoria flash fallan de forma irreversible muy por debajo de los 200 °C.' },
          { name: 'Nube / Foto en móvil', status: 'warn', badge: 'Comprometido', text: 'El archivo sobrevive en servidores remotos, pero mantenerlo en línea expone tu semilla permanentemente a atacantes.' },
          { name: 'Latón macizo SATONA', status: 'ok', badge: 'Resiste', isSatona: true, text: 'Punto de fusión ≈ 930 °C, 3 mm de grosor (31 g). Las marcas cónicas punzonadas en profundidad siguen siendo legibles tras enfriarse.' }
        ]
      },
      water: {
        title: 'Escenario: Inundación, fuga de agua o sótano húmedo',
        desc: 'El agua, el barro, la humedad prolongada y el moho destruyen en silencio los soportes frágiles con el paso de los meses.',
        cards: [
          { name: 'Papel / Cuaderno', status: 'fail', badge: 'Destruido', text: 'La tinta se corre, el papel se deshace o se cubre de moho. Una semilla parcialmente ilegible resulta inutilizable.' },
          { name: 'Memoria USB / SSD', status: 'fail', badge: 'Destruido', text: 'La oxidación rápida de los conectores y los cortocircuitos internos arruinan la electrónica.' },
          { name: 'Nube / Foto en móvil', status: 'warn', badge: 'Comprometido', text: 'Inmune al agua doméstica, pero expuesto de forma permanente al secuestro de cuentas, sincronizaciones en la nube y filtraciones.' },
          { name: 'Latón macizo SATONA', status: 'ok', badge: 'Resiste', isSatona: true, text: 'Aleación densa, resistente de forma natural a la corrosión, sin tinta ni electrónica. Basta con enjuagarla y secarla.' }
        ]
      },
      crush: {
        title: 'Escenario: Aplastamiento, derrumbe o fuerte impacto',
        desc: 'La caída de un mueble pesado, un derrumbe parcial o una mudanza brusca someten la copia a esfuerzos mecánicos extremos.',
        cards: [
          { name: 'Papel / Cuaderno', status: 'warn', badge: 'Frágil', text: 'Soporta peso estático, pero se desgarra con facilidad bajo escombros húmedos o por abrasión.' },
          { name: 'Memoria USB / SSD', status: 'fail', badge: 'Destruido', text: 'Las placas de circuito y las soldaduras internas se fracturan de golpe ante un impacto o aplastamiento.' },
          { name: 'Nube / Foto en móvil', status: 'warn', badge: 'Comprometido', text: 'El teléfono queda destrozado mientras la nube conserva el archivo, a costa de una exposición constante en Internet.' },
          { name: 'Latón macizo SATONA', status: 'ok', badge: 'Resiste', isSatona: true, text: 'Resistencia al aplastamiento ≈ 100 MPa (pieza maciza Ø 40 mm × 3 mm). Los puntos punzonados en profundidad permanecen intactos.' }
        ]
      },
      time: {
        title: 'Escenario: Conservación a largo plazo (10 a 20 años sin tocarla)',
        desc: 'Un ahorro en Bitcoin está pensado para décadas. El enemigo silencioso es la degradación lenta de los materiales.',
        cards: [
          { name: 'Papel / Cuaderno', status: 'warn', badge: 'Degradado', text: 'Amarilleo, decoloración de la tinta por la luz o la humedad y papel quebradizo con los años.' },
          { name: 'Memoria USB / SSD', status: 'fail', badge: 'Destruido', text: 'La memoria flash sin alimentación pierde progresivamente su carga eléctrica (bit rot) al cabo de pocos años.' },
          { name: 'Nube / Foto en móvil', status: 'fail', badge: 'Arriesgado', text: 'Cierre de servicios, pérdida de acceso a la cuenta, cambios de tarifas o filtraciones en una década: dependencia total de terceros.' },
          { name: 'Latón macizo SATONA', status: 'ok', badge: 'Resiste', isSatona: true, text: 'Cero baterías, cero electrónica, cero suscripciones. Una moneda de latón conserva sus marcas legibles durante siglos.' }
        ]
      },
      hack: {
        title: 'Escenario: Ataque remoto, malware o phishing',
        desc: 'Un malware analiza tu PC o smartphone, o un atacante compromete tu correo electrónico o tu cuenta en la nube.',
        cards: [
          { name: 'Papel / Cuaderno', status: 'ok', badge: 'Sin conexión', text: 'Fuera del alcance de atacantes remotos, siempre que nunca haya sido fotografiado ni tecleado en ninguna web.' },
          { name: 'Memoria USB / SSD', status: 'fail', badge: 'Comprometido', text: 'En el instante en que conectas la memoria a un ordenador infectado, un malware puede leer y exfiltrar el archivo en milisegundos.' },
          { name: 'Nube / Foto en móvil', status: 'fail', badge: 'Comprometido', text: 'Objetivo número uno de los atacantes: scripts automatizados rastrean galerías de fotos (OCR) y discos en la nube buscando palabras BIP39.' },
          { name: 'Latón macizo SATONA', status: 'ok', badge: 'Invulnerable', isSatona: true, text: '100 % fuera de línea y aislado por naturaleza: sin chip, sin puerto USB, sin señal inalámbrica. Imposible de piratear a distancia.' }
        ]
      },
      theft: {
        title: 'Escenario: Mirada indiscreta o robo oportunista',
        desc: 'Un desconocido o un visitante descubre tu escondite durante un registro rápido.',
        cards: [
          { name: 'Papel / Cuaderno', status: 'fail', badge: 'Comprometido', text: '24 palabras en inglés alineadas en un papel se reconocen al instante y se fotografían en dos segundos.' },
          { name: 'Memoria USB / SSD', status: 'warn', badge: 'Expuesto', text: 'Un archivo sin cifrar se lee de inmediato; uno cifrado introduce el riesgo de olvidar la contraseña.' },
          { name: 'Nube / Foto en móvil', status: 'fail', badge: 'Comprometido', text: 'Un teléfono desbloqueado o una copia sincronizada entrega las palabras en texto plano sin barrera alguna.' },
          { name: 'Latón macizo SATONA', status: 'ok', badge: 'Discreto', isSatona: true, text: 'Formato de pieza de colección Ø 40 mm sin ninguna palabra en claro: los puntos binarios de 11 bits no delatan su naturaleza ante una mirada apresurada.' }
        ]
      }
    },

    threatModel: {
      multisig: {
        title: 'Arquitectura Multisig 2 de 3 distribuida geográficamente',
        resilience: 'Resiliencia: Muy alta (sin punto único de fallo)',
        summary: 'Para un patrimonio importante expuesto a riesgos elevados de robo o siniestro, un quórum 2 de 3 (tres claves independientes repartidas entre al menos dos fabricantes de hardware y guardadas en 3 ubicaciones distintas) impide que un único incidente comprometa tus fondos.',
        rules: function (isSolo) {
          return [
            'Guarda cada semilla de 24 palabras en su propia pieza metálica SATONA en 3 ubicaciones geográficas independientes.',
            'Conserva siempre una copia del descriptor de salida / xpubs junto a cada copia: sin él, 2 claves por sí solas no reconstruyen fácilmente la bóveda.',
            'Realiza una prueba completa de recuperación con un importe pequeño antes de transferir el capital principal.',
            isSolo
              ? 'Programa una revisión anual de las 3 ubicaciones y de tu descriptor multisig.'
              : 'Redacta una guía clara para tus herederos explicando dónde encontrar 2 claves + el descriptor, sin exponer las semillas en vida.'
          ];
        }
      },
      inheritance: {
        title: 'Hardware Wallet Single-sig + 2 copias metálicas SATONA + Protocolo de transmisión',
        resilience: 'Resiliencia: Alta y fácil de transmitir',
        summary: 'Cuando la prioridad es permitir que familiares sin perfil técnico recuperen el ahorro si te ocurre algo, la sencillez fiable supera siempre a la complejidad. Un wallet estándar BIP39/BIP44 bien documentado evita pérdidas accidentales.',
        rules: [
          'Utiliza un Hardware Wallet estándar y reconocido (BIP39 de 24 palabras, ruta Native SegWit BIP84) y evita esquemas exóticos.',
          'Punzona tu semilla en latón macizo SATONA (sin palabras en claro) y guárdala en un lugar seguro al que tu persona de confianza solo acceda cuando sea necesario.',
          'Redacta una carta de instrucciones clara (¡sin escribir jamás la semilla dentro!) indicando el wallet a emplear, dónde se guarda la pieza SATONA y cómo decodificar los 11 bits con la tarjeta incluida.',
          'Comprueba el procedimiento de recuperación una vez al año (verificación de semilla) para asegurarte de que no falta nada.'
        ]
      },
      passphrase: {
        title: 'Hardware Wallet Single-sig + Passphrase BIP39 independiente (25.ª palabra)',
        resilience: 'Resiliencia: Alta frente al robo físico',
        summary: 'Añadir una passphrase BIP39 («25.ª palabra») crea un wallet oculto totalmente independiente. Si un ladrón encuentra tu pieza SATONA, solo verá un wallet señuelo con un saldo modesto mientras tu ahorro principal permanece intacto.',
        rules: [
          'Punzona tus 24 palabras BIP39 en tu pieza SATONA y conserva la passphrase en un soporte separado en una ubicación física distinta.',
          'No confíes jamás solo en tu memoria: una passphrase olvidada equivale a la pérdida definitiva de los fondos.',
          'Mantén un pequeño saldo realista en el wallet base (sin passphrase) a modo de alerta temprana para detectar cualquier compromiso.',
          'Asegúrate de que tu passphrase sea cómoda de introducir en la pantalla de tu Hardware Wallet (evita caracteres especiales ambiguos).'
        ]
      },
      dualSite: {
        title: 'Hardware Wallet Single-sig + copia SATONA en dos ubicaciones geográficas',
        resilience: 'Resiliencia: Sólida frente a incendio, inundación y pérdida local',
        summary: 'Un Hardware Wallet para firmar en el día a día, combinado con una copia punzonada en latón macizo SATONA (≈ 930 °C, ≈ 100 MPa) y —en cuanto el importe lo justifique— una segunda copia custodiada en otra ubicación de confianza (familiar o caja de seguridad).',
        rules: [
          'Genera tu semilla de 24 palabras 100 % sin conexión en el Hardware Wallet: nunca la fotografíes ni la teclees en un PC.',
          'Punzona cada palabra en binario de 11 bits sobre SATONA y verifica doblemente cada línea sumando los pesos (1024..1).',
          'Comprueba tu copia mediante la función «Recovery Check» de tu Hardware Wallet antes de enviar fondos importantes.',
          'Limita las copias a 1 o 2 ubicaciones realmente controladas para no ampliar innecesariamente tu superficie de exposición.'
        ]
      },
      singleSig: {
        title: 'Single-sig limpio: Hardware Wallet + 1 pieza SATONA + Prueba de recuperación',
        resilience: 'Resiliencia: Óptima para empezar sin error humano',
        summary: 'Para un importe moderado o un perfil inicial, el riesgo número uno no es un pirata informático de élite, sino el error humano (perder el papel, olvidar una palabra compleja, arquitecturas sobredimensionadas). Un esquema limpio, probado y verificado ofrece la mejor relación entre seguridad y fiabilidad.',
        rules: [
          'Evita passphrases complejas y multisig hasta dominar por completo la recuperación BIP39 estándar.',
          'Sustituye la hoja de papel por el punzonado binario permanente de 11 bits en latón macizo SATONA, guardado con discreción en casa.',
          'Destruye el borrador en papel una vez verificado el punzonado y superada la prueba de recuperación.',
          'Nunca introduzcas tus 24 palabras en una página web, una aplicación de terceros ni ante la petición de un supuesto soporte técnico.'
        ]
      }
    },

    tradingLab: {
      fmtEur: function (n) { return isFinite(n) ? Math.round(n).toLocaleString('es-ES') + ' €' : '—'; },
      fmtEurDec: function (n) { return isFinite(n) ? n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €' : '—'; },
      fmtPct: function (n, dec) { return n.toFixed(dec).replace('.', ',') + ' %'; },
      adjustTag: 'Ajusta los parámetros',
      adjustMsg: 'Coloca el Stop-Loss y el Take-Profit a lados opuestos del precio de entrada (por ejemplo, en largo: SL por debajo de la entrada y TP por encima).',
      invalidPos: 'Posición no válida',
      noneSpot1: 'Ninguna (Spot ×1)',
      noneSpot: 'Ninguna (Spot)',
      spotNoLiq: 'En Spot ×1, el exchange no puede liquidar tu posición.',
      marginNote: function (m) { return ' · margen ≈ ' + m; },
      spotCapNote: ' (limitado al capital en Spot)',
      spot1Note: ' · Spot ×1',
      unitsLabel: function (u) { return u.toFixed(4).replace('.', ',') + ' unidad(es)'; },
      rrFmt: function (rr) { return rr.toFixed(2).replace('.', ',') + ' : 1'; },
      liqBeforeSlAlert: function (pct) { return 'ALERTA: ¡la liquidación (≈ ' + pct.toFixed(1).replace('.', ',') + ' %) se activa ANTES que tu Stop-Loss!'; },
      liqAtDist: function (pct, lev) { return 'A ≈ ' + pct.toFixed(1).replace('.', ',') + ' % del precio de entrada (apalancamiento ×' + lev + ').'; },
      verdictHealthyTag: 'Disciplina sólida',
      verdictHealthyMsg: function (riskPct, rr, wr) { return 'Riesgo controlado (' + riskPct + ' % del capital), R:R atractivo (' + rr.toFixed(2).replace('.', ',') + ':1) y exposición medida. Solo necesitas acertar el ' + wr.toFixed(1).replace('.', ',') + ' % de las veces para alcanzar el punto de equilibrio.'; },
      verdictLiqTag: 'Peligro crítico de liquidación',
      verdictCritTag: 'Riesgo crítico — cuenta en peligro',
      verdictLiqMsg: function (lev) { return 'Con apalancamiento ×' + lev + ', la liquidación salta antes siquiera de alcanzar tu Stop-Loss. Reduce el apalancamiento (idealmente ×1 Spot) o ajusta más tu Stop-Loss.'; },
      verdictCritMsg: function (riskPct, lev) { return 'Arriesgar un ' + riskPct + ' % por operación o usar apalancamiento ×' + lev + ' expone la cuenta a una racha ruinosa. Los traders disciplinados se mueven entre el 0,5 y el 2 % y priorizan el Spot.'; },
      verdictWarnTag: 'Riesgo elevado — precaución',
      verdictLowRRMsg: function (rr, wr) { return 'Tu ratio R:R (' + rr.toFixed(2).replace('.', ',') + ':1) está por debajo de 1,5:1: necesitarás una tasa de acierto exigente (' + wr.toFixed(1).replace('.', ',') + ' %) para ser rentable.'; },
      verdictAggMsg: function (riskPct, lev) { return 'Exposición agresiva (' + riskPct + ' % de riesgo o apalancamiento ×' + lev + '). Comprueba que esta configuración siga siendo asumible tras 5 pérdidas consecutivas.'; },
      scenarios: {
        breakout: {
          title: 'Ruptura con volumen (Breakout)',
          timeframe: 'Ejemplo didáctico · 4H',
          levelLabel: 'Resistencia 82 000 € superada',
          asks: [
            { p: '84 150 €', q: '2,40 BTC', w: 58 },
            { p: '84 050 €', q: '1,65 BTC', w: 40 },
            { p: '83 960 €', q: '0,95 BTC', w: 24 }
          ],
          spread: 'Spread: 20 € (0,02 %)',
          bids: [
            { p: '83 940 €', q: '3,80 BTC', w: 86 },
            { p: '83 850 €', q: '4,20 BTC', w: 94 },
            { p: '83 700 €', q: '2,90 BTC', w: 68 }
          ],
          shows: 'El precio consolida bajo los 82 000 € y rompe con limpieza mediante una vela alcista potente y el doble del volumen medio, seguida de un retest ordenado.',
          novice: 'El principiante suele comprar tarde en lo alto de la vela verde sin Stop-Loss, o vender por pánico en el primer pequeño retroceso.',
          pro: 'Esperar un cierre confirmado por encima del nivel o un retest de la antigua resistencia convertida en soporte, con un Stop-Loss claro bajo 81 500 € y riesgo limitado al 1 %.'
        },
        rejection: {
          title: 'Rechazo en resistencia (Mecha superior)',
          timeframe: 'Ejemplo didáctico · Diario',
          levelLabel: 'Resistencia mayor 85 000 €',
          asks: [
            { p: '81 350 €', q: '4,60 BTC', w: 96 },
            { p: '81 240 €', q: '3,90 BTC', w: 82 },
            { p: '81 150 €', q: '3,10 BTC', w: 66 }
          ],
          spread: 'Spread: 30 € (0,04 %)',
          bids: [
            { p: '81 120 €', q: '1,10 BTC', w: 28 },
            { p: '81 020 €', q: '1,40 BTC', w: 34 },
            { p: '80 900 €', q: '1,85 BTC', w: 46 }
          ],
          shows: 'Al acercarse a los 85 000 €, se forma una larga mecha superior con volumen elevado: los vendedores absorben toda la presión compradora y devuelven el precio por debajo de su apertura.',
          novice: 'Comprar directamente contra una resistencia por miedo a «perder el tren» y soportar después la caída esperando un rebote.',
          pro: 'Nunca comprar de frente contra una resistencia mayor: esperar bien un cierre confirmado por encima, bien un retroceso hacia un soporte inferior bien definido.'
        },
        squeeze: {
          title: 'Trampa FOMO / Squeeze (Falsa ruptura)',
          timeframe: 'Ejemplo didáctico · 1H',
          levelLabel: 'Falsa ruptura 83 500 €',
          asks: [
            { p: '81 260 €', q: '3,40 BTC', w: 78 },
            { p: '81 180 €', q: '2,80 BTC', w: 66 },
            { p: '81 090 €', q: '2,25 BTC', w: 54 }
          ],
          spread: 'Spread: 60 € (volátil)',
          bids: [
            { p: '81 030 €', q: '0,90 BTC', w: 22 },
            { p: '80 920 €', q: '1,35 BTC', w: 34 },
            { p: '80 800 €', q: '2,10 BTC', w: 52 }
          ],
          shows: 'Un latigazo vertical atrae a compradores FOMO apalancados y, acto seguido, el precio se desploma con violencia por debajo de 83 500 €, provocando una cascada de liquidaciones.',
          novice: 'Lanzar una orden Market ×10 tras un +3 % en 15 minutos porque «todo el mundo dice que se dispara».',
          pro: 'Nunca perseguir una vela vertical. Dejar que el mercado digiera el movimiento, priorizar una orden Limit con calma y mantener el ahorro a largo plazo totalmente separado en un Hardware Wallet.'
        }
      }
    },

    cert: {
      defaultName: 'Estudiante soberano',
      rankFinal: 'Trader experimentado (N6 · Diploma final)',
      statusPassed: 'EXAMEN FINAL NIVEL 6 APROBADO',
      statusPreview: 'VISTA PREVIA EN CURSO',
      eyebrow: 'SATONA ACADEMY · CERTIFICADO DE FINALIZACIÓN',
      title: 'Certificado de Soberanía y Mercados',
      awardedTo: 'Expedido localmente a',
      subtitle: 'Por completar el recorrido educativo en autonomía Bitcoin, seguridad BIP39 y disciplina de mercados.',
      boxRank: 'RANGO ALCANZADO',
      boxLessons: 'LECCIONES COMPLETADAS',
      boxXp: 'EXPERIENCIA TOTAL',
      issuedDate: 'EXPEDIDO EL: ',
      footerNote: 'Documento estrictamente educativo generado 100 % en local en tu navegador — sin envío de datos.',
      statusUnlocked: function (xp) { return '✓ Examen final aprobado · Rango «Trader experimentado» (' + xp + ' XP)'; },
      statusCurrent: function (rank, done, total, xp) { return 'Estado actual: ' + rank + ' · ' + done + ' / ' + total + ' lecciones · ' + xp + ' XP'; },
      hidePreview: 'Ocultar vista previa',
      showPreview: 'Vista previa del certificado',
      filename: 'certificado-satona-academy.svg'
    }
  }
};
