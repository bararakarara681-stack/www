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
import Blueprint from "./Blueprint";
import Quote from "./Quote";
import { phone, phoneLabel, services } from "./data";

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
      <a className="text-link" href="#kontakt">Porozmawiajmy <Arrow direction="out"/></a>
    </div>
  </section>;
}

function Offer({ quote }: { quote: (service: string) => void }) {
  const [selected, setSelected] = useState<number | null>(0);

  const plan = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const paths = plan.current!.querySelectorAll<SVGGeometryElement>("path,rect,circle");
      const length = (_index: number, element: SVGGeometryElement) => element.getTotalLength();
      gsap.timeline({
        scrollTrigger: { trigger: plan.current, start: "top 88%", once: true },
      })
        .fromTo(paths, { strokeDasharray: length, strokeDashoffset: length, opacity: 0 },
          { strokeDashoffset: 0, opacity: 1, duration: .85, stagger: .018, ease: "power2.out", clearProps: "strokeDasharray,strokeDashoffset,opacity" })
        .from("text", { opacity: 0, duration: .4, stagger: .055 }, "-=.4");
    });
    return () => media.revert();
  }, { scope: plan });

  return <section id="oferta" className="offer section">
    <div className="drawing">
      <Overline>Oferta</Overline>
      <h2>Meble <em>na wymiar</em></h2>
      <div className="plan" ref={plan}><Blueprint /></div>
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
              <p>{description}</p>
              <button className="text-link" onClick={() => quote(title)}>Zapytaj o wycenę <Arrow direction="out"/></button>
            </div>
          </div>
        </div>)}
    </div>
  </section>;
}

export default function Page() {
  const [quoteFor, setQuoteFor] = useState<string | null>(null);
  const openQuote = () => setQuoteFor(services[0][0]);
  return <MotionConfig reducedMotion="user">
    <a className="skip" href="#o-nas">Przejdź do treści</a>
    <Navigation quote={openQuote}/>
    <main>
      <Hero />
      <Studio />
      <Offer quote={setQuoteFor} />
      <Brands />
      <Gallery />
      <Reviews />
    </main>
    <footer id="kontakt">
      <div className="contact section">
        <Overline>Kontakt</Overline>
        <h2>Porozmawiajmy<br/><em>o Twoim wnętrzu.</em></h2>
        <div className="actions">
          <button className="btn filled" onClick={openQuote}>Zapytaj o wycenę <Arrow direction="out"/></button>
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
    {quoteFor && <Quote initial={quoteFor} close={() => setQuoteFor(null)}/>}
  </MotionConfig>;
}
