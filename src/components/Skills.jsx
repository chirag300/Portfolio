import { useState } from "react";
import { skills } from "../data/content.js";

const SHAPES = {
  circle: <circle cx="100" cy="100" r="22" />,
  square: <rect x="80" y="80" width="40" height="40" />,
  triangle: <path d="M100 76 124 118H76Z" />,
  diamond: <path d="M100 74 124 100 100 126 76 100Z" />,
};

// Spirograph rings: rotated ellipses stroked with the card's gradient, spinning slowly.
function RingArt({ id, shape, from, to }) {
  const n = 18;
  return (
    <svg className="rings" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id={`rg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={to} />
          <stop offset="1" stopColor={from} />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="86" fill={`url(#rg-${id})`} />
      <g className="rings__spin" fill="none" stroke="var(--color-white)" strokeOpacity="0.55" strokeWidth="0.7">
        {Array.from({ length: n }, (_, i) => (
          <ellipse key={i} cx="100" cy="100" rx="84" ry={34 + (i % 3) * 8} transform={`rotate(${(i * 180) / n} 100 100)`} />
        ))}
      </g>
      <g className="rings__cut">{SHAPES[shape]}</g>
    </svg>
  );
}

function SkillCard({ s, i }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="skill" style={{ "--from": s.from, "--to": s.to, "--tilt": `${i % 2 ? -4 : 4}deg` }} data-reveal>
      <button className="skill__card" type="button" aria-pressed={open} onClick={() => setOpen(!open)} data-cursor="Flip">
        <span className="skill__face skill__face--front">
          <span className="skill__art">
            <RingArt id={i} shape={s.art} from={s.from} to={s.to} />
          </span>
          <span className="skill__label">
            {s.title[0]}
            <br />
            {s.title[1]}
          </span>
        </span>
        <span className="skill__face skill__face--back">
          <span className="skill__back-title">{s.title.join(" ")}</span>
          <span className="skill__back-text">{s.back}</span>
          <span className="skill__tags">
            {s.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </span>
        </span>
      </button>
    </li>
  );
}

export default function Skills() {
  return (
    <section className="skills" data-bg="cream" aria-labelledby="skills-h">
      <h2 className="heading" id="skills-h" data-reveal>
        What I
        <br />
        Work On
      </h2>
      <ul className="skills__row">
        {skills.map((s, i) => (
          <SkillCard key={s.art} s={s} i={i} />
        ))}
      </ul>
    </section>
  );
}
