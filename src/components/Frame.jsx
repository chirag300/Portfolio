import { photos } from "../data/photos.js";

// A photo slot: the real picture when there is one, otherwise a gradient card with a floating 3D object and the year.
export default function Frame({ id, obj, year, alt, tone, sizes = "(max-width: 700px) 60vw, 28vw" }) {
  if (photos[id]) return <img className="frame__img" src={photos[id]} alt={alt} loading="lazy" decoding="async" sizes={sizes} />;
  return (
    <span className="frame__img frame__img--ph" style={{ "--a": tone[0], "--b": tone[1] }} role="img" aria-label={alt}>
      {photos[obj] && <img className="frame__obj" src={photos[obj]} alt="" width="256" height="256" loading="lazy" />}
      <span className="frame__year">{year}</span>
    </span>
  );
}
