# Proportio Studio

Polskojęzyczna witryna pracowni mebli na wymiar. Next.js App Router, React i TypeScript. Motion obsługuje przejścia między wizualizacjami, GSAP i ScrollTrigger animują rysunki techniczne mebli. Fonty i grafiki są częścią projektu.

Wspólne style, interakcje i sposób dodawania rysunków opisuje [system wizualny Proportio Studio](DESIGN.md).

## Uruchomienie

Użyj Node.js 24 i npm. W katalogu z plikiem `package.json` wykonaj kolejno poniższe polecenia.

```sh
npm ci
npm run dev
```

Przed wdrożeniem sprawdź wersję produkcyjną. Zatrzymaj wcześniej serwer deweloperski lub wybierz inny port.

```sh
npm run build
npm run typecheck
npm run start
```

Domyślny port to 3000. Na Vercel wystarczy preset Next.js i katalog główny tego projektu. Strona nie wymaga kluczy API ani bazy danych.

## Wersja pokazowa

Ustaw `NEXT_PUBLIC_STUDIO_PREVIEW=true` przed `npm run build` lub `npm run dev`, aby wyświetlić tymczasowe dane firmy. Wersja bez tej flagi pomija nieaktywne odnośniki i brakujące dane. Po zmianie flagi wykonaj nowy build.

Lokalne adaptacje React Bits w `app/bits` pochodzą z [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits/tree/main/src/ts-default). Komponenty BlurText i Stepper są częścią strony. Zachowaj [licencję MIT + Commons Clause](app/bits/LICENSE.md). Ikony w Stepperze pochodzą z projektu.

## Materiały przed publikacją

- `app/Reviews.tsx` zawiera pięć kart oznaczonych jako przykłady. Sekcja jest widoczna niezależnie od flagi podglądu. Przed publicznym wdrożeniem zastąp je autentycznymi recenzjami z potwierdzonego źródła lub ukryj sekcję wraz z odnośnikiem w menu. Integracja z Google nie jest włączona.
- `public/images` zawiera wygenerowane wizualizacje i ilustracyjne ujęcie pracy przy drewnie. Treść, opisy alternatywne i pozycje znaczników dla wnętrz są w `app/data.ts`. Po wymianie zdjęć dopasuj też oznaczenia materiałów i kadry na telefonie w pierwszej sekcji.
- `public/proportio.svg` i `app/Blueprint.tsx` odtwarzają motywy przesłanej identyfikacji. W `public/brands` są robocze, jednokolorowe odpowiedniki znaków marek. Do publikacji użyj zatwierdzonych plików. Proporcje i kolejność można zmienić w `app/Brands.tsx`.
- Telefon, dane firmy i profile społecznościowe są w `app/data.ts`. W obiekcie `company` uzupełnij `legalName`, `address`, `email`, `nip` oraz `socials.Facebook`. Pola `company.google` i `company.socials.Facebook` sterują odnośnikami w pasku bocznym. Domyślnie prowadzą do wyszukiwania firmy w danym serwisie. Do `messenger` wpisz pełny adres firmowego czatu m.me. Pusta wartość wyświetla informację o niedostępności i odsyła do SMS-a. Domena znajduje się w metadanych `app/layout.tsx`. Wycena składa wiadomość SMS po stronie użytkownika. Można ją też skopiować lub zadzwonić. Strona nie wysyła zapytania do serwera.

## Filmy w sekcji Realizacje

W `public/reels/` są cztery demonstracyjne rolki MP4 z animacjami składania mebli oraz klatki początkowe WebP. Wymień pliki parami pod istniejącymi nazwami (`kuchnia`, `garderoba`, `salon`, `lazienka`). Zalecane proporcje to 9:16, kodek H.264, 10–15 sekund na rolkę. Odtwarzacz jest wyciszony. W przypadku wypowiedzi w filmie dodaj napisy. Uaktualnij nazwy i opisy w tablicy `rooms` w `app/data.ts` i zmień podpis „Rolki demonstracyjne” po dodaniu autentycznych nagrań.

W pobliżu galerii strona ładuje źródło tylko bieżącej rolki i podglądy WebP. Odtwarzanie rozpoczyna się w widocznej sekcji, a kolejny film startuje po zakończeniu bieżącego tylko podczas swobodnego oglądania. Ręczny wybór wnętrza lub przejście z pierwszego ekranu do galerii zatrzymuje rotację. Numer wybiera rolkę, suwak zmienia czas odtwarzania. Otwarcie mobilnego menu lub wyceny wstrzymuje film. W trybie ograniczonego ruchu każdy film wymaga ręcznego uruchomienia. Slider obsługuje gest poziomy, pauzę i klawisze strzałek. Sekcja jest dostępna przez `#realizacje` i poprzedni odnośnik `#projekty`.

