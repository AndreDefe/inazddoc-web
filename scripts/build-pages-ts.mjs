import fs from "node:fs";

const raw = JSON.parse(fs.readFileSync("tmp/pages-extract.json", "utf8"));

const skipExact = new Set([
  "HOME",
  "SERVIZI",
  "TUTORIAL",
  "WEBINAR",
  "NOTIZIE",
  "CHI SIAMO",
  "CONTATTI",
  "Login",
  "DDocuments",
  "DDocSign",
  "DDocArchive",
  "DDocWorkflow",
  "DDocMessage",
  "Video tutorial",
  "FAQ",
  "Politica Aziendale",
  "Privacy Policy",
  "Cookie Policy",
  "ultima modifica:",
  "Sciogli i tuoi dubbi",
  "Cerca e risolvi il tuo problema:",
  "Iscriviti alla newsletter",
  "helpdesk@ddocuments.it",
]);

function cleanLines(lines) {
  const out = [];
  const seen = new Set();
  for (const line of lines) {
    const t = line.replace(/\s+/g, " ").trim();
    if (!t || t.length < 8) continue;
    if (skipExact.has(t)) continue;
    if (/^\d{4}-\d{2}-\d{2}/.test(t)) continue;
    if (/^© /.test(t)) continue;
    if (/P\.IVA|Capitale sociale|Via Privata/.test(t)) continue;
    if (/menu-item|wp-|Share on|Tweet|Pin it/i.test(t)) continue;
    if (seen.has(t)) continue;
    seen.add(t);
    out.push(t);
  }
  return out;
}

function toPage(route, data) {
  const lines = cleanLines(data.lines);
  const title = (data.title || route).replace(/\.$/, "");
  // FAQ special
  if (route.includes("come-funziona")) {
    const faqs = [];
    for (let i = 0; i < lines.length - 1; i++) {
      const q = lines[i];
      const a = lines[i + 1];
      if (
        q.endsWith("?") &&
        a &&
        !a.endsWith("?") &&
        a.length > 20 &&
        !/Domande\. Risposte/.test(q)
      ) {
        faqs.push({ q, a });
        i++;
      }
    }
    return {
      title: "FAQ",
      kicker: "Tutorial",
      lead: "Domande. Risposte",
      sections: faqs.slice(0, 20).map(({ q, a }) => ({
        heading: q,
        body: a,
      })),
    };
  }

  const lead = lines.find((l) => l.length > 60 && l !== title) || "";
  const rest = lines.filter((l) => l !== title && l !== lead).slice(0, 12);
  const sections = [];
  if (lead) sections.push({ body: lead });
  // group remaining into paragraphs
  let buf = [];
  for (const l of rest) {
    if (l.length < 50 && !l.endsWith(".") && buf.length) {
      sections.push({ body: buf.join(" ") });
      buf = [];
      sections.push({ heading: l, body: "" });
    } else {
      buf.push(l);
    }
  }
  if (buf.length) sections.push({ body: buf.join("\n\n") });
  if (!sections.length) sections.push({ body: title });

  return {
    title,
    kicker: route.includes("gestione-documenti") ? "Servizi" : undefined,
    lead: undefined,
    sections: sections.filter((s) => s.body || s.heading).slice(0, 8),
  };
}

const pages = {};
for (const [route, data] of Object.entries(raw)) {
  pages[route] = toPage(route, data);
}

// newsletter stub
pages["/iscriviti-alla-newsletter/"] = {
  title: "Iscriviti alla newsletter",
  kicker: "INAZ DDoc",
  sections: [
    {
      body: "Iscriviti alla newsletter INAZ DDoc per ricevere aggiornamenti su normativa, webinar e novità sui servizi di gestione documentale.",
    },
  ],
};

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
  sections: PageSection[];
};

export const PAGES: Record<string, PageContent> = ${JSON.stringify(pages, null, 2)};

export const PAGE_PATHS = ${JSON.stringify(paths, null, 2)} as const;
`;

fs.writeFileSync("src/data/pages.ts", ts);
console.log("wrote pages.ts with", paths.length, "routes");
