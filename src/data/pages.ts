export type PageSection = {
  heading?: string;
  body: string;
  bullets?: string[];
  cta?: { label: string; href: string };
};

export type PageContent = {
  title: string;
  kicker?: string;
  lead?: string;
  showForm?: boolean;
  showRelated?: boolean;
  newsletterForm?: boolean;
  sections: PageSection[];
};

export const RELATED_SERVICES = [
  {
    "label": "Firma grafometrica",
    "path": "/gestione-documenti-digitali/ddocsign-firma-grafometrica/"
  },
  {
    "label": "Firma elettronica avanzata",
    "path": "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/"
  },
  {
    "label": "Dichiarazione ricevimento merce Intra UE",
    "path": "/gestione-documenti-digitali/ddocsign-soluzione-digitale-per-cmr-e-ddt/"
  },
  {
    "label": "Conservazione digitale a norma",
    "path": "/gestione-documenti-digitali/conservazione-digitale-a-norma/"
  },
  {
    "label": "Workflow documentale aziendale",
    "path": "/gestione-documenti-digitali/workflow-documentale-aziendale/"
  },
  {
    "label": "Fatturazione elettronica SDI",
    "path": "/gestione-documenti-digitali/fatturazione-elettronica-sdi/"
  },
  {
    "label": "Nodo smistamento ordini NSO",
    "path": "/gestione-documenti-digitali/nodo-smistamento-ordini-nso/"
  },
  {
    "label": "Servizi Telematici Entratel",
    "path": "/gestione-documenti-digitali/servizi-telematici-entratel-automatizzati/"
  },
  {
    "label": "Integrazione PEC al gestionale/ERP",
    "path": "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/"
  },
  {
    "label": "Invio email",
    "path": "/gestione-documenti-digitali/invio-email-integrazione-software-aziendali/"
  },
  {
    "label": "Invio SMS",
    "path": "/gestione-documenti-digitali/invio-sms/"
  },
  {
    "label": "Invio posta cartacea e FAX",
    "path": "/gestione-documenti-digitali/invio-posta-cartacea-e-fax/"
  }
] as const;

