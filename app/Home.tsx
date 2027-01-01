"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { MotionConfig } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow, Overline } from "./ui";
import Navigation from "./Navigation";
import Hero from "./Hero";
import Gallery from "./Gallery";
import Reviews from "./Reviews";
import Brands from "./Brands";
import FurniturePlan from "./FurniturePlans";
import StudioFooter from "./StudioFooter";
import AnimatedContent from "./bits/AnimatedContent";
import BlurText from "./bits/BlurText";
import Process from "./Process";
import Guide from "./Guide";
import dynamic from "next/dynamic";
import type { Draft } from "./Quote";
import { phone, phoneLabel, services, roomPreset, showReviews, sideboard, type QuotePreset } from "./data";

const Quote = dynamic(() => import("./Quote"));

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
    <AnimatedContent className="portrait" distance={0} duration={.92} wipe="up">
      <Image src="/images/studio.webp" alt="Dłoń stolarza odmierzającego ołówkiem długość deski orzechowej" width={1000} height={1250} sizes="(max-width:760px) 90vw, 42vw" fetchPriority="low"/>
    </AnimatedContent>
    <AnimatedContent distance={0} duration={.5}>
      <Overline>O nas</Overline>
      <h2><span>Wygoda</span> <span>zaczyna</span> <span>się od</span> <span><em>proporcji.</em></span></h2>
      <p>Wysokość blatu poczujesz przy krojeniu warzyw. Głębokość szafy docenisz, gdy powiesisz w niej zimowy płaszcz.</p>
      <p>W Proportio Studio właśnie takie codzienne sytuacje pomagają nam dobrać wymiary mebli, układ półek i sposób otwierania frontów. Każdy projekt zaczynamy od rozmowy o tym, jak mieszkasz.</p>
      <a className="text-link" href="#wspolpraca">Zobacz, jak pracujemy <Arrow direction="down"/></a>
    </AnimatedContent>
  </section>;
}

function ServiceDrawing({ selected, inline = false }: { selected: number | null; inline?: boolean }) {
  const plan = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    const layout = inline ? "(max-width: 760px)" : "(min-width: 761px)";
    media.add(`${layout} and (prefers-reduced-motion: no-preference)`, () => {
      const paths = Array.from(plan.current!.querySelectorAll<SVGGeometryElement>("path,rect,circle,ellipse"));
      const layer = (name:string) => paths.filter(el => (el.closest("[data-layer]")?.getAttribute("data-layer") ?? "details") === name);
      const length = (_index: number, element: SVGGeometryElement) => element.getTotalLength();
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: plan.current, start: "top 94%", once: true },
      });
      for (const [phase, name] of ["case", "details", "dimensions"].entries()) {
        const elements = layer(name);
        if (!elements.length) continue;
        timeline.fromTo(elements, { strokeDasharray:length, strokeDashoffset:length, opacity:0 },
          { strokeDashoffset:0, opacity:1, duration:.46, stagger:{amount:.2}, ease:"power2.out",
            clearProps:"strokeDasharray,strokeDashoffset,opacity" },phase*.3);
      }
      timeline.from("text", { opacity:0, duration:.3, stagger:.04 },.98);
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
    <Brands />
  </section>;
}

export default function Home({ children }: { children: React.ReactNode }) {
  const [room, setRoom] = useState(0);
  const [reel, setReel] = useState(0);
  const [service, setService] = useState<number | null>(0);
  const [galleryRequested, requestGallery] = useState(false);
  const [pinnedReel, setPinnedReel] = useState(false);
  const preference = useRef<QuotePreset | null>(null);
  function selectRoom(index: number) {
    setRoom(index);
    setReel(index);
    setPinnedReel(true);
    preference.current = roomPreset(index);
  }
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saved] = useState(() => new Map<string, Draft>());

  function open(preset?: QuotePreset) {
    const target = preset ?? preference.current ?? {type: services[0][0]};
    const existing = saved.get(target.type);
    // A removed photo stays removed when the same entry point is used again.
    const suggested = target.inspiration;
    const changed = suggested && suggested.id !== existing?.inspiration?.id
      && suggested.id !== existing?.dismissedInspiration;
    setDraft({
      town: "", size: "", details: "", answers: {}, step: 1,
      ...existing, type: target.type,
      ...(changed ? { step: 1, inspiration: suggested, dismissedInspiration: undefined } : {}),
    });
  }

  function close(value: Draft) {
    saved.set(value.type, value);
    preference.current = {type: value.type, inspiration: value.inspiration};
    setDraft(null);
  }

  function openForSection(section: string) {
    if (section === "start") return open(roomPreset(room));
    if (section === "realizacje") return open(roomPreset(reel));
    if (section === "oferta" && service !== null) return open({type: services[service][0]});
    if (section === "wspolpraca") return open(sideboard);
    open();
  }

  return <MotionConfig reducedMotion="user">
    <a className="skip" href="#start">Przejdź do treści</a>
    <Navigation quote={openForSection}/>
    <main className="home">
      <Hero index={room} onSelect={selectRoom} visitGallery={() => { selectRoom(room); requestGallery(true); }} quote={() => openForSection("start")} />
      <Studio />
      <Offer selected={service} setSelected={index=>{
        setService(index);
        if(index!==null) preference.current = {type:services[index][0]};
      }} quote={() => openForSection("oferta")} />
      <Gallery requested={galleryRequested} index={reel} pinned={pinnedReel} onSelect={(index, manual) => {
        setReel(index);
        if (manual) {
          setPinnedReel(true);
          preference.current = roomPreset(index);
        }
      }} suspended={!!draft} quote={() => openForSection("realizacje")} />
      <Process quote={() => open(sideboard)} />
      {showReviews && <Reviews />}
      <Guide quote={() => open()} />
      {children}
    </main>
    <footer id="kontakt">
      <div className="contact section">
        <Image className="contact-photo" src="/images/garderoba.webp" alt="" fill sizes="100vw" fetchPriority="low"/>
        <Overline>Kontakt</Overline>
        <h2>Porozmawiajmy<em className="blur-title"><BlurText text="o Twoim wnętrzu." delay={55} stepDuration={.21} animateBy="words"/></em></h2>
        <div className="actions">
          <button className="btn filled" onClick={() => open()} aria-haspopup="dialog">Zapytaj o wycenę <Arrow direction="out"/></button>
          <a className="phone" href={"tel:"+phone}>{phoneLabel}</a>
        </div>
      </div>
      <StudioFooter/>
    </footer>
    {draft && <Quote drafts={saved} initial={draft} close={close}/>}
  </MotionConfig>;
}
