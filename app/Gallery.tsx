import { useEffect, useRef, useState, type RefObject } from "react";
import Image from "next/image";
import { Arrow, Overline, SlideButtons, useSwipe } from "./ui";
import { rooms as reels } from "./data";
import styles from "./Gallery.module.css";

function wrap(i: number) {
  return (i + reels.length) % reels.length;
}

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

// Keep frequent time updates local, without re-rendering every slide.
function Timeline({ player }: { player: RefObject<HTMLVideoElement | null> }) {
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = player.current!;
    const sync = () => {
      setElapsed(video.currentTime);
      setDuration(Number.isFinite(video.duration) ? video.duration : 0);
    };
    sync();
    video.addEventListener("timeupdate", sync);
    video.addEventListener("durationchange", sync);
    return () => {
      video.removeEventListener("timeupdate", sync);
      video.removeEventListener("durationchange", sync);
    };
  }, [player]);

  return <>
    {duration > 0 && <span className={styles.clock} aria-hidden="true">{clock(elapsed)} / {clock(duration)}</span>}
    <div className={`reel-progress ${styles.progress}`}>
      <span style={{ transform: `scaleX(${duration ? elapsed / duration : 0})` }} />
      <input type="range" min="0" max={duration} step="0.1" value={elapsed}
        disabled={!duration} aria-label="Przewiń rolkę" aria-valuetext={`${clock(elapsed)} z ${clock(duration)}`}
        onChange={event => {
          const value = event.currentTarget.valueAsNumber;
          player.current!.currentTime = value;
          setElapsed(value);
        }}
        onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()} />
    </div>
  </>;
}

type Props = {
  index: number;
  onSelect: (i: number, manual: boolean) => void;
  pinned: boolean;
  requested: boolean;
  suspended: boolean;
  quote: () => void;
};

