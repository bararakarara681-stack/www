import { memo, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Arrow, Overline, SlideButtons, nextIndex, platformIcons, useSwipe } from "./ui";
import { LightSwitch, Lighting } from "./Lighting";
import { RoomTrace } from "./RoomTrace";
import { company, rooms } from "./data";

type Props = {
  index: number;
  onSelect: (i: number) => void;
  onAdvance: (i: number) => void;
  suspended: boolean;
  visitGallery: () => void;
};

function saveData() {
  return (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
}

function Rating({ platform }: { platform: keyof typeof company.ratings }) {
  const score = company.ratings[platform];
  const label = score.toLocaleString("pl-PL", { minimumFractionDigits: 1 });
  return <div className="hero-rating" role="img" aria-label={`${platform} ${label} na 5`}>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      {platformIcons[platform]}
    </svg>
    {label}
    <svg className="rating-stars" viewBox="0 0 100 20" aria-hidden="true">
      <defs>
        <linearGradient id={`stars-${platform}`}>
          <stop offset={score / 5} stopColor="currentColor"/>
          <stop offset={score / 5} stopColor="currentColor" stopOpacity=".3"/>
        </linearGradient>
      </defs>
      <g fill={`url(#stars-${platform})`}>
        {[0, 1, 2, 3, 4].map(i => <path key={i} transform={`translate(${i * 20})`}
          d="M10 1 12.8 6.8 19 7.7 14.5 12.1 15.6 18.4 10 15.4 4.4 18.4 5.5 12.1 1 7.7 7.2 6.8Z"/>)}
      </g>
    </svg>
  </div>;
}

// Keep the previous photograph under the reveal until the new one has decoded.
const Backdrop = memo(function Backdrop({ index, load }: {
  index: number;
  load: (index: number) => Promise<void>;
}) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(index);
  const [failed, setFailed] = useState<number | null>(null);
  const room = rooms[visible];

  useEffect(() => {
    if (index === visible) return;
    let active = true;
    load(index).then(() => {
      if (!active) return;
      setFailed(null);
      setVisible(index);
    }, () => {
      if (!active) return;
      setFailed(index);
      setVisible(index);
    });
    return () => { active = false; };
  }, [index, visible, load]);

  const duration = reduced ? 0 : .85;
  return <div className="backdrop" aria-busy={visible !== index}>
    <AnimatePresence initial={false}>
      <motion.div key={room.src} className={"scene scene-"+visible}
        initial={{ maskPosition: "100% 0%" }}
        animate={{ maskPosition: "0% 0%" }}
        exit={{ opacity: 0, transition: { delay: duration, duration: 0 } }}
        transition={{ duration, ease: [.45, 0, .2, 1] }}>
        {failed === visible
          ? <Image src={room.src} alt={room.alt} fill sizes="100px"/>
          : <Image unoptimized src={room.src} alt={room.alt} fill loading="eager" fetchPriority="high"
              onError={() => setFailed(visible)}/>}
        <Lighting index={visible}/>
        <RoomTrace index={visible}/>
      </motion.div>
    </AnimatePresence>
  </div>;
});

