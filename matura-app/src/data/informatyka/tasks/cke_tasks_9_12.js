// Autentyczne zadania maturalne CKE z Informatyki (Poziom Rozszerzony) — Działy 9–12
// Źródła: oficjalne arkusze, załączniki i zasady oceniania CKE (2023–2026)

export const CKE_TASKS_INF_9_12 = {
  'inf-09': [
    {
      id: 'cke-inf-2025-maj-z3',
      deptId: 'inf-09',
      topicId: 'infn9-1',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 3',
      source: 'CKE Maj 2025 • Zadanie 3',
      title: 'Dron — punkty kratowe na odcinkach, kwadrat i środki odcinków',
      maxPoints: 6,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'dron_przyklad.txt',
          path: './dane/inf/2025-maj/dron_przyklad.txt',
          preview: '2000 1001\n2000 1004\n2000 1003\n2000 1006\n2000 1003\n2000 -1001',
        },
        {
          name: 'dron.txt',
          path: './dane/inf/2025-maj/dron.txt',
          preview: '(100 wierszy z przesunięciami dx, dy lotu drona od punktu (0,0))',
        },
      ],
      prompt:
        'Tor lotu drona startuje w `(0, 0)` i w każdym ze $100$ wierszy pliku `dron.txt` podane jest kolejne przemieszczenie `(dx, dy)`.',
      hint: 'W zad. 3.1 liczba punktów kratowych na odcinku bez końców to `NWD(|dx|, |dy|) - 1`, więc warunek „więcej niż jeden punkt wewnątrz” oznacza `NWD(|dx|, |dy|) > 1` (uwaga na znak `abs(dy)`!). W zad. 3.2b szukasz trójki punktów $(x_i, y_i), (x_j, y_j), (x_k, y_k)$ gdzie $x_j = (x_i+x_k)/2$ i $y_j = (y_i+y_k)/2$.',
      subtasks: [
        {
          num: '3.1',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Podaj, dla ilu par `(dx, dy)` w pliku `dron.txt` zachodzi $\\text{NWD}(|dx|, |dy|) > 1$ (odcinek przechodzi wewnątrz przez co najmniej jeden punkt kratowy).',
          expectedValue: 40,
          tolerance: 0,
          officialAnswer: '40',
          solutionSteps: [
            'Uwaga na `dy < 0` oraz `dy == 0`: liczymy `std::gcd(dx, abs(dy))`. Jeśli `dy == 0`, to `gcd(dx, 0) = dx > 1`, więc para z zerem również przechodzi przez punkty kratowe!',
            'Poprawny wynik dla `dron.txt`: `40` (pominięcie `dy == 0` daje 39 — 1 pkt, pominięcie ujemnych `dy` daje 26 — 1 pkt).',
          ],
          ckeKey: ['2 pkt — odpowiedź poprawna (`40`).', '1 pkt — odpowiedź `26` lub `39` lub `41`.'],
        },
        {
          num: '3.2a',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Podaj, ile punktów trasy drona leży **ściśle wewnątrz** kwadratu o wierzchołkach `(0,0), (0,5000), (5000,5000), (5000,0)` (bez krawędzi).',
          expectedValue: 24,
          tolerance: 0,
          officialAnswer: '24',
          solutionSteps: [
            'Akumulujemy pozycję `x += dx; y += dy;` i sprawdzamy `0 < x && x < 5000 && 0 < y && y < 5000`.',
            'Liczba takich punktów w `dron.txt`: `24`.',
          ],
          ckeKey: ['2 pkt — wynik poprawny (`24`).'],
        },
        {
          num: '3.2b',
          maxPoints: 2,
          type: 'text',
          prompt: 'Znajdź jedyną trójkę punktów z trasy drona, gdzie jeden punkt jest środkiem odcinka łączącego dwa pozostałe (podaj 6 współrzędnych oddzielonych spacjami: `x1 y1 x2 y2 x3 y3` rosnąco po x).',
          expectedText: '5832 1801 7410 1990 8988 2179',
          officialAnswer: '`(5832, 1801)`, `(7410, 1990)`, `(8988, 2179)`',
          solutionCode: {
            lang: 'C++',
            title: 'CKE 2025 Zad. 3.2b (set lub wyszukiwanie binarne w O(n² log n))',
            code: `// Mamy 100 punktów P[i] = {x, y} posortowanych rosnąco po x
set<pair<int,int>> pts(P.begin(), P.end());
for (int i = 0; i < n; ++i) {
    for (int k = i + 1; k < n; ++k) {
        if ((P[i].first + P[k].first) % 2 == 0 && (P[i].second + P[k].second) % 2 == 0) {
            pair<int,int> mid = {(P[i].first + P[k].first) / 2, (P[i].second + P[k].second) / 2};
            if (pts.count(mid)) {
                cout << P[i].first << " " << P[i].second << " "
                     << mid.first << " " << mid.second << " "
                     << P[k].first << " " << P[k].second << "\\n";
            }
        }
    }
}`,
          },
          solutionSteps: [
            'Dla każdej pary punktów `P[i]`, `P[k]` wyznaczamy potencjalny środek (jeśli obie sumy współrzędnych są parzyste) i sprawdzamy w `set`, czy należy do trasy.',
          ],
          ckeKey: ['2 pkt — poprawna trójka punktów.'],
        },
      ],
    },
  ],

  'inf-10': [
    {
      id: 'cke-inf-2023-maj-z6',
      deptId: 'inf-10',
      topicId: 'infn10-3',
      year: 2023,
      session: 'Maj 2023',
      taskNumber: 'Zadanie 6',
      source: 'CKE Maj 2023 • Zadanie 6',
      title: 'Konfitury owocowe — zestawienie miesięczne i symulacja chłodni w Excelu',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2023-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'owoce.txt',
          path: './dane/inf/2023-maj/owoce.txt',
          preview: 'data\tdostawa_malin\tdostawa_truskawek\tdostawa_porzeczek\n01.05.2020\t211\t281\t88\n02.05.2020\t393\t313\t83',
        },
      ],
      prompt:
        'Plik `owoce.txt` zawiera dzienne dostawy malin, truskawek i porzeczek od `01.05.2020` do `30.09.2020`. Przetwórnia codziennie produkuje jeden rodzaj konfitur (w proporcji 1:1) z dwóch owoców o największym łącznym stanie (dostawa + reszta w chłodni z dnia poprzedniego).',
      hint: 'W kolumnach pomocniczych trzymaj stan rano (`poprzednia_reszta + dostawa`), użyj `MAX(...)` i `MIN(...)` albo `JEŻELI` do wyznaczenia, który owoc jest **najmniejszy** (ten nie wchodzi do produkcji i cały przechodzi do chłodni, a dwa pozostałe zmniejszają się o mniejszą z ich dwóch wartości!).',
      subtasks: [
        {
          num: '6.2',
          maxPoints: 1,
          type: 'numeric',
          prompt: 'Podaj liczbę dni, w których dostarczono spośród trzech owoców **najwięcej porzeczek** (`dostawa_porzeczek > max(maliny, truskawki)`).',
          expectedValue: 19,
          tolerance: 0,
          officialAnswer: '19',
          solutionSteps: [
            'Formuła w kolumnie pomocniczej: `=JEŻELI(ORAZ(D2>B2; D2>C2); 1; 0)` i następnie `=SUMA(...)`.',
            'Liczba takich dni w pliku `owoce.txt`: `19`.',
          ],
          ckeKey: ['1 pkt — wynik poprawny (`19`).'],
        },
        {
          num: '6.3',
          maxPoints: 3,
          type: 'text',
          prompt: 'Podaj liczbę dni produkcji poszczególnych rodzajów konfitur w kolejności: `malinowo-porzeczkowe malinowo-truskawkowe truskawkowo-porzeczkowe` (trzy liczby oddzielone spacjami).',
          expectedText: '41 72 40',
          officialAnswer: '`malinowo-porzeczkowe: 41`, `malinowo-truskawkowe: 72`, `truskawkowo-porzeczkowe: 40`',
          solutionSteps: [
            'W każdym wierszu oznaczamy, który z 3 owoców miał najmniejszy stan w chłodni rano (np. `MIN(stanM:stanP)`): jeśli porzeczki $\\to$ produkcja malinowo-truskawkowa; jeśli truskawki $\\to$ malinowo-porzeczkowa; jeśli maliny $\\to$ truskawkowo-porzeczkowa.',
            'Zliczamy przez `LICZ.JEŻELI`: `41`, `72`, `40` (suma = 153 dni!).',
          ],
          ckeKey: ['3 pkt — poprawne wszystkie trzy liczby (`41`, `72`, `40`).'],
        },
        {
          num: '6.4',
          maxPoints: 3,
          type: 'text',
          prompt: 'Podaj łączną masę (w kg) wyprodukowanych konfitur w kolejności: `malinowo-porzeczkowe malinowo-truskawkowe truskawkowo-porzeczkowe`.',
          expectedText: '18008 29732 18382',
          officialAnswer: '`malinowo-porzeczkowe: 18008`, `malinowo-truskawkowe: 29732`, `truskawkowo-porzeczkowe: 18382`',
          solutionSteps: [
            'Ilość konfitury w danym dniu to `2 * druga_największa_ilość` (czyli `2 * (suma_trzech - MAX - MIN)` lub `2 * MEDIANA(stanM:stanP)`!).',
            'Sumując przez `SUMA.JEŻELI` po typie konfitury: `18008`, `29732`, `18382`.',
          ],
          ckeKey: ['3 pkt — poprawne wszystkie trzy masy (`18008`, `29732`, `18382`).'],
        },
      ],
    },
    {
      id: 'cke-inf-2024-maj-z7',
      deptId: 'inf-10',
      topicId: 'infn10-2',
      year: 2024,
      session: 'Maj 2024',
      taskNumber: 'Zadanie 7',
      source: 'CKE Maj 2024 • Zadanie 7',
      title: 'Hurtownia jabłek — przychody, tabele przestawne i narastający rabat',
      maxPoints: 5,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2024-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'jablka.txt',
          path: './dane/inf/2024-maj/jablka.txt',
          preview: '2022-01-03\tJonagold\tZ\t128-29-15-591\t470\n2022-01-03\tJonagold\tZ\t192-09-72-275\t410',
        },
        {
          name: 'cennik.txt',
          path: './dane/inf/2024-maj/cennik.txt',
          preview: '(ceny za 1 kg poszczególnych odmian jabłek)',
        },
      ],
      prompt:
        'W pliku `jablka.txt` znajduje się $2500$ transakcji sprzedaży (data, odmiana, rodzaj `J`/`Z`, NIP klienta, masa w kg), a w `cennik.txt` ceny za kg każdej odmiany.',
      hint: 'W zad. 7.4 użyj kumulatywnego zakresu `=SUMA.JEŻELI($D$2:D2; D2; $E$2:E2)` do obliczenia dotychczasowych zakupów klienta włącznie z bieżącą transakcją!',
      subtasks: [
        {
          num: '7.2',
          maxPoints: 2,
          type: 'text',
          prompt: 'Podaj całkowity przychód hurtowni (`2422669,40` lub `2422669.40`) oraz nazwę odmiany dającej największy przychód (oddzielone spacją).',
          expectedText: ['2422669,40 Reneta', '2422669.40 Reneta', '2422669,4 Reneta'],
          officialAnswer: '`2 422 669,40` oraz odmiana `Reneta`',
          solutionSteps: [
            'W kolumnie pomocniczej pobieramy cenę przez `=WYSZUKAJ.PIONOWO(B2; cennik!$A$2:$B$20; 2; 0)` i mnożymy przez liczbę kg.',
            'Suma przychodów to `2 422 669,40 zł`, a liderem jest odmiana `Reneta`.',
          ],
          ckeKey: ['2 pkt — poprawne obie wartości (`2 422 669,40` i `Reneta`).'],
        },
        {
          num: '7.4',
          maxPoints: 3,
          type: 'text',
          prompt: 'Podaj liczbę transakcji objętych rabatem (gdy łączne zakupy klienta osiągnęły co najmniej próg rabatowy) oraz łączną kwotę udzielonego rabatu (np. `180 3089,10`).',
          expectedText: ['180 3089,10', '180 3089.10', '180 3089,1'],
          officialAnswer: '`180` transakcji, łączny rabat `3 089,10 zł`',
          solutionSteps: [
            'Kumulacja masy dla klienta `=SUMA.JEŻELI($D$2:D2; D2; $E$2:E2)` wyznacza próg rabatu (`5 gr/kg`, `10 gr/kg`, `15 gr/kg` itd. zgodnie z tabelą w arkuszu).',
            'Łącznie przyznano `180` rabatów na sumę `3 089,10 zł`.',
          ],
          ckeKey: ['3 pkt — obie wartości poprawne (`180` oraz `3 089,10 zł`).'],
        },
      ],
    },
  ],

  'inf-11': [
    {
      id: 'cke-inf-2023-maj-z7',
      deptId: 'inf-11',
      topicId: 'infn11-3',
      year: 2023,
      session: 'Maj 2023',
      taskNumber: 'Zadanie 7',
      source: 'CKE Maj 2023 • Zadanie 7',
      title: 'Gry planszowe — SQL JOIN, GROUP BY i NOT IN',
      maxPoints: 5,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2023-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'gry.txt',
          path: './dane/inf/2023-maj/gry.txt',
          preview: 'id_gry\tnazwa\tkategoria\n1\tWsiasc do Pociagu: Europa\tfamilijna\n2\tPandemia\tkooperacyjna',
        },
        {
          name: 'gracze.txt',
          path: './dane/inf/2023-maj/gracze.txt',
          preview: 'id_gracza\timie\tnazwisko\twiek\n1\tJozef\tGorecki\t29',
        },
        {
          name: 'oceny.txt',
          path: './dane/inf/2023-maj/oceny.txt',
          preview: 'id_gry\tid_gracza\tstan\tocena\n66\t1\tposiada\t8',
        },
      ],
      prompt: 'Baza serwisu gier planszowych składa się z trzech tabel: `Gry`, `Gracze` i `Oceny`.',
      subtasks: [
        {
          num: '7.1',
          maxPoints: 1,
          type: 'text',
          prompt: 'Podaj tytuł gry, która otrzymała najwięcej ocen.',
          expectedText: 'K2',
          officialAnswer: 'K2',
          solutionCode: {
            lang: 'SQL',
            title: 'CKE 2023 Zad. 7.1 i 7.3',
            code: `-- 7.1 Gra o największej liczbie ocen
SELECT g.nazwa, COUNT(*) AS ile
FROM Gry g
INNER JOIN Oceny o ON g.id_gry = o.id_gry
GROUP BY g.id_gry, g.nazwa
ORDER BY ile DESC
LIMIT 1;

-- 7.3 Gracze bez żadnej gry ze stanem 'posiada'
SELECT COUNT(DISTINCT id_gracza)
FROM Oceny
WHERE id_gracza NOT IN (
    SELECT id_gracza FROM Oceny WHERE stan = 'posiada'
);`,
          },
          solutionSteps: ['Łączymy `Gry` z `Oceny`, grupujemy po `id_gry`, sortujemy malejąco po `COUNT(*)` $\\Rightarrow$ `K2`.'],
          ckeKey: ['1 pkt — odpowiedź `K2`.'],
        },
        {
          num: '7.3',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Podaj liczbę graczy, którzy wystawili co najmniej jedną ocenę, ale nie posiadają żadnej gry (brak rekordu ze stanem `posiada`).',
          expectedValue: 334,
          tolerance: 0,
          officialAnswer: '334',
          solutionSteps: [
            'Podzapytanie wyklucza wszystkich graczy mających `stan = "posiada"`, a zapytanie główne liczy unikalnych graczy z tabeli `Oceny`: wynik `334`.',
          ],
          ckeKey: ['2 pkt — odpowiedź poprawna (`334`).'],
        },
        {
          num: '7.5',
          maxPoints: 2,
          type: 'open',
          prompt: 'Zapisz zapytanie SQL, które dla tabel `Gry(id_gry, nazwa, kategoria)` oraz `Sklep(id_gry, cena, promocja)` obliczy łączną cenę gier z kategorii `logiczna` objętych promocją (`promocja = true`).',
          officialAnswer: 'SELECT Sum(cena) FROM Gry INNER JOIN Sklep ON Gry.id_gry = Sklep.id_gry WHERE Gry.kategoria = "logiczna" AND Sklep.promocja = true;',
          solutionSteps: [
            'Złączenie `INNER JOIN` po `id_gry` oraz warunek `WHERE kategoria = "logiczna" AND promocja = true` z agregacją `SUM(cena)`.',
          ],
          ckeKey: ['2 pkt — poprawne złączenie, warunek `WHERE` oraz `SUM(cena)`.'],
        },
      ],
    },
    {
      id: 'cke-inf-2024-maj-z8',
      deptId: 'inf-11',
      topicId: 'infn11-2',
      year: 2024,
      session: 'Maj 2024',
      taskNumber: 'Zadanie 8',
      source: 'CKE Maj 2024 • Zadanie 8',
      title: 'Rejestr wykroczeń — agregacja mandatów, punkty karne i LEFT JOIN',
      maxPoints: 4,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2024-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'kierowcy.txt',
          path: './dane/inf/2024-maj/kierowcy.txt',
          preview: 'IdOsoby;Imie;Nazwisko;NrRejestracyjny\n1;Echo;Ayala;FVX4190',
        },
        {
          name: 'rejestr.txt',
          path: './dane/inf/2024-maj/rejestr.txt',
          preview: '(wykroczenia kierowców z datami)',
        },
        {
          name: 'taryfikator.txt',
          path: './dane/inf/2024-maj/taryfikator.txt',
          preview: '(id wykroczenia, opis, mandat zł, punkty karne)',
        },
      ],
      prompt: 'Baza policji zawiera tabele `Kierowcy`, `Rejestr` oraz `Taryfikator`.',
      subtasks: [
        {
          num: '8.1',
          maxPoints: 2,
          type: 'text',
          prompt: 'Podaj imię i nazwisko kierowcy z największą sumą mandatów oraz tę kwotę (w formacie: `Imie Nazwisko kwota`).',
          expectedText: 'Rafael Blake 3700',
          officialAnswer: '`Rafael Blake`, suma mandatów: `3700`',
          solutionSteps: [
            'Łączymy wszystkie 3 tabele, grupujemy po `IdOsoby, Imie, Nazwisko` i sortujemy malejąco po `SUM(Mandat)` $\\Rightarrow$ `Rafael Blake` (`3700`).',
          ],
          ckeKey: ['2 pkt — poprawne imię, nazwisko oraz suma `3700`.'],
        },
        {
          num: '8.2',
          maxPoints: 2,
          type: 'text',
          prompt: 'W którym miesiącu kierowcy otrzymali **najmniej** punktów karnych łącznie za wykroczenia o identyfikatorach `3..6`? Podaj nazwę miesiąca i liczbę punktów (np. `listopad 1766`).',
          expectedText: 'listopad 1766',
          officialAnswer: '`listopad` (`1766` punktów karnych)',
          solutionSteps: [
            'Filtrujemy `WHERE IdWykroczenia BETWEEN 3 AND 6`, grupujemy po miesiącu z daty (`Month(Data)`) i sortujemy rosnąco po `SUM(Punkty)` — najmniej w listopadzie (`1766`).',
          ],
          ckeKey: ['2 pkt — poprawny miesiąc i liczba punktów (`listopad 1766`).'],
        },
      ],
    },
  ],

  'inf-12': [
    {
      id: 'cke-inf-2023-maj-z4',
      deptId: 'inf-12',
      topicId: 'infn12-3',
      year: 2023,
      session: 'Maj 2023',
      taskNumber: 'Zadanie 4',
      source: 'CKE Maj 2023 • Zadanie 4',
      title: 'Kryptografia asymetryczna (klucz publiczny vs prywatny)',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2023-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt: 'W komunikacji między dwiema osobami $A$ i $B$ z wykorzystaniem szyfrowania asymetrycznego klucz prywatny osoby $A$ stosuje się do:',
      subtasks: [
        {
          num: '4',
          maxPoints: 1,
          type: 'tf',
          prompt: 'Oceń prawdziwość zdań (P/F):',
          statements: [
            { text: '1. odszyfrowania wiadomości wysłanej do osoby A przez osobę B.', answer: 'P' },
            { text: '2. uwierzytelnienia osoby B przez osobę A.', answer: 'F' },
          ],
          officialAnswer: 'PF',
          solutionSteps: [
            '1. B szyfruje wiadomość kluczem publicznym A, więc tylko A odszyfruje ją swoim kluczem prywatnym — Prawda.',
            '2. Do uwierzytelnienia B (weryfikacji podpisu B) osoba A używa klucza publicznego osoby B, a nie swojego prywatnego — Fałsz.',
          ],
          ckeKey: ['1 pkt — obie odpowiedzi poprawne (`PF`).'],
        },
      ],
    },
    {
      id: 'cke-inf-2024-maj-z5',
      deptId: 'inf-12',
      topicId: 'infn12-2',
      year: 2024,
      session: 'Maj 2024',
      taskNumber: 'Zadanie 5',
      source: 'CKE Maj 2024 • Zadanie 5',
      title: 'Protokoły sieciowe: HTTP, FTP oraz DHCP',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2024-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt: 'Oceń prawdziwość poniższych zdań dotyczących protokołów internetowych.',
      subtasks: [
        {
          num: '5',
          maxPoints: 1,
          type: 'tf',
          prompt: 'Zaznacz P (prawda) lub F (fałsz) dla każdego zdania:',
          statements: [
            { text: '1. HTTP to protokół komunikacyjny opisujący sposób przekazywania poczty elektronicznej w internecie.', answer: 'F' },
            { text: '2. FTP to protokół zamiany nazw domenowych na adresy IP.', answer: 'F' },
            { text: '3. DHCP to protokół umożliwiający hostom uzyskanie od serwera danych konfiguracyjnych, np. adresu IP, adresu bramy sieciowej, adresu serwera DNS.', answer: 'P' },
          ],
          officialAnswer: 'FFP',
          solutionSteps: [
            '1. Do poczty elektronicznej służą SMTP/IMAP/POP3, nie HTTP — Fałsz.',
            '2. Nazwy domenowe na IP tłumaczy DNS, natomiast FTP służy do transferu plików — Fałsz.',
            '3. Dokładna definicja DHCP — Prawda.',
          ],
          ckeKey: ['1 pkt — wszystkie trzy oceny poprawne (`FFP`).'],
        },
      ],
    },
    {
      id: 'cke-inf-2026-maj-z6',
      deptId: 'inf-12',
      topicId: 'infn12-1',
      year: 2026,
      session: 'Maj 2026',
      taskNumber: 'Zadanie 6',
      source: 'CKE Maj 2026 • Zadanie 6',
      title: 'Długość adresów IPv4 oraz IPv6 w bitach',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2026-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2026-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2026-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt: 'Uzupełnij zdania o długości adresów protokołu IP w bitach.',
      subtasks: [
        {
          num: '6',
          maxPoints: 1,
          type: 'text',
          prompt: 'Wpisz po spacji liczbę bitów adresu IPv4 oraz liczbę bitów adresu IPv6 (np. `32 128`).',
          expectedText: '32 128',
          officialAnswer: 'IPv4: `32` bity, IPv6: `128` bitów',
          solutionSteps: [
            'IPv4 składa się z 4 oktetów = $4 \\cdot 8 = 32$ bity. IPv6 składa się z 8 grup po 16 bitów = $128$ bitów.',
          ],
          ckeKey: ['1 pkt — obie liczby poprawne (`32` i `128`).'],
        },
      ],
    },
  ],
};
