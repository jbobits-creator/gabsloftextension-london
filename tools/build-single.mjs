/**
 * Inlines index.html + its stylesheet + its script into one self-contained
 * page, for hosts that only accept a single file (and block external CSS).
 *
 *   node tools/build-single.mjs [outfile] [title]
 *
 * The title defaults to the page's own <title>. Override it for surfaces that
 * list the page by name alongside others, where the trailing role reads as
 * filler rather than as part of the name.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const out = resolve(root, process.argv[2] ?? "dist/matilda-bouciguez-english-tutor.html");

const [html, css, js] = await Promise.all([
  readFile(resolve(root, "index.html"), "utf8"),
  readFile(resolve(root, "assets/css/styles.css"), "utf8"),
  readFile(resolve(root, "assets/js/main.js"), "utf8"),
]);

const grab = (open, close) => {
  const start = html.indexOf(open);
  const end = html.indexOf(close, start);
  if (start === -1 || end === -1) throw new Error(`could not find ${open}…${close}`);
  return html.slice(start + open.length, end).trim();
};

const title = process.argv[3] ?? grab("<title>", "</title>");
const fonts = html.match(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/)[0];
const body = grab("<body>", "</body>")
  .replace(/<script src="assets\/js\/main\.js"><\/script>\s*$/, "")
  .trim();

// A published fragment: no doctype/html/head/body — the host supplies those.
const page = `<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${fonts}
<style>
${css}
</style>

${body}

<script>
${js}
</script>
`;

await mkdir(dirname(out), { recursive: true });
await writeFile(out, page, "utf8");
console.log(`wrote ${out} (${(page.length / 1024).toFixed(1)} KB)`);
