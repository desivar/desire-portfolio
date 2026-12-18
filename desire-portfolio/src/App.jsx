import { useEffect, useState } from "react";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import { About, Lamplets, Design, Certifications, Contact } from "./components/Sections.jsx";

function savedLang() {
  try { return localStorage.getItem("lang") === "es" ? "es" : "en"; } catch { return "en"; }
}

export default function App() {
  const [lang, setLang] = useState(savedLang);
  // t() picks the right language from { en, es }
  const t = (text) => text[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch { /* private window */ }
  }, [lang]);

  return (
    <>
      <Nav t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <Marquee />
        <Lamplets t={t} />
        <About t={t} />
        <Design t={t} />
        <Certifications t={t} />
        <Contact t={t} />
      </main>
    </>
  );
}
