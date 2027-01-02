import { useState } from "react";
import Image from "next/image";

const brands = [
  ["gtv", "GTV", 106, 30],
  ["hafele", "Häfele", 153, 36],
  ["blum", "Blum", 143, 34],
  ["kronospan", "Kronospan", 156, 20],
  ["egger", "Egger", 139, 27],
  ["peka", "Peka", 101, 38],
] as const;

export default function Brands() {
  const [paused, setPaused] = useState(false);

  return <section className="brands" aria-label="Materiały i okucia meblowe">
    <span className="brand-label">Materiały i okucia</span>
    <div className="brand-window">
      <div className="brand-track" style={{ animationPlayState: paused ? "paused" : "running" }}>
        {[0, 1].map(copy => <ul key={copy} aria-hidden={copy === 1}>
          {brands.map(([file, label, width, height]) =>
            <li key={file}><Image fetchPriority="low" src={`/brands/${file}.svg`} alt={label} width={width} height={height} unoptimized /></li>)}
        </ul>)}
      </div>
    </div>
    <button className="circle" aria-label={paused ? "Wznów przewijanie marek" : "Wstrzymaj przewijanie marek"} onClick={() => setPaused(!paused)}>
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
        <path d={paused ? "M6 4v16l14-8Z" : "M6 4h4v16H6zm8 0h4v16h-4z"} />
      </svg>
    </button>
  </section>;
}
