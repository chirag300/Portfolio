// Placeholder figure until Chirag's portrait is cut out; swaps itself for hero.webp when that file exists.
import { photos } from "../data/photos.js";

export default function Portrait() {
  if (photos.hero) return <img className="portrait__img" src={photos.hero} alt="Chirag Seth" width="1200" height="1500" fetchpriority="high" />;
  return (
    <svg className="portrait__img portrait__img--placeholder" viewBox="0 0 600 760" role="img" aria-label="Portrait of Chirag Seth, coming soon">
      <defs>
        <linearGradient id="pp-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-ink-soft)" />
          <stop offset="1" stopColor="var(--color-taupe)" />
        </linearGradient>
      </defs>
      <g stroke="var(--color-white)" strokeWidth="16" strokeLinejoin="round" fill="url(#pp-fill)">
        <path d="M30 780C46 590 170 492 300 492S554 590 570 780Z" />
        <path d="M252 400h96v110c0 26-96 26-96 0Z" />
        <ellipse cx="300" cy="250" rx="128" ry="156" />
      </g>
    </svg>
  );
}
