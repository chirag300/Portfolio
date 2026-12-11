import { useEffect, useMemo, useRef, useState } from "react";
import { papers, roles } from "../data/content.js";

const sections = [
  { label: "Story", href: "#story" },
  { label: "Research", href: "#research" },
  { label: "Industry", href: "#roles" },
  { label: "Teaching", href: "#teaching" },
  { label: "People", href: "#people" },
];

export function Nav({ onPalette }) {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const set = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.current?.style.setProperty("--p", max > 0 ? scrollY / max : 0);
    };
    const on = () => (raf ||= requestAnimationFrame(set));
    set();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className="nav" ref={bar}>
      <div className="container nav__inner">
        <a className="nav__mark" href="#top">Chirag Seth</a>
        <nav aria-label="Sections" className="nav__links">
          {sections.map((s) => (
            <a key={s.href} href={s.href}>{s.label}</a>
          ))}
        </nav>
        <div className="nav__end">
          <button type="button" className="nav__jump" onClick={onPalette} aria-keyshortcuts="Control+K Meta+K">
            Jump to <kbd>⌘K</kbd>
          </button>
          <a className="btn btn--primary btn--small" href="#contact">Contact</a>
        </div>
      </div>
      <span className="nav__progress" aria-hidden="true" />
    </header>
  );
}

const items = [
  ...sections.map((s) => ({ group: "Sections", label: s.label, href: s.href })),
  { group: "Sections", label: "Contact", href: "#contact" },
  ...papers.map((p) => ({ group: "Research", label: p.title, hint: p.year, href: "#research", paper: p.id })),
  ...roles.map((r) => ({ group: "Industry", label: r.company, hint: r.years, href: "#roles" })),
];

export function Palette({ open, onClose }) {
  const dlg = useRef(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const list = useMemo(() => items.filter((it) => it.label.toLowerCase().includes(q.trim().toLowerCase())), [q]);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (open && !d.open) {
      setQ("");
      setSel(0);
      d.showModal();
    } else if (!open && d.open) d.close();
  }, [open]);

  const go = (it) => {
    onClose();
    if (!it) return;
    requestAnimationFrame(() => {
      document.querySelector(it.href)?.scrollIntoView({ behavior: "smooth", block: "start" });
      if (it.paper) setTimeout(() => document.querySelectorAll(".paper__row")[papers.findIndex((p) => p.id === it.paper)]?.click(), 400);
    });
  };

  const onKey = (e) => {
    if (e.key === "ArrowDown") (e.preventDefault(), setSel((s) => Math.min(list.length - 1, s + 1)));
    else if (e.key === "ArrowUp") (e.preventDefault(), setSel((s) => Math.max(0, s - 1)));
    else if (e.key === "Enter") (e.preventDefault(), go(list[sel]));
  };

  return (
    <dialog ref={dlg} className="palette" onClose={onClose} onClick={(e) => e.target === dlg.current && onClose()} aria-label="Jump to a section">
      <input
        className="palette__input"
        value={q}
        onChange={(e) => (setQ(e.target.value), setSel(0))}
        onKeyDown={onKey}
        placeholder="Jump to a section, paper or role"
        aria-label="Search sections, papers and roles"
        autoFocus
      />
      <ul className="palette__list" role="listbox" aria-label="Results">
        {list.map((it, i) => (
          <li key={it.group + it.label} role="option" aria-selected={i === sel}>
            <button type="button" className="palette__item" data-sel={i === sel} onClick={() => go(it)} onPointerMove={() => setSel(i)}>
              <span className="palette__group">{it.group}</span>
              <span className="palette__label">{it.label}</span>
              {it.hint && <span className="palette__hint num">{it.hint}</span>}
            </button>
          </li>
        ))}
        {!list.length && <li className="palette__empty">Nothing matches that.</li>}
      </ul>
    </dialog>
  );
}
