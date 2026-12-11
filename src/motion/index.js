// All scroll and entrance motion. Runs only in the browser, after hydration.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { startToolkit } from "./toolkit.js";

gsap.registerPlugin(ScrollTrigger);

const BG = { cream: "--color-cream", white: "--color-white", taupe: "--color-taupe", orange: "--color-orange-bg" };

export function start() {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const css = getComputedStyle(root);
  const stops = [];

  const ctx = gsap.context(() => {
    if (!reduce) heroIntro();
    root.classList.add("ready", ...(reduce ? [] : ["motion"]));

    // The page colour glides to each section's colour as it takes over the middle of the screen.
    gsap.utils.toArray("[data-bg]").forEach((sec) => {
      const color = css.getPropertyValue(BG[sec.dataset.bg]).trim();
      ScrollTrigger.create({
        trigger: sec,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (s) => s.isActive && gsap.to(document.body, { backgroundColor: color, duration: reduce ? 0 : 0.7, ease: "power2.out", overwrite: true }),
      });
    });

    if (!reduce) scrollScenes();
  });

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
    { rootMargin: "0px 0px -12% 0px" },
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
  stops.push(() => io.disconnect());

  stops.push(startToolkit(document.querySelector(".toolkit"), { fine, reduce, onLayout: () => ScrollTrigger.refresh() }));

  if (!reduce) {
    const lenis = new Lenis({ lerp: 0.1, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    stops.push(() => (gsap.ticker.remove(tick), lenis.destroy()));
  }
  if (fine && !reduce) stops.push(startCursor());

  return () => {
    root.classList.remove("ready", "motion");
    ctx.revert();
    stops.forEach((f) => f?.());
  };
}

function heroIntro() {
  gsap
    .timeline({ defaults: { ease: "power4.out" } })
    .from(".nav__pill", { y: -60, opacity: 0, duration: 1 }, 0.1)
    .from(".hero__ch", { yPercent: 70, opacity: 0, duration: 1.3, stagger: 0.06 }, 0)
    .from(".portrait__img", { y: 90, scale: 0.92, opacity: 0, duration: 1.4 }, 0.25)
    .from(".obj > img", { scale: 0, rotate: -50, duration: 1.1, ease: "back.out(1.9)", stagger: 0.09 }, 0.75)
    .from("[data-intro=hello]", { y: 40, opacity: 0, duration: 1, stagger: 0.12 }, 0.7);
}

function scrollScenes() {
  const vh = () => window.innerHeight;

  // Hero: the name lifts away faster than the portrait; the 3D objects scatter outward and turn.
  gsap.utils.toArray(".hero [data-speed]").forEach((el) => {
    gsap.to(el, {
      y: () => parseFloat(el.dataset.speed) * vh(),
      x: () => parseFloat(el.dataset.drift || 0) * window.innerWidth,
      rotate: parseFloat(el.dataset.spin || 0),
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
    });
  });

  // Intro: scattered words drift into their places.
  gsap.from(".intro__w", {
    opacity: 0.12,
    x: () => gsap.utils.random(-90, 90),
    y: () => gsap.utils.random(-40, 40),
    ease: "none",
    stagger: 0.015,
    scrollTrigger: { trigger: ".intro__text", start: "top 90%", end: "top 35%", scrub: 1 },
  });

  // Section headings rise and settle.
  gsap.utils.toArray(".heading").forEach((h) =>
    gsap.from(h, { yPercent: 30, opacity: 0.2, ease: "none", scrollTrigger: { trigger: h, start: "top 95%", end: "top 55%", scrub: true } }),
  );

  // Skill cards fan in from a steeper tilt.
  gsap.from(".skill", {
    y: 140,
    rotate: (i) => (i % 2 ? -14 : 14),
    ease: "none",
    stagger: 0.08,
    scrollTrigger: { trigger: ".skills__row", start: "top 100%", end: "top 45%", scrub: 1 },
  });

  // Journey: frames float past the pinned title at their own speeds and sharpen in the middle.
  gsap.utils.toArray(".journey [data-speed]").forEach((el) => {
    const d = parseFloat(el.dataset.speed) * 320;
    gsap.fromTo(el, { y: -d }, { y: d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });
  gsap.utils.toArray(".journey [data-blur]").forEach((el) => {
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } })
      .fromTo(el, { filter: "blur(6px)", opacity: 0.35, scale: 0.92 }, { filter: "blur(0px)", opacity: 1, scale: 1, ease: "power1.out", duration: 0.35 })
      .to(el, { duration: 0.3 })
      .to(el, { filter: "blur(6px)", opacity: 0.35, scale: 0.96, ease: "power1.in", duration: 0.35 });
  });
  gsap.fromTo("#journey-giant", { scale: 0.8 }, { scale: 1.08, ease: "none", scrollTrigger: { trigger: ".journey", start: "top bottom", end: "bottom top", scrub: true } });

  // Research: the giant line slides sideways as you scroll.
  const run = document.querySelector(".work__run");
  gsap.fromTo(
    run,
    { x: () => window.innerWidth * 0.35 },
    {
      x: () => -(run.scrollWidth - window.innerWidth * 0.65),
      ease: "none",
      scrollTrigger: { trigger: ".work", start: "top bottom", end: "center top", scrub: true, invalidateOnRefresh: true },
    },
  );

  // On stage: the title grows in, cards rise at two speeds.
  gsap.fromTo(".stage__h", { scale: 0.55 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".stage", start: "top 85%", end: "top 15%", scrub: true } });
  gsap.utils.toArray(".talk").forEach((el, i) =>
    gsap.fromTo(el, { y: i % 2 ? 160 : 60 }, { y: i % 2 ? -60 : -20, ease: "none", scrollTrigger: { trigger: ".stage__cards", start: "top bottom", end: "bottom top", scrub: true } }),
  );

  // Footer: the name watermark rises into place.
  gsap.from(".footer__mark", { yPercent: 45, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });
}

function startCursor() {
  const dot = document.querySelector(".cursor");
  const label = dot.querySelector(".cursor__label");
  const x = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3" });
  const y = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3" });
  const move = (e) => {
    x(e.clientX);
    y(e.clientY);
    const text = e.target.closest?.("[data-cursor]")?.dataset.cursor || "";
    if (text !== label.textContent) {
      label.textContent = text;
      dot.classList.toggle("is-label", !!text);
    }
  };
  const first = (e) => (gsap.set(dot, { x: e.clientX, y: e.clientY }), dot.classList.add("on"));
  addEventListener("pointermove", first, { once: true });
  addEventListener("pointermove", move);
  return () => {
    removeEventListener("pointermove", move);
    removeEventListener("pointermove", first);
    dot.classList.remove("on");
  };
}
