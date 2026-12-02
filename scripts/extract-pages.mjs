import fs from "node:fs";
import path from "node:path";

const dir = path.resolve("tmp/pages");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".html"));

function strip(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, "\n")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8217;/g, "’")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#038;/g, "&")
    .replace(/\n{2,}/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

const out = {};
for (const file of files) {
  const html = fs.readFileSync(path.join(dir, file), "utf8");
  const title =
    (html.match(/<title>([^<]+)<\/title>/i)?.[1] || "")
      .replace(/\s*[–|-].*$/, "")
      .replace(/&#8211;/g, "–")
      .trim();
  const h1 =
    html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1]?.replace(/<[^>]+>/g, "").trim() ||
    title;
  // content area heuristic
  const main =
    html.match(
      /<div[^>]+class="[^"]*site-content[^"]*"[^>]*>([\s\S]*?)<footer/i,
    )?.[1] ||
    html.match(/<article[^>]*>([\s\S]*?)<\/article>/i)?.[1] ||
    "";
  const text = strip(main || html)
    .split("\n")
    .map((l) => l.trim())
    .filter(
      (l) =>
        l &&
        l.length > 2 &&
        !/cialis|acquista online|cookie|iubenda|Accetta tutto|Rifiuta/i.test(l),
    );
  // rebuild path from filename
  const route =
    "/" +
    file
      .replace(/\.html$/, "")
      .replace(/_/g, "/")
      .replace(/\/$/, "") +
    "/";
  out[route] = {
    title: h1 || title,
    lines: text.slice(0, 80),
  };
}

fs.writeFileSync(
  path.resolve("tmp/pages-extract.json"),
  JSON.stringify(out, null, 2),
);
console.log("extracted", Object.keys(out).length, "pages");
