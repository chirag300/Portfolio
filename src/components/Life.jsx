import { life } from "../data/content.js";
import { photos } from "../data/photos.js";

export default function Life() {
  const shots = life.filter((s) => photos[s.id]);
  return (
    <section className="life" data-bg="cream" aria-labelledby="life-h">
      <h2 className="heading" id="life-h" data-reveal>
        Life Beyond
        <br />
        the Lab
      </h2>
      {/* Two copies so the strip loops without a gap. */}
      <div className="strip life__strip">
        {[0, 1].map((copy) => (
          <ul key={copy} className="strip__run" aria-hidden={copy === 1 || undefined}>
            {shots.map((s) => (
              <li key={s.id} className="snap">
                <img className="snap__img" src={photos[s.id]} alt={copy ? "" : s.alt} loading="lazy" decoding="async" width="700" height="933" />
                {s.place && <span className="snap__place">{s.place}</span>}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
