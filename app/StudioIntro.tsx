import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./StudioIntro.module.css";

export default function StudioIntro({ onFinish }: { onFinish: () => void }) {
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches || location.hash || window.scrollY > 0) {
      onFinish();
      return;
    }

    const photo = document.querySelector<HTMLImageElement>("#start .scene img");
    let ready = !photo || photo.complete;
    let drawn = false;
    const reveal = () => {
      ready = true;
      if (drawn) setOpening(true);
    };
    photo?.addEventListener("load", reveal);
    photo?.addEventListener("error", reveal);
    const sketch = window.setTimeout(() => {
      drawn = true;
      if (ready) setOpening(true);
    }, 800);
    // Never leave the page covered if an image or animation stalls.
    const limit = window.setTimeout(onFinish, 2800);
    window.addEventListener("scroll", onFinish, { passive: true });
    window.addEventListener("keydown", onFinish);
    reduced.addEventListener("change", onFinish);
    return () => {
      photo?.removeEventListener("load", reveal);
      photo?.removeEventListener("error", reveal);
      window.clearTimeout(sketch);
      window.clearTimeout(limit);
      window.removeEventListener("scroll", onFinish);
      window.removeEventListener("keydown", onFinish);
      reduced.removeEventListener("change", onFinish);
    };
  }, [onFinish]);

  return <div data-studio-intro className={styles.screen} data-opening={opening} aria-hidden="true"
    onClick={onFinish} onAnimationEnd={event => {
      if (event.target === event.currentTarget && !event.nativeEvent.pseudoElement) onFinish();
    }}>
    <div className={styles.signature}>
      <svg viewBox="0 0 160 108" width="216" fill="none" stroke="currentColor">
        <g className={styles.guides} strokeWidth=".45">
          <path pathLength="1" d="M4 32H156M4 76H156M65 6V102M74 6V102M97 6V102"/>
          <circle cx="80" cy="54" r="44" pathLength="1"/>
          <path pathLength="1" d="M33 35l6-6m82 50 6-6M33 79l6-6m82-38 6-6"/>
        </g>
        <g transform="translate(48 22)">
          <path className={styles.letter} pathLength="1" fillRule="evenodd" strokeWidth=".7"
            d="M11 10H32C56 10 56 39 32 39H26V46Q26 51 32 51V54H11V51Q17 51 17 46V18Q17 13 11 13ZM26 14V35H31C45 35 45 14 31 14Z"/>
          <path className={styles.spark} fill="currentColor" stroke="none"
            d="M46 38Q47 47 56 48Q47 49 46 58Q45 49 36 48Q45 47 46 38Z"/>
        </g>
      </svg>
      <Image src="/proportio.svg" width={220} height={50} alt="" unoptimized loading="eager"/>
    </div>
  </div>;
}
