import { useEffect, useRef } from "react";
import { company, phone, phoneLabel } from "./data";
import { Arrow, PhoneIcon } from "./ui";
import styles from "./QuickContact.module.css";

function MessengerIcon() {
  return <svg aria-hidden="true" viewBox="0 0 32 32" width="27" height="27" fill="currentColor">
    <path fillRule="evenodd" d="M16 2C8 2 2 7.8 2 15.6c0 4.1 1.7 7.4 4.5 9.8l.2 4a.9.9 0 0 0 1.3.8l4.3-2.2c1.2.3 2.4.5 3.7.5 8 0 14-5.7 14-13S24 2 16 2ZM7 20l6.4-8.3c.4-.5 1-.6 1.5-.2l4.1 3.1 5.2-3.5c.5-.3.9.2.6.7l-6.1 8.3a1 1 0 0 1-1.5.2l-4.1-3.1-5.5 3.5c-.5.3-.9-.2-.6-.7Z"/>
  </svg>;
}

export default function QuickContact() {
  const group = useRef<HTMLDivElement>(null);

  // The two fixed corners must yield to controls in the scrolling page.
  useEffect(() => {
    const element = group.current!;
    const controls = document.querySelectorAll("main :is(a,button,summary,input), .questions p, .answer p, .process-intro [role=tabpanel] p, footer a");
    let observers: IntersectionObserver[] = [];
    function measure() {
      observers.forEach(observer => observer.disconnect());
      observers = [];
      element.removeAttribute("data-overlap");
      if (!element.offsetWidth) return;
      const occupied = new Set<number>();
      const row = element.getBoundingClientRect();
      element.querySelectorAll<HTMLElement>(":scope > a, :scope > button").forEach((item, index) => {
        const { offsetLeft: left, offsetWidth: width } = item;
        const margin = [row.top, innerWidth - left - width, innerHeight - row.bottom, left]
          .map(space => (4 - Math.round(space)) + "px").join(" ");
        const hits = new Set<Element>();
        const observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) hits.add(entry.target);
            else hits.delete(entry.target);
          }
          if (hits.size) occupied.add(index);
          else occupied.delete(index);
          element.toggleAttribute("data-overlap", occupied.size > 0);
        }, { rootMargin: margin });
        controls.forEach(control => observer.observe(control));
        observers.push(observer);
      });
    }
    const resize = new ResizeObserver(measure);
    resize.observe(element);
    window.addEventListener("resize", measure);
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", measure);
      observers.forEach(observer => observer.disconnect());
    };
  }, []);

  return <div ref={group} className={styles.quick} role="region" aria-label="Szybki kontakt">
    <a className={styles.call} href={"tel:" + phone} aria-label={"Zadzwoń do studia " + phoneLabel}>
      <PhoneIcon/>
    </a>
    {company.messenger ? <a className={styles.chat} href={company.messenger}
      aria-label="Napisz na Messengerze" target="_blank" rel="noopener noreferrer">
      <MessengerIcon/>
    </a> : <>
      <button type="button" className={styles.chat} popoverTarget="chat-info" aria-label="Messenger — dostępność">
        <MessengerIcon/>
      </button>
      <div id="chat-info" className={styles.notice} popover="auto">
        <strong>Messenger</strong>
        <p>Ten kanał jest jeszcze niedostępny. Możesz napisać do nas SMS.</p>
        <a href={"sms:" + phone}>Napisz SMS <Arrow direction="out"/></a>
      </div>
    </>}
  </div>;
}
