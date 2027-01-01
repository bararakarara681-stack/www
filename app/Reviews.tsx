import { useEffect, useRef, useState } from "react";
import { Arrow } from "./ui";

// Preview content only. Keep the labels visible until real reviews are supplied.
const examples = [
  {
    name: "Anna K.", date: "miesiąc temu",
    text: "Najbardziej zależało nam na dużym blacie i miejscu na ekspres. W nowej kuchni wszystko mamy pod ręką. Na początku nie byliśmy pewni, czy zmieści się wyspa, a teraz to właśnie przy niej spędzamy najwięcej czasu.",
  },
  {
    name: "Michał P.", date: "2 miesiące temu",
    text: "Wnęka pod schodami długo stała pusta. Teraz mieści kurtki całej rodziny, odkurzacz i jeszcze kilka szuflad na buty. Po zamknięciu drzwi widać tylko równą drewnianą ścianę.",
  },
  {
    name: "Joanna M.", date: "3 miesiące temu",
    text: "Chciałam mieć w salonie regał na książki i płyty winylowe. Studio dopasowało rozstaw półek do mojej kolekcji. Nawet większe albumy mają swoje miejsce, a kable od sprzętu zniknęły z widoku.",
  },
  {
    name: "Piotr W.", date: "5 miesięcy temu",
    text: "Łazienka jest niewielka, więc liczył się każdy centymetr. Pralkę i kosz na pranie udało się schować za wspólnym frontem. Zostało też miejsce na ręczniki i środki czystości.",
  },
  {
    name: "Katarzyna D.", date: "6 miesięcy temu",
    text: "W garderobie na poddaszu mieliśmy problem ze skosami. W najniżej położonej części powstały głębokie szuflady, a przy wejściu wygodne miejsce na długie płaszcze. Bardzo podoba mi się też światło pod półkami.",
  },
];

function GoogleMark() {
  return <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285f4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.4a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.6-5.2 3.6-8.9Z" />
    <path fill="#34a853" d="M12 24c3.2 0 5.9-1 7.9-2.8l-3.9-3a7.3 7.3 0 0 1-10.9-3.9H1v3.1A12 12 0 0 0 12 24Z" />
    <path fill="#fbbc05" d="M5.1 14.3a7.4 7.4 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8Z" />
    <path fill="#ea4335" d="M12 4.7c1.8 0 3.5.7 4.7 1.9l3.5-3.5A12 12 0 0 0 1.1 6.6l4 3.1a7.3 7.3 0 0 1 6.9-5Z"/>
  </svg>;
}

function Review({ index }: { index: number }) {
  const [expanded, setExpanded] = useState(false);
  const review = examples[index];
  return <div className="review" role="group" aria-roledescription="opinia przykładowa" aria-label={`${index+1} z ${examples.length}`}>
    <div className="author">
      <span aria-hidden="true">{review.name[0]}</span>
      <div><strong>{review.name}</strong><small>{review.date}</small></div>
      <GoogleMark />
    </div>
    <div className="stars">
      <span aria-label="5 na 5 gwiazdek" role="img">★★★★★</span>
      <small>Opinia przykładowa</small>
    </div>
    <p id={`review-${index}`}>{expanded ? review.text : review.text.slice(0,111).replace(/\s+\S*$/, "") + "…"}</p>
    <button aria-expanded={expanded} aria-controls={`review-${index}`} onClick={() => setExpanded(!expanded)}>
      {expanded ? "Zwiń" : "Czytaj więcej"}
    </button>
  </div>;
}

export default function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [last, setLast] = useState(examples.length - 1);

  function step() {
    const el = track.current!;
    return el.children[1].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
  }

  useEffect(() => {
    const el = track.current!;
    const sync = () => {
      const width = step();
      setLast(Math.round((el.scrollWidth - el.clientWidth) / width));
      setPosition(Math.round(el.scrollLeft / width));
    };
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    el.addEventListener("scrollend", sync);
    let timer: ReturnType<typeof setTimeout>;
    function delayed() {
      clearTimeout(timer);
      timer = setTimeout(sync, 120);
    }
    if (!("onscrollend" in window)) el.addEventListener("scroll", delayed);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      el.removeEventListener("scrollend", sync);
      el.removeEventListener("scroll", delayed);
    };
  }, []);

  function go(index: number) {
    track.current!.scrollTo({ left: index * step() });
  }

  return <section data-nosnippet="" id="opinie" aria-labelledby="reviews-title" aria-roledescription="karuzela">
    <h2 id="reviews-title">Opinie <em>o nas</em></h2>
    <div className="reviews-track" role="group" aria-label="Opinie przykładowe" tabIndex={0} ref={track}>
      {examples.map((item, index) => <Review key={item.name} index={index} />)}
    </div>
    <div className="review-controls">
      <button className="circle" aria-label="Poprzednie opinie" onClick={() => go(position === 0 ? last : position - 1)}><Arrow direction="left"/></button>
      <div className="rail">
        {Array.from({ length: last + 1 }, (_, i) =>
          <button key={i} aria-label={`Pokaż zestaw opinii ${i+1}`} aria-current={position === i ? "true" : undefined} onClick={() => go(i)}/>)}
        <span style={{ width: 100/(last+1)+"%", transform: `translateX(${position*100}%)` }}/>
      </div>
      <button className="circle" aria-label="Następne opinie" onClick={() => go(position === last ? 0 : position + 1)}><Arrow/></button>
      <span className="sr-only" role="status">Zestaw {position+1} z {last+1}</span>
    </div>
  </section>;
}
