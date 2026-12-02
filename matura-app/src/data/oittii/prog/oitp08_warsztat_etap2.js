export const oitp08WarsztatEtap2 = {
  id: 'oitp-08',
  displayNum: 8,
  code: 'DZIAŁ 8',
  title: 'Warsztat Praktyczny — Etap II (Okręgowy) + Symulator 40 pkt',
  subtitle: 'Metodyka 4 zadań praktycznych (0–5 pkt) w 60 minut: debugowanie wielojęzyczne, optymalizacja SQL, uzupełnianie kodu i pełny Symulator II Etapu.',
  duration: 'Etap II • 4 h',
  xp: 280,

  notes: [
    {
      id: 'opn8-1',
      title: 'Taktyka na II stopień (okręgowy): jak zdobyć ≥ 34/40 pkt w 60 minut?',
      badge: 'Strategia Etap II',
      intro:
        'Na zawodach II stopnia (02–05.03.2027) w ciągu zaledwie **60 minut** rozwiązujesz jednocześnie **20 pytań testowych (20 pkt)** oraz **4 zadania praktyczne (po 0–5 pkt = 20 pkt)**. Zła gospodarka czasem to najczęstsza przyczyna odpadnięcia tuż pod progiem Top 40.',
      blocks: [
        {
          type: 'table',
          title: 'Optymalny budżet czasu na 60-minutowy Etap II OIT_TIF',
          headers: ['Faza pracy', 'Czas (min)', 'Cel punktowy', 'Zasada taktyczna'],
          rows: [
            ['**1. Test zamknięty (20 pytań)**', '0:00 – 0:15 (15 min)', '17–20 / 20 pkt', 'Przy remisie punktowym wynik testu i jego czas decydują jako pierwsze! Nie grzęźnij na 1 pytaniu > 60 s.'],
            ['**2. Zadania praktyczne I–II**', '0:15 – 0:33 (18 min)', '9–10 / 10 pkt', 'Zacznij od zadań, w których od razu widzisz model danych (SQL / śledzenie kodu).'],
            ['**3. Zadania praktyczne III–IV**', '0:33 – 0:53 (20 min)', '8–10 / 10 pkt', 'Na II etapie obowiązuje skala **0–5 pkt** — jeśli brakuje czasu na optymalizację, napisz chociaż poprawne rozwiązanie bazowe i przypadki brzegowe!'],
            ['**4. Kontrola i wysłanie**', '0:53 – 1:00 (7 min)', 'Weryfikacja formatów', 'Sprawdź indeksowanie (`0` vs `1`), nazwy kolumn SQL, typy `long long` i brak literówek w odpowiedziach.'],
          ],
        },
        {
          type: 'callout',
          variant: 'blue',
          title: '4 typy zadań praktycznych powracających na Etapie II',
          items: [
            '**Typ 1 — Debugowanie i naprawa kodu (C++/C#/Python/PHP/JS/VB):** wyznacz dokładne wyjście albo znajdź linię powodującą błąd brzegowy (off-by-one, przepełnienie `int`, pusta tablica, dzielenie całkowite).',
            '**Typ 2 — Zapytanie SQL / projekt schematu (MySQL/PostgreSQL):** dopisz warunek `LEFT JOIN` + `GROUP BY` + `HAVING` + `COALESCE`, albo wylicz wynik zapytania z `NULL` i funkcjami okna.',
            '**Typ 3 — Algorytm i optymalizacja:** zredukuj złożoność z $O(n^2)$ do $O(n \\log n)$ lub $O(n)$ (sumy prefiksowe, dwa wskaźniki, mapa częstości, sortowanie, binary search).',
            '**Typ 4 — Analiza przedwdrożeniowa i testy:** dobierz strukturę danych, diagram UML lub zestaw testów BVA/EP dla specyfikacji.',
          ],
        },
      ],
    },
    {
      id: 'opn8-2',
      title: 'Debugowanie wielojęzyczne: 6 klasycznych błędów do wyłapania w 30 sekund',
      badge: 'Debugging',
      intro:
        'Gdy dostajesz gotowy kod w jednym z 7 języków regulaminowych i pytanie „co jest nie tak / co wypisze”, zawsze przeleć wzrokiem poniższą listę kontrolną:',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: '1. Off-by-one i indeksowanie od 0/1',
              desc: '`<` vs `<=` w pętlach; `substr(pos, len)` w C++/PHP vs `slice(start, end)` w JS/Python.',
              details: {
                summary: 'W Pythonie i JS drugi argument wycinka to indeks KOŃCOWY (wyłączny), natomiast w C++ `substr(pos, len)` i PHP `substr($s, $pos, $len)` drugi argument to DŁUGOŚĆ!',
                bullets: [
                  'JS `"abcdef".slice(1, 3)` → `"bc"` (indeksy 1..2).',
                  'C++ `string("abcdef").substr(1, 3)` → `"bcd"` (3 znaki od indeksu 1)!',
                ],
                essayUse: 'To jeden z najczęstszych błędów przy przesiadce między C++ a Pythonem/JS.',
              },
            },
            {
              term: '2. Przepełnienie `int` vs `long long` / `BigInt`',
              desc: 'W C++ i C# `int` ma zakres tylko do ok. $2{,}14 \\cdot 10^9$.',
              details: {
                summary: 'Jeśli mnożysz dwie zmienne `int a = 100000, b = 100000; long long c = a * b;`, mnożenie i tak przepełni się PRZED przypisaniem do `long long`!',
                bullets: [
                  'Poprawnie: `long long c = 1LL * a * b;` lub `(long)a * b` w C#.',
                  'Python automatycznie używa liczb dowolnej precyzji (`int` nie przepełnia się!).',
                ],
                essayUse: 'Zawsze zwracaj uwagę na mnożenie i sumowanie kwadratów w C++/C#.',
              },
            },
            {
              term: '3. Modyfikacja kolekcji w trakcie iteracji',
              desc: 'Usuwanie z listy w pętli `for x in lst:` lub `foreach` (w C# leci wyjątek!).',
              details: {
                summary: 'W Pythonie `for x in a: if cond(x): a.remove(x)` przeskakuje co drugi sąsiedni element, bo indeksy przesuwają się w lewo!',
                bullets: [
                  'W Pythonie bezpiecznie: `a = [x for x in a if not cond(x)]`.',
                  'W C# usuwanie z `List<T>` podczas `foreach` rzuca `InvalidOperationException` — użyj `RemoveAll(...)` lub iteracji od końca `for (int i = n-1; i >= 0; i--)`.',
                ],
                essayUse: 'W C++ usunięcie z `vector` unieważnia iteratory od miejsca usunięcia — stosuje się idiom `erase-remove` lub `std::erase_if` (C++20).',
              },
            },
            {
              term: '4. Domyślne sortowanie w JS oraz porównania w PHP/SQL',
              desc: 'JS `[10, 2].sort()` → `[10, 2]`; PHP `strpos` zwracające `0`; SQL `NULL = NULL` → `UNKNOWN`.',
              details: {
                summary: 'Każdy język ma swoją „zdradliwą domyślność”.',
                bullets: [
                  'JS: `arr.sort((a, b) => a - b)` dla liczb.',
                  'Python: `-7 // 2 == -4`, podczas gdy w C++/C# `-7 / 2 == -3`.',
                  'VB: `Dim t(5)` ma 6 elementów, a `^` to potęga.',
                ],
                essayUse: 'Sprawdzaj te 4 pułapki automatycznie przy każdym zadaniu z danego języka.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'opn8-3',
      title: 'Refaktoryzacja z O(n²) do O(n): sumy prefiksowe i dwa wskaźniki',
      badge: 'Optymalizacja',
      intro:
        'W zadaniach praktycznych II etapu często dostajesz wolny kod z dwiema zagnieżdżonymi pętlami i polecenie przyspieszenia go dla $n = 10^5$ lub podania wyniku zoptymalizowanego algorytmu.',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Zliczanie podtablic o sumie K — z O(n²) do O(n) przez sumę prefiksową + mapę',
          code: `// Ile spojnych podtablic ma sume rowna K? (dziala nawet z liczbami ujemnymi!)
long long countSubarraysSumK(const vector<int>& a, long long K) {
    unordered_map<long long, long long> seen;
    seen[0] = 1; // pusty prefiks ma sume 0
    long long pref = 0, ans = 0;
    for (int x : a) {
        pref += x;
        if (seen.count(pref - K)) {
            ans += seen[pref - K];
        }
        seen[pref]++;
    }
    return ans;
}`,
        },
      ],
    },
  ],

  flashcards: [
    { id: 'opf8-1', front: 'Ile wynosi wynik w C++: `string("INFORMATYKA").substr(2, 4)` vs w JS `"INFORMATYKA".slice(2, 4)`?', back: 'C++ `substr(2, 4)`: **`"FORM"`** (4 znaki od indeksu 2). JS `slice(2, 4)`: **`"FO"`** (od indeksu 2 do 4 bez 4!).', hint: 'C++/PHP: drugi argument = długość; JS/Python: drugi argument = indeks końcowy.', category: 'pulapka' },
    { id: 'opf8-2', front: 'Dlaczego w C++ zapis `int a = 100000; long long x = a * a;` daje przepełnienie (Overflow)?', back: 'Ponieważ mnożenie `a * a` odbywa się w typie **`int`** ($10^{10} > 2{,}14 \\cdot 10^9$) jeszcze PRZED przypisaniem do `long long`! Poprawnie: `1LL * a * a`.', hint: 'Typ docelowy po lewej stronie `=` nie wpływa na precyzję prawej strony.', category: 'cpp' },
    { id: 'opf8-3', front: 'Co się stanie w Pythonie po uruchomieniu pętli usuwającej elementy parzyste w trakcie iteracji: `for x in a: if x % 2 == 0: a.remove(x)` dla `a = [2, 4, 5]`?', back: 'Zostanie **`[4, 5]`**! Po usunięciu `2` element `4` przesuwa się na indeks `0`, a pętla przechodzi na indeks `1` (`5`), pomijając `4`!', hint: 'Nigdy nie modyfikuj długości listy, po której aktualnie iterujesz.', category: 'python' },
    { id: 'opf8-4', front: 'Jakiego typu wyjątek rzuci C#, jeśli w pętli `foreach (var x in list)` wywołasz `list.Remove(x)`?', back: '**`InvalidOperationException`** („Collection was modified; enumeration operation may not execute”).', hint: 'Użyj `list.RemoveAll(...)` albo pętli `for` od końca.', category: 'csharp' },
    { id: 'opf8-5', front: 'Jak w $O(n)$ zliczyć liczbę spójnych podtablic o sumie równej $K$ (gdy elementy mogą być ujemne)?', back: 'Technika **sum prefiksowych + mapa częstości `seen[pref]`** (z `seen[0] = 1` na starcie). Dla każdego prefiksu dodajemy `seen[pref - K]`.', hint: 'Dwa wskaźniki działają tylko przy liczbach nieujemnych; mapa prefiksów działa zawsze!', category: 'algorytmy' },
    { id: 'opf8-6', front: 'Jak obliczyć sumę przedziału `[L, R]` (0-indeksowanego) w tablicy sum prefiksowych `P`, gdzie `P[0] = 0, P[i+1] = P[i] + a[i]`?', back: '**`P[R + 1] - P[L]`** w czasie $O(1)$ po wcześniejszym $O(n)$ precomputingu.', hint: 'Przesunięcie o 1 eliminuje osobny `if (L == 0)`.', category: 'algorytmy' },
    { id: 'opf8-7', front: 'Co jest kolejnością kryteriów przy remisie punktowym na II stopniu (okręgowym) OIT_TIF?', back: '1) wynik z **testu** → 2) zad. I → 3) zad. II → 4) zad. III → 5) zad. IV → 6) **czas rozwiązania testu**.', hint: 'Regulamin § 4 ust. 2.7.', category: 'regulamin' },
    { id: 'opf8-8', front: 'Dlaczego na II etapie OIT_TIF warto zawsze zapisać częściowe rozwiązanie lub obsługę podstawowych przypadków w zadaniu praktycznym?', back: 'Ponieważ na II etapie zadania praktyczne oceniane są w skali **0–5 pkt** (w przeciwieństwie do finału, gdzie jest tylko 0 lub 5 pkt!).', hint: 'Na finale nawet drobny błąd brzegowy daje 0 pkt, na okręgowym można ugrać 2–4 pkt.', category: 'regulamin' },
    { id: 'opf8-9', front: 'Co wypisze w C++ funkcja `f(int n)` wywołana dla `n = 0`, jeśli jej ciało to `return a[n - 1];` bez sprawdzenia warunku brzegowego?', back: 'Odczyt spoza tablicy (`a[-1]`, Undefined Behavior / Segmentation Fault). Zawsze sprawdzaj **`n == 0` / puste wejście**!', hint: 'Puste wejście i `n = 1` to obowiązkowe testy przed oddaniem zadania.', category: 'pulapka' },
    { id: 'opf8-10', front: 'Jak w SQL bezpiecznie posortować wynik, aby wartości `NULL` znalazły się na końcu w PostgreSQL vs MySQL?', back: 'PostgreSQL wspiera wprost **`ORDER BY kol DESC NULLS LAST`**. W MySQL można użyć `ORDER BY kol IS NULL, kol DESC`.', hint: 'W PostgreSQL domyślnie przy `DESC` wartości `NULL` idą na SAMĄ GÓRĘ (`NULLS FIRST`)!', category: 'sql' },
    { id: 'opf8-11', front: 'Czym różni się `vector.reserve(n)` od `vector.resize(n)` w C++?', back: '`reserve(n)` rezerwuje samą pamięć (zmienia `capacity`, **NIE zmienia `size`** — `v[0]` nadal jest błędem!). `resize(n)` tworzy `n` elementów i zmienia `size`.', hint: 'Częsty powód błędu SIGSEGV u uczniów używających `reserve` zamiast `resize`.', category: 'cpp' },
    { id: 'opf8-12', front: 'Jak w Pythonie połączyć dwie listy posortowane w miejscu w jeden posortowany ciąg bez pisania własnej pętli?', back: '`heapq.merge(a, b)` (leniwy iterator w $O(n+m)$) albo `sorted(a + b)` (w $O((n+m)\\log(n+m))$).', hint: 'W C++ służy do tego `std::merge(...)` z `<algorithm>`.', category: 'python' },
    { id: 'opf8-13', front: 'Co robi w JavaScript operator `??` (Nullish Coalescing) w porównaniu do `||` dla liczby `0` lub pustego napisu `""`?', back: '`0 || 10` zwraca **`10`** (bo `0` jest falsy!), natomiast `0 ?? 10` zwraca **`0`** (`??` reaguje wyłącznie na `null` i `undefined`).', hint: 'Używaj `??` zamiast `||`, gdy `0` lub `""` jest poprawną wartością domyślną!', category: 'js' },
    { id: 'opf8-14', front: 'Jaka jest złożoność czasowa techniki dwóch wskaźników (Two Pointers) dla tablicy długości $n$?', back: '**$O(n)$**, ponieważ zarówno lewy wskaźnik `L`, jak i prawy `R` przesuwają się wyłącznie w prawo (łącznie maksymalnie $2n$ kroków).', hint: 'Mimo zagnieżdżonej pętli `while` wewnątrz `for`, wskaźniki nigdy się nie cofają!', category: 'algorytmy' },
    { id: 'opf8-15', front: 'Co w PHP 8 zwraca funkcja `array_filter([0, 1, "", "0", "a"])` bez podania callbacka?', back: 'Usuwa wszystkie wartości falsy (`0`, `""`, `"0"`), zostawiając **`[1 => 1, 4 => "a"]`** — i uwaga: **zachowuje oryginalne klucze** (indeksy `1` i `4`), więc do reindeksacji użyj `array_values(...)`!', hint: 'Bardzo podchwytliwe w zadaniach PHP z `json_encode` (klucze nieciągłe stają się obiektem JSON zamiast tablicy!).', category: 'php' },
    { id: 'opf8-16', front: 'W SQL napisano `SELECT SUM(cena) FROM zamowienia WHERE 1 = 0;`. Co zwróci to zapytanie?', back: 'Jeden wiersz z wartością **`NULL`** (nie `0`!). Dlatego w raportach zawsze owijamy przez `COALESCE(SUM(cena), 0)`.', hint: 'Natomiast `COUNT(*)` przy pustym zbiorze zwraca `0` (nie `NULL`).', category: 'sql' },
  ],

  quiz: [
    {
      id: 'opq8-1',
      q: 'W zadaniu C++ uczeń napisał:\n```cpp\nint n = 100000;\nlong long res = n * (n + 1) / 2;\n```\nJaki problem wystąpi na typowej platformie 64-bitowej (gdzie `int` ma 32 bity)?',
      options: [
        'Dzielenie przez `2` rzuci wyjątek zmiennoprzecinkowy',
        'Przepełnienie `int` (Signed Integer Overflow) podczas mnożenia `n * (n + 1)` przed konwersją na `long long`',
        'Zmienna `res` będzie równa `5000050000` bez żadnego błędu',
        'Kompilator odmówi kompilacji linii z `long long`',
      ],
      correct: 1,
      explanation: '$100000 \\cdot 100001 \\approx 10^{10} > 2^{31}-1$, a oba czynniki mają typ `int`. Mnożenie przepełni `int` (UB) zanim wynik zostanie przypisany do `res`. Poprawnie: `1LL * n * (n + 1) / 2`.',
      whyWrong: [
        'Dzielenie przez 2 jest całkowite i nie rzuca wyjątku.',
        'Poprawna odpowiedź — przepełnienie po prawej stronie przed przypisaniem.',
        'Wynik byłby poprawny tylko gdyby `n` miało typ `long long` lub użyto `1LL`.',
        'Kompilator nie traktuje tego jako błędu kompilacji.',
      ],
      examTip: 'W C++ zasada nr 1 przy $n \\ge 50\\,000$: pisz `1LL * ...` na samym początku iloczynu!',
    },
    {
      id: 'opq8-2',
      q: 'Co wypisze kod w JavaScript: `const port = 0; console.log((port || 8080) + " " + (port ?? 8080));`?',
      options: ['0 0', '8080 8080', '8080 0', '0 8080'],
      correct: 2,
      explanation: '`0` jest falsy, więc `0 || 8080` zwraca `8080`. Operator `??` sprawdza wyłącznie `null`/`undefined`, więc `0 ?? 8080` zwraca `0`.',
      whyWrong: [
        '`||` nadpisuje liczbę `0` jako wartość fałszywą.',
        '`??` nie nadpisuje liczby `0`.',
        'Poprawna odpowiedź — `8080 0`.',
        'Odwrotna kolejność operatorów.',
      ],
      examTip: 'Przy ustawieniach liczbowych (np. `limit = 0`, `index = 0`) zawsze stosuj `??`, nigdy `||`.',
    },
    {
      id: 'opq8-3',
      q: 'Funkcja Pythona ma usunąć liczby ujemne z listy `a = [-1, -2, 3, -4]`. Uczeń napisał:\n```python\nfor x in a:\n    if x < 0:\n        a.remove(x)\nprint(a)\n```\nCo faktycznie wypisze ten kod?',
      options: ['[3]', '[-1, 3, -4]', 'Błąd RuntimeError', '[-2, 3]'],
      correct: 3,
      explanation: 'Iteracja 1: `x = -1` usunięte → `a = [-2, 3, -4]` (indeks wewnętrzny idzie z 0 na 1!). Iteracja 2: element o indeksie 1 to `3` (przeskoczono `-2`!). Iteracja 3: `x = -4` usunięte. Zostaje `[-2, 3]`!',
      whyWrong: [
        'Zostałoby `[3]` tylko przy poprawnym `[x for x in a if x >= 0]`.',
        'To `-1` i `-4` zostały usunięte, a `-2` pominięte.',
        '`RuntimeError: dictionary changed size during iteration` leci przy `dict`/`set`, przy `list` Python po cichu przeskakuje elementy!',
        'Poprawna odpowiedź — przeskoczenie sąsiedniego `-2` daje `[-2, 3]`.',
      ],
      examTip: 'Iterując po `dict` lub `set` modyfikacja rozmiaru rzuca `RuntimeError`, a przy `list` daje cichy błąd logiczny!',
    },
    {
      id: 'opq8-4',
      q: 'W PHP 8 wywołano `json_encode(array_filter([10, 0, 20]))`. Jaki napis JSON powstanie i dlaczego?',
      options: [
        '`{"0":10,"2":20}` — bo `array_filter` zachował dziurę w kluczach (`0, 2`), więc `json_encode` zapisał obiekt zamiast tablicy',
        '`[10,20]` — bo `json_encode` automatycznie reindeksuje każdą tablicę',
        '`[10,0,20]`',
        '`null`',
      ],
      correct: 0,
      explanation: 'Usunięcie indeksu `1` (`0`) zostawia klucze `[0 => 10, 2 => 20]`. Ponieważ tablica nie ma już ciągłych indeksów `0, 1, ...`, `json_encode` serializuje ją jako **obiekt JSON** `{"0":10,"2":20}`! Naprawa: `array_values(array_filter(...))`.',
      whyWrong: [
        'Poprawna odpowiedź — bardzo ważna pułapka PHP przy budowie REST API.',
        '`json_encode` zamienia w tablicę JSON `[]` wyłącznie tablice o ciągłych kluczach `0..n-1`.',
        '`0` zostaje odfiltrowane przez domyślny `array_filter`.',
        'Serializacja się powiedzie, tylko zmieni typ na obiekt JSON.',
      ],
      examTip: 'W PHP po `array_filter` przed zwróceniem JSON zawsze stosuj `array_values(...)`!',
    },
    {
      id: 'opq8-5',
      q: 'Masz posortowaną tablicę `a` o długości `n = 200 000`. Chcesz znaleźć liczbę par `(i, j)` takich że `i < j` oraz `a[i] + a[j] <= S`. Który algorytm wykona to w $O(n)$ (poza samym sortowaniem)?',
      options: [
        'Wyszukiwanie losowych par metodą Monte Carlo',
        'Dwa wskaźniki (`l = 0, r = n - 1`): jeśli `a[l] + a[r] <= S`, to dodaj `r - l` do wyniku i zwiększ `l++`; inaczej zmniejsz `r--`',
        'Algorytm Floyda-Warshalla',
        'Podwójna pętla `for i ... for j ...`',
      ],
      correct: 1,
      explanation: 'Skoro `a` jest posortowana rosnąco i `a[l] + a[r] <= S`, to `a[l]` w parze z każdym elementem od `l+1` do `r` też ma sumę $\\le S$ — zliczamy więc `r - l` par naraz w $O(1)$!',
      whyWrong: [
        'Monte Carlo nie daje dokładnej liczby par.',
        'Poprawna odpowiedź — klasyczny wzorzec Two Pointers w $O(n)$.',
        'Floyd-Warshall dotyczy grafów, nie par w tablicy.',
        'Podwójna pętla ma złożoność $O(n^2) = 4 \\cdot 10^{10}$ — przekroczy limit czasu.',
      ],
      examTip: 'Uważaj na typ wyniku przy `n = 200 000`: liczba par może sięgnąć $\\approx 2 \\cdot 10^{10}$, więc suma MUSI być typu `long long`!',
    },
    {
      id: 'opq8-6',
      q: 'W PostgreSQL tabela `Zamowienia` jest pusta (`0` wierszy). Co zwróci zapytanie `SELECT COUNT(*), SUM(kwota) FROM Zamowienia;`?',
      options: [
        '1 wiersz: `(0, 0)`',
        'Błąd dzielenia / brak danych',
        '1 wiersz: `(0, NULL)`',
        '0 wierszy (pusty wynik)',
      ],
      correct: 2,
      explanation: 'Zapytanie agregujące bez `GROUP BY` na pustej tabeli zawsze zwraca **dokładnie 1 wiersz**: `COUNT(*)` wynosi `0`, natomiast `SUM`, `AVG`, `MIN`, `MAX` zwracają **`NULL`**!',
      whyWrong: [
        '`SUM` z pustego zbioru to `NULL`, nie `0` (chyba że użyjesz `COALESCE(SUM(kwota), 0)`).',
        'Zapytanie jest poprawne i nie zgłasza błędu.',
        'Poprawna odpowiedź — `(0, NULL)`.',
        '0 wierszy wróciłoby tylko wtedy, gdyby w zapytaniu było `GROUP BY ...`.',
      ],
      examTip: 'Bardzo częsta przyczyna `NullReferenceException` w backendzie C#/PHP/Java po `SELECT SUM(...)` na pustym okresie!',
    },
    {
      id: 'opq8-7',
      q: 'W C++ napisano: `vector<int> v; v.reserve(10); v[0] = 42;`. Co jest nie tak z tym kodem?',
      options: [
        'W C++ nie da się zmieniać elementów wektora przez `v[0]`',
        'Nie ma żadnego błędu, `v.size()` wynosi `10`',
        '`reserve(10)` rezerwuje 10 bajtów zamiast 10 intów',
        '`reserve(10)` zmienia tylko pojemność (`capacity`), a `v.size()` nadal wynosi `0` — zapis pod `v[0]` to Undefined Behavior (wyjście poza zakres)',
      ],
      correct: 3,
      explanation: 'Aby utworzyć `10` elementów o indeksach `0..9`, trzeba użyć `v.resize(10)` lub konstruktora `vector<int> v(10)`. `reserve(10)` służy jedynie do uniknięcia realokacji przy późniejszym `push_back`.',
      whyWrong: [
        'Operator `[]` zmienia istniejące elementy, gdy `i < v.size()`.',
        '`v.size()` po `reserve(10)` nadal wynosi `0`!',
        '`reserve(10)` rezerwuje pamięć na 10 obiektów typu `int`, ale ich nie konstruuje.',
        'Poprawna odpowiedź — `reserve` vs `resize`.',
      ],
      examTip: '`v.resize(n)` → zmienia `size()` (tworzy elementy); `v.reserve(n)` → zmienia tylko `capacity()`.',
    },
    {
      id: 'opq8-8',
      q: 'Co wypisze kod C#: `string s = "kat"; string t = s; t = t.ToUpper(); Console.WriteLine(s + "-" + t);`?',
      options: ['kat-KAT', 'kat-kat', 'Błąd kompilacji', 'KAT-KAT'],
      correct: 0,
      explanation: '`string` w C# (tak jak w Pythonie i Javie) jest **niemutowalny**: `t.ToUpper()` zwraca zupełnie nowy obiekt napisu, nie zmieniając `s`.',
      whyWrong: [
        'Poprawna odpowiedź — `kat-KAT`.',
        '`t` dostało nowy napis wielkimi literami.',
        'Kod jest w pełni poprawny.',
        '`ToUpper()` nie modyfikuje napisu w miejscu.',
      ],
      examTip: 'W C++ `std::string` JEST mutowalny (`s[0] = \'K\'` działa w miejscu), natomiast w C#, Pythonie i JS napisy są niemutowalne!',
    },
    {
      id: 'opq8-9',
      q: 'W jaki sposób w Pythonie zainicjalizujesz poprawnie macierz `3 x 4` wypełnioną zerami tak, aby zmiana `m[0][0] = 1` NIE zmieniała innych wierszy?',
      options: [
        '`m = (0 * 4) * 3`',
        '`m = [[0] * 4 for _ in range(3)]`',
        '`m = [[0] * 4] * 3`',
        '`m = [[0 for _ in range(3)]] * 4`',
      ],
      correct: 1,
      explanation: 'Zewnętrzne `for _ in range(3)` przy każdej iteracji tworzy nową, niezależną listę `[0, 0, 0, 0]`.',
      whyWrong: [
        'To daje liczbę całkowitą `0`.',
        'Poprawna odpowiedź — 3 odrębne listy wierszy.',
        'Zewnętrzne `* 3` powiela tę samą referencję do jednego wiersza.',
        'Odwrócone wymiary ORAZ zewnętrzne `* 4` współdzielące referencję.',
      ],
      examTip: 'Zawsze używaj list comprehension dla zagnieżdżonych list w Pythonie!',
    },
    {
      id: 'opq8-10',
      q: 'W tablicy sum prefiksowych dla `a = [3, 1, 4, 1, 5]` (indeksy `0..4`) zbudowano `P = [0, 3, 4, 8, 9, 14]`. Jakim wyrażeniem policzysz sumę podtablicy `a[1..3]` (`1 + 4 + 1 = 6`)?',
      options: ['`P[4] - P[2]`', '`P[3] - P[1]`', '`P[4] - P[1]`', '`P[3] - P[0]`'],
      correct: 2,
      explanation: 'Wzór na sumę `[L..R]` to `P[R + 1] - P[L]`. Dla `L = 1, R = 3`: `P[4] - P[1] = 9 - 3 = 6`.',
      whyWrong: [
        '`P[4] - P[2] = 9 - 4 = 5` (suma `a[2..3]`).',
        '`P[3] - P[1] = 8 - 3 = 5` (brak elementu `a[3]`).',
        'Poprawna odpowiedź — `9 - 3 = 6`.',
        '`P[3] - P[0] = 8` (suma `a[0..2]`).',
      ],
      examTip: 'Sprawdzaj na pojedynczym elemencie `L = R = 1`: `P[2] - P[1] = 4 - 3 = 1 = a[1]`. Zgadza się!',
    },
    {
      id: 'opq8-11',
      q: 'W teście automatycznym funkcji `isValidAge(age)` akceptującej `[18..65]` wykryto błąd: dla `18` zwraca `false` (bo programista napisał `age > 18` zamiast `age >= 18`). Która technika testowania wykryła ten błąd najskuteczniej?',
      options: [
        'Statyczne skanowanie CSS',
        'Testowanie wydajnościowe pod obciążeniem',
        'Test dymny (Smoke Test)',
        'Analiza wartości brzegowych (BVA)',
      ],
      correct: 3,
      explanation: 'Błąd `<` vs `<=` jest klasycznym błędem granicznym, który BVA wykrywa natychmiast badając `17, 18, 19, 64, 65, 66`.',
      whyWrong: [
        'CSS nie dotyczy logiki walidacji wieku.',
        'Testy wydajnościowe badają czas i pamięć, nie logikę granic.',
        'Smoke test sprawdza ogólne uruchomienie systemu.',
        'Poprawna odpowiedź — BVA.',
      ],
      examTip: 'W zadaniach testowych na II etapie zawsze podawaj konkretne liczby brzegowe jako dowód testów.',
    },
    {
      id: 'opq8-12',
      q: 'Która z poniższych linii w C++ poprawnie wypisze napis `"OK"` tylko wtedy, gdy klucz `"admin"` istnieje w mapie `std::map<string, int> m`, NIE modyfikując przy tym rozmiaru mapy?',
      options: [
        'if (m.find("admin") != m.end()) cout << "OK";',
        'if (m["admin"]) cout << "OK";',
        'if (m["admin"] != 0) cout << "OK";',
        'if (m.at("admin") >= 0) cout << "OK";',
      ],
      correct: 0,
      explanation: '`find` (oraz `count` / C++20 `contains`) nigdy nie wstawia brakującego klucza do mapy. `m["admin"]` tworzy nowy wpis z wartością `0`, a `m.at("admin")` rzuca wyjątek `std::out_of_range`!',
      whyWrong: [
        'Poprawna odpowiedź — `find(...) != end()` nie mutuje mapy i nie rzuca wyjątku.',
        '`m["admin"]` także mutuje mapę.',
        '`m["admin"]` wstawia klucz `"admin"` z wartością `0`, zwiększając `m.size()`!',
        '`m.at("admin")` rzuci wyjątek `out_of_range`, jeśli klucza nie ma.',
      ],
      examTip: 'W C++20 najczytelniej pisać `if (m.contains("admin"))`.',
    },
  ],

  examTasks: [
    {
      id: 'oitp-task-08-1',
      deptId: 'oitp-08',
      topicId: 'opn8-2',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 1',
      source: 'OIT_TIF • Debugging wycinków w 2 językach',
      title: 'C++ `substr` vs JavaScript `slice` i przepełnienie `int`',
      maxPoints: 5,
      difficulty: 'standard',
      prompt: 'Porównaj wyniki dwóch krótkich programów i oblicz wartość zmiennej w trzecim.',
      codeSnippet: {
        lang: 'C++ / JS',
        title: 'Zadanie 1 (0–5 pkt)',
        code: `// Fragment A (C++):
string s = "TELEKOMUNIKACJA";
cout << s.substr(4, 3);

// Fragment B (JavaScript):
const t = "TELEKOMUNIKACJA";
console.log(t.slice(4, 7));`,
      },
      hint: 'W C++ `substr(4, 3)` bierze 3 znaki od indeksu 4; w JS `slice(4, 7)` bierze indeksy 4, 5, 6.',
      subtasks: [
        {
          num: '1.1',
          maxPoints: 2,
          type: 'text',
          prompt: 'Co wypisze Fragment A (C++), a co Fragment B (JS)? Wpisz oba wyniki oddzielone spacją.',
          inputLabel: 'Wynik A i B:',
          placeholder: 'np. ABC ABC',
          expectedText: 'KOM KOM',
          caseSensitive: true,
          officialAnswer: 'KOM KOM',
          solutionSteps: ['Indeksy: `0=T,1=E,2=L,3=E,4=K,5=O,6=M`. Oba wycinają `KOM`!'],
          ckeKey: ['2 pkt za odpowiedź `KOM KOM`.'],
        },
        {
          num: '1.2',
          maxPoints: 3,
          type: 'numeric',
          prompt: 'Dla tablicy `a = [2, -1, 3, -2, 4]` ile spójnych podtablic ma sumę równą dokładnie `4`?',
          expectedValue: 3,
          tolerance: 0,
          officialAnswer: '3',
          solutionSteps: [
            'Podtablice o sumie `4`:',
            '1) `[2, -1, 3]` (suma `4`)',
            '2) `[2, -1, 3, -2, 4]` → suma to `6` (nie!)',
            'Sprawdźmy wszystkie: indeksy `[0..2]` = `2-1+3 = 4`; indeksy `[1..4]` = `-1+3-2+4 = 4`; indeks `[4..4]` = `[4] = 4`.',
            'Łącznie **3** podtablice!',
          ],
          ckeKey: ['3 pkt za wynik 3.'],
        },
      ],
    },
    {
      id: 'oitp-task-08-2',
      deptId: 'oitp-08',
      topicId: 'opn8-3',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 2',
      source: 'OIT_TIF • Sumy prefiksowe i dwa wskaźniki',
      title: 'Zliczanie przedziałów i optymalizacja pętli',
      maxPoints: 5,
      difficulty: 'standard',
      prompt: 'Dana jest tablica `a = [1, 4, 2, 10, 2, 3, 1, 0, 20]` (9 elementów). Wyznacz maksymalną sumę spójnego podciągu długości dokładnie `k = 4` (okno przesuwne Sliding Window).',
      hint: 'Przesuwaj okno długości 4 po tablicy i znajdź maksimum.',
      subtasks: [
        {
          num: '2.1',
          maxPoints: 5,
          type: 'numeric',
          prompt: 'Podaj maksymalną sumę dowolnych 4 kolejnych elementów tablicy `a`.',
          expectedValue: 24,
          tolerance: 0,
          officialAnswer: '24 (3 + 1 + 0 + 20)',
          solutionSteps: [
            'Kolejne okna długości 4:',
            '`1+4+2+10 = 17`',
            '`4+2+10+2 = 18`',
            '`2+10+2+3 = 17`',
            '`10+2+3+1 = 16`',
            '`2+3+1+0 = 6`',
            '`3+1+0+20 = 24`. Maksimum = `24`.',
          ],
          ckeKey: ['5 pkt za wynik 24.'],
        },
      ],
    },
    {
      id: 'oitp-task-08-3',
      deptId: 'oitp-08',
      topicId: 'opn8-1',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 3',
      source: 'OIT_TIF • Pełna symulacja analizy kodu',
      title: 'Debugowanie funkcji w C# i Pythonie',
      maxPoints: 5,
      difficulty: 'rozszerzony',
      prompt: 'W obu fragmentach jest typowy błąd lub niuans językowy — wyznacz dokładny wynik działania programu.',
      codeSnippet: {
        lang: 'Python',
        title: 'Filtracja i kopia',
        code: `def process(items):
    res = [x * 2 for x in items if x > 0]
    items = []
    return sum(res)

nums = [3, -2, 5, 0]
ans = process(nums)
print(ans, len(nums))`,
      },
      hint: '`items = []` wewnątrz funkcji przypina lokalną etykietę `items` do nowej pustej listy — nie modyfikuje `nums` na zewnątrz!',
      subtasks: [
        {
          num: '3.1',
          maxPoints: 5,
          type: 'text',
          prompt: 'Co wypisze `print(ans, len(nums))`?',
          inputLabel: 'Wyjście Pythona:',
          placeholder: 'np. 10 3',
          expectedText: '16 4',
          officialAnswer: '16 4',
          solutionSteps: [
            'Dodatnie w `nums` to `3` i `5`; `res = [6, 10]`, więc `ans = 16`.',
            '`items = []` zmienia tylko zmienną lokalną `items`, nie listę `nums` (dopiero `items.clear()` zmieniłoby `nums`!).',
            'Zatem `len(nums) = 4`. Wyjście: `16 4`.',
          ],
          ckeKey: ['5 pkt za odpowiedź `16 4`.'],
        },
      ],
    },
  ],

  exam: {
    title: 'SYMULATOR II ETAPU (Okręgowego) — Blok Programistyczny (40 pkt / 60 min)',
    tabLabel: 'Symulator II etapu',
    badge: 'SYMULATOR II ETAPU • 20 PYTAŃ + 4 ZADANIA (40 PKT)',
    description:
      'Pełny, wierny Regulaminowi (§ 4 ust. 2.5) symulator zawodów II stopnia (okręgowych) OIT_TIF! Składa się z **20 pytań testowych** (po 1 pkt = 20 pkt) oraz **4 zadań praktycznych** (po 5 pkt = 20 pkt), łącznie **40 pkt w 60 minut**.',
    headerHint: 'Symulator II etapu (40 pkt / 60 min) — najpierw 20 pytań testowych, potem 4 zadania praktyczne!',
    timeLimitMin: 60,
    tasks: [
      { id: 'ex-oitp-08-1', title: 'Test 1/20 — Remis II etapu', maxPoints: 1, prompt: 'Co rozstrzyga jako PIERWSZE remis punktowy na zawodach II stopnia (okręgowych) OIT_TIF?', options: ['Krótszy czas rozwiązania', 'Większa liczba punktów z testu', 'Większa liczba punktów z zadania IV', 'Średnia ocen'], correct: 1, officialAnswer: 'Większa liczba punktów z testu', shortExplanation: '§ 4 ust. 2.7: test → zad. I → zad. II → zad. III → zad. IV → czas testu.' },
      { id: 'ex-oitp-08-2', title: 'Test 2/20 — Liczba finalistów', maxPoints: 1, prompt: 'Ilu uczestników w każdym bloku kwalifikuje się z zawodów okręgowych do finału ogólnopolskiego?', options: ['10 najlepszych', '55 najlepszych', '40 najlepszych', '100 najlepszych'], correct: 2, officialAnswer: '40 najlepszych', shortExplanation: '§ 4 ust. 2.6: 40 najlepszych w każdym bloku.' },
      { id: 'ex-oitp-08-3', title: 'Test 3/20 — SOLID', maxPoints: 1, prompt: 'Klasa `Eksport` obsługuje jednocześnie logikę podatkową, generowanie PDF i wysyłkę SMTP. Którą zasadę SOLID łamie najbardziej?', options: ['LSP', 'ISP', 'DIP', 'SRP (Single Responsibility)'], correct: 3, officialAnswer: 'SRP', shortExplanation: 'Jedna klasa ma trzy różne powody do zmiany — narusza SRP.' },
      { id: 'ex-oitp-08-4', title: 'Test 4/20 — Testy BVA', maxPoints: 1, prompt: 'Hasło musi mieć długość od `8` do `32` znaków. Które długości leżą dokładnie na granicach BVA (2-wartościowego)?', options: ['7, 8, 32, 33', '0, 8, 16, 32', '1, 8, 32, 64', '7, 9, 31, 33'], correct: 0, officialAnswer: '7, 8, 32, 33', shortExplanation: 'Min-1, Min, Max, Max+1.' },
      { id: 'ex-oitp-08-5', title: 'Test 5/20 — C++ STL', maxPoints: 1, prompt: 'Który kontener STL gwarantuje dostęp po indeksie w $O(1)$ oraz szybkie `push_front` i `push_back` w $O(1)$?', options: ['std::list', 'std::deque', 'std::set', 'std::vector'], correct: 1, officialAnswer: 'std::deque', shortExplanation: '`deque` wspiera O(1) na obu końcach oraz dostęp `[i]` w O(1).' },
      { id: 'ex-oitp-08-6', title: 'Test 6/20 — C++ pamięć', maxPoints: 1, prompt: 'Który inteligentny wskaźnik używa wyłącznej własności i nie pozwala na kopiowanie?', options: ['std::weak_ptr', 'surowy T*', 'std::unique_ptr', 'std::shared_ptr'], correct: 2, officialAnswer: 'std::unique_ptr', shortExplanation: '`unique_ptr` ma usunięty konstruktor kopiujący; można go przenosić przez `std::move`.' },
      { id: 'ex-oitp-08-7', title: 'Test 7/20 — C# typy', maxPoints: 1, prompt: 'Jaki będzie wynik C#: `int? x = null; Console.WriteLine(x ?? 5);`?', options: ['0', 'Wyjątek NullReferenceException', 'null', '5'], correct: 3, officialAnswer: '5', shortExplanation: 'Operator `??` zwraca prawą stronę (`5`), gdy lewa jest `null`.' },
      { id: 'ex-oitp-08-8', title: 'Test 8/20 — C# LINQ', maxPoints: 1, prompt: 'Co zwraca `new[] { 1, 2, 2, 3 }.All(x => x > 0)`?', options: ['true', '4', 'Wyjątek', 'false'], correct: 0, officialAnswer: 'true', shortExplanation: 'Wszystkie elementy tablicy są dodatnie (`> 0`).' },
      { id: 'ex-oitp-08-9', title: 'Test 9/20 — Python', maxPoints: 1, prompt: 'Co zwróci w Pythonie wyrażenie `list(range(2, 9, 3))`?', options: ['[3, 6, 9]', '[2, 5, 8]', '[2, 5]', '[2, 5, 8, 9]'], correct: 1, officialAnswer: '[2, 5, 8]', shortExplanation: 'Start `2`, krok `3`, stop `< 9` → `2, 5, 8`.' },
      { id: 'ex-oitp-08-10', title: 'Test 10/20 — Visual Basic', maxPoints: 1, prompt: 'Jakim słowem kluczowym w VB.NET wymusza się skrócone wartościowanie logiczne `OR` (odpowiednik `||`)?', options: ['AndAlso', 'Or', 'OrElse', 'Xor'], correct: 2, officialAnswer: 'OrElse', shortExplanation: 'W VB.NET leniwe operatory logiczne to `AndAlso` i `OrElse`.' },
      { id: 'ex-oitp-08-11', title: 'Test 11/20 — HTML5', maxPoints: 1, prompt: 'Który atrybut znacznika `<form>` jest wymagany do wysłania binarnego pliku przez HTTP `POST`?', options: ['method="GET"', 'enctype="text/plain"', 'enctype="application/json"', 'enctype="multipart/form-data"'], correct: 3, officialAnswer: 'enctype="multipart/form-data"', shortExplanation: 'Upload plików wymaga `method="POST"` i `enctype="multipart/form-data"`.' },
      { id: 'ex-oitp-08-12', title: 'Test 12/20 — JavaScript', maxPoints: 1, prompt: 'Co zwróci w JS: `[10, 5, 2].sort()[0]`?', options: ['10', 'undefined', '2', '5'], correct: 0, officialAnswer: '10', shortExplanation: 'Domyślne `.sort()` sortuje tekstowo (`"10" < "2" < "5"`), więc na indeksie `0` ląduje `10`!' },
      { id: 'ex-oitp-08-13', title: 'Test 13/20 — PHP 8', maxPoints: 1, prompt: 'Gdzie w PHP przechowuje się dane tablicy `$_SESSION`?', options: ['W `localStorage` przeglądarki', 'Po stronie serwera (przeglądarka ma tylko ID sesji)', 'W kodzie HTML w ukrytym inpucie', 'W nagłówku URL zawsze w postaci jawnej'], correct: 1, officialAnswer: 'Po stronie serwera', shortExplanation: 'Dane sesji PHP żyją na serwerze; klient otrzymuje identyfikator `PHPSESSID`.' },
      { id: 'ex-oitp-08-14', title: 'Test 14/20 — SQL', maxPoints: 1, prompt: 'Która postać normalna eliminuje zależności przechodnie między atrybutami niekluczowymi?', options: ['1NF', '2NF', '3NF', '0NF'], correct: 2, officialAnswer: '3NF', shortExplanation: '3NF usuwa zależności przechodnie (`PK → A → B`).' },
      { id: 'ex-oitp-08-15', title: 'Test 15/20 — PostgreSQL', maxPoints: 1, prompt: 'Jakim operatorem w PostgreSQL wykonuje się wyszukiwanie wzorca tekstowego bez rozróżniania wielkości liter?', options: ['LIKE', 'MATCHES', 'CONTAINS', 'ILIKE'], correct: 3, officialAnswer: 'ILIKE', shortExplanation: '`LIKE` w PostgreSQL rozróżnia wielkość liter; `ILIKE` ją ignoruje.' },
      { id: 'ex-oitp-08-16', title: 'Test 16/20 — Algorytmy', maxPoints: 1, prompt: 'Jaka jest złożoność wyszukania najkrótszej ścieżki w grafie z krawędziami o wagach ujemnych (bez cykli ujemnych) algorytmem Bellmana-Forda?', options: ['$O(V \\cdot E)$', '$O(V + E)$', '$O(E \\log V)$', '$O(V^3)$'], correct: 0, officialAnswer: '$O(V \\cdot E)$', shortExplanation: 'Bellman-Ford wykonuje $V-1$ relaksacji wszystkich $E$ krawędzi.' },
      { id: 'ex-oitp-08-17', title: 'Test 17/20 — KMP', maxPoints: 1, prompt: 'Ile wynosi złożoność pesymistyczna wyszukania wzorca długości $m$ w tekście długości $n$ algorytmem KMP?', options: ['$O(n \\log m)$', '$O(n + m)$', '$O(n^2)$', '$O(n \\cdot m)$'], correct: 1, officialAnswer: '$O(n + m)$', shortExplanation: 'Algorytm Knutha-Morrisa-Pratta ma gwarantowaną złożoność liniową $O(n + m)$.' },
      { id: 'ex-oitp-08-18', title: 'Test 18/20 — OWASP', maxPoints: 1, prompt: 'Który atak polega na zmuszeniu zalogowanej przeglądarki użytkownika do wysłania nieautoryzowanego żądania do serwisu bankowego z innej witryny?', options: ['Buffer Overflow', 'ARP Spoofing', 'CSRF', 'SQL Injection'], correct: 2, officialAnswer: 'CSRF', shortExplanation: 'Cross-Site Request Forgery wykorzystuje automatyczne wysyłanie ciasteczek przez przeglądarkę.' },
      { id: 'ex-oitp-08-19', title: 'Test 19/20 — Kryptografia', maxPoints: 1, prompt: 'Czy zawartość (Payload) standardowego tokena JWT jest poufna przed osobami trzecimi, które go przechwycą?', options: ['Tak — jest zaszyfrowana SHA-256', 'Tak — o ile użyto HS256', 'Tak — jest zaszyfrowana RSA-2048', 'Nie — jest tylko zakodowana w Base64Url'], correct: 3, officialAnswer: 'Nie — jest tylko zakodowana w Base64Url', shortExplanation: 'Podpis JWT chroni integralność, nie poufność danych w Payloadzie.' },
      { id: 'ex-oitp-08-20', title: 'Test 20/20 — HTTP', maxPoints: 1, prompt: 'Która metoda HTTP służy do częściowej aktualizacji zasobu i NIE gwarantuje idempotentności?', options: ['PATCH', 'PUT', 'DELETE', 'GET'], correct: 0, officialAnswer: 'PATCH', shortExplanation: '`GET`, `PUT` i `DELETE` są ze specyfikacji idempotentne; `POST` i `PATCH` mogą nie być idempotentne.' },
      {
        id: 'ex-oitp-08-21',
        title: 'Zadanie praktyczne I (5 pkt) — Ślad algorytmu w C++',
        maxPoints: 5,
        prompt: 'Co dokładnie wypisze poniższy program w C++?',
        codeSnippet: {
          lang: 'C++',
          code: `vector<int> a = {4, 1, 4, 2, 9, 1};
map<int, int> cnt;
for (int x : a) cnt[x]++;
int res = 0;
for (auto& [k, v] : cnt) {
    if (v == 1) res += k;
}
cout << res;`,
        },
        roundingRule: 'Podaj pojedynczą liczbę całkowitą.',
        expectedValue: 11,
        tolerance: 0,
        officialAnswer: '11',
        shortExplanation: 'Zliczenia: `1→2, 2→1, 4→2, 9→1`. Elementy unikalne (`v == 1`) to `2` i `9`, ich suma = `2 + 9 = 11`.',
      },
      {
        id: 'ex-oitp-08-22',
        title: 'Zadanie praktyczne II (5 pkt) — Zapytanie SQL z GROUP BY / HAVING',
        maxPoints: 5,
        prompt:
          'W tabeli `Logi(user_id, akcja)` są wiersze: `(1, "ok"), (1, "err"), (1, "err"), (2, "err"), (3, "ok"), (3, "err"), (3, "err"), (3, "err")`. Ile wierszy (ilu użytkowników) zwróci zapytanie:\n`SELECT user_id FROM Logi WHERE akcja = \'err\' GROUP BY user_id HAVING COUNT(*) >= 2;`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 2,
        tolerance: 0,
        officialAnswer: '2',
        shortExplanation: 'Błędy `err`: `user 1` ma 2, `user 2` ma 1, `user 3` ma 3. Warunek `>= 2` spełniają 2 użytkownicy (`1` i `3`).',
      },
      {
        id: 'ex-oitp-08-23',
        title: 'Zadanie praktyczne III (5 pkt) — Python & JS wyjście kodu',
        maxPoints: 5,
        prompt: 'Jaki będzie dokładny wynik wyrażenia Pythona:\n`sum(x * x for x in [1, 2, 3, 4] if x % 2 == 1)`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 10,
        tolerance: 0,
        officialAnswer: '10',
        shortExplanation: 'Nieparzyste elementy to `1` i `3`: $1^2 + 3^2 = 1 + 9 = 10$.',
      },
      {
        id: 'ex-oitp-08-24',
        title: 'Zadanie praktyczne IV (5 pkt) — Kolejność Event Loop + BVA',
        maxPoints: 5,
        prompt:
          'Podaj 4-znakowy ciąg wypisany przez konsolę JS:\n`console.log("X"); setTimeout(() => console.log("Y"), 0); Promise.resolve().then(() => console.log("Z")); console.log("W");`',
        roundingRule: 'Wpisz 4 wielkie litery bez spacji (np. XWZY).',
        expectedText: 'XWZY',
        caseSensitive: true,
        officialAnswer: 'XWZY',
        shortExplanation: 'Synchronicznie `X`, `W`, potem microtask `Z`, na końcu macrotask `Y` → `XWZY`.',
      },
    ],
  },
};
