import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import { Arrow, Overline, SlideButtons, useSwipe } from "./ui";
import styles from "./Process.module.css";

const stages = [
  {
    id: "rozmowa", label: "Rozmowa", title: "Pierwsza rozmowa",
    text: "Zaczynamy od Twoich potrzeb. Co ma się zmieścić w komodzie? Zastawa, kolekcja winyli, a może jedno i drugie?",
  },
  {
    id: "pomiar", label: "Pomiar", title: "Pomiar wnętrza",
    text: "Mierzymy ścianę i zaznaczamy położenie gniazdek oraz listew. Sprawdzamy, ile miejsca zostanie na otwieranie frontów.",
  },
  {
    id: "projekt", label: "Projekt", title: "Projekt mebla",
    text: "Na zastawę planujemy dwie półki, na płyty wyższą przegrodę. Razem dobieramy wykończenie frontów i blatu.",
  },
  {
    id: "wycena", label: "Wycena", title: "Wycena projektu",
    text: "Wyceniamy wykonanie i montaż. Pokazujemy, jak na cenę komody wpłynie wybór ryflowanych frontów i blatu z trawertynu.",
  },
  {
    id: "produkcja", label: "Produkcja", title: "W pracowni",
    text: "Po akceptacji projektu i wyceny docinamy elementy. Frezujemy fronty tak, by na całej szerokości komody zachować równy rytm żłobień.",
  },
  {
    id: "montaz", label: "Montaż", title: "Montaż i odbiór",
    text: "Poziomujemy komodę, osadzamy blat i regulujemy zawiasy. Razem sprawdzamy, czy każdy front otwiera się lekko i domyka bez oporu.",
  },
];

const photos = stages.filter(stage => stage.id !== "projekt");
const twoDigits = (value: number) => String(value).padStart(2, "0");

// These coordinates trace the cabinet in montaz.webp, so the plan and the
// finished piece share the same perspective, even when the frame resizes.
function Drawing({ project }: { project: boolean }) {
  return <svg className={styles.drawing} viewBox="0 0 1448 1086" fill="none" stroke="currentColor"
    strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
    <g className={styles.dimensions}>
      <path d="M257 455V315m1073 118V293M257 352l1073-22m-1089 38 32-32m1041 10 32-32"/>
      <path d="M1344 477h90m-116 347h116M1410 477v347m-15-332 30-30m-30 377 30-30"/>
      <g textAnchor="middle" fill="currentColor" stroke="none" fontSize="48" fontWeight="450" letterSpacing="2">
        <text transform="translate(793 315) rotate(-1.2)">1800 mm</text>
        <text transform="translate(1390 650) rotate(-90)">650 mm</text>
      </g>
    </g>
    {!project ? <path strokeDasharray="11 13" opacity=".8" d="M165 477 1232 460 1330 477V824L257 902 165 866ZM165 477l92 23 1073-23M257 500v402"/> :
      <g className={styles.blueprint}>
        <path pathLength="1" fill="#23170dd9" d="M165 477 1232 460 1330 477V799L257 873 165 838Z"/>
        <path pathLength="1" fill="#271c15" d="M188 847v17l78 36 1030-76v-23L257 873Z"/>
        <path pathLength="1" fill="#e7c69633" d="M165 477 1232 460 1330 477v20L257 522l-92-24ZM165 477l92 23 1073-23M257 500v373"/>
        <path pathLength="1" d="M551 515v338M830 509v324M1083 502v313M830 670l253-12m-253 24 253-12"/>
        <g transform="translate(950 0) skewY(-3)" strokeWidth="2.5">
          {[610, 762].map(y => <g key={y} transform={`translate(0 ${y})`}>
            {[0, 14, 28, 42].map(offset =>
              <path key={offset} pathLength="1" d={`M-75 ${offset}q11 13 34 13h82q22 0 34-13Z`}/>)}
          </g>)}
          <path pathLength="1" d="M162 820V590h18v230m0-220h15v220m0-231h19v231m0-221h13v220m0-225h23v225m0-225 16-3 42 225-16 3-42-225"/>
        </g>
        <path className={styles.flutes} strokeWidth="2" opacity=".7"
          d={Array.from({ length: 60 }, (_, i) => `M${265 + i * 9.42} ${522 - i * .22}V${872 - i * .65}`).join("")}/>
      </g>}
  </svg>;
}