export default function Hero({ index, onSelect, onAdvance, suspended, visitGallery }: Props) {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: .55 });
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 1100], ["0px", "82px"]);
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(false);
  const [night, setNight] = useState(false);

  const [hotspot, setHotspot] = useState<number | null>(null);
  const room = rooms[index];

  // Share a pending decode between the slideshow and manual navigation.
  const upcoming = useRef<{index: number; ready: Promise<void>} | null>(null);
  const load = useCallback((i: number) => {
    if (upcoming.current?.index === i) return upcoming.current.ready;
    const image = new window.Image();
    image.src = rooms[i].src;
    const ready = image.decode();
    upcoming.current = { index: i, ready };
    void ready.catch(() => {
      if (upcoming.current?.ready === ready) upcoming.current = null;
    });
    return ready;
  }, []);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const main = section.current!.closest("main")!;
    const syncVisibility = () => setActive(!document.hidden && !main.inert);
    const syncMotion = () => setPlaying(!preference.matches && !saveData());
    const menu = new MutationObserver(syncVisibility);
    menu.observe(main, { attributes: true, attributeFilter: ["inert"] });
    document.addEventListener("visibilitychange", syncVisibility);
    preference.addEventListener("change", syncMotion);
    syncMotion();
    syncVisibility();
    return () => {
      menu.disconnect();
      document.removeEventListener("visibilitychange", syncVisibility);
      preference.removeEventListener("change", syncMotion);
    };
  }, []);

  const running = active && playing && inView && !suspended && hotspot === null;
  useEffect(() => {
    if (!running) return;
    let cancelled = false;
    const next = nextIndex(index, 1);
    const ready = night ? load(next) : null;
    const timer = window.setTimeout(async () => {
      if (!night) {
        setNight(true);
        return;
      }
      try {
        await ready;
        if (cancelled) return;
        setNight(false);
        onAdvance(next);
      } catch {
        if (!cancelled) setPlaying(false);
      }
    }, 3000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [running, night, index, load, onAdvance]);

  function prepare(i: number) {
    if (i === index) return;
    if (saveData()) return;
    void load(i);
  }

  function show(next: number) {
    setPlaying(false);
    setNight(false);
    onSelect(next);
    setHotspot(null);
  }
  function move(delta: number) {
    show(nextIndex(index, delta));
  }
  const swipe = useSwipe(move);

  return <motion.section ref={section} id="start" data-night={night} style={{ "--drift": drift } as React.CSSProperties} className="hero" aria-label="Meble na wymiar" {...swipe}
    aria-roledescription="karuzela"
    onFocus={e => {
      if (e.target.matches(":focus-visible") && !e.target.closest(".hero-play")) setPlaying(false);
    }}
    onClick={() => setHotspot(null)}
    onKeyDown={e => {
      if (e.key === "Escape") setHotspot(null);
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const next = nextIndex(index, e.key === "ArrowLeft" ? -1 : 1);
      const target = e.target as HTMLElement;
      if (target.closest(".thumbnails, .markers")) {
        e.currentTarget.querySelectorAll<HTMLButtonElement>(".thumbnails button")[next]?.focus({ preventScroll: true });
      }
      show(next);
    }}>
    <Backdrop index={index} load={load}/>
    <div className="hero-tools">
      <div className="hero-ratings" role="group" aria-label="Średnie ocen">
        <Rating platform="Facebook"/>
        <Rating platform="Google"/>
      </div>
      <div className="hero-switches">
        <LightSwitch night={night} onChange={setNight}/>
        <button type="button" className="hero-play" onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Wstrzymaj pokaz wnętrz" : "Włącz pokaz wnętrz"}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M6 4h4v16H6zm8 0h4v16h-4z"/> : <path d="M7 3v18l14-9z"/>}
          </svg>
        </button>
      </div>
    </div>
    <div className="intro">
      <Overline><span className="room-caption" key={room.id}>{room.name}<span aria-hidden="true"> / </span>{room.title}</span></Overline>
      <div className="copy" key={room.src}>
        <h1>{room.headline} <br/><em>{room.phrase}</em></h1>
        <p>{room.body}</p>
      </div>
      <div className="actions">
        <a className="btn filled" href="#realizacje" onClick={visitGallery}>Zobacz realizacje <Arrow /></a>
        <a className="btn outline" href="#oferta">Poznaj ofertę</a>
      </div>
    </div>
    <div className="markers" key={room.name}>
      {room.details.map(({x, y, title, text}, n) =>
        <div className="marker" style={{left: x+"%", top: y+"%"}} key={title}>
          <button type="button" aria-label={title} aria-expanded={hotspot === n} aria-controls={`detail-${n}`}
            aria-describedby={hotspot === n ? `detail-${n}` : undefined}
            onClick={e => {e.stopPropagation(); setHotspot(hotspot === n ? null : n);}}
            onBlur={() => setHotspot(null)}>
            <span className="plus" />
          </button>
          <div className={`note ${x > 72 ? "to-left" : ""} ${y > 55 ? "above" : ""}`} id={`detail-${n}`} aria-hidden={hotspot !== n}>
            <strong>{title}</strong>{text}
          </div>
        </div>)}
    </div>
    <div className="hero-end">
      <div className="thumbnails" role="group" aria-label="Wybierz wnętrze">
        {rooms.map((r, i) =>
          <button type="button" key={r.id} aria-current={index === i ? "true" : undefined}
            onPointerEnter={()=>prepare(i)} onFocus={()=>prepare(i)}
            aria-label={`Pokaż projekt: ${r.name}`} onClick={() => show(i)}>
            <span className="room-thumb"><Image src={r.src} alt="" width={100} height={60} sizes="90px" fetchPriority="low"/></span>
            <span className="room-label">{r.name}</span>
          </button>)}
      </div>
      <a href="#oferta" className="scroll"><Arrow direction="down"/>Przewiń</a>
      <div className="control">
        <div className="progress" aria-hidden="true">
          <span className="current">0{index + 1}</span><span className="total">0{rooms.length}</span>
        </div>
        <span className="sr-only" role="status" aria-live={playing ? "off" : "polite"}>{index + 1} z {rooms.length}. {room.name}. {room.title}.</span>
        <SlideButtons move={move} labels={["Poprzedni projekt", "Następny projekt"]}/>
      </div>
    </div>
  </motion.section>;
}
