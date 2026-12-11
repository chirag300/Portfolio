import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, tokens, useCanvas, useInView, useLoop } from "../lib/hooks.js";

// A last-mile cold-chain run on a city grid. Two trucks carry the same load on the same plan:
// one keeps the plan, the other replans at every junction when streets get blocked.
const COLS = 9;
const ROWS = 6;
const STOPS = 6;
const JAM = 7; // a blocked street costs seven times its usual time
const EDGE_SECONDS = 0.5; // real seconds for one unit of street at full speed
const MINUTES = 4; // simulated minutes per unit of street

const rng = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const key = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
const col = (n) => n % COLS;
const row = (n) => Math.floor(n / COLS);

function makeCity(seed) {
  const r = rng(seed);
  const edges = new Map();
  const arterialRow = 2 + Math.floor(r() * 2);
  const arterialCol = 3 + Math.floor(r() * 3);
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++) {
      const n = y * COLS + x;
      if (x < COLS - 1) edges.set(key(n, n + 1), { a: n, b: n + 1, base: (y === arterialRow ? 0.6 : 0.85) + r() * 0.45, jam: false });
      if (y < ROWS - 1) edges.set(key(n, n + COLS), { a: n, b: n + COLS, base: (x === arterialCol ? 0.6 : 0.85) + r() * 0.45, jam: false });
    }
  const depot = 2 * COLS;
  const stops = [];
  while (stops.length < STOPS) {
    const n = Math.floor(r() * COLS * ROWS);
    if (n !== depot && col(n) > 1 && !stops.includes(n)) stops.push(n);
  }
  const lots = [];
  for (let y = 0; y < ROWS - 1; y++)
    for (let x = 0; x < COLS - 1; x++) {
      const k = 1 + Math.floor(r() * 3);
      for (let i = 0; i < k; i++) lots.push({ x, y, u: r() * 0.55, v: r() * 0.55, w: 0.2 + r() * 0.35, h: 0.2 + r() * 0.35 });
    }
  return { edges, depot, stops, lots, arterialRow, arterialCol };
}

const weight = (e, jams = true) => e.base * (jams && e.jam ? JAM : 1);

function neighbours(n) {
  const out = [];
  if (col(n) > 0) out.push(n - 1);
  if (col(n) < COLS - 1) out.push(n + 1);
  if (row(n) > 0) out.push(n - COLS);
  if (row(n) < ROWS - 1) out.push(n + COLS);
  return out;
}

function dijkstra(city, from, jams) {
  const N = COLS * ROWS;
  const dist = new Array(N).fill(Infinity);
  const prev = new Array(N).fill(-1);
  const done = new Array(N).fill(false);
  dist[from] = 0;
  for (let i = 0; i < N; i++) {
    let u = -1;
    for (let j = 0; j < N; j++) if (!done[j] && (u < 0 || dist[j] < dist[u])) u = j;
    if (u < 0 || dist[u] === Infinity) break;
    done[u] = true;
    for (const v of neighbours(u)) {
      const d = dist[u] + weight(city.edges.get(key(u, v)), jams);
      if (d < dist[v]) (dist[v] = d), (prev[v] = u);
    }
  }
  return { dist, prev };
}

const pathTo = (prev, to) => {
  const p = [];
  for (let n = to; n >= 0; n = prev[n]) p.unshift(n);
  return p;
};

/** Nearest-neighbour tour over shortest paths: the fixed plan both trucks start with. */
function planRoute(city, from, stops, jams) {
  let at = from;
  const left = [...stops];
  const route = [from];
  while (left.length) {
    const { dist, prev } = dijkstra(city, at, jams);
    left.sort((a, b) => dist[a] - dist[b]);
    const next = left.shift();
    route.push(...pathTo(prev, next).slice(1));
    at = next;
  }
  return route;
}

function makeTruck(city, adaptive) {
  const path = planRoute(city, city.depot, city.stops, false);
  const target = path.find((n) => city.stops.includes(n));
  return { adaptive, path, i: 0, t: 0, need: 0, fresh: 100, delivered: [], scores: [], done: false, clock: 0, target };
}

function enterEdge(city, tr) {
  const e = city.edges.get(key(tr.path[tr.i], tr.path[tr.i + 1]));
  tr.need = weight(e);
  tr.jammed = e.jam;
}

