// ─────────────────────────────────────────────────────────────
// EVERYTHING YOU EDIT IS IN THIS FILE.
// Text that changes with the language is written { en: "", es: "" }.
// Pictures go in public/images and are written "/images/name.jpg".
// Leave a link or picture as "" until you have it.
// ─────────────────────────────────────────────────────────────

export const links = {
  behance: "",            // https://www.behance.net/your-name
  resume: "",             // "/resume.pdf" (put the PDF in the public folder)
  email: "",              // the email you want recruiters to use
  whatsapp: "https://wa.me/50498497898",
  linkedin: "https://www.linkedin.com/in/desire-delmy-vargas-tinoco-853381247/",
  github: "https://github.com/desivar",
  lamplets: "https://lamplets.com",
};

export const photo = "";  // "/images/desire.jpg" (portrait shape looks best)

export const intro = {
  role: {
    en: "Full-stack developer and graphic designer in Honduras",
    es: "Desarrolladora full-stack y diseñadora gráfica en Honduras",
  },
  text: {
    en: "I build bilingual web apps from the database to the printed page, and I'm looking for a software developer role.",
    es: "Creo aplicaciones web bilingües, desde la base de datos hasta la página impresa, y busco un puesto como desarrolladora de software.",
  },
};

// The six fabric rolls, top to bottom.
// color: lemon | sky | aqua | ice | cream | mint
// art: the drawing shown until you add a screenshot in "image"
export const projects = [
  {
    name: "Lamplets", color: "lemon", art: "lantern", image: "",
    kind: { en: "Teaching site", es: "Sitio educativo" },
    text: {
      en: "Lessons, activities and printables for people who teach children, in English and Spanish. Visitors buy without an account.",
      es: "Lecciones, actividades e imprimibles para quienes enseñan a niños, en inglés y español. Se compra sin crear una cuenta.",
    },
    stack: "React, Tailwind, Node, Express, MongoDB, PayPal",
    live: "https://lamplets.com", code: "",
  },
  {
    name: "PharmAI", color: "sky", art: "bottle", image: "",
    kind: { en: "Pharmacy inventory", es: "Inventario de farmacia" },
    text: {
      en: "Inventory for a small pharmacy, with AI alerts, stock predictions and a chat that answers questions about medicines on the shelf.",
      es: "Inventario para una farmacia pequeña, con alertas de IA, predicciones de existencias y un chat que responde preguntas sobre los medicamentos.",
    },
    stack: "React, TypeScript, Python, FastAPI",
    live: "", code: "",
  },
  {
    name: "Genea", color: "aqua", art: "tree", image: "",
    kind: { en: "Family history slides", es: "Historia familiar" },
    text: {
      en: "Turns family research into a presentation. Twelve slide types, editing on the slide itself, and Chicago-style footnotes for every source.",
      es: "Convierte la investigación familiar en una presentación. Doce tipos de diapositivas, edición directa y notas al pie en estilo Chicago.",
    },
    stack: "React, TypeScript, ReactFlow, Node, MongoDB",
    live: "", code: "",
  },
  {
    name: "Honduras Archive", color: "ice", art: "archive", image: "",
    kind: { en: "Genealogy archive", es: "Archivo genealógico" },
    text: {
      en: "A searchable home for Honduran family records and portraits, with citations that follow the standard genealogists use.",
      es: "Un lugar para buscar registros y retratos de familias hondureñas, con citas que siguen la norma que usan los genealogistas.",
    },
    stack: "React, Node, Express, MongoDB",
    live: "", code: "",
  },
  {
    name: "GreenRoots", color: "cream", art: "sprout", image: "",
    kind: { en: "NGO platform", es: "Plataforma para ONG" },
    text: {
      en: "A concept platform for an NGO that teaches vegetable gardening in five countries. Each role sees its own tools, and AI drafts messages for a person to approve.",
      es: "Plataforma conceptual para una ONG que enseña a cultivar huertos en cinco países. Cada rol ve sus herramientas y la IA redacta mensajes que una persona aprueba.",
    },
    stack: "React, TypeScript, Express, MongoDB, Claude API",
    live: "", code: "",
  },
  {
    name: "Called 2 Serve", color: "mint", art: "globe", image: "",
    kind: { en: "Mission tracker", es: "Control de misiones" },
    text: {
      en: "Follows missionaries across five countries: sign-up, time in the field, milestones, transfers and a console for leaders.",
      es: "Da seguimiento a misioneros en cinco países: registro, tiempo en el campo, logros, traslados y una consola para líderes.",
    },
    stack: "React, TypeScript, i18next, Express, MongoDB",
    live: "", code: "",
  },
];

export const marquee = [
  "React", "TypeScript", "Node.js", "Express", "MongoDB", "Python", "FastAPI",
  "Tailwind", "Cloudinary", "Render", "Illustrator", "InDesign", "English", "Español",
];

