import { useLayoutEffect, useRef } from "react";
import { Arrow } from "./identity";
import { rooms } from "./data";

export { Arrow, Overline, Wordmark } from "./identity";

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
