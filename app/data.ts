export const phone = "+48882457584";
export const phoneLabel = "882 457 584";

export const preview = process.env.NEXT_PUBLIC_STUDIO_PREVIEW === "true";
export const company = {
  messenger: "",
  google: "",
  ratings: { Facebook: 4.8, Google: 4.9 },
  legalName: "", address: "", email: "", nip: "",
  socials: {
    Instagram: "https://www.instagram.com/proportioeu/",
    Facebook: "",
    TikTok: "https://www.tiktok.com/@proportioeu",
  }
};

export const nav = [
  ["start", "Start"],
  ["oferta", "Oferta"],
  ["realizacje", "Realizacje"],
  ["wspolpraca", "Współpraca"],
  ["zasieg", "Zasięg"],
  ["pytania", "FAQ"],
  ["opinie", "Opinie"],
  ["blog", "Blog"],
  ["kontakt", "Kontakt"],
];

export function navHref(id: string) {
  return id === "blog" ? "/blog" : "#" + id;
}

export const services = [
  ["Meble kuchenne", "Projektujemy kuchnie na wymiar z wyspą, półwyspem lub zabudową wzdłuż jednej ściany. Garnki trzymasz pod płytą, a filiżanki tuż przy ekspresie."],
  ["Szafy i garderoby", "Wykonujemy szafy wnękowe i garderoby na wymiar. Do wąskiego przejścia dobieramy drzwi przesuwne, a wysokość drążka dopasowujemy do najdłuższego płaszcza."],
  ["Meble łazienkowe", "Meble łazienkowe na wymiar dopasowujemy do instalacji. W szafce pod umywalkę planujemy szuflady wokół syfonu, a w zabudowie pralki zostawiamy dostęp do zaworów."],
  ["Meble do salonu", "Projektujemy biblioteki, witryny i zabudowy RTV na wymiar. W regale zostawiamy miejsce na wysokie albumy, a w szafce pod telewizorem ukrywamy przewody."],
  ["Meble do sypialni", "Projektujemy komody na zamówienie, szafki nocne i zabudowy wokół łóżka. Sprawdzamy, czy przy otwartej szufladzie zostaje miejsce na przejście."],
  ["Meble biurowe", "Wykonujemy biurka na wymiar do gabinetu i kącika pracy w salonie. Planujemy miejsce na monitor, przepusty na przewody i regał na dokumenty."],
  ["Zabudowy przedpokoju", "Zabudowa przedpokoju może połączyć szafę na kurtki, siedzisko i szafkę na buty. Głębokość mebli dobieramy tak, żeby swobodnie otwierać drzwi wejściowe."],
];

export const rooms = [
  {
    name: "Kuchnia",
    type: services[0][0],
    id: "kuchnia",
    assembly: "wyspy kuchennej z ryflowanym frontem",
    headline: "Meble na wymiar",
    phrase: "z charakterem.",
    body: "Projektujemy i wykonujemy kuchnie, szafy i garderoby. Na pomiar i montaż dojeżdżamy w całej Polsce.",
    title: "Orzech i marmur",
    src: "/images/kuchnia.webp",
    alt: "Kuchnia z wysoką orzechową zabudową i kamienną wyspą z ryflowanym frontem",
    details: [
      { x: 65, y: 33, title: "Fronty w orzechu", text: "Pionowy układ słojów podkreśla wysokość górnych szafek." },
      { x: 75, y: 62, title: "Blat z marmuru", text: "Kamień schodzi do podłogi po boku wyspy, tworząc spójną ramę dla drewnianych listew." },
      { x: 53, y: 77, title: "Ryflowana wyspa", text: "Wąskie, pionowe lamele nadają głębię frontowi wyspy." },
    ],
  },
  {
    name: "Garderoba",
    type: services[1][0],
    id: "garderoba",
    assembly: "garderoby z półkami i szufladami",
    headline: "Garderoba",
    phrase: "w Twoim stylu.",
    body: "Zaczynamy od Twojej szafy. Sprawdzamy, ile miejsca potrzebujesz na wieszaki, a ile na półki i szuflady.",
    title: "Miejsce na wszystko",
    src: "/images/garderoba.webp",
    alt: "Garderoba z podświetlanymi półkami, przeszklonymi drzwiami i tapicerowanym siedziskiem",
    details: [
      { x: 65, y: 35, title: "Światło pod półką", text: "Ciepłe, ukryte w półkach oświetlenie ułatwia wybór ubrań." },
      { x: 83, y: 54, title: "Szklane fronty", text: "Przydymione szkło w cienkiej ramie delikatnie przesłania zawartość szafy." },
    ],
  },
  {
    name: "Salon",
    type: services[3][0],
    id: "salon",
    assembly: "regału z wnęką na obraz",
    headline: "Salon skrojony",
    phrase: "na miarę.",
    body: "Ulubione książki, płyty i ceramika. Projektujemy regały i zabudowy z miejscem na Twoje kolekcje.",
    title: "Domowa biblioteka",
    src: "/images/salon.webp",
    alt: "Regał z orzecha, niskie szafki i wnęka na obraz w salonie",
    details: [
      { x: 58, y: 31, title: "Wnęka na obraz", text: "Kamienne tło i drewniane boki tworzą ramę dla domowej kolekcji sztuki." },
      { x: 80, y: 62, title: "Szafki bez uchwytów", text: "Jedna linia frontów łączy obie części biblioteki i ukrywa miejsce na drobiazgi." },
    ],
  },
  {
    name: "Łazienka",
    type: services[2][0],
    id: "lazienka",
    assembly: "szafki pod umywalkę",
    headline: "Łazienka pełna",
    phrase: "harmonii.",
    body: "Za prostą linią frontów ukrywamy sprzęty i instalacje. To, czego używasz na co dzień, zostaje pod ręką.",
    title: "Dąb i trawertyn",
    src: "/images/lazienka.webp",
    alt: "Łazienka z zaokrąglonym lustrem, trawertynowym blatem i wiszącą szafką",
    details: [
      { x: 72, y: 34, title: "Lustro z podświetleniem", text: "Zaokrąglone narożniki lustra łagodzą geometryczne linie zabudowy." },
      { x: 58, y: 69, title: "Szafka pod umywalkę", text: "Podwieszana bryła z ryflowanymi frontami pozostawia wolną podłogę." },
    ],
  },
];

export type QuotePreset = {
  type: string;
  inspiration?: { id: string; title: string; src: string };
};

export const sideboard: QuotePreset = {
  type: services[3][0],
  inspiration: { id: "komoda", title: "Komoda z ryflowanymi frontami i trawertynowym blatem", src: "/process/montaz.webp" },
};

export function roomPreset(index: number): QuotePreset {
  const { id, type, title, src } = rooms[index];
  return { type, inspiration: { id, title, src } };
}
