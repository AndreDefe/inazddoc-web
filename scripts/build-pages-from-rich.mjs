import fs from "node:fs";

const rich = JSON.parse(fs.readFileSync("tmp/rich/pages.json", "utf8"));

/** Banner titles / leads aligned with live site */
const META = {
  "/gestione-documenti-digitali/": {
    bannerTitle: "Gestione documenti digitali",
    kicker: "Servizi",
    lead: "Scopri le soluzioni INAZ DDoc per firma, conservazione, fatturazione, messaggistica e workflow documentale.",
  },
  "/gestione-documenti-digitali/ddocsign-firma-grafometrica/": {
    bannerTitle: "DDocSign / Firma grafometrica",
    kicker: "Servizi",
    lead: "DDocSign firma grafometrica è la piattaforma di firma grafometrica DDocuments, nata per supportare quotidianamente il cliente nella gestione dei processi e delle attività aziendali migliorando l’efficienza e riducendo i costi della carta.",
  },
  "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/": {
    bannerTitle: "DDocSign / Firma elettronica avanzata",
    kicker: "Servizi",
    lead: "Firma elettronica avanzata e firma elettronica semplice su documento informatico attraverso un codice OTP.",
  },
  "/gestione-documenti-digitali/ddocsign-soluzione-digitale-per-cmr-e-ddt/": {
    bannerTitle: "DDocSign / Soluzione digitale per CMR e DDT",
    kicker: "Servizi",
    lead: "Dichiarazione di ricevimento merce cessioni intra UE. La soluzione digitale e automatica per i tuoi documenti di trasporto.",
  },
  "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata-amministratori-condominio/": {
    bannerTitle: "DDocSign / Firma elettronica per amministratori di condominio",
    kicker: "Servizi",
    lead: "Soluzione di firma elettronica avanzata pensata per amministratori di condominio.",
  },
  "/gestione-documenti-digitali/conservazione-digitale-a-norma/": {
    bannerTitle: "DDocArchive / Conservazione digitale a norma",
    kicker: "Servizi",
    lead: "Archivia e conserva digitalmente i documenti aziendali su un sistema certificato, affidabile e continuo.",
  },
  "/gestione-documenti-digitali/ddocarchive-adeguamento-rentri/": {
    bannerTitle: "DDocArchive / Adeguamento RENTRI",
    kicker: "Servizi",
    lead: "Adeguamento RENTRI con conservazione digitale a norma.",
  },
  "/gestione-documenti-digitali/workflow-documentale-aziendale/": {
    bannerTitle: "DDocWorkflow",
    kicker: "Servizi",
    lead: "La piattaforma per il workflow documentale: modulare e integrabile con gestionali e dispositivi.",
  },
  "/gestione-documenti-digitali/fatturazione-elettronica-sdi/": {
    bannerTitle: "DDocuments / Fatturazione elettronica SDI",
    kicker: "Servizi",
    lead: "Gestisci in modo integrato al tuo gestionale la fatturazione elettronica in invio e ricezione dal Sistema di Interscambio SDI.",
  },
  "/gestione-documenti-digitali/nodo-smistamento-ordini-nso/": {
    bannerTitle: "DDocuments / Nodo Smistamento Ordini NSO",
    kicker: "Servizi",
    lead: "Ricevi e gestisci ordini tramite il Nodo Smistamento Ordini NSO.",
  },
  "/gestione-documenti-digitali/servizi-telematici-entratel-automatizzati/": {
    bannerTitle: "DDocuments / Servizi Telematici Entratel",
    kicker: "Servizi",
    lead: "Servizi telematici Entratel automatizzati per professionisti e aziende.",
  },
  "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/": {
    bannerTitle: "DDocMessage / Integrazione PEC al gestionale/ERP",
    kicker: "Servizi",
    lead: "Integra la PEC al tuo gestionale/ERP con massima performance.",
  },
  "/gestione-documenti-digitali/invio-email-integrazione-software-aziendali/": {
    bannerTitle: "DDocMessage / Invio email",
    kicker: "Servizi",
    lead: "Invio email con integrazione a software aziendali.",
  },
  "/gestione-documenti-digitali/invio-sms/": {
    bannerTitle: "DDocMessage / Invio SMS",
    kicker: "Servizi",
    lead: "Invio SMS aziendali integrato ai tuoi sistemi.",
  },
  "/gestione-documenti-digitali/invio-posta-cartacea-e-fax/": {
    bannerTitle: "DDocMessage / Invio posta cartacea e FAX",
    kicker: "Servizi",
    lead: "Invio posta cartacea e FAX con un unico interlocutore.",
  },
  "/guida-uso-fatturazione-elettronica/": {
    bannerTitle: "Video tutorial",
    kicker: "Tutorial",
    lead: "Guide e video tutorial per utilizzare al meglio le piattaforme INAZ DDoc.",
  },
  "/come-funziona-d-documents/": {
    bannerTitle: "FAQ",
    kicker: "Tutorial",
    lead: "Domande. Risposte. Sciogli i tuoi dubbi sui servizi INAZ DDoc.",
  },
  "/webinar-ddocuments/": {
    bannerTitle: "Webinar",
    kicker: "Eventi",
    lead: "Partecipa ai webinar INAZ DDoc su normativa e digitalizzazione documentale.",
  },
  "/notizie/": {
    bannerTitle: "Notizie",
    kicker: "Aggiornamenti",
    lead: "Ultime notizie e aggiornamenti da INAZ DDoc.",
  },
  "/ddocuments-srl/": {
    bannerTitle: "Chi siamo",
    kicker: "Azienda",
    lead: "INAZ DDoc Srl: esperti da oltre trent’anni nella digitalizzazione documentale.",
  },
  "/richiedi-info-ddocuments/": {
    bannerTitle: "Contatti",
    kicker: "Parliamone",
    lead: "Sarai ricontattato entro 24h. Ti rispondiamo dal lunedì al venerdì dalle 9:00 alle 18:00.",
    showForm: true,
  },
  "/iscriviti-alla-newsletter/": {
    bannerTitle: "Iscriviti alla newsletter",
    kicker: "INAZ DDoc",
    lead: "Ricevi aggiornamenti su normativa, webinar e novità sui servizi.",
  },
};

