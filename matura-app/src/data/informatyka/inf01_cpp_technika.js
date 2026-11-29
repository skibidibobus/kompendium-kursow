export const inf01CppTechnika = {
  id: 'inf-01',
  displayNum: 1,
  code: 'DZIAŁ 1',
  title: 'Przypominajka C++ & STL + Technika Arkusza CKE',
  subtitle: 'Architektura matury (50 pkt / 210 min), szybki powrót do C++17/20, STL, wczytywanie plików .txt i pseudokod CKE.',
  duration: '6–8 h (Tydzień 1–2)',
  xp: 220,

  notes: [
    {
      id: 'infn1-1',
      title: 'Architektura matury CKE i standard pracy z plikami',
      badge: 'Podstawa CKE',
      intro:
        'Matura rozszerzona z informatyki (Formuła 2023) trwa **210 minut** i daje maksymalnie **50 punktów**. Od pierwszej minuty pracujesz przy komputerze — nie dzielisz kodu i arkusza na osobne dni.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-inf-01-arkusz',
          title: 'Rysunek 1. Rozkład 50 punktów na maturze rozszerzonej z informatyki',
          caption: 'Każde zadanie praktyczne ma plik *_przyklad.txt z podanymi odpowiedziami — zawsze testuj program najpierw na przykładzie.',
        },
        {
          type: 'prose',
          heading: 'Żelazna procedura zadań programistycznych CKE',
          paragraphs: [
            '1. Zawsze wczytuj dane bezpośrednio z pliku (np. `ifstream fin("liczby.txt");`) i zapisuj wynik do `wynikiX.txt` (np. `ofstream fout("wyniki4.txt");`). Nie wpisuj danych ręcznie na `cin` przy 3000 wierszy.',
            '2. Najpierw uruchom kod na pliku `*_przyklad.txt` i sprawdź, czy Twój wynik zgadza się co do joty z odpowiedzią podaną w treści zadania. Dopiero potem zmień nazwę pliku na właściwą i usuń ewentualne logi debugujące.',
            '3. Oddawaj **wszystkie** wymagane pliki źródłowe (`.cpp`, `.xlsx`, `.accdb`/`.sql`) oraz plik tekstowy `wynikiX.txt` z numerem każdego podpunktu przed odpowiedzią.',
          ],
        },
        {
          type: 'code',
          lang: 'C++',
          title: 'Maturalny szablon startowy (C++17/20 + pliki + szybkie I/O)',
          code: `#include <iostream>
#include <fstream>
#include <vector>
#include <string>
#include <algorithm>
#include <map>
#include <set>

using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    ifstream fin("dane_przyklad.txt"); // przed oddaniem zmień na docelowy plik!
    ofstream fout("wyniki.txt");

    if (!fin) {
        cerr << "Nie udalo sie otworzyc pliku wejsciowego!\\n";
        return 1;
    }

    string linia;
    while (fin >> linia) {
        // przetwarzanie wiersza
    }

    fout << "1.1\\n" << 42 << "\\n";
    return 0;
}`,
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: katalog roboczy w IDE',
          items: [
            'W Code::Blocks / CLion / VS Code upewnij się, że plik `.txt` leży w katalogu roboczym binarki (np. `cmake-build-debug/` w CLion), inaczej `fin.is_open()` zwróci `false` i program wypisze same zera!',
            'Zawsze dodawaj `if (!fin)` — oszczędza to 15 minut szukania błędu w logice, gdy problemem była ścieżka do pliku.',
          ],
        },
      ],
    },
    {
      id: 'infn1-2',
      title: 'Przypominajka C++ i STL pod maturę',
      badge: 'Przypominajka C++',
      intro:
        'Zakładamy, że pamiętasz pętle `for`/`while`, instrukcje `if` i tablice. Poniżej masz **skondensowany zestaw STL i nawyków C++**, który rozwiązuje 95% zadań maturalnych bez pisania struktur od zera.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'std::vector<T> i sortowanie',
              desc: 'Dynamiczna tablica z automatycznym rozmiarem oraz $O(n \\log n)$ sortowanie.',
              details: {
                summary: '`vector<int> a; a.push_back(x); sort(a.begin(), a.end());` — do sortowania malejąco dodaj `greater<>()` lub własną lambdę.',
                bullets: [
                  '`a.size()` zwraca `size_t` (typ bez znaku!) — rzutuj `(int)a.size()` lub używaj `ssize(a)` (C++20), żeby `a.size() - 1` przy pustym wektorze nie dało $2^{64}-1$.',
                  '`sort(v.begin(), v.end(), [](const auto& x, const auto& y){ return x.second > y.second; });`',
                  '`reverse(v.begin(), v.end());` odwraca w $O(n)$.',
                ],
                essayUse: 'W CKE często szukamy $k$-tej liczby od końca albo sortujemy pary wyników.',
              },
            },
            {
              term: 'std::string i znaki ASCII',
              desc: 'Napisy w C++ są modyfikowalne i wspierają wycinki `substr`.',
              details: {
                summary: '`s.substr(pos, len)` wycina podnapis o długości `len` od indeksu `pos`. Uwaga: drugim argumentem jest długość, NIE indeks końcowy!',
                bullets: [
                  'Kod ASCII litery: `(int)s[i]` lub różnica `s[i] - \'a\'` (daje $0..25$).',
                  'Konwersja liczba $\\leftrightarrow$ napis: `to_string(x)`, `stoi(s)`, `stoll(s)`.',
                  'Konwersja z dowolnego systemu o podstawie $p$ (2..36): `stoll(s, nullptr, p)`.',
                ],
                essayUse: 'W zadaniach na napisach `string::npos` oznacza brak wzorca przy `s.find(pat)`.',
              },
            },
            {
              term: 'std::map i std::set',
              desc: 'Zliczanie częstości w $O(\\log n)$ oraz unikalne elementy w porządku rosnącym.',
              details: {
                summary: '`map<string, int> cnt; cnt[klucz]++;` zlicza dowolne słowa lub duże liczby bez konieczności alokacji ogromnej tablicy.',
                bullets: [
                  '`set<int>` automatycznie usuwa duplikaty i trzyma elementy posortowane.',
                  '`unordered_map` daje średnio $O(1)$, ale na maturze `map` dla $n \\le 10^5$ jest w pełni bezpieczny i deterministyczny.',
                  'Iteracja po mapie: `for (auto &[klucz, ile] : cnt)` (C++17).',
                ],
                essayUse: 'Idealne do zliczania najczęstszych słów, dat, identyfikatorów czy unikalnych czynników pierwszych.',
              },
            },
            {
              term: 'long long zamiast int',
              desc: 'Granica `int` to ok. $2{,}14 \\cdot 10^9$ — przepełnienie daje ujemne śmieci.',
              details: {
                summary: 'Gdy mnożysz liczby rzędu $10^5 \\cdot 10^5$ lub sumujesz duże wartości (albo konwertujesz 20-bitowe liczby binarne / liczby do $10^{15}$), używaj `long long` (do $\\approx 9{,}22 \\cdot 10^{18}$).',
                bullets: [
                  'Literał `1LL` przy przesunięciach bitowych: `1LL << 40`, bo `1 << 40` to UB na 32-bitowym `int`.',
                  '`#define` niepotrzebne — wystarczy `using ll = long long;`.',
                ],
                essayUse: 'W zadaniu CKE Maj 2024 „Liczby” w drugim wierszu były liczby do $10^9$ — ich iloczyn błyskawicznie przekracza `int`!',
              },
            },
          ],
        },
        {
          type: 'code',
          lang: 'C++',
          title: 'Najczęstsze idiomy STL na maturze w pigułce',
          code: `using ll = long long;

// 1. Sortowanie + usuwanie duplikatow
vector<int> v = {5, 2, 5, 1, 2};
sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end()); // {1, 2, 5}

// 2. Zliczanie wystapien slow
map<string, int> freq;
for (const string& s : words) freq[s]++;

// 3. Wlasny komparator dla par (najpierw malejaco po wynik, potem rosnaco po nazwie)
vector<pair<int, string>> ranking;
sort(ranking.begin(), ranking.end(), [](const auto& a, const auto& b) {
    if (a.first != b.first) return a.first > b.first;
    return a.second < b.second;
});`,
        },
      ],
    },
    {
      id: 'infn1-3',
      title: 'Pseudokod CKE, indeksowanie od 1 i złożoność obliczeniowa',
      badge: 'Arkusz 1 • Pewniak',
      intro:
        'W zadaniach pisemnych CKE używa własnej konwencji pseudokodu: przypisania `←`, tablic indeksowanych **od 1** (`T[1..n]`) oraz operatorów `div` i `mod`. Brak uwagi na indeksowanie od 1 to jeden z najczęstszych błędów na maturze.',
      blocks: [
        {
          type: 'table',
          title: 'Słownik: Pseudokod CKE ↔ C++',
          headers: ['Pseudokod CKE', 'Znaczenie', 'Odpowiednik w C++'],
          rows: [
            ['`x ← 5`', 'Przypisanie wartości 5 do zmiennej `x`', '`x = 5;`'],
            ['`a div b`', 'Dzielenie całkowitoliczbowe (dla $a,b > 0$)', '`a / b`'],
            ['`a mod b`', 'Reszta z dzielenia', '`a % b`'],
            ['`T[1..n]`', 'Tablica o indeksach od `1` do `n`', '`vector<int> T(n + 1)` (ignoruj `T[0]`)'],
            ['`dopóki warunek`', 'Pętla `while`', '`while (warunek) { ... }`'],
            ['`dla i ← 1, 2, …, n`', 'Pętla `for` włącznie z `n`!', '`for (int i = 1; i <= n; ++i)`'],
            ['`≠`, `≤`, `≥`', 'Relacje porównania', '`!=`, `<=`, `>=`'],
          ],
        },
        {
          type: 'table',
          title: 'Złożoność obliczeniowa — na jakie $n$ wystarczy w C++ (~1 s)?',
          headers: ['Złożoność', 'Przykładowy algorytm', 'Maks. $n$ w C++ (< 1 s)'],
          rows: [
            ['$O(1)$', 'Dostęp do tablicy, wzór arytmetyczny', 'Dowolnie duże'],
            ['$O(\\log n)$', 'Wyszukiwanie binarne, algorytm Euklidesa, szybkie potęgowanie', '$n \\le 10^{18}$'],
            ['$O(\\sqrt{n})$', 'Test pierwszości przez dzielniki do $\\sqrt{n}$', '$n \\le 10^{14}$'],
            ['$O(n)$', 'Liniowy przegląd, Kadane, dwa wskaźniki, sumy prefiksowe', '$n \\le 10^7$'],
            ['$O(n \\log n)$', '`std::sort`, MergeSort, sito Eratostenesa ($O(n \\log \\log n)$)', '$n \\le 10^6$'],
            ['$O(n^2)$', 'Podwójna pętla po parach, sortowanie bąbelkowe', '$n \\le 5\\,000$'],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Zakaz funkcji wbudowanych w Arkuszu 1!',
          items: [
            'Gdy CKE pisze: *„Zabronione jest używanie funkcji wbudowanych (np. konwersji systemów, sort, reverse)”* — nie używaj `stoi`, `to_string`, `sort`, `__gcd` w tym podpunkcie.',
            'Zastąp je prostą pętlą na `div`/`mod` (w pseudokodzie lub podstawowym C++: `while (n > 0) { cyfra = n % 10; n /= 10; }`).',
          ],
        },
      ],
    },
    {
      id: 'infn1-4',
      title: 'Wczytywanie plików .txt: getline, stringstream i znak \\r',
      badge: 'Praktyka Arkusz 2',
      intro:
        'Pliki danych CKE są przygotowywane w systemie Windows i często mają końce linii CRLF (`\\r\\n`), wiersz nagłówkowy albo linie o zmiennej liczbie kolumn rozdzielonych spacjami lub tabulatorami.',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Bezpieczne wczytywanie wiersza z nieznaną liczbą liczb i usuwaniem \\r',
          code: `#include <sstream>

string line;
// Jeśli plik ma nagłówek w pierwszym wierszu, pomiń go:
// getline(fin, line);

while (getline(fin, line)) {
    if (!line.empty() && line.back() == '\\r') line.pop_back();
    if (line.empty()) continue; // pomiń puste linie na końcu pliku

    stringstream ss(line);
    long long x;
    vector<long long> row;
    while (ss >> x) {
        row.push_back(x);
    }
    // teraz row zawiera wszystkie liczby z bieżącego wiersza
}`,
        },
        {
          type: 'quote',
          label: 'Złota zasada debugowania w C++',
          text: 'Jeżeli po wczytaniu pliku z CKE długość napisu `s` jest o 1 większa niż na ekranie (np. `13` zamiast `12`), na końcu linii na Linuksie/macOS został niewidoczny znak `\\r` (CR). Zawsze go usuwaj przy `getline`!',
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff1-1',
      front: 'Jaki jest całkowity czas trwania i maksymalna liczba punktów na maturze rozszerzonej z informatyki (Formuła 2023)?',
      back: '**210 minut** (3,5 h) bez przerwy, maksymalnie **50 punktów**.',
      hint: 'Jedna sesja przy komputerze z IDE, arkuszem i bazą danych.',
      category: 'egzamin',
    },
    {
      id: 'inff1-2',
      front: 'Co robi drugi argument w `s.substr(pos, len)` w C++ (`std::string`)?',
      back: 'Określa **długość** wycinanego podnapisu (liczbę znaków), a NIE indeks końcowy!',
      hint: 'Aby wyciąć znaki od indeksu 2 do 5 włącznie, piszemy `s.substr(2, 4)`.',
      category: 'C++ STL',
    },
    {
      id: 'inff1-3',
      front: 'Dlaczego `i < v.size() - 1` w C++ bywa groźną pułapką, gdy wektor `v` jest pusty?',
      back: '`v.size()` zwraca typ bez znaku (`size_t`), więc `0 - 1` powoduje underflow do ogromnej liczby ($2^{64}-1$) i wyjście poza pamięć!',
      hint: 'Bezpieczny zapis: `(int)v.size() - 1` albo `i + 1 < v.size()`.',
      category: 'pułapka C++',
    },
    {
      id: 'inff1-4',
      front: 'Jaka jest złożoność czasowa `std::sort` w C++ i do jakiego $n$ wykona się bezpiecznie w 1 sekundę?',
      back: '$O(n \\log n)$ — bez problemu działa dla $n \\le 10^6$ (a dla CKE $n \\le 10^5$ w ułamku sekundy).',
      category: 'złożoność',
    },
    {
      id: 'inff1-5',
      front: 'Co oznaczają w pseudokodzie CKE operatory `div` oraz `mod` (dla liczb dodatnich)?',
      back: '`a div b` to dzielenie całkowite (`a / b` w C++), a `a mod b` to reszta z dzielenia (`a % b` w C++).',
      category: 'pseudokod',
    },
    {
      id: 'inff1-6',
      front: 'Od jakiego indeksu CKE domyślnie numeruje tablice w zadaniach z pseudokodem (np. `A[1..n]`)?',
      back: 'Od **1** (a nie od 0 jak w C++). Przy przepisywaniu na C++ najbezpieczniej alokować `vector<int> A(n + 1)` i indeksować `1..n`.',
      category: 'pseudokod',
    },
    {
      id: 'inff1-7',
      front: 'Jaki zakres ma 32-bitowy `int`, a jaki 64-bitowy `long long` w C++?',
      back: '`int`: do ok. $2{,}14 \\cdot 10^9$ ($2^{31}-1$); `long long`: do ok. $9{,}22 \\cdot 10^{18}$ ($2^{63}-1$).',
      category: 'C++ typy',
    },
    {
      id: 'inff1-8',
      front: 'Jak w C++ usunąć z posortowanego `vector<int> v` duplikaty w dwóch linijkach?',
      back: '`sort(v.begin(), v.end());`\n`v.erase(unique(v.begin(), v.end()), v.end());`',
      category: 'C++ STL',
    },
  ],

  quiz: [
    {
      id: 'infq1-1',
      q: 'W pliku `dane.txt` znajduje się liczba $N = 100\\,000$ liczb z przedziału $[1, 10^9]$. Twój algorytm sprawdza wszystkie pary liczb podwójną pętlą `for`. Jaka jest jego złożoność i co się stanie?',
      options: [
        '$O(n \\log n)$ — wykona się w ok. 0,02 s',
        '$O(n^2)$ — ok. $5 \\cdot 10^9$ operacji, program będzie działał za wolno / przekroczy limit',
        '$O(n)$ — wykona się natychmiast',
        '$O(2^n)$ — wywoła przepełnienie stosu',
      ],
      correct: 1,
      explanation: 'Podwójna pętla po wszystkich parach ma złożoność $O(n^2)$. Dla $n = 10^5$ liczba par to $\\frac{n(n-1)}{2} \\approx 5 \\cdot 10^9$, co wymaga kilkunastu sekund lub więcej.',
      examTip: 'Przy $n \\ge 50\\,000$ (jak w `korpo.txt` CKE 2026) zawsze szukaj rozwiązania $O(n)$ lub $O(n \\log n)$.',
    },
    {
      id: 'infq1-2',
      q: 'Co wypisze poniższy kod w C++?\n`string s = "MATURA"; cout << s.substr(2, 3);`',
      options: ['`MAT`', '`TU`', '`TUR`', '`ATURA`'],
      correct: 2,
      explanation: 'Indeksy w `"MATURA"`: 0=M, 1=A, 2=T, 3=U, 4=R, 5=A. `substr(2, 3)` zaczyna od indeksu 2 (`T`) i pobiera 3 znaki: `"TUR"`.',
    },
    {
      id: 'infq1-3',
      q: 'W pseudokodzie CKE zapisano: `dla i ← 1, 2, ..., n wykonuj` oraz dostęp do `A[i]`. Gdy przepisujesz ten algorytm na C++ dla tablicy o $n$ elementach, co musisz zapewnić?',
      options: [
        'Zadeklarować `vector<int> A(n)` i odwoływać się do `A[n]`',
        'Zadeklarować `vector<int> A(n + 1)` i wczytać dane do `A[1]..A[n]` (lub przesunąć indeks o `-1`)',
        'Użyć `A.at(n)` bez zmiany rozmiaru',
        'Zamienić `mod` na `div`',
      ],
      correct: 1,
      explanation: 'W C++ indeksowanie zaczyna się od 0, więc wektor rozmiaru `n` ma indeksy `0..n-1`. Odwołanie do `A[n]` wyszłoby poza pamięć (Undefined Behavior).',
    },
    {
      id: 'infq1-4',
      q: 'Który typ całkowity w C++ bezpiecznie przechowa wynik mnożenia dwóch liczb $a = 100\\,000$ i $b = 100\\,000$?',
      options: [
        '`int` (do $2^{31}-1$)',
        '`short`',
        '`long long` (do $2^{63}-1$)',
        '`unsigned char`',
      ],
      correct: 2,
      explanation: '$10^5 \\cdot 10^5 = 10^{10} > 2{,}14 \\cdot 10^9$ (zakres `int`), dlatego konieczny jest `long long` (pamiętaj też o rzutowaniu `1LL * a * b`, jeśli `a` i `b` są typu `int`!).',
    },
    {
      id: 'infq1-5',
      q: 'W C++ wczytujesz po jednej linii napisy przez `getline(fin, s)` z pliku przygotowanego w Windows. Okazuje się, że `s == "abc"` zwraca `false`, mimo że wiersz wygląda na `abc`. Jaka jest najczęstsza przyczyna?',
      options: [
        '`getline` pomija pierwszą literę wiersza',
        'Na końcu linii pozostał znak powrotu karetki `\\r` (CRLF)',
        'Napis `s` automatycznie zamienia się na wielkie litery',
        '`fin` otwiera plik w trybie zapisu',
      ],
      correct: 1,
      explanation: 'Pliki z Windows używają końców linii `\\r\\n`. `getline` ucina `\\n`, zostawiając `\\r` na końcu `s`. Pomaga `if (!s.empty() && s.back() == \'\\r\') s.pop_back();`.',
    },
  ],
};
