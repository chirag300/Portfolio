import { useEffect } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Intro from "./components/Intro.jsx";
import Skills from "./components/Skills.jsx";
import Journey from "./components/Journey.jsx";
import Toolkit from "./components/Toolkit.jsx";
import Work from "./components/Work.jsx";
import Stage from "./components/Stage.jsx";
import Life from "./components/Life.jsx";
import People from "./components/People.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  useEffect(() => {
    let stop;
    import("./motion/index.js").then((m) => (stop = m.start()));
    return () => stop?.();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <Skills />
        <Journey />
        <Toolkit />
        <Work />
        <Stage />
        <Life />
        <People />
        <Contact />
      </main>
      <Footer />
      <div className="cursor" aria-hidden="true">
        <span className="cursor__label" />
      </div>
    </>
  );
}
