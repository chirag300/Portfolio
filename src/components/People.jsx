import { people } from "../data/content.js";

function Row({ items, reverse }) {
  // Two copies so the strip loops without a gap.
  return (
    <div className={`strip${reverse ? " strip--rev" : ""}`}>
      {[0, 1].map((copy) => (
        <ul key={copy} className="strip__run" aria-hidden={copy === 1 || undefined}>
          {items.map((p) => (
            <li key={p.name} className="strip__pill">
              <span className="strip__name">{p.name}</span>
              <span className="strip__rel">{p.relation}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export default function People() {
  const half = Math.ceil(people.length / 2);
  return (
    <section className="people" data-bg="cream" aria-labelledby="people-h">
      <h2 className="heading" id="people-h" data-reveal>
        People Who
        <br />
        Shaped My Work
      </h2>
      <Row items={people.slice(0, half)} />
      <Row items={people.slice(half)} reverse />
    </section>
  );
}
