import { asset } from "@/lib/asset";
export type TargetNeed = {
  label: string;
  solutionLabel: string;
  path: string;
};

export type Target = {
  slug: string;
  label: string;
  shortDescription: string;
  /** Landing dedicata o prima soluzione */
  href: string;
  /** Ha pagina landing verticale completa */
  featured?: boolean;
  needs: TargetNeed[];
  lead?: string;
  body?: string[];
};

export const TARGETS: Target[] = [
  {
    slug: "amministratori-condominio",
    label: "Amministratori di condominio",
    shortDescription:
      "Firma, conservazione e flussi documentali per assemblee, mandati e gestione condominiale.",
    href: "/gestione-documentale-per/amministratori-condominio/",
    featured: true,
    lead: "Digitalizza firme, mandati e documenti condominiali con valore legale e tracciabilità.",
    body: [
      "Gli amministratori di condominio gestiscono volumi alti di documenti e firme: assemblee, delibere, mandati, comunicazioni ai condòmini.",
      "Con le piattaforme INAZ DDoc riduci carta, tempi e rischi di non conformità, mantenendo processi semplici da usare ogni giorno.",
    ],
    needs: [
      {
        label: "Firma elettronica avanzata per mandati e delibere",
        solutionLabel: "DDocSign — Amministratori di condominio",
        path: "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata-amministratori-condominio/",
      },
      {
        label: "Firma grafometrica su tablet",
        solutionLabel: "DDocSign — Firma grafometrica",
        path: "/gestione-documenti-digitali/ddocsign-firma-grafometrica/",
      },
      {
        label: "Conservazione a norma della documentazione",
        solutionLabel: "DDocArchive — Conservazione digitale",
        path: "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
      },
      {
        label: "Invio PEC, email e comunicazioni",
        solutionLabel: "DDocMessage",
        path: "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/",
      },
    ],
  },
  {
    slug: "rentri",
    label: "Consulenti ambientali e gestori rifiuti",
    shortDescription:
      "Adeguamento RENTRI, conservazione e tracciabilità dei documenti ambientali.",
    href: "/gestione-documentale-per/rentri/",
    featured: true,
    lead: "Adegua i flussi documentali al RENTRI con conservazione a norma e integrazione operativa.",
    body: [
      "Consulenti ambientali e gestori rifiuti devono garantire tracciabilità, conservazione e conformità normativa sui documenti di gestione rifiuti.",
      "INAZ DDoc supporta l’adeguamento RENTRI e la conservazione digitale a norma, collegando i documenti ai processi già in uso.",
    ],
    needs: [
      {
        label: "Adeguamento documentale RENTRI",
        solutionLabel: "DDocArchive — Adeguamento RENTRI",
        path: "/gestione-documenti-digitali/ddocarchive-adeguamento-rentri/",
      },
      {
        label: "Conservazione digitale a norma",
        solutionLabel: "DDocArchive",
        path: "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
      },
      {
        label: "Firma e validazione dei documenti",
        solutionLabel: "DDocSign",
        path: "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/",
      },
    ],
  },
  {
    slug: "cmr-ddt",
    label: "CMR e DDT",
    shortDescription:
      "Dichiarazione di ricevimento merce e documenti di trasporto digitali Intra UE.",
    href: "/gestione-documentale-per/cmr-ddt/",
    featured: true,
    lead: "Automatizza CMR, DDT e dichiarazione di ricevimento merce per le cessioni Intra UE.",
    body: [
      "Logistica e manifattura hanno bisogno di documenti di trasporto digitali, firmabili e conservabili senza ostacolare le operazioni.",
      "La soluzione INAZ DDoc per CMR e DDT digitalizza il ciclo di dichiarazione di ricevimento merce con valore legale e tracciabilità.",
    ],
    needs: [
      {
        label: "Dichiarazione di ricevimento merce Intra UE",
        solutionLabel: "DDocSign — CMR e DDT",
        path: "/gestione-documenti-digitali/ddocsign-soluzione-digitale-per-cmr-e-ddt/",
      },
      {
        label: "Firma elettronica avanzata",
        solutionLabel: "DDocSign",
        path: "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/",
      },
      {
        label: "Conservazione a norma",
        solutionLabel: "DDocArchive",
        path: "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
      },
    ],
  },
  {
    slug: "studi-professionali",
    label: "Studi professionali",
    shortDescription:
      "Fatturazione, Entratel, conservazione e comunicazioni per commercialisti, consulenti e CAF.",
    href: "/gestione-documenti-digitali/servizi-telematici-entratel-automatizzati/",
    needs: [
      {
        label: "Servizi telematici Entratel automatizzati",
        solutionLabel: "DDocuments — Entratel",
        path: "/gestione-documenti-digitali/servizi-telematici-entratel-automatizzati/",
      },
      {
        label: "Fatturazione elettronica SDI",
        solutionLabel: "DDocuments",
        path: "/gestione-documenti-digitali/fatturazione-elettronica-sdi/",
      },
      {
        label: "Conservazione digitale a norma",
        solutionLabel: "DDocArchive",
        path: "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
      },
    ],
  },
  {
    slug: "software-house",
    label: "Software house e partner tecnologici",
    shortDescription:
      "Integrazione API e piattaforme documentali da incorporare nel tuo gestionale o ERP.",
    href: "/gestione-documenti-digitali/workflow-documentale-aziendale/",
    needs: [
      {
        label: "Workflow documentale integrabile",
        solutionLabel: "DDocWorkflow",
        path: "/gestione-documenti-digitali/workflow-documentale-aziendale/",
      },
      {
        label: "Integrazione PEC / messaggistica",
        solutionLabel: "DDocMessage",
        path: "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/",
      },
      {
        label: "Fatturazione e conservazione white-label",
        solutionLabel: "DDocuments / DDocArchive",
        path: "/gestione-documenti-digitali/fatturazione-elettronica-sdi/",
      },
    ],
  },
  {
    slug: "pubblica-amministrazione",
    label: "Pubblica Amministrazione",
    shortDescription:
      "NSO, fatturazione, conservazione e dematerializzazione per la PA.",
    href: "/gestione-documenti-digitali/nodo-smistamento-ordini-nso/",
    needs: [
      {
        label: "Nodo Smistamento Ordini NSO",
        solutionLabel: "DDocuments — NSO",
        path: "/gestione-documenti-digitali/nodo-smistamento-ordini-nso/",
      },
      {
        label: "Fatturazione elettronica",
        solutionLabel: "DDocuments",
        path: "/gestione-documenti-digitali/fatturazione-elettronica-sdi/",
      },
      {
        label: "Conservazione a norma",
        solutionLabel: "DDocArchive",
        path: "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
      },
    ],
  },
];

