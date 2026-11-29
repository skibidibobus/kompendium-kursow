export const inf08StrukturyGrafy = {
  id: 'inf-08',
  displayNum: 8,
  code: 'DZIAŁ 8',
  title: 'Struktury danych (stos, kolejka, BST), grafy i algorytmy zachłanne',
  subtitle: 'LIFO/FIFO/ONP, przejścia drzew BST (Pre/In/Post-order), BFS, DFS, spójne składowe, Dijkstra i problem wyboru zajęć.',
  duration: '8–10 h (Tydzień 15–16)',
  xp: 260,

  notes: [
    {
      id: 'infn8-1',
      title: 'Stos, kolejka, kolejka priorytetowa i ONP',
      badge: 'Struktury STL',
      intro:
        'Struktury liniowe z biblioteki STL pozwalają symulować kolejki procesów, nawiasy i wyrażenia w Odwrotnej Notacji Polskiej (ONP) w kilku linijkach kodu.',
      blocks: [
        {
          type: 'table',
          title: 'Porównanie struktur danych na maturze',
          headers: ['Struktura', 'Zasada', 'Główne operacje w C++', 'Zastosowanie maturalne'],
          rows: [
            ['`stack<T>`', 'LIFO (ostatni wszedł, pierwszy wyszedł)', '`push`, `pop`, `top` — $O(1)$', 'Nawiasowanie, ONP, DFS iteracyjny'],
            ['`queue<T>`', 'FIFO (pierwszy wszedł, pierwszy wyszedł)', '`push`, `pop`, `front` — $O(1)$', 'BFS (najkrótsze ścieżki bez wag), bufory'],
            ['`priority_queue<T>`', 'Kopiec (największy element na górze)', '`push`, `pop` — $O(\\log n)$, `top` — $O(1)$', 'Algorytm Dijkstry, kod Huffmana'],
          ],
        },
        {
          type: 'prose',
          heading: 'Obliczanie wyrażenia w Odwrotnej Notacji Polskiej (ONP)',
          paragraphs: [
            'Czytając wyrażenie ONP od lewej do prawej: **liczbę** odkładamy na stos; gdy trafimy na **operator** (np. `+`, `-`, `*`, `/`), zdejmujemy ze stosu dwie liczby: najpierw `b` (prawy operand!), potem `a` (lewy operand!), wyliczamy `a op b` i wynik wrzucamy z powrotem na stos.',
          ],
        },
      ],
    },
    {
      id: 'infn8-2',
      title: 'Drzewa binarne i BST (Pre-order, In-order, Post-order)',
      badge: 'CKE Maj 2023 & 2026',
      intro:
        'W drzewie BST (Binary Search Tree) dla każdego węzła $v$ wszystkie klucze w lewym poddrzewie są **mniejsze** od $v$, a w prawym **większe** od $v$. Przejście **In-order** wypisuje więc elementy w kolejności posortowanej rosnąco!',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-inf-08-bst',
          title: 'Rysunek 1. Drzewo BST z zadania „Biblioteczka Adama” (CKE Maj 2023)',
          caption: 'Kolejność wstawiania determinuje kształt i wysokość drzewa: ciąg posortowany daje drzewo zdegenerowane (linię)!',
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Pre-order (Korzeń – Lewy – Prawy)',
              desc: 'Najpierw wypisujesz węzeł, potem schodzisz w lewo, na końcu w prawo.',
              details: {
                summary: 'Dla drzewa z rysunku: `10, 2, 1, 5, 15, 13, 25`.',
                bullets: ['W tej kolejności możesz odtworzyć strukturę drzewa BST, wstawiając elementy do pustego drzewa!'],
              },
            },
            {
              term: 'In-order (Lewy – Korzeń – Prawy)',
              desc: 'Wypisuje węzły drzewa BST w porządku **rosnącym**.',
              details: {
                summary: 'Dla drzewa z rysunku: `1, 2, 5, 10, 13, 15, 25`.',
              },
            },
            {
              term: 'Post-order (Lewy – Prawy – Korzeń)',
              desc: 'Najpierw dzieci, na samym końcu rodzic (przydatne przy zliczaniu rozmiaru poddrzew!).',
              details: {
                summary: 'Dla drzewa z rysunku: `1, 5, 2, 13, 25, 15, 10`.',
                essayUse: 'W CKE Maj 2026 („Korporacja”) policzenie liczby podwładnych każdego pracownika to dokładnie przejście Post-order / DFS od dołu do góry!',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'infn8-3',
      title: 'Grafy: lista sąsiedztwa, DFS, BFS i najkrótsze ścieżki',
      badge: 'Algorytmika grafowa',
      intro:
        'Gdy w zadaniu pojawiają się zależności między obiektami (np. przełożeni w korporacji, przesyłanie pakietów między komputerami, sieć dróg), modelujemy problem jako **graf**.',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Lista sąsiedztwa + DFS (spójne składowe / poddrzewa) + BFS (odległości)',
          code: `vector<vector<int>> adj(n + 1);
vector<bool> vis(n + 1, false);

// DFS: przejście w głąb w O(V + E)
void dfs(int u) {
    vis[u] = true;
    for (int v : adj[u]) {
        if (!vis[v]) dfs(v);
    }
}

// BFS: najkrótsza ścieżka w grafie nieważonym w O(V + E)
vector<int> bfsDist(int start, int n) {
    vector<int> dist(n + 1, -1);
    queue<int> q;
    dist[start] = 0;
    q.push(start);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : adj[u]) {
            if (dist[v] == -1) {
                dist[v] = dist[u] + 1;
                q.push(v);
            }
        }
    }
    return dist;
}`,
        },
        {
          type: 'prose',
          heading: 'Algorytm zachłanny: wybór maksymalnej liczby niepokrywających się przedziałów',
          paragraphs: [
            'Jeśli masz $n$ zajęć o przedziałach $[a_i, b_i]$ i chcesz wybrać ich jak najwięcej bez nakładania się: **posortuj przedziały rosnąco po czasie zakończenia $b_i$** i zachłannie bierz każdy kolejny, którego początek $a_i \\ge \\text{koniec ostatniego wybranego}$.',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff8-1',
      front: 'Jaka jest wartość wyrażenia ONP: `5 1 2 + 4 * + 3 -`?',
      back: '`1 + 2 = 3`, `3 * 4 = 12`, `5 + 12 = 17`, `17 - 3 =` **$14$**.',
      category: 'ONP / stos',
    },
    {
      id: 'inff8-2',
      front: 'Które przejście po drzewie BST gwarantuje wypisanie wartości w porządku rosnącym?',
      back: '**In-order** (lewy syn → korzeń → prawy syn).',
      category: 'drzewa BST',
    },
    {
      id: 'inff8-3',
      front: 'Jaka jest minimalna i maksymalna wysokość drzewa BST o $n$ węzłach (w przykładzie CKE „Biblioteczka Adama”)?',
      back: 'Minimalna liczba poziomów/półek: $\\lceil \\log_2(n + 1) \\rceil$ (drzewo zrównoważone). Maksymalna: **$n$** (gdy wstawiamy ciąg posortowany!).',
      category: 'drzewa BST',
    },
    {
      id: 'inff8-4',
      front: 'Który algorytm znajduje najkrótsze ścieżki w grafie **nieważonym**, a który w grafie o **nieujemnych wagach**?',
      back: 'Nieważony: **BFS** w $O(V + E)$. Nieujemne wagi: **Dijkstra** z kolejką priorytetową w $O((V + E)\\log V)$.',
      category: 'grafy',
    },
    {
      id: 'inff8-5',
      front: 'Według jakiego kryterium sortujemy przedziały $[a_i, b_i]$ w zachłannym problemie wyboru maksymalnej liczby zajęć?',
      back: 'Rosnąco według **czasu zakończenia $b_i$** (im szybciej zajęcie się kończy, tym więcej miejsca zostawia kolejnym).',
      category: 'zachłanne',
    },
  ],

  quiz: [
    {
      id: 'infq8-1',
      q: 'W drzewie BST wstawiono kolejno liczby: `10, 2, 15, 13, 1, 5, 25` (CKE Maj 2023). Jak wygląda przejście **Post-order** po tym drzewie?',
      options: [
        '`1, 2, 5, 10, 13, 15, 25`',
        '`10, 2, 1, 5, 15, 13, 25`',
        '`1, 5, 2, 13, 25, 15, 10`',
        '`25, 15, 13, 10, 5, 2, 1`',
      ],
      correct: 2,
      explanation: 'Post-order: najpierw lewe poddrzewo (`1, 5, 2`), potem prawe poddrzewo (`13, 25, 15`), na końcu korzeń (`10`).',
    },
    {
      id: 'infq8-2',
      q: 'Ile wynosi wynik wyrażenia ONP: `8 2 / 3 -`? (Uwaga na kolejność argumentów odejmowania i dzielenia!)',
      options: ['`-1`', '`1`', '`2`', '`13`'],
      correct: 1,
      explanation: '`8 2 /` to `8 / 2 = 4`. Następnie `4 3 -` to `4 - 3 = 1` (zdejmujemy 3 jako prawy argument, 4 jako lewy).',
    },
    {
      id: 'infq8-3',
      q: 'Masz graf o $V = 50\\,000$ wierzchołkach i $E = 49\\,999$ krawędziach (drzewo). Która reprezentacja grafu jest konieczna w C++, aby zmieścić się w pamięci i policzyć poddrzewa w $O(V)$?',
      options: [
        'Macierz sąsiedztwa `bool M[50001][50001]`',
        'Lista sąsiedztwa `vector<vector<int>> adj(50001)`',
        'Lista trójek o rozmiarze $V^2$',
        'Tablica trójwymiarowa',
      ],
      correct: 1,
      explanation: 'Macierz sąsiedztwa $50\\,000 \\times 50\\,000$ wymagałaby $\\approx 2{,}5\\text{ GB}$ pamięci! Lista sąsiedztwa zajmuje jedynie $O(V + E)$ (kilka MB).',
    },
    {
      id: 'infq8-4',
      q: 'Która struktura danych z C++ STL służy bezpośrednio do implementacji algorytmu BFS?',
      options: ['`std::stack`', '`std::queue`', '`std::set`', '`std::map`'],
      correct: 1,
      explanation: 'BFS odwiedza wierzchołki warstwami (rosnąca odległość od źródła), co wymaga kolejki FIFO (`std::queue`).',
    },
    {
      id: 'infq8-5',
      q: 'Co się stanie z algorytmem Dijkstry, jeśli w grafie pojawią się krawędzie o **ujemnych wagach**?',
      options: [
        'Zawsze znajdzie najkrótszą ścieżkę szybciej',
        'Może zwrócić błędną odległość, bo raz „zamknięty” wierzchołek mógłby zostać później skrócony krawędzią ujemną',
        'Działa poprawnie, o ile graf jest spójny',
        'Zamienia się w DFS',
      ],
      correct: 1,
      explanation: 'Dijkstra zakłada monotoniczność ścieżek (nieujemne wagi). Przy ujemnych wagach używa się algorytmu Bellmana-Forda.',
    },
  ],
};
