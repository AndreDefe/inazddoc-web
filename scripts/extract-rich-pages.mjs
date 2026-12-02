import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("tmp/pages");
const outDir = path.resolve("tmp/rich");
fs.mkdirSync(outDir, { recursive: true });

function decode(s) {
  return s
    .replace(/&#8211;/g, "–")
    .replace(/&#8217;/g, "’")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#038;/g, "&")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");
}

function stripTags(html) {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|h[1-6]|li|tr)>/gi, "\n")
      .replace(/<li[^>]*>/gi, "• ")
      .replace(/<[^>]+>/g, " ")
      .replace(/[ \t]+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .replace(/[ \t]{2,}/g, " ")
      .trim(),
  );
}

function fileToRoute(file) {
  return (
    "/" +
    file.replace(/\.html$/, "").replace(/_/g, "/").replace(/\/$/, "") +
    "/"
  );
}

const pages = {};
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".html"))) {
  const html = fs.readFileSync(path.join(dir, file), "utf8");
  const route = fileToRoute(file);

  const title =
    decode(
      html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, "") ||
        html.match(/<title>([^<]+)<\/title>/i)?.[1]?.replace(/\s*[–|-].*$/, "") ||
        "",
    ).trim();

  const banner =
    html.match(
      /site-banner[\s\S]*?background(?:-image)?:\s*url\(([^)]+)\)/i,
    )?.[1] ||
    html.match(
      /\.site-banner[\s\S]{0,200}url\((['"]?)([^)'"]+)\1\)/i,
    )?.[2] ||
    null;

  const bannerClean = banner
    ? banner.replace(/^['"]|['"]$/g, "").replace(/^\/\//, "https://")
    : null;

  // main content
  const contentMatch =
    html.match(
      /<div[^>]+class="[^"]*entry-content[^"]*"[^>]*>([\s\S]*?)<\/div>\s*(?:<\/article>|<\/div>\s*<footer)/i,
    ) ||
    html.match(
      /<div[^>]+class="[^"]*wpb_wrapper[^"]*"[^>]*>([\s\S]*?)<footer/i,
    );

  let bodyHtml = contentMatch?.[1] || "";
  // cut footer noise
  bodyHtml = bodyHtml.split(/<footer|site-footer|iubenda|Cialis/i)[0] || bodyHtml;

  // headings + paragraphs
  const sections = [];
  const blocks = [
    ...bodyHtml.matchAll(
      /<(h2|h3|h4)[^>]*>([\s\S]*?)<\/\1>|<(p)[^>]*>([\s\S]*?)<\/p>|<ul[^>]*>([\s\S]*?)<\/ul>/gi,
    ),
  ];

  let current = { heading: null, paragraphs: [], bullets: [] };
  const flush = () => {
    if (current.heading || current.paragraphs.length || current.bullets.length) {
      sections.push({
        heading: current.heading,
        body: current.paragraphs.join("\n\n"),
        bullets: current.bullets.length ? current.bullets : undefined,
      });
    }
    current = { heading: null, paragraphs: [], bullets: [] };
  };

  for (const m of blocks) {
    const tag = (m[1] || m[3] || "ul").toLowerCase();
    if (tag.startsWith("h")) {
      flush();
      current.heading = stripTags(m[2] || "").trim();
    } else if (tag === "p") {
      const t = stripTags(m[4] || "").trim();
      if (
        t &&
        t.length > 15 &&
        !/cookie|iubenda|Accetta tutto|Cialis|menu-item/i.test(t)
      ) {
        current.paragraphs.push(t);
      }
    } else {
      const items = [...(m[5] || "").matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map(
        (li) => stripTags(li[1]).trim(),
      );
      current.bullets.push(...items.filter(Boolean));
    }
  }
  flush();

  // images in content
  const images = [
    ...new Set(
      [...html.matchAll(/wp-content\/uploads\/[^"'\\\s>]+\.(?:png|jpe?g|webp|gif)/gi)].map(
        (m) => "https://www.d-documents.it/site2024/" + m[0].replace(/^\/+/, ""),
      ),
    ),
  ]
    .filter((u) => !/slider\/cache|LogoINAZ|iso|agid|anorc|favicon/i.test(u))
    .slice(0, 12);

  // FAQ accordion pairs on come-funziona
  const faqs = [];
  if (route.includes("come-funziona")) {
    const qa = stripTags(bodyHtml || html)
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    for (let i = 0; i < qa.length - 1; i++) {
      if (qa[i].endsWith("?") && qa[i + 1] && !qa[i + 1].endsWith("?")) {
        faqs.push({ q: qa[i], a: qa[i + 1] });
        i++;
      }
    }
  }

  pages[route] = {
    title,
    banner: bannerClean,
    images,
    sections: sections
      .filter((s) => (s.body && s.body.length > 20) || s.heading || s.bullets)
      .slice(0, 20),
    faqs: faqs.slice(0, 25),
  };
}

fs.writeFileSync(path.join(outDir, "pages.json"), JSON.stringify(pages, null, 2));
console.log("pages", Object.keys(pages).length);
for (const [r, p] of Object.entries(pages)) {
  console.log(r, "→", p.title, "sections", p.sections.length, "imgs", p.images.length);
}