export default function Gallery({ index, onSelect, suspended, quote, pinned, requested }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [approached, setNear] = useState(false);
  // A direct visit can precede the observer callback during anchor navigation.
  const near = requested || approached;
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(true);
  const [failed, setFailed] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const manual = useRef(true);

  function choose(i: number) {
    if (index === i) return onSelect(i, true);
    if (manual.current) setPaused(true);
    setFailed(false);
    setAnnouncement(`Rolka ${i + 1} z ${reels.length}. ${reels[i].name}. ${reels[i].title}.`);
    onSelect(i, true);
  }

  function move(delta: number) {
    choose(wrap(index + delta));
  }
  const swipe = useSwipe(move);

  useEffect(() => {
    function handleAnchor() {
      if (["#projekty", "#realizacje"].includes(location.hash)) setNear(true);
    }
    handleAnchor();
    window.addEventListener("hashchange", handleAnchor);
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const syncMotion = () => {
      manual.current = preference.matches || !!connection?.saveData;
      setPaused(manual.current);
    };
    syncMotion();
    preference.addEventListener("change", syncMotion);

    let inView = false;
    const main = stage.current!.closest("main");
    const syncVisibility = () => setVisible(inView && !document.hidden && !main?.inert);
    const menu = new MutationObserver(syncVisibility);
    if (main) menu.observe(main, { attributes: true, attributeFilter: ["inert"] });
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
      window.removeEventListener("hashchange", handleAnchor);
      preference.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
      menu.disconnect();
      observer.disconnect();
      loader.disconnect();
    };
  }, []);

  useEffect(() => {
    if (suspended || !near || !visible || paused || failed) return;
    const video = player.current!;
    let cancelled = false;
    video.muted = true;
    video.play().catch(() => {
      if (!cancelled) setPaused(true);
    });
    return () => {
      cancelled = true;
      video.pause();
    };
  }, [index, near, visible, paused, failed, suspended]);

  useEffect(() => { setFailed(false); }, [index]);

  function toggle() {
    if (failed) {
      player.current?.load();
      setFailed(false);
      setPaused(false);
    } else {
      setPaused(value => !value);
    }
  }

  return <section className={`gallery section ${styles.gallery}`} id="realizacje" aria-labelledby="gallery-title" aria-roledescription="karuzela"
    onKeyDown={event => {
      if (!(event.target instanceof HTMLButtonElement) || event.altKey || event.ctrlKey || event.metaKey) return;
      if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
      event.preventDefault();
      const next = wrap(index + (event.key === "ArrowRight" ? 1 : -1));
      if (event.target.closest(`.${styles.picker}`)) {
        event.currentTarget.querySelectorAll<HTMLButtonElement>(`.${styles.picker} button`)[next].focus({ preventScroll: true });
      }
      choose(next);
    }}>
    <span id="projekty" aria-hidden="true" />
    <div className={`gallery-heading ${styles.heading}`}>
      <div>
        <Overline>Rolki demonstracyjne</Overline>
        <h2 id="gallery-title">Realizacje <em>w kadrze</em></h2>
      </div>
      <SlideButtons move={move} labels={["Poprzednia rolka", "Następna rolka"]}>
        <div className={styles.picker}>
          {reels.map((film, i) => <button key={film.id} type="button"
            aria-label={`${String(i + 1).padStart(2, "0")} Pokaż rolkę: ${film.name}`}
            aria-current={index === i ? "true" : undefined} onClick={() => choose(i)}>
            {String(i + 1).padStart(2, "0")}
          </button>)}
        </div>
      </SlideButtons>
    </div>
    <div className="sr-only" role="status">{announcement}</div>
    <div className="reels" ref={stage} {...swipe}>
      {reels.map((film, i) => {
        const current = i === index;
        const side = i === wrap(index - 1) ? -1 : i === wrap(index + 1) ? 1 : 0;
        return <div key={film.id} className={`reel ${current ? "playing" : side === 1 ? "after" : side === -1 ? "before" : "away"}`}
          aria-hidden={!current} role="group" aria-roledescription="film" aria-label={`${i+1} z ${reels.length}`}>
          {current ? <video ref={player}
            src={near ? `/reels/${film.id}.mp4` : undefined}
            poster={near ? `/reels/${film.id}.webp` : undefined}
            {...{ loading: "lazy" }} width={720} height={1280}
            muted playsInline preload={near && !paused ? "metadata" : "none"}
            aria-label={`${film.alt}. Animacja składania ${film.assembly}.`}
            onEnded={() => {
              if (manual.current || pinned || stage.current?.closest("section")?.matches(":focus-within")) setPaused(true);
              else {
                setAnnouncement("");
                onSelect(wrap(index + 1), false);
              }
            }}
            onError={() => setFailed(true)}>
            <a href={`/reels/${film.id}.mp4`}>Pobierz film</a>
          </video> : near && side !== 0 && <Image fetchPriority="low" alt="" src={`/reels/${film.id}.webp`} width={720} height={1280} unoptimized className={styles.cover}/>}
          <div className="reel-title">
            <small>0{i + 1} &nbsp; / &nbsp; {film.name}</small>
            <span>{film.title}</span>
          </div>
          {side !== 0 && <button className="reel-select" tabIndex={-1} aria-label={film.name} onClick={() => move(side)} />}
        </div>;
      })}
      <div className="reel-controls">
        <button type="button" className={styles.toggle}
          aria-label={failed ? "Spróbuj ponownie" : paused ? "Odtwórz rolkę" : "Wstrzymaj rolkę"} onClick={toggle}>
          <span className="circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={paused || failed ? "M6 4v16l14-8Z" : "M6 4h4v16H6zm8 0h4v16h-4z"}/>
            </svg>
          </span>
        </button>
        {failed && <span role="alert">Nie udało się odtworzyć filmu. Spróbuj ponownie lub wybierz następną rolkę.</span>}
        <Timeline key={index} player={player} />
      </div>
    </div>
    <button className="text-link reel-quote" onClick={quote} aria-haspopup="dialog">
      Zapytaj o podobną zabudowę <Arrow direction="out"/>
    </button>
  </section>;
}
