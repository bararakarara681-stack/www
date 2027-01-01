import { useEffect, useState } from "react";
import Image from "next/image";
import { services, phone, phoneLabel, type QuotePreset } from "./data";
import { Arrow, Modal, Overline } from "./ui";

export type Draft = QuotePreset & {
  town: string;
  size: string;
  details: string;
};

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
  const [preview, setPreview] = useState(false);
  const [separator, setSeparator] = useState("?");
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
      setCopyState("manual");
      setPreview(true);
    }
  }

  return <Modal name="quote-dialog" label="Zapytaj o wycenę" close={() => close(draft)}>
    <Overline>Proportio Studio</Overline>
    <h2>Zapytaj o <em>wycenę</em></h2>
    <p>Zadzwoń pod numer <a href={"tel:"+phone}>{phoneLabel}</a> lub przygotuj wiadomość. Wpisz tylko to, co już wiesz.</p>
    <form method="dialog" aria-label="Przygotuj wiadomość do studia" onSubmit={event => event.preventDefault()}>
      <label htmlFor="type">Rodzaj zabudowy</label>
      <select id="type" name="type" value={draft.type} onChange={event => update({type: event.target.value, inspiration: undefined})}>
        {services.map(([name]) => <option key={name}>{name}</option>)}
        <option>Kilka pomieszczeń</option>
        <option>Inny projekt</option>
      </select>
      {draft.inspiration && <div className="chosen-finish">
        <Image src={draft.inspiration.src} width={66} height={52} alt="" unoptimized />
        <div><small>Inspiracja</small>{draft.inspiration.title}</div>
        <button type="button" aria-label="Usuń inspirację z wyceny" onClick={() => update({ inspiration: undefined })}>
          <span className="plus" />
        </button>
      </div>}
      <div className="quote-fields">
        <label>Miejscowość
          <input name="town" maxLength={70} value={draft.town} autoComplete="address-level2"
            placeholder="np. Kraków" onChange={event => update({ town: event.target.value })} />
        </label>
        <label>Przybliżone wymiary
          <input name="size" maxLength={90} value={draft.size} placeholder="np. 220 × 240 × 60 cm"
            onChange={event => update({ size: event.target.value })} />
        </label>
      </div>
      <label htmlFor="description">Szczegóły projektu</label>
      <textarea id="description" name="details" rows={2} maxLength={700} placeholder="Co chcesz zmienić w swoim wnętrzu?"
        value={draft.details} onChange={event => update({ details: event.target.value })} />
      <details className="message-preview" open={preview} onToggle={event => setPreview(event.currentTarget.open)}>
        <summary>Podgląd wiadomości<span className="plus" aria-hidden="true"/></summary>
        <p>{message}</p>
      </details>
      <div className="actions">
        <a className="btn filled" href={`sms:${phone}${separator}body=${encodeURIComponent(message)}`}>
          Otwórz SMS <Arrow direction="out" />
        </a>
        <button className="btn outline" type="button" onClick={copy}>Kopiuj tekst</button>
      </div>
      <small role="status">{copyState === "done" ? "Skopiowano zapytanie. Możesz je wkleić do wiadomości." :
        copyState === "manual" ? "Zaznacz i skopiuj tekst z podglądu wiadomości." :
        "Wiadomość wyślesz w aplikacji SMS. Tam też możesz dodać zdjęcia."}</small>
    </form>
  </Modal>;
}
