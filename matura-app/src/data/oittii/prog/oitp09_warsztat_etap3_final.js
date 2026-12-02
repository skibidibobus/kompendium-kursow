export const oitp09WarsztatEtap3Final = {
  id: 'oitp-09',
  displayNum: 9,
  code: 'DZIAŁ 9',
  title: 'Warsztat Praktyczny — Etap III (Finał Ogólnopolski 0 lub 5 pkt)',
  subtitle: 'Strategia zero-jedynkowa na finał (Jarosław), ekstremalne edge-case’y, zaawansowany PostgreSQL/C++/Python oraz Symulator Zadań Finałowych.',
  duration: 'Etap III • 4 h',
  xp: 300,

  notes: [
    {
      id: 'opn9-1',
      title: 'Zasada finału: 0 albo 5 punktów — dlaczego giną niemal gotowe rozwiązania?',
      badge: 'Finał 0/5 pkt',
      intro:
        'W Regulaminie § 4 ust. 3.3.2–3.3.3 zapisano kluczową regułę finału ogólnopolskiego: **„Uczestnik otrzymuje za każde zadanie praktyczne 0 lub 5 pkt za całkowicie poprawne rozwiązanie. Nie stosuje się punktacji częściowej.”** Jedna niezabezpieczona sytuacja brzegowa kosztuje 5 punktów i często decyduje o tytule Laureata (Top 10).',
      blocks: [
        {
          type: 'table',
          title: 'Lista kontrolna 7 edge-case’ów przed oddaniem zadania finałowego',
          headers: ['Przypadek brzegowy', 'Typowy błąd', 'Jak zabezpieczyć na 5/5 pkt'],
          rows: [
            ['**Puste wejście / $n = 0$ lub $n = 1$**', 'Odwołanie do `v[0]`, dzielenie przez `0`, pętla `i < n - 1` na `size_t`', 'Zawsze dodaj wczesny powrót `if (v.empty()) return ...;` i używaj `(int)v.size()`'],
            ['**Przepełnienie typów (`int` 32-bit)**', 'Sumy / iloczyny $> 2{,}14 \\cdot 10^9$ lub $1 \\ll 40$', 'W C++/C# używaj `long long` (`1LL`) / `long` przy każdej akumulacji i mnożeniu'],
            ['**Liczby ujemne i `0`**', '`%` dla ujemnych w C++ daje ujemną resztę (`-5 % 3 == -2`), a `//` w Pythonie zaokrągla w dół (`-5 // 3 == -2`)', 'Normalizuj resztę w C++: `((a % m) + m) % m`; testuj `0` i wartości ujemne'],
            ['**`NULL` w SQL (`NOT IN`, `AVG`, `JOIN`)**', '`x NOT IN (SELECT y ...)` zwraca **PUSTY WYNIK**, jeśli w podzapytaniu jest choć jeden `NULL`!', 'Używaj **`NOT EXISTS`** albo `WHERE y IS NOT NULL`!'],
            ['**Złożoność czasowa przy $n = 10^5$**', 'Algorytm $O(n^2)$ działa na przykładzie $n=10$, ale przekracza czas na finale', 'Wyszukaj ukrytą złożoność (np. `erase` w środku `vector`, `substr` w pętli, `COUNT(*)` w podzapytaniu skorelowanym)'],
            ['**Precyzja zmiennoprzecinkowa**', '`0.1 + 0.2 == 0.3` to `false` w IEEE 754', 'Pieniądze licz w groszach (`long long` / `DECIMAL` w SQL / `decimal` w C#); porównuj z `eps = 1e-9`'],
            ['**Zapis w trybie bez powrotu / format wyjścia**', 'Dodatkowa spacja na końcu, zła wielkość liter, brak `COALESCE`', 'Czytaj specyfikację formatu wyjścia znak po znaku'],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Śmiertelna pułapka SQL: `NOT IN` z wartością `NULL`!',
          items: [
            'Wyrażenie `5 NOT IN (1, 2, NULL)` jest w SQL równoważne `5 <> 1 AND 5 <> 2 AND 5 <> NULL`, co daje `TRUE AND TRUE AND UNKNOWN = UNKNOWN`! Dlatego podzapytanie z choć jednym `NULL`-em przy `NOT IN` zwraca **zero wierszy**.',
            'Bezpieczna alternatywa na finale: **`WHERE NOT EXISTS (SELECT 1 FROM tabela b WHERE b.id = a.id)`** albo `LEFT JOIN ... WHERE b.id IS NULL`.',
          ],
        },
      ],
    },
    {
      id: 'opn9-2',
      title: 'Zadania finałowe Etapu II i III: modyfikacja kodu, algorytmika i bazy',
      badge: 'Praktyka Finał',
      intro:
        'W III stopniu zadania trwają 60 min (2 zadania w Etapie II) oraz 30 min (1 zadanie w Etapie III dla Laureatów Top 10). Poniżej dwa kompletne wzorce zadań na poziomie finału.',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Wzorzec finałowy: modyfikacja i optymalizacja algorytmu (O(n log n) z zachowaniem stabilności)',
          code: `// Cel: wyznaczyc maksymalna liczbe niezachodzacych na siebie przedzialow [L, R]
// Blad czesto popelniany: sortowanie po poczatku L lub po dlugosci (R - L)!
// Poprawnie (zachlannie): sortuj po KONCU R rosnaco!
struct Interval { long long l, r; };

int maxNonOverlapping(vector<Interval>& segs) {
    if (segs.empty()) return 0;
    sort(segs.begin(), segs.end(), [](const Interval& a, const Interval& b) {
        if (a.r != b.r) return a.r < b.r;
        return a.l < b.l;
    });
    int count = 0;
    long long lastEnd = LLONG_MIN;
    for (const auto& s : segs) {
        if (s.l >= lastEnd) { // stykanie koncami dozwolone (jesli rozlaczne ostro: s.l > lastEnd)
            count++;
            lastEnd = s.r;
        }
    }
    return count;
}`,
        },
        {
          type: 'code',
          lang: 'SQL (PostgreSQL)',
          title: 'Wzorzec finałowy SQL: wykrywanie serii kolejnych dni aktywności (Gaps and Islands)',
          code: `-- Grupowanie kolejnych dni aktywnosci uzytkownika w przedzialy (wyspy)
WITH dni AS (
    SELECT DISTINCT user_id, data_aktywnosci::date AS d
    FROM logi
),
grupy AS (
    SELECT user_id, d,
           d - (ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY d))::int AS grp
    FROM dni
)
SELECT user_id, MIN(d) AS poczatek, MAX(d) AS koniec, COUNT(*) AS dlugosc_serii
FROM grupy
GROUP BY user_id, grp
ORDER BY dlugosc_serii DESC;`,
        },
      ],
    },
  ],

  flashcards: [
    { id: 'opf9-1', front: 'Jak oceniane są zadania praktyczne w Etapie II oraz Etapie III finału ogólnopolskiego (III stopnia) OIT_TIF?', back: 'Wyłącznie binarnie: **0 lub 5 pkt** za całkowicie poprawne rozwiązanie — **bez punktacji częściowej** (§ 4 ust. 3.3.2–3.3.3).', hint: 'Nawet jeden zły przypadek brzegowy zeruje całe zadanie.', category: 'regulamin' },
    { id: 'opf9-2', front: 'Ile czasu mają Laureaci (Top 10) w Etapie III finału w Bloku Programistycznym na 1 zadanie praktyczne?', back: '**30 minut** (w Bloku Teletechnicznym jest to 60 minut).', hint: 'Regulamin § 4 ust. 3.3.3.', category: 'regulamin' },
    { id: 'opf9-3', front: 'Dlaczego `WHERE id NOT IN (SELECT manager_id FROM pracownicy)` może zwrócić 0 wierszy?', back: 'Ponieważ jeśli choć jeden pracownik ma `manager_id = NULL`, warunek `id <> NULL` zwraca `UNKNOWN` i cały `NOT IN` daje fałsz! Użyj **`NOT EXISTS`** lub odfiltruj `IS NOT NULL`.', hint: 'Jedna z najgroźniejszych pułapek SQL na finale.', category: 'sql' },
    { id: 'opf9-4', front: 'Jak poprawnie sortować przedziały `[L, R]` w problemie wyboru maksymalnej liczby rozłącznych przedziałów?', back: 'Rosnąco po **końcu przedziału `R`**! Sortowanie po początku `L` lub po długości `R - L` daje błędne wyniki.', hint: 'Dowód wymienności: im szybciej kończy się wybrany przedział, tym więcej miejsca zostaje dla kolejnych.', category: 'algorytmy' },
    { id: 'opf9-5', front: 'Jak w C++ bezpiecznie policzyć `(a - b) mod m`, gdy `a - b` może być ujemne?', back: '**`((a - b) % m + m) % m`** — w C++ operator `%` dla liczb ujemnych zwraca wartość ujemną (np. `-2 % 5 == -2`).', hint: 'W Pythonie `%` z dodatnim `m` zawsze zwraca `[0, m-1]`.', category: 'cpp' },
    { id: 'opf9-6', front: 'Jaką techniką SQL rozwiązuje się problem „Gaps and Islands” (najdłuższa seria kolejnych dni z rzędu)?', back: 'Odejmowaniem `ROW_NUMBER() OVER (PARTITION BY ... ORDER BY dzien)` od daty `dzien` — kolejne dni dają **stałą wartość grupy**!', hint: 'Pamiętaj o `DISTINCT` na datach przed numeracją, jeśli w jednym dniu może być kilka logów.', category: 'sql' },
    { id: 'opf9-7', front: 'Dlaczego do obliczeń finansowych w C# należy używać typu `decimal` zamiast `double`, a w SQL `NUMERIC/DECIMAL` zamiast `FLOAT`?', back: 'Typy binarne zmiennoprzecinkowe (`double`/`float`) nie reprezentują dokładnie ułamków dziesiętnych takich jak `0.1` (`0.1 + 0.2 != 0.3`). `decimal` i `NUMERIC` używają podstawy 10.', hint: 'Alternatywa w C++: przechowywanie kwot w groszach jako `long long`.', category: 'typy' },
    { id: 'opf9-8', front: 'Ile procent możliwych punktów na zawodach III stopnia daje tytuł Finalisty OIT_TIF?', back: '**Powyżej 30%** punktów możliwych do zdobycia w zawodach III stopnia (§ 8 ust. 1.1). Top 10 w bloku otrzymuje tytuł **Laureata**.', hint: 'Maksimum po Etapie I (30) + II (10) to 40 pkt (plus 5 pkt w Etapie III dla Top 10).', category: 'regulamin' },
    { id: 'opf9-9', front: 'Jak złożyć odwołanie na finale III stopnia OIT_TIF, jeśli nie zgadzasz się z oceną?', back: 'Pisemnie do Przewodniczącego lub Wiceprzewodniczącego Komitetu Głównego w terminie **1 godziny** od ogłoszenia wyników w miejscu zawodów (§ 6 ust. 2.2).', hint: 'Na I i II stopniu termin wynosi 3 dni.', category: 'regulamin' },
    { id: 'opf9-10', front: 'Co się stanie w Pythonie przy bardzo głębokiej rekurencji (np. DFS na grafie łańcuchowym o $n = 10^5$ wierzchołkach)?', back: 'Program rzuci `RecursionError` (domyślny limit stosu w Pythonie to **1000** ramek). Należy zwiększyć `sys.setrecursionlimit(...)` lub przepisać DFS iteracyjnie na własny stos!', hint: 'W C++ przy $n = 10^5$ głęboka rekurencja też potrafi przepełnić stos (Stack Overflow) na systemach z małym limitem stosu — iteracyjny DFS/BFS jest bezpieczniejszy.', category: 'python' },
    { id: 'opf9-11', front: 'Jaka jest różnica w C# między `==` a `.Equals()` dla dwóch zmiennych typu `object` przechowujących tę samą liczbę `int` (`object a = 5; object b = 5;`)?', back: '`a == b` porównuje **referencje** dwóch oddzielnie zapakowanych (boxed) obiektów i zwróci **`false`**! `a.Equals(b)` porówna wartości i zwróci **`true`**.', hint: 'Podchwytliwe pytanie z mechanizmu boxing w .NET!', category: 'csharp' },
    { id: 'opf9-12', front: 'Co oznacza skrót **CTE** w SQL i czy w PostgreSQL/MySQL 8 można pisać CTE rekurencyjne?', back: '**Common Table Expression (`WITH ...`)**. Tak — **`WITH RECURSIVE`** pozwala przechodzić hierarchie drzewiaste (np. strukturę pracowników lub kategorii) w jednym zapytaniu SQL!', hint: 'Rekurencyjne CTE składa się z części bazowej (anchor) `UNION ALL` część rekurencyjna.', category: 'sql' },
    { id: 'opf9-13', front: 'Jak w $O(1)$ znaleźć najmniejszy element na stosie oprócz zwykłego `top()`?', back: 'Utrzymując drugi stos pomocniczy (lub pary `(wartość, aktualne_minimum)` na głównym stosie), gdzie przy `push(x)` wkładamy `min(x, curr_min)`.', hint: 'Klasyczne zadanie „MinStack”.', category: 'struktury' },
    { id: 'opf9-14', front: 'Dlaczego `std::endl` w pętli wypisującej $10^5$ linii w C++ spowalnia program?', back: '`std::endl` nie tylko wstawia znak nowej linii, ale też za każdym razem wymusza **`flush()`** bufora wyjścia! Zamiast `endl` używaj `\'\\n\'`.', hint: 'Przy dużym wyjściu `endl` potrafi spowodować TLE mimo dobrego algorytmu!', category: 'cpp' },
    { id: 'opf9-15', front: 'Czym różni się `INNER JOIN` wykonany po `ON a.x = b.x` od `CROSS JOIN`?', back: '`CROSS JOIN` tworzy **iloczyn kartezjański** (każdy z każdym: $|A| \\cdot |B|$ wierszy bez warunku złączenia), a `INNER JOIN` łączy tylko pary spełniające warunek `ON`.', hint: 'W zadaniach finałowych przypadkowy brak warunku `JOIN` mnoży kwoty wielokrotnie!', category: 'sql' },
    { id: 'opf9-16', front: 'W jakim wypadku algorytm `QuickSort` na tablicy posortowanej może przekroczyć limit czasu na testach finałowych?', back: 'Gdy implementacja wybiera jako pivot zawsze pierwszy lub ostatni element — wtedy podział jest maksymalnie niezrównoważony ($1$ i $n-1$) i czas rośnie do **$O(n^2)$**.', hint: 'Rozwiązanie: losowy pivot, mediana z trzech lub `std::sort` (Introsort).', category: 'algorytmy' },
  ],

  quiz: [
    {
      id: 'opq9-1',
      q: 'W bazie PostgreSQL tabela `Pracownicy(id, kierownik_id)` ma rekordy: `(1, NULL), (2, 1), (3, 1)`. Chcemy znaleźć pracowników, którzy NIE są niczyim kierownikiem. Co zwróci `SELECT id FROM Pracownicy WHERE id NOT IN (SELECT kierownik_id FROM Pracownicy);`?',
      options: [
        '0 wierszy (pusty wynik) — z powodu wartości `NULL` w podzapytaniu',
        '2 wiersze: `2` oraz `3`',
        '1 wiersz: `1`',
        'Wszystkie 3 wiersze',
      ],
      correct: 0,
      explanation: 'Podzapytanie zwraca `{NULL, 1}`. Dla każdego `id` warunek `id NOT IN (NULL, 1)` zawiera porównanie `id <> NULL` dające `UNKNOWN`, więc `WHERE` odrzuca wszystkie wiersze!',
      whyWrong: [
        'Poprawna odpowiedź — podchwytliwa pułapka `NOT IN` z `NULL`.',
        'Wynik `2, 3` dostaniemy dopiero po dodaniu `WHERE kierownik_id IS NOT NULL` lub zamianie na `NOT EXISTS`.',
        '`1` właśnie JEST kierownikiem `2` i `3`.',
        'Logika trójwartościowa wyklucza wszystkie wiersze.',
      ],
      examTip: 'Na finale zamiast `NOT IN` zawsze pisz `NOT EXISTS (SELECT 1 FROM ...)`!',
    },
    {
      id: 'opq9-2',
      q: 'Mamy 4 przedziały czasowe rezerwacji sali: `[1, 10]`, `[2, 4]`, `[4, 7]`, `[6, 9]`. Ile maksymalnie niepokrywających się przedziałów (mogą stykać się końcami) można wybrać?',
      options: ['1 (`[1, 10]`)', '2 (`[2, 4]` i `[4, 7]`)', '3', '2 (`[1, 10]` i `[6, 9]`)'],
      correct: 1,
      explanation: 'Sortujemy po końcu `R`: `[2, 4]`, `[4, 7]`, `[6, 9]`, `[1, 10]`. Wybieramy `[2, 4]` (`lastEnd = 4`), potem `[4, 7]` (`4 >= 4`, `lastEnd = 7`). Kolejne zaczynają się przed `7`, więc maksimum to `2`.',
      whyWrong: [
        'Wybór najwcześniej zaczynającego się `[1, 10]` dałby tylko 1 przedział (błąd!).',
        'Poprawna odpowiedź — zachłannie po końcu `R`.',
        'Nie da się wybrać 3 rozłącznych przedziałów z tego zbioru.',
        '`[1, 10]` i `[6, 9]` nakładają się na siebie.',
      ],
      examTip: 'Gdyby stykanie na końcu (`4` i `4`) było niedozwolone (`s.l > lastEnd`), wybralibyśmy `[2, 4]` i `[6, 9]` — nadal 2!',
    },
    {
      id: 'opq9-3',
      q: 'W C# wykonano:\n```csharp\nobject x = 100;\nobject y = 100;\nConsole.WriteLine((x == y) + " " + x.Equals(y));\n```\nCo pojawi się na ekranie?',
      options: ['True True', 'False False', 'False True', 'True False'],
      correct: 2,
      explanation: 'Każde przypisanie `int` do `object` wykonuje osobny **boxing** na stercie. Operator `==` na typie `object` porównuje referencje (`False`), a wirtualna metoda `Equals()` porównuje zapakowane wartości (`True`).',
      whyWrong: [
        '`x == y` porównałoby wartości dopiero po rzutowaniu na `(int)x == (int)y`.',
        '`Equals` poprawnie porównuje wartość `100 == 100`.',
        'Poprawna odpowiedź — różne referencje po boxingu, ale równe wartości.',
        'Odwrotna kolejność.',
      ],
      examTip: 'Identyczna pułapka dotyczy dużych liczb (`> 127`) w `Integer` w Javie!',
    },
    {
      id: 'opq9-4',
      q: 'Co wypisze kod C++: `int x = -5, m = 3; cout << (x % m) << " " << ((x % m + m) % m);`?',
      options: ['1 1', '-2 -2', '2 1', '-2 1'],
      correct: 3,
      explanation: 'W C++ (od C++11) znak reszty `%` odpowiada znakowi dzielnej (`-5 % 3 == -2`). Podwójna formuła `((x % m + m) % m)` normalizuje wynik do `[0, m-1]`, czyli `1`.',
      whyWrong: [
        'W Pythonie `-5 % 3` wynosi `1`, ale w C++ wynosi `-2`.',
        'Drugi wyraz normalizuje znak do dodatniego `1`.',
        'Znak pierwszego wyniku to minus.',
        'Poprawna odpowiedź — `-2 1`.',
      ],
      examTip: 'Przy haszowaniu wielomianowym napisów lub indeksowaniu cyklicznym w C++ zawsze normalizuj odejmowanie przez `+ m` przed `% m`!',
    },
    {
      id: 'opq9-5',
      q: 'Na finale OIT_TIF uczeń w Etapie I (30 pytań / 30 min) zdobył 22 pkt, a w Etapie II (2 zadania po 0/5 pkt) jedno zadanie przeszło wszystkie testy (5 pkt), a drugie miało drobny błąd dla `n = 0`. Ile łącznie punktów ma po Etapie I i II?',
      options: ['27 pkt', '29 pkt', '32 pkt', '31 pkt'],
      correct: 0,
      explanation: 'W finale nie stosuje się punktacji częściowej za zadania praktyczne (§ 4 ust. 3.3.2), więc drugie zadanie otrzymuje `0` pkt. Razem: `22 + 5 + 0 = 27` pkt.',
      whyWrong: [
        'Poprawna odpowiedź — `22 + 5 + 0 = 27 pkt`.',
        'Nie przyznaje się 2 pkt częściowych na III stopniu!',
        'Drugie zadanie nie może dostać 5 pkt przy błędzie dla `n = 0`.',
        'Nie przyznaje się 4 pkt częściowych na III stopniu!',
      ],
      examTip: 'Na finale zawsze poświęć ostatnie 5 minut zadania praktycznego na ręczne sprawdzenie `n = 0`, `n = 1` i maksymalnych wartości wejścia!',
    },
    {
      id: 'opq9-6',
      q: 'W PostgreSQL wykonano zapytanie z rekurencyjnym CTE `WITH RECURSIVE t(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM t WHERE n < 5) SELECT SUM(n) FROM t;`. Jaka będzie wartość `SUM(n)`?',
      options: ['21', '15', 'Nieskończona pętla', '10'],
      correct: 1,
      explanation: 'Kotwica generuje `1`. Kolejne kroki dla `n < 5` produkują `2, 3, 4, 5` (przy `n = 5` warunek `5 < 5` jest fałszywy i rekurencja się kończy). Suma `1+2+3+4+5 = 15`.',
      whyWrong: [
        '21 byłoby dla `n <= 5`.',
        'Poprawna odpowiedź — `1 + 2 + 3 + 4 + 5 = 15`.',
        'Warunek `WHERE n < 5` poprawnie zatrzymuje rekurencję.',
        '10 to suma `1..4`, pominięto `4 + 1 = 5` generowane przy `n = 4`.',
      ],
      examTip: 'Rekurencyjne CTE jest ulubionym narzędziem do zliczania poddrzew w tabelach kategorii czy struktur firmowych.',
    },
    {
      id: 'opq9-7',
      q: 'Jaka jest różnica w działaniu programu JavaScript między `await a(); await b();` a `await Promise.all([a(), b()]);` (zakładając, że `a()` i `b()` to niezależne żądania sieciowe trwające po 500 ms)?',
      options: [
        '`Promise.all` zwraca wynik tylko pierwszego ukończonego żądania',
        '`Promise.all` ignoruje błędy odrzuconych obietnic',
        'Pierwsza wersja wykona się w ~1000 ms (sekwencyjnie), a `Promise.all` w ~500 ms (równolegle)',
        'Obie wykonają się dokładnie w 500 ms',
      ],
      correct: 2,
      explanation: 'Dwa kolejne `await` czekają jedno po drugim (1000 ms). `Promise.all` uruchamia oba zapytania naraz i zwraca tablicę wyników w ~500 ms (ale odrzucenie dowolnego z nich odrzuca całe `Promise.all` — do tolerancji błędów służy `Promise.allSettled`).',
      whyWrong: [
        'Wynik tylko pierwszego wyścigu daje `Promise.race` / `Promise.any`.',
        '`Promise.all` działa w trybie fail-fast przy pierwszym odrzuceniu.',
        'Poprawna odpowiedź — zrównoleglenie I/O oszczędza połowę czasu.',
        'Drugie `await b()` nie wystartuje, dopóki `a()` się nie zakończy.',
      ],
      examTip: 'Zapamiętaj 4 kombinatory JS: `all` (wszystkie lub fail-fast), `allSettled` (wszystkie ze statusami), `race` (pierwszy rozstrzygnięty), `any` (pierwszy spełniony sukcesem).',
    },
    {
      id: 'opq9-8',
      q: 'W programie C++ do obliczania $3^k$ dla dużych liczb całkowitych użyto funkcji `std::pow(3, 38)` z `<cmath>` i przypisano wynik do `long long`. Jakie zagrożenie kryje się w użyciu `std::pow` dla liczb całkowitych powyżej $2^{53}$?',
      options: [
        '`std::pow` nie obsługuje wykładników powyżej 30',
        'Żadne — `double` przechowuje dokładnie wszystkie liczby 64-bitowe',
        '`std::pow` zwraca typ `string`',
        '`std::pow` operuje na typie `double` (53 bity mantysy), przez co dla $3^{38} \\approx 1{,}35 \\cdot 10^{18} > 2^{53}$ traci dokładność jedności — należy używać binarnego potęgowania całkowitego',
      ],
      correct: 3,
      explanation: 'Typ `double` ma 53 bity precyzji mantysy ($2^{53} \\approx 9{,}0 \\cdot 10^{15}$). Potęgi niebędące potęgami dwójki powyżej $2^{53}$ (jak $3^{38} \\approx 1{,}35 \\cdot 10^{18}$) tracą najmłodsze cyfry w `double`, co psuje wynik zadania całkowitoliczbowego (0 pkt na finale!).',
      whyWrong: [
        'Obsługuje duże wykładniki, ale kosztem utraty precyzji jedności powyżej $2^{53}$.',
        '64-bitowy `long long` ma 63 bity wartości (więcej niż 53-bitowa mantysa `double`).',
        '`std::pow` zwraca `double`.',
        'Poprawna odpowiedź — zawsze używaj arytmetyki całkowitej (np. szybkiego potęgowania lub `1LL << k` dla potęg dwójki), nigdy `double pow()`.',
      ],
      examTip: 'Zakaz używania `pow()` z `<cmath>` w algorytmach całkowitych w C++ to jedna z najważniejszych zasad olimpijskich!',
    },
    {
      id: 'opq9-9',
      q: 'Która metoda na pustej tablicy liczb w Pythonie, C++ i SQL sprawi najwięcej niespodzianek, jeśli nie dodasz warunku brzegowego?',
      options: [
        'Wszystkie z nich: `max([])` w Pythonie rzuca `ValueError`, `v.back()` na pustym `vector` w C++ to UB, a `SUM(x)` w SQL zwraca `NULL`',
        'Tylko SQL zwraca wyjątek',
        'Tylko `max([])` w Pythonie rzuca błąd; C++ i SQL zwracają 0',
        'Wszystkie zwracają bezpiecznie `0`',
      ],
      correct: 0,
      explanation: 'Każdy z tych trzech języków ma własne zachowanie na pustym zbiorze: Python `ValueError`, C++ Undefined Behavior, SQL `NULL`.',
      whyWrong: [
        'Poprawna odpowiedź — w finale sprawdzaj puste kolekcje w każdym języku osobno.',
        'SQL akurat nie rzuca wyjątku, tylko zwraca `NULL`.',
        '`v.back()` na pustym `std::vector` w C++ to klasyczny segfault/UB.',
        'Żadne z nich nie zwraca automatycznie `0` na pustym zbiorze!',
      ],
      examTip: 'W Pythonie od wersji 3.4 możesz bezpiecznie użyć `max(lista, default=0)`.',
    },
    {
      id: 'opq9-10',
      q: 'W jaki sposób algorytm **Kruskala** znajduje MST grafu ważonego w czasie $O(E \\log E)$?',
      options: [
        'Oblicza macierz potęg sąsiedztwa',
        'Sortuje wszystkie krawędzie rosnąco wg wagi i dodaje każdą, której końce należą do różnych składowych w strukturze Union-Find (DSU)',
        'Zaczyna od losowego wierzchołka i uruchamia BFS po najkrótszych krawędziach bez sprawdzania cykli',
        'Usuwa wierzchołki o najmniejszym stopniu',
      ],
      correct: 1,
      explanation: 'Kruskal sortuje krawędzie ($O(E \\log E)$), a następnie przez DSU w czasie niemal $O(E)$ odrzuca krawędzie tworzące cykl i łączy rozłączne składowe.',
      whyWrong: [
        'Nie ma związku z MST.',
        'Poprawna odpowiedź — sortowanie krawędzi + DSU.',
        'Budowanie z jednego wierzchołka (z kolejką priorytetową) to algorytm Prima, nie Kruskala.',
        'To nie wyznacza MST.',
      ],
      examTip: 'Aby zamienić MST na **Maksymalne** Drzewo Rozpinające, wystarczy posortować krawędzie malejąco zamiast rosnąco!',
    },
    {
      id: 'opq9-11',
      q: 'Dlaczego w PHP 8 zapis `$a = "0e123"; $b = "0e456"; var_dump($a == $b);` zwraca **`true`**?!',
      options: [
        'Zwraca `false`, nie `true`',
        'Ponieważ `==` w PHP porównuje tylko dwa pierwsze znaki',
        'Ponieważ przy luźnym porównaniu `==` PHP traktuje oba napisy jako liczby w notacji naukowej ($0 \\cdot 10^{123} == 0 \\cdot 10^{456} \\Rightarrow 0 == 0$)',
        'Ponieważ w PHP 8 usunięto operator `==`',
      ],
      correct: 2,
      explanation: 'Słynna „magic hashes” pułapka PHP: łańcuchy pasujące do wzorca `0e<same_cyfry>` przy porównaniu `==` interpretowane są jako `0 * 10^... = 0.0`. Rozwiązanie: zawsze używaj **`===`** (które dla różnych napisów zwróci `false`).',
      whyWrong: [
        'Niestety dla bezpieczeństwa aplikacji — w PHP `==` naprawdę daje tu `true`!',
        'Porównuje całe ciągi (po konwersji numerycznej).',
        'Poprawna odpowiedź — klasyczny powód do bezwzględnego stosowania `===` i `hash_equals()` w PHP!',
        'Operator `==` nadal istnieje w PHP 8.',
      ],
      examTip: 'Nigdy nie porównuj skrótów MD5/SHA ani tokenów przez `==` w PHP — zawsze `===` albo `hash_equals()`!',
    },
    {
      id: 'opq9-12',
      q: 'Jaki będzie czas działania programu w C++, jeśli dla $n = 10^5$ wewnątrz pętli `for (int i = 0; i < n; i++)` umieszczono wywołanie `v.erase(v.begin())` na `std::vector<int>` długości $n$?',
      options: [
        '$O(1)$',
        '$O(n)$ — bo usunięcie pierwszego elementu jest w $O(1)$',
        '$O(n \\log n)$',
        '$O(n^2)$ — bo każde `erase(begin())` przesuwa wszystkie pozostałe elementy wektora w lewo',
      ],
      correct: 3,
      explanation: '`std::vector` przechowuje elementy w ciągłym bloku pamięci, więc usunięcie z początku wymaga przesunięcia $O(n)$ elementów — w pętli daje to $O(n^2)$! Do usuwania z obu końców służy `std::deque` lub `std::queue`.',
      whyWrong: [
        'Nie jest stałe.',
        '$O(1)$ na początku ma `deque` lub `list`, nigdy `vector`.',
        'To koszt sortowania, nie `vector::erase(begin())`.',
        'Poprawna odpowiedź — częsty powód TLE (Time Limit Exceeded) u początkujących.',
      ],
      examTip: 'Podobna pułapka w Pythonie: `lista.pop(0)` działa w $O(n)$! Zamiast tego użyj `collections.deque` i `dq.popleft()` w $O(1)$.',
    },
  ],

  examTasks: [
    {
      id: 'oitp-task-09-1',
      deptId: 'oitp-09',
      topicId: 'opn9-1',
      year: 2027,
      session: 'Symulacja OIT_TIF • Finał (Etap II/III)',
      taskNumber: 'Zadanie 1',
      source: 'OIT_TIF Finał • Kodowanie z edge-case’ami (0 lub 5 pkt)',
      title: 'Szybkie potęgowanie modularne z ujemną podstawą',
      maxPoints: 5,
      difficulty: 'rozszerzony',
      prompt:
        'Dana jest funkcja wyznaczająca wartość wyrażenia $(a^b) \\bmod m$ dla $m = 1000$, gdzie $a$ może być ujemne ($a = -3$), a $b = 5$. Uwaga: w zadaniu wymagana jest **nieujemna** reszta z przedziału $[0, m-1]$.',
      hint: 'Policz $(-3)^5 = -243$, a następnie wyznacz matematyczną resztę z dzielenia przez $1000$ w przedziale $[0, 999]$.',
      subtasks: [
        {
          num: '1.1',
          maxPoints: 5,
          type: 'numeric',
          prompt: 'Jaka jest dokładna matematyczna reszta z przedziału $[0, 999]$ dla $(-3)^5 \\bmod 1000$?',
          expectedValue: 757,
          tolerance: 0,
          officialAnswer: '757',
          solutionSteps: [
            '$(-3)^5 = -243$.',
            'W C++ `-243 % 1000` dałoby `-243` (błąd na finale!).',
            'Poprawna normalizacja: `((-243 % 1000) + 1000) % 1000 = 757` (bo $-243 = -1 \\cdot 1000 + 757$).',
          ],
          ckeKey: ['5 pkt wyłącznie za wynik 757 (0 pkt za -243!).'],
        },
      ],
    },
    {
      id: 'oitp-task-09-2',
      deptId: 'oitp-09',
      topicId: 'opn9-2',
      year: 2027,
      session: 'Symulacja OIT_TIF • Finał (Etap II/III)',
      taskNumber: 'Zadanie 2',
      source: 'OIT_TIF Finał • PostgreSQL Gaps and Islands',
      title: 'Najdłuższa seria kolejnych dni aktywności w SQL',
      maxPoints: 5,
      difficulty: 'rozszerzony',
      prompt:
        'W tabeli `Logi(user_id, dzien)` znajdują się daty logowań użytkownika `user_id = 7`: `2026-11-01`, `2026-11-01`, `2026-11-02`, `2026-11-03`, `2026-11-06`, `2026-11-07`, `2026-11-08`, `2026-11-09`. Zauważ duplikat dnia `2026-11-01`!',
      hint: 'Po usunięciu duplikatów sprawdź dwie serie: `1–3 listopada` oraz `6–9 listopada`.',
      subtasks: [
        {
          num: '2.1',
          maxPoints: 5,
          type: 'numeric',
          prompt: 'Ile dni trwa najdłuższa nieprzerwana seria kolejnych dni aktywności użytkownika `7`?',
          expectedValue: 4,
          tolerance: 0,
          unit: 'dni',
          officialAnswer: '4 dni (2026-11-06 do 2026-11-09)',
          solutionSteps: [
            'Po `SELECT DISTINCT`: `{01, 02, 03}` (długość 3) oraz `{06, 07, 08, 09}` (długość 4).',
            'Gdyby ktoś zapomniał o `DISTINCT`, `ROW_NUMBER()` policzyłby `2026-11-01` dwukrotnie i zepsuł przypisanie grup!',
          ],
          ckeKey: ['5 pkt za wynik 4.'],
        },
      ],
    },
    {
      id: 'oitp-task-09-3',
      deptId: 'oitp-09',
      topicId: 'opn9-2',
      year: 2027,
      session: 'Symulacja OIT_TIF • Finał (Etap III)',
      taskNumber: 'Zadanie 3',
      source: 'OIT_TIF Finał • Programowanie dynamiczne na grafie DAG',
      title: 'Liczba dróg w acyklicznym grafie sieciowym',
      maxPoints: 5,
      difficulty: 'rozszerzony',
      prompt:
        'W skierowanym grafie acyklicznym (DAG) o wierzchołkach `{1, 2, 3, 4, 5}` krawędzie biegną wyłącznie w przód: `1→2`, `1→3`, `2→3`, `2→4`, `3→4`, `3→5`, `4→5`. Ile różnych ścieżek prowadzi z wierzchołka `1` do `5`?',
      hint: 'Policz kolejno `ways[1] = 1`, `ways[2]`, `ways[3]`, `ways[4]`, `ways[5]`.',
      subtasks: [
        {
          num: '3.1',
          maxPoints: 5,
          type: 'numeric',
          prompt: 'Podaj łączną liczbę różnych ścieżek z `1` do `5`.',
          expectedValue: 5,
          tolerance: 0,
          officialAnswer: '5',
          solutionSteps: [
            '`ways[1] = 1`',
            '`ways[2] = ways[1] = 1` (`1→2`)',
            '`ways[3] = ways[1] + ways[2] = 1 + 1 = 2` (`1→3`, `1→2→3`)',
            '`ways[4] = ways[2] + ways[3] = 1 + 2 = 3` (`1→2→4`, `1→3→4`, `1→2→3→4`)',
            '`ways[5] = ways[3] + ways[4] = 2 + 3 = 5`.',
          ],
          ckeKey: ['5 pkt za wynik 5.'],
        },
      ],
    },
  ],

  exam: {
    title: 'SYMULATOR FINAŁU — Część Praktyczna (Zadania 0 lub 5 pkt / 60 min)',
    tabLabel: 'Symulator Finału (Zadania)',
    badge: 'FINAŁ III STOPIEŃ • ZADANIA PRAKTYCZNE (0 ALBO 5 PKT)',
    description:
      'Symulacja części praktycznej finału ogólnopolskiego OIT_TIF (wzór Etap II + III). Każde z **3 zadań** jest warte **5 punktów** (łącznie 15 pkt), a na prawdziwym finale obowiązuje zasada **0 albo 5 pkt bez punktów częściowych**! Czas: **60 minut**.',
    headerHint: 'Wpisz bezbłędną odpowiedź końcową — na finale brak punktów częściowych!',
    timeLimitMin: 60,
    tasks: [
      {
        id: 'ex-oitp-09-1',
        title: 'Zadanie Finałowe I (5 pkt) — Zachłanny dobór przedziałów z uwzględnieniem edge-case’u',
        maxPoints: 5,
        prompt:
          'Do systemu spłynęło 6 zadań wsadowych o przedziałach czasu `[start, koniec]` (mogą się stykać na końcach, tj. `start >= poprzedni_koniec`): `[1, 6]`, `[1, 3]`, `[2, 5]`, `[3, 7]`, `[5, 8]`, `[7, 9]`. Ile maksymalnie zadań można wykonać na jednym procesorze?',
        roundingRule: 'Podaj pojedynczą liczbę całkowitą.',
        expectedValue: 3,
        tolerance: 0,
        officialAnswer: '3',
        shortExplanation: 'Sortowanie po końcu: `[1,3]` (wybrany, end=3) → `[2,5]` (kolizja) → `[1,6]` (kolizja) → `[3,7]` (wybrany, `3>=3`, end=7) → `[5,8]` (kolizja) → `[7,9]` (wybrany, `7>=7`). Maksimum = 3.',
      },
      {
        id: 'ex-oitp-09-2',
        title: 'Zadanie Finałowe II (5 pkt) — PostgreSQL `NOT IN` vs `NOT EXISTS` + okna',
        maxPoints: 5,
        prompt:
          'W tabeli `Konta(id, parent_id, saldo)` mamy 4 wiersze: `(1, NULL, 100), (2, 1, 50), (3, 1, 200), (4, 3, 150)`. Ile wyniesie suma `saldo` zwrócona przez zapytanie:\n`SELECT COALESCE(SUM(saldo), 0) FROM Konta k WHERE NOT EXISTS (SELECT 1 FROM Konta c WHERE c.parent_id = k.id);`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 200,
        tolerance: 0,
        officialAnswer: '200',
        shortExplanation: 'Szukamy liści (kont, które nie są niczyim `parent_id`). `1` ma dzieci (2,3); `3` ma dziecko (4). Liście to `2` (`50`) i `4` (`150`). Suma: `50 + 150 = 200`.',
      },
      {
        id: 'ex-oitp-09-3',
        title: 'Zadanie Finałowe III (5 pkt) — Modyfikacja kodu C++ / Edge-case modularny',
        maxPoints: 5,
        prompt:
          'Wyznacz dokładną liczbę wypisaną przez poniższy program C++ (zabezpieczony przed ujemnymi resztami i overflow):',
        codeSnippet: {
          lang: 'C++',
          code: `long long mod = 100;
vector<long long> v = {15, -40, 22, -13};
long long s = 0;
for (long long x : v) {
    s = ((s + x) % mod + mod) % mod;
}
cout << s;`,
        },
        roundingRule: 'Podaj liczbę całkowitą z przedziału [0, 99].',
        expectedValue: 84,
        tolerance: 0,
        officialAnswer: '84',
        shortExplanation: 'Suma elementów: `15 - 40 + 22 - 13 = -16`. Znormalizowane `-16 mod 100` to `(-16 + 100) % 100 = 84`.',
      },
    ],
  },
};
