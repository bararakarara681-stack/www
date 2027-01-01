# Proportio Studio

Zdjęcie wnętrza pokazuje skalę i materiał, a złoty rysunek wyjaśnia konstrukcję. Tę samą formę komody powtarzamy na szkicu, przy pomiarze, na przekroju i po montażu. Przykładowe ilustracje i wymiary służą do objaśnienia procesu. Nie przenosimy ich wymiarów do zapytania.

## Kolor, typografia i wymiary

Wartości wspólne są w `app/globals.css`. Moduły sekcji dziedziczą je przez zmienne CSS.

| Zmienne | Zastosowanie |
| --- | --- |
| `--black`, `--panel` | Ciemne tło i warstwa treści w odcieniach brązu. |
| `--ivory`, `--secondary` | Tekst główny i opisowy na ciemnych powierzchniach. |
| `--paper`, `--ink` | Jasne tło i ciemne litery w sekcjach studia, filmów i opinii. |
| `--gold`, `--dark-gold` | Akcent, aktywne kontrolki, kursywa. Na jasnym tle nadpisujemy lokalnie `--gold: var(--dark-gold)`. |
| `--line`, `--rule-on-light` | Delikatne podziały odpowiednio na ciemnym i jasnym tle. |
| `--serif`, `--body` | Cormorant Garamond dla tytułów, Geist dla tekstu i sterowania. |
| `--edge`, `--inset` | Marginesy zewnętrzne nawigacji i wewnętrzne treści. Na telefonie wyrównujemy je do jednej osi. |
| `--section-space` | Rytm sekcji tekstowych od 84 do 170 px, dostosowany do szerokości ekranu. |
| `--header`, `--touch` | Wysokość zwartego nagłówka i przesunięcie kotwicy przewijania oraz minimalny cel dotykowy 44 px. |
| `--ease` | Krzywa wyhamowania przejść. Przy ograniczeniu ruchu pomijamy animacje ozdobne. |

## Wspólne elementy

W `app/ui.tsx` znajdują się znak studia, strzałki, podpis z ornamentem, sterowanie slajdami, gest poziomy i okno dialogowe. Przykład sterowania z opcjonalnym wyborem bezpośrednim między strzałkami

```tsx
<SlideButtons move={move} labels={["Poprzednia rolka", "Następna rolka"]}>
  {picker}
</SlideButtons>
```

Funkcja `move` otrzymuje krok −1 lub +1. Wybór bezpośredni oznaczamy przez `aria-current`. Zestaw zakładek procesu używa `aria-selected`. Zmiana zdjęcia i etapu jest ręczna. Automatycznie przełączamy tylko rolki. Ustawienie ograniczenia ruchu wstrzymuje ich automatyczny start.

Link służy do przejścia pod adres, a przycisk do zmiany stanu lub otwarcia wyceny. Akcja podstawowa korzysta z klas `btn filled`, dodatkowa z `btn outline`. Kontekstowy przycisk `text-link` przy realizacji zachowuje wybrany rodzaj mebla w szkicu zapytania.

## Rozbudowa oferty

Każdy wpis `services` w `app/data.ts` odpowiada tej samej pozycji w `plans` w `app/FurniturePlans.tsx`. Szafa wykorzystuje oryginalny rysunek z `app/Blueprint.tsx`. Nowe rzuty mają pole 500 × 510, wspólną perspektywę i linie wymiarowe. Rysunki są dekoracyjne. Pełną informację o usłudze przekazuje opis przy przycisku.

Weryfikację wykonujemy na komputerze i telefonie, z klawiaturą, dotykiem, ograniczonym ruchem oraz długą wiadomością. Polecenia i lista materiałów do podmiany są w `README.md`.
