import { intro } from "../data/content.js";
import { Arrow } from "./Icons.jsx";

export default function Intro() {
  const words = intro.split(" ");
  return (
    <section className="intro" data-bg="cream" aria-label="About">
      <p className="intro__text">
        {words.map((w, i) => (
          <span key={i}>
            <span className="intro__w">{w}</span>{i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
      <a className="btn btn--brown" href="#journey">
        More about me <Arrow />
      </a>
    </section>
  );
}
