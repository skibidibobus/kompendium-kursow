export const inf09GeometriaSymulacje = {
  id: 'inf-09',
  displayNum: 9,
  code: 'DZIAŁ 9',
  title: 'Geometria obliczeniowa i symulacje dyskretne w C++',
  subtitle: 'Odległość bez sqrt, iloczyn wektorowy (współliniowość, pole wielokąta), punkty kratowe i symulacje krokowe (dron, pakiety).',
  duration: '6–8 h (Tydzień 17)',
  xp: 230,

  notes: [
    {
      id: 'infn9-1',
      title: 'Odległości, punkty kratowe i unikanie błędów zmiennoprzecinkowych',
      badge: 'Pewniak CKE',
      intro:
        'W zadaniach geometrycznych na maturze CKE (np. *Dron* 2025, punkty w kole/kwadracie) najważniejszą zasadą jest **liczenie na liczbach całkowitych (`long long`)** tak długo, jak to możliwe.',
      blocks: [
        {
          type: 'prose',
          heading: 'Kwadrat odległości i twierdzenie Picka / punkty na odcinku',
          paragraphs: [
            '**1. Porównywanie odległości bez pierwiastka:** zamiast $d = \\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$ (ryzyko zaokrągleń `double`), porównuj kwadrat odległości: $d^2 = (x_2-x_1)^2 + (y_2-y_1)^2$ w `long long`. Punkt $(x, y)$ leży wewnątrz/na brzegu koła o środku $(x_0, y_0)$ i promieniu $R$, gdy $(x-x_0)^2 + (y-y_0)^2 \\le R^2$.',
            '**2. Punkty kratowe na odcinku:** liczba punktów o obu współrzędnych całkowitych leżących na odcinku o końcach $(x_1, y_1)$ i $(x_2, y_2)$ wynosi dokładnie $\\text{NWD}(|x_2 - x_1|,\\, |y_2 - y_1|) + 1$ (bez końców: $\\text{NWD} - 1$).',
          ],
        },
        {
          type: 'code',
          lang: 'C++',
          title: 'Iloczyn wektorowy, współliniowość i pole wielokąta (wzór sznurowadłowy)',
          code: `struct Point { long long x, y; };

// Iloczyn wektorowy (B - A) x (C - A):
// > 0: skręt w lewo, < 0: skręt w prawo, == 0: punkty współliniowe!
long long cross(Point A, Point B, Point C) {
    return (B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x);
}

// Czy punkt P leży na odcinku AB?
bool onSegment(Point A, Point B, Point P) {
    return cross(A, B, P) == 0 &&
           min(A.x, B.x) <= P.x && P.x <= max(A.x, B.x) &&
           min(A.y, B.y) <= P.y && P.y <= max(A.y, B.y);
}

// Podwojone pole prostego wielokąta (zawsze całkowite!)
long long doublePolygonArea(const vector<Point>& poly) {
    long long s = 0;
    int n = poly.size();
    for (int i = 0; i < n; ++i) {
        int j = (i + 1) % n;
        s += poly[i].x * poly[j].y - poly[j].x * poly[i].y;
    }
    return llabs(s);
}`,
        },
      ],
    },
    {
      id: 'infn9-2',
      title: 'Symulacje dyskretne krok po kroku w C++',
      badge: 'Arkusz 2 CKE',
      intro:
        'Zadania takie jak *Dron* (CKE Maj 2025) czy *Komputery i pakiety* (CKE Czerwiec 2024) wymagają zasymulowania ruchu lub przekazywania pakietów w kolejnych rundach z rozróżnieniem stanu „przed” i „po” kroku.',
      blocks: [
        {
          type: 'callout',
          variant: 'amber',
          title: 'Kluczowa pułapka symulacji: nadpisywanie tablicy „w locie”',
          items: [
            'Jeśli w jednej rundzie wszystkie elementy wykonują ruch **jednocześnie** (np. każdy komputer wysyła pakiety z poprzedniej rundy), nigdy nie wpisuj wyników bezpośrednio do tej samej tablicy, z której czytasz!',
            'Zastosuj **podwójne buforowanie**: czytaj z `cur[]`, zapisuj do pustego `next[]`, a po zakończeniu rundy zrób `cur.swap(next);`.',
          ],
        },
        {
          type: 'code',
          lang: 'C++',
          title: 'Wzorzec symulacji jednoczesnej (podwójne buforowanie)',
          code: `vector<int> pos(n + 1); // aktualny stan
for (int i = 1; i <= n; ++i) pos[i] = i; // runda 0

for (int runda = 1; runda <= R; ++runda) {
    vector<int> nextPos(n + 1);
    for (int pakiet = 1; pakiet <= n; ++pakiet) {
        nextPos[pakiet] = odbiorca[pos[pakiet]];
    }
    pos.swap(nextPos);
}`,
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff9-1',
      front: 'Ile punktów kratowych (o całkowitych współrzędnych) leży **wewnątrz** odcinka (bez jego końców) o końcach $(x_1, y_1)$ i $(x_2, y_2)$?',
      back: '$\\text{NWD}(|x_2 - x_1|,\\, |y_2 - y_1|) - 1$. (Łącznie z końcami: $\\text{NWD} + 1$).',
      category: 'geometria',
    },
    {
      id: 'inff9-2',
      front: 'Jak bez użycia `sqrt` ani `double` sprawdzić współliniowość trzech punktów całkowitych $A, B, C$?',
      back: 'Sprawdzając, czy iloczyn wektorowy wynosi `0`: `(B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x) == 0`.',
      category: 'geometria',
    },
    {
      id: 'inff9-3',
      front: 'Jak brzmi wzór na pole trójkąta o wierzchołkach $A, B, C$ za pomocą iloczynu wektorowego?',
      back: '$P_{\\triangle ABC} = \\frac{1}{2} | (x_B - x_A)(y_C - y_A) - (y_B - y_A)(x_C - x_A) |$.',
      category: 'geometria',
    },
    {
      id: 'inff9-4',
      front: 'Jak zapobiec nadpisaniu danych podczas jednoczesnej symulacji jednej rundy w C++?',
      back: 'Użyć osobnej tablicy na nowy stan (`nextState`) i po obliczeniu całej rundy zamienić wektory (`cur.swap(next)`).',
      category: 'symulacje',
    },
  ],

  quiz: [
    {
      id: 'infq9-1',
      q: 'Ile punktów o obu współrzędnych całkowitych leży na odcinku o końcach $(1, 2)$ i $(7, 10)$ (łącznie z końcami)?',
      options: ['2', '3', '5', '8'],
      correct: 1,
      explanation: '$\\Delta x = |7-1| = 6$, $\\Delta y = |10-2| = 8$. $\\text{NWD}(6, 8) + 1 = 2 + 1 = 3$ punkty: $(1,2)$, $(4,6)$ oraz $(7,10)$.',
    },
    {
      id: 'infq9-2',
      q: 'Kiedy dwa punkty $A(0,0), B(4,6), C(x,y)$ są współliniowe (i nie trzeba używać dzielenia `dy/dx`)?',
      options: [
        'Gdy $4y - 6x = 0$',
        'Gdy $4x + 6y = 0$',
        'Gdy $x + y = 10$',
        'Gdy $\\text{NWD}(x, y) = 1$',
      ],
      correct: 0,
      explanation: 'Iloczyn wektorowy $(B-A) \\times (C-A) = 4\\cdot y - 6\\cdot x = 0$. Unikamy dzielenia przez zero przy odcinkach pionowych!',
    },
    {
      id: 'infq9-3',
      q: 'Punkt $P(3, 4)$ oraz punkt $Q(4, 3)$ porównujemy pod kątem odległości od początku układu $(0, 0)$. Który test w C++ jest najbezpieczniejszy?',
      options: [
        '`sqrt(x*x + y*y) == 5.0`',
        '`1LL * x * x + 1LL * y * y <= 25`',
        '`abs(x) + abs(y) <= 7`',
        '`(float)x / y`',
      ],
      correct: 1,
      explanation: 'Porównywanie kwadratów odległości na `long long` eliminuje wszelkie błędy zaokrągleń `float`/`double`.',
    },
    {
      id: 'infq9-4',
      q: 'W zadaniu CKE Maj 2025 („Dron”) szukano trójki punktów $P_1, P_2, P_3$ na trasie drona, z których jeden jest dokładnie środkiem odcinka łączącego dwa pozostałe. Co musi spełniać środek $P_2$ względem $P_1$ i $P_3$?',
      options: [
        '$P_2 = P_1 + P_3$',
        '$2 \\cdot x_2 = x_1 + x_3$ oraz $2 \\cdot y_2 = y_1 + y_3$',
        '$x_1 \\cdot x_3 = x_2^2$',
        '$x_1 + y_1 = x_3 + y_3$',
      ],
      correct: 1,
      explanation: 'Środek odcinka $P_1 P_3$ ma współrzędne $(\\frac{x_1+x_3}{2},\\, \\frac{y_1+y_3}{2})$. Mnożąc przez 2 zostajemy wyłącznie w liczbach całkowitych!',
    },
  ],
};
