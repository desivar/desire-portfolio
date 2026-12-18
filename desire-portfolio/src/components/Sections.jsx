import { about, certifications, design, lamplets, links, photo, ui } from "../content.js";
import { Art, LemonSlice, LanternScene } from "./Art.jsx";

const out = { target: "_blank", rel: "noreferrer" };

export function Lamplets({ t }) {
  return (
    <section className="band lamplets" id="lamplets">
      <div className="wrap">
        <div className="lamplets-top">
          <div>
            <h2>{t(lamplets.title)}</h2>
            <p>{t(lamplets.text)}</p>
            <a className="btn" href={links.lamplets} {...out}>{t(ui.visitLamplets)}</a>
          </div>
          <div className="screen">
            {lamplets.image ? <img src={lamplets.image} alt="Lamplets" /> : <LanternScene />}
          </div>
        </div>
        <dl className="built">
          {lamplets.built.map((b) => (
            <div key={b.t.en}><dt>{t(b.t)}</dt><dd>{t(b.d)}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function About({ t }) {
  return (
    <section className="band about" id="about">
      <div className="wrap about-grid">
        <div className="portrait">
          <LemonSlice />
          <div className="portrait-frame">
            {photo ? <img src={photo} alt="Desire Vargas" /> : (
              <p><span>DV</span>{t(ui.photoTodo)}</p>
            )}
          </div>
        </div>
        <div>
          <h2>{t(about.title)}</h2>
          {t(about.text).map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}

export function Design({ t }) {
  return (
    <section className="band design" id="design">
      <div className="wrap design-grid">
        <div>
          <h2>{t(design.title)}</h2>
          <p>{t(design.text)}</p>
          {links.behance
            ? <a className="btn" href={links.behance} {...out}>{t(ui.behance)}</a>
            : <p className="todo">{t(ui.behanceTodo)}</p>}
        </div>
        <ul className="fan">
          {design.pieces.map((p) => (
            <li key={p.name.en} className={p.color}>
              <div>{p.image ? <img src={p.image} alt="" /> : <Art name={p.art} />}</div>
              <p>{t(p.name)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Certifications({ t }) {
  return (
    <section className="band certs" id="certificates">
      <div className="wrap">
        <h2>{t(ui.certTitle)}</h2>
        <ul className="tags">
          {certifications.map((c) => (
            <li key={c.title.en} className={c.color}>
              <h3>{t(c.title)}</h3>
              {c.place && <p>{c.place}</p>}
              {c.link && <a href={c.link} {...out}>{t(ui.viewCert)}</a>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact({ t }) {
  return (
    <footer className="band contact" id="contact">
      <LemonSlice className="contact-lemon" />
      <div className="wrap">
        <h2>{t(ui.contactTitle)}</h2>
        <p>{t(ui.contactText)}</p>
        <div className="actions">
          {links.email && <a className="btn" href={"mailto:" + links.email}>{links.email}</a>}
          <a className="btn" href={links.whatsapp} {...out}>WhatsApp</a>
          <a className="btn plain" href={links.linkedin} {...out}>LinkedIn</a>
          <a className="btn plain" href={links.github} {...out}>GitHub</a>
          {links.behance && <a className="btn plain" href={links.behance} {...out}>Behance</a>}
          {links.resume && <a className="btn plain" href={links.resume}>{t(ui.resume)}</a>}
        </div>
        <p className="copyright">© {new Date().getFullYear()} Desire Vargas</p>
      </div>
    </footer>
  );
}
