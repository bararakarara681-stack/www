export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  alt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    items?: string[];
  }[];
};

export const posts: Post[] = [
  {
    slug: "jak-zaplanowac-kuchnie-na-wymiar",
    title: "Jak zaplanować kuchnię na wymiar?",
    description: "Planujesz kuchnię na wymiar? Sprawdź, jak rozmieścić lodówkę, zlew i zmywarkę oraz jak przetestować przejście wokół wyspy przed zamówieniem mebli.",
    category: "Kuchnia",
    tags: ["kuchnia na wymiar", "kuchnia z wyspą", "rozmieszczenie AGD"],
    image: "/images/kuchnia.webp",
    alt: "Wyspa z ryflowanym frontem i jasnym kamiennym blatem na tle wysokiej zabudowy w kolorze orzecha",
    sections: [
      {
        heading: "Zostaw wolny blat przy lodówce",
        paragraphs: [
          "Narysuj ściany, okno i drzwi. Zaznacz, gdzie są przyłącza wody, odpływ i otwór wentylacyjny. Teraz wyobraź sobie powrót ze sklepu z dwiema pełnymi torbami. Na którym fragmencie blatu je postawisz? Czy po otwarciu lodówki wciąż sięgniesz do obu toreb?",
          "Jeśli lodówka ma stanąć przy ścianie, sprawdź na rysunku producenta, ile miejsca potrzebują drzwi. W niektórych modelach kąt otwarcia wystarczający do wyjęcia butelki z półki jest za mały, żeby wysunąć pojemnik na warzywa.",
        ],
      },
      {
        heading: "Ile blatu zostawić między zlewem a płytą?",
        paragraphs: [
          "Pomyśl, jak gotujesz zupę. Marchew trafia ze zlewu na deskę, a z deski prosto do garnka. Jeśli zostawisz wolny odcinek blatu między zlewem a płytą grzejną, wszystkie trzy czynności wykonasz w jednym miejscu.",
          "Na obecnym blacie ustaw obok siebie deskę, miskę i durszlak. Zmierz, ile zajmują miejsca. Jeśli na planie nowej kuchni w tym samym miejscu stoi ekspres, przesuń go na próbę bliżej szafki z filiżankami. Czasem tyle wystarczy, żeby dwie osoby mogły równocześnie przygotować śniadanie.",
        ],
      },
      {
        heading: "Otwórz zmywarkę, potem szuflady",
        paragraphs: [
          "Na rzucie z góry dorysuj otwarte drzwi zmywarki i całkowicie wysunięte szuflady. Przy kuchni w kształcie litery L szczególnie uważnie przyjrzyj się narożnikowi.",
        ],
        items: [
          "Czy da się zsunąć resztki z talerza do kosza, gdy zmywarka jest otwarta?",
          "Gdzie staniesz, żeby przełożyć czyste sztućce z koszyka do szuflady?",
          "Czy uchwyt sąsiedniej szafki pozwoli wysunąć szufladę do końca?",
        ],
      },
      {
        heading: "Czy w kuchni zmieści się wyspa?",
        paragraphs: [
          "Zaznacz na podłodze obrys blatu taśmą malarską, o ile pozwala na to wykończenie podłogi. Uwzględnij część wystającą poza szafki. Jeśli przy wyspie planujesz śniadania, ustaw krzesło i poproś kogoś, żeby na nim usiadł. Przejdź za jego plecami z tacą w rękach.",
          "Gdy brakuje miejsca, sprawdź też półwysep. Dosunięcie krótszego boku do ściany pozwala wykorzystać przestrzeń zajętą wcześniej przez jedno z przejść. Zobacz, jak ta zmiana wpłynie na drogę z lodówki do zlewu.",
        ],
      },
      {
        heading: "Zapisz, co ma zostać pod ręką",
        paragraphs: [
          "Do szkicu dołącz oznaczenia modeli sprzętów, które zostają z Tobą, i krótką listę priorytetów. Zdanie „Piekę chleb co drugi dzień i chcę mieć mikser na blacie” podpowiada, gdzie przewidzieć stałe miejsce do pracy, gniazdo i szufladę na mąkę. Zaznacz też, gdzie obok piekarnika można bezpiecznie odstawić blachę na podkładkę odporną na wysoką temperaturę.",
        ],
      },
    ],
  },
  {
    slug: "jak-zmierzyc-wneke-pod-szafe",
    title: "Jak zmierzyć wnękę pod szafę?",
    description: "Jak zmierzyć wnękę pod szafę na wymiar, gdy ściany są krzywe? Zobacz, gdzie przyłożyć miarkę i które wymiary zapisać na szkicu do wyceny.",
    category: "Garderoba",
    tags: ["pomiar wnęki", "szafa wnękowa", "drzwi przesuwne"],
    image: "/images/garderoba.webp",
    alt: "Garderoba z podświetlanymi półkami, przeszklonymi drzwiami i tapicerowanym siedziskiem",
    sections: [
      {
        heading: "Jak narysować wnękę pod szafę?",
        paragraphs: [
          "Wystarczą miarka, kartka i ołówek. Narysuj wnękę widzianą na wprost, a obok jej obrys z góry. Na drugim rysunku zaznacz przerywaną linią, gdzie mają kończyć się drzwi szafy. Przyda się ten sam punkt odniesienia po obu stronach wnęki.",
          "Zapisuj wszystko w centymetrach. Jeżeli trwa remont, dopisz, czy na podłodze jest już parkiet, a na ścianach tynk. Zostaw na kartce miejsce na elementy, które dopiero się pojawią.",
        ],
      },
      {
        heading: "Zmierz szerokość, wysokość i głębokość",
        paragraphs: [
          "Przy każdym wyniku narysuj strzałkę od miejsca, w którym zaczyna się pomiar, do jego końca. Dzięki temu na szkicu będzie widać, w którą stronę zwęża się wnęka.",
        ],
        items: [
          "Szerokość sprawdź tuż nad listwami, w połowie wysokości i pod sufitem. Powtórz pomiar przy tylnej ścianie i przy planowanych frontach.",
          "Wysokość od podłogi do sufitu zmierz z lewej strony, pośrodku i z prawej. Przy skosie zaznacz też jego początek.",
          "Głębokość sprawdź po obu bokach od tylnej ściany do linii frontów. Dopisz, ile miejsca zostaje od tej linii do przeciwległej ściany lub łóżka.",
        ],
      },
      {
        heading: "Który wynik podać, gdy ściany są krzywe?",
        paragraphs: [
          "Podaj wszystkie odczyty. Jeśli przy podłodze wnęka ma 182 cm, pośrodku 181,5 cm, a u góry 180 cm, zapis „około 181 cm” ukryje różnicę aż 2 cm między dołem a górą. To istotna wskazówka przy planowaniu bocznych listew, które zakryją szczelinę między szafą a ścianą.",
          "Nie odejmuj samodzielnie zapasu na montaż. Wymiary z domowego szkicu służą do wstępnej wyceny. Przed produkcją trzeba jeszcze sprawdzić piony, poziomy i kąty oraz dobrać luzy do konstrukcji mebla.",
        ],
      },
      {
        heading: "Czy drzwi szafy wnękowej otworzą się swobodnie?",
        paragraphs: [
          "Zmierz grubość i wysokość listew przypodłogowych. Przy włączniku podaj odległość od rogu wnęki do najbliższej krawędzi ramki. Zrób zdjęcie całej ściany oraz drugie z boku, na którym widać wystający parapet, grzejnik albo klamkę.",
          "Na koniec otwórz drzwi do pokoju i zaznacz ich zasięg na rzucie. Jeśli myślisz o drzwiach przesuwnych szafy, dopisz, gdzie przydadzą Ci się wewnętrzne szuflady. Trzeba będzie tak rozmieścić skrzydła, żeby po przesunięciu odsłaniały całą szerokość każdej szuflady.",
        ],
      },
    ],
  },
  {
    slug: "szafka-pod-umywalke-na-wymiar",
    title: "Szafka pod umywalkę na wymiar. Co sprawdzić?",
    description: "Jak dobrać wysokość blatu pod umywalkę nablatową? Zobacz przykład obliczeń i trzy sposoby na rozmieszczenie szuflad wokół syfonu.",
    category: "Łazienka",
    tags: ["szafka pod umywalkę", "umywalka nablatowa", "meble łazienkowe na wymiar"],
    image: "/images/lazienka.webp",
    alt: "Wisząca szafka łazienkowa z ryflowanymi frontami i trawertynowym blatem pod zaokrąglonym lustrem",
    sections: [
      {
        heading: "Na jakiej wysokości zamontować blat pod umywalkę?",
        paragraphs: [
          "Stań przy umywalce, z której korzystasz na co dzień. Czy przy myciu rąk musisz się mocno pochylać albo unosić ramiona? Zmierz odległość od podłogi do górnej krawędzi misy i zapisz, co chcesz zmienić.",
          "Przy umywalce nablatowej liczy się wysokość części wystającej ponad blat. Załóżmy, że po domowej przymiarce wygodna krawędź wypada na wysokości 88 cm, a misa wystaje 13 cm. W takim układzie górna powierzchnia blatu powinna znaleźć się 75 cm nad gotową podłogą. Grubość samego blatu uwzględnij przy ustalaniu wysokości szafki.",
        ],
      },
      {
        heading: "Jak zmierzyć położenie odpływu i zaworów?",
        paragraphs: [
          "Umywalka wpuszczana w blat może zajmować sporą część górnej szuflady. Na przekroju z karty technicznej sprawdź, jak głęboko sięga ceramika i gdzie wypada odpływ. Zbierz też rysunki baterii i syfonu. Model baterii stojącej może wymagać dodatkowego miejsca za misą na otwór i ruch uchwytu.",
          "Zrób zdjęcie przyłączy na wprost. Dopisz odległości od podłogi i jednej wybranej ściany bocznej do środka odpływu i obu zaworów. Przyda się też zdjęcie z boku, które pokaże, jak daleko elementy instalacji wystają ze ściany.",
        ],
      },
      {
        heading: "Wybierz układ szuflad wokół syfonu",
        paragraphs: [
          "Rozłóż na ręczniku rzeczy, po które sięgasz rano. Zmierz najwyższy kosmetyk razem z pompką. Porównaj tę wysokość z miejscem wewnątrz szuflady, uwzględniając dno i przeszkody nad nim. W zależności od przebiegu rur masz kilka możliwości.",
        ],
        items: [
          "Wycięcie w kształcie litery U pozwala rozłożyć drobiazgi po obu stronach syfonu.",
          "Płytsza szuflada zostawia pas miejsca na rury przy ścianie, jeśli cały syfon mieści się za jej tylną ścianką.",
          "W szerokiej szafce można umieścić szuflady obok umywalki, a pod samą misą zaplanować drzwiczki.",
        ],
      },
      {
        heading: "Zostaw miejsce na serwis i sprzątanie",
        paragraphs: [
          "Poproś o pokazanie na projekcie, jak zakręcić zawory, wyjąć szufladę i podstawić pojemnik pod syfon. Przy szafce wiszącej sprawdź jeszcze, czy pod spodem zmieści się końcówka mopa, a po wysunięciu dolnej szuflady swobodnie miniesz kabinę prysznicową.",
          "Ustal z wykonawcą, jak zabezpieczy krawędzie wycięć w blacie i styk ze ścianą przed wodą. Jeśli łazienka jest jeszcze w remoncie, zachowaj zdjęcia przebiegu rur sprzed ułożenia płytek. Przydadzą się przy planowaniu mocowań szafki.",
        ],
      },
    ],
  },
  {
    slug: "co-wplywa-na-cene-mebli-na-wymiar",
    title: "Co wpływa na cenę mebli na wymiar?",
    description: "Jak porównać wyceny mebli na wymiar? Na przykładzie komody pokazujemy, jak na cenę wpływają fronty, okucia i montaż. Zobacz wzór zapytania.",
    category: "Wycena",
    tags: ["wycena mebli na wymiar", "koszt okuć", "fronty meblowe"],
    image: "/process/montaz.webp",
    alt: "Długa komoda z czterema ryflowanymi frontami, jasnym blatem i cofniętym cokołem",
    sections: [
      {
        heading: "Dlaczego cena za metr bieżący bywa myląca?",
        paragraphs: [
          "Wyobraź sobie dwumetrową komodę do salonu. W pierwszej wersji za każdą parą drzwiczek jest długa półka na planszówki. W drugiej za prawą parą kryją się cztery szuflady na sztućce, serwetki i obrusy. Z kanapy obie komody wyglądają identycznie.",
          "W drugiej wersji trzeba wykonać boki, dna i wewnętrzne fronty szuflad, dobrać cztery komplety prowadnic oraz sprawdzić, czy otwarte drzwiczki pozwolą wysunąć każdą szufladę. Sama stawka za metr bieżący niewiele mówi o koszcie takiego wnętrza.",
        ],
      },
      {
        heading: "Doprecyzuj, co oznacza „orzech”",
        paragraphs: [
          "Dla jednej osoby to kolor, dla innej cienka warstwa naturalnego drewna, czyli fornir. W opisie wyceny szukaj nazwy materiału i rodzaju wykończenia. Jeśli zależy Ci na ciągłości słojów przez wszystkie fronty, zaznacz to od razu. Dopasowanie wzoru wpływa na sposób rozkroju i ilość potrzebnego materiału.",
          "Podobnie jest z blatem. Przy porównaniu kamienia naturalnego z płytą o podobnym rysunku poproś o cenę gotowego elementu z obróbką krawędzi, dostawą i montażem. Dopiero wtedy zobaczysz, ile w całym projekcie kosztuje ta zmiana.",
        ],
      },
      {
        heading: "Jak napisać zapytanie o wycenę mebli?",
        paragraphs: [
          "Jeśli chcesz obniżyć koszt, wybierz jedną rzecz, którą możesz zmienić. Przy komodzie może to być zamiana ryflowanych frontów na gładkie przy zachowaniu tego samego blatu i szuflad. Różnica w wycenie pokaże, jaką część budżetu przeznaczasz na ten detal.",
          "W zapytaniu możesz napisać „Potrzebuję komody do salonu o szerokości około 200 cm, wysokości 75 cm i głębokości 45 cm. W środku chcę cztery szuflady i półkę na gry. Proszę o wycenę z gładkimi frontami i osobno o koszt zmiany na ryflowane”. Dodaj miejscowość montażu i zdjęcie ściany.",
        ],
      },
      {
        heading: "Jak porównać oferty stolarzy?",
        paragraphs: [
          "Połóż oferty obok siebie i zaznacz, które pozycje obejmuje każda z podanych cen. Przy brakującym szczególe poproś o doprecyzowanie na piśmie.",
        ],
        items: [
          "Czy obie kwoty są cenami brutto i obejmują pomiar oraz projekt?",
          "Jakie prowadnice i zawiasy przewidziano? Czy szuflady wysuwają się do końca?",
          "Czy cena obejmuje blat, uchwyty, widoczne boki i cokół?",
          "Ile wyniesie całość po doliczeniu transportu, wniesienia i montażu w Twoim mieszkaniu?",
        ],
      },
    ],
  },
];