export function getTargetBySlug(slug: string) {
  return TARGETS.find((t) => t.slug === slug);
}

export const FEATURED_TARGETS = TARGETS.filter((t) => t.featured);

export const HOME_STATS = [
  { value: "30+", label: "anni di esperienza" },
  { value: "6", label: "piattaforme documentali" },
  { value: "10", label: "anni di conservazione a norma" },
  { value: "2020", label: "ingresso nel gruppo INAZ" },
] as const;

export const HOME_CLIENTS = [
  { name: "Cliente 1", src: asset("/assets/certs/agid.png") },
  { name: "Cliente 2", src: asset("/assets/certs/iso9001.png") },
  { name: "Cliente 3", src: asset("/assets/certs/iso27001.png") },
  { name: "Cliente 4", src: asset("/assets/certs/iso37001.png") },
  { name: "Cliente 5", src: asset("/assets/certs/anorc.png") },
] as const;

export const HOME_RESOURCES = [
  {
    label: "Webinar DDocLighthouse",
    description: "Sessioni live su normativa e piattaforme documentali.",
    path: "/webinar-ddocuments/",
  },
  {
    label: "Video tutorial",
    description: "Guide operative per usare i servizi INAZ DDoc.",
    path: "/guida-uso-fatturazione-elettronica/",
  },
  {
    label: "Notizie e aggiornamenti",
    description: "Novità normative e comunicazioni dal team.",
    path: "/notizie/",
  },
] as const;

export const FORMAZIONE_LINKS = [
  {
    label: "Aggiornamenti normativi e notizie",
    description: "Approfondimenti e novità sul mondo documentale.",
    path: "/notizie/",
  },
  {
    label: "Webinar DDocLighthouse",
    description: "Formazione live e on-demand con gli esperti INAZ DDoc.",
    path: "/webinar-ddocuments/",
  },
  {
    label: "Video tutorial",
    description: "Come usare fatturazione e piattaforme passo dopo passo.",
    path: "/guida-uso-fatturazione-elettronica/",
  },
  {
    label: "FAQ",
    description: "Risposte alle domande più frequenti sui servizi.",
    path: "/come-funziona-d-documents/",
  },
] as const;
