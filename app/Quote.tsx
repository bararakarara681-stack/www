import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { services, phone, phoneLabel, type QuotePreset } from "./data";
import { Arrow, Modal } from "./ui";
import styles from "./Quote.module.css";

export type Draft = QuotePreset & {
  town: string;
  size: string;
  details: string;
};

const detailsLimit = 700;

function buildMessage(draft: Draft) {
  const { type, inspiration, town, size, details } = draft;
  return [
    "Dzień dobry, proszę o wycenę.",
    type,
    inspiration && "Inspiracja ze strony Proportio Studio — " + inspiration.title,
    town.trim() && "Miejscowość — " + town.trim(),
    size.trim() && "Wymiary — " + size.trim(),
    details.trim(),
  ].filter(Boolean).join("\n");
}

type Props = {
  initial: Draft;
  close: (draft: Draft) => void;
};

export default function Quote({ close, initial }: Props) {
  const [draft, setDraft] = useState(initial);
  const [copyState, setCopyState] = useState<"idle" | "done" | "manual">("idle");
  const [separator, setSeparator] = useState("?");
  const id = useId();
  const type = useRef<HTMLSelectElement>(null);
  const preview = useRef<HTMLDetailsElement>(null);
  const previewText = useRef<HTMLParagraphElement>(null);
  const message = buildMessage(draft);

  useEffect(() => {
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) setSeparator("&");
  }, []);

  function update(patch: Partial<Draft>) {
    setDraft(old => ({ ...old, ...patch }));
    setCopyState("idle");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState("done");
    } catch {
      if (!preview.current || !previewText.current) return;
      preview.current.open = true;
      previewText.current.focus();
      window.getSelection()?.selectAllChildren(previewText.current);
      setCopyState("manual");
    }
  }

  return <Modal name={`quote-dialog ${styles.dialog}`} label="Zapytaj o wycenę" close={() => close(draft)}>
    <h2>Zapytaj o <em>wycenę</em></h2>
    <form method="dialog" aria-label="Przygotuj wiadomość do studia" onSubmit={event => event.preventDefault()}>
      <div className={styles.fields}>
        <p>Wpisz to, co już wiesz, lub zadzwoń pod numer <a href={"tel:"+phone}>{phoneLabel}</a>.</p>
        <label htmlFor={id+"-type"}>Rodzaj zabudowy</label>
        <select ref={type} id={id+"-type"} name="type" value={draft.type}
          onChange={event => update({type: event.target.value, inspiration: undefined})}>
          {services.map(([name]) => <option key={name}>{name}</option>)}
          <option>Kilka pomieszczeń</option>
          <option>Inny projekt</option>
        </select>
        {draft.inspiration && <div className="chosen-finish">
          <Image src={draft.inspiration.src} width={66} height={52} alt="" unoptimized />
          <div><small>Inspiracja</small>{draft.inspiration.title}</div>
          <button type="button" aria-label="Usuń inspirację z wyceny"
            onClick={() => { update({ inspiration: undefined }); type.current?.focus(); }}>
            <span className="plus" />
          </button>
        </div>}
        <div className="quote-fields">
          <div>
            <label htmlFor={id+"-town"}>Miejscowość</label>
            <input id={id+"-town"} name="town" maxLength={70} value={draft.town} autoComplete="address-level2"
              enterKeyHint="next" placeholder="np. Kraków" onChange={event => update({ town: event.target.value })} />
          </div>
          <div>
            <label htmlFor={id+"-size"}>Przybliżone wymiary</label>
            <input id={id+"-size"} name="size" maxLength={90} value={draft.size} spellCheck={false} enterKeyHint="next"
              placeholder="np. 220 × 240 × 60 cm" onChange={event => update({ size: event.target.value })} />
          </div>
        </div>
        <div className={styles.description}>
          <label htmlFor={id+"-description"}>Szczegóły projektu</label>
          <small id={id+"-limit"}>
            <span aria-hidden="true">{draft.details.length} / {detailsLimit}</span>
            <span className="sr-only">Pozostało {detailsLimit - draft.details.length} znaków</span>
          </small>
        </div>
        <textarea id={id+"-description"} name="details" aria-describedby={id+"-limit"} rows={2}
          maxLength={detailsLimit} placeholder="Co ma się zmieścić w zabudowie?"
          value={draft.details} onChange={event => update({ details: event.target.value })} />
        <details ref={preview} className="message-preview" onToggle={event => {
          if (event.currentTarget.open) event.currentTarget.scrollIntoView({ block: "nearest", behavior: "instant" });
          else if (copyState === "manual") setCopyState("idle");
        }}>
          <summary>Podgląd wiadomości<span className="plus" aria-hidden="true"/></summary>
          <p ref={previewText} tabIndex={-1}>{message}</p>
        </details>
      </div>
      <div className={styles.footer}>
        <div className="actions">
          <a className="btn filled" href={`sms:${phone}${separator}body=${encodeURIComponent(message)}`}>
            Otwórz SMS <Arrow direction="out" />
          </a>
          <button className="btn outline" type="button" onClick={copy}>
            {copyState === "done" ? "Skopiowano" : "Kopiuj tekst"}
          </button>
        </div>
        <small role="status">{copyState === "done" ? "Wklej skopiowany tekst do wiadomości." :
          copyState === "manual" ? "Skopiuj zaznaczony tekst z podglądu wiadomości." :
          "Zdjęcia dodasz w aplikacji SMS przed wysłaniem wiadomości."}</small>
      </div>
    </form>
  </Modal>;
}
