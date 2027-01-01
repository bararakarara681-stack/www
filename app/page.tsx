"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { MotionConfig } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow, Overline, Wordmark } from "./ui";
import Navigation from "./Navigation";
import Hero from "./Hero";
import Gallery from "./Gallery";
import Reviews from "./Reviews";
import Brands from "./Brands";
import FurniturePlan from "./FurniturePlans";
import Materials from "./Materials";
import Process from "./Process";
import Guide from "./Guide";
import Quote, { type Draft } from "./Quote";
import { phone, phoneLabel, services, roomPreset, finishes, sideboard, type QuotePreset } from "./data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Studio() {
  const section = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".studio h2 span", {
        opacity: .8, y: 30, stagger: .2,
        scrollTrigger: { trigger: ".studio h2", start: "top 94%", end: "bottom 65%", scrub: .5 },
      });
      gsap.fromTo(".studio img", { scale: 1.12 }, {
        scale: 1, ease: "none",
        scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: .6 },
      });
    });
    return () => media.revert();
  }, { scope: section });

  return <section id="o-nas" ref={section} className="studio section">
    <div className="portrait">
      <Image src="/images/studio.webp" alt="Dłoń stolarza odmierzającego ołówkiem długość deski orzechowej" width={1000} height={1250} unoptimized/>
    </div>
    <div>
      <Overline>O nas</Overline>
      <h2><span>Wygoda</span> <span>zaczyna</span> <span>się od</span> <span><em>proporcji.</em></span></h2>
      <p>Wysokość blatu poczujesz przy krojeniu warzyw. Głębokość szafy docenisz, gdy powiesisz w niej zimowy płaszcz.</p>
      <p>W Proportio Studio właśnie takie codzienne sytuacje pomagają nam dobrać wymiary mebli, układ półek i sposób otwierania frontów. Każdy projekt zaczynamy od rozmowy o tym, jak mieszkasz.</p>
      <a className="text-link" href="#wspolpraca">Zobacz, jak pracujemy <Arrow direction="down"/></a>
    </div>
  </section>;
}

function ServiceDrawing({ selected, inline = false }: { selected: number | null; inline?: boolean }) {
  const plan = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    const layout = inline ? "(max-width: 760px)" : "(min-width: 761px)";
    media.add(`${layout} and (prefers-reduced-motion: no-preference)`, () => {
      const paths = plan.current!.querySelectorAll<SVGGeometryElement>("path,rect,circle,ellipse");
      const length = (_index: number, element: SVGGeometryElement) => element.getTotalLength();
      gsap.timeline({
        scrollTrigger: { trigger: plan.current, start: "top 94%", once: true },
      })
        .fromTo(paths, { strokeDasharray: length, strokeDashoffset: length, opacity: .1 },
          { strokeDashoffset: 0, opacity: 1, duration: .65, stagger: { amount: .35 }, ease: "power2.out", clearProps: "strokeDasharray,strokeDashoffset,opacity" })
        .from("text", { opacity: 0, duration: .35, stagger: .045 }, "-=.35");
    });
    return () => media.revert();
  }, { scope: plan, dependencies: [selected], revertOnUpdate: true });
  return <div className="plan" ref={plan}><FurniturePlan service={selected}/></div>;
}

function Offer({ quote, selected, setSelected }: {
  quote: () => void;
  selected: number | null;
  setSelected: (index: number | null) => void;
}) {

  return <section id="oferta" className="offer section">
    <div className="drawing">
      <Overline>Oferta</Overline>
      <h2>Meble <em>na wymiar</em></h2>
      <ServiceDrawing selected={selected}/>
    </div>
    <div className="services">
      {services.map(([title, description], i) =>
        <div className="service" key={title}>
          <h3><button aria-expanded={selected === i} aria-controls={`service-${i}`}
            onClick={() => setSelected(selected === i ? null : i)}>
            {title}<span className="plus"/>
          </button></h3>
          <div className="answer" id={`service-${i}`} inert={selected !== i}>
            <div>
              {selected === i && <ServiceDrawing selected={i} inline/>}
              <p>{description}</p>
              <button className="text-link" onClick={quote} aria-haspopup="dialog">Zapytaj o wycenę <Arrow direction="out"/></button>
            </div>
          </div>
        </div>)}
    </div>
  </section>;
}

export default function Page() {
  const [room, setRoom] = useState(0);
  const [reel, setReel] = useState(0);
  const [service, setService] = useState<number | null>(0);
  const [finish, setFinish] = useState(1);
  const [draft, setDraft] = useState<Draft | null>(null);
  const saved = useRef(new Map<string, Draft>());

  function open(preset?: QuotePreset) {
    const type = preset?.type ?? saved.current.get("last")?.type ?? services[0][0];
    const existing = saved.current.get(type);
    const inspiration = preset?.inspiration ?? existing?.inspiration;
    setDraft({ town: "", size: "", details: "", ...existing, type, inspiration });
  }

  function close(value: Draft) {
    saved.current.set(value.type, value);
    saved.current.set("last", value);
    setDraft(null);
  }

  function openForSection(section: string) {
    if (section === "start") return open(roomPreset(room));
    if (section === "realizacje") return open(roomPreset(reel));
    if (section === "materialy") return open({type: services[0][0], inspiration: finishes[finish]});
    if (section === "oferta" && service !== null) return open({type: services[service][0]});
    open();
  }

  return <MotionConfig reducedMotion="user">
    <a className="skip" href="#start">Przejdź do treści</a>
    <Navigation quote={openForSection}/>
    <main>
      <Hero index={room} onSelect={setRoom} quote={() => openForSection("start")} />
      <Studio />
      <Offer selected={service} setSelected={setService} quote={() => openForSection("oferta")} />
      <Brands />
      <Gallery index={reel} onSelect={setReel} suspended={!!draft} quote={() => openForSection("realizacje")} />
      <Materials selected={finish} onSelect={setFinish} quote={() => openForSection("materialy")} />
      <Process quote={() => open(sideboard)} />
      <Reviews />
      <Guide quote={() => open()} />
    </main>
    <footer id="kontakt">
      <div className="contact section">
        <Overline>Kontakt</Overline>
        <h2>Porozmawiajmy<br/><em>o Twoim wnętrzu.</em></h2>
        <div className="actions">
          <button className="btn filled" onClick={() => open()} aria-haspopup="dialog">Zapytaj o wycenę <Arrow direction="out"/></button>
          <a className="phone" href={"tel:"+phone}>{phoneLabel}</a>
        </div>
      </div>
      <div className="footer-line">
        <Wordmark />
        <div className="social">
          <a href="https://www.instagram.com/proportioeu/" target="_blank" rel="noopener noreferrer">Instagram <Arrow direction="out"/></a>
          <a href="https://www.tiktok.com/@proportioeu" target="_blank" rel="noopener noreferrer">TikTok <Arrow direction="out"/></a>
        </div>
        <a href="#start" className="circle" aria-label="Wróć na górę"><Arrow direction="up"/></a>
      </div>
    </footer>
    {draft && <Quote initial={draft} close={close}/>}
  </MotionConfig>;
}
