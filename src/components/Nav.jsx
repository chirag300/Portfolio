import { Arrow } from "./Icons.jsx";

export default function Nav() {
  return (
    <header className="nav" data-intro="nav">
      <nav className="nav__pill" aria-label="Main">
        <a className="nav__link nav__link--home" href="#top">Home</a>
        <a className="nav__link" href="#work">Research</a>
        <a className="nav__link" href="#journey">Journey</a>
        <a className="nav__cta" href="#contact">
          Let's Connect <Arrow />
        </a>
      </nav>
    </header>
  );
}