function replan(city, tr) {
  const at = tr.path[tr.i];
  const left = city.stops.filter((s) => !tr.delivered.includes(s));
  if (!left.length) return;
  const { dist, prev } = dijkstra(city, at, true);
  if (tr.target < 0 || !left.includes(tr.target)) tr.target = left.reduce((a, b) => (dist[b] < dist[a] ? b : a));
  tr.path = pathTo(prev, tr.target);
  tr.i = 0;
}

function arrive(city, tr) {
  const at = tr.path[tr.i];
  if (city.stops.includes(at) && !tr.delivered.includes(at)) {
    tr.delivered.push(at);
    tr.scores.push(tr.fresh);
    if (tr.adaptive) tr.target = -1;
  }
  if (tr.delivered.length === STOPS) return (tr.done = true);
  if (tr.adaptive) replan(city, tr);
  if (tr.i >= tr.path.length - 1) return (tr.done = true);
  enterEdge(city, tr);
}

function step(city, tr, dt) {
  if (tr.done) return;
  const units = dt / EDGE_SECONDS;
  tr.t += units;
  tr.clock += units;
  tr.fresh = Math.max(0, tr.fresh - units * (tr.jammed ? 1.3 : 0.32));
  while (!tr.done && tr.t >= tr.need) {
    tr.t -= tr.need;
    tr.i += 1;
    arrive(city, tr);
  }
}

const avg = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

