import { Arrow, Overline } from "./ui";

const questions = [
  {
    question: "Co podać do wyceny mebli na wymiar?",
    answer: "Podaj rodzaj zabudowy, miejscowość montażu i orientacyjne wymiary. Jeśli planujesz kuchnię, dopisz modele sprzętów AGD, które chcesz zachować.",
    href: "/blog/jak-zaplanowac-kuchnie-na-wymiar",
    link: "Jak rozplanować sprzęty w kuchni?",
  },
  {
    question: "Jak zmierzyć wnękę?",
    answer: "Zapisz w centymetrach szerokość, wysokość i dostępną głębokość. Szerokość sprawdź przy podłodze, w połowie wysokości i pod sufitem. Jeśli wyniki się różnią, zapisz wszystkie. Zaznacz też skosy i wystające listwy.",
    href: "/blog/jak-zmierzyc-wneke-pod-szafe",
    link: "Pomiar wnęki pod szafę krok po kroku",
  },
  {
    question: "Jakie zdjęcia dołączyć do zapytania?",
    answer: "Pokaż całą ścianę na wprost i z boku. Zrób też zbliżenia gniazdek, rur i grzejników. W łazience sfotografuj odpływ i zawory pod umywalką. Zdjęcia możesz dodać w aplikacji do wiadomości po otwarciu przygotowanego zapytania.",
    href: "/blog/szafka-pod-umywalke-na-wymiar",
    link: "Co zmierzyć przed zamówieniem szafki pod umywalkę?",
  },
  {
    question: "Od czego zależy cena mebli na wymiar?",
    answer: "Znaczenie mają wymiary, materiał frontów i blatów oraz wyposażenie wnętrza. Dwie szafy tej samej wielkości mogą różnić się ceną zależnie od liczby szuflad, rodzaju zawiasów i oświetlenia.",
    href: "/blog/co-wplywa-na-cene-mebli-na-wymiar",
    link: "Jak porównać wyceny mebli?",
  },
  {
    question: "Czy montujecie meble w całej Polsce?",
    answer: "Tak. Dojeżdżamy na pomiar, dostarczamy meble i montujemy je także w mniejszych miejscowościach. Podaj miejscowość i kod pocztowy, żebyśmy mogli uwzględnić dojazd w wycenie.",
    href: "#zasieg",
    link: "Zobacz mapę zasięgu",
  },
];

// The three spans correspond to the measurements in the second answer.
function Alcove() {
  return <svg className="alcove" viewBox="0 0 400 232" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g opacity=".36" strokeWidth=".8">
      <path d="M5 185H390M9 34H365M61 12V220M290 10V222M107 2V190M336 3V194" strokeDasharray="5 6" />
      <path d="M72 4V201M301 4V202M29 161H377M30 11H367"/>
    </g>
    <g opacity=".72">
      <path d="M72 34 118 11H336L290 34ZM72 34V185L118 161V11M118 161H336V11M336 161 290 185H72"/>
      <path d="M72 176 118 152H336M109 16V165M72 42H290L336 19"/>
      <path d="M119 161 75 183M152 161 112 185M185 161 150 185M218 161 188 185M251 161 226 185M284 161 264 185" opacity=".6"/>
      <path d={Array.from({ length: 42 }, (_, i) => `M${76+i*5} 35l-4 6`).join("")} />
    </g>
    <path pathLength="1" className="alcove-edge" strokeWidth="1.7" d="M61 185V34H290V185H301V34L347 11V161L301 185M72 185V34"/>
    <g strokeWidth="1.15">
      <path d="M53 34H20M53 185H20M33 26V193M28 39l10-10M28 190l10-10"/>
      <path d="M72 195V225M290 195V225M61 211H301M67 216l10-10M285 216l10-10"/>
      <path d="M309 191l11 11M355 167l11 11M309 202l59-30M318 192v11M362 170v11"/>
    </g>
    <g className="alcove-labels" fill="currentColor" stroke="none" fontSize="14" textAnchor="middle">
      <text x="181" y="204">szerokość</text>
      <text transform="translate(24 110) rotate(-90)">wysokość</text>
      <text transform="translate(351 201) rotate(-27)">głębokość</text>
    </g>
  </svg>;
}

export default function Guide({ quote }: { quote: () => void }) {
  return <section className="guide section" id="pytania" aria-labelledby="guide-title">
    <div>
      <Overline>Przed wyceną</Overline>
      <h2 id="guide-title">O co pytacie<br/><em>najczęściej?</em></h2>
      <Alcove/>
    </div>
    <div className="questions">
      {questions.map(({ question, answer, href, link }, i) => <details key={question}>
        <summary>{question}<span className="plus" aria-hidden="true" /></summary>
        {i === 1 && <Alcove/>}
        <p>{answer} <a href={href}>{link}</a></p>
      </details>)}
    </div>
    <button className="text-link" onClick={quote} aria-haspopup="dialog">Przygotuj zapytanie <Arrow direction="out"/></button>
  </section>;
}
