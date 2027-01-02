import Link from "next/link";
import { phone, phoneLabel } from "../data";
import { Arrow, Wordmark } from "../identity";
import styles from "./blog.module.css";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>
    <a className="skip" href="#start">Przejdź do treści</a>
    <header className={styles.bar} id="gora">
      <Wordmark href="/"/>
      <nav aria-label="Główna">
        <a href="/">Start</a>
        <a href="/#oferta">Oferta</a>
        <a href="/#realizacje">Realizacje</a>
        <Link href="/blog" aria-current="location">Blog</Link>
      </nav>
      <a href="/#kontakt" className="quote">Kontakt <Arrow direction="out"/></a>
    </header>
    <main id="start" className={styles.paper}>{children}</main>
    <footer className={styles.footer}>
      <div className={styles.invitation}>
        <div>
          <h2>Porozmawiajmy <em>o Twoim wnętrzu.</em></h2>
          <a className="text-link" href="/#zasieg">Pomiar i montaż w całej Polsce <Arrow direction="out"/></a>
        </div>
        <div className="actions">
          <a className="btn filled" href="/#kontakt">Kontakt z pracownią <Arrow direction="out"/></a>
          <a className="phone" href={"tel:" + phone}>{phoneLabel}</a>
        </div>
      </div>
      <div className={styles.bottom}>
        <Wordmark href="/"/>
        <a href="/#oferta">Oferta</a>
        <Link href="/blog">Blog</Link>
        <a className="circle" href="#gora" aria-label="Wróć na górę"><Arrow direction="up"/></a>
      </div>
    </footer>
  </>;
}
