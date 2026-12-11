import { talks } from "../data/content.js";
import Frame from "./Frame.jsx";

export default function Stage() {
  return (
    <section className="stage" data-bg="white" aria-labelledby="stage-h">
      <h2 className="sr-only" id="stage-h">On stage</h2>
      <p className="giant giant--pale stage__h" aria-hidden="true">
        On Stage
      </p>
      <ul className="stage__cards">
        {talks.map((t, i) => (
          <li key={t.id} className="talk" data-reveal style={{ "--i": i }}>
            <Frame id={`talk-${t.id}`} obj={t.obj} year={t.year} alt={t.title} tone={t.tone} sizes="(max-width: 700px) 80vw, 22vw" />
            <p className="talk__cap">
              <span className="talk__title">{t.title}</span>
              <span className="talk__meta">
                {t.place}, {t.year}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
