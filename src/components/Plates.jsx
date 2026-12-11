import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, tokens, useCanvas, useInView, useLoop } from "../lib/hooks.js";

/* Each paper gets one live figure. Toy demos say so; measured numbers come from the paper. */

function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => setStill(prefersReducedMotion()), []);
  return still;
}

/* A real, tiny Q-learning agent learning to route around heat that spoils the load. */
export function DqnPlate() {
  const box = useRef(null);
  const visible = useInView(box);
  const still = useStill();
  const W = 8;
  const H = 5;
  const start = 2 * W;
  const goal = 2 * W + W - 1;
  const heat = new Set([2 * W + 3, 2 * W + 4, 1 * W + 3, 3 * W + 4, 1 * W + 4, 2 * W + 2]);
  const st = useRef(null);
  const [episode, setEpisode] = useState(0);
  const colours = useRef(null);
  const [ref, size] = useCanvas(() => draw());

  const fresh = () => ({ q: Array.from({ length: W * H }, () => [0, 0, 0, 0]), s: start, ep: 0, eps: 1, acc: 0 });
  useEffect(() => {
    colours.current = tokens(["paper", "paper-2", "paper-3", "ink", "ink-2", "muted", "rule", "accent", "accent-2"]);
    st.current = fresh();
    if (prefersReducedMotion()) for (let i = 0; i < 6000; i++) learn();
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const move = (s, a) => {
    const x = s % W;
    const y = Math.floor(s / W);
    if (a === 0 && y > 0) return s - W;
    if (a === 1 && x < W - 1) return s + 1;
    if (a === 2 && y < H - 1) return s + W;
    if (a === 3 && x > 0) return s - 1;
    return s;
  };

  function learn() {
    const S = st.current;
    const q = S.q[S.s];
    const a = Math.random() < S.eps ? Math.floor(Math.random() * 4) : q.indexOf(Math.max(...q));
    const n = move(S.s, a);
    const r = n === goal ? 1 : heat.has(n) ? -0.6 : -0.04;
    const target = n === goal ? r : r + 0.92 * Math.max(...S.q[n]);
    q[a] += 0.5 * (target - q[a]);
    S.s = n;
    if (n === goal) {
      S.s = start;
      S.ep += 1;
      S.eps = Math.max(0.05, S.eps * 0.97);
    }
  }

  function draw() {
    const { ctx, w, h } = size.current;
    const C = colours.current;
    const S = st.current;
    if (!ctx || !C || !S) return;
    ctx.clearRect(0, 0, w, h);
    const cell = Math.min(w / W, h / H);
    const ox = (w - cell * W) / 2;
    const oy = (h - cell * H) / 2;
    for (let s = 0; s < W * H; s++) {
      const x = ox + (s % W) * cell;
      const y = oy + Math.floor(s / W) * cell;
      const v = Math.max(...S.q[s]);
      ctx.fillStyle = heat.has(s) ? C["paper-3"] : C.paper;
      ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
      if (v > 0) {
        ctx.globalAlpha = Math.min(0.85, v * 0.9);
        ctx.fillStyle = C["accent-2"];
        ctx.fillRect(x + 1, y + 1, cell - 2, cell - 2);
        ctx.globalAlpha = 1;
      }
      if (heat.has(s)) {
        ctx.strokeStyle = C.muted;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let k = 0.2; k < 1; k += 0.2) {
          ctx.moveTo(x + cell * k, y + cell - 3);
          ctx.lineTo(x + cell * k + cell * 0.12, y + 3);
        }
        ctx.stroke();
      }
      if (s !== goal && v !== 0) {
        const a = S.q[s].indexOf(v);
        const cx = x + cell / 2;
        const cy = y + cell / 2;
        const d = cell * 0.18;
        const [dx, dy] = [[0, -1], [1, 0], [0, 1], [-1, 0]][a];
        ctx.strokeStyle = C["ink-2"];
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx - dx * d, cy - dy * d);
        ctx.lineTo(cx + dx * d, cy + dy * d);
        ctx.stroke();
        ctx.fillStyle = C["ink-2"];
        ctx.fillRect(cx + dx * d - 2, cy + dy * d - 2, 4, 4);
      }
    }
    const gx = ox + (goal % W) * cell;
    const gy = oy + Math.floor(goal / W) * cell;
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(gx + 5, gy + 5, cell - 10, cell - 10);
    const ax = ox + (S.s % W) * cell;
    const ay = oy + Math.floor(S.s / W) * cell;
    ctx.fillStyle = C.accent;
    ctx.fillRect(ax + cell * 0.3, ay + cell * 0.3, cell * 0.4, cell * 0.4);
  }

  const acc = useRef(0);
  useLoop(visible && !still, (dt) => {
    const S = st.current;
    if (!S) return;
    acc.current += dt;
    if (acc.current < 0.03) return;
    acc.current = 0;
    for (let i = 0; i < 6; i++) learn();
    if (S.ep > 260) st.current = fresh();
    setEpisode(st.current.ep);
    draw();
  });

  return (
    <div className="plate" ref={box}>
      <canvas ref={ref} className="plate__canvas" aria-hidden="true" />
      <p className="plate__legend">
        <span>Toy Q-learning agent, live</span>
        <span className="num">Episode {episode}</span>
      </p>
      <p className="plate__legend plate__legend--muted">Hatched cells are heat that spoils the load.</p>
    </div>
  );
}

