import { marquee } from "../content.js";
import { LemonSlice } from "./Art.jsx";

// The list is drawn twice so the loop has no visible jump.
export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {marquee.map((word) => (
              <li key={word}>{word}<LemonSlice /></li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
