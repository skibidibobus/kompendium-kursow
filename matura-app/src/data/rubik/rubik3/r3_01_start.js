import { invertAlgorithm } from '../cubeEngine.js';

export const r301Start = {
  id: 'r3-01',
  displayNum: 1,
  code: 'POZIOM 1 • ROOKIE',
  title: 'Start 3×3 — Anatomia, Notacja WCA i Chwyt',
  subtitle: 'Poznaj 3 rodzaje klocków, nieruchome centra i chwyć kostkę jak prawdziwy speedcuber od pierwszego dnia',
  duration: '35 min • Poziom 1/8',
  xp: 200,
  targetTime: 'Cel poziomu: Opanuj notację i Home Grip',

  notes: [
    {
      id: 'r3n1-1',
      title: 'Tajemnica kostki 3×3: układamy KLOCKI, nie naklejki',
      badge: 'Anatomia 3×3',
      intro:
        'Większość osób nie potrafi ułożyć kostki 3×3, bo próbuje układać „kolorowe ścianki” po jednej naklejce. Tak się nie da! Kostka ma **3 rodzaje klocków**, które nigdy nie zmieniają swojej roli.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-rubik-anatomy-3x3',
          title: 'Rysunek 1. Trzy rodzaje klocków na kostce 3×3',
          caption: 'Centra są przykręcone do krzyżaka w środku — to one wyznaczają kolor całej ściany.',
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Centrum (6 klocków)',
              desc: 'Środkowy klocek z 1 kolorem. Wyznacza kolor całej ściany.',
              details: {
                summary: 'Centra mogą się tylko obracać wokół własnej osi — NIGDY nie przeskoczą na inną ścianę!',
                bullets: [
                  'Białe centrum jest zawsze naprzeciw Żółtego.',
                  'Zielone centrum jest zawsze naprzeciw Niebieskiego.',
                  'Czerwone centrum jest zawsze naprzeciw Pomarańczowego.',
                ],
                proTip: 'Jeśli ktoś wmawia Ci, że ułożył 1 ściankę, ale boki się nie zgadzają — to tak naprawdę nie ułożył ani jednej warstwy poprawnie.',
              },
            },
            {
              term: 'Krawędź (12 klocków)',
              desc: 'Klocek z 2 kolorami między centrami. Tworzy Krzyż i 2. warstwę.',
              details: {
                summary: 'Krawędź ma 2 naklejki i zawsze pozostaje krawędzią.',
                bullets: [
                  'Krawędź biało-zielona musi trafić dokładnie między białe i zielone centrum.',
                ],
              },
            },
            {
              term: 'Narożnik (8 klocków)',
              desc: 'Klocek z 3 kolorami w rogach kostki.',
              details: {
                summary: 'Narożnik ma 3 kolory i pasuje tylko do jednego konkretnego rogu między trzema odpowiednimi centrami.',
                bullets: [
                  'Przykład: narożnik Biało-Zielono-Pomarańczowy pasuje wyłącznie między Białym, Zielonym i Pomarańczowym centrum.',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: 'r3n1-2',
      title: 'Notacja WCA 3×3 — litery, apostrofy, 2, szerokie i środkowe ruchy',
      badge: 'Notacja 3×3',
      intro:
        'W kostce 3×3 oprócz podstawowych ścian (`R, L, U, D, F, B`) pojawiają się czasem **ruchy szerokie** (dwie warstwy naraz, np. `r`, `f`) oraz **ruchy środkowe** (`M`).',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-rubik-notation',
          title: 'Rysunek 2. Podstawowa notacja ruchów (R, L, U, D, F, B)',
          caption: 'Litera = 90° z zegarem. Apostrof (\') = 90° przeciwnie. Cyfra 2 = 180°.',
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Małe litery (r, f, u...)',
              desc: 'Ruch szeroki (wide move) — obracasz dwie sąsiednie warstwy naraz!',
              details: {
                summary: 'Np. `r` oznacza prawą ścianę + środkową warstwę jednocześnie w stronę R.',
                bullets: [
                  'Używa się ich w ultraszybkich algorytmach 2-Look OLL (np. przypadek L-shape i T-OCLL).',
                ],
              },
            },
            {
              term: 'Ruchy środkowe (M, M\', M2)',
              desc: 'Obrót samej środkowej warstwy między L i R.',
              details: {
                summary: 'Uwaga na kierunek! M idzie w tę samą stronę co L (do siebie w dół), a M\' idzie w górę (jak R)!',
                bullets: [
                  'M\' wykonujesz prawym lub lewym palcem serdecznym od spodu z tyłu, popychając dolną-tylną krawędź w górę.',
                  'M2 jest sercem H-Perma i Z-Perma w PLL!',
                ],
                proTip: 'Zapamiętaj: M\' (M-prime) idzie w GÓRĘ od siebie — tak jak R!',
              },
            },
            {
              term: 'Rotacje kostki (x, y, z)',
              desc: 'Obrót całej kostki w dłoniach bez mieszania warstw.',
              details: {
                summary: 'x = obrót jak R, y = obrót jak U, z = obrót jak F.',
                bullets: [
                  'Staramy się robić jak najmniej rotacji (szczególnie w F2L — max 1 rotacja `y` lub `y\'` na parę).',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: 'r3n1-3',
      title: 'Chwyt bazowy (Home Grip) i pierwsze triggery',
      badge: 'Technika',
      intro:
        'Zanim ułożysz pierwszą kostkę 3×3, naucz się trzymać ją poprawnie. Dzięki temu od razu wyrobisz nawyki, które pozwolą Ci zejść poniżej 20 sekund bez oduczania się błędów.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-rubik-fingertricks',
          title: 'Rysunek 3. Home Grip — podstawa szybkiego kręcenia',
          caption: 'Oba kciuki leżą na przednich krawędziach środkowej warstwy, a reszta palców pracuje z tyłu i na górze.',
        },
        {
          type: 'rubik-case',
          id: 'r3c1-sexy',
          size: 3,
          title: 'Ćwiczenie startowe: Sexy Move (R U R\' U\')',
          badge: 'Trigger bazowy',
          targetTime: '< 0.5s',
          recognition: 'Król wszystkich triggerów — wstawia białe narożniki i buduje połowę algorytmów OLL/PLL.',
          setup: invertAlgorithm("R U R' U'"),
          alg: "R U R' U'",
          fingertrick: 'Prawy nadgarstek R → prawy wskazujący U → nadgarstek R\' → lewy wskazujący U\'.',
          memoryHook: 'Góra – Lewo – Dół – Prawo. Po 6 powtórzeniach kostka wraca do ideału.',
        },
      ],
    },
  ],

  flashcards: [
    { id: 'r3f1-1', front: 'Ile klocków ma kostka 3×3 (centra, krawędzie, narożniki)?', back: '6 centrów, 12 krawędzi, 8 narożników (razem 26 widocznych klocków).', category: 'anatomia' },
    { id: 'r3f1-2', front: 'Czy centra mogą zmienić swoje położenie względem siebie?', back: 'NIE. Centra są na stałym krzyżaku — biały zawsze naprzeciw żółtego, zielony naprzeciw niebieskiego, czerwony naprzeciw pomarańczowego.', category: 'anatomia' },
    { id: 'r3f1-3', front: 'W którą stronę kręci się ruch M oraz M\'?', back: 'M idzie w dół (jak L). M\' idzie w górę od siebie (jak R).', hint: 'M follows L', category: 'notacja' },
    { id: 'r3f1-4', front: 'Co oznacza mała litera w notacji (np. r lub f)?', back: 'Ruch szeroki (wide move): obrót danej ściany razem ze środkową warstwą obok niej.', category: 'notacja' },
    { id: 'r3f1-5', front: 'Co oznaczają rotacje x, y, z?', back: 'Obrót całej kostki w rękach: x jak R, y jak U, z jak F.', category: 'notacja' },
    { id: 'r3f1-6', front: 'Jaki jest zapis Sexy Move i po ilu razach kostka wraca do stanu wyjściowego?', back: 'R U R\' U\' — wraca po 6 powtórzeniach.', category: 'trigger' },
    { id: 'r3f1-7', front: 'Gdzie spoczywają kciuki w Home Grip?', back: 'Na przedniej ścianie (F) po lewej i prawej stronie środkowego rzędu.', category: 'chwyt' },
    { id: 'r3f1-8', front: 'Jakiego typu klocki mają po 2 kolory?', back: 'Krawędzie (12 sztuk).', category: 'anatomia' },
  ],

  quiz: [
    {
      id: 'r3q1-1',
      q: 'Ile krawędzi i ile narożników ma standardowa kostka 3×3?',
      options: ['8 krawędzi i 12 narożników', '12 krawędzi i 8 narożników', '6 krawędzi i 8 narożników', '12 krawędzi i 12 narożników'],
      correct: 1,
      explanation: 'Kostka 3×3 ma 6 centrów, 12 krawędzi (2-kolorowych) i 8 narożników (3-kolorowych).',
    },
    {
      id: 'r3q1-2',
      q: 'Co wyznacza docelowy kolor każdej ściany na kostce 3×3?',
      options: ['Dowolny narożnik', 'Środkowy klocek (Centrum)', 'Krawędź z przodu', 'Kolor tła naklejki'],
      correct: 1,
      explanation: 'Centra są zamocowane na krzyżaku w środku kostki i nigdy nie zmieniają sąsiedztwa.',
    },
    {
      id: 'r3q1-3',
      q: 'W którą stronę obraca się środkowa warstwa przy zapisie M\' (M-prime)?',
      options: ['W dół (do siebie, jak L)', 'W górę (od siebie, jak R)', 'W lewo (jak U)', 'Cała kostka obraca się o 180°'],
      correct: 1,
      explanation: 'Ruch M idzie w stronę L (w dół), więc M\' idzie w stronę R (w górę od siebie).',
    },
    {
      id: 'r3q1-4',
      q: 'Co oznacza zapis f w algorytmie (mała litera)?',
      options: ['Bardzo lekki ruch F', 'Obrót przedniej ściany F razem ze środkową warstwą S (2 warstwy naraz)', 'Obrót tylnej ściany', 'Szybki fingertrick F\''],
      correct: 1,
      explanation: 'Małe litery (r, l, u, d, f, b) to ruchy szerokie (wide moves) — poruszają dwie warstwy jednocześnie.',
    },
    {
      id: 'r3q1-5',
      q: 'Jaki jest cel „Home Grip”?',
      options: ['Ładny wygląd na zdjęciu', 'Możliwość robienia ruchów R, U, U\', F\' bez odrywania dłoni od kostki', 'Obracanie kostki dwoma rękami po każdym ruchu', 'Trzymanie wyłącznie białej ściany z przodu'],
      correct: 1,
      explanation: 'Home Grip minimalizuje regripy i pozwala od razu wykonywać większość ruchów samymi palcami.',
    },
    {
      id: 'r3q1-6',
      q: 'Która para kolorów ZAWSZE leży naprzeciwko siebie w standardowym układzie WCA?',
      options: ['Biały i Zielony', 'Zielony i Niebieski', 'Czerwony i Żółty', 'Niebieski i Pomarańczowy'],
      correct: 1,
      explanation: 'Przeciwne pary to: Biały↔Żółty, Zielony↔Niebieski, Czerwony↔Pomarańczowy.',
    },
  ],

  drills: [
    {
      id: 'r3d1-1',
      size: 3,
      title: 'Drill 1: Sexy Move na 3×3 (R U R\' U\')',
      badge: 'Trigger 1',
      targetTime: '< 0.5s',
      goalCheck: 'solved',
      recognition: 'Wykonaj szybki Sexy Move bez odrywania kciuków z przodu.',
      setup: invertAlgorithm("R U R' U'"),
      alg: "R U R' U'",
      fingertrick: 'U prawym wskazującym, U\' lewym wskazującym.',
      memoryHook: '6 razy z rzędu na ułożonej kostce = świetna rozgrzewka przed sesją.',
    },
    {
      id: 'r3d1-2',
      size: 3,
      title: 'Drill 2: Left Sexy Move (L\' U\' L U)',
      badge: 'Trigger 2',
      targetTime: '< 0.7s',
      goalCheck: 'solved',
      recognition: 'Wersja na lewą rękę — przyda się w 2. warstwie LBL i F2L.',
      setup: invertAlgorithm("L' U' L U"),
      alg: "L' U' L U",
      fingertrick: 'Lewy nadgarstek w górę (L\'), lewy wskazujący (U\'), lewy nadgarstek w dół (L), prawy wskazujący (U).',
      memoryHook: 'Wyrównuj siłę obu rąk od pierwszego poziomu.',
    },
    {
      id: 'r3d1-3',
      size: 3,
      title: 'Drill 3: Sledgehammer (R\' F R F\')',
      badge: 'Trigger 3',
      targetTime: '< 0.7s',
      goalCheck: 'solved',
      recognition: 'Ważny trigger do wstawiania krawędzi i końcówek PLL/OLL.',
      setup: invertAlgorithm("R' F R F'"),
      alg: "R' F R F'",
      fingertrick: 'F prawym wskazującym, F\' prawym kciukiem od dołu.',
      memoryHook: 'Nie puszczaj lewej ręki podczas F i F\'.',
    },
  ],
};
