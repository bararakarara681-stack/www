import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Arrow, Modal, Overline, SlideButtons, nextIndex, useSwipe } from "./ui";
import { rooms } from "./data";

type Props = {
  index: number;
  onSelect: (i: number) => void;
  quote: () => void;
};

export default function Hero({ index, onSelect, quote }: Props) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [hotspot, setHotspot] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const room = rooms[index];

  function show(next: number) {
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
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const next = nextIndex(index, e.key === "ArrowLeft" ? -1 : 1);
      const target = e.target as HTMLElement;
      if (target.closest(".thumbnails, .markers")) {
        e.currentTarget.querySelectorAll<HTMLButtonElement>(".thumbnails button")[next]?.focus({ preventScroll: true });
      }
      show(next);
    }}>
    <div className="backdrop">
      <AnimatePresence initial={false}>
        <motion.div key={room.src} className={"scene scene-"+index}
          initial={{ opacity: 0, scale: reduced ? 1 : 1.045 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, transition: { delay: reduced ? 0 : .65, duration: 0 } }}
          transition={{ duration: reduced ? 0 : .65, scale: { duration: reduced ? 0 : 1.6, ease: [.22, .61, .36, 1] } }}>
          <Image unoptimized src={room.src} alt={room.alt} fill loading="eager" fetchPriority="high"/>
        </motion.div>
      </AnimatePresence>
    </div>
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
        <a className="btn filled" href="#realizacje">Zobacz realizacje <Arrow /></a>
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
            aria-label={`Pokaż projekt: ${r.name}`} onClick={() => show(i)}>
            <Image src={r.src} alt="" width={100} height={60} sizes="(max-width: 760px) 48px, 90px" fetchPriority="low"/>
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
