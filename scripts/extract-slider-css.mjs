import fs from "node:fs";

const html = fs.readFileSync("/tmp/ddoc-home.html", "utf8");
const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join("\n");

// Smart Slider heading / button rules
const rules = styles.match(/[^{}]+\{[^}]+\}/g) || [];
const interesting = rules.filter((r) =>
  /heading|button|n2-ss|background:\s*#c40526|opacity|font-size:\s*(1[89]|2[0-9]|3)/i.test(
    r,
  ),
);

fs.writeFileSync("tmp/slider-css-extract.css", interesting.join("\n\n"));
console.log("rules", interesting.length);
console.log(interesting.slice(0, 40).join("\n---\n").slice(0, 5000));
