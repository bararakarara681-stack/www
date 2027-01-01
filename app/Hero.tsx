import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Arrow, Overline, SlideButtons, nextIndex, useSwipe } from "./ui";
import { rooms } from "./data";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [hotspot, setHotspot] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const room = rooms[index];

  function show(next: number) {
    setIndex(next);
    setHotspot(null);
  }
  function move(delta: number) {
    show(nextIndex(index, delta));
  }
  const swipe = useSwipe(move);

  return <section id="start" className="hero" aria-label="Meble na wymiar" {...swipe}
    onClick={() => setHotspot(null)}
    onKeyDown={e => {
      if (e.key === "Escape") setHotspot(null);
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    }}>
    <div className="backdrop">
      <AnimatePresence initial={false}>
        <motion.div key={room.src} className={"scene scene-"+index}
          initial={{ opacity: 0, scale: reduced ? 1 : 1.045 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, transition: { delay: reduced ? 0 : .65, duration: 0 } }}
          transition={{ duration: reduced ? 0 : .65, scale: { duration: reduced ? 0 : 1.6, ease: [.22, .61, .36, 1] } }}>
          <Image unoptimized src={room.src} alt={room.alt} fill preload={index === 0}/>
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="intro">
      <Overline>Proportio Studio</Overline>
      <div className="copy" key={room.src}>
        <h1>{room.headline}<br/><em>{room.phrase}</em></h1>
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
      <div className="progress">
        <span className="current" aria-live="polite" aria-atomic="true">0{index + 1}<span className="sr-only"> {room.name}</span></span>
        <div className="rail">
          {rooms.map((r, i) => <button key={r.name} aria-current={index === i ? "true" : undefined} aria-label={`Pokaż projekt: ${r.name}`} onClick={() => show(i)} />)}
          <span style={{transform: `translateX(${index * 100}%)`}} />
        </div>
        <span className="total">0{rooms.length}</span>
      </div>
      <a href="#o-nas" className="scroll"><Arrow direction="down"/>Przewiń</a>
      <div className="control">
        <span key={index}>{room.name}</span>
        <SlideButtons move={move} />
      </div>
    </div>
  </section>;
}
