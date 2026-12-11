import { footer, person } from "../data/content.js";

export default function Footer() {
  return (
    <footer className="footer" data-bg="white">
      <div className="footer__top">
        <p className="footer__motto">
          {footer.motto.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
        <nav className="footer__col" aria-label="Quick links">
          <h2 className="footer__h">Quick Links</h2>
          <a href="#top">Home</a>
          <a href="#work">Research</a>
          <a href="#journey">Journey</a>
        </nav>
        <nav className="footer__col" aria-label="Elsewhere">
          <h2 className="footer__h">Find Me On</h2>
          {person.links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
          ))}
          <a href={`mailto:${person.email}`}>Email</a>
        </nav>
      </div>
      <p className="footer__mark" aria-hidden="true">{person.first}</p>
      <div className="footer__bottom">
        <span>{footer.made}</span>
        <span>© 2026 {person.name}</span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
