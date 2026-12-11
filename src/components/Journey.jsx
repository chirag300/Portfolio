import { journey } from "../data/content.js";
import Frame from "./Frame.jsx";
import { photos } from "../data/photos.js";

const SPEEDS = [0.35, -0.2, 0.15, -0.35, 0.25, -0.1, 0.4, -0.25, 0.2, -0.3];

export default function Journey() {
  return (
    <section className="journey" id="journey" data-bg="white" aria-labelledby="journey-h">
      <div className="journey__stick">
        <h2 className="sr-only" id="journey-h">My journey</h2>
        <p className="giant giant--pale" id="journey-giant" aria-hidden="true">
          My
          <br />
          Journey
        </p>
      </div>
      <ol className="journey__frames">
        {journey.map((j, i) => (
          <li key={j.id} className={`frame frame--${i % 4}`} data-speed={SPEEDS[i % SPEEDS.length]} data-blur>
            <Frame id={j.id} obj={j.obj} year={j.year} alt={j.title} tone={j.tone} />
            <p className="frame__cap">
              <span className="frame__title">{j.title}</span>
              <span className="frame__meta">
                {j.place}, {j.year}
              </span>
            </p>
          </li>
        ))}
      </ol>
      <img className="float float--a" data-speed="-0.6" src={photos.robot} alt="" width="256" height="256" />
      <img className="float float--b" data-speed="0.5" src={photos["chart-increasing"]} alt="" width="256" height="256" />
    </section>
  );
}
