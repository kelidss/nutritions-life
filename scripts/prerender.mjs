// Pré-renderiza a página no build: coloca o HTML do site dentro de <div id="root">
// em dist/index.html, para buscadores e redes sociais lerem o conteúdo direto.
import { readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

// Durante o build não existe navegador: simula só o que a página lê ao montar.
const media = { matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} };
globalThis.window = { matchMedia: () => media, location: { search: "", pathname: "/", href: "https://nutritionslife.com.br/" } };

const ssrDir = resolve("dist-ssr");
const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);
const html = render();

const file = resolve("dist/index.html");
const template = await readFile(file, "utf8");
if (!template.includes('<div id="root"></div>')) throw new Error("Não achei <div id=\"root\"></div> em dist/index.html");
await writeFile(file, template.replace('<div id="root"></div>', `<div id="root">${html}</div>`));
await rm(ssrDir, { recursive: true, force: true });
console.log(`Pré-renderizado: ${(html.length / 1024).toFixed(0)} KB de HTML em dist/index.html`);
