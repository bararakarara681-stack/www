import { Arrow, Overline, Wordmark } from "./identity";

export const metadata = { title: "Nie znaleziono strony | Proportio Studio" };

export default function NotFound() {
  return <main className="missing section">
    <Wordmark href="/"/>
    <Overline>Błąd 404</Overline>
    <h1>Nie znaleziono <em>strony.</em></h1>
    <div className="actions">
      <a href="/" className="btn filled">Strona główna <Arrow/></a>
      <a href="/blog" className="btn outline">Blog pracowni</a>
    </div>
  </main>;
}
