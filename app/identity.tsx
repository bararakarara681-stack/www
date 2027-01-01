import Image from "next/image";

export function Arrow({ direction = "right" }: { direction?: "left" | "right" | "up" | "down" | "out" }) {
  return (
    <svg aria-hidden="true" className={`arrow ${direction}`} width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M2 13h21m-8-8 8 8-8 8" />
    </svg>
  );
}

export function Wordmark({ href = "#start" }: { href?: string }) {
  return <a className="brand" href={href} aria-label="Proportio Studio — strona główna">
    <Image unoptimized loading="eager" src="/proportio.svg" width={385} height={88} alt="Proportio Studio" />
  </a>;
}

export function Overline({ children }: { children: React.ReactNode }) {
  return <div className="overline"><svg width="62" height="14" viewBox="0 0 62 14" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M0 7h49m6-6q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z"/>
  </svg>{children}</div>;
}
