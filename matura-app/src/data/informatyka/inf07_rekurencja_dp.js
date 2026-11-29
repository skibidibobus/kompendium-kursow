export const inf07RekurencjaDp = {
  id: 'inf-07',
  displayNum: 7,
  code: 'DZIAŁ 7',
  title: 'Rekurencja, dziel i zwyciężaj oraz programowanie dynamiczne',
  subtitle: 'Śledzenie drzewa wywołań na kartce (pewniak Arkusza 1), zamiana na iterację oraz klasyki DP: plecak 0/1, reszta, siatka 2D.',
  duration: '8–10 h (Tydzień 13–14)',
  xp: 260,

  notes: [
    {
      id: 'infn7-1',
      title: 'Śledzenie funkcji rekurencyjnych i liczba wywołań',
      badge: 'Pewniak Arkusza 1',
      intro:
        'W latach 2024, 2025 i 2026 zadanie 1 lub 2 Arkusza 1 polegało niemal zawsze na ręcznym prześledzeniu funkcji rekurencyjnej, policzeniu **łącznej liczby jej wywołań** (z pierwszym włącznie!) lub przepisaniu jej na pętlę iteracyjną.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-inf-07-rekurencja',
          title: 'Rysunek 1. Drzewo wywołań rekurencyjnych dla fib(4)',
          caption: 'Każde pudełko to jedno wywołanie funkcji. Policz dokładnie wszystkie węzły drzewa (dla fib(4) jest ich aż 9!).',
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Złote zasady liczenia wywołań na maturze CKE',
          items: [
            'Uważnie przeczytaj, czy CKE pyta o **liczbę wszystkich wywołań łącznie z pierwszym**, czy o **liczbę wywołań rekurencyjnych** (bez pierwszego!). W CKE Maj 2025 liczono łącznie z pierwszym, a w CKE Maj 2026 Zad. 1 pytano o wywołania *rekurencyjne*!',
            'Gdy funkcja dzieli problem przez stałą (np. `n div 100` lub `b div 2`), głębokość rekurencji wynosi $\\approx \\log_k(n)$ — działa bardzo szybko!',
            'Gdy funkcja wywołuje się **dwa razy** na poziomie (np. `f(n-1) + f(n-2)`), złożoność rośnie wykładniczo ($O(2^n)$) i bez memoizacji/DP nie policzy się dla $n > 45$.',
          ],
        },
      ],
    },
    {
      id: 'infn7-2',
      title: 'Zamiana rekurencji na iterację oraz „dziel i zwyciężaj”',
      badge: 'Zadanie 1.3 CKE 2025',
      intro:
        'Rekurencję ogonową lub opartą na pojedynczym wywołaniu łatwo zastąpić pętlą `while` z akumulatorem lub wagą `p` (np. `przestaw2(n)` z CKE Maj 2025).',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Rekurencja vs wersja iteracyjna (przykład CKE Maj 2025: przestaw)',
          code: `// Rekurencyjnie (zamienia sąsiednie pary cyfr od końca):
long long przestaw(long long n) {
    long long r = n % 100;
    long long a = r / 10, b = r % 10;
    n /= 100;
    if (n > 0) return a + 10 * b + 100 * przestaw(n);
    return (a > 0) ? (a + 10 * b) : b;
}

// Iteracyjnie w O(log10 n) i pamięci O(1) — rozwiązanie CKE 2025 Zad. 1.3:
long long przestawIter(long long n) {
    long long w = 0, p = 1;
    while (n > 0) {
        long long r = n % 100;
        long long a = r / 10, b = r % 10;
        n /= 100;
        if (n > 0 || a > 0) w += (a + 10 * b) * p;
        else w += b * p;
        p *= 100;
    }
    return w;
}`,
        },
      ],
    },
    {
      id: 'infn7-3',
      title: 'Programowanie dynamiczne (DP) — 3 maturalne klasyki',
      badge: 'Algorytmika PR',
      intro:
        'Gdy zachłanny wybór zawodzi (np. monety `{1, 3, 4}` dla kwoty `6`: zachłanny da `4+1+1` = 3 monety, a optymalny `3+3` = 2 monety), stosujemy tablicę stanów DP.',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: '1) Wydawanie reszty, 2) Plecak 0/1, 3) Najlepsza ścieżka na planszy 2D',
          code: `// 1. Minimalna liczba monet do wydania kwoty K (DP 1D)
vector<int> dp(K + 1, 1e9);
dp[0] = 0;
for (int c : coins) {
    for (int s = c; s <= K; ++s) {
        dp[s] = min(dp[s], dp[s - c] + 1);
    }
}

// 2. Problem plecakowy 0/1 (każdy przedmiot co najwyżej raz — pętla od tyłu!)
vector<int> bag(W + 1, 0);
for (int i = 0; i < n; ++i) {
    for (int w = W; w >= weight[i]; --w) {
        bag[w] = max(bag[w], bag[w - weight[i]] + value[i]);
    }
}

// 3. Maksymalna suma na siatce N x M (ruch tylko w prawo lub w dół)
for (int r = 0; r < N; ++r) {
    for (int c = 0; c < M; ++c) {
        int bestPrev = 0;
        if (r > 0) bestPrev = max(bestPrev, gridDp[r - 1][c]);
        if (c > 0) bestPrev = max(bestPrev, gridDp[r][c - 1]);
        gridDp[r][c] = val[r][c] + bestPrev;
    }
}`,
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff7-1',
      front: 'Ile krążków i ile ruchów potrzeba w problemie Wież Hanoi dla $n$ krążków?',
      back: 'Dokładnie **$2^n - 1$** ruchów (rekurencyjnie $T(n) = 2T(n-1) + 1$).',
      category: 'rekurencja',
    },
    {
      id: 'inff7-2',
      front: 'Dlaczego w problemie plecakowym 0/1 wewnętrzna pętla po wadze `w` musi iść **malejąco** (`W` do `weight[i]`)?',
      back: 'Aby ten sam przedmiot `i` nie został użyty wielokrotnie w tym samym stanie (pętla rosnąca daje plecak nieograniczony / z powtórzeniami!).',
      category: 'programowanie dynamiczne',
    },
    {
      id: 'inff7-3',
      front: 'Kiedy problem wydawania reszty można rozwiązać zachłannie, a kiedy trzeba użyć programowania dynamicznego?',
      back: 'Zachłannie działa tylko dla kanonicznych nominałów (np. `1, 2, 5, 10, 20...`). Dla dowolnych nominałów (np. `1, 3, 4`) potrzebne jest DP.',
      category: 'DP vs zachłanny',
    },
    {
      id: 'inff7-4',
      front: 'Na czym polega różnica między memoizacją (Top-Down) a programowaniem dynamicznym tablicowym (Bottom-Up)?',
      back: 'Memoizacja to rekurencja z zapamiętywaniem wyników w tablicy/mapie; Bottom-Up to wypełnianie tablicy iteracyjnie od najmniejszych podproblemów.',
      category: 'programowanie dynamiczne',
    },
    {
      id: 'inff7-5',
      front: 'Ile razy zostanie wywołana funkcja `przestaw(154005710)` (CKE Maj 2025), jeśli w każdym kroku dzieli `n` przez `100` aż `n == 0`?',
      back: 'Liczba ma 9 cyfr: 5 kroków (`154005710 -> 1540057 -> 15400 -> 154 -> 1`), więc **5 wywołań**.',
      category: 'śledzenie CKE',
    },
  ],

  quiz: [
    {
      id: 'infq7-1',
      q: 'Funkcja rekurencyjna `f(n)` dla `n <= 1` zwraca `1`, a dla `n > 1` zwraca `f(n - 1) + f(n - 1)`. Ile razy zostanie wywołana funkcja `f` (łącznie z pierwszym wywołaniem) dla `f(5)`?',
      options: ['5', '15', '31', '32'],
      correct: 2,
      explanation: 'Na każdym z poziomów od `5` do `1` liczba wywołań podwaja się: $1 + 2 + 4 + 8 + 16 = 31$ ($2^5 - 1$).',
    },
    {
      id: 'infq7-2',
      q: 'Mamy monety o nominałach `{1, 3, 4}` i chcemy wydać kwotę `6` możliwie najmniejszą liczbą monet. Co zwróci algorytm zachłanny, a co programowanie dynamiczne?',
      options: [
        'Oba zwrócą `2` monety',
        'Zachłanny: `3` (`4+1+1`), DP: `2` (`3+3`)',
        'Zachłanny: `2` (`3+3`), DP: `3` (`4+1+1`)',
        'Zachłanny zapętli się w nieskończoność',
      ],
      correct: 1,
      explanation: 'Algorytm zachłanny bierze największy możliwy nominał `4`, zostawiając `2 = 1+1` (3 monety), podczas gdy optymalne DP znajduje `3 + 3` (2 monety).',
    },
    {
      id: 'infq7-3',
      q: 'Ile minimalnie ruchów wymaga przeniesienie $4$ krążków w grze Wieże Hanoi?',
      options: ['8', '15', '16', '31'],
      correct: 1,
      explanation: '$2^4 - 1 = 16 - 1 = 15$ ruchów.',
    },
    {
      id: 'infq7-4',
      q: 'Co się stanie w tablicowym plecaku 0/1, jeśli przypadkowo napiszesz wewnętrzną pętlę rosnąco: `for (int w = weight[i]; w <= W; ++w)`?',
      options: [
        'Kod nie skompiluje się',
        'Każdy przedmiot będzie mógł zostać wzięty **wielokrotnie** (plecak nieograniczony)',
        'Wynik będzie zawsze równy 0',
        'Złożoność wzrośnie do $O(2^n)$',
      ],
      correct: 1,
      explanation: 'Pętla rosnąca korzysta z wartości `bag[w - weight[i]]` już zaktualizowanych w tej samej iteracji przedmiotu `i`, co pozwala brać go wiele razy.',
    },
    {
      id: 'infq7-5',
      q: 'Jaki jest wynik funkcji `przestaw(316498)` z matury CKE Maj 2025 (zamieniającej sąsiednie pary cyfr w parach od prawej)?',
      options: ['`894613`', '`134689`', '`316489`', '`618934`'],
      correct: 1,
      explanation: 'Pary od prawej: `98 -> 89`, `64 -> 46`, `31 -> 13`. Po złożeniu: `134689`.',
    },
  ],
};
