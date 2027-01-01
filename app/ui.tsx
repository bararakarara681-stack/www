import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { rooms } from "./data";

export function Arrow({ direction = "right" }: { direction?: "left" | "right" | "up" | "down" | "out" }) {
  return (
    <svg aria-hidden="true" className={`arrow ${direction}`} width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.25">
      <path d="M2 13h21m-8-8 8 8-8 8" />
    </svg>
  );
}

export function PhoneIcon() {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
    <path d="M5 2h3l2 5-2.6 2.6a15 15 0 0 0 7 7L17 14l5 2v3c0 1.7-1.6 3.1-3.4 2.8A20 20 0 0 1 2.2 5.4 3 3 0 0 1 5 2Z" />
  </svg>;
}

export function Wordmark() {
  return <a className="brand" href="#start" aria-label="Proportio Studio — strona główna">
    <Image unoptimized loading="eager" src="/proportio.svg" width={385} height={88} alt="Proportio Studio" />
  </a>;
}

export function Overline({ children }: { children: React.ReactNode }) {
  return <div className="overline"><svg width="62" height="14" viewBox="0 0 62 14" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M0 7h49m6-6q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z"/>
  </svg>{children}</div>;
}

/** Localized controls for a pair of arrows, with optional direct selection in between. */
export function SlideButtons({ move, labels, children }: {
  move: (delta: number) => void;
  labels: [previous: string, next: string];
  children?: React.ReactNode;
}) {
  return <div className="slide-buttons">
    <button type="button" className="circle" aria-label={labels[0]} onClick={() => move(-1)}><Arrow direction="left" /></button>
    {children}
    <button type="button" className="circle" aria-label={labels[1]} onClick={() => move(1)}><Arrow /></button>
  </div>;
}

export function useSwipe(move: (delta: number) => void) {
  const pointer = useRef<[number,number] | null>(null);
  return {
    onTouchStart(e: React.TouchEvent) {
      pointer.current = e.touches.length === 1 ? [e.touches[0].clientX,e.touches[0].clientY] : null;
    },
    onTouchCancel() { pointer.current = null; },
    onTouchEnd(e: React.TouchEvent) {
      if (!pointer.current) return;
      const dx = e.changedTouches[0].clientX - pointer.current[0];
      const dy = e.changedTouches[0].clientY - pointer.current[1];
      pointer.current = null;
      if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) move(dx > 0 ? -1 : 1);
    },
  };
}

export function nextIndex(index: number, delta: number) {
  return (index + delta + rooms.length) % rooms.length;
}

export function Modal({ children, close, label, name }: {
  children: React.ReactNode;
  close: () => void;
  label: string;
  name: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const element = dialog.current!;
    const trigger = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);
  return <dialog ref={dialog} className={name} aria-label={label} onCancel={close}
    onClick={e => { if (e.target === e.currentTarget) close(); }}>
    <div className="modal-body">
      <button className="circle close" aria-label="Zamknij" onClick={close}><span className="plus" /></button>
      {children}
    </div>
  </dialog>;
}
