import { useState } from "react";
import { ui } from "../content.js";

const items = [
  ["projects", ui.projects],
  ["lamplets", { en: "Lamplets", es: "Lamplets" }],
  ["about", ui.about],
  ["design", ui.design],
  ["certificates", ui.certificates],
  ["contact", ui.contact],
];

export default function Nav({ t, lang, setLang }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <a className="nav-name" href="#top">Desire Vargas</a>
      <button className="nav-menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
        {t(ui.menu)}
      </button>
      <nav id="nav-links" className={open ? "open" : ""}>
        {items.map(([id, label]) => (
          <a key={id} href={"#" + id} onClick={() => setOpen(false)}>{t(label)}</a>
        ))}
      </nav>
      <button
        className="nav-lang"
        onClick={() => setLang(lang === "en" ? "es" : "en")}
        lang={lang === "en" ? "es" : "en"}
      >
        {lang === "en" ? "Español" : "English"}
      </button>
    </header>
  );
}
