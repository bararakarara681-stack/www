import { useEffect, useState } from "react";
import { services, phone, phoneLabel } from "./data";
import { Arrow, Modal, Overline } from "./ui";

export default function Quote({ close, initial }: { close: () => void; initial: string }) {
  const [type, setType] = useState(initial);
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState("");
  const message = "Dzień dobry, proszę o wycenę. Interesuje mnie projekt: " + type + ". " + details.trim();
  const [separator, setSeparator] = useState("?");
  useEffect(() => {
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) setSeparator("&");
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("Skopiowano zapytanie");
    } catch {
      setCopied("Zaznacz i skopiuj poniższy tekst");
    }
  }

  return <Modal name="quote-dialog" label="Zapytaj o wycenę" close={close}>
    <Overline>Proportio Studio</Overline>
    <h2>Zapytaj o <em>wycenę</em></h2>
    <p>Zadzwoń pod numer <a href={"tel:"+phone}>{phoneLabel}</a> lub przygotuj wiadomość do studia.</p>
    <label htmlFor="type">Rodzaj zabudowy</label>
    <select id="type" value={type} onChange={e => {setType(e.target.value); setCopied("");}}>
      {services.map(([name]) => <option key={name}>{name}</option>)}
      <option>Kilka pomieszczeń</option>
      <option>Inny projekt</option>
    </select>
    <label htmlFor="description">Szczegóły projektu (opcjonalnie)</label>
    <textarea id="description" rows={3} maxLength={700} placeholder="Przybliżone wymiary, miejscowość, materiały…" value={details}
      onChange={e => {setDetails(e.target.value); setCopied("");}}/>
    <div className="actions">
      <a className="btn filled"
        href={`sms:${phone}${separator}body=${encodeURIComponent(message)}`}>Otwórz SMS <Arrow direction="out" /></a>
      <button className="btn outline" onClick={copy}>Kopiuj tekst</button>
    </div>
    <small role="status">{copied || "Wyślij wiadomość w swojej aplikacji SMS. Możesz dołączyć zdjęcia."}</small>
    {copied.startsWith("Zaznacz") && <p>{message}</p>}
  </Modal>;
}
