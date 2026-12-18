// All the drawings, as SVG you can edit.

const wedge = (i, n) => {
  // one juicy segment of the lemon, pointing out from the middle
  const a = (i * 360) / n;
  return <path key={i} transform={`rotate(${a} 100 100)`} d="M100 92 C84 70 76 44 82 32 Q100 20 118 32 C124 44 116 70 100 92Z" />;
};

export function LemonSlice({ className = "" }) {
  return (
    <svg className={"lemon-slice " + className} viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="#f2c230" />
      <circle cx="100" cy="100" r="90" fill="#fff8d8" />
      <g fill="#f9d94f">{Array.from({ length: 9 }, (_, i) => wedge(i, 9))}</g>
      <g fill="none" stroke="#fdeb95" strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 40} 100 100)`} d="M94 40 L98 74 M107 36 L103 60" />
        ))}
      </g>
      <circle cx="100" cy="100" r="5" fill="#fff8d8" />
    </svg>
  );
}

export function IceCube({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <g strokeLinejoin="round" strokeWidth="14">
        <path d="M100 22 172 60 100 98 28 60Z" fill="#fff" stroke="#fff" opacity=".85" />
        <path d="M28 64 98 102V180L28 142Z" fill="#d7eefa" stroke="#d7eefa" opacity=".8" />
        <path d="M172 64 102 102V180L172 142Z" fill="#a9d3ec" stroke="#a9d3ec" opacity=".8" />
      </g>
      <path d="M44 84 V128 M58 92 V112 M74 60 100 46 126 58" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <path d="M156 88 V130" fill="none" stroke="#d7eefa" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

// The rolled end of the fabric
export function Spiral() {
  return (
    <svg className="spiral" viewBox="0 0 40 80" preserveAspectRatio="none" aria-hidden="true">
      <ellipse cx="20" cy="40" rx="19" ry="39" />
      <path d="M20 7 C33 7 35 27 35 41 C35 58 30 70 20 70 C10 70 7 54 7 40 C7 26 11 16 20 16 C28 16 29 30 29 41 C29 53 26 61 20 61 C14 61 13 50 13 41 C13 32 15 26 20 26 C24 26 24 34 24 41 C24 48 22 52 20 52" />
    </svg>
  );
}

const drawings = {
  lantern: (
    <>
      <path d="M78 40a22 22 0 0 1 44 0" fill="none" />
      <path d="M70 62 100 40 130 62Z" />
      <path d="M72 62h56l8 84H64Z" fill="#fff" />
      <path d="M100 84c16 18 18 28 14 38a15 15 0 0 1-28 0c-4-10 4-16 14-38Z" fill="#f9d94f" />
      <path d="M60 146h80v14H60Z" />
      <path d="M40 84 26 78M36 108H20M160 84l14-6M164 108h16" fill="none" />
    </>
  ),
  bottle: (
    <>
      <path d="M62 30h76v26H62Z" fill="#f9d94f" />
      <path d="M68 56h64v10c14 6 18 14 18 26v74a10 10 0 0 1-10 10H60a10 10 0 0 1-10-10V92c0-12 4-20 18-26Z" fill="#fff" />
      <path d="M50 96h100v48H50Z" />
      <path d="M100 104v32M84 120h32" fill="none" strokeWidth="7" />
    </>
  ),
  tree: (
    <>
      <path d="M100 150V120M50 92V74H150V92M100 120V50M50 120v-6M150 120v-6" fill="none" />
      <circle cx="100" cy="42" r="20" fill="#f9d94f" />
      <circle cx="50" cy="102" r="18" fill="#fff" />
      <circle cx="150" cy="102" r="18" fill="#fff" />
      <circle cx="100" cy="154" r="22" />
      <circle cx="100" cy="102" r="18" fill="#fff" />
    </>
  ),
  archive: (
    <>
      <path d="M44 24h84l26 26v126H44Z" fill="#fff" />
      <path d="M128 24v26h26" />
      <ellipse cx="99" cy="86" rx="32" ry="38" />
      <circle cx="99" cy="76" r="12" fill="#f9d94f" />
      <path d="M77 112c4-18 40-18 44 0" fill="#fff" />
      <path d="M66 142h66M66 158h44" fill="none" />
    </>
  ),
  sprout: (
    <>
      <path d="M58 122h84l-10 54H68Z" fill="#f9d94f" />
      <path d="M50 108h100v16H50Z" fill="#fff" />
      <path d="M100 108V58" fill="none" />
      <path d="M100 78C64 80 52 58 52 38c30-2 48 12 48 40Z" fill="#9fc9a8" />
      <path d="M100 62c0-26 18-38 46-36 2 24-14 40-46 36Z" fill="#c3dfc4" />
    </>
  ),
  globe: (
    <>
      <circle cx="100" cy="100" r="68" fill="#fff" />
      <path d="M100 32c-40 40-40 96 0 136M100 32c40 40 40 96 0 136M32 100h136M44 64h112M44 136h112" fill="none" />
      <path d="M128 40c-16 0-26 11-26 25 0 18 26 41 26 41s26-23 26-41c0-14-10-25-26-25Z" fill="#f9d94f" />
      <circle cx="128" cy="65" r="8" fill="#fff" />
    </>
  ),
  book: (
    <>
      <path d="M100 52C80 36 54 34 28 40v110c26-6 52-4 72 12Z" fill="#fff" />
      <path d="M100 52c20-16 46-18 72-12v110c-26-6-52-4-72 12Z" fill="#fff" />
      <path d="m44 74 8 8 14-18M44 112l8 8 14-18M118 80l36-6M118 104l36-6M118 128l36-6" fill="none" />
    </>
  ),
  cards: (
    <>
      <path d="m34 58 70-26 36 100-70 26Z" />
      <path d="M78 48h78v116H78Z" fill="#fff" />
      <circle cx="117" cy="88" r="18" fill="#f9d94f" />
      <path d="M90 132c6-24 48-24 54 0M94 150h46" fill="none" />
    </>
  ),
  ticket: (
    <>
      <path d="M24 60h152v26a14 14 0 0 0 0 28v26H24v-26a14 14 0 0 0 0-28Z" fill="#fff" />
      <path d="M128 60v80" fill="none" strokeDasharray="8 8" />
      <path d="m78 72 8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2Z" fill="#f9d94f" />
    </>
  ),
};

export function Art({ name }) {
  return (
    <svg className="art" viewBox="0 0 200 200" aria-hidden="true">
      {drawings[name]}
    </svg>
  );
}

// Shown in the Lamplets section until you add a screenshot
export function LanternScene() {
  const stars = [[60, 60], [130, 110], [210, 50], [470, 70], [540, 130], [590, 50], [400, 40], [90, 190]];
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="A glowing lantern over a path at dusk">
      <path fill="#2d6187" d="M0 0h640v400H0z" />
      {stars.map(([x, y]) => <circle key={x} cx={x} cy={y} r="3" fill="#fbe994" />)}
      <circle cx="320" cy="176" r="190" fill="#8db6de" opacity=".35" />
      <circle cx="320" cy="176" r="130" fill="#fbe994" opacity=".4" />
      <path d="M0 310C160 250 280 300 400 282s180-30 240-10v128H0Z" fill="#63b9c6" />
      <path d="M0 356c180-60 300-10 420-28s160-14 220 0v72H0Z" fill="#8fd8e2" />
      <path d="M290 400c10-50 46-60 40-104 22 34 34 56 80 104Z" fill="#fbe994" />
      <g stroke="#17405c" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
        <path d="M294 72a26 26 0 0 1 52 0" fill="none" />
        <path d="m270 104 50-36 50 36Z" fill="#f4d35e" />
        <path d="M276 104h88l12 134H264Z" fill="#fffdf0" />
        <path d="M320 138c26 30 30 46 22 62a24 24 0 0 1-44 0c-8-16 6-26 22-62Z" fill="#f4d35e" />
        <path d="M256 238h128v20H256Z" fill="#f4d35e" />
      </g>
    </svg>
  );
}
