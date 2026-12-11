import { useEffect, useState } from "react";
import { Nav, Palette } from "./components/Chrome.jsx";
import Story from "./components/Story.jsx";
import { Contact, Finding, Footer, Hero, People, Research, Roles, Teaching } from "./components/Sections.jsx";
import { useReveal } from "./lib/hooks.js";

export default function App() {
  const [palette, setPalette] = useState(false);
  useReveal();
  useEffect(() => {
    const onKey = (e) => {
      const typing = /input|textarea/i.test(e.target.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setPalette(true);
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav onPalette={() => setPalette(true)} />
      <main id="main">
        <span id="top" />
        <Hero />
        <Story />
        <Finding />
        <Research />
        <Roles />
        <Teaching />
        <People />
        <Contact />
      </main>
      <Footer />
      <Palette open={palette} onClose={() => setPalette(false)} />
    </>
  );
}