function Comparison() {
  const [split, setSplit] = useState(50);
  return <div className={styles.compare} style={{ "--split": split + "%" } as CSSProperties}
    onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()}>
    <div className={styles.overlay} aria-hidden="true">
      <Drawing project/>
    </div>
    <div className={styles.seam} aria-hidden="true">
      <svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="m8 5-5 5 5 5m10-10 5 5-5 5"/>
      </svg>
    </div>
    <input type="range" min="0" max="100" value={split} aria-label="Udział rysunku"
      aria-valuetext={`${split}% rysunku, ${100-split}% gotowego mebla`}
      onChange={event => setSplit(event.target.valueAsNumber)}/>
    <div className={styles.modes}>
      <button aria-pressed={split === 100} onClick={() => setSplit(100)}>Rysunek</button>
      <button aria-pressed={split > 0 && split < 100} onClick={() => setSplit(50)}>Porównaj</button>
      <button aria-pressed={split === 0} onClick={() => setSplit(0)}>Gotowy mebel</button>
    </div>
  </div>;
}

function Scene({ id }: { id: string }) {
  const measured = id === "pomiar" || id === "projekt";
  const requested = measured ? "pomiar" : id;
  // Keep the last frame in view while the new one decodes. Only mount photos
  // the visitor has requested, and keep them for subsequent crossfades.
  const [ready, setReady] = useState([requested]);
  const [visible, setVisible] = useState(requested);
  useEffect(() => {
    if (ready.includes(requested)) setVisible(requested);
  }, [requested, ready]);

  return <div className={styles.scene}>
    {photos.map(stage => {
      const loaded = ready.includes(stage.id);
      if (!loaded && stage.id !== requested) return null;
      const src = `/process/${stage.id}.webp`;
      return <Image key={stage.id} alt="" width={1448} height={1086} src={src} overrideSrc={src}
        sizes="(max-width: 840px) 100vw, (min-width: 2440px) 1440px, 59vw"
        onLoad={loaded ? undefined : () => setReady(ids => [...ids, stage.id])}
        className={stage.id === visible ? styles.active : undefined}/>;
    })}
    {visible === requested && measured && <div aria-hidden="true"><Drawing key={id} project={id === "projekt"}/></div>}
    {visible === requested && id === "montaz" && <Comparison/>}
  </div>;
}

export default function Process({ quote }: { quote: () => void }) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const move = (delta: number) => setIndex(current => (current + delta + stages.length) % stages.length);
  const swipe = useSwipe(move);

  function handleKey(event: KeyboardEvent<HTMLButtonElement>, current: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const keys: Record<string, number> = {
      ArrowRight: (current + 1) % stages.length,
      ArrowLeft: (current + stages.length - 1) % stages.length,
      Home: 0,
      End: stages.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setIndex(next);
    tabs.current?.querySelectorAll("button")[next].focus({ preventScroll: true });
  }

  return <section id="wspolpraca" className={styles.process} aria-labelledby="process-title">
    <div className={styles.ruler} role="tablist" aria-label="Etapy współpracy" ref={tabs}>
      {stages.map((stage, i) =>
        <button key={stage.id} id={`krok-${stage.id}`} type="button" role="tab" aria-selected={index === i}
          aria-controls={`opis-${stage.id}`} tabIndex={index === i ? 0 : -1}
          onClick={() => setIndex(i)} onKeyDown={event => handleKey(event, i)}>
          <span aria-hidden="true">{twoDigits(i + 1)}</span>{stage.label}
        </button>)}
      <svg className={styles.cursor} aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
        style={{ left: `${(index + .5) * 100 / stages.length}%` }}>
        <path fill="currentColor" d="M12 0Q14 10 24 12Q14 14 12 24Q10 14 0 12Q10 10 12 0Z"/>
      </svg>
    </div>
    <div className={styles.story} {...swipe}>
      <Scene id={stages[index].id}/>
      <div className={styles.copy+" process-intro"}>
        <Overline>Jak pracujemy</Overline>
        <h2 id="process-title">Od rysunku <br/><em>do montażu.</em></h2>
        <div className={styles.panels} aria-live="polite" aria-atomic="true">
          {stages.map((stage, i) =>
            <div key={stage.id} id={`opis-${stage.id}`} role="tabpanel" aria-labelledby={`krok-${stage.id}`}
              tabIndex={i === index ? 0 : undefined} inert={i !== index}>
              <h3><span>{twoDigits(i + 1)} <small>/ {twoDigits(stages.length)}</small></span>{stage.title}</h3>
              <p>{stage.text}</p>
            </div>)}
        </div>
        <div className={styles.actions}>
          <SlideButtons move={move} labels={["Poprzedni etap", "Następny etap"]}/>
          <button type="button" className="text-link" onClick={quote} aria-haspopup="dialog">Wyceń podobny mebel <Arrow direction="out"/></button>
        </div>
      </div>
    </div>
  </section>;
}
