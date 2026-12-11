// Precomputes the dotted globe's land points once, so the browser never runs point-in-polygon.
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";
import { geoContains } from "d3-geo";

const topo = JSON.parse(readFileSync(new URL("../node_modules/world-atlas/land-110m.json", import.meta.url)));
const land = feature(topo, topo.objects.land);
const step = 1.5;
const out = [];
for (let lat = -58; lat <= 82; lat += step) {
  const lonStep = step / Math.max(0.25, Math.cos((lat * Math.PI) / 180));
  for (let lon = -180; lon < 180; lon += lonStep) {
    if (geoContains(land, [lon, lat])) out.push(Math.round(lon * 10), Math.round(lat * 10));
  }
}
writeFileSync(new URL("../src/data/land-dots.json", import.meta.url), JSON.stringify(out));
console.log(`${out.length / 2} dots`);
