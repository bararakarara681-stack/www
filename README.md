# Proportio Studio

Polskojęzyczna witryna pracowni mebli na wymiar. Next.js App Router, React i TypeScript. Motion obsługuje przejścia między wizualizacjami, GSAP i ScrollTrigger animują sekcję pracowni i rysunek techniczny. Fonty i grafiki są częścią projektu.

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

## Materiały przed publikacją

- `app/Reviews.tsx` zawiera wyłącznie przykładowe karty z oznaczeniem przy każdej opinii. Przed publicznym wdrożeniem zastąp je autentycznymi recenzjami z potwierdzonego źródła lub ukryj sekcję wraz z odnośnikiem w menu. Integracja z Google nie jest włączona.
- `public/images` zawiera wygenerowane wizualizacje i ilustracyjne ujęcie pracy przy drewnie. Treść, opisy alternatywne i pozycje znaczników dla wnętrz są w `app/data.ts`. Po wymianie zdjęć dopasuj też oznaczenia materiałów i kadry na telefonie w pierwszej sekcji.
- `public/proportio.svg` i `app/Blueprint.tsx` odtwarzają motywy przesłanej identyfikacji. W `public/brands` są robocze, jednokolorowe odpowiedniki znaków marek. Do publikacji użyj zatwierdzonych plików. Proporcje i kolejność można zmienić w `app/Brands.tsx`.
- Telefon jest w `app/data.ts`, profile społecznościowe w `app/page.tsx`, domena w metadanych `app/layout.tsx`. Wycena składa wiadomość SMS po stronie użytkownika. Można ją też skopiować lub zadzwonić. Strona nie wysyła zapytania do serwera.

## Filmy w sekcji Realizacje

W `public/reels/` są cztery demonstracyjne rolki MP4 z animacjami składania mebli oraz klatki początkowe WebP. Wymień pliki parami pod istniejącymi nazwami (`kuchnia`, `garderoba`, `salon`, `lazienka`). Zalecane proporcje to 9:16, kodek H.264, 10–15 sekund na rolkę. Odtwarzacz jest wyciszony. W przypadku wypowiedzi w filmie dodaj napisy. Uaktualnij nazwy i opisy w tablicy `reels` w `app/Gallery.tsx` i zmień podpis „Rolki demonstracyjne” po dodaniu autentycznych nagrań.

Odtwarzanie rozpoczyna się w widocznej sekcji, a kolejny film startuje po zakończeniu bieżącego. W trybie ograniczonego ruchu każdy film wymaga ręcznego uruchomienia. Slider obsługuje gest poziomy, pauzę i klawisze strzałek. Sekcja jest dostępna przez `#realizacje` i poprzedni odnośnik `#projekty`.

## Kontrola po zmianach

Przetestuj zmianę slajdu gestem i strzałkami, podgląd detali, menu mobilne, rozwijaną ofertę, wycenę dla wybranej kategorii, powrót fokusu po Escape, pauzę animacji marek i przewijanie opinii. Sprawdź również widok z systemową opcją ograniczenia ruchu.
