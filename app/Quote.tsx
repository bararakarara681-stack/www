import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { services, rooms, roomPreset, sideboard, phone, phoneLabel, type QuotePreset } from "./data";
import Stepper, { Step } from "./bits/Stepper";
import { Arrow, Modal } from "./ui";
import styles from "./Quote.module.css";

export type Draft = QuotePreset & {
  town: string;
  size: string;
  details: string;
  answers: Record<string, string>;
  step: number;
  dismissedInspiration?: string;
};

const questions: Record<string, string[][]> = {
  [services[0][0]]: [
    ["Układ kuchni", "Jedna ściana", "Dwie ściany", "W kształcie L", "W kształcie U"],
    ["Wyspa", "Z wyspą", "Z półwyspem", "Bez wyspy"],
    ["Sprzęt AGD", "W zabudowie", "Wolnostojący", "Układ mieszany"]
  ],
  [services[1][0]]: [
    ["Drzwi", "Przesuwne", "Uchylne", "Otwarta garderoba"],
    ["Wnętrze", "Głównie drążki", "Półki i szuflady", "Układ mieszany"],
    ["Oświetlenie", "Z oświetleniem LED", "Bez oświetlenia"]
  ],
  [services[2][0]]: [["Umywalka", "Jedna", "Dwie", "Bez umywalki"], ["Zabudowa", "Pralka", "Pralka i suszarka", "Szafki do przechowywania"]],
  [services[3][0]]: [["Rodzaj mebla", "Komoda", "Zabudowa RTV", "Regał", "Witryna"], ["Fronty", "Pełne", "Przeszklone", "Ryflowane", "Otwarty mebel"]],
  [services[4][0]]: [["Rodzaj mebla", "Szafki nocne", "Komoda", "Zabudowa łóżka"], ["Przechowywanie", "Szuflady", "Półki", "Układ mieszany"]],
  [services[5][0]]: [["Stanowiska", "Jedno biurko", "Kilka biurek", "Tylko szafy na dokumenty"], ["Instalacje", "Przepusty na kable", "Gniazda w blacie", "Bez instalacji"]],
  [services[6][0]]: [["Wyposażenie", "Siedzisko", "Lustro", "Siedzisko i lustro"], ["Przechowywanie", "Szafka na buty", "Szafa na ubrania", "Pełna zabudowa"]],
};
const inspirations = [...rooms.map((_,i)=>roomPreset(i)),sideboard];
const stepNames = ["Twój projekt", "Twoje potrzeby", "Podsumowanie"];
const detailsLimit = 700;

function buildMessage(draft: Draft) {
  const { type, inspiration, town, size, details, answers } = draft;
  return [
    "Dzień dobry, proszę o wycenę.",
    type,
    inspiration && "Inspiracja ze strony Proportio Studio — " + inspiration.title,
    ...Object.entries(answers).filter(([,v])=>v).map(([k,v])=>k+" — "+v),
    town.trim() && "Miejscowość — " + town.trim(),
    size.trim() && "Wymiary — " + size.trim(),
    details.trim(),
  ].filter(Boolean).join("\n");
}

type Props = {
  initial: Draft;
  close: (draft: Draft) => void;
  drafts: Map<string, Draft>;
};

