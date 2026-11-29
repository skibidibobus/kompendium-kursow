export const inf05SzukanieSortowanie = {
  id: 'inf-05',
  displayNum: 5,
  code: 'DZIAŁ 5',
  title: 'Przeszukiwanie, sortowanie, sumy prefiksowe i dwa wskaźniki',
  subtitle: 'Wyszukiwanie binarne O(log n), sortowania O(n²) vs O(n log n), sumy prefiksowe, gąsienica i algorytm Kadane.',
  duration: '8–10 h (Tydzień 9–10)',
  xp: 250,

  notes: [
    {
      id: 'infn5-1',
      title: 'Wyszukiwanie binarne (Binary Search) i wyszukiwanie po wyniku',
      badge: 'Pewniak CKE',
      intro:
        'Gdy dane są **posortowane** (lub funkcja sprawdzająca jest monotoniczna), przeszukiwanie w $O(n)$ zastępujemy wyszukiwaniem binarnym w $O(\\log n)$. Dla $n = 1\\,000\\,000$ to zaledwie ok. 20 porównań!',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-inf-05-bsearch',
          title: 'Rysunek 1. Wyszukiwanie binarne w tablicy posortowanej',
          caption: 'W każdej iteracji odrzucamy dokładnie połowę pozostałego przedziału.',
        },
        {
          type: 'code',
          lang: 'C++',
          title: 'Klasyczne wyszukiwanie binarne oraz STL lower_bound / upper_bound',
          code: `// Ręczne wyszukiwanie binarne (zwraca indeks lub -1)
int binarySearch(const vector<int>& a, int x) {
    int l = 0, r = (int)a.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (a[mid] == x) return mid;
        if (a[mid] < x) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}

// W STL (wymaga posortowanego wektora!):
// binary_search(a.begin(), a.end(), x) -> bool
// lower_bound(a.begin(), a.end(), x)   -> iterator na pierwszy >= x
// upper_bound(a.begin(), a.end(), x)   -> iterator na pierwszy > x
// Liczba wystąpień x w posortowanym a: upper_bound(...) - lower_bound(...)`,
        },
      ],
    },
    {
      id: 'infn5-2',
      title: 'Algorytmy sortowania — porównanie złożoności i własności',
      badge: 'Teoria i STL',
      intro:
        'W Arkuszu 1 CKE pyta o złożoność czasową, pamięciową i stabilność algorytmów sortowania. W Arkuszu 2 korzystasz po prostu z `std::sort` lub sortowania przez zliczanie.',
      blocks: [
        {
          type: 'table',
          title: 'Porównanie maturalnych algorytmów sortowania',
          headers: ['Algorytm', 'Średnia', 'Pesymistyczna', 'Pamięć', 'Stabilny?'],
          rows: [
            ['Bąbelkowe (Bubble Sort)', '$O(n^2)$', '$O(n^2)$', '$O(1)$', 'Tak'],
            ['Przez wstawianie (Insertion)', '$O(n^2)$', '$O(n^2)$', '$O(1)$', 'Tak'],
            ['Przez wybieranie (Selection)', '$O(n^2)$', '$O(n^2)$', '$O(1)$', 'Nie (zwykle)'],
            ['Przez scalanie (MergeSort)', '$O(n \\log n)$', '$O(n \\log n)$', '$O(n)$', 'Tak'],
            ['Szybkie (QuickSort)', '$O(n \\log n)$', '$O(n^2)$', '$O(\\log n)$', 'Nie'],
            ['Przez zliczanie (Counting)', '$O(n + k)$', '$O(n + k)$', '$O(k)$', 'Tak'],
          ],
        },
      ],
    },
    {
      id: 'infn5-3',
      title: 'Sumy prefiksowe 1D i technika dwóch wskaźników (Kadane)',
      badge: 'Optymalizacja $O(n)$',
      intro:
        'Zadania typu *„znajdź najdłuższy spójny podciąg o sumie $\\le S$”* lub *„podaj sumę na przedziale $[l, r]$ dla wielu zapytań”* rozwiązuje się w czasie liniowym $O(n)$ bez podwójnej pętli.',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Sumy prefiksowe 1D, dwa wskaźniki (gąsienica) i algorytm Kadane',
          code: `// 1. Sumy prefiksowe: pref[0] = 0, pref[i] = a[0] + ... + a[i-1]
vector<long long> pref(n + 1, 0);
for (int i = 0; i < n; ++i) pref[i + 1] = pref[i] + a[i];
// Suma na przedziale [l..r] (0-indeksowanym) w O(1):
long long rangeSum = pref[r + 1] - pref[l];

// 2. Dwa wskaźniki (najdłuższy spójny podciąg nieujemnych liczb o sumie <= S)
int l = 0, bestLen = 0;
long long cur = 0;
for (int r = 0; r < n; ++r) {
    cur += a[r];
    while (cur > S && l <= r) cur -= a[l++];
    bestLen = max(bestLen, r - l + 1);
}

// 3. Algorytm Kadane: maksymalna suma spójnego podciągu (także z ujemnymi!)
long long maxSum = a[0], curSum = a[0];
for (int i = 1; i < n; ++i) {
    curSum = max((long long)a[i], curSum + a[i]);
    maxSum = max(maxSum, curSum);
}`,
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff5-1',
      front: 'Jaki warunek musi spełniać tablica, aby zadziałało wyszukiwanie binarne?',
      back: 'Musi być **posortowana** (rosnąco lub malejąco).',
      category: 'wyszukiwanie',
    },
    {
      id: 'inff5-2',
      front: 'Które sortowanie ma **gwarantowaną** złożoność $O(n \\log n)$ nawet w pesymistycznym przypadku i jest stabilne?',
      back: '**MergeSort** (sortowanie przez scalanie) — kosztem $O(n)$ dodatkowej pamięci.',
      category: 'sortowanie',
    },
    {
      id: 'inff5-3',
      front: 'Jak w C++ z użyciem STL policzyć liczbę wystąpień wartości `x` w posortowanym wektorze `v` w czasie $O(\\log n)$?',
      back: '`upper_bound(v.begin(), v.end(), x) - lower_bound(v.begin(), v.end(), x)`',
      category: 'C++ STL',
    },
    {
      id: 'inff5-4',
      front: 'Co robi algorytm Kadane i jaka jest jego złożoność?',
      back: 'Wyznacza **maksymalną sumę spójnego podciągu** w tablicy (również z liczbami ujemnymi) w czasie $O(n)$ i pamięci $O(1)$.',
      category: 'optymalizacja',
    },
    {
      id: 'inff5-5',
      front: 'Kiedy sortowanie przez zliczanie (`CountingSort`) bije `std::sort` na głowę?',
      back: 'Gdy wartości pochodzą z małego zakresu całkowitego $[0..k]$ (np. liczby $[2, 2000]$ w CKE 2024 lub cyfry `0..99` w `pi.txt` CKE 2023) — działa w $O(n + k)$.',
      category: 'sortowanie',
    },
  ],

  quiz: [
    {
      id: 'infq5-1',
      q: 'Ile porównań maksymalnie wykona wyszukiwanie binarne w posortowanej tablicy liczącej $1024$ elementy?',
      options: ['Około $10$–$11$', 'Około $512$', 'Około $32$', 'Dokładnie $1024$'],
      correct: 0,
      explanation: '$\\log_2(1024) = 10$, więc po maksymalnie 10–11 krokach przedział zawęża się do 1 elementu.',
    },
    {
      id: 'infq5-2',
      q: 'Który algorytm sortowania może w pesymistycznym przypadku (np. posortowana tablica przy złym wyborze pivota) działać w czasie $O(n^2)$?',
      options: ['MergeSort', 'CountingSort', 'QuickSort', 'HeapSort'],
      correct: 2,
      explanation: 'Klasyczny QuickSort ze skrajnym elementem jako pivotem ma pesymistyczną złożoność $O(n^2)$, choć średnio działa w $O(n \\log n)$.',
    },
    {
      id: 'infq5-3',
      q: 'Masz tablicę sum prefiksowych `pref[0..n]`, gdzie `pref[0] = 0` oraz `pref[i] = a[0] + ... + a[i-1]`. Jak obliczyć sumę elementów od indeksu `2` do `5` włącznie?',
      options: [
        '`pref[5] - pref[2]`',
        '`pref[6] - pref[2]`',
        '`pref[5] - pref[1]`',
        '`pref[6] - pref[3]`',
      ],
      correct: 1,
      explanation: '`pref[6]` to suma `a[0..5]`, a `pref[2]` to suma `a[0..1]`. Różnica `pref[6] - pref[2]` daje dokładnie `a[2] + a[3] + a[4] + a[5]`.',
    },
    {
      id: 'infq5-4',
      q: 'W zadaniu CKE Maj 2023 (`pi.txt`, 10 000 cyfr) szukano najczęstszego i najrzadszego fragmentu 2-cyfrowego (`00`..`99`). Jaka struktura daje najprostsze rozwiązanie w $O(n)$?',
      options: [
        'Tablica zliczająca `int cnt[100] = {}` (Counting)',
        'Podwójna pętla po wszystkich parach pozycji',
        'Graf nieskierowany o 1000 wierzchołkach',
        'Rekurencyjny backtracking',
      ],
      correct: 0,
      explanation: 'Fragmenty 2-cyfrowe to liczby całkowite `0..99`. Zwykła tablica `cnt[100]` zlicza wszystkie fragmenty w jednym przebiegu w $O(n)$.',
    },
    {
      id: 'infq5-5',
      q: 'Co oznacza stabilność algorytmu sortowania?',
      options: [
        'Algorytm nigdy nie zużywa więcej niż $O(1)$ pamięci',
        'Elementy o równych kluczach zachowują swoją pierwotną kolejność względną',
        'Czas działania nie zależy od danych wejściowych',
        'Algorytm zawsze sortuje malejąco',
      ],
      correct: 1,
      explanation: 'Sortowanie stabilne zachowuje kolejność elementów o tym samym kluczu (np. `std::stable_sort` lub MergeSort).',
    },
  ],
};
