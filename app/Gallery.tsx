import { useEffect, useRef, useState } from "react";
import { Arrow, Overline, useSwipe } from "./ui";

// Each reel advances on its own "ended" event. The clips contain no audio.
const reels = [
  { id: "kuchnia", name: "Kuchnia", title: "Orzech i marmur", detail: "wyspy kuchennej z ryflowanym frontem" },
  { id: "garderoba", name: "Garderoba", title: "Miejsce na wszystko", detail: "garderoby z półkami i szufladami" },
  { id: "salon", name: "Salon", title: "Domowa biblioteka", detail: "regału z wnęką na obraz" },
  { id: "lazienka", name: "Łazienka", title: "Dąb i trawertyn", detail: "szafki pod umywalkę" },
];

function wrap(i: number) {
  return (i + reels.length) % reels.length;
}

export default function Gallery() {
  const stage = useRef<HTMLDivElement>(null);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const progress = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(true);
  const [failed, setFailed] = useState(false);
  const reduce = useRef(false);

  function move(delta: number) {
    setFailed(false);
    setIndex(i => wrap(i + delta));
  }
  const swipe = useSwipe(move);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      reduce.current = preference.matches;
      setPaused(preference.matches);
    };
    syncMotion();
    preference.addEventListener("change", syncMotion);

    let inView = false;
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .4;
      if (inView) setNear(true);
      syncVisibility();
    }, { threshold: .4 });
    const loader = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        loader.disconnect();
      }
    }, { rootMargin: "350px" });
    observer.observe(stage.current!);
    loader.observe(stage.current!);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      preference.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
      observer.disconnect();
      loader.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = films.current[index]!;
    if (progress.current) progress.current.style.transform = "scaleX(0)";
    if (video.currentTime) video.currentTime = 0;
    setFailed(Boolean(video.error));
  }, [index]);

  useEffect(() => {
    const video = films.current[index]!;
    if (!near || !visible || paused || failed) return;
    let cancelled = false;
    video.muted = true;
    video.play().catch(() => {
      if (!cancelled) setPaused(true);
    });
    return () => {
      cancelled = true;
      video.pause();
    };
  }, [index, near, visible, paused, failed]);

  function toggle() {
    if (failed) {
      films.current[index]?.load();
      setFailed(false);
      setPaused(false);
    } else {
      setPaused(value => !value);
    }
  }

  return <section className="gallery section" id="realizacje" aria-labelledby="gallery-title" aria-roledescription="karuzela"
    onKeyDown={e => {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    }}>
    <span id="projekty" aria-hidden="true" />
    <div className="gallery-heading">
      <div>
        <Overline>Rolki demonstracyjne</Overline>
        <h2 id="gallery-title">Realizacje <em>w kadrze</em></h2>
      </div>
      <div className="slide-buttons">
        <button className="circle" aria-label="Poprzednia rolka" onClick={() => move(-1)}><Arrow direction="left"/></button>
        <button className="circle" aria-label="Następna rolka" onClick={() => move(1)}><Arrow/></button>
      </div>
    </div>
    <div className="reels" ref={stage} {...swipe}>
      {reels.map((film, i) => {
        const current = i === index;
        const side = i === wrap(index - 1) ? -1 : i === wrap(index + 1) ? 1 : 0;
        return <div key={film.id} className={`reel ${current ? "playing" : side === 1 ? "after" : side === -1 ? "before" : "away"}`}
          aria-hidden={!current} role="group" aria-roledescription="film" aria-label={`${i+1} z ${reels.length}`}>
          <video inert={!current} ref={node => { films.current[i] = node; }}
            src={near ? `/reels/${film.id}.mp4` : undefined}
            poster={near ? `/reels/${film.id}.webp` : undefined}
            {...{ loading: "lazy" }} width={720} height={1280}
            muted playsInline preload={current && near ? "auto" : "none"}
            aria-label={`${film.name}. Wizualizacja wnętrza i animacja składania ${film.detail}.`}
            onTimeUpdate={({ currentTarget: el }) => {
              if (current && el.duration && progress.current) {
                progress.current.style.transform = `scaleX(${el.currentTime / el.duration})`;
              }
            }}
            onEnded={() => {
              if (!current) return;
              if (reduce.current) setPaused(true);
              else move(1);
            }}
            onError={() => { if (current) setFailed(true); }}>
            {current && <a href={`/reels/${film.id}.mp4`}>Pobierz film</a>}
          </video>
          <div className="reel-title">
            <small>0{i + 1} &nbsp; / &nbsp; {film.name}</small>
            <span>{film.title}</span>
          </div>
          {side !== 0 && <button className="reel-select" tabIndex={-1} aria-label={film.name} onClick={() => move(side)} />}
        </div>;
      })}
      <div className="reel-controls">
        <button className="circle" aria-label={failed ? "Spróbuj ponownie" : paused ? "Odtwórz rolkę" : "Wstrzymaj rolkę"} onClick={toggle}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d={paused || failed ? "M6 4v16l14-8Z" : "M6 4h4v16H6zm8 0h4v16h-4z"}/>
          </svg>
        </button>
        {failed && <span role="alert">Nie udało się odtworzyć filmu. Spróbuj ponownie lub wybierz następną rolkę.</span>}
        <div className="reel-progress"><span ref={progress} /></div>
      </div>
    </div>
  </section>;
}
