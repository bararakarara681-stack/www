import { company, nav, navHref, phone, phoneLabel, preview } from "./data";
import { Arrow, Wordmark } from "./ui";

export default function StudioFooter() {
  const { legalName, nip, address, email, socials } = company;
  return <div className="studio-footer">
    <div className="footer-grid">
      <div>
        <Wordmark/>
        <p className="footer-origin">Pomiar i montaż w całej Polsce</p>
        {(legalName || address || nip || preview) && <address>
          {legalName || (preview && "Nazwa firmy do uzupełnienia")}
          <div>{address || (preview && "Adres do uzupełnienia")}</div>
          {(nip || preview) && <div>NIP {nip || "do uzupełnienia"}</div>}
        </address>}
      </div>
      <div>
        <h3>Studio</h3>
        <div className="shortcuts">{nav.slice(1,-1).map(([id,label])=>
          <a key={id} href={navHref(id)}>{label}</a>)}</div>
      </div>
      <div>
        <h3>Kontakt</h3>
        <a href={"tel:"+phone}>{phoneLabel}</a>
        {email ? <a href={"mailto:"+email}>{email}</a> : preview && <span>E-mail do uzupełnienia</span>}
      </div>
      <div>
        <h3>Obserwuj nas</h3>
        {Object.entries(socials).map(([name,url])=>url ?
          <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name} <Arrow direction="out"/></a>
          : preview && <span key={name} aria-disabled="true">{name} · wkrótce</span>)}
      </div>
    </div>
    <div className="footer-line">
      <small>© {new Date().getFullYear()} Proportio Studio</small>
      <a href="#start" className="circle" aria-label="Wróć na górę"><Arrow direction="up"/></a>
    </div>
  </div>;
}
