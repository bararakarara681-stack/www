import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { rooms } from "./data";
import { Modal, Overline, SlideButtons, nextIndex, useSwipe } from "./ui";
gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Gallery() {
  const [current, setCurrent] = useState<number | null>(null);
  const section = useRef<HTMLElement>(null);
  const move = (delta: number) => setCurrent(i => nextIndex(i ?? 0, delta));
  const swipe = useSwipe(move);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 961px) and (prefers-reduced-motion: no-preference)", () => {
      ScrollTrigger.create({
        trigger: ".gallery-caption", pin: true, pinSpacing: false, start: "top 25%",
        endTrigger: ".gallery-list", end: () => "bottom " + (window.innerHeight * .25 + section.current!.querySelector(".gallery-caption")!.clientHeight),
      });
    });
    return () => media.revert();
  }, { scope: section });

  return <section id="projekty" ref={section} className="gallery section">
    <div className="gallery-caption">
      <Overline>Projekty</Overline>
      <h2>Koncepcje<br/><em>wnętrz</em></h2>
      <p>Zobacz, jak łączymy drewno, kamień i światło w&nbsp;czterech wizualizacjach zabudów na wymiar.</p>
    </div>
    <div className="gallery-list">
      {rooms.map((room, i) => <button key={room.src} onClick={() => setCurrent(i)} aria-haspopup="dialog">
        <span className="frame"><Image unoptimized width={1672} height={941} src={room.src} alt=""/><span className="circle"><span className="plus"/></span></span>
        <span className="sr-only">Powiększ </span><span className="caption"><span>{room.title}</span><small>{room.name}</small></span>
      </button>)}
    </div>
    {current !== null && <Modal label="Wizualizacje wnętrz" name="lightbox" close={() => setCurrent(null)} move={move}>
      <div {...swipe}>
        <Image key={current} unoptimized src={rooms[current].src} alt={rooms[current].alt} width={1672} height={941}/>
        <div className="caption">
          <span aria-live="polite">{rooms[current].title}</span>
          <SlideButtons move={move}/>
        </div>
        <div className="materials">
          {rooms[current].details.map(d => <p key={d.title}><b>{d.title}</b> {d.text}</p>)}
        </div>
      </div>
    </Modal>}
  </section>;
}
