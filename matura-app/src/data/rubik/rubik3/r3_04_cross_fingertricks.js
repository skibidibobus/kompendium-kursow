import { invertAlgorithm } from '../cubeEngine.js';

export const r304CrossFingertricks = {
  id: 'r3-04',
  displayNum: 4,
  code: 'POZIOM 4 • SUB-40s',
  title: 'Speedcubing Start — Biały Krzyż na Dole i Fingertricks',
  subtitle: 'Koniec ze Stokrotką! Układaj Biały Krzyż bezpośrednio na dole w maksymalnie 8 ruchach podczas inspekcji',
  duration: '45 min • Poziom 4/8',
  xp: 300,
  targetTime: 'Cel poziomu: Krzyż < 4s, cała kostka < 40s',

  notes: [
    {
      id: 'r3n4-1',
      title: 'Dlaczego rzucamy Stokrotkę i robimy Krzyż na dole?',
      badge: 'CFOP: C = Cross',
      intro:
        'Stokrotka świetnie uczy logiki, ale zabiera aż **6–10 sekund** i zmusza do patrzenia na górę zamiast szukania par F2L. W metodzie **CFOP** (czyli tej, na której robi się rekordy świata!) **Biały Krzyż układa się od razu na dole w ≤ 8 ruchach**.',
      blocks: [
        {
          type: 'prose',
          heading: 'Sekret szybkiego krzyża: względna kolejność kolorów!',
          paragraphs: [
            'Nie musisz przy każdej krawędzi odwracać kostki i sprawdzać boków! Wystarczy, że pamiętasz kolejność 4 kolorów wokół białej ściany (gdy żółty jest na górze, a zielony z przodu): **Zielony → Pomarańczowy → Niebieski → Czerwony** (idąc w prawo!).',
            '**Sztuczka na milisekundy:** Jeśli Zielona krawędź siedzi już naprzeciw Niebieskiej na dole, możesz włożyć Pomarańczową i Czerwoną w dowolnej pozycji względem nich — i na samym końcu wyrównać cały krzyż **jednym ruchem `D` / `D\'` / `D2`!**',
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Matematyczny fakt WCA',
          items: [
            'Każdy możliwy stan kostki 3×3 (z miliardów kombinacji!) ma biały krzyż do ułożenia w **maksymalnie 8 ruchach**, a w 99% przypadków wystarczy **5–7 ruchów**.',
            'Zasada: w trakcie 15s inspekcji zaplanuj przynajmniej **3 pierwsze krawędzie krzyża**!',
          ],
        },
      ],
    },
    {
      id: 'r3n4-2',
      title: 'Złe vs Dobre krawędzie krzyża (jak włożyć każdą w 1–2 ruchach)',
      badge: 'Technika krzyża',
      intro:
        'Każda biała krawędź w górnej lub środkowej warstwie jest albo **„Dobra”** (wchodzi w 1 ruchu na dół), albo **„Zła”** (wymaga 2 ruchów, bo biała naklejka jest odwrócona).',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Dobra krawędź (1 ruch)',
              desc: 'Biała naklejka na górze (`U`) lub z boku na równiku, gotowa na `R2` lub `R\'`.',
              details: {
                summary: 'Jeśli biały jest na górze (`U`), dopasuj bok do centrum i zrób `F2`/`R2`. Jeśli z boku na równiku (`F-R`), zrób samo `R\'` lub `F`!',
                bullets: [
                  'Przykład: Biało-zielona krawędź stoi w `F-R` z białym na `R` → jeden ruch `F` i siedzi na dole!',
                ],
              },
            },
            {
              term: 'Zła (odwrócona) krawędź',
              desc: 'Stoi nad swoim centrum, ale biała naklejka patrzy na Ciebie zamiast do góry.',
              details: {
                summary: 'Zamiast obracać całą kostkę, zrób krótkie `U\' R\' F R` albo przesuń dół: `F\' D R\' D\'`!',
                bullets: [
                  'Ruch `D` / `D\'` przesuwa cały dolny krzyż pod spadającą krawędź, co oszczędza aż 2–3 ruchy!',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: 'r3n4-3',
      title: 'Upgrade palców: D, D\' i R\'/F\' bez regripów',
      badge: 'Fingertricks',
      intro:
        'Żeby robić krzyż na dole w 2.5 sekundy, musisz uruchomić **palce serdeczne (ring fingers)** do kręcenia dolną warstwą (`D` i `D\'`).',
      blocks: [
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Jak kręcić dolną warstwą (D / D\')?',
          items: [
            '**D\'** (dół w lewo): popychasz prawy tylny dolny róg **prawym palcem serdecznym**.',
            '**D** (dół w prawo): popychasz lewy tylny dolny róg **lewym palcem serdecznym**.',
            'Dzięki temu kciuki cały czas trzymają środek kostki z przodu, a Ty widzisz od razu pierwszy narożnik F2L!',
          ],
        },
      ],
    },
  ],

  flashcards: [
    { id: 'r3f4-1', front: 'W ilu maksymalnie ruchach można ułożyć krzyż z dowolnego scramble 3×3?', back: 'W maksymalnie 8 ruchach (średnio 5–6 ruchów).', category: 'krzyż' },
    { id: 'r3f4-2', front: 'Jaka jest kolejność kolorów ścian bocznych idąc w PRAWO (gdy żółty jest na górze)?', back: 'Zielony → Pomarańczowy → Niebieski → Czerwony.', hint: 'G → O → B → R', category: 'kolory' },
    { id: 'r3f4-3', front: 'Jaką sztuczką oszczędzasz ruchy przy układaniu krzyża na dole?', back: 'Układasz krawędzie względem siebie (np. pomarańczowa na prawo od zielonej) i na końcu dopasowujesz cały krzyż do centrów jednym ruchem D / D\' / D2.', category: 'krzyż' },
    { id: 'r3f4-4', front: 'Którym palcem wykonuje się szybkie D\' i D?', back: 'D\' = prawy palec serdeczny (pchając tylny prawy dolny róg). D = lewy palec serdeczny.', category: 'fingertricks' },
    { id: 'r3f4-5', front: 'Jak odwrócić „złą” (odwróconą) krawędź krzyża w F-U jednym szybkim kombo?', back: 'U\' R\' F R (lub F D\' L D, jeśli dół jeszcze pusty).', category: 'krzyż' },
    { id: 'r3f4-6', front: 'Dlaczego w CFOP układamy krzyż na dole zamiast na górze?', back: 'Żeby nie tracić czasu na obracanie kostki (x2) i żeby od razu widzieć na górze klocki do pierwszego F2L.', category: 'strategia' },
  ],

  quiz: [
    {
      id: 'r3q4-1',
      q: 'Ile ruchów w najgorszym możliwym przypadku (God\'s number dla krzyża) wystarczy na ułożenie białego krzyża?',
      options: ['4 ruchy', '8 ruchów', '15 ruchów', '20 ruchów'],
      correct: 1,
      explanation: 'Dowolny Biały Krzyż na 3×3 da się ułożyć w maksymalnie 8 ruchach (średnio w ok. 6).',
    },
    {
      id: 'r3q4-2',
      q: 'Trzymasz żółty na górze i zielony z przodu. Idąc po kolei w PRAWO wokół kostki, jaka jest kolejność centrów?',
      options: ['Zielony → Czerwony → Niebieski → Pomarańczowy', 'Zielony → Pomarańczowy → Niebieski → Czerwony', 'Zielony → Niebieski → Czerwony → Pomarańczowy', 'Niebieski → Zielony → Czerwony → Pomarańczowy'],
      correct: 1,
      explanation: 'W standardzie WCA (żółty U, zielony F): przód=Zielony, prawo=Pomarańczowy, tył=Niebieski, lewo=Czerwony.',
    },
    {
      id: 'r3q4-3',
      q: 'Co daje tzw. „przesunięty krzyż” (tworzenie relacji między krawędziami i jedno D/D\'/D2 na końcu)?',
      options: ['Psuje centra', 'Pozwala włożyć krawędź w 1 ruchu tam, gdzie łatwiej, a potem wyrównać cały krzyż jednym ruchem D', 'Dodaje 10 ruchów', 'Działa tylko na 2×2'],
      correct: 1,
      explanation: 'Dopasowanie względne krawędzi z jednym D/D\'/D2 na końcu to podstawa 6-ruchowych krzyży.',
    },
    {
      id: 'r3q4-4',
      q: 'Które palce wykonują ruchy D i D\' w nowoczesnym speedcubingu?',
      options: ['Kciuki', 'Palce wskazujące', 'Palce serdeczne (ring fingers) z tyłu kostki', 'Małe palce z przodu'],
      correct: 2,
      explanation: 'Palec serdeczny lewej ręki robi D, a prawej D\' — kciuki pozostają na przodzie.',
    },
    {
      id: 'r3q4-5',
      q: 'Dlaczego profesjonalni speedcuberzy nie używają „Stokrotki” na zawodach?',
      options: ['Jest zakazana w WCA', 'Wymaga podwójnej liczby ruchów i zmusza do obracania uwagi z dala od F2L', 'Nie układa białych krawędzi', 'Psuje rogi'],
      correct: 1,
      explanation: 'Stokrotka marnuje 4–6 zbędnych ruchów i ~3 sekundy na przekładanie krawędzi przez górną ścianę.',
    },
    {
      id: 'r3q4-6',
      q: 'Jaki jest rozsądny cel liczby ruchów i czasu dla Białego Krzyża, żeby łamać 20 sekund na 3×3?',
      options: ['25 ruchów i 10s', '≤ 8 ruchów i ok. 2.5–3.0 sekundy', '1 ruch i 0.2s', '15 ruchów i 8s'],
      correct: 1,
      explanation: 'W Sub-20s krzyż zajmuje ~2.5s i mieści się w ≤ 8 ruchach, zaplanowany całkowicie podczas inspekcji.',
    },
  ],

  drills: [
    {
      id: 'r3d4-1',
      size: 3,
      title: 'Krzyż #1: 4 ruchy z wyrównaniem D\'',
      badge: 'Krzyż 4 ruchy',
      targetTime: '< 1.5s',
      goalCheck: 'cross',
      recognition: 'Prześledź i wykonaj krzyż bezpośrednio na dole z jednym przesunięciem D\'.',
      setup: invertAlgorithm("F R' D' R2"),
      alg: "F R' D' R2",
      fingertrick: 'F wskazującym → R\' nadgarstkiem → D\' prawym serdecznym → R2.',
      memoryHook: 'W realnym ułożeniu patrz już w trakcie R2 na białe narożniki!',
    },
    {
      id: 'r3d4-2',
      size: 3,
      title: 'Krzyż #2: Odwrócona krawędź z pomocą D',
      badge: 'Krzyż 5 ruchów',
      targetTime: '< 2.0s',
      goalCheck: 'cross',
      recognition: 'Wstawiasz przednią i prawą krawędź przez jeden obrót dolnej warstwy.',
      setup: invertAlgorithm("D' R F' D R2"),
      alg: "D' R F' D R2",
      fingertrick: 'D\' prawym serdecznym, F\' prawym kciukiem, D lewym serdecznym.',
      memoryHook: 'Kręcisz dołem jak talerzem pod spadające krawędzie.',
    },
    {
      id: 'r3d4-3',
      size: 3,
      title: 'Krzyż #3: Szybki przód–tył (6 ruchów)',
      badge: 'Krzyż 6 ruchów',
      targetTime: '< 2.2s',
      goalCheck: 'cross',
      recognition: 'Łączenie ruchów R, F i B bez odwracania całej kostki.',
      setup: invertAlgorithm("R2 B' U F2 D L2"),
      alg: "R2 B' U F2 D L2",
      fingertrick: 'B\' wykonuj prawym palcem wskazującym lub lewym kciukiem.',
      memoryHook: 'Staraj się nie obracać kostki w rękach w czasie układania krzyża.',
    },
    {
      id: 'r3d4-4',
      size: 3,
      title: 'Krzyż #4: Wyzwanie 7-ruchowe (bez patrzenia na dół!)',
      badge: 'Blind Cross',
      targetTime: '< 2.5s',
      goalCheck: 'cross',
      recognition: 'Zaplanuj wszystkie 7 ruchów na start i wykonaj płynnie jeden za drugim.',
      setup: invertAlgorithm("L F' D2 R' B' U2 R2"),
      alg: "L F' D2 R' B' U2 R2",
      fingertrick: 'D2 robisz podwójnym ruchem lewego palca serdecznego + małego.',
      memoryHook: 'Gdy zrobisz krzyż na pamięć, od razu masz gotową 1. parę F2L!',
    },
  ],
};