export const PAGES: Record<string, PageContent> = {
  "/come-funziona-d-documents/": {
    "title": "FAQ",
    "kicker": "Tutorial",
    "lead": "Domande. Risposte. Sciogli i tuoi dubbi sui servizi INAZ DDoc.",
    "showForm": false,
    "showRelated": false,
    "sections": [
      {
        "heading": "I servizi possono essere attivati singolarmente?",
        "body": "Si, i servizi di distribuzione, archiviazione, conservazione e firma grafometrica sono autonomi e possono essere attivati anche in momenti diversi."
      },
      {
        "heading": "I servizi possono essere attivati singolarmente?",
        "body": "ultima modifica: 2016-11-29T13:55:27+01:00"
      },
      {
        "heading": "E’ disponibile una reportistica inerenti ai flussi inviati a INAZ DDoc?",
        "body": "Si, quotidianamente vengono inviati dei report al cliente contenente tutte le informazioni sui flussi trattati."
      },
      {
        "heading": "E’ disponibile una reportistica inerenti ai flussi inviati a INAZ DDoc?",
        "body": "ultima modifica: 2016-11-29T13:55:05+01:00"
      },
      {
        "heading": "Chi è il responsabile della conservazione?",
        "body": "Il responsabile della conservazione è INAZ DDoc Srl nella figura della persona designata al suo interno che si occupa di seguire gli aggiornamenti normativi, comunicarli al reparto di sviluppo per mantenere il servizio sempre aggiornato."
      },
      {
        "heading": "Chi è il responsabile della conservazione?",
        "body": "ultima modifica: 2016-11-29T13:54:45+01:00"
      },
      {
        "heading": "Posso far accedere al servizio oltre che agli utenti interni anche degli utenti esterni? E che attività possono svolgere questi ultimi?",
        "body": "Il servizio è accessibile da utenti esterni, agenti o clienti ed avranno la possibilità di effettuare le attività sui documenti (visualizzazione, download etc) per i quali la loro utenza è stata abilitata."
      },
      {
        "heading": "Posso far accedere al servizio oltre che agli utenti interni anche degli utenti esterni? E che attività possono svolgere questi ultimi?",
        "body": "ultima modifica: 2016-11-29T13:54:26+01:00"
      },
      {
        "heading": "Che tipo di assistenza offre INAZ DDoc Srl?",
        "body": "Per le aziende è fondamentale avere sia risposte rapide e adeguate a richieste di assistenza sia soluzioni a nuove esigenze. La massiccia presenza sul mercato di provider on-line ha quasi cancellato il contatto diretto con il fornitore nel supporto alla risoluzione di problemi tecnici o nell’accesso di informazioni sui servizi. INAZ DDoc Srl , grazie alla sua qualificata esperienza nell’assistenza nei servizi ad alto valore aggiunto, è in grado di rispondere in modo tempestivo ed efficace alle varie richieste di supporto. Il servizio clienti INAZ DDoc Srl è disponibile dalle ore 09:00 alle ore 19:00 dal lunedi al venerdì."
      },
      {
        "heading": "Che tipo di assistenza offre INAZ DDoc Srl?",
        "body": "ultima modifica: 2016-11-29T13:54:03+01:00"
      },
      {
        "heading": "La distribuzione dei documenti è gestita anche verso l’estero?",
        "body": "Si,  è possibile inviare documenti ad indirizzo esteri mediante tutti i canali della piattaforma ivi compresa la posta."
      },
      {
        "heading": "La distribuzione dei documenti è gestita anche verso l’estero?",
        "body": "ultima modifica: 2016-11-29T13:53:42+01:00"
      },
      {
        "heading": "Che differenza c’è tra archiviazione ottica e conservazione dei documenti informatici?",
        "body": "L’archiviazione ottica è semplicemente uno storage di dati sulla piattaforma, ma che non solleva il cliente dagli obblighi di stampa ai fini di conservare il documento. La conservazione dei documenti informatici è una procedura che garantisce l’integrità del doc nel tempo per cui non è più obbligatoria la stampa."
      },
      {
        "heading": "Che differenza c’è tra archiviazione ottica e conservazione dei documenti informatici?",
        "body": "ultima modifica: 2016-11-29T13:53:22+01:00"
      },
      {
        "heading": "Che cos’è la firma grafometrica e come viene usata da INAZ DDoc Srl?",
        "body": "La firma graformetrica utilizzata da INAZ DDoc Srl è una forma elettronica qualificata. Attraverso il servizio offerto da INAZ DDoc Srl mediante la piattaforma D-sign, una volta visualizzata la pagina da firmare (usando il Tablet o, per PC, tramite PAD Wacom), l’utente firma con la penna in dotazione, esattamente come si fa sulla carta e il sistema rileva le caratteristiche comportamentali di ciascun utente come posizione (coordinate), velocità, ritmo e pressione. Al termine dell’operazione viene visualizzata la firma grafica dell’utente e verranno cifrati i dati biometrici e l’Hash del documento in modo da garantirne l’assoluta indissolubilità rispetto al documento PDF visualizzato e firmato. Non è pertanto consentito né pensabile estrarre i dati biometrici ed associarli ad un altro documento. Inoltre, i dati biometrici, una volta inseriti in maniera univoca ed indissolubile nel documento PDF, vengono immediatamente distrutti e cancellati."
      },
      {
        "heading": "Che cos’è la firma grafometrica e come viene usata da INAZ DDoc Srl?",
        "body": "ultima modifica: 2016-11-29T13:52:59+01:00"
      },
      {
        "heading": "Possiamo attivare nuove caselle PEC con un dominio personalizzato?",
        "body": "Per utilizzare i servizi INAZ DDoc Srl la pec deve essere aperta da INAZ DDoc Srl ."
      },
      {
        "heading": "Possiamo attivare nuove caselle PEC con un dominio personalizzato?",
        "body": "ultima modifica: 2016-11-29T13:52:35+01:00"
      },
      {
        "heading": "Il servizio può essere applicato anche a sedi estere?",
        "body": "Si, operiamo già in questo senso con società multinazionali che hanno filiali e/o sedi estere."
      },
      {
        "heading": "Il servizio può essere applicato anche a sedi estere?",
        "body": "ultima modifica: 2016-11-29T13:52:17+01:00"
      },
      {
        "heading": "E’ possibile effettuare delle verticalizzazioni sul servizio?",
        "body": "La piattaforma D-documents è stata completamente sviluppata da INAZ DDoc Srl che ne ha il pieno controllo. Possono quindi essere valutate e implementate eventuali verticalizzazioni o personalizzazione espressamente richieste."
      },
      {
        "heading": "E’ possibile effettuare delle verticalizzazioni sul servizio?",
        "body": "ultima modifica: 2016-11-29T13:51:53+01:00"
      },
      {
        "heading": "Da quali dispositivi è accessibile la piattaforma?",
        "body": "La piattaforma è accessibile da pc, tablet e smartphone."
      },
      {
        "heading": "Da quali dispositivi è accessibile la piattaforma?",
        "body": "ultima modifica: 2016-11-29T13:51:33+01:00"
      },
      {
        "heading": "I documenti portati in conservazione hanno validatà legale?",
        "body": "Si, hanno la stessa validata legale di un documento cartaceo e possono essere  opponibili a terzi anche in sede giuridica."
      }
    ]
  },
  "/ddocuments-srl/": {
    "title": "Chi siamo",
    "kicker": "Azienda",
    "lead": "INAZ DDoc Srl: esperti da oltre trent’anni nella digitalizzazione documentale.",
    "showForm": false,
    "showRelated": false,
    "sections": [
      {
        "body": "Esperti con esperienza ultra-trentennale nel campo della digitalizzazione dei documenti e della gestione documentale.\n\nINAZ DDoc  è una società specializzata costituita da esperti del settore che da oltre trent’anni operano nel dinamico panorama internazionale della digitalizzazione di documenti.\n\nNel mese di febbraio 2020 DDocuments entra a far parte del gruppo INAZ.\n\nEspressione di tale know-how è D-documents , una piattaforma estremamente performante che fornisce servizi ad alto valore aggiunto nella gestione del documento digitale e nella sua trasmissione .\n\nINAZ DDoc Srl trova come suoi incontestabili punti di forza : la grande capacità di interpretare le esigenze del cliente e di customizzare i suoi servizi, il supporto locale al cliente e la fornitura di un servizio altamente specializzato e affidabile.\n\nAttraverso la piattaforma INAZ DDoc  è possibile raggiungere altissimi standard qualitativi:\n\nINAZ DDoc, con i suoi servizi, supporta quotidianamente molte aziende nella gestione dei loro processi ed attività. In particolare aiuta grandi organizzazioni del turismo, dell’industria e della finanza a migliorare efficienza, produttività e redditività.\n\nI nostri servizi si rivolgono ad ogni azienda e settore merceologico che considera la mole di documenti da gestire un fattore chiave su cui misurare la propria crescita e competitività.",
        "bullets": [
          "nella gestione di documenti digitali , che vengono integrati perfettamente con i processi aziendali dei clienti",
          "nella  conservazione dei documenti informatici",
          "nella trasmissione documentale via e-mail, sms, fax, anche attraverso l’uso di posta certificata e firma digitale .",
          "nell’utilizzo di strumenti di firma grafometrica per dematerializzare completamente processi aziendali quali l’emissione dei Documenti di Trasporto, contratti, cicli approvativi."
        ]
      },
      {
        "heading": "Direttore Tecnico e Responsabile del Servizio Clienti",
        "body": "Ho iniziato la mia attività come programmatore ma poi mi sono sempre occupato della gestione dei clienti acquisiti e di progetti anche di respiro internazionale .\n\nL’aspetto del mio lavoro che preferisco è quello di trovare delle soluzioni semplici ma efficaci alle esigenze dei nostri clienti ed instaurare con loro un rapporto di fiducia.\n\n Libro preferito: Insciallah – Oriana Fallaci\n\n Film preferito: Platoon – Oliver Stone\n\n Album preferito: Outlandos d’amour – The Police\n\nProfilo di Diego Dal Ben"
      },
      {
        "heading": "Direttore Commerciale",
        "body": "Sono laureato in Economia e Commercio all’Università di Pavia ed ho un’ esperienza decennale nello specifico settore della messaggistica e della gestione documentale.  Gestisco il reparto commerciale della DDocuments srl, io e il mio team siamo sempre alla ricerca di nuove opportunità e di nuove sfide, ovviamente come tutti i commerciali non sono molto amato dai miei colleghi tecnici ma devo dire che hanno sempre una soluzione alle problematiche che gli presento per raggiungere i miei obiettivi.\n\n Film preferito: Il silenzio degli innocenti – Jonathan Demme\n\nLibro preferito: La verità sul caso Herry Quebert – Joël Dicker\n\nAlbum preferito: Back to Black – Amy Winehouse\n\nProfilo di Fabio Bianchi"
      },
      {
        "heading": "Responsabile della conservazione dei documenti informatici",
        "body": "Sono registrato presso Anorc Professioni , conosco molto bene la normativa ed il costante aggiornamento mi permette di darvi le risposte giuste a tutte le vostre domande.\n\nHo costruito e gestito l’infrastruttura hardware della piattaforma D-documents e sono sempre alla ricerca di soluzioni nuove e all’avanguardia per migliorarne affidabilità e sicurezza.\n\n Film preferito: Film di azione e storici\n\n Libro preferito: I pilastri della terra – Stephen King\n\n Album preferito: Amo tutta la musica, dal rock alla musica leggera Italiana, mi diverte cantare ai karaoke.\n\nProfilo di Gabriele Sirtori"
      },
      {
        "heading": "Ricerca & Sviluppo",
        "body": "Il mio mondo è la programmazione, ho creato software complessi per la gestione di grossi volumi di dati e l’interfacciamento verso molteplici canali di trasmissione. Ho supervisionato lo sviluppo del sito web D-documents che è in continuo aggiornamento per adeguarsi alle nuove norme e per dare ai nostri clienti strumenti efficaci per gestire i loro documenti. L’utilizzo di piattaforme di sviluppo di ultima generazione ci permette di adeguare velocemente la piattaforma alle nuove richieste.\n\n Film preferito: Il Gladiatore – Ridley Scott\n\n Libro preferito: Manuali di informatica\n\n Album preferito: The dark side of the moon – Pink Floyd\n\nProfilo di Mauro Defendi"
      },
      {
        "heading": "INAZ DDoc &egrave; azienda qualificata AGID, associata ANORC e certificata ISO 9001:2015, ISO 27001:2022 e ISO 37001:2016 da BSI Group Italia srl",
        "body": "Politica Aziendale"
      }
    ]
  },
  "/gestione-documenti-digitali/": {
    "title": "Gestione documenti digitali",
    "kicker": "Servizi",
    "lead": "Scopri le soluzioni INAZ DDoc per firma, conservazione, fatturazione, messaggistica e workflow documentale.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "heading": "Conservazione digitale a norma",
        "body": ""
      },
      {
        "heading": "Firma elettronica avanzata",
        "body": ""
      },
      {
        "heading": "Email, pec, sms e posta",
        "body": ""
      },
      {
        "heading": "Fatturazione elettronica SDI e NSO",
        "body": "Esperti con più di trent’anni di esperienza nel campo della digitalizzazione aziendale dei documenti."
      },
      {
        "heading": "Integrazione col tuo gestionale",
        "body": "Sistema che si integra perfettamente con il tuo gestionale."
      },
      {
        "heading": "Apposizione della firma digitale",
        "body": "Gestione dell’apposizione della firma digitale dando pieno valore legale ai documenti."
      },
      {
        "heading": "Dematerializzazione",
        "body": "Dematerializzazione dell’intero processo documentale."
      },
      {
        "heading": "Reportistica",
        "body": "Forniamo report completi e personalizzati a seconda delle necessità della tua azienda."
      },
      {
        "heading": "Conservazione digitale della documentazione aziendale e fiscale per 10 anni",
        "body": "La conservazione dei documenti sarà in cloud, ridondata e in disaster recovery per 10 anni."
      },
      {
        "heading": "INAZ DDoc &egrave; azienda qualificata AGID, associata ANORC e certificata ISO 9001:2015, ISO 27001:2022 e ISO 37001:2016 da BSI Group Italia srl",
        "body": "Politica Aziendale"
      }
    ]
  },
  "/gestione-documenti-digitali/conservazione-digitale-a-norma/": {
    "title": "DDocArchive / Conservazione digitale a norma",
    "kicker": "Servizi",
    "lead": "Archivia e conserva digitalmente i documenti aziendali su un sistema certificato, affidabile e continuo.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "La piattaforma DDocArchive permette di archiviare e conservare digitalmente a norma e in modalità sostitutiva i propri documenti su un sistema certificato in grado di garantire un servizio affidabile, sicuro, continuo e ridondato.\n\nCon DDocuments è possibile gestire la conservazione dei documenti senza intervenire sui processi aziendali.\n\nIl sistema di conservazione DDocArchive , come previsto dall’art.44 del CAD – Codice dell’Amministrazione digitale, garantisce anch’esso autenticità, integrità, affidabilità, leggibilità e reperibilità dei documenti informatici .\n\nDDocArchive è interfacciabile a qualsiasi struttura informatica presente in azienda, non necessita di alcun intervento tecnico o tecnologico da parte del cliente.\n\nIl documento viene archiviato, indicizzato e conservato digitalmente con l’apposizione della firma digitale e della marca temporale secondo le regole fissate dalla normativa.\n\nA partire da questo momento, tramite il sito operativo di DDocuments, o direttamente dal proprio gestionale il cliente potrà accedere a un’interfaccia web in cui visualizzare i documenti, effettuare ricerche, verificare informazioni specifiche inerenti al processo di archiviazione digitale a norma.\n\nEcco alcuni esempi dei documenti aziendali che è possibile portare in conservazione digitale a norma:"
      },
      {
        "heading": "RENTRI - Registro Elettronico Nazionale sulla Tracciabilità dei Rifiuti",
        "body": ""
      },
      {
        "heading": "Fatture attive, passive ed estere",
        "body": ""
      },
      {
        "heading": "Scritture contabili",
        "body": ""
      },
      {
        "heading": "Note spese",
        "body": ""
      },
      {
        "heading": "E-mail PEC",
        "body": ""
      },
      {
        "heading": "Contratti",
        "body": ""
      },
      {
        "heading": "Documenti firmati attraverso sistemi di firma elettronica o firma digitale",
        "body": ""
      },
      {
        "heading": "LUL, CU, 770",
        "body": ""
      },
      {
        "heading": "Documenti di Trasporto e CMR",
        "body": ""
      },
      {
        "heading": "Documentazione riguardante il personale aziendale",
        "body": "Sarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/ddocarchive-adeguamento-rentri/": {
    "title": "DDocArchive / Adeguamento RENTRI",
    "kicker": "Servizi",
    "lead": "Adeguamento RENTRI con conservazione digitale a norma.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "Il RENTRI è attivo dal 15 giugno 2023. Entro il 15 dicembre 2024, la tua azienda deve essere in regola con le nuove normative.\n\nA partire dal 2025, i formulari e i registri di carico/scarico dovranno essere conservati in formato digitale xml per 3 anni. La mancata o irregolare iscrizione al RENTRI comporta sanzioni.\n\nQuesti obblighi derivano dalle direttive europee come la 2008/98/CE e il Regolamento (CE) n. 1013/2006\n\nIl Registro Elettronico Nazionale per la Tracciabilità dei Rifiuti (RENTRI) è un sistema digitale istituito dal Ministero dell’Ambiente e della Sicurezza Energetica per monitorare e gestire in modo trasparente e tracciabile il ciclo dei rifiuti in Italia.\n\nIl suo scopo principale è garantire la tracciabilità dei rifiuti prodotti, movimentati e trattati su tutto il territorio nazionale, migliorando l’efficienza operativa e riducendo il rischio di smaltimento illecito."
      },
      {
        "heading": "Enti e aziende che trattano rifiuti",
        "body": ""
      },
      {
        "heading": "Produttori di rifiuti pericolosi",
        "body": ""
      },
      {
        "heading": "Enti e aziende che raccolgono o trasportano rifiuti pericolosi",
        "body": ""
      },
      {
        "heading": "Commercianti e intermediari di rifiuti pericolosi",
        "body": ""
      },
      {
        "heading": "Consorzi per il recupero e il riciclaggio di specifiche tipologie di rifiuti",
        "body": ""
      },
      {
        "heading": "Produttori di rifiuti non pericolosi con più di 50 dipendenti",
        "body": "Conservazione digitale a norma\n\n Garantiamo l’autenticità, l’integrità e la leggibilità dei tuoi documenti informatici, come previsto dall’art. 44 del Codice dell’Amministrazione Digitale (CAD).\n\nIntegrazione con i tuoi sistemi\n\n DDocArchive si integra facilmente con i tuoi sistemi aziendali senza necessità di interventi tecnici complessi.\n\nFirma digitale e marca temporale\n\n Documenti archiviati con firma digitale e marca temporale, garantendo il pieno valore legale.\n\nAccesso e gestione semplificata\n\n Interfaccia web intuitiva che permette di visualizzare, cercare e monitorare i documenti archiviati.\n\nSistema certificato e sicuro\n\n La conservazione avviene in Cloud, con sistemi ridondati e in disaster recovery per 10 anni.\n\nConformità al RENTRI\n\n Soluzione progettata per soddisfare tutti i requisiti del RENTRI, assicurando una conservazione digitale a norma.\n\nDematerializzazione\n\n DDocArchive dematerializza l’intero processo documentale."
      },
      {
        "heading": "Efficienza Operativa",
        "body": "Riduci i tempi di gestione e semplifica i processi grazie all’automazione e all’integrazione dei sistemi.​"
      },
      {
        "heading": "Sicurezza e Conformità",
        "body": "Assicura che tutti i documenti siano gestiti in conformità alle normative, evitando sanzioni e garantendo la protezione dei dati sensibili.​"
      },
      {
        "heading": "Scalabilità",
        "body": "La soluzione si adatta alle esigenze crescenti del tuo business, supportando volumi elevati di documentazione senza compromettere le prestazioni.\n\nSarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata-amministratori-condominio/": {
    "title": "DDocSign / Firma elettronica per amministratori di condominio",
    "kicker": "Servizi",
    "lead": "Soluzione di firma elettronica avanzata pensata per amministratori di condominio.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "Gestire verbali, convocazioni e documenti condominiali può essere complesso e richiedere molto tempo.\n\nNoi di INAZ DDoc ci occupiamo dell’intero processo: dalla Firma Elettronica alla gestione, all’invio e alla Conservazione Digitale a Norma dei documenti, attraverso il nostro servizio DDocSign.\n\nUna soluzione pensata per semplificare il lavoro quotidiano degli amministratori di condominio, ridurre le attività manuali e gestire i documenti attraverso un processo digitale sicuro, tracciabile e con valore legale.\n\nLa Firma Elettronica permette di gestire la sottoscrizione dei documenti attraverso un processo completamente digitale, evitando numerosi passaggi legati alla stampa, alla firma manuale e alla successiva scansione.\n\nCon DDocSign, il processo utilizza un codice OTP (One Time Password) ricevuto su un dispositivo associato al firmatario precedentemente identificato.\n\nL’OTP è uno degli elementi utilizzati all’interno del processo di Firma Elettronica: la sottoscrizione viene associata al firmatario e al documento e vengono raccolte le relative evidenze.\n\nAl termine viene generato un dossier di firma associato al documento , che raccoglie le informazioni relative alle operazioni effettuate.\n\nLa Firma Elettronica ha valore legale : il Regolamento europeo eIDAS stabilisce che a una firma elettronica non possono essere negati effetti giuridici e ammissibilità come prova per il solo fatto di essere in formato elettronico. Il valore del documento informatico viene inoltre disciplinato dal Codice dell’Amministrazione Digitale in relazione alle caratteristiche del processo utilizzato.\n\nNon usare la firma elettronica avanzata può esporre l’amministratore a gravi rischi legali:\n\nConvocazioni non conformi = verbali nulli\n\nInvii via email ordinaria o firme non certificate possono rendere i verbali invalidi e facilmente impugnabili\n\nContenziosi e ricorsi\n\nLa mancata conformità aumenta le possibilità di contestazioni legali, con conseguenze economiche e procedurali per l’amministratore\n\nDisconoscimento delle firme\n\n La FES può essere contestata più facilmente, mettendo a rischio la legittimità delle assemblee\n\nGestione inefficiente e rischi operativi\n\nDocumenti manuali o non certificati possono causare errori, ritardi e complicazioni nella gestione condominiale.\n\nLa sentenza della Corte di Cassazione lo conferma: solo l’uso di strumenti certificati come la PEC o la FEA garantisce la validità legale delle convocazioni condominiali. Non rischiare: una convocazione non valida può comportare l’annullamento della delibera e responsabilità legali per l’amministratore.\n\nEliminazione dei ritardi nella firma dei documenti ufficiali\n\nRiduzione dei rischi legali dovuti a verbali e convocazioni non conformi\n\nAccesso sicuro e organizzato a tutti i documenti firmati.\n\nSemplificazione dei flussi di lavoro, liberando tempo per altre attività\n\nFirma elettronica avanzata dei documenti\n\nPresidente e Segretario possono firmare direttamente dal cellulare, in modo sicuro e conforme alla normativa.\n\nGestione e invio automatico\n\nTutti i documenti arrivano ai destinatari previsti senza alcuna azione da parte tua.\n\nArchiviazione digitale a norma\n\nConserviamo i tuoi documenti in modo sicuro, accessibile e certificato, garantendo integrità e validità nel tempo.\n\nSemplificazione del lavoro\n\nPiù tempo per le attività importanti, meno preoccupazioni per verbali e convocazioni\n\nSicurezza e protezione legale\n\nRiduzione dei rischi di contestazioni o ricorsi legali\n\nTrasparenza e accessibilità\n\nDocumenti sempre disponibili per te e per i condomini"
      },
      {
        "heading": "Compila il modulo qui sotto per essere ricontattato dal nostro team e scoprire come DDocSign può rendere più semplice, sicura e conforme la gestione dei tuoi documenti condominiali, eliminando i rischi legali delle convocazioni non conformi.",
        "body": "Nome e Cognome*\n\n Email professionale*\n\n Numero di telefono*\n\n Nome dello studio o società di amministrazione*"
      }
    ]
  },
  "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/": {
    "title": "DDocSign / Firma elettronica avanzata",
    "kicker": "Servizi",
    "lead": "Firma elettronica avanzata e firma elettronica semplice su documento informatico attraverso un codice OTP.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "DDocSign consente la Firma Elettronica sul documento informatico attraverso un codice OTP ricevuto su un dispositivo collegato al firmatario precedentemente identificato. Verrà a seguito generato un dossier di firma associato al documento. Il tutto sarà conservato a norma sul sistema di conservazione digitale DDocuments .\n\nIl documento informatico è definito dal Codice Amministrazione Digitale – CAD (Dlgs 82/05) come il documento elettronico che contiene la rappresentazione informatica di atti, fatti o dati giuridicamente rilevanti.\n\nUn documento informatico , ai sensi dell’art 2712 c.c., fa piena prova dei fatti e delle cose rappresentate se colui contro il quale sono prodotte non ne disconosce la conformità ai fatti ed alle cose medesime. In sede giudiziale il suo valore probatorio è liberamente valutabile in relazione alle caratteristiche di sicurezza, integrità ed immodificabilità.\n\nUna Firma Elettronica associa al documento informatico il requisito della paternità del contenuto, così che le cose ed i fatti ivi rappresentati saranno giuridicamente attribuibili al sottoscrittore.\n\nPer poter erogare una soluzione di FEA – Firma Elettronica Avanzata è richiesta l’osservanza delle disposizioni di cui al Titolo V, artt. 55-61, del DPCM 22 febbraio 2013.\n\nIl Soggetto Erogatore (Azienda che eroga il servizio di FEA) potrà utilizzare la soluzione solo per i rapporti con i propri utenti come ad esempio:"
      },
      {
        "heading": "i suoi clienti",
        "body": ""
      },
      {
        "heading": "i suoi fornitori",
        "body": ""
      },
      {
        "heading": "i suoi collaboratori",
        "body": "I principali requisiti operativi da rispettare per una FEA sono regolamentati dall’art. 56 del DPCM sono:"
      },
      {
        "heading": "l’identificazione del firmatario del documento",
        "body": ""
      },
      {
        "heading": "la connessione univoca della firma al firmatario",
        "body": ""
      },
      {
        "heading": "il controllo esclusivo del firmatario del sistema di generazione della firma",
        "body": ""
      },
      {
        "heading": "la possibilità di verificare che il documento informatico sottoscritto non abbia subito modifiche dopo l’apposizione della firma",
        "body": ""
      },
      {
        "heading": "la possibilità per il firmatario di ottenere evidenza di quanto sottoscritto",
        "body": ""
      },
      {
        "heading": "l’individuazione del soggetto erogatore",
        "body": ""
      },
      {
        "heading": "l’assenza di qualunque elemento nell’oggetto della sottoscrizione atto a modificarne gli atti, fatti o dati nello stesso rappresentati",
        "body": ""
      },
      {
        "heading": "la connessione univoca della firma al documento sottoscritto",
        "body": "N.B. Se non sono soddisfatti i predetti requisiti non è garantita la validità giuridica e l’efficacia probatoria di cui all’art. 20 comma 1-bis del CAD.\n\nSarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/ddocsign-firma-grafometrica/": {
    "title": "DDocSign / Firma grafometrica",
    "kicker": "Servizi",
    "lead": "DDocSign firma grafometrica è la piattaforma di firma grafometrica DDocuments, nata per supportare quotidianamente il cliente nella gestione dei processi e delle attività aziendali migliorando l’efficienza e riducendo i costi della carta.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "DDocSign firma grafometrica è la piattaforma di firma grafometrica DDocuments.\n\nDDocSign firma grafometrica è nata per supportare quotidianamente il cliente nella gestione dei sui processi ed attività aziendali,\n\nmigliorando efficienza e produttività, abbattendo drasticamente i costi di gestione dei documenti cartacei.\n\nLa firma grafometrica è una tecnologia impiegata nei processi di firma.\n\n Esistono tablet dotati di schermo e penna che, usati congiuntamente, permettono di rilevare i dati biometrici (velocità, pressione, inclinazione) e di apporre una firma elettronica ."
      },
      {
        "heading": "L'utente firma il documento pdf sul tablet",
        "body": ""
      },
      {
        "heading": "Il sistema rileva le caratteristiche comportamentali della firma stessa, come posizione (coordinate), ritmo, velocità e pressione",
        "body": ""
      },
      {
        "heading": "Viene poi visualizzata la firma autografa con i dati biometrici cifrati e generato un Hash in modo da garantire l'assoluta indissolubilità tra documento e firma",
        "body": "Il documento prodotto dall’azienda sarà visualizzabile sulla piattaforma DDocSign mediante integrazioni ERP con tecnologia API/Web Service e protocollo Https; in questo passaggio avverranno le seguenti azioni:"
      },
      {
        "heading": "Gestione/modifica “live” del documento",
        "body": ""
      },
      {
        "heading": "Firma grafometrica del documento",
        "body": "L’utilizzo di DDocSign garantisce la possibilità per l’operatore di avere un storico dei documenti sempre disponibile e in caso di passaggio/cambio gestionale di non dover cambiare nulla lato utente .\n\nTutti i documenti verranno conservati nell’ambiente integrato di conservazione digitale a norma DDocuments .\n\nSarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/ddocsign-soluzione-digitale-per-cmr-e-ddt/": {
    "title": "DDocSign / Soluzione digitale per CMR e DDT",
    "kicker": "Servizi",
    "lead": "Dichiarazione di ricevimento merce cessioni intra UE. La soluzione digitale e automatica per i tuoi documenti di trasporto.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "Ottimizza la gestione dei tuoi documenti di trasporto con Firma Elettronica Avanzata.\n\nSemplifica e digitalizza la gestione dei tuoi documenti di trasporto, sia nazionali che internazionali, con DDocSign di DDocuments.\n\nA partire dal 1° gennaio 2020, la normativa UE richiede una documentazione che attesti la ricezione della merce nelle cessioni intracomunitarie. Questa dichiarazione è fondamentale affinché una cessione di beni intracomunitaria possa essere fatturata come operazione “non imponibile” ex art. 41 DL 331/93. In mancanza di tale documentazione, la fattura dovrebbe essere emessa con IVA, pena una sanzione del 50% dell’IVA non applicata.\n\nIl Decreto Legislativo n. 87/2024 ha modificato l’art. 7, comma 1, del D.Lgs. n. 471/1997, prevedendo che chi effettua cessioni intracomunitarie di beni, qualora il bene sia trasportato in un altro Stato membro dal cessionario o da un terzo per suo conto e il bene non risulti pervenuto in detto Stato entro 90 giorni dalla consegna, incorre in una sanzione pari al 50% dell’IVA non applicata. Tuttavia, la sanzione non si applica se, entro i 30 giorni successivi, la fattura viene regolarizzata ed è eseguito il versamento dell’IVA.\n\nRisulta necessario quindi per le aziende dotarsi di un sistema digitale , robusto e automatico per garantire il rispetto della normativa e recuperare la dichiarazione di avvenuta ricezione merce da parte del destinatario.\n\nLe principali caratteristiche includono:​\n\nDigitalizzazione Completa\n\nConvertiamo le lettere di vettura cartacee in formato elettronico, garantendo autenticità, integrità e accessibilità dei documenti\n\nFirma Elettronica e Marca Temporale\n\nApplichiamo firme elettroniche e marche temporali alle lettere di vettura, assicurando validità legale e tracciabilità delle operazioni\n\nConservazione Digitale a Norma\n\nArchivia i documenti in formato digitale conforme alle normative vigenti, assicurando accessibilità e integrità nel tempo\n\nIntegrazione con i Sistemi Aziendali\n\nDDocSign si integra facilmente con i gestionali e ERP esistenti, creando un flusso documentale automatizzato e senza soluzione di continuità\n\nGestione Automatizzata delle Comunicazioni\n\nAutomatizza l’invio delle dichiarazioni di ricezione merce via email, allegando i documenti di trasporto necessari"
      },
      {
        "heading": "Riduzione dei Tempi di Processo",
        "body": "Accelerando le operazioni di firma e archiviazione, riducendo i tempi di gestione e aumentando la produttività"
      },
      {
        "heading": "Conformità Normativa",
        "body": "Assicura il rispetto delle normative nazionali e internazionali riguardanti la documentazione di cessione e ricezione merce"
      },
      {
        "heading": "Sicurezza e Affidabilità",
        "body": "Garantisce la protezione dei dati sensibili e l’integrità dei documenti attraverso sistemi di conservazione sicuri e certificati\n\nSarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/fatturazione-elettronica-sdi/": {
    "title": "DDocuments / Fatturazione elettronica SDI",
    "kicker": "Servizi",
    "lead": "Gestisci in modo integrato al tuo gestionale la fatturazione elettronica in invio e ricezione dal Sistema di Interscambio SDI.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "Con DDocuments puoi gestire in modo integrato al tuo gestionale la fatturazione elettronica sia in invio che in ricezione dal Sistema di Interscambio SDI .\n\nMediante il servizio DDocuments puoi effettuare:"
      },
      {
        "heading": "L’invio automatico della fattura di cortesia",
        "body": "Hai delle fatture elettroniche con esito di Mancata Consegna e vuoi che DDocuments recapiti in automatico la fattura di cortesia al tuo cliente? DDocuments inoltra e-mail automatiche allegando la tua fattura di cortesia in PDF con mittente e testo personalizzati ."
      },
      {
        "heading": "Personalizzazione della e-mail di ricezione dell’Ordine o della fattura passiva",
        "body": "Hai la possibilità che le e-mail automatiche che DDocuments invia a seguito della ricezione di una fattura o di un ordine NSO contengano nell’oggetto il nome del tuo fornitore e il numero della fattura!\n\n In allegato troverai anche la copia in pdf dell’ordine o della fattura ."
      },
      {
        "heading": "Deposito automatico delle e-fatture (xml) su cartella di rete",
        "body": "DDocuments può depositare una copia della fattura elettronica all’interno del tuo computer, potrai contabilizzare le fatture ricevute in maniera semplice e massiva."
      },
      {
        "heading": "Report di trasmissione personalizzati",
        "body": "Monitoraggio del flusso di fatturazione elettronica attraverso una reportistica settimanale/mensile"
      },
      {
        "heading": "Report e-mail fatture passive e ordini NSO ricevuti dalla Pubblica Amministrazione",
        "body": "Reportistica giornaliera, settimanale o mensile di tutte le fatture elettroniche ricevute e degli ordini NSO. DDocuments può inviare in automatico un file di report dettagliato con importi e scadenze. Riepiloga in un’unica e-mail tutto il tuo ciclo passivo e controlla il flusso di fatture in entrata.\n\nSarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/": {
    "title": "DDocMessage / Integrazione PEC al gestionale/ERP",
    "kicker": "Servizi",
    "lead": "Integra la PEC al tuo gestionale/ERP con massima performance.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "La posta  e lettronica certificata (PEC)  è una particolare casella e-mail che, come stabilito dal  DPR 11 febbraio 2005 n.68 , permette di  inviare e-mail con valore legale  identico ad una raccomandata con ricevuta di ritorno."
      },
      {
        "heading": "il mittente possessore di una casella PEC invia un messaggio ad un altro utente certificato",
        "body": ""
      },
      {
        "heading": "al messaggio viene applicata una firma elettronica che garantisce la provenienza e l’inalterabilità dello stesso e dei suoi allegati",
        "body": ""
      },
      {
        "heading": "il gestore PEC destinatario verifica la firma e consegna il messaggio al destinatario finale. Ritornerà al mittente una ricevuta di avvenuta consegna.",
        "body": "Qualora  una delle caselle coinvolte nella trasmissione non sia PEC, si perderebbe la  validità legale della trasmissione.\n\nIl sistema potrà fornire solo una parte delle funzionalità di certificazione previste.\n\nUna e-mail tradizionale non certificata, anche con inclusa ricevuta di ritorno, non sarà riconosciuta con la stessa validità legale.\n\nCome funziona la PEC"
      },
      {
        "heading": "Il servizio PEC DDocuments",
        "body": "DDocuments fornisce le caselle di posta certificata ai suoi clienti con la possibilità di:",
        "bullets": [
          "creare un dominio PEC personalizzato",
          "utilizzare la piattaforma delivery D-documents certificata (con incluse: inalterabilità del messaggio, certezza sulla data di consegna e ricezione, sicurezza dell’avvenuto recapito)",
          "inviare  PEC senza limiti",
          "integrazione diretta con il gestionale",
          "fornire al mittente garanzie davanti a possibili contestazioni relative a eventuali messaggi non ricevuti."
        ]
      },
      {
        "heading": "Modalità di invio PEC",
        "body": "Esistono due modalità per inviare una PEC con la piattaforma D-documents:\n\nTramite le API (Application Programming Interface), ogni gestionale potrà dialogare liberamente e senza alcun tipo di problema con la piattaforma D-documents.",
        "bullets": [
          "il partner crea i documenti e li carica sulla piattaforma",
          "il gestionale (ERP) del partner invia direttamente i documenti alla piattaforma."
        ]
      },
      {
        "heading": "Come interviene D-documents all’interno del processo di delivery PEC",
        "body": "Modalità 1: Invio PEC con D-documents\n\nModalità 2: Invio PEC con D-documents"
      },
      {
        "heading": "Gestione ricevute PEC D-documents",
        "body": "D-documents archivia le ricevute di avvenuta consegna assieme al messaggio PEC precedentemente inviato in modo semplice, completo e ordinato.\n\nGestione ricevute PEC D-documents"
      },
      {
        "heading": "Archiviazione PEC di altri Provider",
        "body": "DDocuments è in grado di interfacciarsi con gli altri provider di posta aumentando, attraverso l’apposizione di una marca temporale e l’archiviazione dei documenti trasmessi (come la PEC e le ricevute), la validità legale da 3 a 10 anni.\n\nIl partner potrà così visualizzare l’intera documentazione attraverso una ricerca all’interno della piattaforma D-documents in modo ordinato, rapido e preciso tramite i metadati prescelti oppure attraverso parole contenute all’interno del testo e-mail.\n\nArchiviazione PEC di altri Provider"
      },
      {
        "heading": "I vantaggi della gestione PEC D-documents",
        "body": "Sarai ricontattato entro 24h.",
        "bullets": [
          "Invio illimitato a illimitati indirizzi e-mail\n\nLa piattaforma D-documents offre la libertà di inviare tutte le e-mail PEC di cui hai bisogno, senza alcun limite di indirizzi o di tempo, come se fosse una casella di posta ordinaria.",
          "Piattaforma di delivery D-documents\n\nTramite la piattaforma di delivery puoi generare PEC automatiche a indirizzi prescelti, potendo così garantire un servizio ad alto valore aggiunto nella tua azienda.",
          "Piattaforma di archiviazione D-documents\n\nArchivia in modo ordinato e semplice tutte le PEC che invii e ricevi, assieme alla relativa conferma di lettura. Cerca e visualizza tutti i documenti che desideri in ogni momento, per la durata di 10 anni.",
          "Riduzione dei tempi e dei costi interni\n\nLa piattaforma D-Documents è studiata per semplificare il lavoro, automatizza tutte quelle procedure ripetitive presenti ogni giorno in azienda e consente la ricerca di tutti i documenti tramite i relativi metadati.",
          "Sicurezza e privacy per i tuoi documenti più importanti\n\nProteggi i tuoi account e i tuoi documenti dai pericoli della rete.\n\nD-documents profila, classifica e crittografa ogni accesso alla piattaforma, dando i permessi di visualizzazione dei documenti solo a chi è autorizzato.",
          "Zero risorse interne\n\nCon D-documents sono sufficienti le risorse che hai a disposizione nella tua azienda. Crea la soluzione su misura per te con un servizio ad hoc, guadagnando tempo per il tuo business."
        ]
      }
    ]
  },
  "/gestione-documenti-digitali/invio-email-integrazione-software-aziendali/": {
    "title": "DDocMessage / Invio email",
    "kicker": "Servizi",
    "lead": "Invio email con integrazione a software aziendali.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "Con DDocMessage soddisfi tutte le esigenze aziendali garantendo massimi risultati e affidabilità con notevoli riduzioni di costi.\n\nIl cliente, senza dover preventivamente modificare i suoi processi e documenti, inserisce questi ultimi su cartelle locali che vengono inviati alla piattaforma D-documents tramite diverse modalità di connessione (ftp, web services, curl, etc.) che poi adatterà per l’ invio e-mail .\n\nIl documento potrà essere inviato in allegato oppure scaricabile tramite un link . Al fine di aumentare le possibilità di consegna, DDocMessage fornirà tutte le specifiche del caso per ovviare alle problematiche legate agli antispam e antivirus e per dare la possibilità ai clienti di usare come mittente il proprio dominio, dando pertanto un’immagine altamente professionale.\n\nPer aumentare la sicurezza dei  documenti inviati via e-mail , DDocMessage può acquisire una firma digitale  da un Ente Certificatore e inserirla nei documenti in modo da garantire sia al cliente mittente che al ricevente la provenienza dell’e-mail e l’inalterabilità del messaggio e degli eventuali allegati.\n\nInoltre, vengono forniti report di trasmissione  che garantiscono la consegna o la mancata consegna dei documenti.\n\nTali informazioni, oltre ad essere visibili sul sito operativo di DDocMessage , potranno essere elaborate dalle applicazioni gestionali del cliente in modo che lo stato aggiornato dei documenti sia visibile anche su queste.\n\nL’invio delle email con DDocMessage genera numerosi vantaggi:"
      },
      {
        "heading": "hai la possibilità di gestire e incrementare il traffico e-mail senza problemi infrastrutturali",
        "body": ""
      },
      {
        "heading": "migliori la delivery per raggiungere un numero maggiore di destinatari",
        "body": ""
      },
      {
        "heading": "riduci le risorse IT per la gestione delle e-mail",
        "body": ""
      },
      {
        "heading": "hai la garanzia di una maggiore sicurezza delle comunicazioni e-mail",
        "body": ""
      },
      {
        "heading": "alleggerisci la mail server aziendale e incrementi la sua efficienza per gli usi interni",
        "body": ""
      },
      {
        "heading": "puoi personalizzare la comunicazione verso i destinatari",
        "body": ""
      },
      {
        "heading": "puoi inviare comunicazioni professionali con layout grafici accattivanti",
        "body": "Sarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/invio-posta-cartacea-e-fax/": {
    "title": "DDocMessage / Invio posta cartacea e FAX",
    "kicker": "Servizi",
    "lead": "Invio posta cartacea e FAX con un unico interlocutore.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "Con DDocMessage soddisfi tutte le esigenze aziendali garantendo massimi risultati e affidabilità con notevoli riduzioni di costi.\n\nCon DDocMessage , inviare posta cartacea e fax non è mai stato così semplice! Grazie al nostro servizio online, puoi spedire lettere, documenti e fax direttamente dal tuo computer, senza bisogno di stampanti, buste o code agli sportelli."
      },
      {
        "heading": "Posta Cartacea",
        "body": "Carica il tuo documento, scegli il destinatario e noi ci occupiamo della stampa e della spedizione"
      },
      {
        "heading": "Invio Fax",
        "body": "Invia fax online in pochi click, senza hardware o linee telefoniche dedicate"
      },
      {
        "heading": "Sicuro e Affidabile",
        "body": "I tuoi documenti sono protetti con elevati standard di sicurezza"
      },
      {
        "heading": "Risparmio di Tempo e Costi",
        "body": "Dimentica la burocrazia e le spese inutili!\n\nSarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/invio-sms/": {
    "title": "DDocMessage / Invio SMS",
    "kicker": "Servizi",
    "lead": "Invio SMS aziendali integrato ai tuoi sistemi.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "Con DDocMessage puoi inviare SMS con un servizio flessibile applicabile alle differenti categorie di mercato.\n\nCon DDocMessage puoi:"
      },
      {
        "heading": "personalizzare il “mittente”",
        "body": ""
      },
      {
        "heading": "creare SMS automatici di verifica dell’utente (ad esempio, l’utilizzo di un codice OTP – One Time Password)",
        "body": ""
      },
      {
        "heading": "inviare SMS per comunicazioni di tipo commerciale (modalità ad oggi tra le più originali e di certo impatto per il proprio cliente)",
        "body": ""
      },
      {
        "heading": "creare sondaggi eterogenei sia interni che esterni all’azienda con elaborazione dei dati (ad esempio, per rischi epidemiologici).",
        "body": "La gestione del plafond permette di gestire al meglio le proprie risorse evitando sforamenti del budget.\n\nIl  sistema DDocMessage è stato pensato e sviluppato per società che necessitano la  gestione dei messaggi con affidabilità assoluta . L’impianto tecnologico è stato arricchito con tutti quei componenti necessari per fornire un servizio in  Application Service Provider  e offrire gli strumenti essenziali per la manutenzione e la gestione.\n\nInoltre, il  servizio clienti  è a disposizione per indicare sempre la soluzione più idonea a gestire il bisogno del cliente.\n\nI vantaggi relativi al servizio di invio SMS con DDocMessage sono:"
      },
      {
        "heading": "utilizzo di carrier nazionali interfacciati direttamente al sistema tramite connessioni protette",
        "body": ""
      },
      {
        "heading": "conferma dell’invio del messaggio all’apparato mobile del ricevente",
        "body": ""
      },
      {
        "heading": "reportistica in formato Excel inviata direttamente all’indirizzo email dell’utente",
        "body": ""
      },
      {
        "heading": "possibilità di personalizzare il From (nome del mittente)",
        "body": ""
      },
      {
        "heading": "interfaccia utente da web",
        "body": ""
      },
      {
        "heading": "possibilità di interagire con applicazioni del cliente tramite lo sviluppo di progetti ad-hoc",
        "body": ""
      },
      {
        "heading": "invio immediato del messaggio per applicazioni time sensitive quali gestione OTP o FEA.",
        "body": "Le caratteristiche tecniche del servizio dell’infrastruttura SMS inoltre sono:"
      },
      {
        "heading": "disponibilità 24x7x365 attraverso evoluti sistemi di gestione e monitoraggio sia della rete che degli apparati hardware e delle applicazioni software",
        "body": ""
      },
      {
        "heading": "uptime del servizio del 99,9% del tempo (compresi giorni festivi ed eventuali lavori di manutenzione)",
        "body": ""
      },
      {
        "heading": "elevati livelli di sicurezza logica grazie all’utilizzo di tecnologie Firewall, Nagios e Antivirus",
        "body": ""
      },
      {
        "heading": "elevati livelli di sicurezza fisica, grazie a sistemi antintrusione e sorveglianza",
        "body": ""
      },
      {
        "heading": "sistema di alimentazione elettrica completamente ridondato, con sistemi UPS che garantiscono continuità a tutti i dispositivi",
        "body": ""
      },
      {
        "heading": "integrazione con la rete voce e dati tramite un vero e proprio POP direttamente connesso con la centrale di raccolta dell’operatore, avente come risultato l’eliminazione totale del rischio di ultimo miglio.",
        "body": "Sarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/nodo-smistamento-ordini-nso/": {
    "title": "DDocuments / Nodo Smistamento Ordini NSO",
    "kicker": "Servizi",
    "lead": "Ricevi e gestisci ordini tramite il Nodo Smistamento Ordini NSO.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "Con DDocuments puoi gestire in modo integrato al tuo gestionale la fatturazione elettronica sia in invio che in ricezione dal Sistema di Interscambio SDI e gestire ordini PA tramite il Nodo Smistamento Ordini NSO .\n\nMediante il servizio DDocuments puoi effettuare:"
      },
      {
        "heading": "L’invio automatico della fattura di cortesia",
        "body": "Hai delle fatture elettroniche con esito di Mancata Consegna e vuoi che DDocuments recapiti in automatico la fattura di cortesia al tuo cliente? DDocuments inoltra e-mail automatiche allegando la tua fattura di cortesia in PDF con mittente e testo personalizzati ."
      },
      {
        "heading": "Personalizzazione della e-mail di ricezione dell’Ordine o della fattura passiva",
        "body": "Hai la possibilità che le e-mail automatiche che DDocuments invia a seguito della ricezione di una fattura o di un ordine NSO contengano nell’oggetto il nome del tuo fornitore e il numero della fattura!\n\n In allegato troverai anche la copia in pdf dell’ordine o della fattura ."
      },
      {
        "heading": "Deposito automatico delle e-fatture (xml) su cartella di rete",
        "body": "DDocuments può depositare una copia della fattura elettronica all’interno del tuo computer, potrai contabilizzare le fatture ricevute in maniera semplice e massiva."
      },
      {
        "heading": "Report di trasmissione personalizzati",
        "body": "Monitoraggio del flusso di fatturazione elettronica attraverso una reportistica settimanale/mensile"
      },
      {
        "heading": "Report e-mail fatture passive e ordini NSO ricevuti dalla Pubblica Amministrazione",
        "body": "Reportistica giornaliera, settimanale o mensile di tutte le fatture elettroniche ricevute e degli ordini NSO. DDocuments può inviare in automatico un file di report dettagliato con importi e scadenze. Riepiloga in un’unica e-mail tutto il tuo ciclo passivo e controlla il flusso di fatture in entrata.\n\nSarai ricontattato entro 24h."
      }
    ]
  },
  "/gestione-documenti-digitali/servizi-telematici-entratel-automatizzati/": {
    "title": "DDocuments / Servizi Telematici Entratel",
    "kicker": "Servizi",
    "lead": "Servizi telematici Entratel automatizzati per professionisti e aziende.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "Servizi telematici Entratel automatizzati per professionisti e aziende."
      }
    ]
  },
  "/gestione-documenti-digitali/workflow-documentale-aziendale/": {
    "title": "DDocWorkflow",
    "kicker": "Servizi",
    "lead": "La piattaforma per il workflow documentale: modulare e integrabile con gestionali e dispositivi.",
    "showForm": true,
    "showRelated": true,
    "sections": [
      {
        "body": "La piattaforma è modulare e integrabile con ERP e dispositivi (mobile, tavolette grafometriche, tablet).\n\nOrganizzi il lavoro mediante un diagramma di flusso, garantendo la totale reperibilità delle informazioni e dei documenti inseriti a ogni livello aziendale.\n\nUn workflow è l’insieme di singole funzioni semplici ed eterogenee, regolate a mezzo di un diagramma di flusso , in grado di produrre output standard e immediatezza nella gestione di output non-standard. Questa definizione racchiude l’essenza del workflow stesso, ovvero, la capacità di automatizzare e controllare interi processi e elevate moli di dati , con l’impiego di poche e qualificate risorse umane.\n\nÈ possibile creare workflow in ambito delle risorse umane , contabile , finanziario , legale , sicurezza , qualità , magazzino , assistenza clienti …\n\nDDocWorkflow garantisce una gestione del workflow documentale evoluta soprattutto nei settori della pubblica amministrazione , industria manifatturiera , alimentare , automotive , sanitario , leasing , bancario.\n\nL’azienda finalmente converge nelle persone che ci lavorano, che siano presenti in azienda o a distanza."
      },
      {
        "heading": "Modulare",
        "body": "É componibile e personalizzabile in base a specifiche richieste del cliente."
      },
      {
        "heading": "Senza limiti",
        "body": "É disponibile un archivio illimitato per i documenti."
      },
      {
        "heading": "Sempre evoluta",
        "body": "É aggiornabile nel tempo seguendo le nuove necessità."
      },
      {
        "heading": "Senza pensieri",
        "body": "É totalmente modificabile."
      },
      {
        "heading": "Sicura",
        "body": "Utilizziamo esclusivamente gli standard più alti, per garantire serietà, sicurezza e protezione in linea con le più recenti normative."
      },
      {
        "heading": "Semplice",
        "body": "Semplifica, ordina e scadenza il lavoro dei collaboratori. Nessun imprevisto o disordine in azienda."
      },
      {
        "heading": "A prova di contagio",
        "body": "Dalla definizione del flusso su misura all’implementazione della soluzione. Possiamo fare tutto da remoto. Senza mai incontrarci&#8230;poi quando sarà possibile, ci troveremo e berremo un caffè insieme.\n\nDDocWorkflow è nativamente integrato con le soluzioni di fatturazione elettronica , gestione documentale e conservazione digitale a norma della piattaforma DDocuments la quale interagisce tramite modalità Web Services o condivisione cartelle con:"
      },
      {
        "heading": "Gestionali/ERP di vario genere (As400, SAP, Navision, etc.)",
        "body": ""
      },
      {
        "heading": "Programmi di elaborazione paghe",
        "body": ""
      },
      {
        "heading": "Programmi di gestione magazzino",
        "body": "Sarai ricontattato entro 24h."
      }
    ]
  },
  "/guida-uso-fatturazione-elettronica/": {
    "title": "Video tutorial",
    "kicker": "Tutorial",
    "lead": "Guide e video tutorial per utilizzare al meglio le piattaforme INAZ DDoc.",
    "showForm": false,
    "showRelated": false,
    "sections": [
      {
        "body": "I nostri tutorial rappresentano una guida pratica all’utilizzo della piattaforma D-documents."
      },
      {
        "heading": "Tutorial: “Configurazione accesso mediante autenticazione a due fattori”",
        "body": ""
      },
      {
        "heading": "Tutorial: “Ricercare documenti, fatture elettroniche e PEC conservati digitalmente a norma”",
        "body": ""
      },
      {
        "heading": "Tutorial: “Come accedere alla piattaforma D-documents”",
        "body": ""
      },
      {
        "heading": "Tutorial: “Come funziona D-documents: guida alla fatturazione elettronica”",
        "body": ""
      },
      {
        "heading": "Tutorial: “Come personalizzare email automatiche di ricezione di una fattura passiva”",
        "body": ""
      },
      {
        "heading": "Tutorial: “Come gestire fatture con notifiche di mancata consegna”",
        "body": ""
      },
      {
        "heading": "Tutorial: “Creare, modificare e inviare fatture elettroniche con l’app FEL19 di D-documents”",
        "body": ""
      },
      {
        "heading": "Tutorial: “Fattura elettronica: funzione gestito/non gestito”",
        "body": ""
      },
      {
        "heading": "Tutorial: “Fattura elettronica: come effettuare il controllo di sequenzialità”",
        "body": ""
      },
      {
        "heading": "INAZ DDoc &egrave; azienda qualificata AGID, associata ANORC e certificata ISO 9001:2015, ISO 27001:2022 e ISO 37001:2016 da BSI Group Italia srl",
        "body": "Politica Aziendale"
      }
    ]
  },
  "/notizie/": {
    "title": "Notizie",
    "kicker": "Aggiornamenti",
    "lead": "Ultime notizie e aggiornamenti da INAZ DDoc.",
    "showForm": false,
    "showRelated": false,
    "sections": [
      {
        "body": "INAZ DDoc Srl vi aggiorna costantemente su tutte le novità nel mondo della gestione documentale."
      },
      {
        "heading": "Notizie recenti",
        "body": "",
        "bullets": [
          "Hai delegato il RENTRI? Ecco cosa devi comunque controllare\n 29 Ottobre 2026",
          "Il condòmino dice di non aver ricevuto la convocazione: come tutelarsi?\n 28 Ottobre 2026",
          "Tracking pixel nelle email: cosa cambia dal 29 ottobre 2026?\n 28 Ottobre 2026",
          "Rifiuti prodotti presso il cliente: chi è responsabile della gestione?\n 9 Ottobre 2026",
          "Dal 16 settembre il FIR è diventato digitale: cosa è cambiato davvero?\n 8 Ottobre 2026",
          "Firma elettronica tramite OTP per amministratori condominiali: ha davvero valore legale?\n 7 Ottobre 2026",
          "Tracking pixel nelle e-mail: cosa cambia dal 29 ottobre 2026\n 17 Settembre 2026",
          "RENTRI: archiviare un documento non significa conservarlo a norma\n 27 Agosto 2026",
          "Firma Elettronica per convocazioni e verbali di assemblea: perché settembre è il momento giusto per semplificare il lavoro dello studio\n 27 Agosto 2026",
          "Sei fornitore della Grande Distribuzione Organizzata? Lo standard PEPPOL potrebbe riguardarti\n 27 Agosto 2026"
        ]
      },
      {
        "heading": "Cerca per categoria",
        "body": ""
      },
      {
        "heading": "Archivio notizie",
        "body": ""
      }
    ]
  },
  "/richiedi-info-ddocuments/": {
    "title": "Contatti",
    "kicker": "Parliamone",
    "lead": "Sarai ricontattato entro 24h. Ti rispondiamo dal lunedì al venerdì dalle 9:00 alle 18:00.",
    "showForm": true,
    "showRelated": false,
    "sections": [
      {
        "body": "Sarai ricontattato entro 24h. Ti rispondiamo dal lunedì al venerdì dalle 9:00 alle 18:00."
      }
    ]
  },
  "/webinar-ddocuments/": {
    "title": "Webinar",
    "kicker": "Eventi",
    "lead": "Partecipa ai webinar INAZ DDoc su normativa e digitalizzazione documentale.",
    "showForm": false,
    "showRelated": false,
    "sections": [
      {
        "heading": "I prossimi WEBINAR",
        "body": ""
      },
      {
        "heading": "Rivedi i nostri WEBINAR",
        "body": ""
      },
      {
        "heading": "ACCEDI",
        "body": ""
      },
      {
        "heading": "15 ottobre 2025 - ore 11:00",
        "body": ""
      },
      {
        "heading": "ACCEDI",
        "body": ""
      },
      {
        "heading": "16 aprile 2025 - ore 11:00",
        "body": ""
      },
      {
        "heading": "ACCEDI",
        "body": ""
      },
      {
        "heading": "21 novembre 2024 - ore 11:00",
        "body": ""
      },
      {
        "heading": "ACCEDI",
        "body": ""
      },
      {
        "heading": "15 maggio 2024 - ore 11:00",
        "body": ""
      },
      {
        "heading": "ACCEDI",
        "body": ""
      },
      {
        "heading": "14 maggio 2024 - ore 11:00",
        "body": ""
      },
      {
        "heading": "ACCEDI",
        "body": ""
      },
      {
        "heading": "19 ottobre 2023 - ore 11:00",
        "body": ""
      },
      {
        "heading": "ACCEDI",
        "body": ""
      },
      {
        "heading": "18 maggio 2023 - ore 11:00",
        "body": ""
      },
      {
        "heading": "Accedi",
        "body": ""
      },
      {
        "heading": "14 dicembre 2022 - ore 11:00",
        "body": ""
      },
      {
        "heading": "ACCEDI",
        "body": ""
      },
      {
        "heading": "9 giugno 2022 - ore 11:00",
        "body": ""
      }
    ]
  },
  "/iscriviti-alla-newsletter/": {
    "title": "Iscriviti alla newsletter",
    "kicker": "INAZ DDoc",
    "lead": "Ricevi aggiornamenti su normativa, webinar e novità sui servizi.",
    "showForm": false,
    "showRelated": false,
    "newsletterForm": true,
    "sections": []
  }
};