export default function Quote({ close, initial, drafts }: Props) {
  const [draft, setDraft] = useState(initial);
  const [copyState, setCopyState] = useState<"idle" | "done" | "manual">("idle");
  const [separator, setSeparator] = useState("?");
  const id = useId();
  const type = useRef<HTMLSelectElement>(null);
  const previewText = useRef<HTMLParagraphElement>(null);
  const fields = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const message = buildMessage(draft);
  const { step, inspiration } = draft;
  const options = inspirations.filter(item=>item.type === draft.type);
  useEffect(() => {
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) setSeparator("&");
  }, []);
  useEffect(()=>{
    title.current?.focus({preventScroll:true});
    fields.current?.scrollTo(0,0);
  },[step]);

  function update(patch: Partial<Draft>) {
    setDraft(old => ({ ...old, ...patch }));
    setCopyState("idle");
  }
  function changeType(next:string) {
    drafts.set(draft.type,draft);
    update({
      type: next, inspiration: undefined, dismissedInspiration: undefined,
      answers: {}, size: "", details: "", ...drafts.get(next), step: 1,
    });
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState("done");
    } catch {
      if (!previewText.current) return;
      previewText.current.focus();
      window.getSelection()?.selectAllChildren(previewText.current);
      setCopyState("manual");
    }
  }

  return <Modal name={`quote-dialog ${styles.dialog}`} label="Zapytaj o wycenę" close={() => close(draft)}>
    <h2 tabIndex={-1} ref={title}><span>Wycena · {step} / 3</span>{stepNames[step-1]}</h2>
    <form method="dialog" aria-label="Przygotuj wiadomość do studia" onSubmit={event => event.preventDefault()}>
      <div ref={fields} className={styles.fields}>
        <Stepper step={step} onStepChange={step=>update({step})} linear indicator="bars"
          accentColor="#E4C698" width="100%" frame={false} showFooter={false} transition="slide">
          <Step title={stepNames[0]}>
            <label htmlFor={id+"-type"}>Rodzaj zabudowy</label>
            <select ref={type} id={id+"-type"} name="type" value={draft.type} onChange={event => changeType(event.target.value)}>
              {services.map(([name]) => <option key={name}>{name}</option>)}
              <option>Kilka pomieszczeń</option><option>Inny projekt</option>
            </select>
            {inspiration && <div className="chosen-finish">
              <Image src={inspiration.src} overrideSrc={inspiration.src} width={110} height={82} sizes="110px" alt="" />
              <div><small>Inspiracja</small>{inspiration.title}</div>
              <button type="button" aria-label="Usuń inspirację z wyceny"
                onClick={() => { update({ inspiration: undefined, dismissedInspiration: inspiration.id }); type.current?.focus(); }}>
                <span className="plus" />
              </button>
            </div>}
            {options.filter(item=>item.inspiration?.id!==inspiration?.id).map(item=>
              <button type="button" key={item.inspiration?.id} className={styles.suggestion}
                onClick={()=>update({inspiration:item.inspiration, dismissedInspiration:undefined})}>
                {inspiration?"Zmień na":"Dodaj inspirację"} · {item.inspiration?.title}
              </button>)}
            <p>Przygotujesz wiadomość do pracowni. Wyślesz ją w swojej aplikacji SMS.</p>
          </Step>
          <Step title={stepNames[1]}>
            <small><strong>{draft.type}</strong> · Wszystkie pola są opcjonalne.</small>
            <div className={styles.options}>
              {questions[draft.type]?.map(([label,...values])=>
                <label key={label}>{label}
                  <select value={draft.answers[label] ?? ""} onChange={e=>update({answers:{...draft.answers,[label]:e.target.value}})}>
                    <option value="">Jeszcze nie wiem</option>
                    {values.map(v=><option key={v}>{v}</option>)}
                  </select>
                </label>)}
            </div>
            <div className="quote-fields">
              <div><label htmlFor={id+"-town"}>Miejscowość</label>
                <input id={id+"-town"} maxLength={70} value={draft.town} autoComplete="address-level2" placeholder="np. Kraków"
                  onChange={e=>update({town:e.target.value})}/></div>
              <div><label htmlFor={id+"-size"}>Przybliżone wymiary</label>
                <input id={id+"-size"} maxLength={90} value={draft.size} placeholder="np. 220 × 240 × 60 cm"
                  onChange={e=>update({size:e.target.value})}/></div>
            </div>
            <details className={styles.measure}>
              <summary>Jak podać wymiary?<span className="plus" aria-hidden="true"/></summary>
              <p>Podaj szerokość, wysokość i głębokość w centymetrach. Jeśli znasz tylko jeden wymiar, dopisz, czego dotyczy, np. „ściana 315 cm”.</p>
            </details>
            <div className={styles.description}>
              <label htmlFor={id+"-description"}>Szczegóły projektu</label>
              <small>{draft.details.length} / {detailsLimit}</small>
            </div>
            <textarea id={id+"-description"} rows={2} maxLength={detailsLimit} placeholder="Co ma się zmieścić w zabudowie?"
              value={draft.details} onChange={event => update({details:event.target.value})} />
          </Step>
          <Step title={stepNames[2]}>
            {inspiration && <Image className={styles.photo} src={inspiration.src} width={490} height={110}
              sizes="(max-width: 580px) 90vw, 510px" alt={inspiration.title}/>}
            <div className="message-preview"><p ref={previewText} tabIndex={-1}>{message}</p></div>
          </Step>
        </Stepper>
      </div>
      <div className={styles.footer}>
        <div className="actions">
          {step>1 && <button className={styles.back} type="button" onClick={()=>update({step:step-1})}>Wstecz</button>}
          {step<3 ? <button className="btn filled" type="button" onClick={()=>update({step:step+1})}>
            {step===1?"Dalej":"Podgląd wiadomości"} <Arrow/>
          </button> : <>
            <a className="btn filled" href={`sms:${phone}${separator}body=${encodeURIComponent(message)}`}>Otwórz SMS <Arrow direction="out"/></a>
            <button className="btn outline" type="button" onClick={copy}>{copyState==="done"?"Skopiowano":"Kopiuj tekst"}</button>
          </>}
        </div>
        <small role="status">{copyState==="done"?"Wklej skopiowany tekst do wiadomości.":
          copyState==="manual"?"Skopiuj zaznaczony tekst z podglądu wiadomości.":
          step===3?"Zdjęcia dodasz w aplikacji SMS przed wysłaniem wiadomości.":<>Wolisz porozmawiać? <a href={"tel:"+phone}>{phoneLabel}</a></>}</small>
      </div>
    </form>
  </Modal>;
}
