export const inf10ExcelArkusz = {
  id: 'inf-10',
  displayNum: 10,
  code: 'DZIAŁ 10',
  title: 'Arkusz kalkulacyjny (Excel / Calc) — 100% CKE',
  subtitle: 'Adresowanie $A$1, LICZ.WARUNKI / SUMA.WARUNKI, WYSZUKAJ.PIONOWO, INDEKS+PODAJ.POZYCJĘ, symulacje iteracyjne i wykresy.',
  duration: '8–10 h (Tydzień 18–19)',
  xp: 250,

  notes: [
    {
      id: 'infn10-1',
      title: 'Adresowanie ($A$1) i logika warunkowa w Excelu',
      badge: 'Fundament Excela',
      intro:
        'Zadanie z arkusza kalkulacyjnego jest warte **9–11 pkt** (ok. 20% całej matury!). Większość błędów w nim nie wynika z niewiedzy, tylko z zapomnienia znaku `$` przed przeciągnięciem formuły na 2500 wierszy.',
      blocks: [
        {
          type: 'table',
          title: 'Rodzaje adresowania przy kopiowaniu formuł',
          headers: ['Zapis', 'Co jest zablokowane?', 'Kiedy używać na maturze?'],
          rows: [
            ['`A2`', 'Nic (względne)', 'Bieżący wiersz transakcji / pomiaru'],
            ['`$A$2:$A$2501`', 'Kolumna i wiersz (bezwzględne)', 'Zakres wyszukiwania (`WYSZUKAJ.PIONOWO`, `LICZ.JEŻELI`) lub stały parametr (np. próg rabatu)'],
            ['`$A2`', 'Tylko kolumna A', 'Przeciąganie w prawo po miesiącach przy tym samym kliencie/odmianie'],
            ['`B$1`', 'Tylko wiersz 1', 'Przeciąganie w dół przy nagłówku kolumny (np. nazwa miesiąca / roku)'],
          ],
        },
        {
          type: 'code',
          lang: 'Excel',
          title: 'Najważniejsze funkcje warunkowe i tekstowo-datowe',
          code: `=JEŻELI(ORAZ(B2>10; C2="Z"); D2*0,9; D2)

// Ile wierszy spełnia wiele warunków jednocześnie:
=LICZ.WARUNKI($B$2:$B$2501; "Gala"; $A$2:$A$2501; ">=2022-03-01"; $A$2:$A$2501; "<=2022-03-31")

// Suma wartości spełniających warunki:
=SUMA.WARUNKI($D$2:$D$2501; $C$2:$C$2501; F2; $E$2:$E$2501; "Z")

// Wyciąganie roku / miesiąca z daty (gdy Excel rozpoznał datę) lub tekstu:
=ROK(A2)    =MIESIĄC(A2)    =DZIEŃ(A2)
=FRAGMENT.TEKSTU(A2; 4; 2)  // np. miesiąc z tekstu "01.05.2020"`,
        },
      ],
    },
    {
      id: 'infn10-2',
      title: 'Wyszukiwanie danych: WYSZUKAJ.PIONOWO vs INDEKS + PODAJ.POZYCJĘ',
      badge: 'CKE Hurtownia & Staw',
      intro:
        'Gdy cena, rabat lub kategoria znajduje się w osobnej tabelce słownikowej (jak w zadaniach *Hurtownia* 2024 czy *Martianeum* 2025), łączysz tabele formułą wyszukującą.',
      blocks: [
        {
          type: 'code',
          lang: 'Excel',
          title: 'Bezpieczne wyszukiwanie dokładne (ostatni argument = 0 / FAŁSZ!)',
          code: `// 1. WYSZUKAJ.PIONOWO(szukana; tabela_z_$; nr_kolumny; 0)
=WYSZUKAJ.PIONOWO(B2; $G$2:$I$10; 3; 0)
// UWAGA: ostatni argument 0 (FAŁSZ) jest OBOWIĄZKOWY dla dokładnego dopasowania!

// 2. INDEKS + PODAJ.POZYCJĘ (działa też w lewo i do znajdowania nazwy dla MAX!):
// Która odmiana ma największą sprzedaż w kolumnie B, gdy nazwy są w kolumnie A?
=INDEKS($A$2:$A$15; PODAJ.POZYCJĘ(MAX($B$2:$B$15); $B$2:$B$15; 0))`,
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka numer 1 w WYSZUKAJ.PIONOWO!',
          items: [
            'Jeśli pominiesz 4. argument (`0` lub `FAŁSZ`), Excel domyślnie przyjmuje `PRAWDA` (dopasowanie przybliżone dla posortowanej tabeli) i zwraca błędne wartości!',
            'Wartość szukana musi być w **pierwszej** kolumnie zakresu `tabela`. Jeśli kolumna z wynikiem leży na lewo od klucza — użyj `INDEKS(..., PODAJ.POZYCJĘ(...))`.',
          ],
        },
      ],
    },
    {
      id: 'infn10-3',
      title: 'Symulacje iteracyjne dzień po dniu oraz wykresy maturalne',
      badge: 'Pewniak Arkusza 2',
      intro:
        'Prawie każde nowe zadanie z Excela (CKE 2023 *Konfitury*, CKE 2024 *Hurtownia*, CKE 2025 *Martianeum*, CKE 2026 *Staw*) zawiera podpunkt polegający na symulacji stanu magazynu, rabatu klienta lub powierzchni rośliny w kolejnych dniach.',
      blocks: [
        {
          type: 'prose',
          heading: 'Jak budować symulację w Excelu bez odwołań cyklicznych',
          paragraphs: [
            '1. Podziel każdy krok czasowy (wiersz) na osobne, czytelne kolumny pomocnicze: **Stan początkowy** (=`Stan końcowy` z wiersza wyżej + dostawa), **Decyzja** (`JEŻELI(...)`), **Zużycie/Przyrost**, **Stan końcowy**.',
            '2. W zadaniu z akumulacją dla konkretnego klienta (np. *Hurtownia* 2024: łączna masa jabłek kupionych przez danego klienta **do tej pory włącznie z bieżącą transakcją**): użyj rozszerzającego się zakresu z zablokowanym początkiem: **`=SUMA.JEŻELI($B$2:B2; B2; $D$2:D2)`**!',
            '3. **Checklista wykresu CKE (zawsze 1–2 pkt łatwych do stracenia!):** odpowiedni typ wykresu (kolumnowy/liniowy), czytelny **tytuł**, **opis osi X** (np. nazwy miesięcy), **opis osi Y** (z jednostką!) oraz **legenda**, gdy jest więcej niż 1 seria.',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff10-1',
      front: 'Co robi formuła `=SUMA.JEŻELI($B$2:B2; B2; $D$2:D2)` przeciągnięta w dół w tabeli transakcji?',
      back: 'Liczy **narastającą (kumulatywną)** sumę z kolumny `D` dla klienta z bieżącego wiersza `B2` od początku tabeli aż do bieżącego wiersza włącznie!',
      category: 'Excel sztuczki',
    },
    {
      id: 'inff10-2',
      front: 'Dlaczego w `=WYSZUKAJ.PIONOWO(klucz; $G$2:$I$20; 2; 0)` ostatni argument musi wynosić `0` (lub `FAŁSZ`)?',
      back: 'Wymusza **dokładne** dopasowanie klucza. Bez niego Excel domyślnie szuka przybliżonego dopasowania w posortowanej tabeli.',
      category: 'Excel funkcje',
    },
    {
      id: 'inff10-3',
      front: 'Jak w Excelu znaleźć nazwę elementu z `A2:A20`, któremu odpowiada największa wartość w `B2:B20`?',
      back: '`=INDEKS($A$2:$A$20; PODAJ.POZYCJĘ(MAX($B$2:$B$20); $B$2:$B$20; 0))`',
      category: 'Excel funkcje',
    },
    {
      id: 'inff10-4',
      front: 'Jakie 4 elementy opisu wykresu są standardowo wymagane w kluczu CKE?',
      back: '1. Poprawny **typ wykresu** i zakres danych\n2. **Tytuł wykresu**\n3. **Etykiety i opis osi X**\n4. **Opis osi Y** (+ legenda przy wielu seriach).',
      category: 'wykresy CKE',
    },
    {
      id: 'inff10-5',
      front: 'Jaka jest polska nazwa funkcji zliczającej komórki spełniające wiele warunków jednocześnie (`COUNTIFS`)?',
      back: '`LICZ.WARUNKI(zakres1; kryterium1; zakres2; kryterium2; ...)`',
      category: 'Excel funkcje',
    },
  ],

  quiz: [
    {
      id: 'infq10-1',
      q: 'W komórce `C2` wpisano `=B2*$F$1` i przeciągnięto w dół do `C3`. Jaka formuła pojawi się w `C3`?',
      options: [
        '`=B3*$F$2`',
        '`=B3*$F$1`',
        '`=B2*$F$1`',
        '`=C3*$F$1`',
      ],
      correct: 1,
      explanation: 'Względny adres `B2` zmienia się przy przeciąganiu w dół na `B3`, natomiast bezwzględny `$F$1` pozostaje zablokowany.',
    },
    {
      id: 'infq10-2',
      q: 'Chcesz zsumować wartości z `D2:D500` tylko dla wierszy, w których kolumna `B` ma wartość `"maj"`, a kolumna `C` jest większa od `100`. Która formuła jest poprawna w polskim Excelu?',
      options: [
        '`=SUMA.JEŻELI(B2:B500; "maj"; D2:D500; C2:C500; ">100")`',
        '`=SUMA.WARUNKI(D2:D500; B2:B500; "maj"; C2:C500; ">100")`',
        '`=LICZ.WARUNKI(D2:D500; B2:B500; "maj"; C2:C500; ">100")`',
        '`=SUMA.WARUNKI(B2:B500; "maj"; D2:D500)`',
      ],
      correct: 1,
      explanation: 'W `SUMA.WARUNKI` zakres sumowany podajemy jako **pierwszy** argument (`D2:D500`), a potem pary `(zakres_kryteriów; kryterium)`. (Uwaga: odwrotnie niż w `SUMA.JEŻELI`, gdzie zakres sumowany jest na końcu!).',
    },
    {
      id: 'infq10-3',
      q: 'W zadaniu CKE masz kolumnę `A` z nazwami odmian jabłek i kolumnę `B` z łączną sprzedażą. Jak automatycznie wyciągnąć nazwę odmiany o największej sprzedaży (gdy `WYSZUKAJ.PIONOWO` nie może szukać w lewo)?',
      options: [
        '`=MAX(A2:A15)`',
        '`=INDEKS(A2:A15; PODAJ.POZYCJĘ(MAX(B2:B15); B2:B15; 0))`',
        '`=WYSZUKAJ.PIONOWO(MAX(B2:B15); A2:B15; 1; 0)`',
        '`=PODAJ.POZYCJĘ(MAX(B2:B15); A2:A15; 0)`',
      ],
      correct: 1,
      explanation: '`PODAJ.POZYCJĘ(MAX(B2:B15); B2:B15; 0)` zwraca numer wiersza z maksimum, a `INDEKS(A2:A15; ...)` odczytuje nazwę z tego samego wiersza w kolumnie A.',
    },
    {
      id: 'infq10-4',
      q: 'Podczas importu pliku `.txt` z datami typu `01.05.2020` lub liczbami z kropką dziesiętną `9.8` do polskiego Excela, nie działają funkcje `SUMA` ani `ROK`. Jaka jest najczęstsza przyczyna?',
      options: [
        'Excel potraktował wartości jako **tekst** (z powodu kropki zamiast przecinka lub separatora list)',
        'Plik ma za dużo wierszy powyżej 1000',
        'Brakuje znaku `=` przed datą',
        'Arkusz jest w trybie tylko do odczytu',
      ],
      correct: 0,
      explanation: 'Polski Excel używa przecinka dziesiętnego (np. `9,8`). Podczas importu `Dane -> Z pliku tekstowego` ustaw właściwe kodowanie (UTF-8) i separator dziesiętny lub zamień kropkę na przecinek w edycji.',
    },
  ],
};