export const PAGE_PATHS = [
  "/come-funziona-d-documents/",
  "/ddocuments-srl/",
  "/gestione-documenti-digitali/",
  "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
  "/gestione-documenti-digitali/ddocarchive-adeguamento-rentri/",
  "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata-amministratori-condominio/",
  "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/",
  "/gestione-documenti-digitali/ddocsign-firma-grafometrica/",
  "/gestione-documenti-digitali/ddocsign-soluzione-digitale-per-cmr-e-ddt/",
  "/gestione-documenti-digitali/fatturazione-elettronica-sdi/",
  "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/",
  "/gestione-documenti-digitali/invio-email-integrazione-software-aziendali/",
  "/gestione-documenti-digitali/invio-posta-cartacea-e-fax/",
  "/gestione-documenti-digitali/invio-sms/",
  "/gestione-documenti-digitali/nodo-smistamento-ordini-nso/",
  "/gestione-documenti-digitali/servizi-telematici-entratel-automatizzati/",
  "/gestione-documenti-digitali/workflow-documentale-aziendale/",
  "/guida-uso-fatturazione-elettronica/",
  "/iscriviti-alla-newsletter/",
  "/notizie/",
  "/richiedi-info-ddocuments/",
  "/webinar-ddocuments/"
] as const;


