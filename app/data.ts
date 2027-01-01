export const phone = "+48882457584";
export const phoneLabel = "882 457 584";

export const nav = [
  ["start", "Start"],
  ["o-nas", "O nas"],
  ["oferta", "Oferta"],
  ["realizacje", "Realizacje"],
  ["materialy", "Materiały"],
  ["wspolpraca", "Współpraca"],
  ["opinie", "Opinie"],
  ["kontakt", "Kontakt"],
];

export const services = [
  ["Meble kuchenne", "Garnki pod płytą, filiżanki przy ekspresie i blat na wygodnej wysokości. Układ kuchni dopasowujemy do tego, jak gotujesz."],
  ["Szafy i garderoby", "Miejsce na długie płaszcze, złożone swetry i drobne dodatki. Układ drążków, półek i szuflad dobieramy do zawartości szafy."],
  ["Meble łazienkowe", "Szafki pod umywalkę, słupki i zabudowy pralki dopasowujemy do przebiegu instalacji, zostawiając dostęp do zaworów."],
  ["Meble do salonu", "Projektujemy biblioteki, witryny i zabudowy RTV. Łączymy otwarte półki na ulubione przedmioty z zamkniętymi schowkami."],
  ["Meble do sypialni", "Komody, szafki nocne i zabudowy wokół łóżka planujemy tak, żeby po obu jego stronach pozostało wygodne przejście."],
  ["Meble biurowe", "Biurka, regały i szafki z miejscem na sprzęt, dokumenty i przewody. Do osobnego gabinetu lub kącika pracy w salonie."],
  ["Zabudowy przedpokoju", "Siedzisko przy drzwiach, schowek na buty i szafa na okrycia. Nawet w wąskim holu dbamy o miejsce na swobodny ruch."],
];

export const rooms = [
  {
    name: "Kuchnia",
    type: services[0][0],
    id: "kuchnia",
    assembly: "wyspy kuchennej z ryflowanym frontem",
    headline: "Meble na wymiar",
    phrase: "z charakterem.",
    body: "Projektujemy i wykonujemy kuchnie, garderoby i zabudowy dopasowane do Twojego wnętrza i stylu życia.",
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

export const finishes = [
  {
    label: "Orzech",
    title: "Orzech i marmur",
    src: "/images/kuchnia.webp",
    description: "Wyraźne usłojenie ciemnego orzecha i jasny marmur z ciepłymi żyłkami. Ryflowany front wyspy podkreśla grę światła i cienia.",
  },
  {
    label: "Dąb",
    title: "Dąb i trawertyn",
    src: "/images/kuchnia-dab.webp",
    description: "Jasny dąb i piaskowy trawertyn mają zbliżony odcień. Dzięki temu wysoka zabudowa i wyspa tworzą spokojną całość.",
  },
  {
    label: "Oliwka",
    title: "Oliwka i kwarc",
    src: "/images/kuchnia-oliwka.webp",
    description: "Matowe, oliwkowe fronty zestawiliśmy z blatem w kolorze kości słoniowej. Ciemne drewno i mosiądz dodają wnętrzu ciepła.",
  },
];

export type QuotePreset = {
  type: string;
  inspiration?: { title: string; src: string };
};

export const sideboard: QuotePreset = {
  type: services[3][0],
  inspiration: { title: "Komoda z ryflowanymi frontami i trawertynowym blatem", src: "/process/montaz.webp" },
};

export function roomPreset(index: number): QuotePreset {
  const { type, title, src } = rooms[index];
  return { type, inspiration: { title, src } };
}
