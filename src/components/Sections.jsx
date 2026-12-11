import { useEffect, useRef, useState } from "react";
import { courses, finding, papers, people, person, roles, venues } from "../data/content.js";
import { plates } from "./Plates.jsx";
import { prefersReducedMotion, tokens, useCanvas, useInView, useLoop } from "../lib/hooks.js";
import ColdChainSim from "./ColdChainSim.jsx";

export function Hero() {
  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero__text">
        <h1 id="hero-title" className="settle">{person.name}</h1>
        <p className="lead hero__line">{person.line}</p>
        <div className="actions">
          <a className="btn btn--primary" href="#contact">Get in touch</a>
          <a className="btn btn--secondary" href="#research">See the research</a>
        </div>
        <p className="hero__meta">{person.role}</p>
      </div>
      <ColdChainSim />
    </section>
  );
}

export function Finding() {
  const box = useRef(null);
  const seen = useInView(box);
  const [n, setN] = useState(Number(finding.value));
  const ran = useRef(false);
  useEffect(() => {
    if (!seen || ran.current || prefersReducedMotion()) return;
    ran.current = true;
    const end = Number(finding.value);
    const t0 = performance.now();
    let raf = 0;
    const f = (t) => {
      const k = Math.min(1, (t - t0) / 1200);
      setN(Math.round(end * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(f);
    };
    setN(0);
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [seen]);
  return (
    <section className="finding" aria-label="Headline result" ref={box}>
      <div className="container finding__grid">
        <p className="fig fig--xl num" aria-label={`${finding.value}${finding.unit}`}>
          {n}
          <span className="fig__unit">{finding.unit}</span>
        </p>
        <div className="finding__text" data-reveal>
          <p className="finding__claim">{finding.text}</p>
          <p className="finding__source">{finding.source}</p>
        </div>
      </div>
    </section>
  );
}

function useWide() {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const mq = matchMedia("(min-width: 60rem)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return wide;
}

function PaperDetail({ p }) {
  const Plate = plates[p.plate];
  return (
    <div className="paper-detail" key={p.id}>
      <Plate />
      <h3 className="paper-detail__title">{p.title}</h3>
      <p className="paper-detail__note">{p.venue}, {p.year}. {p.note}.</p>
      {p.links && (
        <p className="paper-detail__links">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}

export function Research() {
  const [active, setActive] = useState(0);
  const wide = useWide();
  return (
    <section id="research" className="research container" aria-labelledby="research-title">
      <div className="section-head" data-reveal>
        <h2 id="research-title">Research</h2>
        <p className="lead">Seven works from my CV. Each one has a live figure.</p>
      </div>
      <div className="research__grid">
        <ol className="papers">
          {papers.map((p, i) => (
            <li key={p.id} className="paper" data-active={i === active}>
              <button
                type="button"
                className="paper__row"
                aria-expanded={i === active}
                aria-controls={wide ? "paper-plate" : `paper-${p.id}`}
                onClick={() => setActive(i)}
                onPointerEnter={(e) => wide && e.pointerType === "mouse" && setActive(i)}
                onFocus={() => wide && setActive(i)}
              >
                <span className="paper__year num">{p.year}</span>
                <span className="paper__title">{p.short}</span>
              </button>
              {!wide && i === active && (
                <div id={`paper-${p.id}`} className="paper__inline">
                  <PaperDetail p={p} />
                </div>
              )}
            </li>
          ))}
        </ol>
        {wide && (
          <div className="research__plate" id="paper-plate" aria-live="polite">
            <PaperDetail p={papers[active]} />
          </div>
        )}
      </div>
    </section>
  );
}

/* Alert Labs: a telemetry trace with the anomaly model's flags and warning windows. */
function AnomalyFigure() {
  const box = useRef(null);
  const visible = useInView(box);
  const [still, setStill] = useState(false);
  const st = useRef({ v: [], flags: [], i: 0, drift: 0 });
  const colours = useRef(null);
  const [ref, size] = useCanvas(() => draw());
  useEffect(() => {
    colours.current = tokens(["ink", "ink-2", "muted", "rule", "rule-2", "accent", "paper-3"]);
    setStill(prefersReducedMotion());
    for (let i = 0; i < 160; i++) push();
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  function push() {
    const S = st.current;
    S.i += 1;
    const cycle = S.i % 220;
    S.drift = cycle > 150 ? (cycle - 150) / 70 : Math.max(0, S.drift - 0.05);
    const v = Math.sin(S.i * 0.18) * 0.12 + (Math.random() - 0.5) * 0.18 - S.drift * 0.9 + (Math.random() < 0.012 ? -0.6 : 0);
    S.v.push(v);
    S.flags.push(Math.abs(v) > 0.45);
    if (S.v.length > 160) S.v.shift(), S.flags.shift();
  }
  function draw() {
    const { ctx, w, h } = size.current;
    const C = colours.current;
    if (!ctx || !C) return;
    const S = st.current;
    ctx.clearRect(0, 0, w, h);
    const y = (v) => h / 2 - v * h * 0.45;
    const x = (i) => (i / 159) * w;
    S.flags.forEach((f, i) => {
      if (!f) return;
      ctx.fillStyle = C["paper-3"];
      ctx.fillRect(x(i) - 3, 0, 6, h);
    });
    ctx.strokeStyle = C.rule;
    ctx.setLineDash([2, 4]);
    ctx.beginPath();
    ctx.moveTo(0, y(-0.45));
    ctx.lineTo(w, y(-0.45));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = C["ink-2"];
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    S.v.forEach((v, i) => (i ? ctx.lineTo(x(i), y(v)) : ctx.moveTo(x(i), y(v))));
    ctx.stroke();
    ctx.fillStyle = C.accent;
    S.flags.forEach((f, i) => f && ctx.fillRect(x(i) - 2.5, y(S.v[i]) - 2.5, 5, 5));
  }
  const acc = useRef(0);
  useLoop(visible && !still, (dt) => {
    acc.current += dt;
    if (acc.current < 0.06) return;
    acc.current = 0;
    push();
    draw();
  });
  return (
    <figure className="anomaly" ref={box}>
      <canvas ref={ref} aria-hidden="true" />
      <figcaption>Illustrative telemetry, with flagged points marked.</figcaption>
    </figure>
  );
}

export function Roles() {
  return (
    <section id="roles" className="roles container" aria-labelledby="roles-title">
      <div className="section-head" data-reveal>
        <h2 id="roles-title">Industry</h2>
        <p className="lead">From analytics in India to applied research in Canada.</p>
      </div>
      <div className="ledger">
        {roles.map((r, i) => (
          <details key={r.company} name="roles" className="ledger__row" open={i === 0 ? true : undefined} data-confirm={r.confirm || undefined}>
            <summary className="ledger__head">
              <span className="ledger__years num">{r.years}</span>
              <span className="ledger__name">{r.company}</span>
              <span className="ledger__role">{r.role}</span>
              <span className="ledger__x" aria-hidden="true" />
            </summary>
            <div className="ledger__body">
              <div className="ledger__copy">
                {r.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
              {r.figure === "anomaly" && <AnomalyFigure />}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Teaching() {
  return (
    <section id="teaching" className="teaching" aria-labelledby="teaching-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="teaching-title">Teaching at Waterloo</h2>
          <p className="lead">Teaching assistant since September 2024: five course offerings with four professors.</p>
        </div>
        <ul className="courses">
          {courses.map((c, i) => (
            <li key={c.code + c.prof} className="course" style={{ "--i": i }}>
              <p className="course__code">{c.code}</p>
              <p className="course__title">{c.title}</p>
              <p className="course__meta">
                <span>Prof. {c.prof}</span>
                <span className="num">{c.year}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const ring = (items, rx, ry, offset) =>
  items.map((it, i) => {
    const a = offset + (i / items.length) * Math.PI * 2;
    return { ...it, x: 50 + Math.cos(a) * rx, y: 50 + Math.sin(a) * ry };
  });

export function People() {
  const [focus, setFocus] = useState(people[0].name);
  const [spin, setSpin] = useState(0);
  const [hold, setHold] = useState(false);
  const box = useRef(null);
  const visible = useInView(box);
  const [still, setStill] = useState(true);
  useEffect(() => setStill(prefersReducedMotion()), []);
  useLoop(visible && !still && !hold, (dt) => setSpin((s) => s + dt * 0.035));

  const inner = ring(people, 22, 27, -Math.PI / 2 + spin);
  const outer = ring(venues, 36, 43, -Math.PI / 2 + Math.PI / venues.length - spin * 0.6);
  const current = [...people, ...venues].find((p) => p.name === focus);

  return (
    <section id="people" className="people container" aria-labelledby="people-title">
      <div className="section-head" data-reveal>
        <h2 id="people-title">People and places</h2>
        <p className="lead">The supervisors, co-authors and professors behind the work, and where it was shown.</p>
      </div>
      <div className="people__grid">
        <div className="constellation" ref={box} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
          <svg className="constellation__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {[...inner, ...outer].map((n) => (
              <line key={n.name} x1="50" y1="50" x2={n.x} y2={n.y} data-on={n.name === focus} />
            ))}
          </svg>
          <span className="node node--self" style={{ "--x": 50, "--y": 50 }}>
            Chirag
          </span>
          {inner.map((n) => (
            <button
              key={n.name}
              type="button"
              className="node node--person"
              data-on={n.name === focus}
              style={{ "--x": n.x, "--y": n.y }}
              onPointerEnter={() => setFocus(n.name)}
              onFocus={() => setFocus(n.name)}
              onClick={() => setFocus(n.name)}
            >
              {n.name}
            </button>
          ))}
          {outer.map((n) => (
            <button
              key={n.name}
              type="button"
              className="node node--venue"
              data-on={n.name === focus}
              style={{ "--x": n.x, "--y": n.y }}
              onPointerEnter={() => setFocus(n.name)}
              onFocus={() => setFocus(n.name)}
              onClick={() => setFocus(n.name)}
            >
              {n.name}
            </button>
          ))}
        </div>
        <div className="people__side">
          <div className="person-card" aria-live="polite">
            <p className="person-card__name">{current.name}</p>
            <p className="person-card__rel">{current.relation || "Institution and venue"}</p>
            <p className="person-card__detail">{current.detail}</p>
          </div>
          {["Supervision", "Collaboration", "Teaching"].map((g) => (
            <div key={g} className="people__group">
              <p className="people__group-name">{g}</p>
              <ul>
                {people
                  .filter((p) => p.group === g)
                  .map((p) => (
                    <li key={p.name}>
                      <button type="button" className="people__link" data-on={p.name === focus} onClick={() => setFocus(p.name)} onPointerEnter={() => setFocus(p.name)}>
                        {p.name}
                      </button>
                      <span>{p.relation}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section id="contact" className="contact container" aria-labelledby="contact-title">
      <h2 id="contact-title" data-reveal>Let’s talk research.</h2>
      <p className="lead">Open to collaborations in optimization, reinforcement learning and applied AI.</p>
      <div className="contact__mail">
        <a className="contact__email" href={`mailto:${person.email}`}>{person.email}</a>
        <button type="button" className="btn btn--secondary btn--small" onClick={copy}>
          {copied ? "Copied" : "Copy address"}
        </button>
      </div>
      <ul className="contact__links">
        {person.links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__mark" aria-hidden="true">Chirag Seth</p>
        <div className="footer__row">
          <p>Waterloo, Ontario</p>
          <p>Every figure on this page comes from my papers, thesis or CV unless marked illustrative.</p>
        </div>
      </div>
    </footer>
  );
}
