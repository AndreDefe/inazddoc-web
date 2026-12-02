import { asset } from "@/lib/asset";
export const SERVICE_CARDS = [
  {
    logo: asset("/assets/logos/originals/light/ddocuments.png"),
    logoHeight: 56,
    title: "Fatturazione elettronica SDI e NSO",
    text: "Con DDocuments puoi gestire in modo integrato al tuo gestionale la fatturazione elettronica sia in invio che ricezione dal Sistema di Interscambio SDI e ricevere ordini tramite il Nodo Smistamento Ordini NSO.",
    href: "/gestione-documenti-digitali/fatturazione-elettronica-sdi/",
  },
  {
    logo: asset("/assets/logos/originals/light/ddocsign.png"),
    logoHeight: 42,
    title: "Firma elettronica avanzata",
    text: "Con la firma digitale, la firma grafometrica e la firma elettronica avanzata DDocSign potrai firmare tutti i tuoi documenti aziendali in modo elettronico e soddisfare i requisiti della forma scritta, senza replicare il documento su carta.",
    href: "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/",
  },
  {
    logo: asset("/assets/logos/originals/light/ddocworkflow.png"),
    logoHeight: 55,
    title: "Workflow documentale",
    text: "La nuova piattaforma per il workflow documentale: modulare e integrabile con gestionali e dispositivi.",
    href: "/gestione-documenti-digitali/workflow-documentale-aziendale/",
  },
  {
    logo: asset("/assets/logos/originals/light/ddocmessage.png"),
    logoHeight: 55,
    title: "Email, pec, sms e posta",
    text: "La piattaforma DDocMessage è l’unico interlocutore per tutti i servizi di posta, fax, sms, email e pec aziendali. Per ogni singolo servizio vengono garantiti massima performance nell’integrazione con i sistemi gestionali già in uso.",
    href: "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/",
  },
] as const;


export const FLOW_SERVICES = [
  {
    product: "DDocuments",
    logo: asset("/assets/logos/originals/light/ddocuments.png"),
    logoHeight: 48,
    title: "Fatturazione elettronica",
    text: "Invio e ricezione fatture SDI e ordini NSO, integrati al tuo gestionale.",
    href: "/gestione-documenti-digitali/fatturazione-elettronica-sdi/",
  },
  {
    product: "DDocSign",
    logo: asset("/assets/logos/originals/light/ddocsign.png"),
    logoHeight: 36,
    title: "Firma elettronica",
    text: "Firma digitale, grafometrica e FEA con pieno valore legale, senza carta.",
    href: "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/",
  },
  {
    product: "DDocWorkflow",
    logo: asset("/assets/logos/originals/light/ddocworkflow.png"),
    logoHeight: 46,
    title: "Workflow documentale",
    text: "Automatizza approvazioni e flussi documentali, collegati a gestionali e device.",
    href: "/gestione-documenti-digitali/workflow-documentale-aziendale/",
  },
  {
    product: "DDocMessage",
    logo: asset("/assets/logos/originals/light/ddocmessage.png"),
    logoHeight: 46,
    title: "Email, PEC, SMS e posta",
    text: "Un unico canale per comunicazioni aziendali tracciabili e integrate all’ERP.",
    href: "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/",
  },
  {
    product: "DDocManager",
    logo: asset("/assets/logos/originals/light/ddocmanager.png"),
    logoHeight: 46,
    title: "Conservazione a norma",
    text: "Archiviazione certificata dei documenti aziendali e fiscali, per 10 anni.",
    href: "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
  },
] as const;

export const HERO_SLIDES = [
  {
    audience: "Amministratori di condominio",
    title: "Documenti e firme per il condominio",
    text: "Mandati, delibere e comunicazioni digitali con valore legale: meno carta, più controllo.",
    href: "/gestione-documentale-per/amministratori-condominio/",
    image: asset("/assets/hero/hero-firma-elettronica.jpg"),
  },
  {
    audience: "Consulenti ambientali e gestori rifiuti",
    title: "Documenti pronti per il RENTRI",
    text: "Adeguamento, tracciabilità e conservazione a norma dei flussi documentali ambientali.",
    href: "/gestione-documentale-per/rentri/",
    image: asset("/assets/hero/hero-conservazione.jpg"),
  },
  {
    audience: "Logistica, CMR e DDT",
    title: "Ricevimento merce Intra UE digitale",
    text: "CMR, DDT e dichiarazione di ricevimento merce automatici, firmabili e conservabili.",
    href: "/gestione-documentale-per/cmr-ddt/",
    image: asset("/assets/hero/hero-cmr-ue.jpg"),
  },
  {
    audience: "Studi professionali",
    title: "Fatture, Entratel e conservazione",
    text: "Per commercialisti, consulenti del lavoro e CAF: flussi telematici e archivio a norma.",
    href: "/gestione-documenti-digitali/servizi-telematici-entratel-automatizzati/",
    image: asset("/assets/hero/hero-fatturazione.jpg"),
  },
  {
    audience: "Software house e partner",
    title: "Documentale integrato nel tuo software",
    text: "Piattaforme e API da incorporare in gestionali ed ERP, senza reinventare i processi.",
    href: "/gestione-documenti-digitali/workflow-documentale-aziendale/",
    image: asset("/assets/hero/hero-workflow.jpg"),
  },
  {
    audience: "Pubblica Amministrazione",
    title: "NSO, fatturazione e dematerializzazione",
    text: "Soluzioni documentali per la PA: ordini NSO, fatture e conservazione a norma.",
    href: "/gestione-documenti-digitali/nodo-smistamento-ordini-nso/",
    image: asset("/assets/hero/hero-fatturazione.jpg"),
  },
] as const;

export const STRENGTHS = [
  {
    icon: asset("/assets/icons/puzzle.svg"),
    title: "Integrazione col tuo gestionale",
    text: "Sistema che si integra e dialoga perfettamente con il tuo gestionale.",
  },
  {
    icon: asset("/assets/icons/pen-line.svg"),
    title: "Apposizione della firma digitale",
    text: "Gestione dell’apposizione della firma digitale dando pieno valore legale ai documenti.",
  },
  {
    icon: asset("/assets/icons/leaf.svg"),
    title: "Dematerializzazione",
    text: "Dematerializzazione dell’intero processo documentale.",
  },
  {
    icon: asset("/assets/icons/chart.svg"),
    title: "Reportistica",
    text: "Forniamo report completi e personalizzati a seconda delle necessità della tua azienda.",
  },
  {
    icon: asset("/assets/icons/cloud.svg"),
    title:
      "Conservazione digitale della documentazione aziendale e fiscale per 10 anni",
    text: "La conservazione dei documenti sarà in cloud, ridondata e in disaster recovery per 10 anni.",
  },
] as const;

export const CERTS = [
  { src: asset("/assets/certs/agid.png"), alt: "AGID", height: 40 },
  { src: asset("/assets/certs/iso9001.png"), alt: "ISO 9001", height: 52 },
  { src: asset("/assets/certs/iso27001.png"), alt: "ISO 27001", height: 52 },
  { src: asset("/assets/certs/iso37001.png"), alt: "ISO 37001", height: 52 },
  { src: asset("/assets/certs/anorc.png"), alt: "ANORC", height: 52 },
] as const;





