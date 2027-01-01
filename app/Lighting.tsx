import { useId } from "react";
import styles from "./Lighting.module.css";

// Paths follow the fixtures in the uncropped photographs (1000 × 563).
const fixtures = [
  "M413 141H949 M297 219H715",
  "M382 90H531 M551 105H750 M551 177H750 M551 249H750 M782 90H875",
  "M250 20H388 M249 88H458 M250 198H352 M250 289H352 M417 161H505 M420 251H505 M852 22H921 M852 91H921 M852 251H921",
  "M147 194H260 M523 0Q516 111 524 168Q533 243 645 248Q761 249 767 164Q774 88 768 0",
];

export function Lighting({ index }: { index: number }) {
  const id = useId();
  return <div className={styles.lighting} aria-hidden="true">
    <svg viewBox="0 0 1000 563" fill="none">
      <defs>
        <path id={id} d={fixtures[index]} strokeLinecap="round"/>
        <filter id={`${id}-soft`} filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="563">
          <feGaussianBlur stdDeviation="30"/>
        </filter>
        <mask id={`${id}-light`}>
          <rect width="100%" height="100%" fill="white"/>
          <use href={`#${id}`} stroke="black" strokeWidth="92" filter={`url(#${id}-soft)`}/>
          {index === 2 && <ellipse cx="669" cy="142" rx="91" ry="138" fill="black" opacity=".8" filter={`url(#${id}-soft)`}/>}
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="#061021" opacity=".69" mask={`url(#${id}-light)`}/>
      <use href={`#${id}`} stroke="#ff9a41" strokeWidth="19" opacity=".58" filter={`url(#${id}-soft)`}/>
      <use href={`#${id}`} stroke="#ffc16b" strokeWidth="6" className={styles.halo}/>
      <use href={`#${id}`} stroke="#fff1bc" strokeWidth="1.5"/>
    </svg>
  </div>;
}

export function LightSwitch({ night, onChange }: { night: boolean; onChange: (night: boolean) => void }) {
  return <button type="button" className={styles.switch} aria-label="Oświetlenie nocne"
    aria-pressed={night} title={night ? "Przełącz na dzień" : "Przełącz na noc"}
    onClick={() => onChange(!night)}>
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {night ? <>
        <circle cx="12" cy="12" r="4.5"/>
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
      </> : <>
        <path d="M20.75 14a9.1 9.1 0 0 1-11-11 9.1 9.1 0 1 0 11 11Z"/>
        <path d="M17 3v5m-2.5-2.5h5"/>
      </>}
    </svg>
  </button>;
}
