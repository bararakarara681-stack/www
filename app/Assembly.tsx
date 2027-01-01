import { memo, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Overline } from "./ui";
import styles from "./Assembly.module.css";

type Vector = [number, number, number];
type Part = {
  size: Vector;
  center: Vector;
  offset: Vector;
  start: number;
  finish: number;
  finishClass?: string;
};

// One unit represents 25 mm. All panels share the same fixed axonometric view,
// so only their front, upper and right faces are visible throughout assembly.
const parts: Part[] = [
  { size:[68, 2, 14], center:[0, 12, 0], offset:[0, 5, 0], start:0, finish:16, finishClass:styles.plinth },
  { size:[71.6, .8, 16.6], center:[0, 10.6, -.4], offset:[0, 1, 0], start:8, finish:22 },
  { size:[70, 22, .45], center:[0, -.8, -8.45], offset:[0, -4, -10], start:10, finish:32, finishClass:styles.back },
  ...[-35.4, 35.4].map((x): Part => ({
    size:[.8, 22, 16.6], center:[x, -.8, -.4], offset:[Math.sign(x) * 7, -3, 0], start:21, finish:42,
  })),
  { size:[.8, 22, 16.1], center:[0, -.8, -.15], offset:[0, -7, 0], start:24, finish:43 },
  { size:[34.6, .8, 15.8], center:[17.7, -.8, -.3], offset:[0, 0, 10], start:34, finish:53 },
  { size:[72, 1.2, 18], center:[0, -12.4, 0], offset:[0, -11, 0], start:44, finish:65, finishClass:styles.stone },
  ...[-27, -9, 9, 27].map((x, i): Part => ({
    size:[17.7, 22.4, .85], center:[x, -.45, 8.5], offset:[x * .10, 4, 14],
    start:54 + i * 6, finish:75 + i * 6, finishClass:styles.flutes,
  })),
];

const Model = memo(function Model() {
  return <div className={styles.model}>
    <div className={styles.shadow}/>
    {parts.map(({size, center, offset, start, finish, finishClass}, i) =>
      <div key={i} className={styles.part} style={{
        "--width": size[0] + "em", "--height": size[1] + "em", "--depth": size[2] + "em",
        "--distance": `clamp(0, (${finish} - var(--progress)) / ${finish - start}, 1)`,
        transform: `translate3d(${center.map((value, j) => `calc(${value}em + var(--distance) * ${offset[j]}em)`).join(",")})`,
      } as CSSProperties}>
        <div className={finishClass}>
          <div className={styles.front}/>
          <div className={styles.top}/>
          <div className={styles.side}/>
        </div>
      </div>
    )}
  </div>;
});

const Dimensions = memo(function Dimensions() {
  // Projected extension lines through the assembled cabinet's corners.
  return <svg className={styles.dimensions} viewBox="0 0 1000 680" fill="none" stroke="currentColor">
    <g strokeWidth="1.8">
      <path pathLength="1" d="M220 125V55M862 221V151M205 78l672 100M210 90l20-20M852 185l20-20"/>
      <path pathLength="1" d="M122 191H43M122 436H43M67 176v275M57 201l20-20M57 446l20-20"/>
      <path pathLength="1" d="M780 556v61M862 503v61M766 596l110-70M776 577l8 20M858 524l8 20"/>
    </g>
    <g fill="currentColor" stroke="none" textAnchor="middle">
      <text transform="translate(541 109) rotate(8.4)">1800 mm</text>
      <text transform="translate(48 314) rotate(-90)">650 mm</text>
      <text transform="translate(844 597) rotate(-32.8)">450 mm</text>
    </g>
  </svg>;
});

export default function Assembly() {
  const stage = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(100);
  const [playback, setPlayback] = useState<"idle" | "playing" | "paused">("idle");
  const manual = useRef(false);
  const replay = useRef<gsap.core.Tween | null>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const cursor = { value: 0 };
      if (!manual.current) setProgress(0);
      gsap.to(cursor, {
        value: 100, ease: "none",
        scrollTrigger: { trigger: stage.current, start: "top 94%", end: "center 56%", scrub: .65 },
        onUpdate() { if (!manual.current) setProgress(cursor.value); },
      });
      return () => {
        if (!manual.current) setProgress(100);
      };
    });
    return () => {
      media.revert();
      replay.current?.kill();
    };
  });

  function play() {
    if (playback === "playing") {
      replay.current?.pause();
      setPlayback("paused");
      return;
    }
    manual.current = true;
    setPlayback("playing");
    if (replay.current?.paused()) {
      replay.current.resume();
      return;
    }
    const cursor = { value: 0 };
    replay.current = gsap.to(cursor, {
      value: 100, duration: 6, ease: "none",
      onUpdate: () => setProgress(cursor.value),
      onComplete: () => setPlayback("idle"),
    });
  }

  return <section id="montaz-3d" className={styles.assembly} aria-labelledby="assembly-title">
    <div className={styles.intro}>
      <Overline>Montaż 3D</Overline>
      <h2 id="assembly-title">Komoda <br/><em>od środka.</em></h2>
      <p>Za ryflowanymi frontami kryją się dwie przestrzenie. Po lewej jest miejsce na winyle, po prawej półka na zastawę. Całość wieńczy blat z trawertynu.</p>
    </div>
    <div className={styles.stage} ref={stage} role="img"
      aria-label="Model komody z czterema frontami. Szerokość 1800 mm, wysokość 650 mm, głębokość 450 mm.">
      <div aria-hidden="true" style={{ "--progress": progress } as CSSProperties}>
        <Model/>
        <Dimensions/>
      </div>
    </div>
    <div className={styles.controls}>
      <div className={styles.legend}><span>Elementy</span><span>Gotowa komoda</span></div>
      <input type="range" min="0" max="100" aria-label="Postęp montażu komody"
        value={Math.round(progress)} aria-valuetext={Math.round(progress) + "%"} style={{ "--position": progress + "%" } as CSSProperties}
        onChange={event => {
          manual.current = true;
          replay.current?.kill();
          replay.current = null;
          setPlayback("idle");
          setProgress(event.target.valueAsNumber);
        }}/>
      <button type="button" onClick={play}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
          <path d={playback === "playing" ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M6 3v18l15-9z"}/>
        </svg>
        {playback === "playing" ? "Wstrzymaj montaż" : playback === "paused" ? "Wznów montaż" : "Odtwórz montaż"}
      </button>
    </div>
  </section>;
}
