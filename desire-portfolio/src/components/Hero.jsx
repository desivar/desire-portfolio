import { useEffect, useRef, useState } from "react";
import { intro, links, projects, ui } from "../content.js";
import { Art, IceCube, LemonSlice, Spiral } from "./Art.jsx";

const N = projects.length;
const START = 0.1;   // a little scroll before the first roll opens
const MOVE = 0.45;   // how much of each step is spent unrolling
const TOTAL = N + START;

const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => { const x = clamp(n); return x * x * (3 - 2 * x); };

export default function Hero({ t }) {
  const hero = useRef(null);
  const track = useRef(null);
  const rolls = useRef([]);
  const [active, setActive] = useState(-1);

  // Scroll position decides how far each roll is open (0 to 1).
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const box = track.current.getBoundingClientRect();
      const progress = clamp(-box.top / (box.height - innerHeight));
      const pos = progress * TOTAL - START;
      let now = -1;

      rolls.current.forEach((el, i) => {
        const opening = ease((pos - i) / MOVE);
        const closing = i < N - 1 ? ease((pos - i - 1) / MOVE) : 0;
        const open = opening - closing;
        el.style.setProperty("--open", open.toFixed(4));
        if (open > 0.5) now = i;
      });
      hero.current.style.setProperty("--any", ease(pos / MOVE).toFixed(4));
      hero.current.style.setProperty("--turn", progress.toFixed(4));
      setActive(now);
    };

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  // Lemons and ice drift a little with the mouse.
  const onMove = (e) => {
    if (e.pointerType !== "mouse") return;
    hero.current.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.current.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  };

  const goTo = (i) => {
    const box = track.current.getBoundingClientRect();
    const progress = (i + START + MOVE + 0.2) / TOTAL;
    scrollTo({ top: scrollY + box.top + progress * (box.height - innerHeight), behavior: "smooth" });
  };

  return (
    <section className="hero" id="top" ref={hero} onPointerMove={onMove} style={{ "--count": N }}>
      <div className="water" aria-hidden="true">
        <div className="water-in">
          <LemonSlice className="float l1" />
          <LemonSlice className="float l2" />
          <LemonSlice className="float l3" />
          <IceCube className="float c1" />
          <IceCube className="float c2" />
          <IceCube className="float c3" />
          <IceCube className="float c4" />
          {[1, 2, 3, 4, 5, 6, 7].map((d) => <i key={d} className={"drop d" + d} />)}
        </div>
      </div>

      <div className="intro">
        <h1>Desire Vargas</h1>
        <p className="role">{t(intro.role)}</p>
        <p>{t(intro.text)}</p>
        <div className="actions">
          <a className="btn" href="#contact">{t(ui.contactMe)}</a>
          {links.resume && <a className="btn plain" href={links.resume}>{t(ui.resume)}</a>}
        </div>
        <p className="hint">{t(ui.hint)}</p>
      </div>

      <div className="track" id="projects" ref={track}>
        <ul className="stage">
          {projects.map((p, i) => (
            <li key={p.name} className={"bolt " + p.color} ref={(el) => { rolls.current[i] = el; }}>
              <div className="sheet" inert={active !== i && active !== -1}>
                <article className="sheet-in">
                  <div className="sheet-text">
                    <h2>{p.name}</h2>
                    <p>{t(p.text)}</p>
                    <p className="stack">{p.stack}</p>
                    {(p.live || p.code) && (
                      <div className="actions">
                        {p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">{t(ui.visit)}</a>}
                        {p.code && <a className="btn plain" href={p.code} target="_blank" rel="noreferrer">{t(ui.code)}</a>}
                      </div>
                    )}
                  </div>
                  <div className="sheet-art">
                    {p.image ? <img src={p.image} alt={p.name} /> : <Art name={p.art} />}
                  </div>
                </article>
              </div>
              <button className="roll" onClick={() => goTo(i)} aria-expanded={active === i}>
                <Spiral />
                <span className="roll-label">
                  <span className="roll-small" aria-hidden="true">{p.name}</span>
                  <span className="roll-name">{p.name}</span>
                  <span className="roll-kind">{t(p.kind)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
