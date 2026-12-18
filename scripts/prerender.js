// Renders the React app to static HTML and injects it into dist/index.html,
// so search engines and social previews get the full page content without running JS.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distHtml = path.join(root, "dist", "index.html");
const ssrDir = path.join(root, "dist-ssr");
const entry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f));

const { render } = await import(pathToFileURL(path.join(ssrDir, entry)).href);
const appHtml = render();

const template = fs.readFileSync(distHtml, "utf8");
if (!template.includes("<!--app-html-->")) throw new Error("Placeholder <!--app-html--> not found in dist/index.html");
fs.writeFileSync(distHtml, template.replace("<!--app-html-->", appHtml));
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered ${(appHtml.length / 1024).toFixed(1)} KB of HTML into dist/index.html`);
