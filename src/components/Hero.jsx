import { person } from "../data/content.js";
import Portrait from "./Portrait.jsx";
import { Maple, Strawberry, Snowflake, Mortarboard } from "./Stickers.jsx";

const stickers = [
  { C: Maple, cls: "stk--maple", speed: -0.5, spin: 28 },
  { C: Strawberry, cls: "stk--berry", speed: -0.25, spin: -22 },
  { C: Snowflake, cls: "stk--snow", speed: -0.65, spin: 60 },
  { C: Mortarboard, cls: "stk--cap", speed: -0.35, spin: -18 },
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

      {stickers.map(({ C, cls, speed, spin }) => (
        <span key={cls} className={`stk ${cls}`} data-intro="sticker" data-speed={speed} data-spin={spin}>
          <C />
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