const RELATED = [
  {
    label: "Firma grafometrica",
    path: "/gestione-documenti-digitali/ddocsign-firma-grafometrica/",
  },
  {
    label: "Firma elettronica avanzata",
    path: "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/",
  },
  {
    label: "Dichiarazione ricevimento merce Intra UE",
    path: "/gestione-documenti-digitali/ddocsign-soluzione-digitale-per-cmr-e-ddt/",
  },
  {
    label: "Conservazione digitale a norma",
    path: "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
  },
  {
    label: "Workflow documentale aziendale",
    path: "/gestione-documenti-digitali/workflow-documentale-aziendale/",
  },
  {
    label: "Fatturazione elettronica SDI",
    path: "/gestione-documenti-digitali/fatturazione-elettronica-sdi/",
  },
  {
    label: "Nodo smistamento ordini NSO",
    path: "/gestione-documenti-digitali/nodo-smistamento-ordini-nso/",
  },
  {
    label: "Servizi Telematici Entratel",
    path: "/gestione-documenti-digitali/servizi-telematici-entratel-automatizzati/",
  },
  {
    label: "Integrazione PEC al gestionale/ERP",
    path: "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/",
  },
  {
    label: "Invio email",
    path: "/gestione-documenti-digitali/invio-email-integrazione-software-aziendali/",
  },
  {
    label: "Invio SMS",
    path: "/gestione-documenti-digitali/invio-sms/",
  },
  {
    label: "Invio posta cartacea e FAX",
    path: "/gestione-documenti-digitali/invio-posta-cartacea-e-fax/",
  },
];

const pages = {};
for (const [route, data] of Object.entries(rich)) {
  const meta = META[route] || {
    bannerTitle: data.title || route,
    kicker: "INAZ DDoc",
    lead: "",
  };

  const isFaq = route.includes("come-funziona");
  const isService = route.includes("gestione-documenti-digitali");
  const isContact = route.includes("richiedi-info");

  pages[route] = {
    title: meta.bannerTitle,
    kicker: meta.kicker,
    lead: meta.lead,
    showForm: meta.showForm || isContact || isService,
    showRelated: isService,
    sections: isFaq
      ? (data.faqs || []).map((f) => ({ heading: f.q, body: f.a }))
      : (data.sections || [])
          .filter((s) => s.body || s.heading)
          .map((s) => ({
            heading: s.heading || undefined,
            body: s.body || "",
            bullets: s.bullets,
          })),
  };

  // fallback content
  if (!pages[route].sections.length) {
    pages[route].sections = [
      {
        body:
          meta.lead ||
          "Contattaci per ricevere maggiori informazioni su questo servizio INAZ DDoc.",
      },
    ];
  }
}

// ensure newsletter route exists
if (!pages["/iscriviti-alla-newsletter/"]) {
  pages["/iscriviti-alla-newsletter/"] = {
    title: META["/iscriviti-alla-newsletter/"].bannerTitle,
    kicker: "INAZ DDoc",
    lead: META["/iscriviti-alla-newsletter/"].lead,
    showForm: false,
    showRelated: false,
    sections: [{ body: META["/iscriviti-alla-newsletter/"].lead }],
  };
}

const paths = Object.keys(pages).sort();

const ts = `export type PageSection = {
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
  sections: PageSection[];
};

export const RELATED_SERVICES = ${JSON.stringify(RELATED, null, 2)} as const;

export const PAGES: Record<string, PageContent> = ${JSON.stringify(pages, null, 2)};

export const PAGE_PATHS = ${JSON.stringify(paths, null, 2)} as const;
`;

fs.writeFileSync("src/data/pages.ts", ts);
console.log("wrote", paths.length, "pages");
