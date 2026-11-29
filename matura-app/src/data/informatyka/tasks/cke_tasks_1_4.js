// Autentyczne zadania maturalne CKE z Informatyki (Poziom Rozszerzony) — Działy 1–4
// Źródła: oficjalne arkusze, załączniki i zasady oceniania CKE (2023–2026)

export const CKE_TASKS_INF_1_4 = {
  'inf-01': [
    {
      id: 'cke-inf-2023-maj-z5',
      deptId: 'inf-01',
      topicId: 'infn1-3',
      year: 2023,
      session: 'Maj 2023',
      taskNumber: 'Zadanie 5',
      source: 'CKE Maj 2023 • Zadanie 5',
      title: 'Porównywanie liczb w systemach pozycyjnych (3, 5, 6)',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2023-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Dane są liczby zapisane w systemach pozycyjnych o podstawach $3$, $5$ i $6$. Przykładowo $(2011)_3 = (134)_6 = 58$. Określ poprawne znaki porównania ($<$, $>$, $=$) w poniższych dwóch wyrażeniach.',
      hint: 'Zamień obie strony na system dziesiętny schematem Hornera albo zauważ, że zapis $(134)$ przy większej podstawie daje większą wartość.',
      subtasks: [
        {
          num: '5a',
          maxPoints: 1,
          type: 'text',
          prompt:
            'Wpisz oba znaki porównania oddzielone spacją (np. `< <` lub `> =`) dla par: $(134)_5 \\;\\dots\\; (134)_6$ oraz $(2222)_3 \\;\\dots\\; (1111)_6$.',
          inputLabel: 'Znaki porównania (np. < <):',
          placeholder: 'np. < <',
          expectedText: ['< <', '<<'],
          officialAnswer: '$(134)_5 < (134)_6$ oraz $(2222)_3 < (1111)_6$',
          solutionSteps: [
            '$(134)_5 = 1\\cdot 25 + 3\\cdot 5 + 4 = 44$, natomiast $(134)_6 = 1\\cdot 36 + 3\\cdot 6 + 4 = 58$, więc $(134)_5 < (134)_6$.',
            '$(2222)_3 = 3^4 - 1 = 80$, natomiast $(1111)_6 = 216 + 36 + 6 + 1 = 259$, więc $(2222)_3 < (1111)_6$.',
          ],
          ckeKey: ['1 pkt — oba znaki poprawne (`<` oraz `<`).', '0 pkt — odpowiedź niepoprawna lub niepełna.'],
        },
      ],
    },
    {
      id: 'cke-inf-2024-maj-z2',
      deptId: 'inf-01',
      topicId: 'infn1-3',
      year: 2024,
      session: 'Maj 2024',
      taskNumber: 'Zadanie 2',
      source: 'CKE Maj 2024 • Zadanie 2',
      title: 'Cyfry — analiza śladu algorytmu w pseudokodzie',
      maxPoints: 3,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2024-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Przeanalizuj poniższy algorytm w pseudokodzie CKE, który dla danej nieujemnej liczby całkowitej $n$ oblicza liczbę całkowitą $c$.',
      codeSnippet: {
        lang: 'Pseudokod CKE',
        title: 'Algorytm Cyfry (CKE Maj 2024)',
        code: `b ← 1
c ← 0
dopóki n > 0 wykonuj
    a ← n mod 10
    n ← n div 10
    jeżeli (a mod 2 = 0)
        c ← c + b * (a div 2)
    w przeciwnym razie
        c ← c + b
    b ← b * 10`,
      },
      hint: 'Dla $n = 33658$ cyfry od prawej: $8 \\to 4$, $5 \\to 1$, $6 \\to 3$, $3 \\to 1$, $3 \\to 1$, co daje $11314$. Policz osobno, ile razy wykonuje się instrukcja z gałęzi `jeżeli` lub `w przeciwnym razie` — UWAGA: CKE pytało o konkretną instrukcję `c ← c + b` (czyli przypadek nieparzystych cyfr)!',
      subtasks: [
        {
          num: '2.1a',
          maxPoints: 1,
          type: 'numeric',
          prompt: 'Dla $n = 542102$ podaj końcową wartość zmiennej $c$.',
          expectedValue: 121101,
          tolerance: 0,
          officialAnswer: '121101',
          solutionSteps: [
            'Przetwarzamy cyfry od prawej: $2$ (parzysta $\\to 1$), $0$ (parzysta $\\to 0$), $1$ (nieparzysta $\\to 1$), $2 \\to 1$, $4 \\to 2$, $5$ (nieparzysta $\\to 1$).',
            'Otrzymujemy $c = 121101$.',
          ],
          ckeKey: ['1 pkt za poprawną wartość $c$ dla obu liczb z tabeli.'],
        },
        {
          num: '2.1b',
          maxPoints: 1,
          type: 'numeric',
          prompt: 'Dla $n = 87654321012345678$ podaj liczbę wykonań instrukcji `c ← c + b` (czyli liczbę cyfr nieparzystych).',
          expectedValue: 8,
          tolerance: 0,
          officialAnswer: '8',
          solutionSteps: [
            'Instrukcja `c ← c + b` wykonuje się tylko w gałęzi `w przeciwnym razie` (dla cyfr nieparzystych).',
            'W liczbie $87654321012345678$ jest dokładnie $8$ cyfr nieparzystych (`7, 5, 3, 1, 1, 3, 5, 7`).',
          ],
          ckeKey: ['1 pkt za poprawną liczbę wykonań instrukcji `c ← c + b`.'],
        },
        {
          num: '2.2',
          maxPoints: 1,
          type: 'text',
          prompt:
            'Podaj wartość zmiennej $c$ po wykonaniu algorytmu dla osiemnastocyfrowej liczby całkowitej $n$, w której pierwszych sześć cyfr to `3`, następnych sześć cyfr to `6`, a pozostałych sześć cyfr to `9` (`333333666666999999`).',
          inputLabel: 'Wartość c:',
          placeholder: '18-cyfrowa liczba...',
          expectedText: '111111333333111111',
          officialAnswer: '111111333333111111',
          solutionSteps: [
            'Każda cyfra nieparzysta (`3` oraz `9`) daje w wyniku `1`, natomiast parzysta cyfra `6` daje `6 div 2 = 3`.',
            'Sześć trójek $\\to$ `111111`, sześć szóstek $\\to$ `333333`, sześć dziewiątek $\\to$ `111111`, razem: `111111333333111111`.',
          ],
          ckeKey: ['1 pkt — odpowiedź poprawna (`111111333333111111`).'],
        },
      ],
    },
  ],

  'inf-02': [
    {
      id: 'cke-inf-2023-maj-z2',
      deptId: 'inf-02',
      topicId: 'infn2-1',
      year: 2023,
      session: 'Maj 2023',
      taskNumber: 'Zadanie 2',
      source: 'CKE Maj 2023 • Zadanie 2',
      title: 'Liczby binarne — bloki, maksimum i operacja XOR',
      maxPoints: 5,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2023-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'bin_przyklad.txt',
          path: './dane/inf/2023-maj/bin_przyklad.txt',
          preview: '11111\n111110010\n1110000\n1111100000\n10001111110111100000',
        },
        {
          name: 'bin.txt',
          path: './dane/inf/2023-maj/bin.txt',
          preview: '(100 wierszy liczb binarnych o długości do 20 bitów)',
        },
      ],
      prompt:
        'W pliku `bin.txt` znajduje się $100$ wierszy z zapisami binarnymi dodatnich liczb całkowitych (do $20$ bitów). Blokiem nazywamy maksymalny spójny ciąg jednakowych cyfr (`0` lub `1`).',
      hint: 'W C++ porównywanie dodatnich liczb binarnych zapisanych bez wiodących zer: dłuższy napis jest zawsze większy, a dla równej długości decyduje porządek leksykograficzny (`a < b`)!',
      subtasks: [
        {
          num: '2.2',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Podaj, ile liczb w pliku `bin.txt` składa się z co najwyżej dwóch bloków (dla `bin_przyklad.txt` odpowiedź to `3`).',
          expectedValue: 10,
          tolerance: 0,
          officialAnswer: '10',
          solutionSteps: [
            'Zliczamy przejścia między sąsiednimi znakami napisu: `int bloki = 1; for (int i = 1; i < s.size(); ++i) if (s[i] != s[i-1]) bloki++;`.',
            'Dla pliku `bin.txt` warunek `bloki <= 2` spełnia dokładnie `10` liczb.',
          ],
          solutionCode: {
            lang: 'C++',
            title: 'CKE 2023 Zad. 2.2 i 2.3 w C++',
            code: `#include <iostream>
#include <fstream>
#include <string>
using namespace std;

int countBlocks(const string& s) {
    int b = 1;
    for (size_t i = 1; i < s.size(); ++i)
        if (s[i] != s[i - 1]) b++;
    return b;
}

int main() {
    ifstream fin("bin.txt");
    string s, best = "";
    int ile = 0;
    while (fin >> s) {
        if (countBlocks(s) <= 2) ile++;
        if (s.size() > best.size() || (s.size() == best.size() && s > best))
            best = s;
    }
    cout << "2.2: " << ile << "\\n2.3: " << best << "\\n";
}`,
          },
          ckeKey: ['2 pkt — odpowiedź poprawna (`10`).', '1 pkt — zliczenie tylko 1-blokowych albo tylko 2-blokowych.'],
        },
        {
          num: '2.3',
          maxPoints: 2,
          type: 'text',
          prompt: 'Wypisz największą z liczb zapisanych w pliku `bin.txt` (w zapisie binarnym).',
          inputLabel: 'Największa liczba binarna:',
          placeholder: 'ciąg zer i jedynek...',
          expectedText: '1110100011100011100',
          officialAnswer: '1110100011100011100',
          solutionSteps: [
            'Ponieważ liczby nie mają zer wiodących, najpierw porównujemy długość napisu (`s.size()`), a przy równej długości porównujemy napisy leksykograficznie.',
            'Największa liczba w `bin.txt` to `1110100011100011100`.',
          ],
          ckeKey: ['2 pkt — poprawna liczba `1110100011100011100`.'],
        },
        {
          num: '2.4',
          maxPoints: 1,
          type: 'numeric',
          prompt: 'Oblicz $(123_{10} \\text{ XOR } 101101_2) \\text{ XOR } 2\\text{D}_{16}$. Wynik podaj w systemie dziesiętnym.',
          expectedValue: 123,
          tolerance: 0,
          officialAnswer: '123',
          solutionSteps: [
            'Zauważ, że $(101101)_2 = 32 + 8 + 4 + 1 = 45_{10}$, oraz $(2\\text{D})_{16} = 2\\cdot 16 + 13 = 45_{10}$!',
            'Ponieważ $x \\text{ XOR } x = 0$ oraz $a \\text{ XOR } 0 = a$, więc $(123 \\oplus 45) \\oplus 45 = 123$ bez liczenia bitów liczby 123!',
          ],
          ckeKey: ['1 pkt — odpowiedź poprawna (`123`).'],
        },
      ],
    },
    {
      id: 'cke-inf-2024-maj-z6',
      deptId: 'inf-02',
      topicId: 'infn2-2',
      year: 2024,
      session: 'Maj 2024',
      taskNumber: 'Zadanie 6',
      source: 'CKE Maj 2024 • Zadanie 6',
      title: 'Działania w systemie trójkowym i dziewiątkowym',
      maxPoints: 2,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2024-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Wykonaj działania na liczbach zapisanych w systemie trójkowym i systemie dziewiątkowym. Wyniki podaj w systemie trójkowym.',
      hint: 'Zamień $(121)_9$ od razu na system trójkowy, rozpisując każdą cyfrę na 2 cyfry trójkowe: $1 \\to 01$, $2 \\to 02$, $1 \\to 01$, czyli $(10201)_3$.',
      subtasks: [
        {
          num: '6a',
          maxPoints: 1,
          type: 'text',
          prompt: 'Oblicz w systemie trójkowym: $101112_3 + 121_9 = \\dots_3$',
          inputLabel: 'Wynik dodawania (system 3):',
          placeholder: 'cyfry 0, 1, 2...',
          expectedText: '112020',
          officialAnswer: '$112020_3$',
          solutionSteps: [
            '$(121)_9 = (10201)_3$.',
            'Dodajemy pisemnie w podstawie 3: $101112_3 + 010201_3 = 112020_3$.',
          ],
          ckeKey: ['1 pkt — wynik poprawny `112020`.'],
        },
        {
          num: '6b',
          maxPoints: 1,
          type: 'text',
          prompt: 'Oblicz w systemie trójkowym: $101112_3 - 121_9 = \\dots_3$',
          inputLabel: 'Wynik odejmowania (system 3):',
          placeholder: 'cyfry 0, 1, 2...',
          expectedText: '20211',
          officialAnswer: '$20211_3$',
          solutionSteps: [
            '$101112_3 = 284_{10}$, $10201_3 = 100_{10}$.',
            '$284 - 100 = 184_{10} = 20211_3$ (lub odejmowaniem pisemnym w podstawie 3 z pożyczką równą 3).',
          ],
          ckeKey: ['1 pkt — wynik poprawny `20211`.'],
        },
      ],
    },
    {
      id: 'cke-inf-2026-maj-z5',
      deptId: 'inf-02',
      topicId: 'infn2-1',
      year: 2026,
      session: 'Maj 2026',
      taskNumber: 'Zadanie 5',
      source: 'CKE Maj 2026 • Zadanie 5',
      title: 'Równania w systemach piątkowym, dziesiętnym i trójkowym',
      maxPoints: 2,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2026-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2026-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2026-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt: 'Uzupełnij luki w równościach: $1440_5 + x_5 = 427_{10} = y_3 - 110002_3$.',
      hint: 'Zamień $1440_5$ i $110002_3$ na system dziesiętny, policz $x$ i $y$ w systemie 10, a potem zapisz je w systemach $5$ oraz $3$.',
      subtasks: [
        {
          num: '5a',
          maxPoints: 1,
          type: 'text',
          prompt: 'Podaj brakującą liczbę $x$ w systemie piątkowym ($1440_5 + x_5 = 427_{10}$).',
          expectedText: '1212',
          officialAnswer: '$1212_5$',
          solutionSteps: [
            '$1440_5 = 1\\cdot 125 + 4\\cdot 25 + 4\\cdot 5 = 245_{10}$.',
            '$427 - 245 = 182_{10}$. Zamiana na system 5: $182 = 1\\cdot 125 + 2\\cdot 25 + 1\\cdot 5 + 2 = 1212_5$.',
          ],
          ckeKey: ['1 pkt — poprawna liczba `1212`.'],
        },
        {
          num: '5b',
          maxPoints: 1,
          type: 'text',
          prompt: 'Podaj brakującą liczbę $y$ w systemie trójkowym ($427_{10} = y_3 - 110002_3$).',
          expectedText: '1000220',
          officialAnswer: '$1000220_3$',
          solutionSteps: [
            '$110002_3 = 243 + 81 + 2 = 326_{10}$.',
            '$y = 427 + 326 = 753_{10}$. Zamiana na system 3: $753 = 729 + 2\\cdot 9 + 2\\cdot 3 = 1000220_3$.',
          ],
          ckeKey: ['1 pkt — poprawna liczba `1000220`.'],
        },
      ],
    },
  ],

  'inf-03': [
    {
      id: 'cke-inf-2023-cz-z5',
      deptId: 'inf-03',
      topicId: 'infn3-4',
      year: 2023,
      session: 'Czerwiec 2023',
      taskNumber: 'Zadanie 5',
      source: 'CKE Czerwiec 2023 • Zadanie 5',
      title: 'Kod koloru HEX w CSS a reprezentacja RGB',
      maxPoints: 2,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2023-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2023-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      prompt: 'Zapis koloru tła w arkuszu CSS został wyrażony w postaci `background-color: #E9967A;`. Oceń prawdziwość zdań.',
      subtasks: [
        {
          num: '5',
          maxPoints: 2,
          type: 'tf',
          prompt: 'Wybierz P (prawda) lub F (fałsz) dla każdego zdania:',
          statements: [
            { text: 'Zapis dziesiętny składowej czerwonej koloru `#E9967A` to `233`.', answer: 'P' },
            { text: 'Zmiana zapisu `#E9967A` na `rgb(255,255,255)` da w efekcie kolor biały.', answer: 'P' },
          ],
          officialAnswer: 'PP',
          solutionSteps: [
            '1. `E9₁₆ = 14·16 + 9 = 233` — Prawda.',
            '2. Maksymalne natężenie wszystkich trzech składowych RGB `(255, 255, 255)` w addytywnym modelu barw daje biel — Prawda.',
          ],
          ckeKey: ['2 pkt — oba zdania poprawnie ocenione (`PP`).'],
        },
      ],
    },
    {
      id: 'cke-inf-2025-maj-z5',
      deptId: 'inf-03',
      topicId: 'infn3-1',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 5',
      source: 'CKE Maj 2025 • Zadanie 5',
      title: 'Dodawanie pisemne dwóch liczb binarnych z lukami',
      maxPoints: 2,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Poniżej sposobem pisemnym dodano dwie liczby podane w zapisie binarnym. Uzupełnij brakujące cyfry (`_`) tak, aby działanie było wykonane poprawnie.',
      codeSnippet: {
        lang: 'Zapis binarny',
        title: 'Dodawanie pisemne (CKE Maj 2025 Zad. 5)',
        code: `  1 1 _ 0 1 0 1 1 0 _ 1
+   1 1 0 0 _ 1 0 1 1 1
-----------------------
1 _ 0 1 1 0 0 1 _ _ 1 0`,
      },
      hint: 'Analizuj dodawanie od prawej strony (od najmłodszego bitu): $1 + 1 = 0$ (przeniesienie $1$). Z przeniesieniem na kolejnej pozycji `_ + 1 + 1 = 1 (mod 2)` wymusza bit `1`!',
      subtasks: [
        {
          num: '5',
          maxPoints: 2,
          type: 'text',
          prompt: 'Podaj pełny 12-bitowy zapis **wyniku** (ostatniego wiersza) tego dodawania binarnego po uzupełnieniu wszystkich luk.',
          inputLabel: 'Wynik dodawania (12 bitów):',
          placeholder: 'np. 100110010010',
          expectedText: '100110010010',
          officialAnswer: '100110010010 (pierwsza liczba: `11001011011₂`, druga: `1100110111₂`)',
          solutionSteps: [
            'Od prawej: $1+1=0$ (przen. $1$); następnie $\\_+1+1=1\\pmod 2 \\Rightarrow$ brakujący bit w 1. liczbie to `1` ($1627_{10}$).',
            'W 2. liczbie brakujący bit wynosi `1` ($823_{10}$), a w 1. liczbie na pozycji $2^8$ stoi `0`.',
            'Suma: $1627 + 823 = 2450_{10} = (100110010010)_2$.',
          ],
          ckeKey: ['2 pkt — wszystkie brakujące cyfry uzupełnione poprawnie.'],
        },
      ],
    },
  ],

  'inf-04': [
    {
      id: 'cke-inf-2024-maj-z3',
      deptId: 'inf-04',
      topicId: 'infn4-4',
      year: 2024,
      session: 'Maj 2024',
      taskNumber: 'Zadanie 3',
      source: 'CKE Maj 2024 • Zadanie 3',
      title: 'Nieparzysty skrót liczby oraz NWD',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2024-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'skrot.txt',
          path: './dane/inf/2024-maj/skrot.txt',
          preview: '(200 dodatnich liczb całkowitych < 30 000)',
        },
        {
          name: 'skrot2.txt',
          path: './dane/inf/2024-maj/skrot2.txt',
          preview: '(200 dodatnich liczb całkowitych z nieparzystym skrótem)',
        },
      ],
      prompt:
        'Nieparzystym skrótem liczby $n$ nazywamy liczbę $m$ powstałą przez usunięcie z zapisu dziesiętnego liczby $n$ wszystkich cyfr parzystych (np. `294762 -> 97`). Gdy wszystkie cyfry są parzyste, nieparzysty skrót nie istnieje.',
      hint: 'W zad. 3.3 użyj algorytmu Euklidesa: `nwd(n, nieparzystySkrot(n)) == 7`.',
      subtasks: [
        {
          num: '3.2',
          maxPoints: 3,
          type: 'text',
          prompt: 'Dla pliku `skrot.txt` podaj **liczbę** liczb bez nieparzystego skrótu oraz **największą** z nich (oddzielone spacją).',
          inputLabel: 'Liczba brakujących i maksimum:',
          placeholder: 'np. 18 28422',
          expectedText: '18 28422',
          officialAnswer: '18  28422',
          solutionSteps: [
            'Sprawdzamy dla każdej liczby, czy ma choć jedną cyfrę nieparzystą (`while (x > 0) { if ((x%10)%2 != 0) ok = true; x /= 10; }`).',
            'W pliku `skrot.txt` takich liczb jest `18`, a największa z nich to `28422`.',
          ],
          solutionCode: {
            lang: 'C++',
            title: 'CKE 2024 Zad. 3.2 i 3.3 w C++',
            code: `#include <iostream>
#include <fstream>
#include <numeric>
using namespace std;

int oddShortcut(int n) {
    int m = 0, p = 1;
    while (n > 0) {
        int c = n % 10;
        if (c % 2 != 0) { m += c * p; p *= 10; }
        n /= 10;
    }
    return m; // 0 oznacza brak nieparzystego skrótu
}

int main() {
    ifstream f1("skrot.txt"), f2("skrot2.txt");
    int x, cnt = 0, mx = 0;
    while (f1 >> x) {
        if (oddShortcut(x) == 0) {
            cnt++;
            mx = max(mx, x);
        }
    }
    cout << "3.2: " << cnt << " " << mx << "\\n3.3:\\n";
    while (f2 >> x) {
        int m = oddShortcut(x);
        if (std::gcd(x, m) == 7) cout << x << "\\n";
    }
}`,
          },
          ckeKey: ['3 pkt — poprawne obie wartości (`18` oraz `28422`).'],
        },
        {
          num: '3.3',
          maxPoints: 4,
          type: 'open',
          prompt: 'Wypisz z pliku `skrot2.txt` wszystkie liczby $n$, dla których $\\text{NWD}(n, m) = 7$, gdzie $m$ jest nieparzystym skrótem liczby $n$.',
          officialAnswer: '784, 14196, 2247, 24087, 3871, 10192',
          solutionSteps: [
            'Dla każdej z 200 liczb z `skrot2.txt` wyznaczamy `m = oddShortcut(n)` i sprawdzamy `nwd(n, m) == 7`.',
            'Poprawna lista wyników: `784`, `14196`, `2247`, `24087`, `3871`, `10192`.',
          ],
          ckeKey: ['4 pkt — wszystkie 6 liczb wypisanych poprawnie.'],
        },
      ],
    },
    {
      id: 'cke-inf-2024-maj-z4',
      deptId: 'inf-04',
      topicId: 'infn4-1',
      year: 2024,
      session: 'Maj 2024',
      taskNumber: 'Zadanie 4',
      source: 'CKE Maj 2024 • Zadanie 4',
      title: 'Liczby pierwsze, sortowanie i rozkład na czynniki',
      maxPoints: 7,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/matura-informatyka-2024-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/informatyka-2024-maj-matura-rozszerzona-odpowiedzi.pdf',
      dataFiles: [
        {
          name: 'liczby_przyklad.txt',
          path: './dane/inf/2024-maj/liczby_przyklad.txt',
          preview: '2 2 3 5 7 3 5 7 ... 3 5 31\n10 11 12 13 14 ... 28 29',
        },
        {
          name: 'liczby.txt',
          path: './dane/inf/2024-maj/liczby.txt',
          preview: '(wiersz 1: 3000 liczb z [2, 2000]; wiersz 2: 20 liczb do 10^9)',
        },
      ],
      prompt:
        'Plik `liczby.txt` zawiera $3000$ liczb w pierwszym wierszu (niekoniecznie różnych!) oraz $20$ dużych liczb całkowitych w drugim wierszu.',
      hint: 'W zad. 4.3 zamiast sprawdzać podzbiory ($2^{3000}$!), po prostu próbuj dzielić każdą liczbę z 2. wiersza kolejno przez dostępne liczby z 1. wiersza (każda użyta co najwyżej raz)! Jeśli na końcu zostanie `1`, to się udało!',
      subtasks: [
        {
          num: '4.1',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Podaj, ile liczb z pierwszego wiersza jest dzielnikiem jakiejkolwiek liczby z drugiego wiersza (dla `liczby_przyklad.txt` odpowiedź to `199`).',
          expectedValue: 212,
          tolerance: 0,
          officialAnswer: '212',
          solutionSteps: [
            'Dla każdej z 3000 liczb `p` z 1. wiersza sprawdzamy pętlą po 20 liczbach `x` z 2. wiersza, czy `x % p == 0`. Jeśli tak — zwiększamy licznik i przerywamy (`break`).',
            'Wynik dla `liczby.txt`: `212`.',
          ],
          ckeKey: ['2 pkt — odpowiedź poprawna (`212`).'],
        },
        {
          num: '4.2',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Podaj liczbę z pierwszego wiersza, która jest **101. w kolejności** licząc od największej (po posortowaniu nierosnąco).',
          expectedValue: 1933,
          tolerance: 0,
          officialAnswer: '1933',
          solutionSteps: [
            'Sortujemy wektor 3000 liczb malejąco (`sort(a.rbegin(), a.rend())`) i odczytujemy element `a[100]` (indeksowanie od 0!).',
            'Wynik dla `liczby.txt`: `1933`.',
          ],
          ckeKey: ['2 pkt — odpowiedź poprawna (`1933`).'],
        },
        {
          num: '4.3',
          maxPoints: 3,
          type: 'open',
          prompt: 'Wypisz wszystkie liczby z drugiego wiersza, które można przedstawić jako iloczyn wyłącznie liczb z pierwszego wiersza (każde wystąpienie w pierwszym wierszu można użyć co najwyżej raz).',
          officialAnswer: '547839600, 2954285, 573219169, 573549984, 212444924',
          solutionCode: {
            lang: 'C++',
            title: 'CKE 2024 Zad. 4.3 (dzielenie z poszanowaniem krotności)',
            code: `// row1 ma 3000 liczb, row2 ma 20 liczb
for (long long x : row2) {
    long long tmp = x;
    for (int p : row1) {
        if (tmp % p == 0) tmp /= p;
    }
    if (tmp == 1) cout << x << "\\n";
}`,
          },
          solutionSteps: [
            'Ponieważ w pierwszym wierszu znajdują się liczby pierwsze (rozkład jest jednoznaczny!), wystarczy przejść po tablicy `row1` i dla każdego `p`, jeśli `tmp % p == 0`, podzielić `tmp /= p`.',
            'Liczby, dla których na końcu `tmp == 1`: `547839600`, `2954285`, `573219169`, `573549984`, `212444924`.',
          ],
          ckeKey: ['3 pkt — wszystkie 5 liczb poprawnych.'],
        },
      ],
    },
  ],
};
