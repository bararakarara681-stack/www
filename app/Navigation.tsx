import { useEffect, useState } from "react";
import { nav } from "./data";
import { Arrow, Wordmark } from "./ui";

export default function Navigation({ quote }: { quote: () => void }) {
  const [active, setActive] = useState("start");
  const [menu, setMenu] = useState(false);
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const top = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting));
    top.observe(document.querySelector(".sentinel")!);
    const tracker = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-25% 0px -45% 0px" });
    for (const [id] of nav) tracker.observe(document.getElementById(id)!);
    const desktop = matchMedia("(min-width: 961px)");
    const reset = () => setMenu(false);
    desktop.addEventListener("change", reset);
    return () => {
      top.disconnect();
      tracker.disconnect();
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
    <header className={`${compact ? "compact" : ""} ${menu ? "open" : ""}`}
      onKeyDown={handleMenuKey}>
      <div className="topline">
        <div onClick={() => setMenu(false)}><Wordmark /></div>
        <button id="toggle" aria-expanded={menu} aria-controls="navigation" aria-label={menu ? "Zamknij menu" : "Otwórz menu"} onClick={() => setMenu(!menu)}>
          <span/><span/><span/>
        </button>
        <nav id="navigation" aria-label="Główna">
          {nav.map(([id, name]) => <a key={id} href={"#"+id} onClick={() => setMenu(false)}
            aria-current={active === id ? "location" : undefined}>{name}</a>)}
        </nav>
        <button className="quote" onClick={() => {setMenu(false); quote();}}>
          <span><span className="full">Zapytaj o wycenę</span><span className="short">Wycena</span></span><Arrow direction="out" />
        </button>
      </div>
    </header>
  </>;
}
