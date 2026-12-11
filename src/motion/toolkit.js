// Polaroid pile: cards drop in under gravity when the section comes into view.
// Desktop can grab and throw them; a tap or click tosses a card back up.
import Matter from "matter-js";

const { Engine, Bodies, Body, Composite, Constraint, Query } = Matter;

export function startToolkit(section, { fine, reduce, onLayout }) {
  if (!section || reduce) return;
  const pile = section.querySelector(".toolkit__pile");
  const cards = [...pile.children];
  let engine, floor, right, bodies, frame, running = false, last = 0, grip = null;

  function setup() {
    section.classList.add("is-physics");
    if (fine) section.classList.add("is-fine");
    const W = pile.clientWidth, H = pile.clientHeight, t = 400;
    engine = Engine.create({ enableSleeping: true });
    floor = Bodies.rectangle(W / 2, H + t / 2, W * 3, t, { isStatic: true });
    right = Bodies.rectangle(W + t / 2, 0, t, H * 6, { isStatic: true });
    const left = Bodies.rectangle(-t / 2, 0, t, H * 6, { isStatic: true });
    bodies = cards.map((el, i) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const b = Bodies.rectangle(w / 2 + Math.random() * (W - w), -h - i * (h * 0.45) - Math.random() * 120, w, h, {
        chamfer: { radius: 6 },
        restitution: 0.2,
        friction: 0.5,
        frictionAir: 0.015,
        angle: (Math.random() - 0.5) * 0.9,
      });
      Object.assign(b, { el, w, h });
      return b;
    });
    Composite.add(engine.world, [floor, right, left, ...bodies]);
    draw();
    onLayout?.();
  }

  function draw() {
    for (const b of bodies) b.el.style.transform = `translate(${b.position.x - b.w / 2}px, ${b.position.y - b.h / 2}px) rotate(${b.angle}rad)`;
  }

  function loop(now) {
    Engine.update(engine, Math.min(now - last, 32));
    last = now;
    draw();
    frame = requestAnimationFrame(loop);
  }
  const play = () => !running && ((running = true), (last = performance.now()), (frame = requestAnimationFrame(loop)));
  const pause = () => ((running = false), cancelAnimationFrame(frame));

  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting && !engine) setup();
      if (e.intersectionRatio >= 0.35) play();
      else if (!e.isIntersecting) pause();
    },
    { threshold: [0, 0.35], rootMargin: "0px 0px 50% 0px" },
  );
  io.observe(section);

  const local = (e) => {
    const r = pile.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const toss = (b) => {
    Body.setVelocity(b, { x: (Math.random() - 0.5) * 12, y: -16 - Math.random() * 6 });
    Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.4);
  };

  function down(e) {
    if (!engine || !fine) return;
    const p = local(e);
    const [b] = Query.point(bodies, p);
    if (!b) return;
    Body.setStatic(b, false);
    grip = { b, start: p, moved: false, c: Constraint.create({ pointA: p, bodyB: b, pointB: { x: p.x - b.position.x, y: p.y - b.position.y }, stiffness: 0.2, damping: 0.1, length: 0 }) };
    Composite.add(engine.world, grip.c);
    pile.setPointerCapture(e.pointerId);
    play();
  }
  function move(e) {
    if (!grip) return;
    const p = local(e);
    grip.c.pointA = p;
    grip.moved ||= Math.hypot(p.x - grip.start.x, p.y - grip.start.y) > 6;
  }
  function up() {
    if (!grip) return;
    Composite.remove(engine.world, grip.c);
    if (!grip.moved) toss(grip.b);
    grip = null;
  }
  function tap(e) {
    if (fine || !engine) return;
    const b = bodies.find((x) => x.el === e.target.closest(".polaroid"));
    if (b) (toss(b), play());
  }
  function resize() {
    if (!engine) return;
    const W = pile.clientWidth, H = pile.clientHeight;
    Body.setPosition(floor, { x: W / 2, y: H + 200 });
    Body.setPosition(right, { x: W + 200, y: 0 });
    for (const b of bodies) {
      Matter.Sleeping.set(b, false);
      if (b.position.x > W) Body.setPosition(b, { x: W - b.w, y: b.position.y - 200 });
    }
    play();
  }

  pile.addEventListener("pointerdown", down);
  pile.addEventListener("pointermove", move);
  pile.addEventListener("pointerup", up);
  pile.addEventListener("pointercancel", up);
  pile.addEventListener("click", tap);
  addEventListener("resize", resize);

  return () => {
    pause();
    io.disconnect();
    removeEventListener("resize", resize);
    pile.removeEventListener("pointerdown", down);
    pile.removeEventListener("pointermove", move);
    pile.removeEventListener("pointerup", up);
    pile.removeEventListener("pointercancel", up);
    pile.removeEventListener("click", tap);
    section.classList.remove("is-physics", "is-fine");
    cards.forEach((c) => (c.style.transform = ""));
    if (engine) Engine.clear(engine);
  };
}
