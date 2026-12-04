/* ==========================================================
   Sulmona – contenuti della landing page dell'itinerario
   Per cambiare testi, foto o video basta modificare questo oggetto.

   MEDIA: ogni riquadro ha questa forma
     { tipo: "video" | "foto", file: "nome-file.mp4 o .jpg", poster: "immagine.jpg", didascalia: "..." }
   - Se "file" è vuoto compare un segnaposto con la didascalia.
   - Per i video "poster" è l'immagine mostrata finché il video non parte.
   ========================================================== */
const CONTENUTI = {
  /* ---------- Apertura a tutto schermo ---------- */
  apertura: {
    citta: "Sulmona",
    titoloItinerario: "Tempora Vitae",
    data: "19 dicembre 2026",
    sottotitolo: "Un itinerario in 8 tappe nel cuore della Valle Peligna",
    // Collage di foto in apertura (se presente, sostituisce il video).
    // Computer: 3 colonne che cambiano foto a turno. Telefono: una foto alla volta.
    collage: [
      { file: "apertura-3-fontana.jpg", posizione: "50% 45%" },
      { file: "apertura-4-ave-maria.jpg", posizione: "50% 35%" },
      { file: "apertura-2-piazza.jpg", posizione: "65% 60%" },
      { file: "apertura-1-panorama.jpg", posizione: "40% 45%" },
      { file: "apertura-5-croce.jpg", posizione: "25% 55%" },
      { file: "apertura-7-montagna.jpg", posizione: "12% 50%" },
      { file: "apertura-6-pax.jpg", posizione: "55% 65%" }
    ],
    video: {
      tipo: "video",
      file: "apertura-madonna.mp4?v=2",
      poster: "apertura-madonna.jpg?v=2",
      didascalia: "L'ingresso in una chiesa di Sulmona fino alla statua della Madonna"
    }
  },

  /* ---------- Introduzione all'itinerario ---------- */
  // Testo di benvenuto: da inserire quando sarà approvato (finché inizia con "Da inserire" compare in grigio)
  introduzione: "Da inserire: testo di benvenuto.",

  /* ---------- L'itinerario in breve (da completare) ----------
     Scrivi i dati al posto di "Da inserire". */
  percorso: {
    dati: [
      { etichetta: "Tappe", valore: "8" },
      { etichetta: "Lunghezza", valore: "2,7 km a piedi" },
      { etichetta: "Durata", valore: "5 ore" },
      { etichetta: "Difficoltà", valore: "Facile" },
      { etichetta: "Dislivello", valore: "+40 / −30 m" },
      { etichetta: "Profilo", valore: "Quasi pianeggiante" },
      { etichetta: "Pendenza massima", valore: "Circa 8%" },
      { etichetta: "Altitudine", valore: "385–407 m s.l.m." }
    ],
    partenza: { luogo: "Villa Comunale – Viale Roosevelt, 17", nota: "Qui ci lascia il pullman: è il punto di inizio del percorso per tutti, sia per chi parte da Teramo sia per chi parte da Pescara.", pos: [42.0529098, 13.9210634] },
    arrivo: { luogo: "Cimitero Monumentale", nota: "", tempo: "", distanza: "" }, // l'arrivo coincide con l'ultima tappa
    // percorso completo (sul telefono Google apre solo alcune tappe intermedie)
    mapsUrl: "https://www.google.com/maps/dir/Villa+Comunale,+Viale+Roosevelt,+17,+67039+Sulmona+AQ/Statua+di+Ovidio,+Piazza+20+Settembre,+67039+Sulmona+AQ/Cattedrale+di+San+Panfilo,+Viale+Giacomo+Matteotti,+67039+Sulmona+AQ/Complesso+della+Santissima+Annunziata,+Corso+Ovidio,+231,+67039+Sulmona+AQ/Piazza+Garibaldi,+67039+Sulmona+AQ/Uscita+Pedonale+Parcheggio+Coperto+%22Santa+Chiara%22,+Piazza+Giuseppe+Garibaldi,+54,+67039+Sulmona+AQ/Corso+Ovidio,+183,+67039+Sulmona+AQ/Italian+Bar,+Piazza+Santissima+Annunziata,+2,+67039+Sulmona+AQ/Cimitero,+SR487,+1,+67039+Sulmona+AQ/@42.0446953,13.9216606,15z/data=!3m1!4b1!4m58!4m57!1m5!1m1!1s0x133040874fa3826b:0x33f455697cf61564!2m2!1d13.9210634!2d42.0529098!1m5!1m1!1s0x1330407ce600cf33:0xeff0533ba4649be4!2m2!1d13.92421!2d42.0486735!1m5!1m1!1s0x1330408732fe3e7f:0x9e8afeacabeee3af!2m2!1d13.9205357!2d42.0537816!1m5!1m1!1s0x1330407cdb09997f:0x70dc9b48714c9a28!2m2!1d13.9234808!2d42.049282!1m5!1m1!1s0x1330406334e777e7:0x66b0b7778e4832f3!2m2!1d13.9260939!2d42.0479678!1m5!1m1!1s0x13304100695212ef:0xf119497e88f70a77!2m2!1d13.926524!2d42.0477082!1m5!1m1!1s0x1330407cc6fffa3f:0x64213d84da32b34e!2m2!1d13.9249979!2d42.0481114!1m5!1m1!1s0x1330411db1a4fced:0xc30010f332d5ddb4!2m2!1d13.9235152!2d42.049644!1m5!1m1!1s0x133041abef70a13f:0x3e2297018dffcd06!2m2!1d13.9434707!2d42.0355781!2m1!10b1!3e2",
  },

  /* ---------- Le tappe dell'itinerario ---------- */
  tappe: [
    {
      nome: "Statua di Ovidio",
      pos: [42.0486735, 13.92421],            // coordinate sulla mappa
      luogo: "Piazza XX Settembre",
      tempo: "9 min",        // dal punto precedente
      distanza: "550 m",
      orari: null,
      testo:
        "Inaugurata nel 1925 su progetto dello scultore Ettore Ferrari, raffigura in bronzo il celebre poeta latino nato a Sulmona, nell'atto pensoso di meditare.",
      media: {
        tipo: "foto",
        file: "statua-ovidio-mia.jpg",
        didascalia: "La statua in bronzo di Ovidio in Piazza XX Settembre, con un campanile e una cupola sullo sfondo"
      }
    },
    {
      nome: "Cattedrale di San Panfilo",
      pos: [42.0537816, 13.9205357],            // coordinate sulla mappa
      luogo: "Sede vescovile",
      tempo: "12 min",        // dal punto precedente
      distanza: "700 m",
      orari: null,
      testo:
        "È il principale luogo di culto della città e sede vescovile della diocesi di Sulmona-Valva. Custodisce un prezioso fonte battesimale marmoreo del XVIII secolo.",
      media: {
        tipo: "foto",
        file: "san-panfilo-interno.jpg",
        didascalia: "Un raggio di luce all'interno della Cattedrale di San Panfilo"
      }
    },
    {
      nome: "Complesso della Santissima Annunziata",
      pos: [42.049282, 13.9234808],            // coordinate sulla mappa
      luogo: "Musei civici",
      tempo: "10 min",        // dal punto precedente
      distanza: "550 m",
      orari: null,
      testo:
        "Fondato nel 1320 come ospedale per pellegrini, unisce la chiesa barocca al palazzo gotico-rinascimentale, sede dei musei civici, affiancato dal campanile più alto della città.",
      media: {
        tipo: "foto",
        file: "annunziata-controluce.jpg",
        posizione: "50% 0%",       // inquadra la parte alta della foto (il campanile)
        didascalia: "La facciata barocca e il campanile a vela della Santissima Annunziata in controluce"
      }
    },
    {
      nome: "Piazza Garibaldi",
      pos: [42.0479678, 13.9260939],            // coordinate sulla mappa
      luogo: "Già “piazza del Mercato”",
      tempo: "7 min",        // dal punto precedente
      distanza: "350 m",
      orari: null,
      testo:
        "Chiamata “piazza del Mercato” fino al 1880, è la piazza principale di Sulmona, incorniciata dall'acquedotto medievale e teatro delle più importanti manifestazioni cittadine.",
      media: {
        tipo: "foto",
        file: "piazza-garibaldi-foto.jpg?v=2",
        posizione: "0% 50%",       // campanile a filo del margine sinistro
        didascalia: "Gli archi dell'acquedotto medievale in Piazza Garibaldi"
      }
    },
    {
      nome: "Monastero di Santa Chiara",
      pos: [42.0477082, 13.926524],            // coordinate sulla mappa
      luogo: "Museo Diocesano",
      tempo: "2 min",        // dal punto precedente
      distanza: "160 m",
      orari: null,
      testo:
        "Risalente al 1269 e legato alla tradizione artistica dei confetti delle monache di clausura, ospita oggi il Museo Diocesano e il Polo Culturale Civico Diocesano.",
      media: {
        tipo: "foto",
        file: "santa-chiara.jpg",
        didascalia: "L'ex Monastero di Santa Chiara visto attraverso un arco"
      }
    },
    {
      nome: "Antica Confetteria Del Corso",
      pos: [42.0481114, 13.9249979],            // coordinate sulla mappa
      luogo: "Bottega storica",
      tempo: "3 min",        // dal punto precedente
      distanza: "170 m",
      orari: null,
      testo:
        "Custode di una storia artigianale tramandata da oltre trecento anni a partire dal confettaro Panfilo La Civita, offre esperienze dedicate alla storia e alla lavorazione dei confetti e delle composizioni artistiche.",
      media: {
        tipo: "youtube",
        id: "l3Qs2N--vy8",          // video YouTube "CONFETTERIA DEL CORSO Spot"
        didascalia: "Video: «Confetteria del Corso – Spot», Wallace Multimedia (YouTube)"
      }
    },
    {
      nome: "Aperitivo",
      pos: [42.049644, 13.9235152],            // Italian Bar, Piazza Santissima Annunziata 2
      luogo: "Italian Bar – di fronte alla Santissima Annunziata",
      tempo: "3 min",        // dal punto precedente
      distanza: "210 m",
      orari: null,
      testo: "Da inserire: descrizione della tappa dell'aperitivo.",
      media: {
        tipo: "foto",
        file: "",
        didascalia: "Foto dell'aperitivo (da inserire)"
      }
    },
    {
      nome: "Cimitero Monumentale",
      pos: [42.0355781, 13.9434707],            // coordinate sulla mappa
      luogo: "Luogo della memoria",
      tempo: "15–20 min in pullman o in auto",        // dal punto precedente
      distanza: "2,5 km",
      mezzo: "auto",               // ultimo tratto in pullman/auto: "Portami qui" apre il percorso in auto
      orari: null,
      testo:
        "Luogo simbolico della memoria collettiva cittadina, raccoglie monumenti funerari e architetture che raccontano la storia delle famiglie e della comunità sulmonese.",
      media: {
        tipo: "foto",
        file: "cimitero.jpg",
        didascalia: "Una colonnina in ferro battuto e la grande croce del Cimitero Monumentale"
      }
    }
  ],

  prosegui: {
    ancheInCitta: [
      "Chiesa di Santa Maria della Tomba",
      "Teatro Comunale Maria Caniglia",
      "Le storiche confetterie"
    ],
    neiDintorni: [
      "Eremo di Sant'Onofrio al Morrone",
      "Badia Morronese",
      "Santuario di Ercole Curino"
    ]
  },

  /* ---------- Partecipa (bozza) ----------
     formUrl: link "Incorpora" del Google Form (Invia → < >), quello che contiene "embedded=true".
     Se è vuoto compare un segnaposto. */
  partecipa: {
    titolo: "Partecipa all'itinerario",
    testo: "Da inserire: data, orario e modalità di partecipazione.",
    inArrivo: "Le iscrizioni apriranno a breve: torna su questa pagina per prenotare il tuo posto.",
    formUrl: "",
    altezza: 1100,          // altezza del modulo in pixel (da regolare in base alle domande)
    privacy: "Da inserire: informativa sul trattamento dei dati raccolti con il modulo."
  },

  /* ---------- Info utili (da completare) ----------
     Scrivi i testi al posto di "Da inserire". Le voci vuote non vengono mostrate. */
  infoUtili: {
    // Ogni blocco: titolo, testo (uno o più paragrafi) e/o voci (elenco puntato)
    accessibilita: {
      titolo: "Accessibilità del percorso",
      testo: ["L'itinerario si sviluppa prevalentemente lungo le vie del centro storico, con un percorso quasi pianeggiante, lievi variazioni di quota e possibili tratti di pavimentazione irregolare."],
      voci: ["Difficoltà: facile.", "Dislivello: +40 / −30 m.", "Pendenza massima: circa 8%.", "Altitudine: 385–407 m s.l.m."]
    },
    abbigliamento: {
      titolo: "Abbigliamento",
      voci: ["Scarpe comode e antiscivolo.", "Abbigliamento adeguato alla stagione.", "Abbigliamento rispettoso dei luoghi di culto."]
    },
    escursione: {
      titolo: "Escursione",
      testo: [
        "Itinerario urbano a piedi della durata complessiva di circa 5 ore, alternato a visite culturali, momenti di sosta ed esperienze legate alle tradizioni locali.",
        "Si raccomanda di rispettare la sacralità dei luoghi visitati e le indicazioni degli accompagnatori."
      ]
    },
    portare: ["Acqua.", "Zaino leggero.", "Smartphone carico o fotocamera.", "Protezione in caso di pioggia."],
    nonPortare: ["Borse e zaini ingombranti.", "Oggetti non necessari.", "Attrezzature inutilmente pesanti.", "Scarpe con il tacco o calzature poco adatte alla camminata."],
    scheda: {
      titolo: "Scheda tecnica dell'itinerario",
      voci: [
        { etichetta: "Distanza totale", valore: "Da definire" },
        { etichetta: "Durata complessiva", valore: "5 ore" },
        { etichetta: "Numero di tappe", valore: "8, oltre al punto di ritrovo" },
        { etichetta: "Difficoltà", valore: "Facile" },
        { etichetta: "Dislivello positivo", valore: "+40 m" },
        { etichetta: "Dislivello negativo", valore: "−30 m" },
        { etichetta: "Profilo altimetrico", valore: "Quasi pianeggiante" },
        { etichetta: "Pendenza massima", valore: "Circa 8%" },
        { etichetta: "Altitudine minima", valore: "385 m s.l.m." },
        { etichetta: "Altitudine massima", valore: "407 m s.l.m." },
        { etichetta: "Modalità di fruizione", valore: "A piedi" },
        { etichetta: "Periodo consigliato", valore: "Tutto l'anno, salvo condizioni meteorologiche avverse" }
      ]
    }
  },


  /* ---------- Approfondimenti ---------- */
  confetto: {
    // Testo da scrivere: finché inizia con "Da inserire" compare in grigio
    paragrafi: ["Da inserire: testo sul confetto."],
    punti: [],
    media: {
      tipo: "foto",
      file: "confetto-stelle.jpg",
      didascalia: "Fiori rossi composti con i confetti, con foglie di carta verde"
    }
  },

  eventi: [
    { quando: "Settimana Santa", nome: "La Madonna che scappa", testo: "Le tradizioni pasquali culminano con la suggestiva Processione del Venerdì Santo e il celebre rito de La Madonna che scappa in piazza." },
    { quando: "Inizio giugno", nome: "La Cordesca", testo: "La “Giostra” dedicata ai bambini, protagonisti assoluti di sfilate e gare: il futuro della tradizione cavalleresca cittadina." },
    { quando: "Fine luglio – inizio agosto", nome: "Giostra Cavalleresca", testo: "Rinata nel 1995 dopo la sospensione seicentesca, è una spettacolare sfilata storica seguita da un'emozionante gara tra cavalieri." }
  ],

  faq: [
    { domanda: "Dove si trova Sulmona e qual è il suo contesto naturale?", risposta: "Sulmona sorge nel cuore dell'Abruzzo, al centro della Valle Peligna tra il torrente Vella e il fiume Gizio, ed è sovrastata dalle montagne della Maiella e del Morrone. È inoltre sede amministrativa del Parco Nazionale della Maiella, che offre numerose opportunità per l'escursionismo." },
    { domanda: "Perché Sulmona è così famosa nel mondo?", risposta: "Soprattutto per aver dato i natali, nel 43 a.C., al poeta latino Publio Ovidio Nasone e per la sua secolare tradizione nella produzione artigianale dei confetti, legata sia al sapere delle monache clarisse sia alle storiche confetterie locali." },
    { domanda: "Quali altri luoghi meritano una visita?", risposta: "Oltre alle tappe dell'itinerario: la Chiesa di Santa Maria della Tomba e il Teatro Comunale Maria Caniglia. Nei dintorni: la Badia Morronese, l'Eremo di Sant'Onofrio e il Santuario di Ercole Curino." },
    { domanda: "Quali sono gli eventi più importanti dell'anno?", risposta: "Le celebrazioni della Settimana Santa, con la Processione del Venerdì Santo e La Madonna che scappa in piazza. In estate la Giostra Cavalleresca di Sulmona, preceduta a giugno da La Cordesca dedicata ai bambini." }
  ],

  /* ---------- Nota sul progetto ---------- */
  notaProgetto: {
    testo: "Questa pagina è un progetto didattico realizzato per un esame universitario e non è un sito ufficiale.",
    dettaglio: "",          // es. "Corso di … – Università di …" (facoltativo)
    crediti: "Foto e video: tutti i diritti riservati all'autore, salvo il video della tappa 06 (Wallace Multimedia), inserito con il permesso dell'autore."
  }
};


