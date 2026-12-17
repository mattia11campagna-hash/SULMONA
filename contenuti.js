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
    data: "19 dicembre 2026 · ore 10:00",
    sottotitolo: "Riti di passaggio e memoria\ntra le vie di Sulmona",   // \n = a capo
    // Collage di foto in apertura (se presente, sostituisce il video).
    // Computer: 3 colonne che cambiano foto a turno. Telefono: una foto alla volta.
    collage: [
      { file: "fontana-del-vecchio-sulmona.jpg", posizione: "50% 45%" },
      { file: "santissima-annunziata-interno-sulmona.jpg", posizione: "50% 35%" },
      { file: "chiesa-madonna-del-carmine-piazza-garibaldi-sulmona.jpg", posizione: "65% 60%" },
      { file: "cimitero-monumentale-sulmona.jpg", posizione: "25% 55%" },
      { file: "cattedrale-san-panfilo-sulmona.jpg", posizione: "30% 55%" },
      { file: "eremo-sant-onofrio-al-morrone-sulmona.jpg", posizione: "12% 50%" },
      { file: "ingresso-cimitero-monumentale-sulmona.jpg", posizione: "55% 65%" },
      { file: "abbazia-santo-spirito-al-morrone-sulmona.jpg", posizione: "40% 45%" }
    ],
    video: {
      tipo: "video",
      file: "",          // video di riserva (non usato finché c'è il collage)
      poster: "",
      didascalia: "L'ingresso in una chiesa di Sulmona fino alla statua della Madonna"
    }
  },

  // Fasce video a tutta larghezza (mute, in loop), ognuna subito dopo la tappa indicata in «dopoTappa»
  // Avviso meteo: compare sotto i dati dell'itinerario in breve e in cima alle Info utili (togliere dopo il 19 dicembre)
  avvisoMeteo: {
    titolo: "Previsto maltempo.",
    testo: "Per sabato 19 dicembre è prevista pioggia: porta un ombrello o un impermeabile e scarpe chiuse e antiscivolo, perché il lastricato del centro storico bagnato può essere scivoloso."
  },

  fasceVideo: [
    {
      dopoTappa: 2,
      file: "video/facciata-cattedrale-san-panfilo-sulmona.mp4?v=2",
      poster: "video/facciata-cattedrale-san-panfilo-sulmona.jpg?v=2",
      didascalia: "La facciata e il portale gotico della Cattedrale di San Panfilo"
    },
    {
      dopoTappa: 3,
      file: "video/ingresso-chiesa-madonna-sulmona.mp4?v=2",
      poster: "video/ingresso-chiesa-madonna-sulmona.jpg?v=2",
      didascalia: "L'ingresso nella chiesa della Santissima Annunziata fino alla statua della Madonna"
    },
    {
      dopoTappa: 5,
      file: "video/facciata-chiesa-santa-chiara-sulmona.mp4?v=2",
      poster: "video/facciata-chiesa-santa-chiara-sulmona.jpg?v=2",
      didascalia: "La facciata della chiesa di Santa Chiara"
    },
    {
      dopoTappa: 7,
      file: "video/viale-cimitero-monumentale-sulmona.mp4?v=2",
      poster: "video/viale-cimitero-monumentale-sulmona.jpg?v=2",
      didascalia: "Un viale del Cimitero Monumentale di Sulmona"
    }
  ],

  /* ---------- Introduzione all'itinerario ---------- */
  // Testo di benvenuto (definitivo): un elemento per paragrafo
  introduzione: [
    "Benvenuti a Sulmona, antica colonia romana e affascinante città dell'Abruzzo, situata nella Valle Peligna, ai piedi della Majella. Grazie al suo ricco patrimonio artistico, architettonico e culturale la città attrae migliaia di visitatori ogni anno. Tempora Vitae è un viaggio attraverso le tappe che scandiscono l'esistenza umana e Sulmona ne è lo scenario. Il filo conduttore che tiene insieme il percorso sono le metamorfosi di Ovidio, che ci ricordano che vivere significa trasformarsi e proprio dalla statua di Ovidio, in piazza XX Settembre, l'itinerario ha inizio.",
    "Le diverse tappe del percorso rinviano ad altrettante tappe della vita umana e ad alcuni riti che le rappresentano: la Cattedrale di San Panfilo (la nascita); SS. Annunziata (il matrimonio); Piazza Garibaldi (la socialità e la vita di comunità). Si passerà, poi, ad un prodotto simbolo di Sulmona che scandisce tutti i momenti salienti della vita dell'uomo: il confetto. Si visiteranno, quindi, il Monastero di Santa Chiara, che nel passato ha dato impulso a quest'«arte», e, poi, la Confetteria del Corso, per assistere alla nascita dei fiori di confetto. Il nostro itinerario si chiude al Cimitero monumentale di Sulmona (la morte), dove ogni vita ha fine; ma ogni storia lascia una traccia destinata a permanere nel tempo.",
    "Che il viaggio abbia inizio!"
  ],

  /* ---------- L'itinerario in breve (da completare) ----------
     Scrivi i dati al posto di "Da inserire". */
  percorso: {
    dati: [
      { etichetta: "Tappe", valore: "7" },
      { etichetta: "Lunghezza", valore: "2,7 km a piedi" },
      { etichetta: "Durata", valore: "5 ore" },
      { etichetta: "Difficoltà", valore: "Facile" },
      { etichetta: "Dislivello", valore: "+40 / −30 m" },
      { etichetta: "Profilo", valore: "Quasi pianeggiante" },
      { etichetta: "Pendenza massima", valore: "Circa 8%" },
      { etichetta: "Altitudine", valore: "385–407 m s.l.m." }
    ],
    gruppiDati: ["Il percorso", "Altimetria"],   // titoli delle due righe della tabella (4 dati per riga)
    partenza: { luogo: "Villa Comunale – Viale Roosevelt, 17", orario: "Ore 10:00", nota: "Ritrovo comune per tutto il gruppo: qui scenderà chi arriva in pullman dall'Università di Teramo e qui convergerà chi arriva in auto o in autonomia, da dove partirà l'escursione.", pos: [42.0529098, 13.9210634] },
    arrivo: { luogo: "Cimitero Monumentale", nota: "", tempo: "", distanza: "" }, // l'arrivo coincide con l'ultima tappa
    // percorso completo (sul telefono Google apre solo alcune tappe intermedie)
    // percorso a piedi: dalla Villa Comunale all'aperitivo (tappe I–VI)
    mapsUrl: "https://www.google.com/maps/dir/?api=1&origin=Villa%20Comunale%2C%20Viale%20Roosevelt%2C%2017%2C%2067039%20Sulmona%20AQ&destination=Italian%20Bar%2C%20Piazza%20Santissima%20Annunziata%2C%202%2C%2067039%20Sulmona%20AQ&waypoints=Statua%20di%20Ovidio%2C%20Piazza%2020%20Settembre%2C%2067039%20Sulmona%20AQ%7CCattedrale%20di%20San%20Panfilo%2C%20Viale%20Giacomo%20Matteotti%2C%2067039%20Sulmona%20AQ%7CComplesso%20della%20Santissima%20Annunziata%2C%20Corso%20Ovidio%2C%20231%2C%2067039%20Sulmona%20AQ%7CPiazza%20Garibaldi%2C%2067039%20Sulmona%20AQ%7CUscita%20Pedonale%20Parcheggio%20Coperto%20%22Santa%20Chiara%22%2C%20Piazza%20Giuseppe%20Garibaldi%2C%2054%2C%2067039%20Sulmona%20AQ%7CCorso%20Ovidio%2C%20183%2C%2067039%20Sulmona%20AQ&travelmode=walking",
    // trasferimento al Cimitero: solo l'arrivo, Google parte dalla posizione del telefono (ognuno parcheggia altrove)
    mapsCimiteroUrl: "https://www.google.com/maps/dir/?api=1&destination=42.0355781,13.9434707&travelmode=driving",
    mapsNote: ["Chi viaggia in pullman: partenza per il Cimitero da Viale Roosevelt 17.", { testo: "Attenzione: Corso Ovidio è zona a traffico limitato (ZTL).", avviso: true }],
  },

  /* ---------- Le tappe dell'itinerario ---------- */
  tappe: [
    {
      nome: "Statua di Ovidio",
      accessibilita: "piena",           // "piena" = accessibile, "aiuto" = accessibile con aiuto
      latino: "Metamorphoses",                 // titolo latino della tappa (definitivo)
      pos: [42.0486735, 13.92421],            // coordinate sulla mappa
      luogo: "Piazza XX Settembre",
      tempo: "9 min",        // dal punto precedente
      distanza: "550 m",
      orari: null,
      titolo: "Statua di Ovidio e le metamorfosi dell'uomo a Sulmona",
      testo: [
        "La statua di Publio Ovidio Nasone, realizzata in bronzo da Ettore Ferrari, è collocata in Piazza XX Settembre; venne inaugurata il 30 aprile 1925 alla presenza del re Vittorio Emanuele III. La statua sottolinea il profondo legame tra il poeta e la sua città natale.",
        "Publio Ovidio Nasone nacque a Sulmona nel 43 a.C. e morì intorno al 17-18 d.C.",
        "Studiò a Roma dove frequentò gli ambienti culturali e letterari. La sua opera principale è le Metamorfosi. Nel poema il tema principale è la trasformazione dell'identità individuale continuamente soggetta a evoluzioni, esperienze e cambiamenti. Anche l'essere umano attraverso le diverse fasi della vita – la nascita, la scoperta del mondo, degli altri e dell'amore, la maturità, la vecchiaia e infine la morte – vive una continua metamorfosi.",
        "Proprio per questo il nostro viaggio a Sulmona inizia da qui!"
      ],
      media: {
        tipo: "foto",
        file: "statua-ovidio-piazza-xx-settembre-sulmona.jpg",
        didascalia: "La statua in bronzo di Ovidio in Piazza XX Settembre, con un campanile e una cupola sullo sfondo"
      }
    },
    {
      nome: "Cattedrale di San Panfilo",
      accessibilita: "aiuto",
      latino: "Ortus",                 // titolo latino della tappa (definitivo)
      pos: [42.0537816, 13.9205357],            // coordinate sulla mappa
      luogo: "Sede vescovile",
      tempo: "12 min",        // dal punto precedente
      distanza: "700 m",
      orari: null,
      titolo: "La Cattedrale di San Panfilo: nascita, battesimo e ingresso nella comunità",
      testo: [
        "La Cattedrale di San Panfilo, edificata nell'VIII secolo e situata nella parte settentrionale della città, è dedicata a San Panfilo, vescovo e patrono di Sulmona. È considerata il più antico tempio cittadino e rappresenta la chiesa madre della diocesi di Sulmona-Valva.",
        "A causa degli eventi sismici verificatisi nel corso dei secoli, la Cattedrale è stata ricostruita conservando la struttura medievale e aggiungendo elementi barocchi. All'esterno, nella parte inferiore si trova il pregevole portale gotico realizzato nel 1391 da Nicola Salvitti. Al suo interno si trova la cripta, uno degli ambienti più antichi e suggestivi della Cattedrale, dove sono custodite le reliquie di San Panfilo. Nella cattedrale domina il Battistero, collocato all'inizio della navata sinistra e realizzato nel 1757 dallo scultore napoletano Giuseppe Bastianelli. Per i sulmonesi esso fino agli inizi del Novecento era l'unico luogo della diocesi in cui si celebrava il sacramento del battesimo, primo sacramento cristiano e importante rito di passaggio che segna l'ingresso del nuovo nato nella comunità."
      ],
      media: {
        tipo: "foto",
        file: "fonte-battesimale-cattedrale-san-panfilo-sulmona.jpg?v=2",
        intera: true,              // foto intera, senza ritagli
        didascalia: "Il fonte battesimale della Cattedrale di San Panfilo"
      }
    },
    {
      nome: "Complesso della Santissima Annunziata",
      accessibilita: "aiuto",
      latino: "Nuptiae",                 // titolo latino della tappa (definitivo)
      pos: [42.049282, 13.9234808],            // coordinate sulla mappa
      luogo: "Musei civici",
      tempo: "10 min",        // dal punto precedente
      distanza: "550 m",
      orari: null,
      titolo: "Complesso della SS. Annunziata: il matrimonio",
      testo: [
        "Il complesso dedicato alla SS. Annunziata è composto dalla chiesa fondata nel 1320 e dal palazzo annesso. Della chiesa originaria non rimangono tracce, poiché anch’essa fu colpita dal sisma del 1706. La facciata, completamente ricostruita dopo il 1706, è strutturata su due ordini di colonne; il campanile, alto 65,50 metri, ha una pianta quadrata e si sviluppa su due piani, ciascuno con finestre bifore su ogni lato. L’interno della chiesa è suddiviso in tre navate, con transetto non pronunciato e tre absidi; la cupola resta visibile all’aperto e funge direttamente da copertura dell’edificio – caso unico a Sulmona. La chiesa della SS. Annunziata è molto apprezzata dai sulmonesi e tanti di loro la scelgono per celebrare il sacramento del matrimonio. Le basi del matrimonio cattolico vennero stabilite nel 1215 durante il concilio Lateranense IV, mentre il matrimonio civile fu istituito in Francia nel 1791 durante la rivoluzione."
      ],
      media: {
        tipo: "foto",
        file: "santissima-annunziata-facciata-sulmona.jpg?v=2",
        posizione: "50% 0%",       // inquadra la parte alta della foto (il campanile)
        didascalia: "La facciata barocca, l'orologio e il campanile a vela della Santissima Annunziata"
      }
    },
    {
      nome: "Piazza Garibaldi",
      accessibilita: "piena",
      latino: "Humanitas",                 // titolo latino della tappa (definitivo)
      pos: [42.0479678, 13.9260939],            // coordinate sulla mappa
      luogo: "Già “piazza del Mercato”",
      tempo: "7 min",        // dal punto precedente
      distanza: "350 m",
      orari: null,
      titolo: "Piazza Garibaldi, generazioni che si incontrano, comunità che crescono",
      testo: [
        "La piazza è da sempre luogo d'incontro, di scambio e di relazioni, per tutte le generazioni; una piazza viva è una comunità che vive. Piazza Garibaldi, la piazza principale di Sulmona è una tra le più grandi d’Italia, in passato era nota come Piazza del mercato. Il lato ovest della Piazza è attraversato dall’acquedotto Svevo, composto da tre tronchi, per dirottare le acque del fiume Gizio all’interno della città. All’ultimo tronco è collegata la Fontana del Vecchio, realizzata nel 1474, che si aggancia al Corso Ovidio. Il centro della piazza è occupato da una grande fontana monumentale ottocentesca costruita su di una vasca ottagonale al cui centro si erge una scogliera tufacea che sorregge il tronco di una colonna. Tuttora Piazza Garibaldi ospita il tradizionale mercato cittadino ogni 2 settimane e le più importanti manifestazioni religiose e tradizionali: la Madonna che scappa, la domenica di Pasqua e la Giostra Cavalleresca, l’ultima settimana di luglio. Piazza Garibaldi racconta storie di mercanti, cavalieri, riti religiosi, incontri e antiche tradizioni, restando da sempre il cuore pulsante del paese."
      ],
      media: {
        tipo: "foto",
        file: "piazza-garibaldi-acquedotto-medievale-sulmona.jpg",
        posizione: "0% 50%",       // campanile a filo del margine sinistro
        didascalia: "Gli archi dell'acquedotto medievale in Piazza Garibaldi"
      }
    },
    {
      nome: "Monastero di Santa Chiara",
      accessibilita: "aiuto",
      latino: "Memoria",                 // titolo latino della tappa (definitivo)
      pos: [42.0477082, 13.926524],            // coordinate sulla mappa
      luogo: "Museo Diocesano",
      tempo: "2 min",        // dal punto precedente
      distanza: "160 m",
      orari: null,
      titolo: "Monastero e Chiesa di Santa Chiara",
      testo: [
        "Il monastero di Santa Chiara, situato sul lato sud occidentale di Piazza Garibaldi, è stato fondato tra il 1260 e il 1269. Il monastero comprende la chiesa, una cappella interna, il campanile, il convento a due piani, il parlatorio e alcune case. Le suore, oltre a dedicarsi alla preghiera, si impegnavano in attività artigianali come la produzione artistica di confetti, che fin dal Quattrocento ha reso celebre la città di Sulmona. La facciata della chiesa di Santa Chiara è incorniciata da lesene binate su un alto basamento in pietra e rifinita ad intonaco; il portale realizzato in pietra lavorata secondo forme barocche è arricchito da un timpano curvo con al centro un medaglione in pietra ellittica; sopra il portale si apre una grande finestra rettangolare. Lungo le pareti laterali sono disposti sei coretti in legno intagliato e dorato, riservati alle monache di clausura, protetti da fitte grate che permettevano loro di assistere alle celebrazioni liturgiche senza essere viste dai fedeli. Tra le mura del monastero di Santa Chiara le suore clarisse iniziarono a lavorare la mandorla e lo zucchero, inventando l’arte di creare i fiori di confetto. Questa tradizione non fa parte solo del passato ma è presente ancora oggi: il nostro itinerario prosegue, infatti, verso la Confetteria del Corso."
      ],
      media: {
        tipo: "foto",
        file: "monastero-santa-chiara-sulmona.jpg",
        didascalia: "L'ex Monastero di Santa Chiara visto attraverso un arco"
      }
    },
    {
      nome: "Antica Confetteria Del Corso",
      accessibilita: "piena",
      latino: "Ars",
      // riquadro sotto il testo della tappa
      focus: {
        titolo: "Focus con l'artigiano",
        testo: "Il titolare della Confetteria, Alberto Baboro, ci guiderà in un racconto sulla nascita e sulla storia del confetto, sui modi in cui viene usato e sui riti di cui è protagonista. Al termine, degustazione di confetti."
      },                 // titolo latino della tappa (definitivo)
      pos: [42.0481114, 13.9249979],            // coordinate sulla mappa
      luogo: "Bottega storica",
      tempo: "3 min",        // dal punto precedente
      distanza: "170 m",
      orari: null,
      testo: [
        // paragrafi 3-4 del documento «CONFETTO»
        "Accanto all'evoluzione del gusto si è sviluppata una delle espressioni più raffinate della tradizione locale: la lavorazione del fiore di confetto, nata proprio con le Clarisse del Monastero di Santa Chiara, che confezionarono i primi mazzolini avvolgendoli in fili di seta e dando forma a fiori, grappoli, spighe e rosari destinati in omaggio alle nobildonne che andavano spose. Realizzati con filo di cotone e filo di seta pazientemente intrecciati, questi fiori compositi trasformano il dolce in un oggetto d'arte e di celebrazione. Nel tempo si sono affiancati nuovi materiali e soluzioni, come il velo fata o le pellicole impiegate per colorare il confetto, arricchendo ulteriormente le possibilità estetiche della tradizione.",
        "Ancora oggi queste lavorazioni sono portate avanti dalle signore di Sulmona, le cui mani custodiscono e tramandano un sapere noto in tutto il mondo. In questa continuità tra gesto antico, trasformazione della materia e cura del dettaglio, il confetto non è soltanto un dolce simbolico, ma il segno vivo di un'identità cittadina che continua a rinnovarsi nel tempo."
      ],
      media: {
        tipo: "youtube",
        id: "l3Qs2N--vy8",          // video YouTube "CONFETTERIA DEL CORSO Spot"
        didascalia: "Video: «Confetteria del Corso – Spot», Wallace Multimedia (YouTube)"
      }
    },
    {
      nome: "Aperitivo",
      accessibilita: "piena",
      sosta: true,                 // sosta senza numero tra VI e VII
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
      accessibilita: "piena",
      latino: "Requies",                 // titolo latino della tappa (definitivo)
      pos: [42.0355781, 13.9434707],            // coordinate sulla mappa
      luogo: "Luogo della memoria",
      tempo: "15–20 min in pullman o in auto",        // dal punto precedente
      distanza: "2,5 km",
      mezzo: "auto",               // ultimo tratto in pullman/auto: "Portami qui" apre il percorso in auto
      orari: null,
      titolo: "Il Cimitero monumentale di Sulmona: la morte",
      testo: [
        "Il nostro itinerario si conclude al Cimitero monumentale di Sulmona, che rappresenta la conclusione del ciclo della vita umana; il visitatore è invitato a riflettere sul rapporto tra la fine dell'esistenza e la permanenza della memoria. Il Cimitero di Sulmona si sviluppa al di fuori delle mura cittadine e rappresenta un importante patrimonio storico, architettonico e artistico. La sua architettura è caratterizzata da cappelle funerarie, monumenti sepolcrali e strutture commemorative, edificate secondo gli stili di diverse epoche. Ulteriore elemento di interesse è il sacrario di guerra austro-ungarico, legato agli eventi della Prima guerra mondiale; qui furono sepolti i prigionieri. La storia e il patrimonio culturale conservano la memoria del passato e trasmettono agli uomini del presente quanto è stato prodotto e costruito dalle generazioni che ci hanno preceduto. Tocca a noi preservarne la memoria e trasmetterla, a nostra volta, alle generazioni future."
      ],
      media: {
        tipo: "foto",
        file: "cimitero-monumentale-sulmona-2.jpg",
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
      testo: [
        "L'itinerario si sviluppa prevalentemente lungo le vie del centro storico, con un percorso quasi pianeggiante, lievi variazioni di quota e possibili tratti di pavimentazione irregolare.",
        "Il percorso è accessibile anche a persone con difficoltà motorie: l'intera area pedonale del centro storico, la Villa Comunale e Piazza Garibaldi si percorrono senza barriere. Per le chiese e gli altri luoghi visitati, il livello di accessibilità è indicato in ogni tappa."
      ],
      // spiegazione dei due simboli usati nelle tappe
      legenda: {
        piena: "Accesso senza barriere.",
        aiuto: "Piccoli gradini di pochi centimetri, oppure ingresso da una porta laterale aperta su richiesta, come nella Cattedrale di San Panfilo."
      },
      voci: ["Difficoltà: facile.", "Dislivello: +40 / −30 m.", "Pendenza massima: circa 8%.", "Altitudine: 385–407 m s.l.m.", "Con la pioggia il lastricato può essere scivoloso."]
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
    // In caso di necessità: numeri e luoghi utili (dati verificati dall'autore, dicembre 2026)
    necessita: {
      titolo: "In caso di necessità",
      sottotitolo: "Emergenze, guardia medica, ospedale, farmacie e defibrillatori",
      voci: [
        { icona: "emergenza", etichetta: "Emergenze", numero: "112", tel: "112", testo: "Numero unico europeo: ambulanza, carabinieri, polizia, vigili del fuoco. Gratuito, attivo 24 ore su 24." },
        { icona: "medico", etichetta: "Guardia medica", numero: "116117", tel: "116117", testo: "Per le cure mediche non urgenti. Gratuito, attivo 24 ore su 24. Sede presso l'Ospedale, Viale Mazzini." },
        { icona: "ospedale", etichetta: "Ospedale e Pronto Soccorso", numero: "0864 4991", tel: "+3908644991", testo: "Ospedale dell'Annunziata, Viale Mazzini 100." },
        { icona: "farmacia", etichetta: "Farmacie vicine al percorso", elenco: ["Farmacia del Corso, Corso Ovidio 214", "Farmacia Delfino, Piazza Garibaldi 11", "Farmacia del Carmine, Piazza del Carmine 6/9"], testo: "Per i turni, vedi il cartello esposto fuori dalle farmacie." },
        { icona: "dae", etichetta: "Defibrillatori", elenco: ["Cattedrale di San Panfilo (tappa II), all'interno, presso la canonica", "Piazza Garibaldi, all'ingresso «S. Chiara» del parcheggio coperto", "Comune di Sulmona, all'ingresso principale di Palazzo Mazara", "Scuola primaria Lola Di Stefano", "Stadio comunale F. Pallozzi"], testo: "Utilizzabili solo negli orari di apertura delle strutture. Fonte: mappa dei defibrillatori dell'associazione Diadema, aggiornata al 2021." }
      ]
    },
    portare: ["Acqua.", "Zaino leggero.", "Smartphone carico o fotocamera.", "Ombrello o impermeabile."],
    nonPortare: ["Borse e zaini ingombranti.", "Oggetti non necessari.", "Attrezzature inutilmente pesanti.", "Scarpe con il tacco o calzature poco adatte alla camminata."],
    scheda: {
      titolo: "Scheda tecnica dell'itinerario",
      // Tabelle per argomento: ogni gruppo ha un titolo e le sue voci
      gruppi: [
        { titolo: "Il percorso", voci: [
          { etichetta: "Distanza totale", valore: "Circa 5,2 km: 2,7 km a piedi + 2,5 km in pullman o in auto" },
          { etichetta: "Durata complessiva", valore: "5 ore" },
          { etichetta: "Numero di tappe", valore: "7, oltre al punto di ritrovo e alla sosta per l'aperitivo" },
          { etichetta: "Modalità di fruizione", valore: "A piedi" }
        ] },
        { titolo: "Altimetria", voci: [
          { etichetta: "Dislivello positivo", valore: "+40 m" },
          { etichetta: "Dislivello negativo", valore: "−30 m" },
          { etichetta: "Profilo altimetrico", valore: "Quasi pianeggiante" },
          { etichetta: "Pendenza massima", valore: "Circa 8%" },
          { etichetta: "Altitudine minima", valore: "385 m s.l.m." },
          { etichetta: "Altitudine massima", valore: "407 m s.l.m." }
        ] },
        { titolo: "Difficoltà e periodo", voci: [
          { etichetta: "Difficoltà", valore: "Facile" },
          { etichetta: "Periodo consigliato", valore: "Tutto l'anno, salvo condizioni meteorologiche avverse" }
        ] }
      ]
    }
  },


  /* ---------- Approfondimenti ---------- */
  confetto: {
    // Testo definitivo dell'autore (documento «CONFETTO»), paragrafi 1-2; i paragrafi 3-4 sono nella tappa VI
    paragrafi: [
      "La storia del confetto di Sulmona affonda le sue radici nel Medioevo, in un'epoca in cui lo zucchero non era ancora diffuso come oggi e il dolce prendeva forma attraverso l'incontro tra una mandorla pelata e il miele. Fu una suora del convento di Santa Chiara a dar vita a questa prima preparazione: nei monasteri antichi le religiose realizzavano dolci destinati alle famiglie nobili, disponendo delle risorse e della cura necessarie per perfezionare queste creazioni. Quel primo accostamento tra la mandorla e il miele rappresenta l'origine antica di una tradizione destinata ad attraversare i secoli.",
      "Nel Cinquecento la ricetta si evolve e si ridefinisce: alla mandorla pelata si lega la copertura di zucchero, inaugurando una fase nuova nella storia del confetto. Con il passare del tempo, i maestri confettieri di Sulmona hanno ampliato questo percorso attraverso l'invenzione del ciocomandorla, unendo la mandorla al cioccolato, per poi avvolgerla nella consueta confettatura di zucchero. Ogni passaggio testimonia una capacità di innovare restando ancorati a un nucleo riconoscibile, in cui la materia cambia veste senza perdere la propria essenza."
    ],
    punti: [],
    media: {
      tipo: "foto",
      file: "antica-confetteria-del-corso-sulmona.jpg",
      didascalia: "Fiori rossi composti con i confetti, con foglie di carta verde"
    }
  },

  eventi: [
    { quando: "Settimana Santa", nome: "La Madonna che scappa", testo: "Le tradizioni pasquali culminano con la suggestiva Processione del Venerdì Santo e il celebre rito de La Madonna che scappa in piazza." },
    { quando: "Inizio giugno", nome: "La Cordesca", testo: "La “Giostra” dedicata ai bambini, protagonisti assoluti di sfilate e gare: il futuro della tradizione cavalleresca cittadina." },
    { quando: "Fine luglio – inizio agosto", nome: "Giostra Cavalleresca", testo: "Rinata nel 1995 dopo la sospensione seicentesca, è una spettacolare sfilata storica seguita da un'emozionante gara tra cavalieri." }
  ],

  // Domande frequenti: sono scritte direttamente in index.html ed en.html


  /* ---------- Nota sul progetto ---------- */
  notaProgetto: {
    testo: "Questa pagina è un progetto didattico realizzato per un esame universitario e non è un sito ufficiale.",
    insegnamento: "Itinerari culturali e storytelling – Prof. Francesca Fausta Gallo.",
    dettaglio: "Corso di laurea in Turismo sostenibile – Università degli Studi di Teramo.",
    corso: "Turismo sostenibile",
    linkCorso: "https://www.unite.it/UniTE/Didattica/Corsi_di_studio/Turismo_Sostenibile_L15",
    crediti: "Sito web ideato, progettato e realizzato da Mattia Campagna. Fotografie e video © 2026 Mattia Campagna. Tutti i diritti riservati. Per l'uso contattare l'autore.",
    creditiGruppo: "I testi dell'itinerario e la brochure sono frutto del lavoro collettivo dei partecipanti al progetto.",
    video: "Video della tappa VI · Ars: Wallace Multimedia, inserito con il permesso dell'autore.",
    // Pagine social, in fondo al sito
    titoloSocial: "Seguici",
    social: [
      { gruppo: "Sulmona da scoprire", link: [
        { rete: "Instagram", url: "https://www.instagram.com/sulmona_da_scoprire/" },
        { rete: "Facebook", url: "https://www.facebook.com/profile.php?id=61597188596853" }
      ] },
      { gruppo: "Turismo sostenibile UniTE", link: [
        { rete: "Instagram", url: "https://www.instagram.com/turismosostenibile_unite/" },
        { rete: "Facebook", url: "https://www.facebook.com/turismosostenibileunite" }
      ] }
    ],
    // Partecipanti al progetto: in fondo al sito compaiono in ordine alfabetico per cognome (lo ordina il codice)
    titoloPartecipanti: "Hanno partecipato al progetto",
    partecipanti: [
      { nome: "Marah", cognome: "El manti" },
      { nome: "Federica", cognome: "Andreelli" },
      { nome: "Fernanda Maria", cognome: "Delli Compagni" },
      { nome: "Martina", cognome: "De Santis" },
      { nome: "Ilaria", cognome: "Ricci" },
      { nome: "Chiara", cognome: "Franchi" },
      { nome: "Lorenzo", cognome: "Laurenzi" },
      { nome: "Noemi", cognome: "Gabellini" },
      { nome: "Ilaria", cognome: "Brandozzi" },
      { nome: "Emily", cognome: "Millan" },
      { nome: "Ginevra", cognome: "Brecciarola" },
      { nome: "Alessia", cognome: "Mizausheva Lazzari" },
      { nome: "Andrea", cognome: "Pota" },
      { nome: "Mariagrazia", cognome: "Dragoni" },
      { nome: "Andrea", cognome: "Viscioni Cardelli" },
      { nome: "Ihar", cognome: "Khmarenka" },
      { nome: "Danila", cognome: "Di Paolo" },
      { nome: "Mattia", cognome: "Campagna" },
      { nome: "Djoeomer", cognome: "Kabunda" },
      { nome: "Anastasia", cognome: "Berna" },
      { nome: "Anna", cognome: "Ciutti" },
      { nome: "Riccardo", cognome: "Chiarolla" }
    ]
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
    data: "19 December 2026 · 10:00 a.m.",
    sottotitolo: "Rites of passage and memory\nthrough the streets of Sulmona",
    video: { didascalia: "Entering a church in Sulmona, up to the statue of the Madonna" }
  },

  avvisoMeteo: {
    titolo: "Rain expected.",
    testo: "Rain is forecast for Saturday 19 December: bring an umbrella or a raincoat and closed, non-slip shoes, because the wet paving of the old town can be slippery."
  },
  fasceVideo: [
    { didascalia: "The façade and Gothic portal of the Cathedral of San Panfilo" },
    { didascalia: "Entering the church of the Santissima Annunziata, up to the statue of the Madonna" },
    { didascalia: "The façade of the church of Santa Chiara" },
    { didascalia: "An avenue in the Monumental Cemetery of Sulmona" }
  ],

  introduzione: [
    "Welcome to Sulmona, an ancient Roman colony and a fascinating town in Abruzzo, set in the Peligna Valley at the foot of the Majella. Thanks to its rich artistic, architectural and cultural heritage, the town attracts thousands of visitors every year. Tempora Vitae is a journey through the stages that mark human existence, with Sulmona as its setting. The thread that holds the route together is Ovid's Metamorphoses, which remind us that to live is to change: and it is at the statue of Ovid, in Piazza XX Settembre, that the itinerary begins.",
    "Each stop on the route stands for a stage of human life and for some of the rites that represent it: the Cathedral of San Panfilo (birth); the Santissima Annunziata (marriage); Piazza Garibaldi (social life and community). We then move on to a product that is a symbol of Sulmona and marks every important moment of a person's life: the confetto. We will visit the Monastery of Santa Chiara, which in the past gave new life to this «art», and then the Confetteria del Corso, to watch confetti flowers being made. Our itinerary ends at the Monumental Cemetery of Sulmona (death), where every life comes to an end; yet every story leaves a trace that is meant to last through time.",
    "Let the journey begin!"
  ],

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
    gruppiDati: ["The route", "Elevation"],
    mapsNote: ["Travelling by coach: departure for the Cemetery from Viale Roosevelt 17.", { testo: "Please note: Corso Ovidio is a restricted traffic zone (ZTL).", avviso: true }],
    partenza: { orario: "10:00 a.m.", nota: "Common meeting point for the whole group: those arriving by coach from the University of Teramo will get off here, and those arriving by car or on their own will gather here too. The excursion starts from here." },
    arrivo: { luogo: "Monumental Cemetery" }
  },

  tappe: [
    {
      nome: "Statue of Ovid",
      titolo: "Statue of Ovid and the Metamorphoses of Man in Sulmona",
      testo: [
        "The bronze statue of Publius Ovidius Naso (Ovid), created by Ettore Ferrari, stands in Piazza XX Settembre; it was unveiled on April 30, 1925, in the presence of King Victor Emmanuel III. The statue highlights the deep bond between the poet and his hometown.",
        "Publius Ovidius Naso was born in Sulmona in 43 BC and died around 17–18 AD.",
        "He studied in Rome, where he frequented cultural and literary circles. His masterwork is the Metamorphoses. The poem's central theme is the transformation of individual identity, continuously subject to evolution, experience, and change. Likewise, through the various stages of life—birth, discovering the world, others, and love, maturity, old age, and finally death—human beings undergo a continuous metamorphosis.",
        "That is precisely why our journey through Sulmona begins right here!"
      ],
      media: { didascalia: "The bronze statue of Ovid in Piazza XX Settembre, with a bell tower and a dome in the background" }
    },
    {
      nome: "Cathedral of San Panfilo",
      luogo: "Episcopal see",
      titolo: "The Cathedral of San Panfilo: Birth, Baptism, and Entry into the Community",
      testo: [
        "The Cathedral of San Panfilo, built in the 8th century and located in the northern part of the town, is dedicated to Saint Pamphilus (San Panfilo), bishop and patron saint of Sulmona. It is considered the town's oldest temple and serves as the mother church of the Diocese of Sulmona-Valva.",
        "Due to earthquakes over the centuries, the Cathedral was rebuilt while preserving its medieval structure and adding Baroque elements. On the exterior, in the lower section, stands the fine Gothic portal crafted in 1391 by Nicola Salvitti. Inside lies the crypt, one of the oldest and most evocative spaces of the Cathedral, where the relics of Saint Pamphilus are kept. Dominating the interior is the Baptistery, located at the beginning of the left aisle and created in 1757 by the Neapolitan sculptor Giuseppe Bastianelli. For the people of Sulmona, until the early 20th century, it was the only place in the diocese where the sacrament of baptism was celebrated—the first Christian sacrament and an important rite of passage marking the newborn's entry into the community."
      ],
      media: { didascalia: "The baptismal font in the Cathedral of San Panfilo" }
    },
    {
      nome: "Santissima Annunziata Complex",
      luogo: "Civic museums",
      titolo: "Complex of the Santissima Annunziata: Marriage",
      testo: [
        "The complex dedicated to the Santissima Annunziata (Most Holy Annunciation) consists of the church founded in 1320 and the adjoining palace. No traces of the original church remain, as it too was struck by the earthquake of 1706. The façade, completely rebuilt after 1706, is structured on two orders of columns; the bell tower, standing 65.50 meters tall, has a square plan and rises across two tiers, each featuring double-lancet mullioned windows (bifore) on every side. The interior of the church is divided into three naves, with a shallow transept and three apses; the dome remains visible from the outside and directly serves as the roof of the building—a unique case in Sulmona. The Church of the Santissima Annunziata is deeply cherished by the people of Sulmona, and many of them choose it to celebrate the sacrament of marriage. The foundations of Catholic marriage were established in 1215 during the Fourth Lateran Council, whereas civil marriage was instituted in France in 1791 during the Revolution."
      ],
      media: { didascalia: "The Baroque façade, the clock and the bell gable of the Santissima Annunziata" }
    },
    {
      nome: "Piazza Garibaldi",
      luogo: "Formerly the “Market Square”",
      titolo: "Piazza Garibaldi: Generations Meeting, Communities Growing",
      testo: [
        "The square has always been a place of gathering, exchange, and relationships for all generations; a vibrant square means a thriving community. Piazza Garibaldi, the main square of Sulmona and one of the largest in Italy, was known in the past as Piazza del Mercato (Market Square). The western side of the square is spanned by the Swabian Aqueduct, consisting of three sections built to divert the waters of the Gizio River into the town. Connected to its final section is the Fontana del Vecchio (Fountain of the Old Man), crafted in 1474, which links directly onto Corso Ovidio. The center of the square is occupied by a large 19th-century monumental fountain set within an octagonal basin, from the middle of which rises a tuff rockery supporting the shaft of a column. To this day, Piazza Garibaldi hosts the traditional town market every two weeks as well as Sulmona's most important religious and traditional events: the Madonna che scappa (The Running Madonna) on Easter Sunday, and the Giostra Cavalleresca (Chivalric Joust) during the last week of July. Piazza Garibaldi tells stories of merchants, knights, religious rites, encounters, and ancient traditions, remaining as ever the beating heart of the town."
      ],
      media: { didascalia: "The arches of the medieval aqueduct in Piazza Garibaldi" }
    },
    {
      nome: "Monastery of Santa Chiara",
      luogo: "Diocesan Museum",
      titolo: "Monastery and Church of Santa Chiara",
      testo: [
        "The Monastery of Santa Chiara, located on the southwestern side of Piazza Garibaldi, was founded between 1260 and 1269. The monastery complex comprises the church, an internal chapel, the bell tower, the two-story convent, the parlor, and several adjoining houses. Alongside their devotion to prayer, the nuns engaged in artisanal crafts such as the artistic production of confetti (sugared almonds), which since the 15th century has made the town of Sulmona famous. The façade of the Church of Santa Chiara is framed by paired pilasters set upon a high stone base and finished in plaster; the portal, carved in stone in Baroque style, is enriched by a curved pediment with an elliptical stone medallion at its center, while a large rectangular window opens above the portal. Along the side walls are six carved and gilded wooden choir galleries (coretti), reserved for the cloistered nuns and screened by dense grilles that allowed them to attend liturgical celebrations unseen by the faithful. Within the walls of the Monastery of Santa Chiara, the Poor Clare nuns began working with almonds and sugar, inventing the art of crafting confetto flowers. This tradition belongs not only to the past, but lives on today: indeed, our itinerary continues from here toward the Confetteria del Corso."
      ],
      media: { didascalia: "The former Monastery of Santa Chiara seen through an arch" }
    },
    {
      nome: "Antica Confetteria Del Corso",
      luogo: "Historic shop",
      focus: {
        titolo: "Focus with the confectioner",
        testo: "The owner of the Confetteria, Alberto Baboro, will guide us through a talk on the birth and history of the confetto, the ways it is used and the rites in which it plays a central role. It ends with a confetti tasting."
      },
      testo: [
        "Alongside the evolution of taste, one of the most refined expressions of local tradition has developed: the craft of sugared almond flowers, born with the Poor Clares of the Monastery of Santa Chiara, who created the first bouquets by wrapping them in silk thread, shaping them into flowers, bunches of grapes, ears of corn, and rosaries, intended as gifts for newlywed noblewomen. Made with patiently woven cotton and silk thread, these composite flowers transform the sweet into an object of art and celebration. Over time, new materials and solutions have emerged, such as fairy veil or foils used to color the sugared almonds, further enriching the aesthetic possibilities of the tradition.",
        "Even today, these processes are carried out by the ladies of Sulmona, whose hands preserve and pass on a world-renowned skill. In this continuity between ancient gestures, transformation of materials, and attention to detail, the confetti are not just a symbolic sweet, but a living sign of a city identity that continues to evolve over time."
      ],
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
      titolo: "The Monumental Cemetery of Sulmona: death",
      testo: [
        "Our itinerary ends at the Monumental Cemetery of Sulmona, which stands for the close of the cycle of human life; visitors are invited to reflect on the relationship between the end of existence and the endurance of memory. The cemetery lies outside the town walls and is an important historical, architectural and artistic heritage site. Its architecture features funerary chapels, tombs and commemorative structures, built in the styles of different periods. Another point of interest is the Austro-Hungarian war memorial, linked to the events of the First World War, where prisoners were buried. History and cultural heritage keep the memory of the past alive and hand down to the people of today what earlier generations produced and built. It is up to us to preserve that memory and pass it on, in turn, to future generations."
      ],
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
      testo: [
        "The itinerary runs mainly through the streets of the old town, on an almost flat route with slight changes in elevation and possibly uneven paving in places.",
        "The route is also accessible to people with reduced mobility: the whole pedestrian area of the old town, the Villa Comunale and Piazza Garibaldi can be walked without barriers. For the churches and other places visited, the accessibility level is shown at each stop."
      ],
      legenda: {
        piena: "Barrier-free access.",
        aiuto: "Small steps of a few centimetres, or entry through a side door opened on request, as at the Cathedral of San Panfilo."
      },
      voci: ["Difficulty: easy.", "Elevation: +40 / −30 m.", "Maximum gradient: about 8%.", "Altitude: 385–407 m a.s.l.", "When it rains, the paving can be slippery."]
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
    necessita: {
      titolo: "In case of need",
      sottotitolo: "Emergencies, out-of-hours doctor, hospital, pharmacies and defibrillators",
      voci: [
        { icona: "emergenza", etichetta: "Emergencies", numero: "112", tel: "112", testo: "European emergency number: ambulance, police, fire brigade. Free, available 24 hours a day." },
        { icona: "medico", etichetta: "Out-of-hours doctor", numero: "116117", tel: "116117", testo: "For non-urgent medical care. Free, available 24 hours a day. Based at the hospital, Viale Mazzini." },
        { icona: "ospedale", etichetta: "Hospital and A&E", numero: "0864 4991", tel: "+3908644991", testo: "Ospedale dell'Annunziata, Viale Mazzini 100." },
        { icona: "farmacia", etichetta: "Pharmacies near the route", elenco: ["Farmacia del Corso, Corso Ovidio 214", "Farmacia Delfino, Piazza Garibaldi 11", "Farmacia del Carmine, Piazza del Carmine 6/9"], testo: "For the pharmacy on duty, see the notice displayed outside each pharmacy." },
        { icona: "dae", etichetta: "Defibrillators", elenco: ["Cathedral of San Panfilo (stop II), inside, at the canonry", "Piazza Garibaldi, at the «S. Chiara» entrance of the covered car park", "Town Hall, at the main entrance of Palazzo Mazara", "Lola Di Stefano primary school", "F. Pallozzi municipal stadium"], testo: "Usable only during the opening hours of each building. Source: defibrillator map by the Diadema association, updated in 2021." }
      ]
    },
    portare: ["Water.", "A light backpack.", "A charged smartphone or a camera.", "An umbrella or a raincoat."],
    nonPortare: ["Bulky bags and backpacks.", "Unnecessary items.", "Needlessly heavy equipment.", "High heels or footwear unsuitable for walking."],
    scheda: {
      titolo: "Itinerary fact sheet",
      // Tabelle per argomento: ogni gruppo ha un titolo e le sue voci
      gruppi: [
        { titolo: "The route", voci: [
          { etichetta: "Total distance", valore: "About 5.2 km: 2.7 km on foot + 2.5 km by coach or car" },
          { etichetta: "Total duration", valore: "5 hours" },
          { etichetta: "Number of stops", valore: "7, plus the meeting point and the aperitif stop" },
          { etichetta: "Way to visit", valore: "On foot" }
        ] },
        { titolo: "Elevation", voci: [
          { etichetta: "Elevation gain", valore: "+40 m" },
          { etichetta: "Elevation loss", valore: "−30 m" },
          { etichetta: "Elevation profile", valore: "Almost flat" },
          { etichetta: "Maximum gradient", valore: "About 8%" },
          { etichetta: "Minimum altitude", valore: "385 m a.s.l." },
          { etichetta: "Maximum altitude", valore: "407 m a.s.l." }
        ] },
        { titolo: "Difficulty and season", voci: [
          { etichetta: "Difficulty", valore: "Easy" },
          { etichetta: "Recommended period", valore: "All year round, weather permitting" }
        ] }
      ]
    }
  },


  confetto: {
    paragrafi: [
      "The history of Sulmona's confetto has its roots in the Middle Ages, a time when sugar was not yet as widespread as it is today, and the sweet was created by combining a peeled almond with honey. It was a nun from the Convent of Santa Chiara who first created this confection: in ancient monasteries, nuns made sweets for noble families, possessing the resources and care necessary to perfect these creations. That first pairing of almonds and honey represents the ancient origins of a tradition destined to endure for centuries.",
      "In the 16th century, the recipe evolved and was redefined: the peeled almond was coated in sugar, ushering in a new era in the history of the confetto. Over time, the master confectioners of Sulmona expanded this approach with the invention of the ciocomandorla, combining almonds with chocolate and then enveloping them in the traditional sugar coating. Each step demonstrates a capacity for innovation while remaining anchored to a recognizable core, in which the ingredients change appearance without losing their essence."
    ],
    punti: [],
    media: { didascalia: "Red flowers made of confetti, with green paper leaves" }
  },

  eventi: [
    { quando: "Holy Week", nome: "La Madonna che scappa", testo: "Easter traditions culminate in the evocative Good Friday Procession and the famous rite of “La Madonna che scappa” (the running Madonna) in the square." },
    { quando: "Early June", nome: "La Cordesca", testo: "The “Joust” for children, who take centre stage in parades and contests: the future of the city's chivalric tradition." },
    { quando: "Late July – early August", nome: "Knights' Joust", testo: "Revived in 1995 after its 17th-century suspension, it is a spectacular historical parade followed by an exciting contest between knights." }
  ],

  // Domande frequenti: sono scritte direttamente in index.html ed en.html


  notaProgetto: {
    titoloSocial: "Follow us",
    insegnamento: "Cultural itineraries and storytelling – Prof. Francesca Fausta Gallo.",
    dettaglio: "Degree course in Sustainable Tourism – University of Teramo.",
    corso: "Sustainable Tourism",
    testo: "This page is an educational project created for a university exam and is not an official website.",
    crediti: "Website conceived, designed and built by Mattia Campagna. Photographs and videos © 2026 Mattia Campagna. All rights reserved. Please contact the author before using them.",
    creditiGruppo: "The itinerary texts and the brochure are the collective work of the project participants.",
    video: "Video of stop VI · Ars: Wallace Multimedia, included with the author's permission.",
    titoloPartecipanti: "Project participants"
  }
};

/* Testi fissi dell'interfaccia (pulsanti, etichette, menu) */
const UI = {
  it: {
    successiva: "Tappa successiva", sosta: "Sosta", approfondisci: "Approfondisci", infoUtili: "Info utili", portami: "Portami qui ↗", pausaVideo: "Metti in pausa il video", accPiena: "Accessibile", accAiuto: "Accessibile con aiuto", avviaVideo: "Avvia il video",
    orari: "Orari e biglietti ↗", orariMancanti: "Orari: link da inserire", partenza: "Punto di incontro e partenza", arrivo: "Arrivo",
    tappa: "Tappa", leggi: "Leggi la tappa ↓", tutto: "Tutto il percorso", centro: "Centro storico",
    mappaAssente: "La mappa non è disponibile: usa il pulsante qui sotto per aprire il percorso in Google Maps.",
    mapsMancante: "Link Google Maps da inserire", vaiPercorso: "Vai al percorso", guardaYT: "Guarda su YouTube ↗", foto: "Foto", video: "Video",
    segnaposto: "Segnaposto", titoloPagina: "Itinerario",
    descrizione: "Sulmona, la città di Ovidio e dei confetti: un itinerario in 7 tappe nel cuore della Valle Peligna."
  },
  en: {
    successiva: "Next stop", sosta: "Break", approfondisci: "Discover more", infoUtili: "Useful info", portami: "Take me there ↗", pausaVideo: "Pause the video", accPiena: "Accessible", accAiuto: "Accessible with assistance", avviaVideo: "Play the video",
    orari: "Opening hours & tickets ↗", orariMancanti: "Hours: link to be added", partenza: "Meeting and starting point", arrivo: "Finish",
    tappa: "Stop", leggi: "Read about this stop ↓", tutto: "Whole route", centro: "Old town",
    mappaAssente: "The map is not available: use the button below to open the route in Google Maps.",
    mapsMancante: "Google Maps link to be added", vaiPercorso: "Go to the route", guardaYT: "Watch on YouTube ↗", foto: "Photo", video: "Video",
    segnaposto: "Placeholder", titoloPagina: "Itinerary",
    descrizione: "Sulmona, the city of Ovid and confetti: a 7-stop itinerary in the heart of the Peligna Valley.",
    // testi fissi della pagina (italiano → inglese)
    pagina: {
      "Menu": "Menu", "L'itinerario": "The itinerary", "Scopri": "Discover", "L'itinerario in breve": "The itinerary at a glance",
      "Info utili": "Useful info", "Il percorso a piedi": "The walking route", "Al Cimitero da dove ti trovi": "To the Cemetery from where you are", "Scopri l'itinerario": "Discover the itinerary", "In caso di necessità": "In case of need", "Il corso di laurea": "The degree course", "Scopri<br>Turismo sostenibile": "Discover<br>Sustainable Tourism", "Questo itinerario è nato nel corso di laurea triennale in Turismo sostenibile (classe L‑15) dell'Università degli Studi di Teramo.": "This itinerary was created within the bachelor's degree course in Sustainable Tourism (class L‑15) at the University of Teramo.", "Scopri il corso ": "Discover the course ", "Da scaricare": "To download", "La brochure dell'itinerario": "The itinerary brochure", "PDF · 23 pagine · 10,5 MB": "PDF · 23 pages · 10.5 MB (in Italian)", "Scarica la brochure": "Download the brochure", "Scaricala e portala con te durante l'itinerario per immergerti nell'esperienza.": "Download it and take it with you along the itinerary to immerse yourself in the experience.", "Il confetto": "Confetti", "Eventi": "Events", "Domande frequenti": "FAQ",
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
      "Apri il percorso in Google Maps": "Open the route in Google Maps", "Rivedi l'itinerario in breve": "Review the itinerary at a glance",
      "Per visualizzare i contenuti di questa pagina è necessario attivare JavaScript.": "Please enable JavaScript to view this page.",
      "Inizia l'itinerario": "Start the itinerary", "Mappa delle tappe": "Map of the stops", "Altre sezioni": "Other sections"
    }
  }
};

/* Lingua: ?lang=en nell'indirizzo, oppure l'ultima scelta del visitatore. Predefinita: italiano. */
// Lingua: index.html è in italiano, en.html in inglese
const LINGUA = document.documentElement.lang === "en" ? "en" : "it";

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
  document.querySelectorAll(".lingua a").forEach((a) => a.classList.toggle("attiva", a.dataset.lang === LINGUA));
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
      // intera: true = la foto si vede tutta, senza ritagli
      return `<figure class="media ${extra}${m.intera ? " intera" : ""}"><img src="${esc(m.file)}" alt="" loading="lazy"${pos}><figcaption>${did}</figcaption></figure>`;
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
  $("#ap-sottotitolo").innerHTML = esc(ap.sottotitolo).replace(/\n/g, "<br>");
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
  const intro = [].concat(C.introduzione);
  $("#intro-testo").innerHTML = intro.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#intro-testo").classList.toggle("da-inserire", /^(da inserire|to be added)/i.test(String(intro[0]).trim()));

  /* ---------- Numerazione delle tappe (romana; la sosta non è numerata) ---------- */
  const ROMANI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  let contatore = 0;
  const S = C.tappe.map((t, i) => {
    if (t.sosta) return { ...t, i, num: null, rom: "", id: "sosta-" + i };
    contatore++;
    return { ...t, i, num: contatore, rom: ROMANI[contatore - 1], id: "tappa-" + contatore };
  });
  const tot = contatore;
  const totRom = ROMANI[tot - 1];
  // Colori delle tappe: sfumatura dal rosa chiaro (I) al bordeaux (VII), "la vita che scorre".
  // Per ogni colore il testo (nero o bianco) ha un contrasto di almeno 4,5:1.
  const COLORI = [
    ["#f3c9d1", "#0e0e0e"], ["#e9a3b1", "#0e0e0e"], ["#d97b90", "#0e0e0e"], ["#cb6580", "#0e0e0e"],
    ["#a23e53", "#ffffff"], ["#7e2c3f", "#ffffff"], ["#561c2a", "#ffffff"]
  ];
  S.forEach((t) => { if (t.num) [t.colore, t.coloreTesto] = COLORI[(t.num - 1) % COLORI.length]; });
  const titoloLat = (t) => (t.latino ? `${t.rom} · ${t.latino}` : t.nome);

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
  // Dati del percorso in righe: una per gruppo (Il percorso, Altimetria), con 4 dati ciascuna
  const gruppiDati = P.gruppiDati || [""];
  const perRiga = Math.ceil(P.dati.length / gruppiDati.length);
  $("#percorso-dati").innerHTML = gruppiDati.map((tit, g) => {
    const voci = P.dati.slice(g * perRiga, (g + 1) * perRiga).filter((d) => pieno(d.valore));
    if (!voci.length) return "";
    return `<div class="pd-riga">${tit ? `<h3 class="pd-tit">${esc(tit)}</h3>` : ""}<dl>` +
      voci.map((d) => `<div><dt>${esc(d.etichetta)}</dt><dd>${val(d.valore)}</dd></div>`).join("") + `</dl></div>`;
  }).join("");
  /* ---------- Simbolo di accessibilità (sedia a rotelle) sempre con la parola accanto ---------- */
  const ICONA_ACC = `<svg class="acc-icona" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="3.6" r="1.7"/><path d="M11 6.8v6.4h5.6l2.9 6.3"/><path d="M11 9.8h5"/><path d="M8 10.6a6.1 6.1 0 1 0 8.2 7.4"/></svg>`;
  const acc = (t, classe) => t.accessibilita === "piena" || t.accessibilita === "aiuto"
    ? `<span class="acc acc-${t.accessibilita} ${classe}">${ICONA_ACC}<span>${t.accessibilita === "piena" ? T.accPiena : T.accAiuto}</span></span>` : "";

  $("#percorso-lista").innerHTML =
    `<li class="estremo"><span class="etichetta-mini">${T.partenza}</span><span class="luogo-estremo">${val(P.partenza.luogo)}</span>${pieno(P.partenza.orario) ? `<span class="orario-estremo">${esc(P.partenza.orario)}</span>` : ""}${pieno(P.partenza.nota) ? `<span class="nota">${esc(P.partenza.nota)}</span>` : ""}</li>` +
    S.map((t, i) => tratto(t.tempo, t.distanza) +
      `<li ${t.sosta ? `id="${t.id}"` : ""}${t.colore ? ` style="--c:${t.colore}"` : ""} class="fermata ${t.sosta ? "sosta" : ""} ${i === S.length - 1 && P.arrivo.luogo === t.nome ? "ultima" : ""}">${i === S.length - 1 && P.arrivo.luogo === t.nome ? `<span class="etichetta-mini arrivo-mini">${T.arrivo}</span>` : t.sosta ? `<span class="etichetta-mini arrivo-mini">${T.sosta}</span>` : ""}<a href="#${t.id}"><span class="n">${t.rom}</span><span class="t">${t.latino ? `${esc(t.nome)} <span class="luogo-lista">${esc(t.latino)}</span>` : esc(t.nome)}</span></a>${acc(t, "acc-lista")}<span class="azioni">${portami(t)}${linkOrari(t.orari)}</span></li>`).join("") +
    (P.arrivo.luogo === C.tappe[C.tappe.length - 1].nome
      ? "" // l'arrivo coincide con l'ultima tappa: niente riga doppia
      : tratto(P.arrivo.tempo, P.arrivo.distanza) +
        `<li class="estremo"><span class="etichetta-mini">${T.arrivo}</span><span class="luogo-estremo">${val(P.arrivo.luogo)}</span>${pieno(P.arrivo.nota) ? `<span class="nota">${esc(P.arrivo.nota)}</span>` : ""}</li>`);
  document.querySelectorAll(".link-cimitero").forEach((a) => { if (P.mapsCimiteroUrl) a.href = P.mapsCimiteroUrl; else a.remove(); });
  document.querySelectorAll(".maps-note").forEach((n) => { n.innerHTML = (P.mapsNote || []).map((x) => (typeof x === "string" ? { testo: x } : x)).filter((x) => pieno(x.testo)).map((x) => x.avviso ? `<strong class="maps-avviso">${esc(x.testo)}</strong>` : `<span>${esc(x.testo)}</span>`).join(""); });
  document.querySelectorAll(".link-maps").forEach((a) => {
    if (P.mapsUrl) { a.href = P.mapsUrl; }
    else { a.removeAttribute("href"); a.classList.add("disattivo"); a.textContent = T.mapsMancante; }
  });

  /* ---------- Tappe ---------- */
  // Nei capitoli compaiono solo le tappe numerate: la sosta resta nell'elenco del percorso
  const CAP = S.filter((t) => !t.sosta);
  $("#tappe").innerHTML = CAP
    .map((t, i) => `<article class="capitolo ${i % 2 ? "inverso" : ""} ${t.sosta ? "capitolo-sosta" : ""}" id="${t.id}" data-pos="${i + 1}" data-num="${t.sosta ? T.sosta : `${t.rom} / ${totRom}`}" data-nome="${esc(t.latino || t.nome)}">
        <div class="capitolo-media rivela-media">${media(t.media)}</div>
        <div class="capitolo-testo rivela">
          ${t.sosta ? `<p class="capitolo-num sosta-num" aria-hidden="true"><span>${T.sosta}</span></p>` : `<p class="capitolo-num" aria-hidden="true"><span>${t.rom}</span><span class="di">/ ${totRom}</span></p>`}
          <p class="etichetta ${da(t.luogo) ? "da-inserire" : ""}">${esc(t.luogo)}</p>
          ${acc(t, "acc-capitolo")}
          <h3>${esc(t.latino || t.nome)}</h3>
          ${t.latino ? `<p class="capitolo-luogo">${esc(t.titolo || t.nome)}</p>` : ""}
          <div class="capitolo-corpo">${(Array.isArray(t.testo) ? t.testo : [t.testo]).map((x) => `<p class="${da(x) ? "da-inserire" : ""}">${esc(x)}</p>`).join("")}</div>
          ${t.focus && t.focus.testo ? `<aside class="focus"><p class="etichetta">${esc(t.focus.titolo || "")}</p><p>${esc(t.focus.testo)}</p></aside>` : ""}
          <p class="azioni-capitolo">${portami(t)}${linkOrari(t.orari)}</p>
          ${i < CAP.length - 1 ? `<a class="prossima" href="#${CAP[i + 1].id}">${T.successiva} <span aria-hidden="true">↓</span></a>` : `<a class="prossima" href="#info">${T.infoUtili} <span aria-hidden="true">↓</span></a>`}
        </div>
      </article>`)
    .join("");
  /* ---------- Fasce video dopo alcune tappe: partono quando sono sullo schermo, pulsante pausa ---------- */
  (C.fasceVideo || []).filter((f) => f && f.file).forEach((FV) => {
    const dopo = document.getElementById(`tappa-${FV.dopoTappa}`);
    if (!dopo) return;
    const box = document.createElement("section");
    box.className = "fascia-video";
    box.setAttribute("aria-label", FV.didascalia);
    box.innerHTML = `<video muted loop playsinline preload="none" poster="${esc(FV.poster || "")}" aria-label="${esc(FV.didascalia)}"><source src="${esc(FV.file)}" type="video/mp4"></video>
      <p class="fv-did">${esc(FV.didascalia)}</p>
      <button type="button" class="fv-pausa" aria-pressed="false"><span class="fv-icona" aria-hidden="true"></span><span class="fv-testo">${T.pausaVideo}</span></button>`;
    dopo.after(box);
    const v = box.querySelector("video"), btn = box.querySelector(".fv-pausa");
    let fermoUtente = ridotto;               // chi chiede meno animazioni vede l'immagine ferma
    const stato = () => {
      box.classList.toggle("in-pausa", v.paused);
      btn.querySelector(".fv-testo").textContent = v.paused ? T.avviaVideo : T.pausaVideo;
      btn.setAttribute("aria-pressed", String(v.paused));
    };
    v.addEventListener("play", stato); v.addEventListener("pause", stato);
    btn.addEventListener("click", () => { if (v.paused) { fermoUtente = false; v.play().catch(() => {}); } else { fermoUtente = true; v.pause(); } });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((voci) => voci.forEach((x) => {
        if (x.isIntersecting && !fermoUtente) v.play().catch(() => {}); else if (!x.isIntersecting) v.pause();
      }), { threshold: 0.35 }).observe(box);
    }
    stato();
  });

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
  // legenda dei simboli usati nelle tappe
  $("#info-accessibile").insertAdjacentHTML("beforeend",
    `<dl class="acc-legenda">${["piena", "aiuto"].map((k) => `<div><dt>${acc({ accessibilita: k }, "")}</dt>${iu.accessibilita.legenda && iu.accessibilita.legenda[k] ? `<dd>${esc(iu.accessibilita.legenda[k])}</dd>` : ""}</div>`).join("")}</dl>`);
  /* ---------- Avviso meteo (ombrello + testo) ---------- */
  const AM = C.avvisoMeteo;
  document.querySelectorAll(".avviso-meteo").forEach((box) => {
    if (!AM || !AM.testo) { box.remove(); return; }
    box.innerHTML = `<svg class="am-icona" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6.5a2 2 0 0 1-4 0"/><path d="M12 3v-1"/><path d="M8 16.5l-.8 1.4M16 16.5l-.8 1.4M11 20.5l-.8 1.4"/></svg><p><strong>${esc(AM.titolo)}</strong> ${esc(AM.testo)}</p>`;
    box.hidden = false;
  });
  /* ---------- In caso di necessità ---------- */
  if (iu.necessita) {
    $("#necessita-titolo").textContent = iu.necessita.titolo;
    $("#necessita-sotto").textContent = iu.necessita.sottotitolo || "";
    // un link a #necessita (menu) apre la tendina
    const apriNec = () => { if (location.hash === "#necessita") document.getElementById("necessita").open = true; };
    window.addEventListener("hashchange", apriNec); apriNec();
    document.querySelectorAll('a[href="#necessita"]').forEach((a) => a.addEventListener("click", () => { document.getElementById("necessita").open = true; }));
    const NEC_ICONE = {
      emergenza: '<path d="M7 18v-5a5 5 0 0 1 10 0v5"/><path d="M5 21h14v-3H5z"/><path d="M12 2v2M4.2 5.2l1.4 1.4M19.8 5.2l-1.4 1.4M2 12h2M20 12h2"/>',
      medico: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/>',
      ospedale: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 8v8M15 8v8M9 12h6"/>',
      farmacia: '<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',
      dae: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M12.5 8.5 10.5 12h3l-2 3.5"/>'
    };
    $("#necessita-voci").innerHTML = iu.necessita.voci.map((v) => `<div class="nec-voce nec-${esc(v.icona || "")}"><dt>${v.icona && NEC_ICONE[v.icona] ? `<svg class="nec-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${NEC_ICONE[v.icona]}</svg>` : ""}<span>${esc(v.etichetta)}</span></dt><dd>${v.numero ? `<a class="nec-num" href="tel:${esc(v.tel)}">${esc(v.numero)}</a>` : ""}${v.elenco ? `<ul class="nec-elenco">${v.elenco.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<span>${esc(v.testo)}</span></dd></div>`).join("");
  } else { const n = document.getElementById("necessita"); if (n) n.remove(); }
  $("#info-abbigliamento").innerHTML = blocco(iu.abbigliamento);
  $("#info-escursione").innerHTML = blocco(iu.escursione);
  if (iu.scheda) {
    $("#scheda-titolo").textContent = iu.scheda.titolo;
    $("#scheda-voci").innerHTML = iu.scheda.gruppi
      .map((g) => `<div class="tab-gruppo"><h3 class="gr-tit">${esc(g.titolo)}</h3><table class="tab-scheda"><tbody>${g.voci
        .map((v) => `<tr><th scope="row">${esc(v.etichetta)}</th><td class="${/^(da definire|to be defined)/i.test(v.valore) || da(v.valore) ? "da-inserire" : ""}">${esc(v.valore)}</td></tr>`).join("")}</tbody></table></div>`).join("");
  }
  $("#info-portare").innerHTML = iu.portare.filter(pieno).map(voce).join("");
  $("#info-non-portare").innerHTML = iu.nonPortare.filter(pieno).map(voce).join("");

  /* ---------- Approfondimenti ---------- */
  $("#confetto-testo").innerHTML = C.confetto.paragrafi.map((p) => `<p class="${/^(da inserire|to be added)/i.test(p.trim()) ? "da-inserire" : ""}">${esc(p)}</p>`).join("");
  $("#confetto-punti").innerHTML = C.confetto.punti
    .map((p) => `<li><strong>${esc(p.numero)}</strong><span>${esc(p.testo)}</span></li>`).join("");
  $("#confetto-media").innerHTML = media(C.confetto.media);

  $("#eventi-elenco").innerHTML = C.eventi
    .map((e) => `<article class="evento rivela"><p class="etichetta">${esc(e.quando)}</p><h3>${esc(e.nome)}</h3><p>${esc(e.testo)}</p></article>`).join("");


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
    const icona = (testo, cls, t) => L.divIcon({ className: "pin " + cls, html: `<span${t && t.colore ? ` style="background:${t.colore};color:${t.coloreTesto}"` : ""}>${testo}</span>`, iconSize: [lato, lato], iconAnchor: [lato / 2, lato / 2], popupAnchor: [0, -lato / 2 - 1] });
    const punti = [];
    const segnaposti = [];   // per allontanare i quadratini che si sovrappongono
    if (P.partenza.pos) {
      punti.push(P.partenza.pos);
      L.marker(P.partenza.pos, { icon: icona("P", "pin-partenza"), title: T.partenza }).addTo(mappa).on("add", function () { segnaposti.push(this); }).fire("add")
        .bindPopup(`<p class="pop-et">${T.partenza}</p><p class="pop-t">${esc(P.partenza.luogo)}</p>${pieno(P.partenza.orario) ? `<p class="pop-et">${esc(P.partenza.orario)}</p>` : ""}${pieno(P.partenza.nota) ? `<p class="pop-nota">${esc(P.partenza.nota)}</p>` : ""}${portami(P.partenza, "pop-link")}`);
    }
    S.forEach((t, i) => {
      if (!t.pos) return;
      punti.push(t.pos);
      L.marker(t.pos, { icon: icona(t.sosta ? "" : t.rom, t.sosta ? "pin-sosta" : "pin-tappa", t), title: t.latino ? titoloLat(t) : t.nome }).addTo(mappa).on("add", function () { segnaposti.push(this); }).fire("add")
        .bindPopup(`<p class="pop-et">${t.sosta ? T.sosta : `${T.tappa} ${titoloLat(t)}`}</p><p class="pop-t">${esc(t.nome)}</p>${t.sosta ? "" : `<a class="pop-link" href="#${t.id}">${T.leggi}</a>`}${portami(t, "pop-link")}`);
    });
    L.polyline(punti, { color: "#0e0e0e", weight: 1.5, dashArray: "4 6", opacity: .8 }).addTo(mappa);
    // Vista iniziale sul centro storico; un pulsante mostra anche le tappe più lontane
    const lontano = (a, b) => mappa.distance(a, b) > 1000;
    const centro = punti.filter((pt) => !lontano(pt, punti[1] || punti[0]));
    const vistaCentro = () => mappa.fitBounds(L.latLngBounds(centro), { padding: [40, 40], maxZoom: 17 });
    const vistaTutto = () => mappa.fitBounds(L.latLngBounds(punti), { padding: [36, 36] });
    // Allontana i quadratini troppo vicini, così ognuno resta facile da toccare (almeno 24 px liberi)
    const separa = () => {
      const pos = segnaposti.map((m) => mappa.latLngToLayerPoint(m.getLatLng()));
      const off = pos.map(() => L.point(0, 0));
      const minimo = lato + 6;
      for (let giro = 0; giro < 40; giro++) {
        let mosso = false;
        for (let a = 0; a < pos.length; a++) for (let b = a + 1; b < pos.length; b++) {
          const pa = pos[a].add(off[a]), pb = pos[b].add(off[b]);
          let dx = pb.x - pa.x, dy = pb.y - pa.y;
          if (Math.abs(dx) >= minimo || Math.abs(dy) >= minimo) continue;
          if (dx === 0 && dy === 0) dx = 1;
          const d = Math.hypot(dx, dy), spinta = (minimo - Math.max(Math.abs(dx), Math.abs(dy))) / 2 + 1;
          off[a] = off[a].subtract(L.point(dx / d * spinta, dy / d * spinta));
          off[b] = off[b].add(L.point(dx / d * spinta, dy / d * spinta));
          mosso = true;
        }
        if (!mosso) break;
      }
      segnaposti.forEach((m, k) => {
        const el = m.getElement(); if (!el) return;
        el.style.marginLeft = `${-lato / 2 + off[k].x}px`;
        el.style.marginTop = `${-lato / 2 + off[k].y}px`;
      });
    };
    mappa.on("zoomend", separa);
    vistaCentro();
    separa();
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
  $("#menu-tappe").innerHTML = S.map((t) => `<li class="${t.sosta ? "menu-sosta" : ""}"><a href="#${t.id}"><span>${t.sosta ? "·" : t.rom}</span>${t.latino ? `${esc(t.nome)} <small>${esc(t.latino)}</small>` : esc(t.nome)}</a></li>`).join("");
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
    }), { threshold: 0.05, rootMargin: "0px 0px 0px 0px" });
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
        indN.textContent = v.target.dataset.num;
        indNome.textContent = v.target.dataset.nome;
        linea.style.transform = `scaleX(${+v.target.dataset.pos / CAP.length})`;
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
  // il nome del corso diventa un link al sito del corso di laurea
  const nuovaScheda = LINGUA === "it" ? "si apre in una nuova scheda" : "opens in a new tab";
  const linkCorso = (x) => (x === np.dettaglio && np.linkCorso && np.corso)
    ? esc(x).replace(esc(np.corso), `<a class="link-corso" href="${esc(np.linkCorso)}" target="_blank" rel="noopener" aria-label="${esc(np.corso)} (${nuovaScheda})">${esc(np.corso)} ↗</a>`)
    : esc(x);
  $("#nota-progetto").innerHTML = [np.testo, np.insegnamento, np.dettaglio, np.crediti, np.creditiGruppo, np.video].filter((x) => x && x.trim())
    .map((x) => `<p>${linkCorso(x)}</p>`).join("");
  // pagine social
  // icone ufficiali scaricate dai kit di Meta (Instagram Glyph White, Facebook Logo Secondary), non modificate
  const ICONE_SOCIAL = { Instagram: "icone/instagram-glyph-white.svg", Facebook: "icone/facebook-logo-secondary.png" };
  const SO = (np.social || []).filter((g) => g.link && g.link.length);
  if (SO.length) {
    const nuova = LINGUA === "it" ? "si apre in una nuova scheda" : "opens in a new tab";
    $("#social").innerHTML = `<h2 class="part-tit">${esc(np.titoloSocial || "")}</h2><div class="social-gruppi">` +
      SO.map((g) => `<div class="social-gruppo"><p class="social-nome">${esc(g.gruppo)}</p><ul>` +
        g.link.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="${esc(l.rete)} – ${esc(g.gruppo)} (${nuova})">${ICONE_SOCIAL[l.rete] ? `<img class="social-icona" src="${ICONE_SOCIAL[l.rete]}" alt="" width="18" height="18">` : ""}${esc(l.rete)} ↗</a></li>`).join("") +
        `</ul></div>`).join("") + `</div>`;
  } else { $("#social").remove(); }
  // partecipanti in ordine alfabetico per cognome (spazi ignorati: «De Santis» come «DeSantis»)
  const chiave = (p) => (p.cognome + " " + p.nome).replace(/\s+/g, "").toLocaleLowerCase("it");
  const pp = (np.partecipanti || []).slice().sort((a, b) => chiave(a).localeCompare(chiave(b), "it"));
  if (pp.length) {
    $("#partecipanti").innerHTML = `<h2 class="part-tit">${esc(np.titoloPartecipanti || "")}</h2><ul class="part-lista">` +
      pp.map((p) => `<li>${esc(p.nome)} <span class="part-cog">${esc(p.cognome)}</span></li>`).join("") + `</ul>`;
  } else { $("#partecipanti").remove(); }
  $("#menu-nota").innerHTML = [np.testo, np.insegnamento, np.dettaglio].filter((x) => x && x.trim()).map(linkCorso).join("<br>");
  $("#anno").textContent = new Date().getFullYear();
})();
