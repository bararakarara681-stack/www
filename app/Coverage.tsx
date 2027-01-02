import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { Overline } from "./ui";
import styles from "./Coverage.module.css";

// Natural Earth 1:10m, public domain. Simplified in the same conic projection as the city centres.
const border = "M277,492 274,478 265,475 260,456 257,458 253,455 248,455 246,457 244,453 235,450 235,447 230,444 232,448 221,451 216,446 215,440 209,439 206,435 216,429 214,427 214,421 209,425 203,424 197,427 196,424 193,425 193,420 189,420 185,417 185,414 168,409 167,411 175,428 172,427 171,429 165,430 154,439 149,434 148,428 143,420 138,417 138,414 133,414 129,409 131,408 130,406 138,403 141,397 143,397 138,390 132,388 130,391 124,389 118,392 119,387 117,385 111,386 108,380 101,380 89,374 84,376 84,372 79,365 79,358 75,357 73,354 72,357 66,353 63,356 65,359 64,367 54,367 65,345 68,331 65,326 65,315 52,308 54,297 47,283 53,274 54,266 58,260 54,257 56,246 49,241 48,232 48,229 53,223 52,219 54,216 33,193 30,193 28,190 30,188 30,181 42,172 44,166 43,161 47,156 45,154 44,139 41,133 40,116 42,116 43,112 47,118 55,122 57,126 59,121 56,121 55,115 57,111 59,111 60,104 58,108 56,103 50,102 50,99 48,99 46,101 49,103 44,106 37,98 39,95 49,97 69,88 125,72 139,70 136,72 137,73 142,72 141,71 144,71 144,69 140,69 150,64 148,62 147,64 149,60 156,53 155,54 157,54 157,51 162,47 180,44 186,38 202,31 230,25 252,24 274,37 277,41 277,45 271,36 257,29 256,33 260,37 260,42 262,41 265,60 286,68 306,65 317,58 325,60 440,63 476,63 480,61 482,57 489,59 493,62 494,66 497,65 509,71 516,79 518,89 516,92 518,94 525,124 535,145 537,154 544,164 542,171 545,174 546,180 547,203 538,211 525,217 512,236 510,242 512,244 511,246 523,249 524,251 528,250 529,255 534,255 536,258 539,266 536,270 535,279 537,284 533,289 533,296 535,305 543,316 540,326 555,340 553,342 557,346 557,351 560,353 561,357 571,364 569,366 563,366 561,369 565,372 565,375 568,376 571,391 566,396 565,404 548,408 541,420 535,424 520,443 495,482 496,495 499,497 500,507 498,518 499,516 508,523 509,530 507,531 502,527 496,528 492,524 481,524 478,521 471,520 470,517 461,516 454,504 447,500 444,503 437,497 425,498 415,495 412,500 404,498 402,500 405,501 405,504 402,504 396,510 389,507 383,500 378,500 376,503 373,503 368,500 368,502 361,502 360,506 351,509 347,521 342,517 338,517 335,520 329,518 333,513 331,511 330,501 322,501 323,498 318,497 316,489 312,484 306,490 300,491 297,501 294,502 289,501 285,503 284,493Z";

// Coordinates in the 600 × 560 drawing. Distances are great-circle kilometres from Radomsko.
const cities = [
  { name: "Łódź", x: 311, y: 294, km: 77, left: true, curve: "Q295 324" },
  { name: "Warszawa", x: 394, y: 252, km: 168, curve: "Q335 287" },
  { name: "Kraków", x: 340, y: 443, km: 117, curve: "Q344 394" },
  { name: "Wrocław", x: 178, y: 350, km: 168, left: true, curve: "Q245 326" },
  { name: "Katowice", x: 288, y: 426, km: 94, left: true, curve: "Q287 386" },
  { name: "Poznań", x: 175, y: 236, km: 229, left: true, curve: "Q210 325" },
  { name: "Gdańsk", x: 268, y: 67, km: 369, curve: "Q340 204" },
  { name: "Szczecin", x: 54, y: 141, km: 424, curve: "C180 319 255 170" },
  { name: "Lublin", x: 482, y: 334, km: 219, curve: "Q390 316" },
  { name: "Białystok", x: 505, y: 168, km: 342, left: true, curve: "Q402 293" },
];