export const about = {
  title: { en: "I taught first, then I learned to code", es: "Primero enseñé, después aprendí a programar" },
  text: {
    en: [
      "I have been teaching since I was a teenager, so I think about the person on the other side of the screen: what they already know, what will confuse them, and what they came to do.",
      "I also design for print and research family history. That is why my projects are often bilingual, carefully sourced, and nice to look at.",
    ],
    es: [
      "Enseño desde que era adolescente, por eso pienso en la persona al otro lado de la pantalla: qué ya sabe, qué la va a confundir y qué vino a hacer.",
      "También diseño para impresión e investigo historia familiar. Por eso mis proyectos suelen ser bilingües, bien documentados y agradables a la vista.",
    ],
  },
};

export const lamplets = {
  image: "",   // "/images/lamplets.jpg" (a wide screenshot of the home page)
  title: { en: "Lamplets, my first product online", es: "Lamplets, mi primer producto en línea" },
  text: {
    en: "Teachers and parents needed ready-to-use material, and there was very little of it in Spanish. I planned it, designed it, wrote the code and put it online by myself.",
    es: "Maestros y padres necesitaban material listo para usar, y había muy poco en español. Yo lo planifiqué, lo diseñé, escribí el código y lo publiqué por mi cuenta.",
  },
  built: [
    { t: { en: "Two languages", es: "Dos idiomas" }, d: { en: "Every page and every printable, in English and Spanish.", es: "Cada página y cada imprimible, en inglés y español." } },
    { t: { en: "Admin area", es: "Área de administración" }, d: { en: "I publish lessons, activities and files without touching code.", es: "Publico lecciones, actividades y archivos sin tocar el código." } },
    { t: { en: "Guest checkout", es: "Compra sin cuenta" }, d: { en: "PayPal payment, then a private download page.", es: "Pago con PayPal y luego una página privada de descarga." } },
    { t: { en: "Brand and drawings", es: "Marca e ilustraciones" }, d: { en: "Logo, icons and printables, made in Illustrator and InDesign.", es: "Logo, íconos e imprimibles, hechos en Illustrator e InDesign." } },
  ],
};

export const design = {
  title: { en: "I design for paper too", es: "También diseño para papel" },
  text: {
    en: "Logos, children's printables, flashcards and books. The full collection is on Behance.",
    es: "Logos, imprimibles para niños, tarjetas y libros. La colección completa está en Behance.",
  },
  // add a picture of each piece in "image"
  pieces: [
    { color: "lemon", art: "lantern", image: "", name: { en: "Lamplets logo", es: "Logo de Lamplets" } },
    { color: "aqua", art: "book", image: "", name: { en: "Kids' goal book", es: "Libro de metas" } },
    { color: "ice", art: "cards", image: "", name: { en: "Illustrated flashcards", es: "Tarjetas ilustradas" } },
    { color: "mint", art: "ticket", image: "", name: { en: "Printable tickets", es: "Boletos imprimibles" } },
  ],
};

// link: the address of the certificate, if it has one
export const certifications = [
  { color: "lemon", title: { en: "Bachelor's degree in Software Development", es: "Licenciatura en Desarrollo de Software" }, place: "BYU–Idaho", link: "" },
  { color: "aqua", title: { en: "Introductory Certificate in Graphic Design", es: "Certificado Introductorio en Diseño Gráfico" }, place: "BYU–Idaho", link: "" },
  { color: "ice", title: { en: "Family History Research Certificate", es: "Certificado en Investigación de Historia Familiar" }, place: "BYU–Idaho", link: "" },
  { color: "mint", title: { en: "Records Management", es: "Gestión de Registros" }, place: "", link: "" },
];

// Buttons, menu and small labels
export const ui = {
  projects: { en: "Projects", es: "Proyectos" },
  about: { en: "About", es: "Sobre mí" },
  design: { en: "Design", es: "Diseño" },
  certificates: { en: "Certificates", es: "Certificados" },
  contact: { en: "Contact", es: "Contacto" },
  menu: { en: "Menu", es: "Menú" },
  contactMe: { en: "Contact me", es: "Contáctame" },
  resume: { en: "Download resume", es: "Descargar currículum" },
  hint: { en: "Scroll to unroll each project, or pick one", es: "Desliza para desenrollar cada proyecto, o elige uno" },
  visit: { en: "Visit site", es: "Ver sitio" },
  code: { en: "See code", es: "Ver código" },
  visitLamplets: { en: "Visit lamplets.com", es: "Visitar lamplets.com" },
  behance: { en: "See my work on Behance", es: "Ver mi trabajo en Behance" },
  certTitle: { en: "Degrees and certificates", es: "Títulos y certificados" },
  viewCert: { en: "View certificate", es: "Ver certificado" },
  contactTitle: { en: "Let's talk", es: "Hablemos" },
  contactText: {
    en: "I'm open to developer roles and freelance projects, in English or Spanish.",
    es: "Estoy abierta a puestos de desarrollo y proyectos independientes, en español o inglés.",
  },
  photoTodo: { en: "Your photo goes here", es: "Aquí va tu foto" },
  behanceTodo: { en: "Add your Behance link in src/content.js", es: "Agrega tu enlace de Behance en src/content.js" },
};