export default function ColdChainSim() {
  const wrap = useRef(null);
  const visible = useInView(wrap);
  const sim = useRef(null);
  const auto = useRef(true);
  const [paused, setPaused] = useState(false);
  const [read, setRead] = useState(null);
  const lastRead = useRef(0);
  const restartAt = useRef(0);
  const seed = useRef(7);
  const colours = useRef(null);

  const [canvasRef, size] = useCanvas(() => {
    sim.current?.trucks.forEach((t) => (t.trail = []));
    draw();
  });

  const reset = (newSeed) => {
    if (newSeed) seed.current = newSeed;
    const city = makeCity(seed.current);
    const a = makeTruck(city, true);
    const s = makeTruck(city, false);
    enterEdge(city, a);
    enterEdge(city, s);
    sim.current = { city, trucks: [a, s], plan: [...s.path], demoJams: 0 };
    restartAt.current = 0;
    publish(true);
    draw();
  };

  useEffect(() => {
    colours.current = tokens(["paper", "paper-2", "paper-3", "ink", "ink-2", "muted", "rule", "rule-2", "accent", "accent-2"]);
    reset();
    if (prefersReducedMotion()) setPaused(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const publish = (force) => {
    const now = performance.now();
    if (!force && now - lastRead.current < 120) return;
    lastRead.current = now;
    const { trucks, city } = sim.current;
    const jams = [...city.edges.values()].filter((e) => e.jam).length;
    setRead({
      jams,
      rows: trucks.map((t) => ({
        name: t.adaptive ? "Adaptive" : "Fixed plan",
        n: t.delivered.length,
        min: Math.round(t.clock * MINUTES),
        fresh: t.scores.length ? Math.round(avg(t.scores)) : null,
        done: t.done,
      })),
    });
  };

  const geometry = () => {
    const { w, h } = size.current;
    const pad = Math.max(16, Math.min(w, h) * 0.06);
    const cw = (w - pad * 2) / (COLS - 1);
    const ch = (h - pad * 2) / (ROWS - 1);
    return { pad, cw, ch, pt: (n) => [pad + col(n) * cw, pad + row(n) * ch] };
  };

  const truckXY = (tr, pt) => {
    const a = tr.path[Math.min(tr.i, tr.path.length - 1)];
    const b = tr.path[Math.min(tr.i + 1, tr.path.length - 1)];
    const [ax, ay] = pt(a);
    const [bx, by] = pt(b);
    const k = tr.done || !tr.need ? 0 : Math.min(1, tr.t / tr.need);
    return [ax + (bx - ax) * k, ay + (by - ay) * k, Math.atan2(by - ay, bx - ax)];
  };

  function draw() {
    const { ctx, w, h } = size.current;
    const S = sim.current;
    const C = colours.current;
    if (!ctx || !S || !C || !w) return;
    const { pad, cw, ch, pt } = geometry();
    const { city } = S;
    ctx.clearRect(0, 0, w, h);

    // City blocks and lots, square-cut in steps of the ground's blue.
    const street = Math.max(5, Math.min(cw, ch) * 0.12);
    for (let y = 0; y < ROWS - 1; y++)
      for (let x = 0; x < COLS - 1; x++) {
        const l = pad + x * cw + street + (x === city.arterialCol ? street * 0.4 : 0);
        const t = pad + y * ch + street + (y === city.arterialRow ? street * 0.4 : 0);
        const r = pad + (x + 1) * cw - street - (x + 1 === city.arterialCol ? street * 0.4 : 0);
        const b = pad + (y + 1) * ch - street - (y + 1 === city.arterialRow ? street * 0.4 : 0);
        ctx.fillStyle = C["paper-2"];
        ctx.fillRect(l, t, r - l, b - t);
      }
    ctx.fillStyle = C["paper-3"];
    for (const lot of city.lots) {
      const l = pad + lot.x * cw + street;
      const t = pad + lot.y * ch + street;
      const bw = cw - street * 2;
      const bh = ch - street * 2;
      ctx.fillRect(l + lot.u * bw, t + lot.v * bh, lot.w * bw * 0.8, lot.h * bh * 0.8);
    }

    // The fixed plan, dashed.
    ctx.save();
    ctx.setLineDash([3, 5]);
    ctx.strokeStyle = C["rule-2"];
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    S.plan.forEach((n, i) => {
      const [x, y] = pt(n);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    // Blocked streets: hatched across the street.
    for (const e of city.edges.values()) {
      if (!e.jam) continue;
      const [ax, ay] = pt(e.a);
      const [bx, by] = pt(e.b);
      const len = Math.hypot(bx - ax, by - ay);
      const nx = -(by - ay) / len;
      const ny = (bx - ax) / len;
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let s = 0.25; s <= 0.75; s += 0.083) {
        const x = ax + (bx - ax) * s;
        const y = ay + (by - ay) * s;
        ctx.moveTo(x - nx * street * 0.8, y - ny * street * 0.8);
        ctx.lineTo(x + nx * street * 0.8, y + ny * street * 0.8);
      }
      ctx.stroke();
    }

    // Trails of the path already driven.
    S.trucks.forEach((tr) => {
      if (!tr.trail) return;
      ctx.strokeStyle = tr.adaptive ? C.accent : C["ink-2"];
      ctx.globalAlpha = tr.adaptive ? 0.9 : 0.45;
      ctx.lineWidth = tr.adaptive ? 2 : 1.5;
      ctx.beginPath();
      tr.trail.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    // Depot and stops.
    const [dx, dy] = pt(city.depot);
    ctx.strokeStyle = C["accent-2"];
    ctx.lineWidth = 2;
    ctx.strokeRect(dx - 7, dy - 7, 14, 14);
    ctx.fillStyle = C.muted;
    ctx.font = `500 11px "Mona Sans Variable", system-ui, sans-serif`;
    ctx.fillText("Depot", dx - 7, dy + 22);
    const [A, F] = S.trucks;
    for (const s of city.stops) {
      const [x, y] = pt(s);
      ctx.fillStyle = C.paper;
      ctx.fillRect(x - 6, y - 6, 12, 12);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x - 6, y - 6, 12, 12);
      if (A.delivered.includes(s)) (ctx.fillStyle = C.accent), ctx.fillRect(x - 4, y - 4, 8, 8);
      if (F.delivered.includes(s)) (ctx.strokeStyle = C["ink-2"]), ctx.strokeRect(x - 9.5, y - 9.5, 19, 19);
    }

    // Trucks, offset to either side of the street so both stay visible.
    S.trucks.forEach((tr) => {
      const [x, y, ang] = truckXY(tr, pt);
      const off = tr.adaptive ? -4 : 4;
      ctx.save();
      ctx.translate(x - Math.sin(ang) * off, y + Math.cos(ang) * off);
      ctx.rotate(ang);
      if (tr.adaptive) {
        ctx.fillStyle = C.accent;
        ctx.fillRect(-8, -4.5, 16, 9);
      } else {
        ctx.strokeStyle = C["ink-2"];
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-7.5, -4, 15, 8);
      }
      ctx.restore();
    });
  }

  const tick = (dt, now) => {
    const S = sim.current;
    if (!S) return;
    const { pt } = geometry();
    if (restartAt.current) {
      if (now > restartAt.current && auto.current) reset(seed.current + 1);
      return;
    }
    for (const tr of S.trucks) {
      step(S.city, tr, dt);
      const [x, y] = truckXY(tr, pt);
      (tr.trail ||= [pt(S.city.depot)]).push([x, y]);
      if (tr.trail.length > 900) tr.trail.splice(1, 1);
    }
    // Left alone, the demo blocks two streets ahead of the fixed plan so the difference shows.
    const fixed = S.trucks[1];
    if (auto.current && S.demoJams < 2 && fixed.i >= (S.demoJams ? 9 : 3) && fixed.i + 2 < fixed.path.length) {
      blockAhead();
      S.demoJams += 1;
    }
    if (S.trucks.every((t) => t.done)) restartAt.current = now + 4500;
    publish();
    draw();
  };

  useLoop(visible && !paused, tick);

  const blockAhead = () => {
    const S = sim.current;
    const fixed = S.trucks[1];
    for (let k = fixed.i + 1; k < fixed.path.length - 1; k++) {
      const e = S.city.edges.get(key(fixed.path[k], fixed.path[k + 1]));
      if (!e.jam) {
        e.jam = true;
        break;
      }
    }
    publish(true);
    draw();
  };

  const onPointer = (ev) => {
    const S = sim.current;
    const r = ev.currentTarget.getBoundingClientRect();
    const px = ev.clientX - r.left;
    const py = ev.clientY - r.top;
    const { pt } = geometry();
    let best = null;
    let bestD = 16;
    for (const e of S.city.edges.values()) {
      const [ax, ay] = pt(e.a);
      const [bx, by] = pt(e.b);
      const L2 = (bx - ax) ** 2 + (by - ay) ** 2;
      const k = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / L2));
      const d = Math.hypot(px - (ax + (bx - ax) * k), py - (ay + (by - ay) * k));
      if (d < bestD) (bestD = d), (best = e);
    }
    if (!best) return;
    auto.current = false;
    best.jam = !best.jam;
    S.trucks.forEach((t) => t.adaptive && !t.done && (t.target = -1));
    publish(true);
    draw();
  };

  const finished = read?.rows.every((r) => r.done);
  const [ad, fx] = read?.rows || [];
  const gain = finished && ad.fresh != null && fx.fresh != null ? ad.fresh - fx.fresh : null;

  return (
    <figure className="sim" ref={wrap} aria-label="Cold-chain routing simulation">
      <div className="sim__head">
        <p className="sim__title">Cold chain, live</p>
        <p className="sim__status" aria-live="polite">
          {finished
            ? gain > 0
              ? `Done. Replanning kept ${gain} points more freshness.`
              : "Done. Block a street on the plan to see them part."
            : read?.jams
              ? `${read.jams} ${read.jams === 1 ? "street" : "streets"} blocked`
              : "On the planned route"}
        </p>
      </div>
      <canvas ref={canvasRef} className="sim__canvas" onPointerDown={onPointer} aria-hidden="true" />
      <table className="sim__read">
        <thead>
          <tr>
            <th scope="col">Truck</th>
            <th scope="col">Delivered</th>
            <th scope="col">Time</th>
            <th scope="col">Freshness</th>
          </tr>
        </thead>
        <tbody>
          {(read?.rows || [{ name: "Adaptive" }, { name: "Fixed plan" }]).map((r, i) => (
            <tr key={r.name}>
              <th scope="row">
                <span className={i ? "swatch swatch--fixed" : "swatch"} aria-hidden="true" />
                {r.name}
              </th>
              <td className="num">{r.n ?? 0} of {STOPS}</td>
              <td className="num">{r.min ?? 0} min</td>
              <td className="num">{r.fresh == null ? "Not yet" : `${r.fresh}%`}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sim__controls">
        <button type="button" className="btn btn--small" onClick={() => ((auto.current = false), blockAhead())}>
          Block a street ahead
        </button>
        <button type="button" className="btn btn--small" onClick={() => ((auto.current = false), reset(seed.current + 1), setPaused(false))}>
          New run
        </button>
        <button type="button" className="btn btn--small" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <figcaption className="sim__caption">
        Click any street to block it. Illustrative simulation of the idea in my thesis; measured results are further down.
      </figcaption>
    </figure>
  );
}
