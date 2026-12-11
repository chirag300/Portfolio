import {
  siPython, siPytorch, siTensorflow, siScikitlearn, siPandas, siNumpy, siGurobi, siJupyter, siApachespark,
  siDatabricks, siApacheairflow, siDocker, siPostgresql, siMongodb, siGit, siOpencv, siR, siJenkins, siPytest,
} from "simple-icons";
import { tools } from "../data/content.js";

const ICONS = Object.fromEntries(
  [siPython, siPytorch, siTensorflow, siScikitlearn, siPandas, siNumpy, siGurobi, siJupyter, siApachespark,
    siDatabricks, siApacheairflow, siDocker, siPostgresql, siMongodb, siGit, siOpencv, siR, siJenkins, siPytest]
    .map((i) => [i.title.toLowerCase(), i]),
);
const WORDMARK = { Tableau: "#1f457e" };

export default function Toolkit() {
  return (
    <section className="toolkit" data-bg="taupe" aria-labelledby="tk-h">
      <h2 className="sr-only" id="tk-h">Tools I think with</h2>
      <p className="giant giant--dim toolkit__h" aria-hidden="true">
        Tools I
        <br />
        Think With
      </p>
      <p className="toolkit__hint">Grab a card and throw it</p>
      <ul className="toolkit__pile">
        {tools.map((name, i) => {
          const icon = ICONS[name.toLowerCase()];
          return (
            <li key={name} className="polaroid" style={{ "--r": `${((i * 37) % 24) - 12}deg` }} data-cursor="Drag">
              <span className="polaroid__face" style={{ "--brand": icon ? `#${icon.hex}` : WORDMARK[name] }}>
                {icon ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>
                ) : (
                  <span className="polaroid__word" aria-hidden="true">{name}</span>
                )}
              </span>
              <span className="polaroid__name">{name}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
