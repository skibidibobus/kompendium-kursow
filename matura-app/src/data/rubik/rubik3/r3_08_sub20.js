import { invertAlgorithm } from '../cubeEngine.js';

export const r308Sub20 = {
  id: 'r3-08',
  displayNum: 8,
  code: 'POZIOM 8 • BOSS FIGHT SUB-20s',
  title: 'Lookahead, Splity Sub-20s i Plan 30 Dni',
  subtitle: 'Jak złożyć Krzyż, F2L, 2-Look OLL i PLL w jedno płynne ułożenie poniżej 20 sekund bez żadnego zatrzymania',
  duration: '60 min • Poziom 8/8',
  xp: 500,
  targetTime: 'Cel poziomu: Średnia Ao5 < 20.00s!',

  notes: [
    {
      id: 'r3n8-1',
      title: 'Dokładny budżet czasu na Sub-20s (Twój plan bitwy)',
      badge: 'Splity Sub-20s',
      intro:
        'Żeby łamać 20 sekund na 3×3, musisz zrozumieć jedną rzecz: **prędkość palców nie ma znaczenia, jeśli mózg zatrzymuje się między parami F2L**. Zobacz dokładnie, ile sekund potrzebuje każdy etap:',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-rubik-3x3-cfop-splits',
          title: 'Rysunek 5. Podział czasu CFOP dla wyniku 19.5s',
          caption: 'Połowę całego czasu stanowi F2L (4 pary). To tam zyskujesz albo tracisz 5 sekund!',
        },
        {
          type: 'grid',
          items: [
            {
              term: '1. Krzyż (Cross): 2.5s',
              desc: '≤ 8 ruchów, ułożony w pełni w głowie podczas 15s inspekcji.',
              details: {
                summary: 'Ćwicz układanie krzyża z zamkniętymi oczami!',
                bullets: [
                  'Gdy nie patrzysz na krzyż, Twoje oczy od razu szukają 1. narożnika F2L.',
                ],
              },
            },
            {
              term: '2. F2L (4 pary): 10.0s',
              desc: 'Po ~2.5s na jedną parę. Zero przerw między wstawianiem 1., 2., 3. i 4. pary!',
              details: {
                summary: 'Średnio 7–8 ruchów na parę = zaledwie ~3 ruchy na sekundę (TPS)!',
                bullets: [
                  'Dlaczego większość ludzi robi F2L w 16s? Bo kręcą parę szybko (1s), a potem stoją 3s i szukają kolejnej!',
                ],
              },
            },
            {
              term: '3. OLL + PLL: 7.0s (3.0s + 4.0s)',
              desc: '2-Look OLL (~3s) + 2-Look PLL lub Full PLL (~4s wraz z rozpoznaniem i AUF).',
              details: {
                summary: 'Razem: 2.5s + 10.0s + 3.0s + 4.0s = 19.5s — przy spokojnym, równym tempie!',
                bullets: [
                  'Im szybciej rozpoznajesz OLL/PLL po samych naklejkach z przodu i z boku (bez obracania kostki), tym pewniej trzymasz Sub-20s.',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: 'r3n8-2',
      title: 'Jak nauczyć się Lookaheadu (kręć wolniej, żeby być szybszym!)',
      badge: 'Sekret Pro',
      intro:
        '**Lookahead** to umiejętność szukania kolejnej pary F2L w trakcie wkładania obecnej pary. Paradoks speedcubingu: **jeśli zwolnisz obroty o 20%, Twój czas spadnie o 4 sekundy!**',
      blocks: [
        {
          type: 'callout',
          variant: 'emerald',
          title: '3 ćwiczenia na Lookahead (10 min dziennie)',
          items: [
            '**1. Slow-turning (Metronom 2 TPS):** Nastaw metronom lub licz w głowie stałe „raz-dwa-raz-dwa” (2 ruchy/sek). NIE WOLNO Ci się zatrzymać ani przyspieszyć! Mózg uczy się śledzić klocki w ruchu.',
            '**2. Blind F2L Pair:** Znajdź parę F2L, **zamknij oczy** i ją wstaw. Jeśli dobrze rozumiesz przypadek, ręce włożą ją same — a Twoje otwarte oczy mogą w tym czasie szukać następnej pary!',
            '**3. U-move Recognition:** Zamiast obracać całą kostkę (`y`), kiedy szukasz po F2L przypadku OLL albo PLL, kręć tylko górną warstwą (`U`)!',
          ],
        },
      ],
    },
    {
      id: 'r3n8-3',
      title: 'Twój plan treningowy na 30 dni do pewnego Sub-20s',
      badge: 'Mapa 30 dni',
      intro:
        'Masz wszystkie narzędzia, algorytmy i stoper WCA pod ręką. Oto gotowy plan na najbliższy miesiąc:',
      blocks: [
        {
          type: 'callout',
          variant: 'blue',
          title: 'Plan 4 tygodni do Sub-20s',
          items: [
            '**Tydzień 1 (Fundament):** Opanuj krzyż na dole w ≤ 8 ruchach (Blind Cross) + wszystkie 10 algorytmów 2-Look OLL.',
            '**Tydzień 2 (F2L + PLL):** Wykuj wszystkie 6 algorytmów 2-Look PLL + Jb-Perm i Aa-Perm. Rób codziennie po 10 powolnych ułożeń Slow-Turning (zero pauz w F2L).',
            '**Tydzień 3 (Lookahead & Back-slotting):** Ucz się wkładać tylne sloty bez rotacji oraz używać `U\' F\' U F` zamiast zbędnych obrotów kostki.',
            '**Tydzień 4 (Sprint pod Stoper WCA):** Codziennie sesja Ao12 w naszym Stoperze WCA (zakładka 4). Mierz same splity: Cross, F2L, LL — i naprawiaj najsłabszy etap!',
          ],
        },
      ],
    },
  ],

  flashcards: [
    { id: 'r3f8-1', front: 'Jakie są docelowe splity na Sub-20s w CFOP?', back: 'Cross: ~2.5s • F2L: ~10.0s • OLL: ~3.0s • PLL: ~4.0s (razem 19.5s).', category: 'splity' },
    { id: 'r3f8-2', front: 'Czym jest Lookahead?', back: 'Śledzeniem i planowaniem następnej pary F2L w czasie, gdy ręce wykonują na pamięć obecną parę (eliminuje pauzy).', category: 'pro' },
    { id: 'r3f8-3', front: 'Na czym polega ćwiczenie „Slow-turning”?', back: 'Kręceniu ze stałą, wolniejszą prędkością (np. 2–3 TPS) bez ŻADNEGO zatrzymywania się między parami F2L.', category: 'trening' },
    { id: 'r3f8-4', front: 'Dlaczego nie należy obracać kostki (y), żeby rozpoznać OLL lub PLL?', back: 'Bo każda rotacja zabiera czas i wybija z uchwytu — do ustawienia przypadku kręcimy tylko górną warstwą (U/U\'/U2).', category: 'pro' },
    { id: 'r3f8-5', front: 'Ile sekund potrzeba średnio na 1 parę F2L przy wyniku Sub-20s?', back: 'Ok. 2.5 sekundy na parę (4 × 2.5s = 10s).', category: 'splity' },
    { id: 'r3f8-6', front: 'Jakie są główne przyczyny przekraczania 20s u średniozaawansowanych?', back: 'Pauzy między F2L (brak lookaheadu), zbędne rotacje kostki (y2 zamiast back-slottingu) i zbyt długi krzyż (>10 ruchów).', category: 'błędy' },
  ],

  quiz: [
    {
      id: 'r3q8-1',
      q: 'Który etap CFOP zajmuje największą część czasu (ok. 50%) w ułożeniu Sub-20s?',
      options: ['Krzyż', 'F2L (4 pary)', '2-Look OLL', 'PLL'],
      correct: 1,
      explanation: 'F2L to ~10 sekund z 20-sekundowego ułożenia. Tu jest najwięcej sekund do wygrania.',
    },
    {
      id: 'r3q8-2',
      q: 'Dlaczego ćwiczenie „Slow-turning” poprawia czasy bardziej niż kręcenie na 100% siły?',
      options: [
        'Bo oszczędza smar w kostce',
        'Bo eliminuje 1–2 sekundowe pauzy na szukanie klocków między parami F2L, co daje wyższą średnią prędkość całego ułożenia',
        'Bo nie trzeba robić krzyża',
        'Bo pozwala pominąć PLL',
      ],
      correct: 1,
      explanation: 'Płynne 3.5 TPS bez przerw zawsze wygrywa z 7 TPS przerywanym 2-sekundowym gapieniem się w kostkę.',
    },
    {
      id: 'r3q8-3',
      q: 'Gdy skończysz 4. parę F2L i widzisz przypadek OLL w złym ustawieniu, jak go ustawiasz do algorytmu?',
      options: ['Obracasz całą kostkę w rękach (y/y\')', 'Robisz ruch górną warstwą (U / U\' / U2) lub po OLL robisz U przed PLL', 'Robisz D2', 'Zaczynasz krzyż od nowa'],
      correct: 1,
      explanation: 'W OLL i PLL zawsze dopasowujesz przypadek ruchami górnej warstwy `U`, nigdy nie obracasz całej kostki!',
    },
    {
      id: 'r3q8-4',
      q: 'Co powinieneś ćwiczyć, żeby po ułożeniu Białego Krzyża natychmiast wystartować z 1. parą F2L?',
      options: [
        'Układanie krzyża bez patrzenia na krzyż (Blind Cross) i szukanie 1. narożnika już w trakcie ostatnich 2 ruchów krzyża',
        'Stokrotkę',
        'Obracanie kostki 4 razy po krzyżu',
        'Liczbę obrotów na minutę w OLL',
      ],
      correct: 0,
      explanation: 'Jeśli krzyż jest zaplanowany w inspekcji i układany z pamięci, wzrok jest wolny do wyłapania pierwszej pary F2L.',
    },
    {
      id: 'r3q8-5',
      q: 'Jakie jest optymalne tempo dla każdej z 4 par F2L, żeby zejść poniżej 20s?',
      options: ['0.5s na parę', '2.5s na parę (10s łącznie)', '6s na parę', '10s na parę'],
      correct: 1,
      explanation: '2.5s × 4 = 10.0s, co z krzyżem (2.5s) i LL (7.0s) daje pewne 19.5s.',
    },
    {
      id: 'r3q8-6',
      q: 'Po czym poznasz, że jesteś gotowy na dołożenie reszty z 21 algorytmów Full PLL?',
      options: [
        'Gdy znasz już płynnie wszystkie 6 algorytmów 2-Look PLL i potrafisz zejść poniżej ~22–25s',
        'Zanim w ogóle ułożysz kostkę pierwszy raz',
        'Gdy umiesz tylko Stokrotkę',
        'Nigdy, 21 algorytmów to za dużo',
      ],
      correct: 0,
      explanation: 'Najpierw solidny 2-Look PLL + F2L do ~22–25s, a potem stopniowo po 2–3 nowe Full PLL tygodniowo!',
    },
  ],

  drills: [
    {
      id: 'r3d8-1',
      size: 3,
      title: 'Boss Fight #1: Płynne przejście F2L → T-OCLL → Jb-Perm',
      badge: 'Full CFOP End',
      targetTime: '< 3.5s',
      goalCheck: 'solved',
      recognition: 'Wstawiasz ostatnią parę F2L (`U R U\' R\'`), robisz T-OCLL (`r U R\' U\' r\' F R F\'`) i kończysz Jb-Permem!',
      setup: invertAlgorithm("U R U' R' r U R' U' r' F R F' R U R' F' R U R' U' R' F R2 U' R' U'"),
      alg: "U R U' R' r U R' U' r' F R F' R U R' F' R U R' U' R' F R2 U' R' U'",
      fingertrick: 'Przećwicz płynne połączenie końca F2L (R\') w początek OCLL (r) bez żadnej pauzy!',
      memoryHook: 'Właśnie tak wygląda końcówka ułożenia na Sub-18s.',
    },
    {
      id: 'r3d8-2',
      size: 3,
      title: 'Boss Fight #2: Ostatnie 2 pary F2L + Sune + Ua-Perm',
      badge: 'Multi-Slot + LL',
      targetTime: '< 5.5s',
      goalCheck: 'solved',
      recognition: 'Wstawiasz przedostatnią parę do tyłu (`R\' U\' R`), przednią (`U\' F\' U F`), Sune i Ua-Perm!',
      setup: invertAlgorithm("R' U' R U' F' U F R U R' U R U2 R' R U' R U R U R U' R' U' R2"),
      alg: "R' U' R U' F' U F R U R' U R U2 R' R U' R U R U R U' R' U' R2",
      fingertrick: 'Zauważ znoszenie się `R\' R` między Sune a Ua-Permem (w praktyce po prostu nie robisz ani R\', ani R)!',
      memoryHook: 'Back-slot → Front-slot → Sune → Ua-Perm.',
    },
    {
      id: 'r3d8-3',
      size: 3,
      title: 'Boss Fight #3: Krzyż + 1 para + T-Perm (Sprint 22 ruchy)',
      badge: 'Mini-Solve',
      targetTime: '< 5.0s',
      goalCheck: 'solved',
      recognition: 'Krótki sprint przez kluczowe etapy: 4-ruchowy krzyż + F2L + T-Perm.',
      setup: invertAlgorithm("F R' D' R2 U R U' R' R U R' U' R' F R2 U' R' U' R U R' F'"),
      alg: "F R' D' R2 U R U' R' R U R' U' R' F R2 U' R' U' R U R' F'",
      fingertrick: 'Sprawdź swój czas na tym krótkim przykładzie — poniżej 5s to znak świetnych fingertricków!',
      memoryHook: 'Teraz odpal zakładkę Stoper WCA i wkręć pierwsze Ao5 poniżej 20.00s!',
    },
  ],
};
