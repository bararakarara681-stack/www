import { motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { nav, navHref, phone, phoneLabel } from "./data";
import { Arrow, Wordmark } from "./ui";

export default function Navigation({ quote }: { quote: (section: string) => void }) {
  const { scrollYProgress } = useScroll();
  const [active, setActive] = useState("start");
  const [atEnd, setAtEnd] = useState(false);
  const current = atEnd ? "kontakt" : active;
  const [menu, setMenu] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const top = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting));
    top.observe(document.querySelector(".sentinel")!);
    // The active band follows viewport height, including after device rotation.
    const sections = document.querySelectorAll("main > section[id], footer");
    let tracker: IntersectionObserver;
    function observeSections() {
      tracker?.disconnect();
      const y = Math.round(window.innerHeight * .3);
      tracker = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      }, { rootMargin: `-${y}px 0px -${window.innerHeight - y - 1}px 0px` });
      sections.forEach(section => tracker.observe(section));
    }
    observeSections();
    window.addEventListener("resize", observeSections);
    // On tall screens the footer can stay entirely below the activation band.
    const bottom = new IntersectionObserver(([entry]) => setAtEnd(entry.isIntersecting));
    bottom.observe(document.querySelector(".footer-line")!);
    const desktop = matchMedia("(min-width: 961px)");
    const reset = () => setMenu(false);
    desktop.addEventListener("change", reset);
    return () => {
      window.removeEventListener("resize", observeSections);
      top.disconnect();
      tracker.disconnect();
      bottom.disconnect();
      desktop.removeEventListener("change", reset);
    };
  }, []);
  useEffect(() => {
    if (!menu) return;
    const elements = document.querySelectorAll<HTMLElement>("main,footer,.skip");
    elements.forEach(el => { el.inert = true; });
    return () => elements.forEach(el => { el.inert = false; });
  }, [menu]);
  function handleMenuKey(event: React.KeyboardEvent<HTMLElement>) {
    if (!menu) return;
    if (event.key === "Escape") {
      setMenu(false);
      document.getElementById("toggle")?.focus();
    }
    if (event.key === "Tab") {
      const first = event.currentTarget.querySelector<HTMLAnchorElement>(".brand")!;
      const last = event.currentTarget.querySelector<HTMLButtonElement>(".quote")!;
      if (event.target === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
  }

  return <>
    <div className="sentinel" />
    <header className={`home-header ${compact ? "compact" : ""} ${menu ? "open" : ""}`}
      onKeyDown={handleMenuKey}>
      <div className="topline">
        <div onClick={() => setMenu(false)}><Wordmark /></div>
        <button id="toggle" aria-expanded={menu} aria-controls="navigation" aria-label={menu ? "Zamknij menu" : "Otwórz menu"} onClick={() => setMenu(!menu)}>
          <span/><span/><span/>
        </button>
        <nav id="navigation" aria-label="Główna">
          {nav.map(([id, name]) => <a key={id} href={navHref(id)} onClick={() => setMenu(false)}
            aria-current={current === id ? "location" : undefined}>{name}<Arrow direction={id === "blog" ? "right" : "down"}/></a>)}
          <a className="menu-phone" href={"tel:" + phone} onClick={() => setMenu(false)}>
            <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M5 2h3l2 5-2.6 2.6a15 15 0 0 0 7 7L17 14l5 2v3c0 1.7-1.6 3.1-3.4 2.8A20 20 0 0 1 2.2 5.4 3 3 0 0 1 5 2Z" />
            </svg>{phoneLabel}
          </a>
        </nav>
        <button className="quote" aria-haspopup="dialog" onClick={() => {setMenu(false); quote(current);}}>
          <span><span className="full">Zapytaj o wycenę</span><span className="short">Wycena</span></span><Arrow direction="out" />
        </button>
      </div>
      <motion.div className="page-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }}/>
    </header>
  </>;
}
