import { Arrow, Overline } from "./ui";

const questions = [
  ["Co podać w zapytaniu o wycenę?",
    "Napisz, jakiej zabudowy potrzebujesz i w jakiej miejscowości ma powstać. Podaj orientacyjne wymiary, jeśli je znasz. Opisz też, co ma się zmieścić w meblach, zwłaszcza jeśli planujesz zabudowę sprzętu AGD."],
  ["Jak zmierzyć wnękę?",
    "Zapisz w centymetrach szerokość, wysokość i dostępną głębokość. Szerokość sprawdź przy podłodze, w połowie wysokości i pod sufitem. Jeśli wyniki się różnią, zapisz wszystkie. Zaznacz też skosy i wystające listwy."],
  ["Jakie zdjęcia warto dołączyć?",
    "Pokaż całą ścianę na wprost i z boku. Zrób też zbliżenia gniazdek, rur i grzejników. Zdjęcia możesz dodać w aplikacji do wiadomości po otwarciu przygotowanego zapytania."],
  ["Co wpływa na cenę mebli?",
    "Znaczenie mają wymiary, materiał frontów i blatów, a także wyposażenie wnętrza. Dwie szafy tej samej wielkości mogą różnić się ceną zależnie od liczby szuflad, rodzaju zawiasów i oświetlenia."],
];

export default function Guide({ quote }: { quote: () => void }) {
  return <section className="guide section" id="pytania" aria-labelledby="guide-title">
    <div>
      <Overline>Przed wyceną</Overline>
      <h2 id="guide-title">O co pytacie<br/><em>najczęściej?</em></h2>
    </div>
    <div className="questions">
      {questions.map(([question, answer]) => <details key={question}>
        <summary>{question}<span className="plus" aria-hidden="true" /></summary>
        <p>{answer}</p>
      </details>)}
    </div>
    <button className="text-link" onClick={quote} aria-haspopup="dialog">Przygotuj zapytanie <Arrow direction="out"/></button>
  </section>;
}