/* ==========================================================
   ENGLISH VERSION – testi in inglese
   Contiene solo i testi: foto, video, coordinate e link vengono presi dalla versione italiana.
   Le voci sono nello stesso ordine della versione italiana.
   TRADUZIONE PROVVISORIA: da sostituire con i testi revisionati.
   ========================================================== */
const CONTENUTI_EN = {
  apertura: {
    titoloItinerario: "Tempora Vitae",
    data: "19 December 2026",
    sottotitolo: "An 8-stop itinerary in the heart of the Peligna Valley",
    video: { didascalia: "Entering a church in Sulmona, up to the statue of the Madonna" }
  },

  introduzione: "To be added: welcome text.",

  percorso: {
    dati: [
      { etichetta: "Stops" },
      { etichetta: "Length", valore: "2.7 km on foot" },
      { etichetta: "Duration", valore: "5 hours" },
      { etichetta: "Difficulty", valore: "Easy" },
      { etichetta: "Elevation", valore: "+40 / −30 m" },
      { etichetta: "Profile", valore: "Almost flat" },
      { etichetta: "Maximum gradient", valore: "About 8%" },
      { etichetta: "Altitude", valore: "385–407 m a.s.l." }
    ],
    partenza: { nota: "This is where the coach drops us off: the starting point of the route for everyone, whether departing from Teramo or from Pescara." },
    arrivo: { luogo: "Monumental Cemetery" }
  },

  tappe: [
    {
      nome: "Statue of Ovid",
      testo: "Unveiled in 1925 and designed by the sculptor Ettore Ferrari, this bronze statue portrays the famous Latin poet born in Sulmona, caught in a moment of thoughtful meditation.",
      media: { didascalia: "The bronze statue of Ovid in Piazza XX Settembre, with a bell tower and a dome in the background" }
    },
    {
      nome: "Cathedral of San Panfilo",
      luogo: "Episcopal see",
      testo: "The city's main place of worship and episcopal see of the Diocese of Sulmona-Valva. It houses a precious 18th-century marble baptismal font.",
      media: { didascalia: "A ray of light inside the Cathedral of San Panfilo" }
    },
    {
      nome: "Santissima Annunziata Complex",
      luogo: "Civic museums",
      testo: "Founded in 1320 as a hospital for pilgrims, it combines the Baroque church with the Gothic-Renaissance palace that houses the civic museums, flanked by the tallest bell tower in the city.",
      media: { didascalia: "The Baroque façade and bell gable of the Santissima Annunziata, backlit" }
    },
    {
      nome: "Piazza Garibaldi",
      luogo: "Formerly the “Market Square”",
      testo: "Called the “Market Square” until 1880, it is Sulmona's main square, framed by the medieval aqueduct and home to the city's most important events.",
      media: { didascalia: "The arches of the medieval aqueduct in Piazza Garibaldi" }
    },
    {
      nome: "Monastery of Santa Chiara",
      luogo: "Diocesan Museum",
      testo: "Dating back to 1269 and linked to the cloistered nuns' artistic tradition of confetti, it now houses the Diocesan Museum and the Civic-Diocesan Cultural Centre.",
      media: { didascalia: "The former Monastery of Santa Chiara seen through an arch" }
    },
    {
      nome: "Antica Confetteria Del Corso",
      luogo: "Historic shop",
      testo: "Keeper of a craft tradition handed down for over three hundred years, starting with the confectioner Panfilo La Civita, it offers experiences devoted to the history and making of confetti and their artistic compositions.",
      media: { didascalia: "Video: «Confetteria del Corso – Spot», Wallace Multimedia (YouTube)" }
    },
    {
      nome: "Aperitif",
      luogo: "Italian Bar – opposite the Santissima Annunziata",
      testo: "To be added: description of the aperitif stop.",
      media: { didascalia: "Photo of the aperitif (to be added)" }
    },
    {
      nome: "Monumental Cemetery",
      tempo: "15–20 min by coach or car", distanza: "2.5 km",
      luogo: "A place of memory",
      testo: "A symbolic place of the city's collective memory, gathering funerary monuments and architecture that tell the story of Sulmona's families and community.",
      media: { didascalia: "A wrought-iron post and the large cross of the Monumental Cemetery" }
    }
  ],

  prosegui: {
    ancheInCitta: ["Church of Santa Maria della Tomba", "Maria Caniglia Municipal Theatre", "The historic confetti shops"],
    neiDintorni: ["Hermitage of Sant'Onofrio al Morrone", "Badia Morronese (Morrone Abbey)", "Sanctuary of Hercules Curinus"]
  },

  infoUtili: {
    accessibilita: {
      titolo: "Route accessibility",
      testo: ["The itinerary runs mainly through the streets of the old town, on an almost flat route with slight changes in elevation and possibly uneven paving in places."],
      voci: ["Difficulty: easy.", "Elevation: +40 / −30 m.", "Maximum gradient: about 8%.", "Altitude: 385–407 m a.s.l."]
    },
    abbigliamento: {
      titolo: "Clothing",
      voci: ["Comfortable, non-slip shoes.", "Clothing suitable for the season.", "Clothing respectful of places of worship."]
    },
    escursione: {
      titolo: "Excursion",
      testo: [
        "An urban walking itinerary lasting about 5 hours in total, alternating cultural visits, breaks and experiences linked to local traditions.",
        "Please respect the sacred nature of the places visited and follow the guides' instructions."
      ]
    },
    portare: ["Water.", "A light backpack.", "A charged smartphone or a camera.", "Rain protection."],
    nonPortare: ["Bulky bags and backpacks.", "Unnecessary items.", "Needlessly heavy equipment.", "High heels or footwear unsuitable for walking."],
    scheda: {
      titolo: "Itinerary fact sheet",
      voci: [
        { etichetta: "Total distance", valore: "To be defined" },
        { etichetta: "Total duration", valore: "5 hours" },
        { etichetta: "Number of stops", valore: "8, plus the meeting point" },
        { etichetta: "Difficulty", valore: "Easy" },
        { etichetta: "Elevation gain", valore: "+40 m" },
        { etichetta: "Elevation loss", valore: "−30 m" },
        { etichetta: "Elevation profile", valore: "Almost flat" },
        { etichetta: "Maximum gradient", valore: "About 8%" },
        { etichetta: "Minimum altitude", valore: "385 m a.s.l." },
        { etichetta: "Maximum altitude", valore: "407 m a.s.l." },
        { etichetta: "Way to visit", valore: "On foot" },
        { etichetta: "Recommended period", valore: "All year round, weather permitting" }
      ]
    }
  },


  confetto: {
    paragrafi: ["To be added: text about confetti."],
    punti: [],
    media: { didascalia: "Red flowers made of confetti, with green paper leaves" }
  },

  eventi: [
    { quando: "Holy Week", nome: "La Madonna che scappa", testo: "Easter traditions culminate in the evocative Good Friday Procession and the famous rite of “La Madonna che scappa” (the running Madonna) in the square." },
    { quando: "Early June", nome: "La Cordesca", testo: "The “Joust” for children, who take centre stage in parades and contests: the future of the city's chivalric tradition." },
    { quando: "Late July – early August", nome: "Knights' Joust", testo: "Revived in 1995 after its 17th-century suspension, it is a spectacular historical parade followed by an exciting contest between knights." }
  ],

  faq: [
    { domanda: "Where is Sulmona and what is its natural setting?", risposta: "Sulmona lies in the heart of Abruzzo, in the middle of the Peligna Valley between the Vella stream and the Gizio river, overlooked by the Maiella and Morrone mountains. It is also the administrative seat of the Maiella National Park, which offers many hiking opportunities." },
    { domanda: "Why is Sulmona famous worldwide?", risposta: "Above all as the birthplace, in 43 BC, of the Latin poet Publius Ovidius Naso, and for its centuries-old tradition of handmade confetti, linked both to the skill of the Poor Clare nuns and to the historic local confectioners." },
    { domanda: "What other places are worth a visit?", risposta: "Besides the stops on the itinerary: the Church of Santa Maria della Tomba and the Maria Caniglia Municipal Theatre. In the surroundings: the Badia Morronese, the Hermitage of Sant'Onofrio and the Sanctuary of Hercules Curinus." },
    { domanda: "What are the main events of the year?", risposta: "The Holy Week celebrations, with the Good Friday Procession and “La Madonna che scappa” in the square. In summer, the Knights' Joust of Sulmona, preceded in June by La Cordesca, the joust for children." },
  ],

  notaProgetto: {
    testo: "This page is an educational project created for a university exam and is not an official website.",
    crediti: "Photos and videos: all rights reserved to the author, except the video of stop 06 (Wallace Multimedia), included with the author's permission."
  }
};

