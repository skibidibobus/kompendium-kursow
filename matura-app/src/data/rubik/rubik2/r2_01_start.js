import { invertAlgorithm } from '../cubeEngine.js';

export const r201Start = {
  id: 'r2-01',
  displayNum: 1,
  code: 'POZIOM 1 • ROOKIE',
  title: 'Start 2×2 — Anatomia, Kolory i Notacja',
  subtitle: 'Zero chaosu: jak trzymać kostkę, czym są ruchy R U F i pierwsze 3 algorytmy pamięci mięśniowej',
  duration: '30 min • Poziom 1/6',
  xp: 200,
  targetTime: 'Cel poziomu: Opanuj notację',

  notes: [
    {
      id: 'r2n1-1',
      title: 'Jak zbudowana jest kostka 2×2 (i dlaczego to nie magia)',
      badge: 'Podstawy 2×2',
      intro:
        'Kostka **2×2 (Pocket Cube)** nie ma centrów ani krawędzi — składa się z **samych 8 narożników**. Jeśli potrafisz ułożyć choćby 1 warstwę i znasz kilka prostych sekwencji ruchów, złamanie 10 sekund jest czystą fizyką palców i rozpoznawania wzorów.',
      blocks: [
        {
          type: 'prose',
          heading: 'Stały układ kolorów WCA (Twój kompas)',
          paragraphs: [
            'W kostce 3×3 kolory ścian wyznaczają nieruchome centra. W kostce **2×2** centra są ukryte w mechanizmie w środku, więc musisz pamiętać **kolejność kolorów** z pamięci:',
            '**Biały ↔ Żółty** są zawsze naprzeciwko siebie. Gdy trzymasz **Biały na dole (D)** i **Zielony z przodu (F)**, to **Żółty jest na górze (U)**, **Niebieski z tyłu (B)**, **Pomarańczowy po prawej (R)**, a **Czerwony po lewej (L)**.',
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Narożnik (Corner)',
              desc: 'Klocek z 3 naklejkami. W kostce 2×2 jest ich dokładnie 8.',
              details: {
                summary: 'Każdy z 8 narożników ma unikalną trójkę kolorów, która nigdy się nie zmienia.',
                bullets: [
                  'Nie możesz zamienić samych naklejek miejscami — cały klocek wędruje w jedno konkretne miejsce.',
                  'Pierwszy narożnik białej warstwy wyznacza układ całej kostki (kolor sąsiednich ścian).',
                ],
                proTip: 'Zawsze zaczynaj ułożenie na białej ściance, aż dojdziesz do stabilnych 12–15s. Dopiero potem dodaj kolor żółty i inne (Color Neutrality).',
              },
            },
            {
              term: 'Orientacja vs Permutacja',
              desc: 'Dwa słowa, które dzielą amatorów od speedcuberów.',
              details: {
                summary: 'Orientacja to obrót klocka w miejscu (żółtym do góry). Permutacja to zamiana miejscami.',
                bullets: [
                  'OLL (Orient Last Layer) = sprawiamy, że cała góra jest żółta.',
                  'PBL (Permute Both Layers) = ustawiamy klocki na właściwe miejsca po bokach.',
                ],
                proTip: 'W metodzie Ortega (Poziom 3–4) najpierw robisz szybką białą ściankę (nawet niepatrzącą na boki!), potem OLL, a na końcu PBL.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Zasada nr 1: Kolor boku ma znaczenie!',
          items: [
            'W metodzie podstawowej (LBL) nie układaj „byle jakiej” białej ścianki — dwa białe klocki obok siebie muszą mieć ten sam kolor na wspólnym boku.',
            'Zanim zrobisz jakikolwiek ruch, znajdź 1 biały narożnik i użyj go jako bazy.',
          ],
        },
      ],
    },
    {
      id: 'r2n1-2',
      title: 'Notacja ruchów — czyli język speedcuberów',
      badge: 'Notacja WCA',
      intro:
        'Żeby czytać algorytmy i scramble w 1 sekundę, musisz znać 6 liter. Zasada jest prosta: **litera bez niczego to 90° zgodnie ze wskazówkami zegara**, jakbyś patrzył prosto na tę ścianę.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-rubik-notation',
          title: 'Rysunek 1. Kompletna mapa ruchów kostki Rubika',
          caption: 'Zapamiętaj: R (Right), L (Left), U (Up), D (Down), F (Front), B (Back). Apostrof (\') cofa ruch!',
        },
        {
          type: 'grid',
          items: [
            {
              term: 'R oraz R\'',
              desc: 'Prawa warstwa (Right): R = do góry od siebie, R\' = w dół do siebie.',
              details: {
                summary: '90% algorytmów na kostce opiera się na prawej ręce (R i U).',
                bullets: [
                  'R kręcisz całym nadgarstkiem prawej ręki w górę.',
                  'R\' kręcisz w dół (do siebie).',
                ],
                proTip: 'Nigdy nie odrywaj prawej ręki od prawej warstwy podczas R — obracaj sam nadgarstek!',
              },
            },
            {
              term: 'U oraz U\'',
              desc: 'Górna warstwa (Up): U = w lewo, U\' = w prawo.',
              details: {
                summary: 'Ruch U robisz prawym palcem wskazującym, a U\' lewym palcem wskazującym.',
                bullets: [
                  'Wyobraź sobie zegar leżący na górze kostki: U kręci w prawo? NIE — patrząc z góry, wskazówki idą od prawej strony w stronę przodu i w lewo!',
                  'Najprostszy skrót myślowy: U = pchnięcie PRAWYM wskazującym w lewo. U\' = pchnięcie LEWYM wskazującym w prawo.',
                ],
                proTip: 'To najczęstszy błąd na starcie! Zapamiętaj: PRAWY palec pcha U, LEWY palec pcha U\'.',
              },
            },
            {
              term: 'F oraz F\'',
              desc: 'Przednia warstwa (Front): F = w prawo (z zegarem), F\' = w lewo.',
              details: {
                summary: 'Przednią ścianę widzisz wprost, więc F jest dokładnie jak wskazówki zegara.',
                bullets: [
                  'F robisz prawym palcem wskazującym (ściągasz prawy górny róg w dół).',
                  'F\' robisz prawym kciukiem od dołu do góry albo lewym wskazującym.',
                ],
              },
            },
            {
              term: 'Cyfra 2 (np. R2, U2)',
              desc: 'Pół obrotu (180°). Nieważne w którą stronę — efekt jest identyczny.',
              details: {
                summary: 'R2 to dwa razy R. U2 to dwa szybkie pstryknięcia wskazującym + środkowym palcem (double-flick).',
                bullets: [
                  'U2 NIE ma apostrofu — w którąkolwiek stronę zrobisz 180°, wyjdzie to samo.',
                  'Ćwicz U2 jednym płynnym ruchem dwóch palców bez zatrzymywania dłoni.',
                ],
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Jak czytać scramble (mieszanie)?',
          items: [
            'Każdy scramble na tej stronie wykonujesz trzymając **Biały na dole** i **Zielony z przodu** (Żółty na górze).',
            'W oficjalnych zawodach WCA scramble na 2×2 i 3×3 robi się dokładnie odwrotnie (Biały góra, Zielony przód) — tutaj dla wygody nauki wszystkie scramble do sytuacji zaczynają się z **Żółtym na górze** i **Zielonym z przodu**, żebyś od razu widział efekt na górze!',
          ],
        },
      ],
    },
    {
      id: 'r2n1-3',
      title: 'Pierwsze 3 „triggery” — pamięć mięśniowa w 5 minut',
      badge: 'Praktyka 3D',
      intro:
        'Zamiast wkuwać długie ciągi liter, speedcuberzy łączą ruchy w krótkie 4-ruchowe bloki zwane **triggerami**. Poniżej przetestujesz najważniejszy ruch na świecie: **Sexy Move**.',
      blocks: [
        {
          type: 'rubik-case',
          id: 'r2c1-sexy',
          size: 2,
          title: 'Trigger 1: Sexy Move (R U R\' U\')',
          badge: 'Baza wszystkiego',
          targetTime: '< 0.5s',
          recognition: 'Wykonany 6 razy z rzędu zawsze przywraca kostkę do stanu ułożonego.',
          setup: invertAlgorithm("R U R' U'"),
          alg: "R U R' U'",
          fingertrick: 'R (nadgarstek w górę) → U (prawy wskazujący) → R\' (nadgarstek w dół) → U\' (lewy wskazujący).',
          memoryHook: 'Góra – Lewo – Dół – Prawo. Powtórz na ułożonej kostce 6 razy i patrz, jak sama wraca!',
        },
        {
          type: 'rubik-case',
          id: 'r2c1-sledge',
          size: 2,
          title: 'Trigger 2: Sledgehammer (R\' F R F\')',
          badge: 'Młot kowalski',
          targetTime: '< 0.6s',
          recognition: 'Końcówka wielu algorytmów OLL (T-OLL) i T-Perma.',
          setup: invertAlgorithm("R' F R F'"),
          alg: "R' F R F'",
          fingertrick: 'R\' nadgarstkiem, F prawym wskazującym, R nadgarstkiem, F\' prawym kciukiem od dołu.',
          memoryHook: 'W dół – w prawo – w górę – cofnij kciukiem.',
        },
      ],
    },
  ],

  flashcards: [
    { id: 'r2f1-1', front: 'Ile klocków ma kostka 2×2 i jakiego są rodzaju?', back: '8 klocków — same narożniki (brak widocznych centrów i krawędzi).', hint: '2 × 2 × 2', category: 'anatomia' },
    { id: 'r2f1-2', front: 'Co oznaczają ruchy U i U\'?', back: 'U = góra w lewo (zgodnie z zegarem patrząc z góry, prawy wskazujący). U\' = góra w prawo (lewy wskazujący).', hint: 'Prawy pcha U, lewy pcha U\'', category: 'notacja' },
    { id: 'r2f1-3', front: 'Co oznacza zapis R\' i R2?', back: 'R\' = prawa warstwa 90° w dół (do siebie). R2 = prawa warstwa 180° (pół obrotu).', category: 'notacja' },
    { id: 'r2f1-4', front: 'Jaki jest zapis „Sexy Move”?', back: 'R U R\' U\'', hint: 'Prawa w górę, góra w lewo, prawa w dół, góra w prawo', category: 'trigger' },
    { id: 'r2f1-5', front: 'Jaki kolor leży naprzeciw Zielonego i naprzeciw Czerwonego?', back: 'Naprzeciw Zielonego jest Niebieski. Naprzeciw Czerwonego jest Pomarańczowy (a naprzeciw Białego — Żółty).', category: 'kolory' },
    { id: 'r2f1-6', front: 'Co oznacza zapis „Sledgehammer”?', back: 'R\' F R F\'', category: 'trigger' },
  ],

  quiz: [
    {
      id: 'r2q1-1',
      q: 'Z ilu ruchomych elementów (klocków) składa się zewnętrzna warstwa kostki 2×2?',
      options: ['6 centrów i 8 krawędzi', 'Dokładnie 8 narożników', '12 krawędzi i 8 narożników', '26 klocków jak w 3×3'],
      correct: 1,
      explanation: 'Kostka 2×2 składa się wyłącznie z 8 narożników — nie ma widocznych centrów ani krawędzi.',
    },
    {
      id: 'r2q1-2',
      q: 'Którym palcem w standardowym chwycie (Home Grip) wykonujesz ruch U?',
      options: ['Lewym kciukiem', 'Prawym palcem wskazującym (pchając w lewo)', 'Lewym palcem wskazującym', 'Prawym małym palcem'],
      correct: 1,
      explanation: 'Ruch U to pchnięcie prawego tylnego rogu górnej warstwy w lewo za pomocą prawego palca wskazującego.',
    },
    {
      id: 'r2q1-3',
      q: 'Jak brzmi pełna sekwencja „Sexy Move”?',
      options: ["R U' R' U", "R' U R U'", "R U R' U'", "U R U' R'"],
      correct: 2,
      explanation: 'Sexy Move to R U R\' U\'. Wykonany 6 razy z rzędu zawsze wraca do punktu wyjścia.',
    },
    {
      id: 'r2q1-4',
      q: 'Dlaczego ruch R2 nie występuje w wariancie R2\' w podstawowych algorytmach?',
      options: ['Bo 180° w przód i w tył daje dokładnie to samo położenie', 'Bo kostka 2×2 nie pozwala na ruch 180°', 'Bo R2 oznacza 90° dwa razy szybciej', 'Bo R2 dotyczy lewej ściany'],
      correct: 0,
      explanation: 'Obrót o 180° zawsze ustawia warstwę dokładnie po drugiej stronie niezależnie od kierunku.',
    },
    {
      id: 'r2q1-5',
      q: 'Gdy trzymasz Biały na dole i Zielony z przodu, jaki kolor jest na górze (U)?',
      options: ['Niebieski', 'Pomarańczowy', 'Czerwony', 'Żółty'],
      correct: 3,
      explanation: 'W standardowej palecie WCA naprzeciw Białego zawsze leży Żółty.',
    },
    {
      id: 'r2q1-6',
      q: 'Co oznacza apostrof (np. F\') w notacji kostki Rubika?',
      options: ['Ruch podwójny o 180°', 'Ruch o 90° przeciwnie do wskazówek zegara', 'Obrót całej kostki', 'Powtórzenie ruchu 2 razy'],
      correct: 1,
      explanation: 'Apostrof (czytany „prime”) zawsze oznacza obrót o 90° przeciwnie do wskazówek zegara.',
    },
  ],

  drills: [
    {
      id: 'r2d1-1',
      size: 2,
      title: 'Drill 1: 1× Sexy Move — poznaj mechanikę',
      badge: 'Rozgrzewka',
      targetTime: '< 0.6s',
      goalCheck: 'solved',
      recognition: 'Wykonaj na pomieszanej w 4 ruchach kostce szybkie R U R\' U\'.',
      setup: invertAlgorithm("R U R' U'"),
      alg: "R U R' U'",
      fingertrick: 'Nadgarstek w górę (R), prawy wskazujący (U), nadgarstek w dół (R\'), lewy wskazujący (U\').',
      memoryHook: 'Powtórz ten 4-ruchowiec 10 razy pod rząd bez patrzenia na palce.',
    },
    {
      id: 'r2d1-2',
      size: 2,
      title: 'Drill 2: Left Sexy Move (L\' U\' L U)',
      badge: 'Lewa ręka',
      targetTime: '< 0.8s',
      goalCheck: 'solved',
      recognition: 'Lustrzane odbicie Sexy Move — buduje siłę lewej ręki.',
      setup: invertAlgorithm("L' U' L U"),
      alg: "L' U' L U",
      fingertrick: 'Lewy nadgarstek w górę (L\'), lewy wskazujący (U\'), lewy nadgarstek w dół (L), prawy wskazujący (U).',
      memoryHook: 'Symetria! Lewa ręka potrafi dokładnie to samo, co prawa.',
    },
    {
      id: 'r2d1-3',
      size: 2,
      title: 'Drill 3: Sledgehammer (R\' F R F\')',
      badge: 'Trigger F',
      targetTime: '< 0.7s',
      goalCheck: 'solved',
      recognition: 'Kluczowy ruch łączący prawą i przednią ścianę.',
      setup: invertAlgorithm("R' F R F'"),
      alg: "R' F R F'",
      fingertrick: 'F prawym wskazującym, F\' prawym kciukiem od dołu.',
      memoryHook: 'Ten trigger zamyka prawie połowę zaawansowanych algorytmów.',
    },
  ],
};
