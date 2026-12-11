// Bakes the rendered page into dist/index.html, so the content reads with scripting off.
import { readFileSync, writeFileSync, rmSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
const { render } = await import(new URL("../dist-ssr/entry-server.js", import.meta.url));
const html = readFileSync(new URL("index.html", dist), "utf8");
if (!html.includes("<!--app-->")) throw new Error("app placeholder missing from dist/index.html");
// The server build writes asset URLs from the site root; make them relative so they load under /portfolio/ and in previews.
const app = render().replaceAll('"/assets/', '"./assets/');
writeFileSync(new URL("index.html", dist), html.replace("<!--app-->", app));
rmSync(new URL("../dist-ssr/", import.meta.url), { recursive: true, force: true });
console.log("prerendered dist/index.html");
