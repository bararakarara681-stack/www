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

## Blog i udostępnianie artykułów

Wpisy znajdują się w tablicy `posts` w `app/blog/posts.ts`. Każdy ma własny adres `/blog/<slug>`. Aby dodać wpis, skopiuj obiekt artykułu i uzupełnij jego pola. W polu `slug` wpisz unikalny, trwały identyfikator. Użyj małych liter bez polskich znaków, a wyrazy rozdziel łącznikami. Nazwy `studio` i `blog` są zarezerwowane dla podglądów. W polu `image` podaj ścieżkę od katalogu `public`, np. `/images/kuchnia.webp`. Wybierz poziome zdjęcie o szerokości co najmniej 1200 px, z głównym motywem blisko środka. Opis artykułu pojawi się we wstępie i w metadanych.

Pierwszy wpis jest wyróżniony na `/blog`, a cztery pierwsze pojawiają się na stronie głównej. Podczas `npm run build` Next.js tworzy statyczny HTML, mapę witryny i grafiki JPEG 1200 × 630 px z logo studia dla każdej strony. Po zmianach sprawdź też wygląd kadrów pod `/udostepnij/studio.jpg`, `/udostepnij/blog.jpg` i `/udostepnij/<slug>.jpg`. Wpisy zawierają spis treści i przycisk kopiujący adres kanoniczny bez parametrów śledzących i fragmentu strony.

## Google i Facebook