type City = typeof cities[number];

function route({ x, y, curve }: City) {
  return `M311 355 ${curve} ${x} ${y}`;
}

function Drawing({ active }: { active: City | null }) {
  return <svg viewBox="0 0 600 560" aria-hidden="true" fill="none" stroke="currentColor">
    <defs>
      <pattern id="engraving" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
        <path d="M0 0V5" strokeWidth="1.5" />
      </pattern>
      <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M48 0H0V48" />
      </pattern>
    </defs>
    <rect x="1" y="1" width="598" height="558" fill="url(#grid)" stroke="none" opacity=".18" />
    <path d="M0 24H600M0 531H600M28 0V560M571 0V560M311 0V560M0 355H600" opacity=".38" strokeDasharray="5 6" />
    <path d="M18 24H38M28 14V34M561 24H581M571 14V34M18 531H38M28 521V541M561 531H581M571 521V541" />
    <g transform="translate(80 470)">
      <circle r="24" opacity=".6" />
      <path d="M0-39 7 0 0 39 -7 0Z M-34 0H34 M-20-20 20 20M20-20-20 20" />
      <path d="M0-39 7 0H0L-7 0 0 39Z" fill="currentColor" />
      <text y="-46" textAnchor="middle" fill="currentColor" stroke="none" fontSize="16">N</text>
    </g>
    <path d={border} fill="url(#engraving)" opacity=".55" transform="translate(4 6)" />
    <path d={border} fill="var(--paper)" strokeWidth="1.6" className={styles.outline} pathLength="1" />
    <path d={border} fill="url(#engraving)" opacity=".13" />
    <g opacity=".25" strokeDasharray="3 5">
      <circle cx="311" cy="355" r="87" />
      <circle cx="311" cy="355" r="174" />
      <circle cx="311" cy="355" r="261" />
    </g>
    <g strokeWidth="1.35" opacity={active ? .36 : .82}>
      {cities.map((city, i) => <path key={city.name} className={styles.route}
        style={{ animationDelay: `${.6+i*.09}s` }} d={route(city)} pathLength="1" />)}
    </g>
    {active && <path key={active.name} className={styles.selected} strokeWidth="3.5"
      d={route(active)} pathLength="1" />}
    <g transform="translate(311 355)" fill="currentColor">
      <circle className={styles.pulse} r="18" opacity=".18" />
      <circle r="12" fill="var(--paper)" strokeWidth="2" />
      <circle r="6" />
    </g>
  </svg>;
}

export default function Coverage() {
  const chart = useRef<HTMLDivElement>(null);
  const drawn = useInView(chart, { once: true, amount: .3 });
  const [active, select] = useState<City | null>(null);

  return <section id="zasieg" aria-labelledby="coverage-title" className={styles.coverage}>
    <div className={styles.story}>
      <Overline>Gdzie działamy</Overline>
      <h2 id="coverage-title">
        Produkujemy <em>w Radomsku.</em> Działamy <em>w całej Polsce.</em>
      </h2>
      <p>Na pomiar i montaż mebli dojeżdżamy także do mniejszych miejscowości. W zapytaniu o wycenę podaj, dokąd mamy dostarczyć zabudowę.</p>
      <div className={styles.workshop} aria-hidden="true" />
    </div>
    <div className={styles.atlas}>
      <div ref={chart} className={styles.map} data-drawn={drawn}>
        <Drawing active={active} />
        <strong className={styles.origin}>Radomsko</strong>
        {cities.map(city => <button key={city.name}
          className={styles.city} data-left={city.left}
          style={{ left: `${city.x/6}%`, top: `${city.y/560*100}%` }}
          aria-pressed={active === city} onClick={() => select(active === city ? null : city)}>
          <span>{city.name}</span>
        </button>)}
      </div>
      <div className={styles.legend} role="status">
        {active ? <><b>Radomsko — {active.name}</b><span>{active.km} km w linii prostej</span></>
          : <><b>Wybierz miasto</b><span>Sprawdź odległość od pracowni</span></>}
      </div>
    </div>
  </section>;
}