/* CORS: the measured result, with the plan, sense, adapt loop the model runs on. */
export function AdaptivePlate() {
  const [stage, setStage] = useState(0);
  const still = useStill();
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setStage((s) => (s + 1) % 3), 1600);
    return () => clearInterval(id);
  }, [still]);
  const steps = [
    ["Plan", "Routes from forecast travel times"],
    ["Sense", "IoT readings of delay and temperature"],
    ["Adapt", "Re-optimize the next stage in transit"],
  ];
  return (
    <div className="plate plate--figure">
      <p className="fig">
        37<span className="fig__unit">%</span>
      </p>
      <p className="plate__claim">faster delivery than worst-case and stochastic optimization, with quality held.</p>
      <ol className="loop">
        {steps.map(([t, d], i) => (
          <li key={t} data-active={i === stage}>
            <span className="loop__t">{t}</span>
            <span className="loop__d">{d}</span>
            <span className="meter" aria-hidden="true">
              <span />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* Thesis: both headline numbers, each against the traditional models set to 100. */
export function ThesisPlate() {
  const box = useRef(null);
  const visible = useInView(box);
  const rows = [
    { label: "Average shelf life", base: 100, ours: 118, fig: "+18%" },
    { label: "Freshness deviation", base: 100, ours: 20, fig: "−80%" },
  ];
  return (
    <div className="plate plate--figure" ref={box} data-drawn={visible}>
      {rows.map((r) => (
        <div key={r.label} className="compare">
          <p className="compare__head">
            <span>{r.label}</span>
            <span className="fig fig--s">{r.fig}</span>
          </p>
          <div className="bar">
            <span className="bar__label">Traditional models</span>
            <span className="bar__track"><span className="bar__fill bar__fill--base" style={{ "--v": r.base / 120 }} /></span>
          </div>
          <div className="bar">
            <span className="bar__label">Adaptive model</span>
            <span className="bar__track"><span className="bar__fill" style={{ "--v": r.ours / 120 }} /></span>
          </div>
        </div>
      ))}
      <p className="plate__legend plate__legend--muted">Traditional models set to 100: the standard ways of planning under uncertainty.</p>
    </div>
  );
}

/* Text-to-SQL: the measured accuracies, and a question turning into a query. */
export function SqlPlate() {
  const examples = [
    ["How many singers do we have?", "SELECT count(*) FROM singer;"],
    ["Which stadiums hold more than 5000 people?", "SELECT name FROM stadium WHERE capacity > 5000;"],
  ];
  const [n, setN] = useState(0);
  const [typed, setTyped] = useState(examples[0][1]);
  const still = useStill();
  useEffect(() => {
    if (still) return;
    let i = 0;
    let ex = 0;
    let hold = 0;
    const id = setInterval(() => {
      const sql = examples[ex][1];
      if (i <= sql.length) setTyped(sql.slice(0, i++));
      else if (++hold > 30) {
        hold = 0;
        i = 0;
        ex = (ex + 1) % examples.length;
        setN(ex);
      }
    }, 45);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still]);
  const models = [
    ["T5-Small", 27.8],
    ["BART-Small", 23.98],
    ["GPT-2", 20.1],
  ];
  return (
    <div className="plate plate--figure">
      <div className="sql">
        <p className="sql__q">{examples[n][0]}</p>
        <p className="sql__a" aria-label={examples[n][1]}>
          <code>{typed}</code>
          <span className="sql__caret" aria-hidden="true" />
        </p>
      </div>
      <p className="plate__legend plate__legend--muted">Spider-style examples</p>
      <div className="models">
        {models.map(([m, v], i) => (
          <div key={m} className="bar">
            <span className="bar__label">{m}</span>
            <span className="bar__track"><span className={i ? "bar__fill bar__fill--base" : "bar__fill"} style={{ "--v": v / 30 }} /></span>
            <span className="bar__value num">{v}%</span>
          </div>
        ))}
      </div>
      <p className="plate__legend plate__legend--muted">Logical-form accuracy after fine-tuning, Spider test set.</p>
    </div>
  );
}

/* Smart Freight Centre: what the sensors in a produce load report, moving. */
export function SensorPlate() {
  const box = useRef(null);
  const visible = useInView(box);
  const still = useStill();
  const data = useRef({ t: [], h: [], phase: 0 });
  const [now, setNow] = useState({ t: 4.0, h: 90 });
  const colours = useRef(null);
  const [ref, size] = useCanvas(() => draw());
  useEffect(() => {
    colours.current = tokens(["ink", "ink-2", "muted", "rule", "rule-2", "accent", "paper-2"]);
    for (let i = 0; i < 120; i++) push();
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  function push() {
    const d = data.current;
    d.phase += 0.08;
    const spike = Math.max(0, Math.sin(d.phase * 0.21) - 0.86) * 28;
    d.t.push(4 + Math.sin(d.phase) * 0.35 + spike + (Math.random() - 0.5) * 0.25);
    d.h.push(90 + Math.cos(d.phase * 0.6) * 2.5 - spike * 0.6 + (Math.random() - 0.5));
    if (d.t.length > 120) d.t.shift(), d.h.shift();
  }
  function draw() {
    const { ctx, w, h } = size.current;
    const C = colours.current;
    if (!ctx || !C) return;
    const d = data.current;
    ctx.clearRect(0, 0, w, h);
    const y = (v, lo, hi) => h - 8 - ((v - lo) / (hi - lo)) * (h - 16);
    ctx.strokeStyle = C.rule;
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(0, y(6, 2, 10));
    ctx.lineTo(w, y(6, 2, 10));
    ctx.stroke();
    ctx.setLineDash([]);
    const line = (arr, lo, hi, colour, width) => {
      ctx.strokeStyle = colour;
      ctx.lineWidth = width;
      ctx.beginPath();
      arr.forEach((v, i) => {
        const x = (i / 119) * w;
        i ? ctx.lineTo(x, y(v, lo, hi)) : ctx.moveTo(x, y(v, lo, hi));
      });
      ctx.stroke();
    };
    line(d.h, 80, 100, C["rule-2"], 1.25);
    line(d.t, 2, 10, C.accent, 1.75);
    ctx.fillStyle = C.muted;
    ctx.font = `500 11px "Mona Sans Variable", system-ui, sans-serif`;
    ctx.fillText("6 °C threshold", 4, y(6, 2, 10) - 6);
  }
  const acc = useRef(0);
  useLoop(visible && !still, (dt) => {
    acc.current += dt;
    if (acc.current < 0.12) return;
    acc.current = 0;
    push();
    const d = data.current;
    setNow({ t: d.t[d.t.length - 1], h: d.h[d.h.length - 1] });
    draw();
  });
  return (
    <div className="plate" ref={box}>
      <div className="readouts">
        <p>
          <span className="readouts__k">Temperature</span>
          <span className="fig fig--s num">{now.t.toFixed(1)}<span className="fig__unit">°C</span></span>
        </p>
        <p>
          <span className="readouts__k">Humidity</span>
          <span className="fig fig--s num">{Math.round(now.h)}<span className="fig__unit">%</span></span>
        </p>
      </div>
      <canvas ref={ref} className="plate__canvas plate__canvas--short" aria-hidden="true" />
      <p className="plate__legend plate__legend--muted">Illustrative sensor feed from a refrigerated produce load.</p>
    </div>
  );
}

/* Eye tracking: events fire where the pupil's edge moves; the model predicts its centre. */
export function EyePlate() {
  const box = useRef(null);
  const visible = useInView(box);
  const still = useStill();
  const st = useRef({ t: 0, ev: [], px: 0, py: 0, ex: 0, ey: 0 });
  const colours = useRef(null);
  const [ref, size] = useCanvas(() => draw());
  useEffect(() => {
    colours.current = tokens(["ink", "ink-2", "muted", "rule", "rule-2", "accent", "paper-2"]);
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  function draw() {
    const { ctx, w, h } = size.current;
    const C = colours.current;
    if (!ctx || !C) return;
    const S = st.current;
    const cx = w / 2;
    const cy = h / 2;
    const rx = Math.min(w * 0.42, h * 0.95);
    const ry = Math.min(h * 0.36, rx * 0.5);
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = C["rule-2"];
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(cx - rx, cy);
    ctx.quadraticCurveTo(cx, cy - ry * 2, cx + rx, cy);
    ctx.quadraticCurveTo(cx, cy + ry * 2, cx - rx, cy);
    ctx.stroke();
    for (const e of S.ev) {
      ctx.globalAlpha = e.life;
      ctx.fillStyle = e.on ? C.ink : C.muted;
      ctx.fillRect(e.x - 1, e.y - 1, 2, 2);
    }
    ctx.globalAlpha = 1;
    const px = cx + S.px * rx * 0.55;
    const py = cy + S.py * ry * 0.5;
    ctx.strokeStyle = C.accent;
    ctx.lineWidth = 1.5;
    const ex = cx + S.ex * rx * 0.55;
    const ey = cy + S.ey * ry * 0.5;
    ctx.beginPath();
    ctx.moveTo(ex - 10, ey);
    ctx.lineTo(ex + 10, ey);
    ctx.moveTo(ex, ey - 10);
    ctx.lineTo(ex, ey + 10);
    ctx.stroke();
    ctx.strokeRect(ex - 5, ey - 5, 10, 10);
    S.lastPupil = [px, py, ry];
  }
  useLoop(visible && !still, (dt) => {
    const S = st.current;
    S.t += dt;
    const nx = Math.sin(S.t * 0.9) * 0.8 + Math.sin(S.t * 2.3) * 0.15;
    const ny = Math.cos(S.t * 0.7) * 0.6;
    const vx = nx - S.px;
    const vy = ny - S.py;
    S.px = nx;
    S.py = ny;
    S.ex += (S.px - S.ex) * Math.min(1, dt * 6);
    S.ey += (S.py - S.ey) * Math.min(1, dt * 6);
    const { w, h } = size.current;
    if (w && S.lastPupil) {
      const [px, py, ry] = S.lastPupil;
      const speed = Math.hypot(vx, vy) / Math.max(dt, 0.001);
      const n = Math.min(40, Math.round(speed * 14));
      const pr = ry * 0.55;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const lead = Math.cos(a) * vx + Math.sin(a) * vy > 0;
        S.ev.push({ x: px + Math.cos(a) * pr * (0.9 + Math.random() * 0.2), y: py + Math.sin(a) * pr * (0.9 + Math.random() * 0.2), life: 1, on: lead });
      }
    }
    S.ev = S.ev.filter((e) => (e.life -= dt * 2.2) > 0);
    draw();
  });
  return (
    <div className="plate" ref={box}>
      <div className="plate__split">
        <p className="fig">
          81<span className="fig__unit">%</span>
        </p>
        <p className="plate__claim">accuracy predicting the eye centre from event-camera input, with a CNN-LSTM.</p>
      </div>
      <canvas ref={ref} className="plate__canvas plate__canvas--short" aria-hidden="true" />
      <p className="plate__legend plate__legend--muted">Illustration: light and dark events at the moving pupil edge, crosshair on the predicted centre.</p>
    </div>
  );
}

/* Patent: the claimed system, as the alert travels through it. */
export function PatentPlate() {
  const units = ["Detection unit", "Confirmation unit", "Repository", "Cloud server", "User, alerted by missed call"];
  return (
    <div className="plate plate--figure">
      <ol className="flow">
        {units.map((u, i) => (
          <li key={u} style={{ "--i": i }}>
            <span className="flow__box">{u}</span>
          </li>
        ))}
      </ol>
      <p className="plate__legend plate__legend--muted">Units connected over a communication network, from the filed claims.</p>
    </div>
  );
}

export const plates = { dqn: DqnPlate, adaptive: AdaptivePlate, thesis: ThesisPlate, sql: SqlPlate, sensors: SensorPlate, eye: EyePlate, patent: PatentPlate };
