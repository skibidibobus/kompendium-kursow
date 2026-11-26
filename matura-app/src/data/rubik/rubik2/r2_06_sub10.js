import { invertAlgorithm } from '../cubeEngine.js';

export const r206Sub10 = {
  id: 'r2-06',
  displayNum: 6,
  code: 'POZIOM 6 • BOSS FIGHT SUB-10s',
  title: 'Trening Sub-10s i Zajawka CLL',
  subtitle: 'Podział czasowy na ułamki sekund, 7-dniowy plan treningu do Sub-10s i 5 pełnych wyzwań ze scramblami WCA',
  duration: '60 min • Poziom 6/6',
  xp: 450,
  targetTime: 'Cel poziomu: Średnia Ao5 < 10.00s!',

  notes: [
    {
      id: 'r2n6-1',
      title: 'Matematyka Sub-10s: gdzie dokładnie są Twoje sekundy?',
      badge: 'Splity Sub-10s',
      intro:
        'Żeby mieć średnią **poniżej 10 sekund na 2×2**, NIE musisz kręcić jak maszyna z YouTube (10 ruchów na sekundę). Przy metodzie Ortega potrzebujesz zaledwie **~2.5 ruchu na sekundę** — pod warunkiem, że nie stoisz w miejscu!',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: '1. Pierwsza ścianka: 1.5 – 2.5s',
              desc: '3–6 ruchów zaplanowanych w 100% podczas 15s inspekcji.',
              details: {
                summary: 'Jeśli patrzysz na kostkę w trakcie robienia pierwszej ścianki, tracisz od razu 2 sekundy.',
                bullets: [
                  'Cel: zamknąć oczy, zrobić pierwszą ściankę, otworzyć oczy i widzieć OLL.',
                ],
              },
            },
            {
              term: '2. Rozpoznanie + OLL: 2.0 – 2.5s',
              desc: '1 spojrzenie na górę → natychmiastowy algorytm z 7 OLL.',
              details: {
                summary: 'Każdy z 7 OLL powinien zająć maksymalnie 0.7–1.1s samego kręcenia.',
                bullets: [
                  'Reszta to rozpoznanie — ćwicz je, używając opcji „Ukryj algorytm” w naszym laboratorium!',
                ],
              },
            },
            {
              term: '3. Rozpoznanie + PBL + AUF: 3.0 – 4.0s',
              desc: 'Szybkie U/D ustawiające paski + 1 z 5 PBL + AUF.',
              details: {
                summary: 'Razem: 2.0s + 2.2s + 3.5s = 7.7 sekundy! Zostaje Ci ponad 2 sekundy zapasu pod Sub-10s.',
                bullets: [
                  'Największy złodziej czasu: szukanie paska na dole po OLL. Sprawdzaj stan dołu już w inspekcji!',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: 'r2n6-2',
      title: '7-dniowy plan treningowy na pewne Sub-10s',
      badge: 'Plan treningu',
      intro:
        'Nie rób 500 bezmyślnych ułożeń pod rząd. Poniższy plan zajmuje **15 minut dziennie** i daje pewne Sub-10s w tydzień:',
      blocks: [
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Twój 7-dniowy sprint do Sub-10s',
          items: [
            '**Dzień 1–2:** Wykuj do perfekcji wszystkie 7 OLL i 5 PBL (czas samego algorytmu < 1.3s dla każdego).',
            '**Dzień 3–4:** Trening **Blind First Face** — 20 razy pod rząd zaplanuj białą/żółtą ściankę w 15s i ułóż ją z zamkniętymi oczami.',
            '**Dzień 5:** Przewidywanie dołu — zanim ruszysz z OLL, powiedz na głos: „dół ma pasek / dół gotowy / dół brak pasków”.',
            '**Dzień 6–7:** Sesje Ao12 na naszym **Stoperze WCA** w zakładce 4. Wyłapuj najwolniejszy krok i popraw go w drillach!',
          ],
        },
      ],
    },
    {
      id: 'r2n6-3',
      title: 'Co dalej po Sub-10s? Krótka zajawka metody CLL',
      badge: 'Poziom Pro (< 4s)',
      intro:
        'Gdy zejdziesz stabilnie poniżej 8–9 sekund metodą Ortega i zapragniesz czasów **3–5 sekund**, światowi mistrzowie przechodzą na **CLL (Corners of Last Layer)**.',
      blocks: [
        {
          type: 'prose',
          heading: 'Czym różni się CLL od Ortegi?',
          paragraphs: [
            'W Ortedze robisz byle jaką ściankę na dole, potem OLL, potem PBL (3 etapy). W **CLL** układasz **pełną dolną warstwę (z pasującymi bokami)**, a potem **1 z 42 algorytmów** robi jednocześnie OLL i PBL w jednym ruchu!',
            'Dobra wiadomość: **nie potrzebujesz CLL do Sub-10s!** Ortega bez problemu schodzi do 5–6 sekund, a na tym etapie jest 4× szybsza do opanowania.',
          ],
        },
      ],
    },
  ],

  flashcards: [
    { id: 'r2f6-1', front: 'Jakie są docelowe splity na Sub-10s w 2×2 (Ortega)?', back: '1. ścianka: ~2.0s • OLL: ~2.5s • PBL + AUF: ~3.5s (łącznie ~8.0s).', category: 'splity' },
    { id: 'r2f6-2', front: 'Co to jest Ao5 i Ao12 w speedcubingu?', back: 'Average of 5 / 12: średnia z 5 lub 12 ułożeń po odrzuceniu najlepszego i najgorszego czasu.', category: 'wca' },
    { id: 'r2f6-3', front: 'Co jest największym złodziejem czasu w kroku PBL?', back: 'Obracanie kostki we wszystkie strony po OLL, żeby znaleźć paski na dole (zamiast sprawdzić dół w inspekcji).', category: 'błędy' },
    { id: 'r2f6-4', front: 'Czym jest metoda CLL na 2×2?', back: 'Zaawansowana metoda (42 algorytmy): układasz pełną 1. warstwę, a ostatnią robisz w 1 kroku (OLL + PBL naraz).', category: 'pro' },
    { id: 'r2f6-5', front: 'Jak szybko musisz kręcić (TPS), żeby zrobić Sub-10s na 2×2?', back: 'Wystarczy zaledwie ~2.5–3 ruchy na sekundę (TPS), jeśli nie robisz przerw na myślenie.', category: 'splity' },
    { id: 'r2f6-6', front: 'Co oznacza skrót DNF na zawodach WCA?', back: 'Did Not Finish — ułożenie nieukończone lub kostka wymaga jeszcze > 1 obrotu o > 45° po zatrzymaniu stopera.', category: 'wca' },
  ],

  quiz: [
    {
      id: 'r2q6-1',
      q: 'Jak oblicza się oficjalną średnią Ao5 (Average of 5) według zasad WCA?',
      options: [
        'Średnia arytmetyczna wszystkich 5 czasów',
        'Odrzucasz 1 najlepszy i 1 najgorszy czas, a liczysz średnią z pozostałych 3',
        'Bierzesz tylko najlepszy z 5 czasów',
        'Dodajesz wszystkie 5 czasów do siebie',
      ],
      correct: 1,
      explanation: 'W WCA dla Ao5 zawsze odrzuca się najszybsze i najwolniejsze ułożenie, uśredniając 3 środkowe.',
    },
    {
      id: 'r2q6-2',
      q: 'Czy do regularnego łamania 10 sekund na kostce 2×2 konieczne jest nauczenie się metody CLL (42 algorytmów)?',
      options: ['Tak, inaczej nie da się zejść poniżej 15s', 'Nie — metoda Ortega (12 algorytmów) spokojnie wystarcza nawet na 5–7 sekund', 'Tak, bo LBL jest szybsze od Ortegi', 'Nie, wystarczy sam Sexy Move'],
      correct: 1,
      explanation: 'Ortega (7 OLL + 5 PBL) pozwala z palcem w nosie kręcić czasy 5–8 sekund przy dobrym lookaheadzie.',
    },
    {
      id: 'r2q6-3',
      q: 'Kiedy najlepiej zorientować się, czy dolna biała warstwa ma pasek (bar), czy brak pasków?',
      options: ['Dopiero po ułożeniu całej kostki', 'Podczas inspekcji lub od razu w trakcie robienia pierwszej ścianki', 'Nigdy, nie ma to znaczenia', 'Po zakończeniu OLL, odwracając kostkę 3 razy'],
      correct: 1,
      explanation: 'Sprawdzenie stanu dolnej warstwy w inspekcji całkowicie likwiduje przerwę po OLL.',
    },
    {
      id: 'r2q6-4',
      q: 'Co oznacza skrót TPS w speedcubingu?',
      options: ['Turns Per Second — liczba ruchów na sekundę', 'Time Per Solve', 'Top Permutation System', 'Two-Phase Solver'],
      correct: 0,
      explanation: 'TPS = Turns Per Second. Na Sub-10s w 2×2 wystarczy spokojne 2.5–3 TPS bez pauz.',
    },
    {
      id: 'r2q6-5',
      q: 'Jeśli zatrzymasz stoper WCA, a jedna warstwa kostki jest niedokręcona o 50° (więcej niż 45°), co dostajesz?',
      options: ['Czas uznany bez kary', '+2 sekundy kary', 'DNF (Did Not Finish)', 'Powtórzenie próby'],
      correct: 2,
      explanation: 'Zgodnie z regulaminem WCA, przesunięcie o > 45° bez obecności kolejnego ruchu oznacza DNF (a +2s to dokładnie 1 ruch poza 45°, ale dla 1 warstwy > 45° to +2s jeśli 1 ruch, a >=2 ruchy = DNF; u nas pilnuj pełnego dokręcenia na 0°!).',
    },
    {
      id: 'r2q6-6',
      q: 'Co daje najwięcej sekund zysku przy przejściu z 13s na 9s?',
      options: ['Droższy smar', 'Eliminacja pauz (Blind First Face + natychmiastowe rozpoznanie OLL/PBL)', 'Kręcenie lewą ręką z zamkniętymi oczami podczas PBL', 'Nauka 57 OLL z kostki 3×3'],
      correct: 1,
      explanation: 'Zbicie pauz daje natychmiastowe 3–4 sekundy poprawy bez zwiększania maksymalnej prędkości palców.',
    },
  ],

  drills: [
    {
      id: 'r2d6-1',
      size: 2,
      title: 'Boss Challenge #1: Kompletny przykład Sub-8s (Ścianka + Sune + Adj/Diag)',
      badge: 'Full Solve',
      targetTime: '< 9.0s',
      goalCheck: 'solved',
      recognition: 'Prześledź pełne ułożenie: 4 ruchy biała ścianka → Sune → PBL (pasek na górze z przodu).',
      setup: invertAlgorithm("U R U' R' R U R' U R U2 R' U R U' R F2 R' U R'"),
      alg: "U R U' R' R U R' U R U2 R' U R U' R F2 R' U R'",
      fingertrick: 'Zauważ 3 etapy: [U R U\' R\'] (ścianka) → [R U R\' U R U2 R\'] (OLL) → [U] + [R U\' R F2 R\' U R\'] (PBL).',
      memoryHook: 'Całe pełne ułożenie to tylko ~18 ruchów!',
    },
    {
      id: 'r2d6-2',
      size: 2,
      title: 'Boss Challenge #2: Kompletny przykład (Ścianka + U-OLL + 3-ruchowe PBL)',
      badge: 'Full Solve',
      targetTime: '< 7.0s',
      goalCheck: 'solved',
      recognition: 'Błyskawiczny przykład: ścianka + U-OLL + Diag/Diag (R2 F2 R2).',
      setup: invertAlgorithm("R U R' F R U R' U' F' R2 F2 R2"),
      alg: "R U R' F R U R' U' F' R2 F2 R2",
      fingertrick: '12 ruchów na całą kostkę! Tutaj naprawdę robi się 4–5 sekund.',
      memoryHook: 'Gdy po OLL widzisz brak pasków na obu warstwach — od razu strzelaj R2 F2 R2!',
    },
    {
      id: 'r2d6-3',
      size: 2,
      title: 'Boss Challenge #3: Kompletny przykład (Ścianka + T-OLL + T-Perm)',
      badge: 'Full Solve',
      targetTime: '< 9.5s',
      goalCheck: 'solved',
      recognition: 'Ścianka (z gotowymi bokami!) + T-OLL + T-Perm.',
      setup: invertAlgorithm("R U2 R' U' R U R' R U R' U' R' F R F' U2 R U R' U' R' F R2 U' R' U' R U R' F'"),
      alg: "R U2 R' U' R U R' R U R' U' R' F R F' U2 R U R' U' R' F R2 U' R' U' R U R' F'",
      fingertrick: 'Ustawiasz światła po lewej ruchem U2 i odpalasz T-Perm.',
      memoryHook: 'Sprawdź, czy na swojej fizycznej kostce przejdziesz przez ten przykład poniżej 10 sekund!',
    },
  ],
};
