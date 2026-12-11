import { useEffect, useRef, useState } from "react";
import Globe from "./Globe.jsx";
import { chapters, places } from "../data/content.js";

const stops = chapters.map((c) => places[c.place]);

/** Pinned chapter: the track scrolls, the pane stays, the globe turns to each chapter's city. */
export default function Story() {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      if (span <= 0) return;
      const p = Math.min(0.999, Math.max(0, -r.top / span));
      setActive(Math.floor(p * chapters.length));
    };
    const onScroll = () => (raf ||= requestAnimationFrame(measure));
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const jump = (i) => {
    const el = track.current;
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + span * ((i + 0.5) / chapters.length), behavior: "smooth" });
  };

  return (
    <section id="story" className="story" aria-labelledby="story-title">
      <div className="container story__intro" data-reveal>
        <h2 id="story-title">From New Delhi to Waterloo</h2>
        <p className="lead">Seven years, five cities, one thread: making uncertain systems run well.</p>
      </div>
      <div className="story__track" ref={track} style={{ "--chapters": chapters.length }}>
        <div className="story__pin">
          <div className="container story__grid">
            <Globe stops={stops} active={active} label={stops[active].name} />
            <div className="story__text">
              <ol className="story__chapters">
                {chapters.map((ch, i) => (
                  <li key={i} className="chapter" data-active={i === active} aria-current={i === active ? "step" : undefined}>
                    <p className="chapter__when">
                      <span className="num">{ch.year}</span> <span>{places[ch.place].name}</span>
                    </p>
                    <h3 className="chapter__title">{ch.title}</h3>
                    <p className="chapter__text">{ch.text}</p>
                  </li>
                ))}
              </ol>
              <nav className="story__rail" aria-label="Chapters">
                {chapters.map((ch, i) => (
                  <button
                    key={i}
                    type="button"
                    className="story__tick"
                    data-active={i === active}
                    data-past={i < active}
                    onClick={() => jump(i)}
                    aria-label={`${ch.year}, ${ch.title}`}
                  >
                    <span className="story__tick-bar" aria-hidden="true" />
                  </button>
                ))}
              </nav>
              <p className="story__count num" aria-hidden="true">
                {active + 1} of {chapters.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
