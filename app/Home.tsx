"use client";

import { useCallback, useState, useRef } from "react";
import { MotionConfig } from "motion/react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow, Overline, PhoneIcon } from "./ui";
import Navigation from "./Navigation";
import StudioIntro from "./StudioIntro";
import Hero from "./Hero";
import "./finishing.css";
import Gallery from "./Gallery";
import Reviews from "./Reviews";
import Brands from "./Brands";
import type { View } from "./Cutaway";
import FurniturePlan from "./FurniturePlans";
import StudioFooter from "./StudioFooter";
import BlurText from "./bits/BlurText";
import Process from "./Process";
import Guide from "./Guide";
import Coverage from "./Coverage";
import SocialDock from "./SocialDock";
import QuickContact from "./QuickContact";
import Image from "next/image";
import dynamic from "next/dynamic";
import type { Draft } from "./Quote";
import { phone, phoneLabel, services, roomPreset, sideboard, type QuotePreset } from "./data";

const Quote = dynamic(() => import("./Quote"));

gsap.registerPlugin(useGSAP, ScrollTrigger);

function ServiceDrawing({ selected, view, setView, inline = false }: {
  selected: number | null; view: View; setView: (view: View) => void; inline?: boolean;
}) {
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
  return <>
    <div className="plan" ref={plan}><FurniturePlan service={selected} view={view}/></div>
    {selected !== null && <div className="plan-options" role="group" aria-label="Widok mebla">
      <button aria-pressed={view === "front"} onClick={() => setView("front")}>Fronty</button>
      <button aria-pressed={view === "inside"} onClick={() => setView("inside")}>Przekrój</button>
      {selected === 1 && <button aria-pressed={view === "shelves"} onClick={() => setView("shelves")}>Więcej półek</button>}
    </div>}
  </>;
}

function Offer({ quote, selected, setSelected }: {
  quote: () => void;
  selected: number | null;
  setSelected: (index: number | null) => void;
}) {

  const [view, setView] = useState<View>("front");
  return <section id="oferta" className="offer section">
    <div className="drawing">
      <Overline>Oferta</Overline>
      <h2>Meble <em>na wymiar</em></h2>
      <ServiceDrawing view={view} setView={setView} selected={selected}/>
    </div>
    <div className="services">
      {services.map(([title, description], i) =>
        <div className="service" key={title}>
          <h3><button aria-expanded={selected === i} aria-controls={`service-${i}`}
            onClick={() => { setView("front"); setSelected(selected === i ? null : i); }}>
            <span className="service-index" aria-hidden="true">0{i + 1}</span>
            {title}<span className="plus"/>
          </button></h3>
          <div className="answer" id={`service-${i}`} inert={selected !== i}>
            <div>
              {selected === i && <ServiceDrawing view={view} setView={setView} selected={i} inline/>}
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
  const [loading, setLoading] = useState(true);
  const finishIntro = useCallback(() => setLoading(false), []);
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
    {loading && <StudioIntro onFinish={finishIntro}/>}
    <Navigation quote={openForSection}/>
    <main className="home">
      <Hero index={room} onSelect={selectRoom} onAdvance={setRoom} suspended={loading || !!draft} visitGallery={() => { selectRoom(room); requestGallery(true); }} />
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
      <Coverage />
      <Guide quote={() => open()} />
      <Reviews />
      {children}
    </main>
    <footer id="kontakt">
      <div className="contact section">
        <Image className="contact-photo" src="/images/garderoba.webp" alt="" fill sizes="100vw" fetchPriority="low"/>
        <Overline>Kontakt</Overline>
        <h2>Porozmawiajmy<em className="blur-title"><BlurText text="o Twoim wnętrzu." delay={55} stepDuration={.21} animateBy="words"/></em></h2>
        <div className="actions">
          <button className="btn filled" onClick={() => open()} aria-haspopup="dialog">Zapytaj o wycenę <Arrow direction="out"/></button>
          <a className="phone" href={"tel:"+phone}><PhoneIcon/>{phoneLabel}</a>
        </div>
      </div>
      <StudioFooter/>
    </footer>
    <SocialDock/>
    <QuickContact/>
    {draft && <Quote drafts={saved} initial={draft} close={close}/>}
  </MotionConfig>;
}
