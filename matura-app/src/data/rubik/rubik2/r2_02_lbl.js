import { invertAlgorithm } from '../cubeEngine.js';

export const r202Lbl = {
  id: 'r2-02',
  displayNum: 2,
  code: 'POZIOM 2 • SUB-45s',
  title: 'Pierwsze Ułożenie — Metoda Podstawowa (LBL)',
  subtitle: 'Layer-By-Layer: jak ułożyć całą kostkę 2×2 od zera za pomocą tylko 3 prostych algorytmów',
  duration: '45 min • Poziom 2/6',
  xp: 250,
  targetTime: 'Cel poziomu: Pierwsze ułożenie < 45s',

  notes: [
    {
      id: 'r2n2-1',
      title: 'Krok 1: Pierwsza warstwa (Biały dół + pasujące boki)',
      badge: 'Etap 1/3',
      intro:
        'W metodzie **LBL (Layer-By-Layer)** zaczynamy od ułożenia pełnej **białej warstwy na dole**, tak aby boki białych narożników zgadzały się parami. Na tym etapie nie potrzebujesz żadnego wykutego algorytmu — wystarczy **Sexy Move (`R U R\' U\'`)**.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-rubik-2x2-roadmap',
          title: 'Rysunek 2. Twoja droga na 2×2 od LBL do Sub-10s',
          caption: 'Metoda LBL to fundament — dzięki niej rozumiesz kostkę, zanim przyspieszysz do Ortegi.',
        },
        {
          type: 'prose',
          heading: 'Jak włożyć biały narożnik na swoje miejsce?',
          paragraphs: [
            '1. Wybierz dowolny biały narożnik i ustaw go białym w dół w **lewym tylnym dolnym rogu (DBL)**. To Twój „kotwiczący” klocek — np. Biały-Czerwony-Niebieski.',
            '2. Szukaj pozostałych 3 białych narożników na górze. Jeśli biały narożnik ma wspólny kolor boczny z klockiem na dole (np. Czerwony lub Niebieski), ustaw go nad jego docelowym miejscem w **prawym przednim górnym rogu (UFR)**.',
            '3. Powtarzaj **`R U R\' U\'`** (1, 3 lub 5 razy), aż klocek wskoczy białym na dół i kolory boczne będą pasować! Jeśli biały narożnik siedzi już na dole, ale na złym miejscu — wybij go jednym `R U R\' U\'`.',
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Biała naklejka patrzy w bok czy w górę? Zrób to szybciej!',
          items: [
            'Jeśli biała naklejka patrzy **w prawo (R)** → wstawiasz w 3 ruchach: `R U R\'`.',
            'Jeśli biała naklejka patrzy **do przodu (F)** → wstawiasz w 4 ruchach: `U R U\' R\'` (albo `F\' U\' F`).',
            'Jeśli biała naklejka patrzy **do góry (U)** → wystarczy `R U2 R\' U\' R U R\'` (lub `3 × Sexy Move`).',
          ],
        },
      ],
    },
    {
      id: 'r2n2-2',
      title: 'Krok 2: Żółta góra (Orientacja narożników)',
      badge: 'Etap 2/3',
      intro:
        'Gdy dolna biała warstwa jest gotowa z pasującymi bokami, czas obrócić wszystkie 4 górne narożniki żółtym do góry. W LBL możesz to zrobić uniwersalną sztuczką (albo jednym Sune!).',
      blocks: [
        {
          type: 'prose',
          heading: 'Sposób 100% niezawodny (bez uczenia się 7 wzorów na start)',
          paragraphs: [
            'Odwróć kostkę **białym do góry, żółtym na dół** (albo rób prawą ręką, jeśli znasz Sune). Najbezpieczniejsza metoda dla początkujących:',
            '• Trzymaj **żółtą ścianę na górze**, białą na dole. Nie obracaj całej kostki w trakcie tego kroku!',
            '• Prawy-przód-góra (UFR) to Twoje „gniazdo robocze”. Wykonuj **`R\' D\' R D`** (albo po odwróceniu kostki białym do góry: `R U R\' U\'`), aż dany narożnik obróci się żółtym kolorem. Potem kręć **TYLKO górną warstwą (`U`)**, żeby podstawić kolejny nieobrócony narożnik i powtarzaj!',
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Pro Tip: Naucz się od razu Sune (R U R\' U R U2 R\')!',
          items: [
            'Zamiast kręcić `R\' D\' R D`, w Poziomie 3 użyjesz algorytmu **Sune** — trwa 0.6 sekundy i nie psuje dolnej warstwy.',
            'Możesz ułożyć żółtą górę samym Sune, powtarzając go 1–3 razy (z żółtym klockiem w lewym przednim rogu `UFL`, gdy jest 1 żółty na górze).',
          ],
        },
      ],
    },
    {
      id: 'r2n2-3',
      title: 'Krok 3: Zamiana górnych narożników (Koniec kostki!)',
      badge: 'Etap 3/3',
      intro:
        'Cała biała warstwa gotowa, cała góra żółta — brakuje tylko poukładania górnych narożników na ich miejsca. Rozpoznajesz tu tylko **jedną rzecz: czy masz „światła” (Headlights)**.',
      blocks: [
        {
          type: 'rubik-case',
          id: 'r2c2-tperm',
          size: 2,
          title: 'Przypadek A: Są „Światła” (2 takie same kolory obok siebie)',
          badge: 'T-Perm (zamiana 2 narożników)',
          targetTime: '< 1.8s',
          recognition: 'Dwa sąsiednie narożniki na górze mają ten sam kolor z boku (np. dwa czerwone obok siebie). Ustaw je po LEWEJ stronie (L)!',
          setup: invertAlgorithm("R U R' U' R' F R2 U' R' U' R U R' F'"),
          alg: "R U R' U' R' F R2 U' R' U' R U R' F'",
          fingertrick: 'Zaczyna się jak Sexy Move (`R U R\' U\'`), potem wchodzi `R\' F R2` i wraca do lewej strony!',
          memoryHook: 'Światła zawsze po LEWEJ (L) — T-Perm zamienia dwa narożniki po PRAWEJ (R)!',
        },
        {
          type: 'callout',
          variant: 'blue',
          title: 'Przypadek B: Brak „Świateł” (wszystkie boki na górze pomieszane)',
          items: [
            'Wykonaj ten sam **T-Perm** z dowolnej pozycji, a po nim na pewno pojawią się „światła”!',
            'Ustaw światła po lewej stronie i wykonaj **T-Perm** drugi raz — kostka ułożona! (W Poziomie 4 zastąpisz podwójny T-Perm jednym Y-Permem).',
          ],
        },
      ],
    },
  ],

  flashcards: [
    { id: 'r2f2-1', front: 'Co oznaczają skróty LBL, OLL i PBL?', back: 'LBL = Layer-By-Layer (warstwa po warstwie), OLL = Orient Last Layer (żółta góra), PBL = Permute Both Layers (zamiana obu warstw).', category: 'pojęcia' },
    { id: 'r2f2-2', front: 'Jak najszybciej wstawić biały narożnik z UFR na DFR, gdy biała naklejka patrzy w prawo (R)?', back: 'R U R\' (tylko 3 ruchy!)', category: 'lbl' },
    { id: 'r2f2-3', front: 'Jak wstawić biały narożnik z UFR na DFR, gdy biała naklejka patrzy do przodu (F)?', back: 'U R U\' R\' (albo F\' U\' F).', category: 'lbl' },
    { id: 'r2f2-4', front: 'Czym są „Światła” (Headlights / Bar) w ostatnim kroku 2×2?', back: 'Dwa sąsiednie narożniki na tej samej ściance bocznej mające ten sam kolor.', category: 'rozpoznanie' },
    { id: 'r2f2-5', front: 'Gdzie trzymasz „Światła” przed wykonaniem T-Perma?', back: 'Po LEWEJ stronie (ściana L), bo T-Perm zamienia dwa prawe narożniki.', category: 'algorytm' },
    { id: 'r2f2-6', front: 'Co zrobić w LBL, gdy po żółtej ścianie nie ma żadnych świateł na górze?', back: 'Zrobić T-Perm raz (pojawią się światła), ustawić je po lewej i zrobić T-Perm drugi raz.', category: 'lbl' },
  ],

  quiz: [
    {
      id: 'r2q2-1',
      q: 'W jakiej kolejności układa się kostkę 2×2 w metodzie podstawowej LBL?',
      options: [
        'Biała ścianka byle jak → żółta ścianka → boki',
        'Pełna 1. warstwa z pasującymi bokami → żółta góra → permutacja górnych narożników',
        'Żółty krzyż → białe narożniki → krawędzie',
        'Najpierw wszystkie rogi po przekątnej, potem środek',
      ],
      correct: 1,
      explanation: 'LBL oznacza Layer-By-Layer: najpierw pełna dolna warstwa (z pasującymi bokami), potem orientacja żółtej góry, na końcu zamiana górnych rogów.',
    },
    {
      id: 'r2q2-2',
      q: 'Biały narożnik jest w pozycji UFR, a jego biała naklejka patrzy w PRAWO (R). Jaki najkrótszy ciąg wstawia go do DFR?',
      options: ["R U R'", "F R U R' U' F'", "R2 U2 R2", "L' U' L"],
      correct: 0,
      explanation: 'Gdy biała naklejka patrzy w prawo z pozycji UFR, wstawiasz go jednym szybkim R U R\'.',
    },
    {
      id: 'r2q2-3',
      q: 'Gdzie musisz ustawić „światła” (dwa takie same kolory z boku górnej warstwy) przed użyciem T-Perma?',
      options: ['Z przodu (F)', 'Po prawej (R)', 'Po lewej (L)', 'Na dole (D)'],
      correct: 2,
      explanation: 'T-Perm zamienia dwa prawe górne narożniki (UFR ↔ UBR), więc ułożoną parę („światła”) chowamy po lewej (L).',
    },
    {
      id: 'r2q2-4',
      q: 'Co się stanie, jeśli na ułożonej kostce wykonasz R\' D\' R D dwa razy?',
      options: ['Obróci to narożnik UFR i tymczasowo rozwali dół, dopóki nie obrócisz reszty rogów', 'Od razu ułoży całą górną warstwę', 'Zrobi PBL', 'Zepsuje tylko centra'],
      correct: 0,
      explanation: 'Podczas orientacji narożników metodą R\' D\' R D dół wygląda na pomieszany, ale po obróceniu wszystkich rogów wraca automatycznie do normy!',
    },
    {
      id: 'r2q2-5',
      q: 'Co zrobisz, gdy na żółtej warstwie nie ma żadnych „świateł” (wszystkie sąsiednie kolory są różne), a znasz tylko T-Perm?',
      options: ['Rozkładasz kostkę fizycznie', 'Wykonujesz T-Perm dwa razy (po pierwszym pojawią się światła)', 'Kręcisz D2', 'Robisz Sexy Move 6 razy'],
      correct: 1,
      explanation: 'Zamiana przekątnych narożników to złożenie dwóch zamian sąsiednich (czyli T-Perm → ustawiasz światła na L → T-Perm).',
    },
    {
      id: 'r2q2-6',
      q: 'Dlaczego nie wolno obracać całej kostki w rękach podczas obracania kolejnych narożników sekwencją R\' D\' R D?',
      options: ['Bo zniknie żółty kolor', 'Bo zepsujesz cykl kompensacji dolnych warstw i rozsypiesz całą kostkę', 'Bo nie wolno dotykać dolnej warstwy', 'To tylko mit, można obracać kostkę'],
      correct: 1,
      explanation: 'Dolna warstwa naprawia się co wielokrotność 6×(R\' D\' R D) wyłącznie przy stałym uchwycie kostki i kręceniu samą ścianą U między rogami.',
    },
  ],

  drills: [
    {
      id: 'r2d2-1',
      size: 2,
      title: 'Drill 1: Biały narożnik patrzy w PRAWO (3 ruchy)',
      badge: '1. warstwa',
      targetTime: '< 0.5s',
      goalCheck: 'solved',
      recognition: 'Biała naklejka w UFR patrzy w prawo (R). Wstawiasz ją w 3 ruchach.',
      setup: invertAlgorithm("R U R'"),
      alg: "R U R'",
      fingertrick: 'Nadgarstek w górę (R) → prawy wskazujący (U) → nadgarstek w dół (R\').',
      memoryHook: 'Prawy róg w prawo = R U R\'.',
    },
    {
      id: 'r2d2-2',
      size: 2,
      title: 'Drill 2: Biały narożnik patrzy DO PRZODU (4 ruchy)',
      badge: '1. warstwa',
      targetTime: '< 0.7s',
      goalCheck: 'solved',
      recognition: 'Biała naklejka w UFR patrzy do przodu (F). Odwrócony trigger.',
      setup: invertAlgorithm("U R U' R'"),
      alg: "U R U' R'",
      fingertrick: 'Prawy wskazujący (U) → R → lewy wskazujący (U\') → R\'.',
      memoryHook: 'Zanim podniesiesz prawą ścianę, odsuń miejsce na górze ruchem U!',
    },
    {
      id: 'r2d2-3',
      size: 2,
      title: 'Drill 3: Biały narożnik patrzy DO GÓRY',
      badge: '1. warstwa',
      targetTime: '< 1.2s',
      goalCheck: 'solved',
      recognition: 'Biały patrzy prosto w sufit (U) nad swoim miejscem. Zrób 3× Sexy Move albo ten skrót:',
      setup: invertAlgorithm("R U2 R' U' R U R'"),
      alg: "R U2 R' U' R U R'",
      fingertrick: 'R U2 R\' odwraca klocek, a potem standardowe U\' R U R\' go wstawia.',
      memoryHook: 'Podwójny obrót góry (U2) kładzie białą naklejkę na bok.',
    },
    {
      id: 'r2d2-4',
      size: 2,
      title: 'Drill 4: Finał LBL — T-Perm (Światła po lewej)',
      badge: 'Permutacja',
      targetTime: '< 1.8s',
      goalCheck: 'solved',
      recognition: 'Góra żółta, dół biały, na górze po LEWEJ (L) masz parę takich samych kolorów.',
      setup: invertAlgorithm("R U R' U' R' F R2 U' R' U' R U R' F'"),
      alg: "R U R' U' R' F R2 U' R' U' R U R' F'",
      fingertrick: 'Płynne połączenie Sexy Move + `R\' F R2` bez odrywania kciuków.',
      memoryHook: 'Sexy → R\' F R2 → U\' R\' U\' → R U R\' F\'.',
    },
  ],
};
