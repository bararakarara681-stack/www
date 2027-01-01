import { memo, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Arrow, Modal, Overline, SlideButtons, nextIndex, useSwipe } from "./ui";
import { RoomTrace } from "./RoomTrace";
import { rooms } from "./data";

type Props = {
  index: number;
  onSelect: (i: number) => void;
  quote: () => void;
  visitGallery: () => void;
};

// Only fade the previous photograph out when the next one is ready to paint.
const Backdrop = memo(function Backdrop({ index, pinned, load }: {
  index: number;
  pinned: boolean;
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

  const duration = reduced ? 0 : .42;
  return <div className="backdrop" aria-busy={visible !== index}>
    <AnimatePresence initial={false}>
      <motion.div key={room.src} className={"scene scene-"+visible}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { delay: duration, duration: 0 } }}
        transition={{ duration }}>
        {failed === visible
          ? <Image src={room.src} alt={room.alt} fill sizes="100px"/>
          : <Image unoptimized src={room.src} alt={room.alt} fill loading="eager" fetchPriority="high"
              onError={() => setFailed(visible)}/>}
        <RoomTrace index={visible} pinned={pinned}/>
      </motion.div>
    </AnimatePresence>
  </div>;
});

export default function Hero({ index, onSelect, quote, visitGallery }: Props) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [hotspot, setHotspot] = useState<number | null>(null);
  const [pinned, setPinned] = useState(false);
  const room = rooms[index];

  // Decode only the image the visitor is about to select.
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

  function prepare(i: number) {
    if (i === index) return;
    if ((navigator as Navigator & {connection?: {saveData?: boolean}}).connection?.saveData) return;
    void load(i);
  }

  function show(next: number) {
    setPinned(false);
    onSelect(next);
    setHotspot(null);
  }
  function move(delta: number) {
    show(nextIndex(index, delta));
  }
  const swipe = useSwipe(move);

  return <>
  <section id="start" className="hero" aria-label="Meble na wymiar" {...swipe}
    aria-roledescription="karuzela"
    onClick={() => setHotspot(null)}
    onKeyDown={e => {
      if (e.key === "Escape") setHotspot(null);
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const next = nextIndex(index, e.key === "ArrowLeft" ? -1 : 1);
      const target = e.target as HTMLElement;
      if (target.closest(".thumbnails, .markers")) {
        e.currentTarget.querySelectorAll<HTMLButtonElement>(".thumbnails button")[next]?.focus({ preventScroll: true });
      }
      show(next);
    }}>
    <Backdrop index={index} pinned={pinned} load={load}/>
    <button className="toggle-trace" aria-pressed={pinned} onClick={()=>setPinned(!pinned)}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M8 4l9 5v10"/>
      </svg>{pinned ? "Ukryj rysunek" : "Rysunek"}
    </button>
    <button className="show-details" onClick={() => setDetailsOpen(true)} aria-haspopup="dialog">
      <span className="plus" aria-hidden="true" /> Detale
    </button>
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
    <div hidden={pinned} className="markers" key={room.name}>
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
            <span className="room-thumb"><Image src={r.src} alt="" width={100} height={60}
              sizes="(max-width: 760px) min(20vw, 106px), clamp(68px, 6vw, 100px)" fetchPriority="low"/></span>
            <span className="room-label">{r.name}</span>
          </button>)}
      </div>
      <a href="#o-nas" className="scroll"><Arrow direction="down"/>Przewiń</a>
      <div className="control">
        <div className="progress" aria-hidden="true">
          <span className="current">0{index + 1}</span><span className="total">0{rooms.length}</span>
        </div>
        <span className="sr-only" role="status">{index + 1} z {rooms.length}. {room.name}. {room.title}.</span>
        <SlideButtons move={move} labels={["Poprzedni projekt", "Następny projekt"]}/>
      </div>
    </div>
  </section>
  {detailsOpen && <Modal label={room.name + " — detale"} name="room-dialog" close={() => setDetailsOpen(false)}>
    <Image unoptimized width={1672} height={941} src={room.src} alt={room.alt}/>
    <div className="room-info">
      <Overline>{room.name}</Overline>
      <h2>{room.title}</h2>
      <dl>
        {room.details.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
      </dl>
      <button className="text-link" onClick={() => {setDetailsOpen(false); quote();}}>Zapytaj o wycenę <Arrow direction="out"/></button>
    </div>
  </Modal>}
  </>;
}