/* Testi fissi dell'interfaccia (pulsanti, etichette, menu) */
const UI = {
  it: {
    successiva: "Tappa successiva", approfondisci: "Approfondisci", infoUtili: "Info utili", portami: "Portami qui ↗",
    orari: "Orari e biglietti ↗", orariMancanti: "Orari: link da inserire", partenza: "Partenza", arrivo: "Arrivo",
    tappa: "Tappa", leggi: "Leggi la tappa ↓", tutto: "Tutto il percorso", centro: "Centro storico",
    mappaAssente: "La mappa non è disponibile: usa il pulsante qui sotto per aprire il percorso in Google Maps.",
    mapsMancante: "Link Google Maps da inserire", vaiPercorso: "Vai al percorso", guardaYT: "Guarda su YouTube ↗", foto: "Foto", video: "Video",
    segnaposto: "Segnaposto", titoloPagina: "Itinerario",
    descrizione: "Sulmona, la città di Ovidio e dei confetti: un itinerario in 8 tappe nel cuore della Valle Peligna."
  },
  en: {
    successiva: "Next stop", approfondisci: "Discover more", infoUtili: "Useful info", portami: "Take me there ↗",
    orari: "Opening hours & tickets ↗", orariMancanti: "Hours: link to be added", partenza: "Start", arrivo: "Finish",
    tappa: "Stop", leggi: "Read about this stop ↓", tutto: "Whole route", centro: "Old town",
    mappaAssente: "The map is not available: use the button below to open the route in Google Maps.",
    mapsMancante: "Google Maps link to be added", vaiPercorso: "Go to the route", guardaYT: "Watch on YouTube ↗", foto: "Photo", video: "Video",
    segnaposto: "Placeholder", titoloPagina: "Itinerary",
    descrizione: "Sulmona, the city of Ovid and confetti: an 8-stop itinerary in the heart of the Peligna Valley.",
    // testi fissi della pagina (italiano → inglese)
    pagina: {
      "Menu": "Menu", "L'itinerario": "The itinerary", "Scopri": "Discover", "Il percorso in breve": "The route at a glance",
      "Info utili": "Useful info", "Il confetto": "Confetti", "Eventi": "Events", "Domande frequenti": "FAQ",
      "Apri in Google Maps": "Open in Google Maps", "Scorri": "Scroll", "Benvenuti": "Welcome", "Il percorso": "The route",
      "in breve": "at a glance",
      "Tocca un numero per vedere la tappa. La linea tratteggiata indica l'ordine delle tappe, non il tragitto a piedi.":
        "Tap a number to see the stop. The dashed line shows the order of the stops, not the walking route.",
      "Percorso completo in Google Maps": "Full route in Google Maps", "Anche in città": "Also in town",
      "Nei dintorni": "In the surroundings", "Prima di partire": "Before you go", "Cosa portare": "What to bring",
      "Cosa non portare": "What not to bring", "Continua a scoprire Sulmona": "Keep discovering Sulmona",
      "↑ Torna al percorso": "↑ Back to the route", "Le tappe": "The stops", "Il simbolo": "The symbol",
      "Durante l'anno": "Throughout the year", "Eventi e FAQ": "Events & FAQ", "Scorri per continuare": "Scroll to continue",
      "Approfondisci": "Discover more", "La città oltre": "The city beyond", "l'itinerario": "the itinerary",
      "Il simbolo della città": "The symbol of the city", "Pronti a partire?": "Ready to go?",
      "Segui il percorso a piedi direttamente dal telefono.": "Follow the walking route straight from your phone.",
      "Apri il percorso in Google Maps": "Open the route in Google Maps", "Rivedi l'itinerario in breve": "Review the route at a glance",
      "Per visualizzare i contenuti di questa pagina è necessario attivare JavaScript.": "Please enable JavaScript to view this page.",
      "Inizia l'itinerario": "Start the itinerary", "Mappa delle tappe": "Map of the stops", "Altre sezioni": "Other sections"
    }
  }
};