## Nawigacja i oferta

Ekran wejściowy `StudioIntro` odsłania stronę po wczytaniu pierwszego zdjęcia, najpóźniej po 2,8 s od uruchomienia komponentu. Kliknięcie, przewinięcie lub klawisz pomijają animację. Bezpośrednie odnośniki do sekcji i ustawienie ograniczenia ruchu również ją pomijają. Ikony strony znajdują się w `app/icon.svg`, `app/favicon.ico` i `app/apple-icon.png`.

Miniatury na pierwszym ekranie pokazują wnętrza z tablicy `rooms`. Automatyczny pokaz wyświetla każde wnętrze przez 3 sekundy w świetle dziennym i kolejne 3 sekundy w trybie nocnym. Następne wnętrze zaczyna się od dnia. Przy wolnym połączeniu czeka na załadowanie kolejnego kadru. Wybór miniatury, gest lub strzałka zatrzymują pokaz. Przycisk obok ocen pozwala wstrzymać lub wznowić pokaz. Oświetlenie zmienia się automatycznie. Średnie ocen aktualizuj ręcznie w `company.ratings` w `app/data.ts`. Po zmianie fotografii dopasuj również ścieżki lamp w `app/Lighting.tsx` i kontury w `app/RoomTrace.tsx`.

Pokaz zatrzymuje się poza ekranem, w nieaktywnej karcie, przy otwartym menu, podglądzie detalu i wycenie. Przy ograniczeniu ruchu lub oszczędzaniu danych uruchamia się wyłącznie na żądanie. Automatyczna zmiana zdjęcia nie nadpisuje ręcznego wyboru rolki w galerii.

Ręczne przejście do innego wnętrza zmienia opis, detale oraz kontekst wyceny. Na telefonie menu pozwala też zadzwonić do studia. Sekcja `#oferta` pokazuje rysunki dopasowane do siedmiu rodzajów zabudowy, na małym ekranie bezpośrednio w rozwiniętej pozycji.

## Zapytanie o wycenę

Trzy kroki prowadzą od wyboru zabudowy i inspiracji przez pytania o potrzeby po podgląd wiadomości. Użyj przycisku „Wstecz” do edycji. Szkice zawierają odpowiedzi, inspirację i krok, osobno dla każdego rodzaju zabudowy. Wymiary z ilustracji nie są przepisywane do wiadomości.

Przyciski wyceny w ofercie, przy filmach i etapach współpracy wypełniają zapytanie w kontekście wybranej zabudowy. Inspirację można usunąć. Wymiary, miejscowość i szczegóły są opcjonalne. Zapytanie pozostaje w pamięci otwartej strony do jej odświeżenia, osobno dla każdego rodzaju zabudowy. Nie ma połączenia z CRM ani wysyłki do studia bez udziału klienta. Sekcja `#pytania` zawiera wskazówki do pomiaru i zdjęć.

## Proces współpracy

Sekcja `#wspolpraca` w `app/Process.tsx` przedstawia przykładową komodę od pierwszej rozmowy do montażu. Etapy zmienia się przyciskami, gestem w poziomie albo klawiszami strzałek, Home i End na podziałce. Animacje respektują ustawienie ograniczenia ruchu. Przed publikacją potwierdź kolejność etapów, zwłaszcza moment wyceny.

Wygenerowane wizualizacje w `public/process` mają proporcje 4∶3. Pliki `pomiar.webp` i `montaz.webp` pokazują to samo wnętrze. Wymieniając je, dopasuj rysunek w komponencie `Drawing` do kadru o wymiarach 1448 × 1086 oraz opis inspiracji `sideboard` w `app/data.ts`. Wymiary na ilustracji są przykładowe i nie są wpisywane do zapytania.

## Testy

Po `npm ci` uruchom poniższe polecenia. Testy Playwright uruchamiają własny serwer produkcyjny na porcie 3110, sprawdzają oba rozmiary ekranu i wykonują audyt axe. Na maszynie z już zainstalowanym Chromium można pominąć pobieranie przeglądarki i uruchomić testy przez `CHROMIUM_PATH=/usr/bin/chromium npm test`.

```sh
npx playwright install chromium
npm run build
npm run typecheck
npm test
```

## Kontrola po zmianach

Przetestuj zmianę slajdu gestem i strzałkami, podgląd detali, menu mobilne, rozwijaną ofertę, wycenę dla wybranej kategorii, powrót fokusu po Escape, pauzę animacji marek i przewijanie opinii. Sprawdź również widok z systemową opcją ograniczenia ruchu.
