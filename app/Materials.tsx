import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { finishes } from "./data";
import { Arrow, Overline } from "./ui";

type Props = {
  selected: number;
  onSelect: (index: number) => void;
  quote: () => void;
};

export default function Materials({ selected, onSelect, quote }: Props) {
  const [previous, setPrevious] = useState(0);
  const [compare, setCompare] = useState(true);
  const [split, setSplit] = useState(45);
  const current = finishes[selected];
  const other = finishes[previous];

  function choose(index: number) {
    setPrevious(selected);
    onSelect(index);
    setSplit(45);
  }

  return <section id="materialy" className="materials" aria-labelledby="materials-title">
    <div className="materials-heading">
      <Overline>Materiały</Overline>
      <h2 id="materials-title">Jedna kuchnia,<br/><em>trzy wykończenia.</em></h2>
    </div>

    <div className="comparison" style={{ "--split": `${split}%` } as CSSProperties}>
      <Image key={current.src} unoptimized src={current.src} alt={`Wizualizacja kuchni. ${current.title}.`} fill />
      {compare && <>
        <div className="comparison-left" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <Image unoptimized src={other.src} alt={`Ten sam układ kuchni. ${other.title}.`} fill />
        </div>
        <div className="comparison-handle" aria-hidden="true">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m19 18-6 6 6 6m10-12 6 6-6 6"/>
          </svg>
        </div>
        <div className="comparison-labels" aria-hidden="true">
          <div><span>{other.label}</span></div><div><span>{current.label}</span></div>
        </div>
        <input type="range" min="0" max="100" value={split} aria-label="Porównaj wykończenia kuchni"
          aria-valuetext={`${other.label} ${split}%, ${current.label} ${100 - split}%`}
          onChange={event => setSplit(event.currentTarget.valueAsNumber)} />
      </>}
      <button className="comparison-toggle" aria-pressed={compare} onClick={() => setCompare(!compare)}>
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M12 2v20M9 5H3v14h6m6 0h6V5h-6" />
        </svg>
        {compare ? "Pokaż wybrany wariant" : "Porównaj warianty"}
      </button>
    </div>

    <div className="materials-picker">
      <fieldset className="samples">
        <legend className="sr-only">Wybierz wykończenie do wyceny</legend>
        {finishes.map((finish, i) =>
          <label key={finish.label}>
            <input type="radio" name="finish" value={finish.label} checked={selected === i} onChange={() => choose(i)} />
            <span className="sample" aria-hidden="true">
              <Image src={finish.src} unoptimized alt="" width={1672} height={941}/>
            </span>
            {finish.label}
          </label>
        )}
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        <div className="finish-description" key={current.title}>
          <h3>{current.title}</h3>
          <p>{current.description}</p>
        </div>
      </div>
      <button className="text-link" onClick={quote} aria-haspopup="dialog">Zapytaj o ten wariant <Arrow direction="out"/></button>
    </div>
  </section>;
}
