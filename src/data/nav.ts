import { TARGETS } from "./targets";
import { asset } from "@/lib/asset";

export type NavChild = {
  label: string;
  path: string;
  logo?: string;
  children?: NavChild[];
};

export type NavItem = {
  label: string;
  path: string;
  mega?: boolean;
  children?: NavChild[];
};

export const NAV: NavItem[] = [
  { label: "HOME", path: "/" },
  {
    label: "GESTIONE DOCUMENTALE PER",
    path: "/gestione-documentale-per/",
    mega: true,
    children: TARGETS.map((t) => ({
      label: t.label,
      path: t.href,
      children: t.needs.map((n) => ({
        label: n.label,
        path: n.path,
      })),
    })),
  },
  {
    label: "PIATTAFORME",
    path: "/gestione-documenti-digitali/",
    mega: true,
    children: [
      {
        label: "DDocuments",
        path: "/gestione-documenti-digitali/fatturazione-elettronica-sdi/",
        logo: asset("/assets/logos/LogoINAZ_Ddocuments.png"),
        children: [
          {
            label: "DDocuments / Fatturazione elettronica SDI",
            path: "/gestione-documenti-digitali/fatturazione-elettronica-sdi/",
          },
          {
            label: "DDocuments / Nodo Smistamento Ordini NSO",
            path: "/gestione-documenti-digitali/nodo-smistamento-ordini-nso/",
          },
          {
            label:
              "DDocuments / Servizi Telematici Entratel Automatizzati per Professionisti e Aziende",
            path: "/gestione-documenti-digitali/servizi-telematici-entratel-automatizzati/",
          },
        ],
      },
      {
        label: "DDocSign",
        path: "/gestione-documenti-digitali/ddocsign-firma-grafometrica/",
        logo: asset("/assets/logos/INAZ_DDocSign.png"),
        children: [
          {
            label: "DDocSign / Firma Grafometrica",
            path: "/gestione-documenti-digitali/ddocsign-firma-grafometrica/",
          },
          {
            label: "DDocSign / Firma Elettronica Avanzata",
            path: "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata/",
          },
          {
            label: "DDocSign / Soluzione Digitale per CMR e DDT",
            path: "/gestione-documenti-digitali/ddocsign-soluzione-digitale-per-cmr-e-ddt/",
          },
          {
            label:
              "DDocSign / Firma Elettronica Avanzata per Amministratori di Condominio",
            path: "/gestione-documenti-digitali/ddocsign-firma-elettronica-avanzata-amministratori-condominio/",
          },
        ],
      },
      {
        label: "DDocArchive",
        path: "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
        logo: asset("/assets/logos/INAZ_DDocArchive.png"),
        children: [
          {
            label:
              "Conservazione digitale a norma, documenti aziendali, scritture contabili, PEC, ordini e RENTRI",
            path: "/gestione-documenti-digitali/conservazione-digitale-a-norma/",
          },
          {
            label: "DDocArchive / Adeguamento RENTRI",
            path: "/gestione-documenti-digitali/ddocarchive-adeguamento-rentri/",
          },
        ],
      },
      {
        label: "DDocWorkflow",
        path: "/gestione-documenti-digitali/workflow-documentale-aziendale/",
        logo: asset("/assets/logos/INAZ_DDocWorkflow.png"),
      },
      {
        label: "DDocMessage",
        path: "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/",
        logo: asset("/assets/logos/INAZ_DDocMessage.png"),
        children: [
          {
            label: "DDocMessage / Integrazione PEC al gestionale/ERP",
            path: "/gestione-documenti-digitali/integrazione-pec-gestionale-erp/",
          },
          {
            label: "DDocMessage / Invio email con integrazione a software aziendali",
            path: "/gestione-documenti-digitali/invio-email-integrazione-software-aziendali/",
          },
          {
            label: "DDocMessage / Invio SMS",
            path: "/gestione-documenti-digitali/invio-sms/",
          },
          {
            label: "DDocMessage / Invio posta cartacea e FAX",
            path: "/gestione-documenti-digitali/invio-posta-cartacea-e-fax/",
          },
        ],
      },
    ],
  },
  {
    label: "FORMAZIONE E RISORSE",
    path: "/formazione-e-risorse/",
    children: [
      {
        label: "Hub formazione",
        path: "/formazione-e-risorse/",
      },
      {
        label: "Video tutorial",
        path: "/guida-uso-fatturazione-elettronica/",
      },
      { label: "FAQ", path: "/come-funziona-d-documents/" },
      { label: "Webinar", path: "/webinar-ddocuments/" },
      { label: "Notizie", path: "/notizie/" },
    ],
  },
  { label: "CHI SIAMO", path: "/ddocuments-srl/" },
  { label: "CONTATTI", path: "/richiedi-info-ddocuments/" },
];

export const SOCIAL = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/ddocuments/",
    icon: "fa fa-facebook",
  },
  {
    label: "Twitter",
    href: "https://twitter.com/ddocumentssrl",
    icon: "fa fa-twitter",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/ddocuments-srl",
    icon: "fa fa-linkedin",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCxcigMwadQBZajShjWVNdgQ",
    icon: "fa fa-youtube",
  },
] as const;
