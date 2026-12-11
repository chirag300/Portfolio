import { useEffect, useRef, useState } from "react";
import { geoDistance, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import dots from "../data/land-dots.json";
import { prefersReducedMotion, tokens, useCanvas, useInView, useLoop } from "../lib/hooks.js";

const LAND = [];
for (let i = 0; i < dots.length; i += 2) LAND.push([dots[i] / 10, dots[i + 1] / 10]);

const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;

/** A dotted globe that turns to each chapter's city and draws the route travelled so far. */
export default function Globe({ stops, active, label }) {
  const box = useRef(null);
  const visible = useInView(box);
  const state = useRef({ rot: null, arc: 1, lastActive: -1, pulse: 0 });
  const colours = useRef(null);
  const [still, setStill] = useState(false);
  const [canvasRef, size] = useCanvas(() => draw());

  useEffect(() => {
    colours.current = tokens(["paper", "paper-2", "ink", "ink-2", "muted", "rule", "rule-2", "accent"]);
    setStill(prefersReducedMotion());
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const s = state.current;
    if (s.lastActive !== active) {
      const prev = stops[s.lastActive];
      s.arc = prev && (prev.lon !== stops[active].lon || prev.lat !== stops[active].lat) ? 0 : 1;
      s.lastActive = active;
    }
    if (prefersReducedMotion()) {
      s.arc = 1;
      s.rot = target();
    }
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const target = () => {
    const p = stops[active];
    return [-p.lon, -p.lat * 0.7 + 8];
  };

  function draw() {
    const { ctx, w, h } = size.current;
    const C = colours.current;
    if (!ctx || !C || !w) return;
    const s = state.current;
    s.rot ||= target();
    const r = Math.min(w, h) * 0.46;
    const proj = geoOrthographic().scale(r).translate([w / 2, h / 2]).rotate(s.rot).clipAngle(90);
    const path = geoPath(proj, ctx);
    const centre = [-s.rot[0], -s.rot[1]];
    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = C["paper-2"];
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = C.muted;
    for (const p of LAND) {
      const d = geoDistance(p, centre);
      if (d > 1.52) continue;
      const [x, y] = proj(p);
      ctx.globalAlpha = 0.18 + 0.7 * Math.cos(d);
      ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8);
    }
    ctx.globalAlpha = 1;

    // The route so far: earlier legs in rule, the newest leg drawn in the signal colour.
    const seen = [];
    for (let i = 0; i <= active; i++) {
      const p = stops[i];
      if (!seen.length || seen[seen.length - 1] !== p) seen.push(p);
    }
    ctx.lineWidth = 1.25;
    for (let i = 1; i < seen.length; i++) {
      const a = [seen[i - 1].lon, seen[i - 1].lat];
      const b = [seen[i].lon, seen[i].lat];
      const last = i === seen.length - 1;
      const k = last ? s.arc : 1;
      const interp = geoInterpolate(a, b);
      const coords = [];
      for (let t = 0; t <= 1.0001; t += 0.02) coords.push(interp(Math.min(t, 1) * k));
      ctx.strokeStyle = last ? C.accent : C["rule-2"];
      ctx.beginPath();
      path({ type: "LineString", coordinates: coords });
      ctx.stroke();
      if (last && s.arc >= 1) {
        const q = interp(s.pulse);
        if (geoDistance(q, centre) < 1.5) {
          const [x, y] = proj(q);
          ctx.fillStyle = C.accent;
          ctx.fillRect(x - 2, y - 2, 4, 4);
        }
      }
    }

    const all = [...new Set(stops)];
    ctx.font = `500 12px "Mona Sans Variable", system-ui, sans-serif`;
    for (const p of all) {
      const ll = [p.lon, p.lat];
      if (geoDistance(ll, centre) > 1.5) continue;
      const [x, y] = proj(ll);
      const here = p === stops[active];
      const been = seen.includes(p);
      ctx.fillStyle = here ? C.accent : been ? C.ink : C["rule-2"];
      const m = here ? 9 : 6;
      ctx.fillRect(x - m / 2, y - m / 2, m, m);
      if (here) {
        ctx.strokeStyle = C.accent;
        ctx.lineWidth = 1;
        ctx.strokeRect(x - 9, y - 9, 18, 18);
        ctx.fillStyle = C.ink;
        ctx.fillText(label, x + 16, y + 4);
      }
    }

    ctx.strokeStyle = C.rule;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  useLoop(visible && !still, (dt) => {
    const s = state.current;
    if (!s.rot) return;
    const t = target();
    const k = 1 - Math.exp(-dt * 3.2);
    s.rot = [s.rot[0] + wrap(t[0] - s.rot[0]) * k, s.rot[1] + (t[1] - s.rot[1]) * k];
    if (s.arc < 1) s.arc = Math.min(1, s.arc + dt * 0.9);
    else s.pulse = (s.pulse + dt * 0.35) % 1;
    draw();
  });

  return (
    <div className="globe" ref={box}>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
