import { useState } from "react";
import { siSamsung, siByjus } from "simple-icons";
import { papers, posters, roles, courses } from "../data/content.js";
import { Arrow } from "./Icons.jsx";

const LOGOS = { Samsung: siSamsung, "Byju's": siByjus };

function Links({ links }) {
  if (!links?.length) return null;
  return (
    <span className="poster__links">
      {links.map((l) => (
        <a key={l.href} className="poster__link" href={l.href} target="_blank" rel="noreferrer">
          {l.label} <Arrow />
        </a>
      ))}
    </span>
  );
}

function Paper({ p }) {
  const art = posters[p.id];
  return (
    <article className="poster" style={{ "--from": art.from, "--to": art.to }}>
      <p className="poster__venue">
        {p.venue}, {p.year}
      </p>
      <p className="poster__big" aria-hidden="true">
        {art.big[0]}
        <br />
        {art.big[1]}
      </p>
      {art.stat && <p className="poster__stat">{art.stat}</p>}
      <div className="poster__foot">
        <h3 className="poster__title">{p.short}</h3>
        <Links links={p.links} />
      </div>
    </article>
  );
}

function Role({ r }) {
  const logo = LOGOS[r.icon];
  return (
    <article className="poster poster--solid" style={{ "--from": r.color, "--to": r.color }}>
      <p className="poster__venue">{r.years}</p>
      <p className="poster__big poster__big--logo">
        {logo ? (
          <svg viewBox="0 0 24 24" role="img" aria-label={r.company}><path d={logo.path} /></svg>
        ) : (
          r.company
        )}
      </p>
      <div className="poster__foot">
        <h3 className="poster__title">{r.role}</h3>
        <p className="poster__line">{r.lines[0]}</p>
      </div>
    </article>
  );
}

function Course({ c, i }) {
  const tones = [["#ff7b00", "#ffcc00"], ["#0a3cff", "#16c6ff"], ["#00b15d", "#16c6e0"], ["#ff2e93", "#ff6a3d"], ["#6a2cff", "#16c6ff"]];
  const [from, to] = tones[i % tones.length];
  return (
    <article className="poster" style={{ "--from": from, "--to": to }}>
      <p className="poster__venue">
        Teaching assistant, {c.year}
      </p>
      <p className="poster__big">{c.code}</p>
      <div className="poster__foot">
        <h3 className="poster__title">{c.title}</h3>
        <p className="poster__line">With {c.prof}. {c.did}.</p>
      </div>
    </article>
  );
}

const TABS = [
  { id: "pubs", label: "Publications", render: () => papers.map((p) => <Paper key={p.id} p={p} />) },
  { id: "industry", label: "Industry", render: () => roles.map((r) => <Role key={r.company} r={r} />) },
  { id: "teaching", label: "Teaching", render: () => courses.map((c, i) => <Course key={c.code + c.prof} c={c} i={i} />) },
];

export default function Work() {
  const [tab, setTab] = useState("pubs");
  const active = TABS.find((t) => t.id === tab);
  return (
    <section className="work" id="work" data-bg="white" aria-labelledby="work-h">
      <div className="work__marquee" aria-hidden="true">
        <span className="work__run">Research &amp; Industry &amp; Teaching</span>
      </div>
      <h2 className="sr-only" id="work-h">Research, industry and teaching</h2>
      <div className="tabs" role="tablist" aria-label="Show">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={t.id === tab}
            aria-controls="work-panel"
            className="tabs__pill"
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="work__grid" id="work-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab}>
        {active.render()}
      </div>
    </section>
  );
}