/* Lingua: ?lang=en nell'indirizzo, oppure l'ultima scelta del visitatore. Predefinita: italiano. */
const LINGUA = (() => {
  let l = new URLSearchParams(location.search).get("lang");
  if (!l) { try { l = localStorage.getItem("lingua"); } catch (e) {} }
  return l === "en" ? "en" : "it";
})();

/* ==========================================================
   Costruzione della pagina
   ========================================================== */
(function () {
  // Se un elemento manca, non blocca il resto della pagina
  const $ = (s) => document.querySelector(s) || document.createElement("div");
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  // Unisce i testi inglesi a quelli italiani (foto, video e link restano quelli italiani)
  const unisci = (base, extra) => {
    if (extra === undefined) return base;
    if (Array.isArray(base)) return base.map((v, i) => unisci(v, Array.isArray(extra) ? extra[i] : undefined));
    if (base && typeof base === "object" && extra && typeof extra === "object") {
      const out = { ...base };
      Object.keys(extra).forEach((k) => (out[k] = unisci(base[k], extra[k])));
      return out;
    }
    return extra;
  };
  const C = LINGUA === "en" ? unisci(CONTENUTI, CONTENUTI_EN) : CONTENUTI;
  const T = UI[LINGUA];
  document.documentElement.lang = LINGUA;

  // Traduce i testi fissi della pagina
  if (LINGUA === "en") {
    const dz = UI.en.pagina;
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodi = []; while (w.nextNode()) nodi.push(w.currentNode);
    nodi.forEach((n) => { const k = n.nodeValue.trim(); if (k && dz[k]) n.nodeValue = n.nodeValue.replace(k, dz[k]); });
    document.querySelectorAll("[aria-label]").forEach((el) => { const k = el.getAttribute("aria-label"); if (dz[k]) el.setAttribute("aria-label", dz[k]); });
  }
  const md = document.querySelector('meta[name="description"]'); if (md) md.content = T.descrizione;

  // Selettore lingua
  document.querySelectorAll(".lingua a").forEach((a) => {
    a.classList.toggle("attiva", a.dataset.lang === LINGUA);
    a.addEventListener("click", (e) => {
      e.preventDefault();
      try { localStorage.setItem("lingua", a.dataset.lang); } catch (err) {}
      const u = new URL(location.href); u.searchParams.set("lang", a.dataset.lang); u.hash = "";
      location.href = u.toString();
    });
  });
  const ridotto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Riquadro media: video, foto o segnaposto */
  function media(m, extra = "") {
    const did = esc(m.didascalia || "");
    if (m.tipo === "youtube" && m.id) {
      return `<figure class="media media-youtube ${extra}">
        <div class="yt"><iframe src="https://www.youtube.com/embed/${esc(m.id)}?rel=0&playsinline=1"
          title="${did}" referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe></div>
        <figcaption>${did} · <a class="yt-link" href="https://www.youtube.com/watch?v=${esc(m.id)}" target="_blank" rel="noopener">${T.guardaYT}</a></figcaption></figure>`;
    }
    if (m.tipo === "video" && m.file) {
      return `<figure class="media ${extra}">
        <video class="auto" muted loop playsinline preload="metadata" ${m.poster ? `poster="${esc(m.poster)}"` : ""} aria-label="${did}"${m.posizione ? ` style="object-position:${esc(m.posizione)}"` : ""}>
          <source src="${esc(m.file)}" type="video/mp4">
        </video><figcaption>${did}</figcaption></figure>`;
    }
    if (m.file) {
      const pos = m.posizione ? ` style="object-position:${esc(m.posizione)}"` : "";
      return `<figure class="media ${extra}"><img src="${esc(m.file)}" alt="${did}" loading="lazy"${pos}><figcaption>${did}</figcaption></figure>`;
    }
    const etichetta = m.tipo === "video" ? T.video : T.foto;
    return `<figure class="media segnaposto ${m.tipo === "video" ? "is-video" : ""} ${extra}" role="img" aria-label="${T.segnaposto}: ${did}">
      <div class="segnaposto-area"><span class="segnaposto-icona" aria-hidden="true"></span><span class="segnaposto-etichetta">${etichetta}</span></div>
      <figcaption>${did}</figcaption></figure>`;
  }

  /* ---------- Apertura ---------- */
  const ap = C.apertura;
  $("#ap-citta").innerHTML = [...ap.citta].map((l, i) => `<span style="--i:${i}">${esc(l)}</span>`).join("");
  $("#ap-titolo").textContent = ap.titoloItinerario;
  $("#ap-sottotitolo").textContent = ap.sottotitolo;
  $("#ap-data").textContent = ap.data || "";
  document.title = `${ap.citta} – ${ap.titoloItinerario}`;
  const fondo = $("#ap-fondo");
  if (ap.collage && ap.collage.length) {
    const img = (c) => `<img src="${esc(c.file)}" alt="" style="object-position:${esc(c.posizione || "50% 50%")}">`;
    const costruisci = () => {
      const mobile = window.matchMedia("(max-width: 820px)").matches;
      const colonne = mobile ? [ap.collage] : [0, 1, 2].map((k) => ap.collage.filter((_, i) => i % 3 === k));
      fondo.className = "apertura-fondo collage" + (mobile ? " singola" : "");
      fondo.parentElement.classList.add("con-collage");
      fondo.innerHTML = colonne.map((col) => `<div class="collage-col">${col.map(img).join("")}</div>`).join("");
      fondo.querySelectorAll(".collage-col").forEach((col) => col.firstElementChild && col.firstElementChild.classList.add("attiva"));
    };
    costruisci();
    let ultimaLarghezza = window.innerWidth;
    window.addEventListener("resize", () => {
      if ((ultimaLarghezza > 820) !== (window.innerWidth > 820)) costruisci();
      ultimaLarghezza = window.innerWidth;
    });
    if (!ridotto) {
      let giro = 0;
      setInterval(() => {
        const cols = fondo.querySelectorAll(".collage-col");
        const col = cols[giro % cols.length]; giro++;   // una colonna alla volta, a turno
        const imgs = col.querySelectorAll("img"); if (imgs.length < 2) return;
        const i = [...imgs].findIndex((x) => x.classList.contains("attiva"));
        imgs[i].classList.remove("attiva"); imgs[(i + 1) % imgs.length].classList.add("attiva");
      }, window.matchMedia("(max-width: 820px)").matches ? 4500 : 2600);
    }
  } else if (ap.video.file) {
    fondo.innerHTML = `<video autoplay muted loop playsinline ${ap.video.poster ? `poster="${esc(ap.video.poster)}"` : ""} aria-label="${esc(ap.video.didascalia)}"><source src="${esc(ap.video.file)}" type="video/mp4"></video>`;
  } else if (ap.video.poster) {
    fondo.innerHTML = `<img class="kenburns" src="${esc(ap.video.poster)}" alt="${esc(ap.video.didascalia)}">`;
  }

  /* ---------- Introduzione ---------- */
  $("#intro-testo").textContent = C.introduzione;
  $("#intro-testo").classList.toggle("da-inserire", /^(da inserire|to be added)/i.test(C.introduzione.trim()));

  /* ---------- L'itinerario in breve ---------- */
  const P = C.percorso;
  const pieno = (x) => x != null && String(x).trim() !== "";
  const da = (x) => /^(da inserire|to be added)/i.test(String(x).trim());
  const val = (x) => `<span class="${da(x) ? "da-inserire" : ""}">${esc(x)}</span>`;
  const tratto = (tempo, dist) => {
    const parti = [tempo, dist].filter(pieno);
    return parti.length ? `<li class="tratto"><span class="tratto-freccia" aria-hidden="true">↓</span>${parti.map(val).join(" · ")}</li>` : "";
  };
  const linkOrari = (o, cls = "") => {
    if (!o) return "";
    return o.url
      ? `<a class="orari ${cls}" href="${esc(o.url)}" target="_blank" rel="noopener">${T.orari}</a>`
      : `<span class="orari da-inserire ${cls}">${T.orariMancanti}</span>`;
  };
  const portami = (t, cls = "") => t.pos
    ? `<a class="portami ${cls}" href="https://www.google.com/maps/dir/?api=1&destination=${t.pos.join(",")}&travelmode=${t.mezzo === "auto" ? "driving" : "walking"}" target="_blank" rel="noopener">${T.portami}</a>`
    : "";
  $("#percorso-dati").innerHTML = P.dati.filter((d) => pieno(d.valore))
    .map((d) => `<div><dt>${esc(d.etichetta)}</dt><dd>${val(d.valore)}</dd></div>`).join("");
  $("#percorso-lista").innerHTML =
    `<li class="estremo"><span class="etichetta-mini">${T.partenza}</span><span class="luogo-estremo">${val(P.partenza.luogo)}</span>${pieno(P.partenza.nota) ? `<span class="nota">${esc(P.partenza.nota)}</span>` : ""}</li>` +
    C.tappe.map((t, i) => tratto(t.tempo, t.distanza) +
      `<li class="fermata ${i === C.tappe.length - 1 && P.arrivo.luogo === t.nome ? "ultima" : ""}">${i === C.tappe.length - 1 && P.arrivo.luogo === t.nome ? `<span class="etichetta-mini arrivo-mini">${T.arrivo}</span>` : ""}<a href="#tappa-${i + 1}"><span class="n">${pad(i + 1)}</span><span class="t">${esc(t.nome)}</span></a><span class="azioni">${portami(t)}${linkOrari(t.orari)}</span></li>`).join("") +
    (P.arrivo.luogo === C.tappe[C.tappe.length - 1].nome
      ? "" // l'arrivo coincide con l'ultima tappa: niente riga doppia
      : tratto(P.arrivo.tempo, P.arrivo.distanza) +
        `<li class="estremo"><span class="etichetta-mini">${T.arrivo}</span><span class="luogo-estremo">${val(P.arrivo.luogo)}</span>${pieno(P.arrivo.nota) ? `<span class="nota">${esc(P.arrivo.nota)}</span>` : ""}</li>`);
  document.querySelectorAll(".link-maps").forEach((a) => {
    if (P.mapsUrl) { a.href = P.mapsUrl; }
    else { a.removeAttribute("href"); a.classList.add("disattivo"); a.textContent = T.mapsMancante; }
  });

  /* ---------- Tappe ---------- */
  const tot = C.tappe.length;
  $("#tappe").innerHTML = C.tappe
    .map((t, i) => `<article class="capitolo ${i % 2 ? "inverso" : ""}" id="tappa-${i + 1}" data-n="${i + 1}" data-nome="${esc(t.nome)}">
        <div class="capitolo-media rivela-media">${media(t.media)}</div>
        <div class="capitolo-testo rivela">
          <p class="capitolo-num"><span>${pad(i + 1)}</span><span class="di">/ ${pad(tot)}</span></p>
          <p class="etichetta ${da(t.luogo) ? "da-inserire" : ""}">${esc(t.luogo)}</p>
          <h3>${esc(t.nome)}</h3>
          <p class="${da(t.testo) ? "da-inserire" : ""}">${esc(t.testo)}</p>
          <p class="azioni-capitolo">${portami(t)}${linkOrari(t.orari)}</p>
          ${i < tot - 1 ? `<a class="prossima" href="#tappa-${i + 2}">${T.successiva} <span aria-hidden="true">↓</span></a>` : `<a class="prossima" href="#info">${T.infoUtili} <span aria-hidden="true">↓</span></a>`}
        </div>
      </article>`)
    .join("");
  $("#anche-citta").innerHTML = C.prosegui.ancheInCitta.map((x) => `<li>${esc(x)}</li>`).join("");
  $("#dintorni").innerHTML = C.prosegui.neiDintorni.map((x) => `<li>${esc(x)}</li>`).join("");

  /* ---------- Partecipa ---------- */
  const pa = C.partecipa;
  $("#partecipa-titolo").textContent = pa.titolo;
  // Finché il modulo non c'è, la sezione mostra un messaggio "in arrivo" invece dei campi vuoti
  const testoPa = da(pa.testo) && !pa.formUrl ? pa.inArrivo : pa.testo;
  $("#partecipa-testo").innerHTML = `<span class="${da(testoPa) ? "da-inserire" : ""}">${esc(testoPa)}</span>`;
  if (pa.formUrl) {
    $("#partecipa-privacy").innerHTML = `<span class="${da(pa.privacy) ? "da-inserire" : ""}">${esc(pa.privacy)}</span>`;
  } else {
    $("#partecipa-privacy").remove();
  }
  if (pa.formUrl) {
    const apri = pa.formUrl.replace(/[?&]embedded=true/, "");
    $("#partecipa-form").innerHTML =
      `<iframe src="${esc(pa.formUrl)}" title="Modulo di partecipazione" loading="lazy" style="height:${+pa.altezza || 1100}px">Caricamento…</iframe>
       <a class="partecipa-apri" href="${esc(apri)}" target="_blank" rel="noopener">Il modulo non si vede bene? Aprilo in una nuova pagina ↗</a>`;
  } else {
    $("#partecipa-form").innerHTML =
      `<div class="partecipa-segnaposto"><span class="etichetta-mini">Iscrizioni</span><p class="partecipa-arrivo">Modulo in arrivo</p><p>Il modulo di partecipazione sarà disponibile qui a breve.</p></div>`;
  }

  /* ---------- Info utili ---------- */
  const iu = C.infoUtili;
  const voce = (x) => `<li class="${da(x) ? "da-inserire" : ""}">${esc(x)}</li>`;
  const lista = (x) => (Array.isArray(x) ? x : x ? [x] : []).filter(pieno);
  const blocco = (b) => `<p class="etichetta">${esc(b.titolo)}</p>` +
    lista(b.testo).map((t) => `<p class="${da(t) ? "da-inserire" : ""}">${esc(t)}</p>`).join("") +
    (lista(b.voci).length ? `<ul>${lista(b.voci).map(voce).join("")}</ul>` : "");
  $("#info-accessibile").innerHTML = blocco(iu.accessibilita);
  $("#info-abbigliamento").innerHTML = blocco(iu.abbigliamento);
  $("#info-escursione").innerHTML = blocco(iu.escursione);
  if (iu.scheda) {
    $("#scheda-titolo").textContent = iu.scheda.titolo;
    $("#scheda-voci").innerHTML = iu.scheda.voci
      .map((v) => `<div><dt>${esc(v.etichetta)}</dt><dd class="${/^(da definire|to be defined)/i.test(v.valore) || da(v.valore) ? "da-inserire" : ""}">${esc(v.valore)}</dd></div>`).join("");
  }
  $("#info-portare").innerHTML = iu.portare.filter(pieno).map(voce).join("");
  $("#info-non-portare").innerHTML = iu.nonPortare.filter(pieno).map(voce).join("");

  /* ---------- Approfondimenti ---------- */
  $("#confetto-testo").innerHTML = C.confetto.paragrafi.map((p) => `<p class="${/^(da inserire|to be added)/i.test(p.trim()) ? "da-inserire" : ""}">${esc(p)}</p>`).join("");
  $("#confetto-punti").innerHTML = C.confetto.punti
    .map((p) => `<li><strong>${esc(p.numero)}</strong><span>${esc(p.testo)}</span></li>`).join("");
  $("#confetto-media").innerHTML = media(C.confetto.media);

  $("#eventi-elenco").innerHTML = C.eventi
    .map((e) => `<article class="evento rivela"><p class="etichetta">${esc(e.quando)}</p><h4>${esc(e.nome)}</h4><p>${esc(e.testo)}</p></article>`).join("");

  $("#faq-elenco").innerHTML = C.faq
    .map((f) => `<details><summary>${esc(f.domanda)}</summary><div class="risposta"><p>${esc(f.risposta)}${
      f.link ? ` <a href="#percorso">${T.vaiPercorso}</a>` : ""}</p></div></details>`).join("");

  $("#piede-titolo").textContent = `${ap.citta} · ${ap.titoloItinerario}`;

  /* ---------- Mappa interattiva ---------- */
  const box = document.getElementById("mappa");
  if (box && window.L) {
    const mobile = window.matchMedia("(pointer: coarse)").matches;
    const mappa = L.map(box, { scrollWheelZoom: false, dragging: !mobile, tap: false, zoomControl: true, attributionControl: true });
    // Sfondo OpenStreetMap (gratuito, senza chiave); reso in bianco e nero dal CSS
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(mappa);
    const lato = window.innerWidth < 820 ? 24 : 30;
    const icona = (testo, cls) => L.divIcon({ className: "pin " + cls, html: `<span>${testo}</span>`, iconSize: [lato, lato], iconAnchor: [lato / 2, lato / 2], popupAnchor: [0, -lato / 2 - 1] });
    const punti = [];
    if (P.partenza.pos) {
      punti.push(P.partenza.pos);
      L.marker(P.partenza.pos, { icon: icona("P", "pin-partenza"), title: T.partenza }).addTo(mappa)
        .bindPopup(`<p class="pop-et">${T.partenza}</p><p class="pop-t">${esc(P.partenza.luogo)}</p>${pieno(P.partenza.nota) ? `<p class="pop-nota">${esc(P.partenza.nota)}</p>` : ""}${portami(P.partenza, "pop-link")}`);
    }
    C.tappe.forEach((t, i) => {
      if (!t.pos) return;
      punti.push(t.pos);
      L.marker(t.pos, { icon: icona(pad(i + 1), i === C.tappe.length - 1 ? "pin-arrivo" : ""), title: t.nome }).addTo(mappa)
        .bindPopup(`<p class="pop-et">${T.tappa} ${pad(i + 1)}</p><p class="pop-t">${esc(t.nome)}</p><a class="pop-link" href="#tappa-${i + 1}">${T.leggi}</a>${portami(t, "pop-link")}`);
    });
    L.polyline(punti, { color: "#0e0e0e", weight: 1.5, dashArray: "4 6", opacity: .8 }).addTo(mappa);
    // Vista iniziale sul centro storico; un pulsante mostra anche le tappe più lontane
    const lontano = (a, b) => mappa.distance(a, b) > 1000;
    const centro = punti.filter((pt) => !lontano(pt, punti[1] || punti[0]));
    const vistaCentro = () => mappa.fitBounds(L.latLngBounds(centro), { padding: [40, 40], maxZoom: 17 });
    const vistaTutto = () => mappa.fitBounds(L.latLngBounds(punti), { padding: [36, 36] });
    vistaCentro();
    if (centro.length < punti.length) {
      const Ctrl = L.Control.extend({
        onAdd() {
          const b = L.DomUtil.create("button", "mappa-vista");
          b.type = "button"; b.textContent = T.tutto;
          let tutto = false;
          L.DomEvent.disableClickPropagation(b);
          b.addEventListener("click", () => {
            tutto = !tutto; tutto ? vistaTutto() : vistaCentro();
            b.textContent = tutto ? T.centro : T.tutto;
          });
          return b;
        }
      });
      new Ctrl({ position: "topright" }).addTo(mappa);
    }
    box.addEventListener("click", (e) => { if (e.target.matches(".pop-link[href^='#']")) mappa.closePopup(); });
  } else if (box) {
    box.innerHTML = `<p class="mappa-assente">${T.mappaAssente}</p>`;
  }

  /* ---------- Menu ---------- */
  const btn = $("#menu-btn"), menu = $("#menu");
  $("#menu-tappe").innerHTML = C.tappe.map((t, i) => `<li><a href="#tappa-${i + 1}"><span>${pad(i + 1)}</span>${esc(t.nome)}</a></li>`).join("");
  const chiudi = () => { menu.classList.remove("aperto"); btn.setAttribute("aria-expanded", "false"); document.body.classList.remove("bloccato"); };
  btn.addEventListener("click", () => {
    const aperto = menu.classList.toggle("aperto");
    btn.setAttribute("aria-expanded", aperto);
    document.body.classList.toggle("bloccato", aperto);
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", chiudi));

  /* ---------- Barra: diventa piena dopo l'apertura ---------- */
  const barra = $("#barra");
  const suScroll = () => barra.classList.toggle("piena", window.scrollY > window.innerHeight * 0.6);
  window.addEventListener("scroll", suScroll, { passive: true }); suScroll();

  /* ---------- Comparsa allo scorrimento ---------- */
  const daRivelare = document.querySelectorAll(".rivela, .rivela-media");
  if (ridotto || !("IntersectionObserver" in window)) {
    daRivelare.forEach((el) => el.classList.add("visibile"));
  } else {
    const io = new IntersectionObserver((voci) => voci.forEach((v) => {
      if (v.isIntersecting) { v.target.classList.add("visibile"); io.unobserve(v.target); }
    }), { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    daRivelare.forEach((el) => io.observe(el));
  }

  /* ---------- Video: partono solo quando sono sullo schermo ---------- */
  const video = document.querySelectorAll("video.auto");
  if ("IntersectionObserver" in window) {
    const iv = new IntersectionObserver((voci) => voci.forEach((v) => {
      if (v.isIntersecting && !ridotto) v.target.play().catch(() => {}); else v.target.pause();
    }), { threshold: 0.25 });
    video.forEach((v) => iv.observe(v));
  }

  /* ---------- Indicatore della tappa corrente ---------- */
  const ind = $("#progresso"), indN = $("#progresso-n"), indNome = $("#progresso-nome"), linea = $("#progresso-linea");
  const capitoli = document.querySelectorAll(".capitolo");
  if ("IntersectionObserver" in window) {
    const ic = new IntersectionObserver((voci) => voci.forEach((v) => {
      if (v.isIntersecting) {
        const n = +v.target.dataset.n;
        indN.textContent = `${pad(n)} / ${pad(tot)}`;
        indNome.textContent = v.target.dataset.nome;
        linea.style.transform = `scaleX(${n / tot})`;
      }
    }), { rootMargin: "-45% 0px -45% 0px" });
    capitoli.forEach((c) => ic.observe(c));
  }
  const sezTappe = $("#itinerario");
  const mostraInd = () => {
    const r = sezTappe.getBoundingClientRect();
    ind.classList.toggle("attivo", r.top < window.innerHeight * 0.5 && r.bottom > window.innerHeight * 0.5);
  };
  window.addEventListener("scroll", mostraInd, { passive: true }); mostraInd();

  const np = C.notaProgetto;
  $("#nota-progetto").innerHTML = [np.testo, np.dettaglio, np.crediti].filter((x) => x && x.trim())
    .map((x) => `<p>${esc(x)}</p>`).join("");
  $("#menu-nota").textContent = np.testo;
  $("#anno").textContent = new Date().getFullYear();
})();