- Przed wdrożeniem sprawdź `siteUrl` w `app/site.ts`. Tymczasowo jest to `https://www-fawn-psi.vercel.app/`. Po podłączeniu docelowej domeny zaktualizuj `siteUrl` i skonfiguruj stałe przekierowanie pozostałych wariantów domeny na docelowy adres. Upewnij się, że strona i grafiki są dostępne przez HTTPS bez logowania.
- W wersji publicznej pozostaw `NEXT_PUBLIC_STUDIO_PREVIEW` wyłączone. Wersja pokazowa ma `noindex, nofollow`, pustą mapę i pomija odnośnik do mapy w `robots.txt`. Roboty muszą mieć dostęp do HTML, żeby odczytać znacznik `noindex`.
- Opcjonalnie ustaw `GOOGLE_SITE_VERIFICATION` przed kompilacją na wartość atrybutu `content` z tagu weryfikacyjnego Google. Po wdrożeniu zgłoś `https://www-fawn-psi.vercel.app/sitemap.xml` w [Google Search Console](https://search.google.com/search-console/) i sprawdź adresy artykułów w narzędziu kontroli adresu URL.
- Sprawdź stronę główną i jeden wpis w [teście wyników z elementami rozszerzonymi](https://search.google.com/test/rich-results) i [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/). Jeśli Facebook zachował stary tytuł lub obraz, wybierz „Scrape Again” dla danego adresu. Ostateczny wygląd podglądu zależy od aplikacji.
- Dane strukturalne zawierają informacje o studiu, witrynie, usługach i wpisach. Wspólne pole `areaServed` z `app/site.ts` określa ogólnopolski zasięg firmy i każdej usługi. Pole `location` wskazuje miejsce produkcji w Radomsku. Nie publikuj przykładowego adresu ani opinii jako autentycznych.

### Tematy i zapytania klientów

| Strona | Przykładowe zapytania |
| --- | --- |
| Strona główna | meble na wymiar z montażem w całej Polsce, kuchnie na wymiar, szafy wnękowe, garderoby na wymiar |
| Blog | poradniki o meblach na wymiar, pomiary przed wyceną |
| Kuchnia | jak zaplanować kuchnię z wyspą, ile blatu między zlewem a płytą |
| Garderoba | jak zmierzyć wnękę pod szafę, pomiar przy krzywych ścianach |
| Łazienka | wysokość blatu pod umywalkę nablatową, szuflady wokół syfonu |
| Wycena | co wpływa na cenę mebli na wymiar, jak porównać oferty stolarzy |

Frazy wynikają z oferty i treści poradników. Ich popularność można sprawdzić w raporcie skuteczności Google Search Console, filtrując zapytania według adresu strony. Przy aktualizacji artykułu sprawdź, czy tekst odpowiada na pytania, które najczęściej prowadzą do tego wpisu.

Pole `tags` wpisu zasila `article:tag` w Open Graph oraz `keywords` w danych `BlogPosting`. Dobieraj tematy opisane w artykule. [Google pomija znacznik HTML `meta keywords`](https://developers.google.com/search/docs/crawling-indexing/special-tags). Powiązane porady linkujemy z odpowiedzi FAQ w `app/Guide.tsx`.

## Wersja pokazowa

Ustaw `NEXT_PUBLIC_STUDIO_PREVIEW=true` przed `npm run build` lub `npm run dev`, aby wyświetlić tymczasowe dane firmy. Wersja bez tej flagi pomija nieaktywne odnośniki i brakujące dane. Po zmianie flagi wykonaj nowy build.

Lokalne adaptacje React Bits w `app/bits` pochodzą z [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits/tree/main/src/ts-default). Komponenty BlurText i Stepper są częścią strony. Zachowaj [licencję MIT + Commons Clause](app/bits/LICENSE.md). Ikony w Stepperze pochodzą z projektu.

## Materiały przed publikacją

- `app/Reviews.tsx` zawiera pięć kart oznaczonych jako przykłady. Sekcja jest widoczna niezależnie od flagi podglądu. Przed publicznym wdrożeniem zastąp je autentycznymi recenzjami z potwierdzonego źródła lub ukryj sekcję wraz z odnośnikiem w menu. Integracja z Google nie jest włączona.
- `public/images` zawiera wygenerowane wizualizacje i ilustracyjne ujęcie pracy przy drewnie. Treść, opisy alternatywne i pozycje znaczników dla wnętrz są w `app/data.ts`. Po wymianie zdjęć dopasuj też oznaczenia materiałów i kadry na telefonie w pierwszej sekcji.
- `public/proportio.svg` i `app/Blueprint.tsx` odtwarzają motywy przesłanej identyfikacji. W `public/brands` są robocze, jednokolorowe odpowiedniki znaków marek. Do publikacji użyj zatwierdzonych plików. Proporcje i kolejność można zmienić w `app/Brands.tsx`.
- Telefon, dane firmy i profile społecznościowe są w `app/data.ts`. W obiekcie `company` uzupełnij `legalName`, `address`, `email`, `nip` oraz `socials.Facebook`. Pola `company.google` i `company.socials.Facebook` sterują odnośnikami w pasku bocznym. Domyślnie prowadzą do wyszukiwania firmy w danym serwisie. Do `messenger` wpisz pełny adres firmowego czatu m.me. Pusta wartość wyświetla informację o niedostępności i odsyła do SMS-a. Adres kanoniczny serwisu znajduje się w `app/site.ts`. Wycena składa wiadomość SMS po stronie użytkownika. Można ją też skopiować lub zadzwonić. Strona nie wysyła zapytania do serwera.

## Filmy w sekcji Realizacje

W `public/reels/` są cztery demonstracyjne rolki MP4 z animacjami składania mebli oraz klatki początkowe WebP. Wymień pliki parami pod istniejącymi nazwami (`kuchnia`, `garderoba`, `salon`, `lazienka`). Zalecane proporcje to 9:16, kodek H.264, 10–15 sekund na rolkę. Odtwarzacz jest wyciszony. W przypadku wypowiedzi w filmie dodaj napisy. Uaktualnij nazwy i opisy w tablicy `rooms` w `app/data.ts` i zmień podpis „Rolki demonstracyjne” po dodaniu autentycznych nagrań.

W pobliżu galerii strona ładuje źródło tylko bieżącej rolki i podglądy WebP. Odtwarzanie rozpoczyna się w widocznej sekcji, a kolejny film startuje po zakończeniu bieżącego tylko podczas swobodnego oglądania. Ręczny wybór wnętrza lub przejście z pierwszego ekranu do galerii zatrzymuje rotację. Numer wybiera rolkę, suwak zmienia czas odtwarzania. Otwarcie mobilnego menu lub wyceny wstrzymuje film. W trybie ograniczonego ruchu każdy film wymaga ręcznego uruchomienia. Slider obsługuje gest poziomy, pauzę i klawisze strzałek. Sekcja jest dostępna przez `#realizacje` i poprzedni odnośnik `#projekty`.

## Nawigacja i oferta

Ekran wejściowy `StudioIntro` odsłania stronę po wczytaniu pierwszego zdjęcia, najpóźniej po 2,8 s od uruchomienia komponentu. Kliknięcie, przewinięcie lub klawisz pomijają animację. Bezpośrednie odnośniki do sekcji i ustawienie ograniczenia ruchu również ją pomijają. Ikony strony znajdują się w `app/icon.svg`, `app/favicon.ico` i `app/apple-icon.png`.

Miniatury na pierwszym ekranie pokazują wnętrza z tablicy `rooms`. Automatyczny pokaz wyświetla każde wnętrze przez 3 sekundy w świetle dziennym i kolejne 3 sekundy w trybie nocnym. Następne wnętrze zaczyna się od dnia. Przy wolnym połączeniu czeka na załadowanie kolejnego kadru. Wybór miniatury, gest lub strzałka zatrzymują pokaz. Średnie ocen aktualizuj ręcznie w `company.ratings` w `app/data.ts`. Po zmianie fotografii dopasuj również ścieżki lamp w `app/Lighting.tsx` i kontury w `app/RoomTrace.tsx`.

Pokaz zatrzymuje się poza ekranem, w nieaktywnej karcie, przy otwartym menu, podglądzie detalu i wycenie. Przy ograniczeniu ruchu lub oszczędzaniu danych uruchamia się wyłącznie na żądanie. Automatyczna zmiana zdjęcia nie nadpisuje ręcznego wyboru rolki w galerii.

Ręczne przejście do innego wnętrza zmienia opis, detale oraz kontekst wyceny. Na telefonie menu pozwala też zadzwonić do studia. Sekcja `#oferta` pokazuje rysunki dopasowane do siedmiu rodzajów zabudowy, na małym ekranie bezpośrednio w rozwiniętej pozycji.

## Zapytanie o wycenę

Trzy kroki prowadzą od wyboru zabudowy i inspiracji przez pytania o potrzeby po podgląd wiadomości. Użyj przycisku „Wstecz” do edycji. Szkice zawierają odpowiedzi, inspirację i krok, osobno dla każdego rodzaju zabudowy. Wymiary z ilustracji nie są przepisywane do wiadomości.

Przyciski wyceny w ofercie, przy filmach i etapach współpracy wypełniają zapytanie w kontekście wybranej zabudowy. Inspirację można usunąć. Wymiary, miejscowość i szczegóły są opcjonalne. Zapytanie pozostaje w pamięci otwartej strony do jej odświeżenia, osobno dla każdego rodzaju zabudowy. Nie ma połączenia z CRM ani wysyłki do studia bez udziału klienta. Sekcja `#pytania` zawiera wskazówki do pomiaru i zdjęć.

## Proces współpracy

Sekcja `#wspolpraca` w `app/Process.tsx` przedstawia przykładową komodę od pierwszej rozmowy do montażu. Etapy zmienia się przyciskami, gestem w poziomie albo klawiszami strzałek, Home i End na podziałce. Animacje respektują ustawienie ograniczenia ruchu. Przed publikacją potwierdź kolejność etapów, zwłaszcza moment wyceny.

Wygenerowane wizualizacje w `public/process` mają proporcje 4∶3. Pliki `pomiar.webp` i `montaz.webp` pokazują to samo wnętrze. Wymieniając je, dopasuj rysunek w komponencie `Drawing` do kadru o wymiarach 1448 × 1086 oraz opis inspiracji `sideboard` w `app/data.ts`. Wymiary na ilustracji są przykładowe i nie są wpisywane do zapytania.

## Testy

Po `npm ci` uruchom poniższe polecenia. Testy Playwright uruchamiają własny serwer produkcyjny na porcie 3110, sprawdzają oba rozmiary ekranu i wykonują audyt axe. Testy `tests/blog.spec.ts` dodatkowo weryfikują odczyt metadanych i danych JSON-LD bez JavaScriptu, mapę witryny, właściwe odpowiedzi 404, format oraz rozmiar grafik, nawigację po blogu i kopiowanie linku. Na maszynie z już zainstalowanym Chromium można pominąć pobieranie przeglądarki i uruchomić testy przez `CHROMIUM_PATH=/usr/bin/chromium npm test`.

```sh
npx playwright install chromium
npm run build
npm run typecheck
npm test
```

## Kontrola po zmianach

Przetestuj zmianę slajdu gestem i strzałkami, podgląd detali, menu mobilne, rozwijaną ofertę, wycenę dla wybranej kategorii, powrót fokusu po Escape, pauzę animacji marek i przewijanie opinii. Sprawdź również widok z systemową opcją ograniczenia ruchu.
