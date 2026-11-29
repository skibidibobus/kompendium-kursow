// Autentyczne zadania maturalne CKE z Informatyki (Poziom Rozszerzony) — Działy 5–8
// Źródła: oficjalne arkusze, załączniki i zasady oceniania CKE (2023–2026)

export const CKE_TASKS_INF_5_8 = {
  'inf-05': [
    {
      id: 'cke-inf-2023-maj-z3',
      deptId: 'inf-05',
      topicId: 'infn5-2',
      year: 2023,
      session: 'Maj 2023',
      taskNumber: 'Zadanie 3',
      source: 'CKE Maj 2023 • Zadanie 3',
      title: 'Liczba Pi — zliczanie fragmentów i podciągi rosnąco-malejące',
      maxPoints: 8,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2023-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'pi_przyklad.txt',
          path: './dane/inf/2023-maj/pi_przyklad.txt',
          preview: '1\n4\n1\n5\n9\n2',
        },
        {
          name: 'pi.txt',
          path: './dane/inf/2023-maj/pi.txt',
          preview: '(10 000 wierszy po jednej cyfrze dziesiętnej rozwinięcia liczby π)',
        },
      ],
      prompt:
        'Plik `pi.txt` zawiera $10\\,000$ kolejnych cyfr po przecinku rozwinięcia dziesiętnego liczby $\\pi$. Fragmentem 2-cyfrowym nazywamy dwie kolejne cyfry w pliku (jest ich $9\\,999$).',
      hint: 'Wczytaj cyfry do `vector<int> d(10000)`. Wartość 2-cyfrowego fragmentu na pozycjach `i, i+1` to po prostu `10 * d[i] + d[i+1]`. Zliczaj je w tablicy `int cnt[100] = {}`.',
      subtasks: [
        {
          num: '3.1',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Podaj liczbę wszystkich fragmentów 2-cyfrowych większych od `90` (dla `pi_przyklad.txt` odpowiedź to `13`).',
          expectedValue: 902,
          tolerance: 0,
          officialAnswer: '902',
          solutionSteps: [
            'Dla $i = 0 \\dots 9998$ wyliczamy `val = 10 * d[i] + d[i + 1]` i zliczamy te, dla których `val > 90`.',
            'Uwaga CKE: „większych od 90” oznacza ostro `> 90` (`91..99`, wynik `902`), a nie `>= 90` (`1014`, warte tylko 1 pkt!).',
          ],
          ckeKey: ['2 pkt — odpowiedź `902`.', '1 pkt — odpowiedź `1014` (`>= 90`).'],
        },
        {
          num: '3.2',
          maxPoints: 3,
          type: 'text',
          prompt:
            'Podaj fragment 2-cyfrowy o **najmniejszej** liczbie wystąpień oraz fragment o **największej** liczbie wystąpień wraz z ich liczebnościami (w formacie: `minFrag minCnt maxFrag maxCnt`, np. `00 0 62 4` dla przykładu). W przypadku remisu wybierz fragment mniejszy liczbowo.',
          inputLabel: 'Wynik (minFrag minCnt maxFrag maxCnt):',
          placeholder: 'np. 88 80 65 124',
          expectedText: '88 80 65 124',
          officialAnswer: '88 80 oraz 65 124',
          solutionCode: {
            lang: 'C++',
            title: 'CKE 2023 Zad. 3.1 i 3.2 w C++ (O(n))',
            code: `#include <iostream>
#include <fstream>
#include <vector>
using namespace std;

int main() {
    ifstream fin("pi.txt");
    vector<int> d;
    int x;
    while (fin >> x) d.push_back(x);

    int cnt[100] = {0}, gt90 = 0;
    for (size_t i = 0; i + 1 < d.size(); ++i) {
        int val = 10 * d[i] + d[i + 1];
        cnt[val]++;
        if (val > 90) gt90++;
    }
    int minF = 0, maxF = 0;
    for (int f = 1; f < 100; ++f) {
        if (cnt[f] < cnt[minF]) minF = f;
        if (cnt[f] > cnt[maxF]) maxF = f;
    }
    cout << "3.1: " << gt90 << "\\n";
    cout << "3.2: " << minF << " " << cnt[minF] << " | " << maxF << " " << cnt[maxF] << "\\n";
}`,
          },
          solutionSteps: [
            'Iterujemy `f = 0..99` rosnąco i aktualizujemy `minF` przy `<` oraz `maxF` przy `>` — dzięki ostrym nierównościom przy remisie automatycznie zostaje najmniejszy liczbowo fragment!',
            'Wynik: najmniej razy `88` ($80$ razy), najwięcej razy `65` ($124$ razy).',
          ],
          ckeKey: ['3 pkt — oba fragmenty i ich liczebności poprawne.'],
        },
        {
          num: '3.3',
          maxPoints: 3,
          type: 'numeric',
          prompt: 'Podaj liczbę 6-cyfrowych fragmentów w `pi.txt`, które tworzą ciąg rosnąco-malejący (istnieje podział na część ściśle rosnącą i ściśle malejącą o długości $\\ge 1$, z możliwością równości sąsiadów na styku lub niemalejącą/nierosnącą wg definicji z arkusza).',
          expectedValue: 214,
          tolerance: 0,
          officialAnswer: '214',
          solutionSteps: [
            'Dla każdego z $9995$ fragmentów 6-cyfrowych sprawdzamy, czy istnieje indeks podziału $k$, że lewa część jest ściśle rosnąca, a prawa ściśle malejąca.',
            'Poprawna odpowiedź dla `pi.txt`: `214`.',
          ],
          ckeKey: ['3 pkt — odpowiedź poprawna (`214`).'],
        },
      ],
    },
  ],

  'inf-06': [
    {
      id: 'cke-inf-2025-maj-z2',
      deptId: 'inf-06',
      topicId: 'infn6-1',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 2',
      source: 'CKE Maj 2025 • Zadanie 2',
      title: 'Zapis symboliczny — palindromy, kwadraty i kod trójkowy',
      maxPoints: 8,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'symbole_przyklad.txt',
          path: './dane/inf/2025-maj/symbole_przyklad.txt',
          preview: '+**+o*o++*o+\n+++oooo*o***\n+o**+oo**+*+\n*+*++*ooo+++\noooo+**+oooo',
        },
        {
          name: 'symbole.txt',
          path: './dane/inf/2025-maj/symbole.txt',
          preview: '(2000 wierszy po 12 znaków ze zbioru {o, +, *})',
        },
      ],
      prompt:
        'W pliku `symbole.txt` zapisano $2000$ napisów po $12$ znaków ze zbioru `{o, +, *}`.',
      hint: 'W zad. 2.3 traktuj znaki `o -> 0`, `+ -> 1`, `* -> 2` jak cyfry liczby w systemie trójkowym (schemat Hornera!).',
      subtasks: [
        {
          num: '2.1',
          maxPoints: 2,
          type: 'open',
          prompt: 'Wypisz wszystkie napisy z pliku `symbole.txt`, które są palindromami (dla przykładu jedynym palindromem jest `oooo+**+oooo`).',
          officialAnswer: '`++o+o++o+o++`, `+*+**++**+*+`, `*+o++**++o+*`, `*oo*o**o*oo*`, `+*++*oo*++*+`, `+o++oooo++o+`',
          solutionSteps: [
            'Sprawdzamy warunek `s == string(s.rbegin(), s.rend())` dla każdego z 2000 wierszy.',
            'W pliku `symbole.txt` znajduje się 6 palindromów.',
          ],
          ckeKey: ['2 pkt — wszystkie 6 palindromów.', '1 pkt — 3 poprawne palindromy.'],
        },
        {
          num: '2.2',
          maxPoints: 4,
          type: 'text',
          prompt: 'Znajdź w siatce $2000 \\times 12$ wszystkie kwadraty $3 \\times 3$ złożone z identycznych symboli. Podaj liczbę kwadratów oraz współrzędne (wiersz kolumna, od 1) środków każdego z nich (w formacie: `ile r1 c1 r2 c2 r3 c3`).',
          inputLabel: 'Wynik (ile r1 c1 ...):',
          placeholder: 'np. 3 399 5 546 2 630 11',
          expectedText: '3 399 5 546 2 630 11',
          officialAnswer: '3 kwadraty o środkach: `(399, 5)`, `(546, 2)`, `(630, 11)`',
          solutionSteps: [
            'Wczytujemy całą tablicę `vector<string> grid(2000)` i dla każdego środka `(r, c)` gdzie `1 <= r <= 1998` oraz `1 <= c <= 10` sprawdzamy wszystkie 9 pól `[r-1..r+1][c-1..c+1]`.',
            'Pamiętaj o dodaniu `+1` przy wypisywaniu numeru wiersza i kolumny!',
          ],
          ckeKey: ['4 pkt — podanie 3 kwadratów i wszystkich współrzędnych środków.'],
        },
        {
          num: '2.3',
          maxPoints: 2,
          type: 'text',
          prompt: 'Gdy symbole kodują cyfry trójkowe (`o = 0`, `+ = 1`, `* = 2`), znajdź największą liczbę w `symbole.txt` i podaj jej wartość dziesiętną oraz zapis symboliczny (oddzielone spacją).',
          expectedText: '531246 *******o+*+o',
          officialAnswer: '`531246` `*******o+*+o`',
          solutionCode: {
            lang: 'C++',
            title: 'Dekodowanie symboli w systemie trójkowym (CKE 2025 Zad. 2.3)',
            code: `long long decodeTernary(const string& s) {
    long long val = 0;
    for (char ch : s) {
        int d = (ch == 'o') ? 0 : (ch == '+' ? 1 : 2);
        val = val * 3 + d;
    }
    return val;
}`,
          },
          solutionSteps: [
            'Największa liczba ma wartość $531\\,246_{10}$, co odpowiada zapisowi `*******o+*+o`.',
          ],
          ckeKey: ['2 pkt — poprawna wartość i zapis symboliczny.'],
        },
      ],
    },
    {
      id: 'cke-inf-2026-maj-z3',
      deptId: 'inf-06',
      topicId: 'infn6-1',
      year: 2026,
      session: 'Maj 2026',
      taskNumber: 'Zadanie 3',
      source: 'CKE Maj 2026 • Zadanie 3',
      title: 'Pary słów — kody ASCII, wspólne litery i podciągi',
      maxPoints: 5,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2026-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2026-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2026-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'pary_przyklad.txt',
          path: './dane/inf/2026-maj/pary_przyklad.txt',
          preview: 'ccbcb bcc\ncbcab acb\naba aab\nacbca ccc\ncccbba aab',
        },
        {
          name: 'pary.txt',
          path: './dane/inf/2026-maj/pary.txt',
          preview: '(500 par słów z małych liter alfabetu angielskiego)',
        },
      ],
      prompt: 'W pliku `pary.txt` zapisano $500$ par słów `s1 s2`. Niech $f(s)$ oznacza sumę kodów ASCII znaków słowa $s$.',
      subtasks: [
        {
          num: '3.1',
          maxPoints: 2,
          type: 'text',
          prompt: 'Podaj parę słów `s1 s2` z `pary.txt` oraz wartość $|f(s_1) - f(s_2)|$, dla której ta różnica jest największa (dla przykładu: `eddcd eededcddceeecededcc 1403`).',
          expectedText: 'gpeeazeugmvsbzwsrxfplqdbakoxxe lhpbmoirdm 2206',
          officialAnswer: '`gpeeazeugmvsbzwsrxfplqdbakoxxe lhpbmoirdm 2206`',
          solutionSteps: [
            'Dla każdej pary sumujemy kody `(int)ch` obu słów i liczymy `abs(sum1 - sum2)`.',
            'Maksimum to `2206` dla pary `gpeeazeugmvsbzwsrxfplqdbakoxxe lhpbmoirdm`.',
          ],
          ckeKey: ['2 pkt — poprawna para i wartość `2206`.'],
        },
        {
          num: '3.2',
          maxPoints: 3,
          type: 'text',
          prompt: 'Podaj parę słów oraz maksymalną sumę wspólnych liter $\\sum_{x=a}^{z} \\min(d(x, s_1), d(x, s_2))$, gdzie $d(x, s)$ oznacza liczbę wystąpień litery $x$ w słowie $s$.',
          expectedText: 'aacbcccaacacbcabac cccccaaaacaccbabcba 18',
          officialAnswer: '`aacbcccaacacbcabac cccccaaaacaccbabcba 18`',
          solutionSteps: [
            'Dla każdej pary budujemy dwie tablice `c1[26]` i `c2[26]` i sumujemy `min(c1[i], c2[i])` dla `i = 0..25`.',
            'Największa suma wspólnych liter wynosi `18` dla `aacbcccaacacbcabac cccccaaaacaccbabcba`.',
          ],
          ckeKey: ['3 pkt — poprawna para i suma `18`.'],
        },
      ],
    },
  ],

  'inf-07': [
    {
      id: 'cke-inf-2025-maj-z1',
      deptId: 'inf-07',
      topicId: 'infn7-1',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 1',
      source: 'CKE Maj 2025 • Zadanie 1',
      title: 'Funkcja rekurencyjna przestaw(n) — ślad i wersja iteracyjna',
      maxPoints: 9,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt: 'Dana jest rekurencyjna funkcja `przestaw(n)` dla nieujemnej liczby całkowitej `n`.',
      codeSnippet: {
        lang: 'Pseudokod CKE',
        title: 'Funkcja przestaw(n) — CKE Maj 2025',
        code: `przestaw(n):
    r ← n mod 100
    a ← r div 10
    b ← r mod 10
    n ← n div 100
    jeżeli n > 0
        w ← a + 10 * b + 100 * przestaw(n)
    w przeciwnym razie
        jeżeli a > 0
            w ← a + 10 * b
        w przeciwnym razie
            w ← b
    wynikiem jest w`,
      },
      hint: 'Funkcja bierze po 2 ostatnie cyfry (`a` i `b`) i zamienia je miejscami (`a + 10*b`). Gdy liczba ma nieparzystą liczbę cyfr, na samym początku (gdy `n == 0` i `a == 0`) pierwsza cyfra `b` zostaje bez pary!',
      subtasks: [
        {
          num: '1.1',
          maxPoints: 3,
          type: 'text',
          prompt: 'Dla `n = 154005710` podaj wynik działania `przestaw(n)` oraz łączną liczbę wywołań funkcji `przestaw` (w formacie: `wynik wywolania`).',
          inputLabel: 'Wynik i liczba wywołań:',
          placeholder: 'np. 145007501 5',
          expectedText: '145007501 5',
          officialAnswer: '`145007501` oraz `5` wywołań (dla `43657688`: `34566788` i `4`; dla `998877665544321`: `989786756453412` i `8`)',
          solutionSteps: [
            'Dzielimy `154005710` od prawej po 2 cyfry: `1 | 54 | 00 | 57 | 10` (5 grup $\\Rightarrow$ 5 wywołań).',
            'Odwracamy cyfry w każdej 2-cyfrowej grupie (zostawiając pojedynczą `1` z przodu): `1 | 45 | 00 | 75 | 01` = `145007501`.',
          ],
          ckeKey: ['3 pkt — cała tabela poprawna.', '2 pkt — 5 pól poprawnych.'],
        },
        {
          num: '1.2',
          maxPoints: 2,
          type: 'tf',
          prompt: 'Niech $n$ będzie liczbą $k$-cyfrową ($k > 0$). Oceń, które wzory poprawnie opisują liczbę wywołań funkcji `przestaw`:',
          statements: [
            { text: '1. $\\frac{k}{2}$', answer: 'F' },
            { text: '2. $(k + 1)\\text{ div } 2$ (dzielenie całkowite)', answer: 'P' },
            { text: '3. $k/2$ dla $k$ parzystych oraz $(k+1)/2$ dla $k$ nieparzystych', answer: 'P' },
            { text: '4. $\\frac{k + 1}{2}$ (zwykłe dzielenie rzeczywiste)', answer: 'F' },
          ],
          officialAnswer: 'FPPF',
          solutionSteps: [
            '1. Dla $k=3$ mamy $1{,}5$ (niecałkowite) — Fałsz.',
            '2. $(k+1)\\text{ div }2$ daje $\\lceil k/2 \\rceil$ dla każdego $k>0$ — Prawda.',
            '3. Zapis klamrowy dokładnie odpowiada $\\lceil k/2 \\rceil$ — Prawda.',
            '4. Dla parzystego $k=4$ daje $2{,}5$ — Fałsz.',
          ],
          ckeKey: ['2 pkt — wszystkie 4 oceny poprawne (`FPPF`).'],
        },
        {
          num: '1.3',
          maxPoints: 4,
          type: 'open',
          prompt: 'Zapisz w pseudokodzie lub w C++ nierekurencyjną (iteracyjną) funkcję `przestaw2(n)` bez użycia napisów ani tablic.',
          officialAnswer: 'Pętla `dopóki n > 0` z wagą `p` mnożoną przez `100` w każdym kroku.',
          solutionCode: {
            lang: 'Pseudokod CKE',
            title: 'Wzorcowe rozwiązanie CKE 2025 Zad. 1.3',
            code: `funkcja przestaw2(n)
    w ← 0
    p ← 1
    dopóki n > 0 wykonuj
        r ← n mod 100
        a ← r div 10
        b ← r mod 10
        n ← n div 100
        jeżeli n > 0 lub a > 0
            w ← w + (a + 10 * b) * p
        w przeciwnym razie
            w ← w + b * p
        p ← p * 100
    zwróć w`,
          },
          solutionSteps: [
            'W każdej iteracji pobieramy parę cyfr `r = n % 100`, dodajemy odwróconą parę z wagą `p` i zwiększamy `p *= 100`.',
          ],
          ckeKey: ['4 pkt — poprawna wersja iteracyjna bez napisów i tablic.'],
        },
      ],
    },
  ],

  'inf-08': [
    {
      id: 'cke-inf-2023-maj-z1',
      deptId: 'inf-08',
      topicId: 'infn8-2',
      year: 2023,
      session: 'Maj 2023',
      taskNumber: 'Zadanie 1',
      source: 'CKE Maj 2023 • Zadanie 1',
      title: 'Biblioteczka Adama — drzewo BST na półkach',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2023-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Adam układa książki o unikatowych numerach na półkach $0, 1, 2, \\dots$, gdzie $i$-ta półka ma $2^i$ przegródek. Startuje w korzeniu `B[0, 1]`. Jeśli wstawiany numer jest mniejszy od obecnego w `B[i, j]`, schodzi do lewego dziecka `B[i+1, 2j-1]`, a jeśli większy — do prawego `B[i+1, 2j]`.',
      hint: 'To klasyczne drzewo BST zapisane w tablicy (jak kopiec)! Minimalna liczba półek to $k = \\lceil \\log_2(n+1) \\rceil$ (pełne drzewo), a maksymalna to $n$ (drzewo zdegenerowane z ciągu monotonicznego).',
      subtasks: [
        {
          num: '1.2a',
          maxPoints: 2,
          type: 'text',
          prompt: 'Dla $n = 16$ książek podaj minimalną oraz maksymalną liczbę półek (poziomów), na których mogą znaleźć się książki (oddzielone spacją).',
          expectedText: '5 16',
          officialAnswer: 'min: `5`, max: `16` (dla $n=7$: `3 7`; dla $n=31$: `5 31`; dla $n=32$: `6 32`)',
          solutionSteps: [
            'Na pierwszych $4$ półkach ($0..3$) mieści się maksymalnie $1 + 2 + 4 + 8 = 15$ książek, więc 16. książka musi trafić na 5. półkę (minimalnie `5`).',
            'Maksymalnie (wstawiając ciąg rosnący/malejący) każda kolejna książka ląduje na osobnej półce: `16`.',
          ],
          ckeKey: ['2 pkt — poprawne wartości dla tabeli `n=16` i pozostałych wierszy.'],
        },
        {
          num: '1.3a',
          maxPoints: 2,
          type: 'open',
          prompt: 'Podaj dwie różne kolejności wstawiania 7 książek, które utworzą pełne 3-półkowe drzewo z korzeniem `10` lub `9` (np. na podstawie diagramu z CKE).',
          officialAnswer: 'Przykłady z klucza CKE: `9, 2, 12, 10, 14, 13, 15` oraz `10, 8, 4, 6, 15, 12, 13`',
          solutionSteps: [
            'Wstawiając kolejno poziomami od korzenia (BFS / Pre-order), budujemy dokładnie zadaną strukturę drzewa BST.',
          ],
          ckeKey: ['2 pkt — poprawne oba ciągi wejściowe.'],
        },
        {
          num: '1.3b',
          maxPoints: 3,
          type: 'numeric',
          prompt: 'Ile maksymalnie książek mieści się łącznie na pierwszych $5$ półkach (od półki $0$ do półki $4$ włącznie)?',
          expectedValue: 31,
          tolerance: 0,
          officialAnswer: '$2^5 - 1 = 31$',
          solutionSteps: [
            'Suma szeregu geometrycznego: $1 + 2 + 4 + 8 + 16 = 31$.',
          ],
          ckeKey: ['3 pkt — poprawne uzasadnienie i wynik `31`.'],
        },
      ],
    },
    {
      id: 'cke-inf-2026-maj-z4',
      deptId: 'inf-08',
      topicId: 'infn8-3',
      year: 2026,
      session: 'Maj 2026',
      taskNumber: 'Zadanie 4',
      source: 'CKE Maj 2026 • Zadanie 4',
      title: 'Korporacja — drzewo hierarchii pracowników (50 000 węzłów)',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2026-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2026-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2026-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'korpo_przyklad.txt',
          path: './dane/inf/2026-maj/korpo_przyklad.txt',
          preview: '0\n1\n1\n3\n3\n3',
        },
        {
          name: 'korpo.txt',
          path: './dane/inf/2026-maj/korpo.txt',
          preview: '(50 000 wierszy: w i-tym wierszu bezpośredni przełożony pracownika i; szef[i] < i)',
        },
      ],
      prompt:
        'Plik `korpo.txt` zawiera $n = 50\\,000$ wierszy. W $i$-tym wierszu podano numer bezpośredniego przełożonego pracownika $i$ (dla prezesa $1$ jest to $0$, a dla pozostałych `szef[i] < i`).',
      hint: 'Ponieważ zawsze `szef[i] < i`, głębokość (liczbę przełożonych) każdego pracownika obliczysz w jednej pętli `for (int i = 2; i <= n; ++i) depth[i] = depth[szef[i]] + 1;` w czasie $O(n)$!',
      subtasks: [
        {
          num: '4.2',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Podaj, ilu pracowników w `korpo.txt` nie jest przełożonym żadnego pracownika (liście drzewa; dla `korpo_przyklad.txt`: `49998`).',
          expectedValue: 25113,
          tolerance: 0,
          officialAnswer: '25113',
          solutionSteps: [
            'Zliczamy stopień wyjściowy `directSub[szef[i]]++` dla `i = 2..50000`. Następnie liczymy pracowników z `directSub[i] == 0`.',
            'Wynik: `25113`.',
          ],
          ckeKey: ['2 pkt — odpowiedź poprawna (`25113`).'],
        },
        {
          num: '4.3',
          maxPoints: 2,
          type: 'text',
          prompt: 'Podaj numer pracownika z największą liczbą bezpośrednich podwładnych oraz tę liczbę (oddzielone spacją; dla przykładu: `3 49997`).',
          expectedText: '2 19',
          officialAnswer: '`2 19`',
          solutionSteps: [
            'Szukamy maksimum w tablicy `directSub[1..n]`: wygrywa pracownik nr `2` z wynikiem `19`.',
          ],
          ckeKey: ['2 pkt — poprawny numer i liczba (`2 19`).'],
        },
        {
          num: '4.4',
          maxPoints: 3,
          type: 'text',
          prompt: 'Podaj największą liczbę przełożonych jednego pracownika oraz liczbę pracowników mających dokładnie tylu przełożonych (dla przykładu: `2 49997`).',
          expectedText: '22 2',
          officialAnswer: '`22 2`',
          solutionCode: {
            lang: 'C++',
            title: 'CKE 2026 Zad. 4 (całość w O(n))',
            code: `#include <iostream>
#include <fstream>
#include <vector>
using namespace std;

int main() {
    ifstream fin("korpo.txt");
    const int N = 50000;
    vector<int> boss(N + 1), direct(N + 1, 0), depth(N + 1, 0);
    for (int i = 1; i <= N; ++i) {
        fin >> boss[i];
        if (boss[i] > 0) {
            direct[boss[i]]++;
            depth[i] = depth[boss[i]] + 1;
        }
    }
    int leaves = 0, bestMgr = 1, maxDepth = 0, cntMaxDepth = 0;
    for (int i = 1; i <= N; ++i) {
        if (direct[i] == 0) leaves++;
        if (direct[i] > direct[bestMgr]) bestMgr = i;
        if (depth[i] > maxDepth) { maxDepth = depth[i]; cntMaxDepth = 1; }
        else if (depth[i] == maxDepth) cntMaxDepth++;
    }
    cout << leaves << "\\n" << bestMgr << " " << direct[bestMgr] << "\\n"
         << maxDepth << " " << cntMaxDepth << "\\n";
}`,
          },
          solutionSteps: [
            'Wystarczy `depth[i] = depth[boss[i]] + 1`. Maksimum wynosi `22` i występuje dokładnie u `2` pracowników.',
          ],
          ckeKey: ['3 pkt — obie liczby poprawne (`22 2`).'],
        },
      ],
    },
  ],
};
