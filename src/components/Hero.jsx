import { person } from "../data/content.js";
import { photos } from "../data/photos.js";
import Portrait from "./Portrait.jsx";

// 3D objects clustered around the portrait: aviation, AI, Canada, academia, energy.
// speed: vertical drift as the hero scrolls away (in viewport heights); drift: sideways push (in viewport widths).
const objects = [
  { name: "airplane", cls: "obj--plane", speed: -0.55, spin: -24, drift: -0.08 },
  { name: "brain", cls: "obj--brain", speed: -0.25, spin: 18, drift: -0.05 },
  { name: "maple-leaf", cls: "obj--maple", speed: -0.6, spin: 40, drift: 0.07 },
  { name: "graduation-cap", cls: "obj--cap", speed: -0.3, spin: -16, drift: 0.05 },
  { name: "high-voltage", cls: "obj--bolt", speed: -0.8, spin: 30, drift: 0.1 },
];

export default function Hero() {
  return (
    <section className="hero" id="top" data-bg="cream">
      <p className="hero__giant" aria-hidden="true" data-speed="-0.45">
        {[...person.first].map((ch, i) => (
          <span className="hero__ch" key={i}>{ch}</span>
        ))}
      </p>

      <figure className="hero__portrait" data-intro="portrait" data-speed="-0.12">
        <Portrait />
      </figure>

      {objects.map(({ name, cls, speed, spin, drift }, i) => (
        <span key={name} className={`obj ${cls}`} data-speed={speed} data-spin={spin} data-drift={drift} aria-hidden="true">
          <img src={photos[name]} alt="" width="256" height="256" style={{ "--d": `${i * -1.1}s` }} />
        </span>
      ))}

      <div className="hero__hello" data-intro="hello">
        <h1 className="hero__h1">
          <span className="hero__hi">Hello, I'm</span>
          <span className="hero__me">{person.name}</span>
        </h1>
        <p className="hero__tag">
          {person.tagline[0]}
          <br />
          {person.tagline[1]}
        </p>
      </div>

      <p className="hero__now" data-intro="hello">
        <span className="hero__dot" aria-hidden="true" />
        {person.now[0]}
        <br />
        {person.now[1]}
      </p>
    </section>
  );
}
