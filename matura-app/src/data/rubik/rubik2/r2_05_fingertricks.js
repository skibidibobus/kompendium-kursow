import { invertAlgorithm } from '../cubeEngine.js';

export const r205Fingertricks = {
  id: 'r2-05',
  displayNum: 5,
  code: 'POZIOM 5 • SUB-10s',
  title: 'Fingertricks, Inspekcja 15s i Color Neutrality',
  subtitle: 'Jak planować całą pierwszą ściankę w głowie przed startem stopera i kręcić bez pauz',
  duration: '45 min • Poziom 5/6',
  xp: 350,
  targetTime: 'Cel poziomu: Średnia ~ 9–11s',

  notes: [
    {
      id: 'r2n5-1',
      title: 'Home Grip i Fingertricks na 2×2',
      badge: 'Technika dłoni',
      intro:
        'Różnica między 14 sekundami a 8 sekundami przy tych samych algorytmach to niemal wyłącznie **brak przestojów (regripów)** i poprawne ułożenie palców.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-rubik-fingertricks',
          title: 'Rysunek 4. Chwyt bazowy (Home Grip) — kciuki z przodu',
          caption: 'Ten sam chwyt działa na 2×2 i 3×3. Lewa ręka trzyma oś, prawa wykonuje R/U.',
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Double-flick U2',
              desc: 'Prawy wskazujący + prawy środkowy popychają górę w jednym rytmie „raz-dwa”.',
              details: {
                summary: 'Bez tego U2 w Sune i H-OLL tracisz 0.5 sekundy przy każdym ułożeniu.',
                bullets: [
                  'Wskazujący pcha pierwszy obrót 90°, środkowy natychmiast dobija kolejne 90°.',
                  'Ćwicz też lewy double-flick (lewy wskazujący + środkowy) do algorytmów na lewą rękę.',
                ],
              },
            },
            {
              term: 'Kciukowy F\' (Thumb F\')',
              desc: 'Cofanie przedniej ściany prawym kciukiem od dołu w górę zamiast przekręcania całej kostki.',
              details: {
                summary: 'Niezbędne na końcu U-OLL (`F R U R\' U\' F\'`) i T-Perma.',
                bullets: [
                  'Prawy kciuk przesuwa dolny-przedni róg w lewo/górę bez zmiany uchwytu prawej ręki.',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: 'r2n5-2',
      title: 'Inspekcja 15 sekund + Color Neutrality (CN)',
      badge: 'Przewaga WCA',
      intro:
        'Na 2×2 ułożenie **pierwszej ścianki** zajmuje zazwyczaj tylko **3 do 5 ruchów** — jeśli nie przywiązujesz się tylko do białego koloru!',
      blocks: [
        {
          type: 'prose',
          heading: 'Jak wykorzystać 15 sekund przed startem zegara?',
          paragraphs: [
            '**1. Szybki skan 6 kolorów (3 sekundy):** Szukasz ściany, która ma już **2 lub 3 klocki tego samego koloru** obok siebie (tzw. bar lub blok 3/4). Na 2×2 w 95% scramble’ów istnieje ścianka do ułożenia w ≤ 4 ruchach!',
            '**2. Śledzenie w głowie (5 sekund):** Zaplanuj WSZYSTKIE ruchy potrzebne do ułożenia pierwszej ścianki **zanim dotkniesz stopera**.',
            '**3. Bonus dla ambitnych:** Zobacz, gdzie na dole wypadnie pasek (czy będziesz mieć pasek, całą gotową warstwę, czy brak pasków) — wtedy po OLL nie musisz nawet zerkać na dół!',
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Zasada Color Neutrality na 2×2',
          items: [
            'W kostce 3×3 Color Neutrality bywa trudne, ale na **2×2 jest 10× łatwiejsze**, bo nie ma centrów!',
            'Zaczynaj od **białego + żółtego** (Dual Color Neutral — opanujesz w 1 dzień), a po tygodniu dodaj **zielony i niebieski**.',
          ],
        },
      ],
    },
    {
      id: 'r2n5-3',
      title: 'Trening 1-Look First Face — układaj ściankę z zamkniętymi oczami',
      badge: 'Ćwiczenie',
      intro:
        'Najlepsze ćwiczenie na Sub-10s: obejrzyj scramble, zaplanuj 3–5 ruchów ułożenia dolnej ścianki, **zamknij oczy** i wykonaj te ruchy. Gdy otworzysz oczy, dolna ścianka ma być gotowa i od razu patrzysz na OLL!',
      blocks: [
        {
          type: 'callout',
          variant: 'blue',
          title: 'Prosty drill na dziś (10 minut)',
          items: [
            'Weź 4 poniższe krótkie scramble w zakładce **Trening & Stoper**.',
            'Zaplanuj rozwiązanie białej (lub innej) ścianki przed pierwszym ruchem.',
            'Ułóż ją bez patrzenia, otwórz oczy — i od razu rozpoznaj OLL bez żadnej pauzy!',
          ],
        },
      ],
    },
  ],

  flashcards: [
    { id: 'r2f5-1', front: 'Czym jest Color Neutrality (CN) na 2×2?', back: 'Umiejętnością zaczynania ułożenia od dowolnego z 6 kolorów — wybierasz ten, który ma najłatwiejszą pierwszą ściankę (zwykle 3–4 ruchy).', category: 'strategia' },
    { id: 'r2f5-2', front: 'Ile sekund masz na inspekcję przed startem ułożenia na zawodach WCA?', back: 'Maksymalnie 15 sekund (ostrzeżenia sędziego przy 8s i 12s).', category: 'wca' },
    { id: 'r2f5-3', front: 'Jak wykonuje się szybki ruch U2 bez odrywania dłoni?', back: 'Double-flick: prawy palec wskazujący i prawy środkowy popychają górę jeden zaraz po drugim.', category: 'fingertricks' },
    { id: 'r2f5-4', front: 'Ile średnio ruchów wymaga ułożenie 1. ścianki na 2×2 przy Color Neutrality?', back: 'Tylko 3 do 5 ruchów.', category: 'strategia' },
    { id: 'r2f5-5', front: 'Co to jest „Blind First Face”?', back: 'Ćwiczenie planowania całej 1. ścianki podczas inspekcji i układania jej z zamkniętymi oczami, żeby wyeliminować pauzę przed OLL.', category: 'trening' },
    { id: 'r2f5-6', front: 'Dlaczego kciuki powinny zostawać z przodu kostki w Home Grip?', back: 'Żeby uniknąć regripów (przekładania dłoni), które marnują po 0.3–0.5s na każdym kroku.', category: 'fingertricks' },
  ],

  quiz: [
    {
      id: 'r2q5-1',
      q: 'Co powinieneś zaplanować w całości podczas 15-sekundowej inspekcji na 2×2 (celując w Sub-10s)?',
      options: ['Tylko pierwszy biały klocek', 'Całą pierwszą ściankę (i najlepiej wiedzieć, czy ma pasek na dole)', 'Wyłącznie nazwę algorytmu OLL', 'Nic, lepiej zacząć jak najszybciej bez patrzenia'],
      correct: 1,
      explanation: 'Pierwsza ścianka na 2×2 to 3–5 ruchów. Zaplanowanie jej w całości eliminuje pauzę między klockami.',
    },
    {
      id: 'r2q5-2',
      q: 'Jak najlepiej przejść na Color Neutrality na kostce 2×2?',
      options: ['Od razu wszystkie 6 kolorów bez treningu', 'Najpierw Dual CN (biały + żółty), potem dokładamy kolejne pary kolorów', 'Zostać wyłącznie przy białym do Sub-3s', 'Układać tylko na zielonym'],
      correct: 1,
      explanation: 'Dual CN (biały i żółty) daje od razu 2× większy wybór łatwych ścianek przy zerowym wysiłku przyzwyczajenia oczu.',
    },
    {
      id: 'r2q5-3',
      q: 'Które dwa palce wykonują tzw. „double-flick” dla ruchu U2?',
      options: ['Kciuk i mały palec', 'Palec wskazujący i środkowy jednej ręki', 'Dwa kciuki jednocześnie', 'Dwa palce serdeczne'],
      correct: 1,
      explanation: 'Prawy wskazujący robi pierwsze 90°, a prawy środkowy natychmiast dobija drugie 90°.',
    },
    {
      id: 'r2q5-4',
      q: 'Co to jest „regrip” i dlaczego go unikamy?',
      options: ['Rodzaj smaru do kostki', 'Zmiana uchwytu dłoni na kostce, która zabiera cenne ułamki sekundy i wybija z rytmu', 'Błąd podczas scramble', 'Nazwa 8. algorytmu OLL'],
      correct: 1,
      explanation: 'Każdy zbędny regrip to strata ok. 0.3s. Przy 4 regripach tracisz ponad 1.2 sekundy!',
    },
    {
      id: 'r2q5-5',
      q: 'Na czym polega ćwiczenie „Blind First Face”?',
      options: ['Układaniu całej kostki z zasłoniętymi oczami (3BLD)', 'Zaplanowaniu 1. ścianki w inspekcji i ułożeniu jej bez patrzenia na palce', 'Rozpoznawaniu PBL po dotyku', 'Kręceniu bez timera'],
      correct: 1,
      explanation: 'Uczy pełnego zaufania do planu z inspekcji i uwalnia wzrok do szybszego zauważenia OLL.',
    },
    {
      id: 'r2q5-6',
      q: 'Ile trwa oficjalny limit czasu na inspekcję przed startem ułożenia WCA?',
      options: ['5 sekund', '10 sekund', '15 sekund', '30 sekund'],
      correct: 2,
      explanation: 'W zawodach WCA masz maksymalnie 15 sekund na inspekcję (komunikat „8 seconds” i „12 seconds”).',
    },
  ],

  drills: [
    {
      id: 'r2d5-1',
      size: 2,
      title: 'Inspekcja #1: Biała ścianka w 3 ruchy!',
      badge: '3 ruchy',
      targetTime: '< 0.8s',
      goalCheck: 'firstLayer',
      recognition: 'Zauważ biały klocek na górze i parę na dole. Wykonaj 3 ruchy bez patrzenia na palce!',
      setup: invertAlgorithm("U R U'"),
      alg: "U R U'",
      fingertrick: 'U prawym wskazującym → R nadgarstkiem → U\' lewym wskazującym.',
      memoryHook: 'W realnym ułożeniu patrzysz w tym czasie, co pojawia się na górze!',
    },
    {
      id: 'r2d5-2',
      size: 2,
      title: 'Inspekcja #2: Wstawienie 2 klocków białych w 4 ruchy',
      badge: '4 ruchy',
      targetTime: '< 1.0s',
      goalCheck: 'firstLayer',
      recognition: 'Szybkie złożenie białego paska z tyłu i opuszczenie na dół.',
      setup: invertAlgorithm("R' F R2 U'"),
      alg: "R' F R2 U'",
      fingertrick: 'Płynne R\' F R2 bez przekładania prawej ręki.',
      memoryHook: 'Szukaj gotowych par (2 białe obok siebie), żeby wstawiać je jednym ruchem.',
    },
    {
      id: 'r2d5-3',
      size: 2,
      title: 'Inspekcja #3: Kombo 1. ścianka + Sune bez pauzy',
      badge: 'Lookahead',
      targetTime: '< 1.8s',
      goalCheck: 'solved',
      recognition: 'Wstawiasz ostatni biały klocek (`R U R\'`) i od razu wchodzisz w Sune!',
      setup: invertAlgorithm("R U R' R U R' U R U2 R'"),
      alg: "R U R' R U R' U R U2 R'",
      fingertrick: 'Uwaga: `R\'` + `R` się znoszą! W prawdziwym solve robisz od razu `R U2 R\' U R U2 R\'` (anulowanie ruchu!).',
      memoryHook: 'Anulowanie ruchów (cancellation) to sekret ułożeń poniżej 5 sekund.',
    },
    {
      id: 'r2d5-4',
      size: 2,
      title: 'Inspekcja #4: Kombo 1. ścianka + H-OLL',
      badge: 'Speed',
      targetTime: '< 1.5s',
      goalCheck: 'solved',
      recognition: 'Szybkie domknięcie białej ścianki i natychmiastowy H-OLL.',
      setup: invertAlgorithm("U' R U' R' R2 U2 R U2 R2"),
      alg: "U' R U' R' R2 U2 R U2 R2",
      fingertrick: 'Zauważ, że `R\' R2` upraszcza się do samego `R`!',
      memoryHook: 'Ćwicz płynne przejście z dołu do góry bez zawahania.',
    },
  ],
};
