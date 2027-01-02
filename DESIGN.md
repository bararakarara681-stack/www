# Proportio Studio

Zdjęcie wnętrza pokazuje skalę i materiał, a złoty rysunek wyjaśnia konstrukcję. Tę samą formę komody powtarzamy na szkicu, przy pomiarze, na przekroju i po montażu. Przykładowe ilustracje i wymiary służą do objaśnienia procesu. Nie przenosimy ich wymiarów do zapytania.

## Kolor, typografia i wymiary

Wartości wspólne są w `app/globals.css`. Moduły sekcji dziedziczą je przez zmienne CSS.

| Zmienne | Zastosowanie |
| --- | --- |
| `--black`, `--panel` | Ciemne tło i warstwa treści w odcieniach brązu. |
| `--ivory`, `--secondary` | Tekst główny i opisowy na ciemnych powierzchniach. |
| `--paper`, `--ink` | Jasne tło i ciemne litery w sekcjach filmów, mapy i opinii. |
| `--gold`, `--dark-gold` | Akcent, aktywne kontrolki, kursywa. Na jasnym tle nadpisujemy lokalnie `--gold: var(--dark-gold)`. |
| `--line`, `--rule-on-light` | Delikatne podziały odpowiednio na ciemnym i jasnym tle. |
| `--serif`, `--body` | Cormorant Garamond dla tytułów, Geist dla tekstu i sterowania. |
| `--edge`, `--inset` | Marginesy zewnętrzne nawigacji i wewnętrzne treści. Na telefonie wyrównujemy je do jednej osi. |
| `--section-space` | Rytm sekcji tekstowych od 76 do 148 px, dostosowany do szerokości ekranu. |
| `--title-size`, `--title-gap` | Rozmiar nagłówków sekcji oraz odstęp od podpisu z ornamentem. |
| `--copy-size`, `--copy-leading` | Rozmiar i interlinia opisów w sekcjach. |
| `--walnut`, `--paper-light`, `--satin` | Ciemne tło pracowni, rozświetlony papier i satynowy połysk złotych przycisków. |
| `--shadow-edge`, `--shadow-card`, `--shadow-float`, `--shadow-panel` | Kolejne poziomy cienia dla krawędzi przycisków, kart, pływających kontrolek i okien. |
| `--header`, `--touch` | Wysokość zwartego nagłówka i przesunięcie kotwicy przewijania oraz minimalny cel dotykowy 44 px. |
| `--ease` | Krzywa wyhamowania przejść. Przy ograniczeniu ruchu pomijamy animacje ozdobne. |

## Wspólne elementy

Znak studia, strzałki i podpis z ornamentem są w `app/identity.tsx`. Korzystają z nich strona główna i blog. Plik `app/ui.tsx` udostępnia też sterowanie slajdami, gest poziomy i okno dialogowe. Przykład sterowania z opcjonalnym wyborem bezpośrednim między strzałkami

```tsx
<SlideButtons move={move} labels={["Poprzednia rolka", "Następna rolka"]}>
  {picker}
</SlideButtons>
```

Funkcja `move` otrzymuje krok −1 lub +1. Wybór bezpośredni oznaczamy przez `aria-current`. Zestaw zakładek procesu używa `aria-selected`. Zdjęcia zmieniają się automatycznie do chwili ręcznego wyboru lub pauzy. Etapy współpracy zmienia się ręcznie. Rolki zmieniają się automatycznie tylko do chwili wyboru wnętrza. Ustawienie ograniczenia ruchu wstrzymuje ich automatyczny start.

Link służy do przejścia pod adres, a przycisk do zmiany stanu lub otwarcia wyceny. Akcja podstawowa korzysta z klas `btn filled`, dodatkowa z `btn outline`. Kontekstowy przycisk `text-link` przy realizacji zachowuje wybrany rodzaj mebla w szkicu zapytania.

## Rozbudowa oferty

Każdy wpis `services` w `app/data.ts` odpowiada tej samej pozycji w `plans` w `app/FurniturePlans.tsx`. Szafa wykorzystuje oryginalny rysunek z `app/Blueprint.tsx`. Nowe rzuty mają pole 500 × 510, wspólną perspektywę i linie wymiarowe. Rysunki są dekoracyjne. Pełną informację o usłudze przekazuje opis przy przycisku.

Weryfikację wykonujemy na komputerze i telefonie, z klawiaturą, dotykiem, ograniczonym ruchem oraz długą wiadomością. Polecenia i lista materiałów do podmiany są w `README.md`.


## Ruch i kadrowanie

W widoku komputerowym od 961 px przy precyzyjnym wskaźniku główne sekcje mają minimalną wysokość dostępną pod nawigacją i używają `scroll-snap-type: y proximity`. Sekcje mogą rosnąć wraz z treścią. Na telefonie i przy preferencji ograniczonego ruchu przewijanie jest swobodne.

Cztery kontury w `RoomTrace` korzystają z układu 500 × 281. Zdjęcie i SVG dzielą punkt kadrowania `--crop`. Zmieniając zdjęcie, dopasuj kontur i pozycje punktów do tego samego kadru. W ofercie GSAP rysuje kolejno grupy konstrukcji, detali i wymiarów, a następnie opisy. Na etapie montażu suwak porównuje gotową komodę z rysunkiem w tej samej perspektywie. Przyciski nad kadrem pozwalają wybrać rysunek, porównanie i gotowy mebel bez przeciągania.

W ofercie każda kategoria ma widok frontów i przekroju. Otwory szafek w `Cutaway.tsx` używają lokalnych współrzędnych z `FurniturePlans.tsx`. Szafa ma osobną geometrię w `Blueprint.tsx` oraz wariant z dodatkowymi półkami. Widok jest ilustracją i nie zmienia danych wyceny.

Akcent oliwkowy `--olive` jest przeznaczony do napisów na jasnym lnie. Szampańskie złoto stosujemy na ciemnym orzechu. Na jasnych tłach tekst w kolorze złotym przechodzi w antyczny brąz.
