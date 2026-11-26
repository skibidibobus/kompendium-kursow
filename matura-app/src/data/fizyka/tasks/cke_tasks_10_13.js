// Autentyczne zadania maturalne CKE (Formuła 2015 / 2023) — Działy 10–13
// Źródło: oficjalne arkusze i klucze oceniania CKE (arkusze.pl)

export const CKE_TASKS_10_13 = {
  'phys-10': [
    {
      id: 'cke-2026-maj-z9',
      deptId: 'phys-10',
      topicId: 'pn10-1',
      year: 2026,
      session: 'Maj 2026',
      taskNumber: 'Zadanie 9',
      source: 'CKE Maj 2026 • Zadanie 9',
      title: 'Okres obiegu elektronu po okręgu w jednorodnym polu magnetycznym',
      maxPoints: 3,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2026-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Elektron porusza się po okręgu w zewnętrznym jednorodnym polu magnetycznym. Wartość wektora indukcji magnetycznej tego pola jest równa $B = 1{,}70\\text{ mT}$. Wektor prędkości $\\vec{v}$ elektronu jest prostopadły do wektora indukcji magnetycznej $\\vec{B}$. Wartość prędkości elektronu jest dużo mniejsza od wartości prędkości światła w próżni.',
      hint:
        'Z Karty Wzorów CKE: siła Lorentza $F_L = qvB$ (dla $\\vec{v} \\perp \\vec{B}$) pełni rolę siły dośrodkowej $F_{do} = \\frac{m_e v^2}{r}$, skąd okres cyklotronowy $T = \\frac{2\\pi m_e}{eB}$. Stałe: $m_e = 9{,}109\\cdot 10^{-31}\\text{ kg}$, $e = 1{,}602\\cdot 10^{-19}\\text{ C}$.',
      subtasks: [
        {
          num: '9',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz $T$ – okres obiegu tego elektronu po okręgu. Zapisz obliczenia. *(W polu sprawdzania wpisz wynik w nanosekundach $\\text{ns} = 10^{-9}\\text{ s}$.)*',
          expectedValue: 21.0,
          tolerance: 0.4,
          unit: 'ns',
          officialAnswer: '$T \\approx 2{,}10 \\cdot 10^{-8}\\text{ s} = 21{,}0\\text{ ns}$',
          solutionSteps: [
            'Siła Lorentza pełni funkcję siły dośrodkowej ($\\vec{v} \\perp \\vec{B}$): $m_e a_{do} = F_L \\Rightarrow \\frac{m_e v^2}{r} = e v B \\Rightarrow \\frac{m_e v}{r} = eB$.',
            'Korzystamy ze związku $v = \\frac{2\\pi r}{T}$: $m_e \\frac{2\\pi}{T} = eB \\Rightarrow T = \\frac{2\\pi m_e}{eB}$.',
            'Podstawiamy stałe z Karty Wzorów CKE: $T = \\frac{2 \\cdot 3{,}142 \\cdot 9{,}109\\cdot 10^{-31}\\text{ kg}}{1{,}602\\cdot 10^{-19}\\text{ C} \\cdot 1{,}70\\cdot 10^{-3}\\text{ T}} \\approx 2{,}10\\cdot 10^{-8}\\text{ s} = 21{,}0\\text{ ns}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia okresu oraz podanie prawidłowego wyniku liczbowego z jednostką: $T \\approx 2{,}10 \\cdot 10^{-8}\\text{ s}$.',
            '2 pkt — zapisanie równania identyfikującego siłę Lorentza jako siłę dośrodkową z wzorami na te siły oraz zapisanie związku między prędkością (lub $\\omega$) a okresem $T$.',
            '1 pkt — zapisanie równania identyfikującego siłę Lorentza jako siłę dośrodkową ($m_e a_{do} = F_L$ albo $F_{do} = F_L$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2023-maj-z7',
      deptId: 'phys-10',
      topicId: 'pn10-1',
      year: 2023,
      session: 'Maj 2023',
      taskNumber: 'Zadanie 7',
      source: 'CKE Maj 2023 • Zadanie 7',
      title: 'Ruch protonu po półokręgach w obszarach pola magnetycznego',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2023-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2023-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2023-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2023-maj-z7.png',
      figureCaption: 'Tor ruchu protonu złożony z półokręgów AF, FB, BE, EC, CD (CKE Maj 2023).',
      prompt:
        'Proton poruszał się w próżni w polu magnetycznym po torze złożonym z półokręgów $AF$, $FB$, $BE$, $EC$, $CD$. Na każdym z tych półokręgów wektor indukcji magnetycznej był prostopadły do płaszczyzny ruchu protonu i miał stałą wartość (odpowiednio $B_{AF}, B_{FB}, B_{BE}, B_{EC}, B_{CD}$). W chwili $t_A = 0$ proton znajdował się w punkcie $A$ i miał prędkość $\\vec{v} \\perp \\vec{B}$. Wartość indukcji na półokręgu $AF$ wynosiła $B_{AF} = 0{,}2\\text{ T}$. Długości odcinków spełniają: $|AB| = |BC| = |CS| = |SD| = |DE| = |EF|$ oraz $|AD| = 1\\text{ m}$. Pomijamy siłę grawitacji.',
      hint:
        'Siła Lorentza jest zawsze prostopadła do $\\vec{v}$, więc nie wykonuje pracy ($v = \\text{const}$). Z równania $\\frac{mv^2}{r} = qvB$ wynika $B \\cdot r = \\frac{mv}{q} = \\text{const}$, a czas przebycia półokręgu $t = \\frac{\\pi r}{v}$ zależy od promienia $r$.',
      subtasks: [
        {
          num: '7.1',
          maxPoints: 2,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych stwierdzeń (P – prawdziwe, F – fałszywe).',
          statements: [
            {
              text: 'Wektor indukcji pola magnetycznego wzdłuż całego toru ruchu protonu ma zwrot przed płaszczyznę rysunku (tzn. w stronę patrzącego).',
              answer: 'P',
            },
            {
              text: 'Wartość siły magnetycznej Lorentza działającej na proton jest stała na całej długości toru od punktu $A$ do punktu $D$.',
              answer: 'F',
            },
            {
              text: 'Czas ruchu protonu po każdym z półokręgów $AF$, $FB$, $BE$, $EC$, $CD$ jest taki sam.',
              answer: 'F',
            },
          ],
          officialAnswer: '1. P, 2. F, 3. F',
          solutionSteps: [
            '1. **Prawda**: Proton ma ładunek dodatni ($q > 0$) i zakręca stale w stronę zgodną z ruchem wskazówek zegara (siła dośrodkowa skierowana do środka spirali). Z reguły lewej dłoni wektor $\\vec{B}$ jest skierowany przed płaszczyznę rysunku ($\\odot$).',
            '2. **Fałsz**: $F_L = \\frac{mv^2}{r}$; skoro $v = \\text{const}$, a promień $r$ maleje dla kolejnych półokręgów, to wartość siły Lorentza rośnie.',
            '3. **Fałsz**: Czas przebycia półokręgu to $t = \\frac{\\pi r}{v}$. Ponieważ promienie kolejnych półokręgów maleją przy stałej prędkości $v$, czasy ruchu są coraz krótsze.',
          ],
          ckeKey: [
            '2 pkt — poprawne zaznaczenia w trzech zdaniach (P, F, F).',
            '1 pkt — poprawne zaznaczenia w dwóch zdaniach.',
            '0 pkt — odpowiedź niepoprawna lub niepełna.',
          ],
        },
        {
          num: '7.2',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Wykaż, że wartość prędkości protonu w ruchu po każdym z półokręgów jest stała. Powołaj się na odpowiednie własności siły działającej na proton oraz na zasady dynamiki albo odpowiednie twierdzenie o energii kinetycznej.',
          officialAnswer:
            'Siła Lorentza jest zawsze prostopadła do wektora prędkości ($\\vec{F}_L \\perp \\vec{v}$), więc nie wykonuje pracy ($W_{F_L} = 0$), zatem z twierdzenia o pracy i energii kinetycznej $\\Delta E_k = 0 \\Rightarrow v = \\text{const}$.',
          solutionSteps: [
            'Na proton poruszający się w próżni w polu magnetycznym działa wyłącznie siła Lorentza, której wektor jest zawsze prostopadły do wektora prędkości cząstki ($\\vec{F}_L \\perp \\vec{v}$).',
            'Zgodnie z definicją pracy siła prostopadła do przemieszczenia nie wykonuje pracy ($W = 0$). Na mocy twierdzenia o pracy i energii kinetycznej $W = \\Delta E_k = 0$, więc $E_k = \\text{const}$, czyli wartość prędkości $v$ jest stała.',
            '(Alternatywnie z II zasady dynamiki: brak składowej stycznej siły oznacza $a_s = 0$, więc wartość prędkości nie ulega zmianie.)',
          ],
          ckeKey: [
            '2 pkt — powołanie się na prostopadłość siły Lorentza do prędkości ORAZ na II zasadę dynamiki (brak składowej stycznej) lub twierdzenie o pracy i energii kinetycznej ($W = 0 \\Rightarrow \\Delta E_k = 0$).',
            '1 pkt — samo stwierdzenie, że siła Lorentza jest zawsze prostopadła do prędkości (lub pełni rolę siły dośrodkowej, lub nie wykonuje pracy) bez pełnego wnioskowania.',
          ],
        },
        {
          num: '7.3',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz wartość $B_{CD}$ wektora indukcji pola magnetycznego działającego na proton, gdy poruszał się on po półokręgu $CD$. Zapisz obliczenia. *(Wskazówka: wartość prędkości protonu na całym torze była stała.)*',
          expectedValue: 0.6,
          tolerance: 0.02,
          unit: 'T',
          officialAnswer: '$B_{CD} = 0{,}6\\text{ T}$',
          solutionSteps: [
            'Siła Lorentza pełni rolę siły dośrodkowej: $\\frac{mv^2}{r} = qvB \\Rightarrow v = \\frac{qBr}{m}$.',
            'Ponieważ wartość prędkości protonu jest stała ($v_{AF} = v_{CD}$), zachodzi $B_{AF} r_{AF} = B_{CD} r_{CD}$.',
            'Z rysunku i warunku równości odcinków ($|AD| = 4|SD| = 1\\text{ m}$): średnica $AF$ ma $6$ odcinków ($r_{AF} = 3$ odcinki $= \\frac{3}{4}\\text{ m}$), a średnica $CD$ ma $2$ odcinki ($r_{CD} = 1$ odcinek $= \\frac{1}{4}\\text{ m}$).',
            'Stąd $B_{CD} = B_{AF} \\cdot \\frac{r_{AF}}{r_{CD}} = 0{,}2\\text{ T} \\cdot \\frac{3/4\\text{ m}}{1/4\\text{ m}} = 0{,}6\\text{ T}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $B_{CD}$ oraz wynik liczbowy z jednostką: $B_{CD} = 0{,}6\\text{ T}$.',
            '2 pkt — wyznaczenie $v(B, r)$ i przyrównanie prędkości na półokręgach $AF$ i $CD$: $B_{AF} r_{AF} = B_{CD} r_{CD}$.',
            '1 pkt — zapisanie równania $\\frac{mv^2}{r} = qvB$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2022-czerwiec-z7',
      deptId: 'phys-10',
      topicId: 'pn10-1',
      year: 2022,
      session: 'Czerwiec 2022',
      taskNumber: 'Zadanie 7',
      source: 'CKE Czerwiec 2022 • Zadanie 7',
      title: 'Porównanie ruchu cząstki po okręgu w polu elektrycznym i magnetycznym',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2022-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2022-czerwiec-z7.png',
      figureCaption: 'Kołowy tor dodatnio naładowanej cząsteczki w centralnym polu elektrycznym (rys. 1) i jednorodnym polu magnetycznym (rys. 2).',
      prompt:
        'Cząsteczka o dodatnim ładunku elektrycznym może poruszać się po torze kołowym w centralnym polu elektrycznym ładunku punktowego (rysunek 1.) lub w jednorodnym polu magnetycznym (rysunek 2.). Na obu rysunkach oznaczono wektor $\\vec{v}$ prędkości cząsteczki oraz wybrane punkty $X$, $Y$ na okręgu i środek $S$ każdego okręgu.',
      hint:
        'W polu elektrycznym siłą dośrodkową jest siła Coulomba $\\frac{mv^2}{r} = k\\frac{|Q|q}{r^2}$, a w polu magnetycznym siła Lorentza $\\frac{mv^2}{r} = qvB$. Zwrot $\\vec{E}$ jest zgodny z siłą działającą na ładunek dodatni (do środka $S$).',
      subtasks: [
        {
          num: '7.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Na rysunku 1. narysuj wektor $\\vec{E}$ natężenia pola elektrycznego w punkcie $X$, a na rysunku 2. narysuj wektor $\\vec{B}$ indukcji magnetycznej w punkcie $Y$ (używając strzałki w płaszczyźnie rysunku albo symbolu $\\odot$ przed płaszczyznę / $\\otimes$ za płaszczyznę).',
          officialAnswer:
            'W punkcie $X$: wektor $\\vec{E}$ leży w płaszczyźnie rysunku i jest skierowany wzdłuż promienia do środka $S$. W punkcie $Y$: wektor $\\vec{B}$ jest prostopadły do płaszczyzny rysunku (zgodnie z regułą lewej dłoni dla $q > 0$, $\\vec{v}$ i $\\vec{F}_L$ skierowanej do środka $S$).',
          solutionSteps: [
            'Rysunek 1.: Na dodatnią cząstkę działa siła elektrostatyczna $\\vec{F}_e = q\\vec{E}$ pełniąca rolę siły dośrodkowej (do środka $S$). Ponieważ $q > 0$, wektor $\\vec{E}$ w punkcie $X$ ma zwrot do środka $S$.',
            'Rysunek 2.: W jednorodnym polu magnetycznym siła Lorentza $\\vec{F}_L$ jest skierowana do środka $S$ i prostopadła do $\\vec{v}$. Stosując regułę lewej dłoni (dla dodatniego ładunku, kciuk w stronę $S$, palce zgodnie z $\\vec{v}$), wyznaczamy zwrot $\\vec{B}$ prostopadły do płaszczyzny rysunku (porównaj z ilustracją w oficjalnym kluczu PDF).',
          ],
          ckeKey: [
            '2 pkt — poprawne narysowanie wektora $\\vec{E}$ w punkcie $X$ oraz poprawne narysowanie wektora $\\vec{B}$ w punkcie $Y$.',
            '1 pkt — poprawne narysowanie tylko jednego z tych dwóch wektorów.',
          ],
        },
        {
          num: '7.2',
          maxPoints: 2,
          type: 'choice',
          prompt:
            'Dokończ oba zdania (wybierz poprawną parę odpowiedzi): 1. Gdy naładowana cząsteczka porusza się po okręgu o promieniu $r$ w centralnym polu elektrostatycznym ładunku punktowego, to wartość $v$ jej prędkości jest wprost proporcjonalna do: **A.** $\\frac{1}{r}$ | **B.** $\\sqrt{\\frac{1}{r}}$ | **C.** $r$ | **D.** $r^2$. 2. Gdy porusza się po okręgu o promieniu $r$ w jednorodnym polu magnetycznym, to wartość $v$ jej prędkości jest wprost proporcjonalna do: **E.** $\\frac{1}{r}$ | **F.** $\\sqrt{\\frac{1}{r}}$ | **G.** $r$ | **H.** $r^2$.',
          options: [
            'A i E ($v \\propto \\frac{1}{r}$ oraz $v \\propto \\frac{1}{r}$)',
            'B i G ($v \\propto \\sqrt{\\frac{1}{r}}$ oraz $v \\propto r$)',
            'B i E ($v \\propto \\sqrt{\\frac{1}{r}}$ oraz $v \\propto \\frac{1}{r}$)',
            'C i G ($v \\propto r$ oraz $v \\propto r$)',
          ],
          correctIndex: 1,
          officialAnswer: 'B oraz G',
          solutionSteps: [
            '1. W centralnym polu elektrycznym: $\\frac{mv^2}{r} = k\\frac{q|Q|}{r^2} \\Rightarrow v = \\sqrt{\\frac{kq|Q|}{m}} \\cdot \\sqrt{\\frac{1}{r}}$, zatem $v \\propto \\sqrt{\\frac{1}{r}}$ (**B**).',
            '2. W jednorodnym polu magnetycznym: $\\frac{mv^2}{r} = qvB \\Rightarrow v = \\frac{qB}{m} r$, zatem $v \\propto r$ (**G**).',
          ],
          ckeKey: [
            '2 pkt — poprawne zaznaczenia w obu zdaniach (B i G).',
            '1 pkt — poprawne zaznaczenie w jednym zdaniu.',
          ],
        },
        {
          num: '7.3',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Cząsteczka o ładunku dodatnim $q$ i masie $m$ porusza się po okręgu w jednorodnym polu magnetycznym o indukcji $B$. Wyprowadź wzór pozwalający wyznaczyć okres $T$ obiegu tej cząsteczki po okręgu w zależności od $q$, $m$ oraz $B$.',
          officialAnswer: '$T = \\frac{2\\pi m}{qB}$',
          solutionSteps: [
            'Rolę siły dośrodkowej pełni siła Lorentza: $F_{do} = F_L \\Rightarrow \\frac{mv^2}{r} = qvB$ (lub $m\\omega^2 r = qvB$).',
            'Po skróceniu przez $v$ otrzymujemy $\\frac{mv}{r} = qB$.',
            'Podstawiamy związek $v = \\frac{2\\pi r}{T}$ (lub $\\omega = \\frac{2\\pi}{T}$): $m\\frac{2\\pi}{T} = qB \\Rightarrow T = \\frac{2\\pi m}{qB}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda wyznaczenia okresu oraz prawidłowa postać wzoru $T = \\frac{2\\pi m}{qB}$.',
            '2 pkt — zapisanie $\\frac{mv^2}{r} = qvB$ oraz związku $v = \\frac{2\\pi r}{T}$ (lub z $\\omega$).',
            '1 pkt — zapisanie relacji identyfikującej siłę Lorentza jako dośrodkową z uwzględnieniem wzoru na przynajmniej jedną z sił ($F_{do} = qvB$ lub $\\frac{mv^2}{r} = F_L$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2019-maj-z9',
      deptId: 'phys-10',
      topicId: 'pn10-1',
      year: 2019,
      session: 'Maj 2019',
      taskNumber: 'Zadanie 9',
      source: 'CKE Maj 2019 • Zadanie 9',
      title: 'Spektrometr mas — wyznaczanie masy jednokrotnie zjonizowanego jonu',
      maxPoints: 5,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2019-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2019-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2019-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2019-maj-z9.png',
      figureCaption: 'Schemat spektrometru masowego z polem przyspieszającym U i magnetycznym B (CKE Maj 2019).',
      prompt:
        'Początkowo spoczywające dodatnie jony przyspiesza się w polu elektrycznym napięciem $U$. Rozpędzone jony wpadają w obszar jednorodnego pola magnetycznego o indukcji $\\vec{B}$ prostopadłym do prędkości $\\vec{v}$, zakreślają półokręgi o promieniu $r$ i wpadają do detektora w odległości $d = 2r$ od źródła. Zakładamy ruch w próżni i pomijamy wpływ innych pól.',
      hint:
        'Z połączonych równań: energia kinetyczna z pracy pola elektrycznego $\\frac{1}{2}mv^2 = eU$ oraz ruch w polu magnetycznym $\\frac{mv^2}{r} = evB$ (gdzie $r = \\frac{d}{2}$) wyrugować należy prędkość $v$.',
      subtasks: [
        {
          num: '9.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'a) Na rysunku narysuj w punkcie $A$ wektor siły magnetycznej Lorentza $\\vec{F}_L$ działającej na jon dodatni (dokładny kierunek i zwrot). b) Przy symbolu $\\vec{B}$ narysuj zwrot wektora indukcji magnetycznej (używając $\\odot$, $\\otimes$, $\\rightarrow$ lub $\\leftarrow$).',
          officialAnswer:
            'a) Wektor $\\vec{F}_L$ w punkcie $A$ skierowany wzdłuż promienia do środka półokręgu (siła dośrodkowa). b) Zwrot wektora $\\vec{B}$ prostopadły do płaszczyzny rysunku zgodnie z regułą lewej dłoni (por. rysunek w kluczu PDF).',
          solutionSteps: [
            'a) Siła Lorentza pełni rolę siły dośrodkowej, więc w punkcie $A$ prosta zawierająca $\\vec{F}_L$ musi przechodzić przez środek półokręgu, a zwrot wektora jest do tego środka.',
            'b) Dla dodatniego jonu poruszającego się po półokręgu stosujemy regułę lewej dłoni (palce zgodnie z $\\vec{v}$, kciuk zgodnie z $\\vec{F}_L$ do środka toru) — linie $\\vec{B}$ muszą wchodzić w dłoń, co wyznacza symbol $\\odot$ lub $\\otimes$ w zależności od zwrotu $\\vec{v}$ na rysunku.',
          ],
          ckeKey: [
            '1 pkt (a) — prawidłowe narysowanie siły Lorentza o charakterze siły dośrodkowej (kierunek przez środek okręgu).',
            '1 pkt (b) — prawidłowe narysowanie zwrotu wektora indukcji magnetycznej $\\vec{B}$.',
          ],
        },
        {
          num: '9.2',
          maxPoints: 3,
          type: 'open',
          prompt:
            'W opisanym doświadczeniu znane są $B$, $U$ oraz mierzona odległość $d$. Wyprowadź wzór pozwalający na wyznaczenie masy $m$ jednokrotnie zjonizowanego jonu w zależności od $U$, $B$, $d$ oraz wartości $e$ ładunku elementarnego.',
          officialAnswer: '$m = \\frac{e d^2 B^2}{8U}$',
          solutionSteps: [
            'Krok 1a (pole magnetyczne): Siła Lorentza pełni rolę siły dośrodkowej: $\\frac{mv^2}{r} = evB \\Rightarrow v = \\frac{erB}{m}$, gdzie $r = \\frac{d}{2}$.',
            'Krok 1b (pole elektryczne): Zmiana energii kinetycznej równa jest pracy sił pola elektrycznego: $\\frac{1}{2}mv^2 = eU$.',
            'Krok 2 (eliminacja $v$): Podstawiamy $v = \\frac{e(d/2)B}{m}$ do równania energii: $\\frac{1}{2}m \\left(\\frac{edB}{2m}\\right)^2 = eU \\Rightarrow \\frac{e^2 d^2 B^2}{8m} = eU \\Rightarrow m = \\frac{e d^2 B^2}{8U}$.',
          ],
          ckeKey: [
            '3 pkt — prawidłowe wyprowadzenie i końcowa postać wzoru $m = \\frac{e d^2 B^2}{8U}$.',
            '2 pkt — poprawne zapisanie obu równań podstawowych (krok 1a: $\\frac{mv^2}{r} = evB$ oraz krok 1b: $\\frac{1}{2}mv^2 = eU$).',
            '1 pkt — poprawne zapisanie tylko jednego z powyższych równań (kroku 1a albo kroku 1b).',
          ],
        },
      ],
    },
    {
      id: 'cke-2025-maj-z8',
      deptId: 'phys-10',
      topicId: 'pn10-2',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 8',
      source: 'CKE Maj 2025 • Zadanie 8',
      title: 'Pole magnetyczne wokół długiego prostoliniowego przewodnika z prądem',
      maxPoints: 3,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2025-maj-z8.png',
      figureCaption: 'Współśrodkowe linie pola magnetycznego o promieniach r₁ i r₂ = 4r₁ wokół przewodnika P (CKE Maj 2025).',
      prompt:
        'Na rysunku przedstawiono dwie wybrane linie pola magnetycznego wytwarzanego przez długi prostoliniowy przewodnik $\\mathcal{P}$ z prądem w próżni (widok płaszczyzny prostopadłej do przewodnika). Linie pola są współśrodkowymi okręgami o promieniach $r_1$ i $r_2 = 4r_1$. Długość wektora $\\vec{B}_1$ w punkcie $P_1$ wynosi $8$ umownych jednostek (kratek). Pomijamy inne źródła pola.',
      hint:
        'Z Karty Wzorów CKE: $B = \\frac{\\mu_0 I}{2\\pi r}$, czyli $B \\propto \\frac{1}{r}$. Skoro $r_2 = 4r_1$, to $B_2 = \\frac{1}{4}B_1$. Zwrot prądu wyznacz z reguły prawej dłoni (kciuk — prąd, zgięte palce — kierunek linii pola).',
      subtasks: [
        {
          num: '8',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Oznacz, w którą stronę płynie prąd w przewodniku $\\mathcal{P}$ (symbol $\\odot$ przed płaszczyznę lub $\\otimes$ za płaszczyznę rysunku), oraz narysuj wektor indukcji magnetycznej $\\vec{B}_2$ w punkcie $P_2$, zachowując odpowiedni kierunek, zwrot i długość (liczbę kratek).',
          officialAnswer:
            'Zwrot prądu wyznaczony regułą prawej dłoni z kierunku $\\vec{B}_1$; wektor $\\vec{B}_2$ w punkcie $P_2$ jest styczny do okręgu o promieniu $r_2$ (taki sam kierunek obiegu linii pola jak $\\vec{B}_1$) i ma długość równą $2$ kratki ($B_2 = \\frac{B_1}{4} = \\frac{8}{4} = 2$ jednostki).',
          solutionSteps: [
            'Zgodnie ze wzorem $B = \\frac{\\mu_0 I}{2\\pi r}$ wartość indukcji magnetycznej wokół prostoliniowego przewodnika jest odwrotnie proporcjonalna do odległości $r$ od przewodnika.',
            'Ponieważ $r_2 = 4r_1$, zachodzi $B_2 = \\frac{r_1}{r_2} B_1 = \\frac{1}{4} \\cdot 8\\text{ jedn.} = 2\\text{ jedn.}$ (2 kratki).',
            'Wektor $\\vec{B}_2$ w punkcie $P_2$ musi być styczny do okręgu o promieniu $r_2$ i mieć zwrot zgodny z kierunkiem obiegu linii pola wyznaczonym przez $\\vec{B}_1$. Zwrot prądu w $\\mathcal{P}$ odczytujemy z reguły prawej dłoni.',
          ],
          ckeKey: [
            '3 pkt — poprawne oznaczenie zwrotu prądu w przewodniku ORAZ narysowanie $\\vec{B}_2$ w $P_2$ o poprawnym kierunku, zwrocie i długości równej $2$ umowne jednostki.',
            '2 pkt — poprawne oznaczenie prądu + poprawny kierunek i zwrot $\\vec{B}_2$ o długości $< 8$ jedn. (różnej od $2$) LUB samo całkowicie poprawne narysowanie $\\vec{B}_2$ o długości $2$ jedn.',
            '1 pkt — samo poprawne oznaczenie zwrotu prądu LUB poprawny kierunek i zwrot $\\vec{B}_2$ o długości mniejszej niż $8$ jedn.',
          ],
        },
      ],
    },
    {
      id: 'cke-2021-czerwiec-z9',
      deptId: 'phys-10',
      topicId: 'pn10-2',
      year: 2021,
      session: 'Czerwiec 2021',
      taskNumber: 'Zadanie 9',
      source: 'CKE Czerwiec 2021 • Zadanie 9',
      title: 'Miedziany pręt z prądem zawieszony w jednorodnym polu magnetycznym',
      maxPoints: 5,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2021-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2021-czerwiec-z9.png',
      figureCaption: 'Poziomy miedziany pręt zawieszony na dwóch sztywnych drutach w jednorodnym polu magnetycznym B (CKE Czerwiec 2021).',
      prompt:
        'Na dwóch przewodzących sztywnych drutach wisi poziomo miedziany pręt o masie $m = 240\\text{ g}$ i długości $l = 120\\text{ cm}$. Do końców obu drutów przyłożono stałe napięcie $U = 6\\text{ V}$. Pręt znajduje się w jednorodnym polu magnetycznym o indukcji $B = 0{,}5\\text{ T}$ skierowanej prostopadle za płaszczyznę rysunku ($\\otimes$). Całkowity opór obwodu wynosi $R = 1{,}5\\,\\Omega$. Przyjmij $g = 9{,}81\\text{ m/s}^2$. Pomiń pole magnetyczne prądów własnych obwodu.',
      hint:
        'Z prawa Ohma $I = \\frac{U}{R}$, siła elektrodynamiczna $F_{ed} = IlB$ (kierunek w dół z reguły lewej dłoni). W równowadze dwie równe siły reakcji drutów równoważą sumę $F_g + F_{ed}$.',
      subtasks: [
        {
          num: '9.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Na rysunku narysuj i oznacz wektory wszystkich sił działających w kierunku pionowym na pręt miedziany w opisanej sytuacji. Zapisz nazwy oznaczonych sił.',
          officialAnswer:
            'W górę (przy obu drutach): dwie siły reakcji drutów $\\vec{F}_r$. W dół: siła grawitacji $\\vec{F}_g$ oraz siła elektrodynamiczna $\\vec{F}_{ed}$.',
          solutionSteps: [
            'Prąd płynie w pręcie od bieguna „$+$” do „$-$” (w lewo na rysunku). Przy polu $\\vec{B}$ skierowanym za płaszczyznę ($\\otimes$), z reguły lewej dłoni siła elektrodynamiczna $\\vec{F}_{ed}$ działa pionowo w dół.',
            'Pionowo w dół działa również siła grawitacji $\\vec{F}_g$ (przyłożona w środku masy pręta).',
            'Pionowo w górę, w punktach zamocowania obu drutów, działają dwie siły reakcji (naciągu) $\\vec{F}_r$ drutów na pręt.',
          ],
          ckeKey: [
            '2 pkt — poprawne narysowanie (kierunek i zwrot), oznaczenie i opisanie dwóch sił reakcji $\\vec{F}_r$, siły grawitacji $\\vec{F}_g$ oraz siły elektrodynamicznej $\\vec{F}_{ed}$.',
            '1 pkt — poprawne narysowanie i opisanie $\\vec{F}_g$ i obu $\\vec{F}_r$, LUB $\\vec{F}_g$ i $\\vec{F}_{ed}$, LUB $\\vec{F}_g$, $\\vec{F}_{ed}$ i tylko jednej $\\vec{F}_r$.',
          ],
        },
        {
          num: '9.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz wartość pionowej składowej siły oddziaływania jednego drutu na miedziany pręt. Pomiń pole magnetyczne pochodzące od prądów w obwodzie.',
          expectedValue: 2.38,
          tolerance: 0.05,
          unit: 'N',
          officialAnswer: '$F_r \\approx 2{,}38\\text{ N}$',
          solutionSteps: [
            'Z warunku równowagi sił w pionie: $2F_r = F_g + F_{ed}$.',
            'Natężenie prądu: $I = \\frac{U}{R} = \\frac{6\\text{ V}}{1{,}5\\,\\Omega} = 4\\text{ A}$.',
            'Siła elektrodynamiczna: $F_{ed} = IlB = 4\\text{ A} \\cdot 1{,}2\\text{ m} \\cdot 0{,}5\\text{ T} = 2{,}4\\text{ N}$.',
            'Siła grawitacji: $F_g = mg = 0{,}24\\text{ kg} \\cdot 9{,}81\\text{ m/s}^2 = 2{,}3544\\text{ N}$.',
            'Siła reakcji jednego drutu: $F_r = \\frac{F_g + F_{ed}}{2} = \\frac{2{,}3544 + 2{,}4}{2}\\text{ N} \\approx 2{,}38\\text{ N}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $F_r$ oraz wynik liczbowy z jednostką: $F_r \\approx 2{,}38\\text{ N}$.',
            '2 pkt — poprawny warunek równowagi wszystkich sił z uwzględnieniem wzorów na $F_{ed}$, $F_g$ oraz $I = U/R$.',
            '1 pkt — samo zapisanie warunku równowagi sił LUB poprawne obliczenie $F_{ed} = 2{,}4\\text{ N}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2021-maj-z5',
      deptId: 'phys-10',
      topicId: 'pn10-2',
      year: 2021,
      session: 'Maj 2021',
      taskNumber: 'Zadanie 5',
      source: 'CKE Maj 2021 • Zadanie 5',
      title: 'Aluminiowa poprzeczka przesuwana po szynach w polu magnetycznym',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2021-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2021-maj-z5.png',
      figureCaption: 'Aluminiowa poprzeczka przesuwana w lewo po równoległych szynach z amperomierzem w polu B (CKE Maj 2021).',
      prompt:
        'Dwa unieruchomione równoległe pręty miedziane umieszczono poziomo w odległości $d = 0{,}05\\text{ m}$, a do ich końców podłączono amperomierz. Całość znajduje się w jednorodnym polu magnetycznym o indukcji $B = 0{,}8\\text{ T}$ skierowanej przed płaszczyznę rysunku ($\\odot$). Położoną na prętach aluminiową poprzeczkę przesuwano w lewo stałą poziomą siłą $\\vec{F}$ ze stałą prędkością $v = 2\\text{ m/s}$. Amperomierz wskazywał $I = 2\\text{ A}$. Całkowity opór obwodu wynosi $R$. Pomijamy tarcie, opór prętów i poprzeczki oraz pole własne obwodu.',
      hint:
        'Z reguły Lenza siła elektrodynamiczna hamuje ruch poprzeczki ($F = F_{ed} = IdB$). Napięcie indukowane na poprzeczce to $\\mathcal{E}_{ind} = vBd = IR$ (lub z bilansu mocy $Fv = I^2 R$).',
      subtasks: [
        {
          num: '5.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Na rysunku zaznacz strzałką, w którą stronę płynie prąd przez amperomierz, oraz narysuj wektor siły elektrodynamicznej $\\vec{F}_{ed}$ działającej na poruszającą się poprzeczkę.',
          officialAnswer:
            'Wektor $\\vec{F}_{ed}$ przyłożony do poprzeczki jest skierowany w prawo (przeciwnie do $\\vec{v}$). Prąd przez amperomierz płynie zgodnie z regułą Lenza (przeciwdziałając zmianie strumienia pola $\\vec{B}$ przez obwód — porównaj ze schematem w kluczu PDF).',
          solutionSteps: [
            'Zgodnie z regułą Lenza prąd indukcyjny przeciwdziała przyczynie swojego powstawania (ruchowi poprzeczki), dlatego siła elektrodynamiczna $\\vec{F}_{ed}$ hamuje poprzeczkę — ma zwrot w prawo (przeciwnie do $\\vec{v}$).',
            'Z reguły lewej dłoni (dla $\\vec{B}$ przed płaszczyznę $\\odot$ i $\\vec{F}_{ed}$ w prawo) prąd w poprzeczce płynie w dół (albo w górę — zależnie od tego, z której strony jest amperomierz; na schemacie CKE wyznacza to jednoznacznie zwrot prądu przez amperomierz).',
          ],
          ckeKey: [
            '2 pkt — prawidłowe zaznaczenie kierunku przepływu prądu przez amperomierz oraz prawidłowe narysowanie wektora $\\vec{F}_{ed}$ przyłożonego do poprzeczki.',
            '1 pkt — prawidłowe wykonanie jednego z powyższych dwóch poleceń.',
          ],
        },
        {
          num: '5.2',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Podczas ruchu poprzeczki działają na nią poziomo dwie siły: $\\vec{F}$ oraz $\\vec{F}_{ed}$. Oblicz wartość poziomej siły zewnętrznej $\\vec{F}$.',
          expectedValue: 0.08,
          tolerance: 0.005,
          unit: 'N',
          officialAnswer: '$F = 0{,}08\\text{ N}$',
          solutionSteps: [
            'Poprzeczka porusza się ruchem jednostajnym ($a = 0$), więc z I zasady dynamiki siły równoważą się: $F = F_{ed}$.',
            'Korzystamy ze wzoru na siłę elektrodynamiczną: $F_{ed} = IdB$.',
            'Podstawiamy dane: $F = 2\\text{ A} \\cdot 0{,}05\\text{ m} \\cdot 0{,}8\\text{ T} = 0{,}08\\text{ N}$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia wartości siły zewnętrznej oraz wynik z jednostką: $F = 0{,}08\\text{ N}$.',
            '1 pkt — zapisanie $F = F_{ed}$ i $F_{ed} = IdB$, LUB obliczenie $F_{ed} = 0{,}08\\text{ N}$ bez powołania się na równowagę sił, LUB sam wynik $0{,}08\\text{ N}$.',
          ],
        },
        {
          num: '5.3',
          maxPoints: 3,
          type: 'numeric',
          prompt: 'Oblicz całkowity opór elektryczny $R$ obwodu.',
          expectedValue: 0.04,
          tolerance: 0.002,
          unit: 'Ω',
          officialAnswer: '$R = 0{,}04\\,\\Omega$',
          solutionSteps: [
            'Z prawa Faradaya (lub pracy siły Lorentza) napięcie indukowane na końcach poprzeczki wynosi $U_{ind} = \\left|\\frac{\\Delta\\Phi_B}{\\Delta t}\\right| = \\frac{B d \\Delta x}{\\Delta t} = vBd$.',
            'Z prawa Ohma dla obwodu: $U_{ind} = IR \\Rightarrow R = \\frac{vBd}{I}$.',
            'Podstawiamy dane: $R = \\frac{2\\text{ m/s} \\cdot 0{,}8\\text{ T} \\cdot 0{,}05\\text{ m}}{2\\text{ A}} = 0{,}04\\,\\Omega$.',
            '(Sposób alternatywny — ZZE: $P_{mech} = P_{el} \\Rightarrow Fv = I^2 R \\Rightarrow R = \\frac{0{,}08\\cdot 2}{2^2} = 0{,}04\\,\\Omega$.)',
          ],
          ckeKey: [
            '3 pkt — prawidłowa metoda obliczenia całkowitego oporu obwodu oraz wynik z jednostką: $R = 0{,}04\\,\\Omega$.',
            '2 pkt — wyznaczenie/zapisanie $U_{ind} = vBd$ i zastosowanie $U_{ind} = IR$ (lub w metodzie ZZE: $Fv = I^2 R$ z podstawieniem $F = IdB$).',
            '1 pkt — samo wyznaczenie/zapisanie $U_{ind} = vBd$ LUB samo zapisanie $\\mathcal{E}_{ind} = IR$ (lub $P_{mech} = P_{el}$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2026-styczen-probna-z9',
      deptId: 'phys-10',
      topicId: 'pn10-3',
      year: 2026,
      session: 'Styczeń 2026 (Próbna CKE)',
      taskNumber: 'Zadanie 9',
      source: 'CKE Styczeń 2026 (Próbna) • Zadanie 9',
      title: 'Średnia SEM indukcji w obracającej się kwadratowej ramce',
      maxPoints: 4,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2026-styczen-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-styczen-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-styczen-probna-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Kwadratową ramkę o polu powierzchni $S = 0{,}01\\text{ m}^2$ z cienkiego drutu miedzianego umieszczono początkowo w płaszczyźnie prostopadłej do linii jednorodnego pola magnetycznego o indukcji $B = 1{,}0\\text{ mT}$ ($\\alpha = 0^\\circ$). Ramkę wprawiono w ruch obrotowy ze stałą prędkością kątową $\\omega = 20\\text{ rad/s}$. Gdy ramka obracała się od $\\alpha = 0^\\circ$ do $\\alpha = 2^\\circ$, średnia wartość SEM indukcji wynosiła $\\mathcal{E}_1$. Gdy obracała się od $\\alpha = 43^\\circ$ do $\\alpha = 45^\\circ$, średnia wartość SEM wynosiła $\\mathcal{E}_2$.',
      hint:
        'Strumień magnetyczny $\\Phi = BS\\cos\\alpha$. Szybkość zmiany strumienia (wartość SEM) to $\\mathcal{E} = BS\\omega\\sin\\alpha$ albo bezpośrednio z prawa Faradaya $|\\mathcal{E}| = \\frac{|\\Delta\\Phi|}{\\Delta t}$ przy $\\Delta t = \\frac{\\Delta\\alpha}{\\omega}$ (kąt w radianach!).',
      subtasks: [
        {
          num: '9.1',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Dokończ zdanie (wybierz odpowiedź A/B/C i uzasadnienie 1./2./3.): Relacja między SEM indukującymi się podczas obrotu o kąt $\\Delta\\alpha = 2^\\circ$ w obu sytuacjach jest następująca:',
          options: [
            'A1: $\\mathcal{E}_1 = \\mathcal{E}_2$, ponieważ w obu sytuacjach kąt zmienił się o tę samą wartość $\\Delta\\alpha = 2^\\circ$.',
            'B3: $\\mathcal{E}_1 > \\mathcal{E}_2$, ponieważ strumień indukcji pola magnetycznego jest większy dla $\\alpha \\in [0^\\circ, 2^\\circ]$.',
            'C2: $\\mathcal{E}_1 < \\mathcal{E}_2$, ponieważ zmiana strumienia indukcji pola magnetycznego jest większa dla $\\alpha \\in [43^\\circ, 45^\\circ]$.',
            'C3: $\\mathcal{E}_1 < \\mathcal{E}_2$, ponieważ strumień indukcji pola magnetycznego jest większy dla $\\alpha \\in [0^\\circ, 2^\\circ]$.',
          ],
          correctIndex: 2,
          officialAnswer: 'C2',
          solutionSteps: [
            'W obu przedziałach czas obrotu $\\Delta t = \\frac{\\Delta\\alpha}{\\omega}$ jest jednakowy.',
            'Zmiana strumienia wynosi $|\\Delta\\Phi| = BS |\\cos\\alpha_2 - \\cos\\alpha_1|$. Dla $0^\\circ \\to 2^\\circ$: $|\\cos 2^\\circ - \\cos 0^\\circ| \\approx 0{,}0006$; dla $43^\\circ \\to 45^\\circ$: $|\\cos 45^\\circ - \\cos 43^\\circ| \\approx 0{,}024$.',
            'Większa zmiana strumienia w tym samym czasie oznacza większą średnią SEM: $\\mathcal{E}_1 < \\mathcal{E}_2$ (**C2**).',
          ],
          ckeKey: ['1 pkt — odpowiedź poprawna: C2.'],
        },
        {
          num: '9.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz $\\mathcal{E}_2$. Zapisz obliczenia. *(Wskazówka: $\\pi\\text{ rad} = 180^\\circ$. Wpisz wynik w miliwoltach $\\text{mV} = 10^{-3}\\text{ V}$.)*',
          expectedValue: 0.14,
          tolerance: 0.01,
          unit: 'mV',
          officialAnswer: '$\\mathcal{E}_2 \\approx 0{,}14 \\cdot 10^{-3}\\text{ V} = 0{,}14\\text{ mV}$',
          solutionSteps: [
            'Sposób 1 (z prawa Faradaya): $\\Phi_1 = BS\\cos 43^\\circ \\approx 0{,}731\\cdot 10^{-5}\\text{ Wb}$, $\\Phi_2 = BS\\cos 45^\\circ \\approx 0{,}707\\cdot 10^{-5}\\text{ Wb}$.',
            'Czas obrotu o $\\Delta\\alpha = 2^\\circ = \\frac{2\\pi}{180}\\text{ rad}$: $\\Delta t = \\frac{\\Delta\\alpha}{\\omega} = \\frac{2\\pi/180}{20}\\text{ s} \\approx 1{,}745\\cdot 10^{-3}\\text{ s}$.',
            '$|\\mathcal{E}_2| = \\frac{|\\Phi_2 - \\Phi_1|}{\\Delta t} = \\frac{|0{,}707 - 0{,}731|\\cdot 10^{-5}}{1{,}745\\cdot 10^{-3}}\\text{ V} \\approx 0{,}14\\cdot 10^{-3}\\text{ V} = 0{,}14\\text{ mV}$.',
            'Sposób 2 (ze wzoru prądnicy dla kąta pośredniego $44^\\circ$): $\\mathcal{E}_2 \\approx BS\\omega\\sin 44^\\circ = 10^{-3}\\cdot 10^{-2}\\cdot 20\\cdot 0{,}695 \\approx 0{,}139\\text{ mV} \\approx 0{,}14\\text{ mV}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia średniej SEM oraz prawidłowy wynik liczbowy z jednostką: $\\mathcal{E}_2 \\approx 0{,}14\\cdot 10^{-3}\\text{ V}$.',
            '2 pkt — zastosowanie $\\mathcal{E} = BS\\omega\\sin\\alpha$ dla kąta pośredniego $44^\\circ$ (lub obu skrajnych), LUB pełne zapisanie prawa Faradaya $|\\mathcal{E}_2| = \\frac{|BS\\cos 45^\\circ - BS\\cos 43^\\circ|}{\\Delta t}$ wraz z $\\Delta\\alpha = \\omega\\Delta t$.',
            '1 pkt — zastosowanie wzoru $\\mathcal{E} = BS\\omega\\sin\\alpha$ dla jednego ze skrajnych kątów LUB zapisanie prawa Faradaya z wzorem na strumień albo z $\\Delta\\alpha = \\omega\\Delta t$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2023-czerwiec-z5',
      deptId: 'phys-10',
      topicId: 'pn10-3',
      year: 2023,
      session: 'Czerwiec 2023',
      taskNumber: 'Zadanie 5',
      source: 'CKE Czerwiec 2023 • Zadanie 5',
      title: 'Poprzeczka na szynach z dwoma równoległymi opornikami w polu magnetycznym',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2023-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2023-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2023-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2023-czerwiec-z5.png',
      figureCaption: 'Poprzeczka poruszająca się w prawo między dwoma opornikami R₁ i R₂ w polu magnetycznym B (CKE Czerwiec 2023).',
      prompt:
        'Dwa miedziane pręty ułożono równolegle w odległości $d = 0{,}4\\text{ m}$, a do obu ich końców podłączono oporniki $R_1 = 3\\,\\Omega$ oraz $R_2 = 6\\,\\Omega$. Na prętach położono miedzianą poprzeczkę (jej końce wystają poza pręty), a całość umieszczono w jednorodnym polu magnetycznym $B = 0{,}2\\text{ T}$ skierowanym prostopadle za płaszczyznę rysunku ($\\otimes$). Pod wpływem poziomej siły $\\vec{F}$ poprzeczka poruszała się w prawo i po pewnym czasie osiągnęła stałą prędkość $v = 1{,}5\\text{ m/s}$. Pomijamy tarcie, opór prętów i poprzeczki oraz pole własne prądu.',
      hint:
        'Poruszająca się poprzeczka jest źródłem SEM $U_{ind} = vBd$ zasilającym równolegle połączone oporniki $R_1$ i $R_2$. Moc całkowita to $P_c = \\frac{U_{ind}^2}{R_1} + \\frac{U_{ind}^2}{R_2}$.',
      subtasks: [
        {
          num: '5.1',
          maxPoints: 1,
          type: 'open',
          prompt:
            'Wyjaśnij, dlaczego mimo działania siły $\\vec{F}$ poprzeczka po pewnym czasie poruszała się ze stałą prędkością.',
          officialAnswer:
            'W poruszającej się poprzeczce indukuje się prąd elektryczny, wskutek czego działa na nią siła elektrodynamiczna o zwrocie przeciwnym do $\\vec{F}$ (zgodnie z regułą Lenza). Gdy prędkość rośnie, rośnie $I$ i $F_{ed}$, aż siła elektrodynamiczna zrównoważy siłę zewnętrzną $\\vec{F}$ — odtąd ruch jest jednostajny.',
          solutionSteps: [
            'Ruch poprzeczki w polu magnetycznym wywołuje (na skutek działania siły Lorentza na swobodne elektrony) przepływ prądu indukcyjnego w obwodzie.',
            'Na poprzeczkę z prądem działa w polu magnetycznym siła elektrodynamiczna $\\vec{F}_{ed}$ o zwrocie przeciwnym do siły zewnętrznej $\\vec{F}$ (zgodnie z regułą Lenza).',
            'Gdy wartość $F_{ed}$ zrówna się z wartością siły zewnętrznej $F$, siła wypadkowa wynosi zero i poprzeczka porusza się dalej ze stałą prędkością.',
          ],
          ckeKey: [
            '1 pkt — stwierdzenie o powstaniu siły elektrodynamicznej działającej na poprzeczkę oraz stwierdzenie o równoważeniu się siły zewnętrznej i siły elektrodynamicznej.',
          ],
        },
        {
          num: '5.2',
          maxPoints: 2,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych stwierdzeń (P – prawdziwe, F – fałszywe).',
          statements: [
            {
              text: 'Podczas ruchu poprzeczki na jednym z jej wystających końców gromadzą się ładunki ujemne, a na drugim wystającym końcu – dodatnie.',
              answer: 'P',
            },
            {
              text: 'Natężenia prądów płynących przez oporniki $R_1$ i $R_2$ zależą od wartości indukcji pola magnetycznego, w którym znajduje się cały układ.',
              answer: 'P',
            },
            {
              text: 'Natężenia prądów płynących przez oporniki $R_1$ i $R_2$ zależą od wartości prędkości, z jaką porusza się poprzeczka.',
              answer: 'P',
            },
          ],
          officialAnswer: '1. P, 2. P, 3. P',
          solutionSteps: [
            '1. **Prawda**: Siła Lorentza przesuwa swobodne elektrony wzdłuż całej poprzeczki, powodując rozdzielenie ładunków także na jej wystających końcach.',
            '2. **Prawda**: $U_{ind} = vBd$, więc $I_1 = \\frac{vBd}{R_1}$ i $I_2 = \\frac{vBd}{R_2}$ są wprost proporcjonalne do $B$.',
            '3. **Prawda**: Z tych samych wzorów natężenia prądów są wprost proporcjonalne do prędkości $v$.',
          ],
          ckeKey: [
            '2 pkt — poprawne zaznaczenia w trzech zdaniach (P, P, P).',
            '1 pkt — poprawne zaznaczenia w dwóch zdaniach.',
          ],
        },
        {
          num: '5.3',
          maxPoints: 1,
          type: 'open',
          prompt:
            'Zaznacz strzałkami, w którą stronę płynie prąd przez każdy z oporników ($R_1$, $R_2$) oraz przez poprzeczkę.',
          officialAnswer:
            'Przez poprzeczkę prąd płynie w górę, natomiast przez oba oporniki $R_1$ (po lewej) oraz $R_2$ (po prawej) prąd płynie w dół.',
          solutionSteps: [
            'Z reguły Lenza siła elektrodynamiczna $\\vec{F}_{ed}$ musi działać w lewo (hamując ruch w prawo).',
            'Z reguły lewej dłoni dla $\\vec{B}$ skierowanego za płaszczyznę ($\\otimes$) i $\\vec{F}_{ed}$ w lewo wynika, że prąd w poprzeczce płynie w górę.',
            'Z I prawa Kirchhoffa w górnym węźle prąd z poprzeczki rozdziela się w lewo i w prawo, płynąc przez oba oporniki $R_1$ i $R_2$ w dół.',
          ],
          ckeKey: [
            '1 pkt — poprawne oznaczenie strzałkami zwrotu przepływu prądu przez oba oporniki (w dół) oraz przez poprzeczkę (w górę).',
          ],
        },
        {
          num: '5.4',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz moc elektryczną wydzielaną w całym obwodzie podczas ruchu poprzeczki z prędkością $v$. *(Wpisz wynik w miliwatach $\\text{mW} = 10^{-3}\\text{ W}$.)*',
          expectedValue: 7.2,
          tolerance: 0.2,
          unit: 'mW',
          officialAnswer: '$P_c = 7{,}2 \\cdot 10^{-3}\\text{ W} = 7{,}2\\text{ mW}$',
          solutionSteps: [
            'Napięcie indukowane na końcach poprzeczki: $U_{ind} = vBd = 1{,}5\\text{ m/s} \\cdot 0{,}2\\text{ T} \\cdot 0{,}4\\text{ m} = 0{,}12\\text{ V}$.',
            'Napięcie na obu opornikach jest równe $U_{ind}$, więc moc całkowita: $P_c = P_1 + P_2 = \\frac{U_{ind}^2}{R_1} + \\frac{U_{ind}^2}{R_2}$.',
            '$P_c = (0{,}12\\text{ V})^2 \\cdot \\left(\\frac{1}{3\\,\\Omega} + \\frac{1}{6\\,\\Omega}\\right) = 0{,}0144 \\cdot 0{,}5\\text{ W} = 7{,}2\\cdot 10^{-3}\\text{ W} = 7{,}2\\text{ mW}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia mocy całkowitej oraz wynik z jednostką: $P_c = 7{,}2\\cdot 10^{-3}\\text{ W}$.',
            '2 pkt — zapisanie $P_c = P_1 + P_2$ z użyciem $P = U^2/R$ oraz wzoru $U_{ind} = vBd$.',
            '1 pkt — zapisanie $P_c = P_1 + P_2$ wraz z samym wzorem $P = U^2/R$ LUB samym wzorem $U_{ind} = vBd$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2020-czerwiec-z5',
      deptId: 'phys-10',
      topicId: 'pn10-3',
      year: 2020,
      session: 'Czerwiec 2020',
      taskNumber: 'Zadanie 5',
      source: 'CKE Czerwiec 2020 • Zadanie 5',
      title: 'Pierścień aluminiowy przy zwojnicy — reguła Lenza',
      maxPoints: 3,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2020-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2020-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2020-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2020-czerwiec-z5.png',
      figureCaption: 'Aluminiowy pierścień zawieszony na nitce w pobliżu zwojnicy z rdzeniem ferromagnetycznym i opornikiem suwakowym (CKE Czerwiec 2020).',
      prompt:
        'Lekki aluminiowy pierścień zawieszono na nitce w pobliżu zwojnicy z rdzeniem ferromagnetycznym, podłączonej do źródła stałego napięcia i opornika suwakowego. Gdy w obwodzie płynął prąd stały, pierścień wisiał pionowo. Następnie suwak opornika przesuwano w różne strony i obserwowano zachowanie się pierścienia. *(Bliżej patrzącego jest część pierścienia narysowana grubszą linią.)*',
      hint:
        'Przesunięcie suwaka w stronę zmniejszenia oporu zwiększa natężenie prądu w zwojnicy, a tym samym indukcję $B$ pola magnetycznego. Z reguły Lenza pierścień oddala się (jest odpychany), gdy strumień pola rośnie, i jest przyciągany, gdy strumień maleje.',
      subtasks: [
        {
          num: '5a',
          maxPoints: 2,
          type: 'choice',
          prompt:
            'Uzupełnij oba zdania: 1. Gdy suwak opornika jest przesuwany w lewo według rysunku (w stronę źródła napięcia), to indukcja pola magnetycznego zwojnicy *(rośnie / maleje / pozostaje stała)*. 2. Jeżeli indukcja pola magnetycznego zwojnicy rośnie, to pierścień *(jest przyciągany / jest odpychany / nie jest ani przyciągany, ani odpychany)* przez zwojnicę.',
          options: [
            '1. rośnie; 2. jest odpychany',
            '1. rośnie; 2. jest przyciągany',
            '1. maleje; 2. jest odpychany',
            '1. maleje; 2. jest przyciągany',
          ],
          correctIndex: 0,
          officialAnswer: '1. rośnie; 2. jest odpychany',
          solutionSteps: [
            '1. Przesunięcie suwaka w lewo skraca aktywną długość drutu oporowego w obwodzie, więc maleje opór całkowity $R$, rośnie natężenie prądu $I$, a tym samym **rośnie** indukcja pola magnetycznego zwojnicy.',
            '2. Gdy indukcja (i strumień przenikający pierścień) rośnie, zgodnie z regułą Lenza prąd indukowany w pierścieniu wytwarza pole zwrócone przeciwnie do pola zwojnicy (zwrócenie jednoimiennymi biegunami) — pierścień **jest odpychany**.',
          ],
          ckeKey: [
            '2 pkt — poprawne podkreślenia w obu zdaniach (1. rośnie, 2. jest odpychany).',
            '1 pkt — poprawne podkreślenie w jednym zdaniu.',
          ],
        },
        {
          num: '5b',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Zaznacz poprawne dokończenie zdania: W sytuacji, gdy pierścień jest przyciągany przez zwojnicę, to prąd w pierścieniu płynie tak, jak przedstawiono na rysunku (patrz ilustracja w zadaniu):',
          options: [
            'A. (prąd w przedniej części pierścienia zgodny z prądem w przedniej części zwojów zwojnicy)',
            'B. (prąd w przeciwną stronę niż na rysunku A)',
            'C. ($I = 0$ — brak prądu w pierścieniu)',
          ],
          correctIndex: 0,
          officialAnswer: 'A',
          solutionSteps: [
            'Pierścień jest przyciągany przez zwojnicę, gdy pole magnetyczne zwojnicy maleje.',
            'Zgodnie z regułą Lenza prąd indukowany w pierścieniu podtrzymuje malejący strumień, czyli płynie w tę samą stronę co prąd w zwojnicy (odpowiedź **A**).',
          ],
          ckeKey: ['1 pkt — poprawna odpowiedź: A.'],
        },
      ],
    },
    {
      id: 'cke-2024-grudzien-probna-z6',
      deptId: 'phys-10',
      topicId: 'pn10-4',
      year: 2024,
      session: 'Grudzień 2024 (Próbna CKE)',
      taskNumber: 'Zadanie 6',
      source: 'CKE Grudzień 2024 (Próbna) • Zadanie 6',
      title: 'Prądnica prądu przemiennego — biegunowość, wykres I(t) i zmiana ω',
      maxPoints: 8,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2024-grudzien-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2024-grudzien-probna-z6.png',
      figureCaption: 'Schemat obwodu z prądnicą oraz położenie obracającej się ramki ABCD w chwili t = 0 s (CKE Grudzień 2024).',
      prompt:
        'Prostokątna ramka $ABCD$ prądnicy obraca się w jednorodnym polu magnetycznym $\\vec{B}$ ze stałą prędkością kątową $\\omega = 100\\pi\\text{ rad/s}$. Na zaciskach $X$ i $Y$ wytwarzane jest napięcie sinusoidalne $U(t) = U_{\\max}\\sin(\\omega t + \\phi_0)$ o wartości skutecznej $U_{sk} = 24\\text{ V}$. Do zacisków podłączono opornik $R = 10\\,\\Omega$. W chwili $t = 0\\text{ s}$ płaszczyzna ramki jest równoległa do linii pola $\\vec{B}$ (wektor prędkości $\\vec{v}$ boku $AB$ jest prostopadły do $\\vec{B}$). Pomijamy pole magnetyczne prądu w ramce.',
      hint:
        'Z Karty Wzorów CKE: $U_{\\max} = \\sqrt{2}\\,U_{sk}$, $T = \\frac{2\\pi}{\\omega}$ oraz amplituda SEM prądnicy $U_{\\max} = NBS\\omega \\propto \\omega$.',
      subtasks: [
        {
          num: '6.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Na rysunku 2. przy boku $AB$ narysuj strzałkę pokazującą kierunek prądu w chwili $t = 0\\text{ s}$. Na rysunku 1. przy zaciskach $X$ i $Y$ wpisz znaki („$+$” oraz „$-$”) biegunowości źródła dla obwodu zewnętrznego w chwili $t = 0\\text{ s}$.',
          officialAnswer:
            'Strzałka prądu przy boku $AB$: od $A$ do $B$ ($\\overrightarrow{AB}$). Biegunowość zacisków w chwili $t = 0\\text{ s}$: $+X$ oraz $-Y$.',
          solutionSteps: [
            'Stosujemy regułę lewej dłoni dla ładunków dodatnich (lub regułę Lenza) w poruszającym się boku $AB$ ramki: prąd płynie od $A$ do $B$ (a dalej przez $C$, $D$ do zacisku $X$).',
            'Wewnątrz źródła prąd płynie od bieguna ujemnego do dodatniego, więc prąd wypływa z zacisku $X$ do obwodu zewnętrznego i wraca do zacisku $Y$: stąd $+X$ oraz $-Y$.',
          ],
          ckeKey: [
            '2 pkt — poprawne narysowanie strzałki $\\overrightarrow{AB}$ oraz poprawne oznaczenie biegunowości ($+X$, $-Y$).',
            '1 pkt — poprawna strzałka $\\overrightarrow{AB}$, LUB błędna strzałka $\\overrightarrow{BA}$ z konsekwentną biegunowością ($-X$, $+Y$).',
          ],
        },
        {
          num: '6.2',
          maxPoints: 4,
          type: 'open',
          prompt:
            'Ustal i oblicz: amplitudę $I_{\\max}$ natężenia prądu, okres $T$ zmian natężenia oraz natężenie prądu w chwili $t = 0\\text{ s}$ (równoważnie fazę początkową $\\phi_0$). Następnie naszkicuj wykres $I(t)$ dla $t \\in [0; 0{,}04\\text{ s}]$, przyjmując, że $I(0) > 0$.',
          officialAnswer:
            '$I_{\\max} \\approx 3{,}4\\text{ A}$, $T = 0{,}02\\text{ s}$, $I(0) = I_{\\max}$ ($\\phi_0 = \\frac{\\pi}{2}$); wykres kosinusoidy $I(t) = 3{,}4\\cos(100\\pi t)\\text{ A}$ obejmujący 2 pełne okresy.',
          solutionSteps: [
            'Amplituda napięcia i natężenia: $U_{\\max} = \\sqrt{2}\\,U_{sk} = \\sqrt{2}\\cdot 24\\text{ V} \\approx 33{,}9\\text{ V}$, skąd $I_{\\max} = \\frac{U_{\\max}}{R} \\approx \\frac{33{,}9\\text{ V}}{10\\,\\Omega} \\approx 3{,}4\\text{ A}$.',
            'Okres zmian prądu: $T = \\frac{2\\pi}{\\omega} = \\frac{2\\pi}{100\\pi\\text{ rad/s}} = 0{,}02\\text{ s}$.',
            'W chwili $t = 0\\text{ s}$ płaszczyzna ramki jest równoległa do linii pola $\\vec{B}$ ($\\vec{v} \\perp \\vec{B}$, kąt między normalną $\\vec{S}$ i $\\vec{B}$ wynosi $90^\\circ$), więc szybkość zmiany strumienia i natężenie prądu są maksymalne: $I(0) = I_{\\max} \\approx 3{,}4\\text{ A}$ ($\\phi_0 = \\frac{\\pi}{2}$).',
            'Wykres ma kształt kosinusoidy: maksima $+3{,}4\\text{ A}$ dla $t = 0; 0{,}02; 0{,}04\\text{ s}$, minima $-3{,}4\\text{ A}$ dla $t = 0{,}01; 0{,}03\\text{ s}$, zera dla $t = 0{,}005; 0{,}015; 0{,}025; 0{,}035\\text{ s}$.',
          ],
          ckeKey: [
            '4 pkt — poprawne ustalenie $I_{\\max} \\approx 3{,}4\\text{ A}$, $T = 0{,}02\\text{ s}$, $I(0) = I_{\\max}$ oraz poprawny sinusoidalny wykres $I(t)$.',
            '3 pkt — poprawne ustalenie trzech wielkości bez wykresu LUB poprawne $T$ i jednej z pozostałych wielkości + konsekwentny wykres.',
            '2 pkt — poprawne ustalenie dwóch wielkości LUB poprawne $T$ + konsekwentny wykres.',
            '1 pkt — poprawne ustalenie jednej wielkości ($I_{\\max}$, $T$ albo $I(0)$).',
          ],
        },
        {
          num: '6.3',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Prędkość kątową ramki prądnicy zwiększono do $\\tilde{\\omega} = 120\\pi\\text{ rad/s}$. Oblicz napięcie skuteczne $\\tilde{U}_{sk}$ na zaciskach $X, Y$ prądnicy po tej zmianie.',
          expectedValue: 28.8,
          tolerance: 0.2,
          unit: 'V',
          officialAnswer: '$\\tilde{U}_{sk} = 28{,}8\\text{ V}$',
          solutionSteps: [
            'Amplituda SEM prądnicy (i wartość skuteczna) jest wprost proporcjonalna do prędkości kątowej: $U_{\\max} = NBS\\omega \\Rightarrow \\frac{\\tilde{U}_{sk}}{U_{sk}} = \\frac{\\tilde{\\omega}}{\\omega}$.',
            'Podstawiamy dane: $\\tilde{U}_{sk} = \\frac{120\\pi}{100\\pi} \\cdot 24\\text{ V} = 1{,}2 \\cdot 24\\text{ V} = 28{,}8\\text{ V}$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia $\\tilde{U}_{sk}$ oraz wynik z jednostką: $28{,}8\\text{ V}$.',
            '1 pkt — zapisanie $U_{\\max} = NBS\\omega$ i $\\tilde{U}_{\\max} = NBS\\tilde{\\omega}$ LUB proporcji $\\frac{\\tilde{U}_{sk}}{U_{sk}} = \\frac{\\tilde{\\omega}}{\\omega}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2022-maj-z8',
      deptId: 'phys-10',
      topicId: 'pn10-4',
      year: 2022,
      session: 'Maj 2022',
      taskNumber: 'Zadanie 8',
      source: 'CKE Maj 2022 • Zadanie 8',
      title: 'Częstotliwość i moc średnia prądu przemiennego na oporniku',
      maxPoints: 3,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2022-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2022-maj-z8.png',
      figureCaption: 'Schemat obwodu prądu przemiennego z prądnicą i opornikiem R (CKE Maj 2022).',
      prompt:
        'Prądnica wytwarza napięcie przemienne $U$, którego zależność od czasu $t$ dana jest wzorem $U(t) = 7{,}50\\text{ V} \\cdot \\sin\\left(10{,}0\\text{ s}^{-1} \\cdot t\\right)$. Do zacisków prądnicy podłączono opornik o oporze elektrycznym $R = 4{,}00\\,\\Omega$.',
      hint:
        'Z porównania z $U(t) = U_{\\max}\\sin(2\\pi f t)$ odczytaj $U_{\\max} = 7{,}50\\text{ V}$ oraz $\\omega = 2\\pi f = 10{,}0\\text{ s}^{-1}$. Moc średnia to $P_{\\text{śr}} = \\frac{U_{sk}^2}{R} = \\frac{U_{\\max}^2}{2R}$.',
      subtasks: [
        {
          num: '8.1',
          maxPoints: 1,
          type: 'numeric',
          prompt:
            'Oblicz częstotliwość zmian natężenia prądu w opisanym obwodzie (w zaokrągleniu do trzech cyfr znaczących).',
          expectedValue: 1.59,
          tolerance: 0.02,
          unit: 'Hz',
          officialAnswer: '$f = 1{,}59\\text{ Hz}$',
          solutionSteps: [
            'Z równania $U(t) = U_{\\max}\\sin(\\omega t)$ mamy $\\omega = 2\\pi f = 10{,}0\\text{ s}^{-1}$.',
            'Stąd $f = \\frac{10{,}0}{2\\pi}\\text{ Hz} \\approx 1{,}59\\text{ Hz}$.',
          ],
          ckeKey: ['1 pkt — wpisanie prawidłowej częstotliwości: $1{,}59\\text{ Hz}$.'],
        },
        {
          num: '8.2',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Oblicz średnią moc prądu przemiennego wydzielaną na oporniku w czasie jednego okresu zmian napięcia wytwarzanego przez prądnicę.',
          expectedValue: 7.03,
          tolerance: 0.05,
          unit: 'W',
          officialAnswer: '$P_{\\text{śr}} \\approx 7{,}03\\text{ W}$',
          solutionSteps: [
            'Amplituda napięcia wynosi $U_{\\max} = 7{,}50\\text{ V}$, a napięcie skuteczne $U_{sk} = \\frac{U_{\\max}}{\\sqrt{2}} \\approx 5{,}303\\text{ V}$.',
            'Średnia moc rozproszona na oporniku: $P_{\\text{śr}} = \\frac{U_{\\max}^2}{2R} = \\frac{(7{,}50\\text{ V})^2}{2 \\cdot 4{,}00\\,\\Omega} = \\frac{56{,}25}{8}\\text{ W} \\approx 7{,}03\\text{ W}$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia mocy średniej oraz wynik z jednostką: $7{,}03\\text{ W}$.',
            '1 pkt — wyznaczenie $U_{\\max}$ (lub $U_{sk}$) oraz zastosowanie poprawnego wzoru na moc średnią ($\\frac{U_{\\max}^2}{2R}$, $\\frac{U_{sk}^2}{R}$ lub $U_{sk} I_{sk}$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2019-czerwiec-z7',
      deptId: 'phys-10',
      topicId: 'pn10-4',
      year: 2019,
      session: 'Czerwiec 2019',
      taskNumber: 'Zadanie 7',
      source: 'CKE Czerwiec 2019 • Zadanie 7',
      title: 'Transformator idealny i prostownik jednopołówkowy z diodą',
      maxPoints: 8,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2019-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2019-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2019-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Uzwojenie pierwotne transformatora ma $n_1 = 1500$ zwojów, a uzwojenie wtórne $n_2 = 120$ zwojów. Uzwojenie pierwotne podłączono do źródła napięcia sinusoidalnie zmiennego o wartości skutecznej $U_{1sk} = 230\\text{ V}$ i częstotliwości $f = 50\\text{ Hz}$. Do uzwojenia wtórnego podłączono opornik. Przyjmij, że energia jest przekazywana między uzwojeniami bez strat.',
      hint:
        'Dla transformatora idealnego: $\\frac{U_1}{U_2} = \\frac{n_1}{n_2} = \\frac{I_2}{I_1}$, $U_{\\max} = \\sqrt{2}\\,U_{sk}$, $T = \\frac{1}{f}$. Transformator działa wyłącznie dla prądu zmiennego (zmiennego strumienia magnetycznego).',
      subtasks: [
        {
          num: '7.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Wykaż, że maksymalna wartość napięcia chwilowego na uzwojeniu wtórnym wynosi około $26\\text{ V}$.',
          officialAnswer: '$U_{2sk} = 18{,}4\\text{ V}$, $U_{2\\max} = \\sqrt{2}\\cdot 18{,}4\\text{ V} \\approx 26\\text{ V}$',
          solutionSteps: [
            'Z przekładni transformatora idealnego: $\\frac{U_{1sk}}{U_{2sk}} = \\frac{n_1}{n_2} \\Rightarrow U_{2sk} = 230\\text{ V} \\cdot \\frac{120}{1500} = 18{,}4\\text{ V}$.',
            'Maksymalna wartość napięcia chwilowego: $U_{2\\max} = \\sqrt{2}\\,U_{2sk} = \\sqrt{2} \\cdot 18{,}4\\text{ V} \\approx 26{,}0\\text{ V}$.',
          ],
          ckeKey: [
            '2 pkt — prawidłowa metoda wyznaczenia amplitudy napięcia na uzwojeniu wtórnym oraz wynik liczbowy z jednostką ($\\approx 26\\text{ V}$).',
            '1 pkt — prawidłowe zastosowanie równania transformatora i obliczenie $U_{2sk} = 18{,}4\\text{ V}$.',
          ],
        },
        {
          num: '7.2',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Oblicz natężenie skuteczne prądu płynącego przez opornik, jeżeli natężenie skuteczne prądu płynącego w uzwojeniu pierwotnym wynosi $I_{1sk} = 0{,}15\\text{ A}$.',
          expectedValue: 1.88,
          tolerance: 0.05,
          unit: 'A',
          officialAnswer: '$I_{2sk} = 1{,}875\\text{ A} \\approx 1{,}9\\text{ A}$',
          solutionSteps: [
            'Dla transformatora idealnego moc na obu uzwojeniach jest równa: $P_1 = P_2 \\Rightarrow I_{1sk} U_{1sk} = I_{2sk} U_{2sk}$.',
            'Łącząc z przekładnią napięciową: $\\frac{I_{2sk}}{I_{1sk}} = \\frac{n_1}{n_2} = \\frac{1500}{120} = 12{,}5$.',
            'Stąd $I_{2sk} = 12{,}5 \\cdot 0{,}15\\text{ A} = 1{,}875\\text{ A} \\approx 1{,}9\\text{ A}$.',
          ],
          ckeKey: [
            '2 pkt — prawidłowa metoda wyznaczenia $I_{2sk}$ oraz poprawny wynik ($1{,}875\\text{ A} \\approx 1{,}9\\text{ A}$).',
            '1 pkt — zastosowanie $I_1 U_1 = I_2 U_2$ oraz $n_2 U_1 = n_1 U_2$ (lub bezpośrednio $n_1 I_1 = n_2 I_2$).',
          ],
        },
        {
          num: '7.3',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Do obwodu wtórnego włączono szeregowo idealną diodę prostowniczą (opór $0\\,\\Omega$ w kierunku przewodzenia, $\\infty$ w zaporowym). Przyjmij $U_{2\\max} = 26\\text{ V}$. Narysuj wykres zależności napięcia $U$ na końcach opornika $R$ od czasu $t$ dla przedziału co najmniej $1{,}5$ okresu.',
          officialAnswer:
            'Wykres jednopołówkowy o okresie $T = 0{,}02\\text{ s}$ (przez $0{,}01\\text{ s}$ półokres sinusoidy o amplitudzie $26\\text{ V}$, przez kolejne $0{,}01\\text{ s}$ napięcie równe $0\\text{ V}$).',
          solutionSteps: [
            'Obliczamy okres napięcia: $T = \\frac{1}{f} = \\frac{1}{50\\text{ Hz}} = 0{,}02\\text{ s}$.',
            'W kierunku przewodzenia dioda przepuszcza prąd (napięcie na oporniku osiąga maksimum $26\\text{ V}$), a przez drugą połowę okresu ($0{,}01\\text{ s}$) blokuje prąd ($U = 0\\text{ V}$).',
            'Rysujemy co najmniej $1{,}5$ okresu ($0$ do $0{,}03\\text{ s}$): półfala o szczycie $26\\text{ V}$ na $[0; 0{,}01\\text{ s}]$, zero na $[0{,}01; 0{,}02\\text{ s}]$, kolejna półfala na $[0{,}02; 0{,}03\\text{ s}]$.',
          ],
          ckeKey: [
            '3 pkt — wykres o charakterze jednopołówkowym z poprawnym okresem ($T = 0{,}02\\text{ s}$) i maksymalnym napięciem ($26\\text{ V}$).',
            '2 pkt — wykres jednopołówkowy z poprawnym okresem ALBO z poprawnym $U_{\\max}$.',
            '1 pkt — sam wykres jednopołówkowy LUB samo wyznaczenie okresu $T = 0{,}02\\text{ s}$.',
          ],
        },
        {
          num: '7.4',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Do uzwojenia pierwotnego podłączono za drugim razem źródło stałego napięcia $50\\text{ V}$. Po ustaleniu się natężenia prądu w uzwojeniu pierwotnym napięcie zmierzone na uzwojeniu wtórnym wyniesie:',
          options: ['A. $50\\text{ V}$', 'B. $4\\text{ V}$', 'C. $625\\text{ V}$', 'D. $0\\text{ V}$'],
          correctIndex: 3,
          officialAnswer: 'D. $0\\text{ V}$',
          solutionSteps: [
            'Stały prąd w uzwojeniu pierwotnym wytwarza stały w czasie strumień magnetyczny ($\\frac{\\Delta\\Phi}{\\Delta t} = 0$).',
            'Zgodnie z prawem Faradaya w uzwojeniu wtórnym nie indukuje się żadne napięcie: $U_2 = 0\\text{ V}$ (**D**).',
          ],
          ckeKey: ['1 pkt — poprawna odpowiedź: D.'],
        },
      ],
    },
  ],
  'phys-11': [
    {
      id: 'cke-2026-maj-z8',
      deptId: 'phys-11',
      topicId: 'pn11-1',
      year: 2026,
      session: 'Maj 2026',
      taskNumber: 'Zadanie 8',
      source: 'CKE Maj 2026 • Zadanie 8',
      title: 'Całkowite wewnętrzne odbicie w szklanej kuli z diodą',
      maxPoints: 4,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2026-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Szklana kula $\\mathcal{K}$ o środku $S$ i współczynniku załamania $n_{sz} = 1{,}50$ znajduje się w powietrzu ($n_p = 1{,}00$). Wewnątrz kuli, w punkcie $D$ tuż pod jej powierzchnią, umieszczono małą świecącą diodę emitującą światło na całą wewnętrzną powierzchnię kuli. Światło wychodzi z kuli jedynie przez fragment powierzchni zaznaczony w przekroju przez $S$ i $D$ jako łuk $AB$. Kąt $\\angle BDA$ oznaczono jako $\\varphi$.',
      hint:
        'Promienie wychodzące z $D$ do $A$ i $B$ padają na powierzchnię kuli dokładnie pod kątem granicznym $\\alpha_g$ ($\\sin\\alpha_g = \\frac{n_p}{n_{sz}}$). Trójkąty $SBD$ i $ASD$ są równoramienne (ramiona to promienie kuli $R$), więc $\\varphi = 2\\alpha_g$.',
      subtasks: [
        {
          num: '8.1',
          maxPoints: 3,
          type: 'numeric',
          prompt: 'Oblicz miarę kąta $\\varphi$ (w stopniach). Zapisz obliczenia.',
          expectedValue: 83.6,
          tolerance: 0.6,
          unit: '°',
          officialAnswer: '$\\varphi \\approx 83{,}6^\\circ$ (lub $84^\\circ$)',
          solutionSteps: [
            'Kąt padania promienia $DB$ w punkcie $B$ na granicę szkło–powietrze (względem normalnej $SB$) jest kątem granicznym: $\\alpha_g = |\\angle SBD|$.',
            'Z prawa załamania dla kąta granicznego: $\\frac{\\sin\\alpha_g}{\\sin 90^\\circ} = \\frac{n_p}{n_{sz}} = \\frac{1{,}00}{1{,}50} = \\frac{2}{3} \\Rightarrow \\alpha_g = \\arcsin\\left(\\frac{2}{3}\\right) \\approx 41{,}8^\\circ$.',
            'Ponieważ $|SB| = |SD| = |SA| = R$, trójkąty $SBD$ i $ASD$ są przystające i równoramienne, więc $|\\angle BDS| = |\\angle SBD| = \\alpha_g$ oraz $|\\angle SDA| = |\\angle DAS| = \\alpha_g$.',
            'Stąd $\\varphi = |\\angle BDA| = 2\\alpha_g \\approx 2 \\cdot 41{,}8^\\circ = 83{,}6^\\circ$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $\\varphi$ oraz prawidłowy wynik liczbowy w stopniach lub radianach: $\\varphi \\approx 83{,}6^\\circ$ (lub $84^\\circ$).',
            '2 pkt — identyfikacja $\\alpha_g = |\\angle SBD|$ (lub $|\\angle DAS|$) wraz ze wzorem $\\sin\\alpha_g = \\frac{1}{1{,}5}$, LUB wraz z relacją geometryczną $\\varphi = 2\\alpha_g$.',
            '1 pkt — samo zidentyfikowanie kąta granicznego, LUB sama zależność $\\varphi = 2|\\angle SBD|$, LUB samo równanie $\\sin\\alpha_g = \\frac{2}{3}$.',
          ],
        },
        {
          num: '8.2',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Kulę $\\mathcal{K}$ zanurzono w wodzie ($n_w = 1{,}33$). Dokończ zdanie (wybierz A/B oraz 1./2.): Kąt graniczny dla szkła kuli $\\mathcal{K}$ względem wody, w porównaniu do kąta granicznego względem powietrza, będzie:',
          options: [
            'A1: mniejszy, w związku z czym pole powierzchni, przez którą wychodzi światło z kuli, się zmniejszy.',
            'A2: mniejszy, w związku z czym pole powierzchni, przez którą wychodzi światło z kuli, się zwiększy.',
            'B1: większy, w związku z czym pole powierzchni, przez którą wychodzi światło z kuli, się zmniejszy.',
            'B2: większy, w związku z czym pole powierzchni, przez którą wychodzi światło z kuli, się zwiększy.',
          ],
          correctIndex: 3,
          officialAnswer: 'B2',
          solutionSteps: [
            '$\\sin\\alpha_{g,\\text{woda}} = \\frac{n_w}{n_{sz}} = \\frac{1{,}33}{1{,}50} \\approx 0{,}887 > \\frac{1{,}00}{1{,}50} \\approx 0{,}667$, więc kąt graniczny będzie **większy** (B).',
            'Skoro $\\varphi = 2\\alpha_g$ rośnie, rośnie również łuk $AB$ i pole czaszy kulistej, przez którą światło opuszcza kulę — **się zwiększy** (2).',
          ],
          ckeKey: ['1 pkt — odpowiedź poprawna: B2.'],
        },
      ],
    },
    {
      id: 'cke-2026-czerwiec-z9',
      deptId: 'phys-11',
      topicId: 'pn11-1',
      year: 2026,
      session: 'Czerwiec 2026',
      taskNumber: 'Zadanie 9',
      source: 'CKE Czerwiec 2026 • Zadanie 9',
      title: 'Załamanie promienia w pryzmacie na siatce kratowej',
      maxPoints: 4,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2026-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2026-czerwiec-z9.png',
      figureCaption: 'Bieg promienia jednobarwnego przez pryzmat prostokątny równoramienny ABC na siatce kratowej (CKE Czerwiec 2026).',
      prompt:
        'Promień światła jednobarwnego pada z próżni na pryzmat o przekroju w kształcie trójkąta prostokątnego równoramiennego $ABC$ ($\\angle BCA = 45^\\circ$). Przy przejściu przez ścianę $AC$ promień załamuje się w pryzmacie i dociera do ściany $BC$. Końce odcinków przedstawiających fragment promienia w próżni i promień w pryzmacie leżą dokładnie w punktach kratowych siatki wymiarowej (rysunek zachowuje skalę).',
      hint:
        'Odczytaj z siatki kratowej sinusy kątów padania $\\alpha$ i załamania $\\beta$ na ścianie $AC$ ($\\sin\\alpha = \\frac{4}{\\sqrt{4^2+8^2}}$, $\\sin\\beta = \\frac{2}{\\sqrt{2^2+8^2}}$), wyznacz $n_{sz} = \\frac{\\sin\\alpha}{\\sin\\beta}$ oraz kąt padania na ścianę $BC$: $\\gamma = 45^\\circ - \\beta$, a następnie użyj prawa Snelliusa na ścianie $BC$.',
      subtasks: [
        {
          num: '9',
          maxPoints: 4,
          type: 'numeric',
          prompt:
            'Oblicz miarę kąta załamania $\\delta$ promienia świetlnego w próżni po wyjściu z pryzmatu (na ścianie $BC$). Zapisz obliczenia. *(Wskazówka: $|\\angle BCA| = \\beta + \\gamma$.)*',
          expectedValue: 71.6,
          tolerance: 0.7,
          unit: '°',
          officialAnswer: '$\\delta \\approx 71{,}6^\\circ$ (lub $71^\\circ$ / $72^\\circ$)',
          solutionSteps: [
            'Z punktów kratowych siatki na ścianie $AC$: $\\sin\\alpha = \\frac{4}{\\sqrt{4^2 + 8^2}} = \\frac{4}{\\sqrt{80}} = \\frac{1}{\\sqrt{5}} \\approx 0{,}4472$, oraz $\\sin\\beta = \\frac{2}{\\sqrt{2^2 + 8^2}} = \\frac{2}{\\sqrt{68}} = \\frac{1}{\\sqrt{17}} \\approx 0{,}2425$.',
            'Z prawa Snelliusa na ścianie $AC$: $n_{sz} = \\frac{\\sin\\alpha}{\\sin\\beta} = \\sqrt{\\frac{17}{5}} \\approx 1{,}844$.',
            'Kąt załamania na $AC$: $\\beta = \\arcsin\\left(\\frac{1}{\\sqrt{17}}\\right) \\approx 14{,}0^\\circ$, więc kąt padania na ścianę $BC$ wynosi $\\gamma = 45^\\circ - 14{,}0^\\circ = 31{,}0^\\circ$ (lub bezpośrednio z przekątnych kratek $\\sin\\gamma = \\frac{3}{\\sqrt{3^2 + 5^2}} = \\frac{3}{\\sqrt{34}}$).',
            'Z prawa Snelliusa na ścianie $BC$: $\\sin\\delta = n_{sz}\\sin\\gamma = \\frac{\\sqrt{17}}{\\sqrt{5}} \\cdot \\frac{3}{\\sqrt{34}} = \\frac{3}{\\sqrt{10}} \\approx 0{,}9487 \\Rightarrow \\delta \\approx 71{,}6^\\circ$.',
          ],
          ckeKey: [
            '4 pkt — poprawna metoda obliczenia kąta załamania na ścianie $BC$ oraz wynik: $\\delta \\approx 71{,}6^\\circ$ (lub $71^\\circ$ / $72^\\circ$).',
            '3 pkt — poprawne obliczenie $n_{sz} \\approx 1{,}84$, kąta $\\beta \\approx 14{,}0^\\circ$, zapisanie $45^\\circ = \\beta + \\gamma$ i prawa Snelliusa na $BC$ (lub zapisanie $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{\\sin\\delta}{\\sin\\gamma}$ wraz z wartościami $\\sin\\alpha, \\sin\\beta, \\sin\\gamma$).',
            '2 pkt — m.in. prawo Snelliusa na $AC$ wraz z $\\sin\\alpha$ i $\\sin\\beta$, LUB zapisanie równania $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{\\sin\\delta}{\\sin\\gamma}$, LUB wyznaczenie kąta $\\gamma = 31^\\circ$.',
            '1 pkt — prawo Snelliusa na jednej ze ścian LUB obliczenie jednego z sinusów z siatki LUB warunek $45^\\circ = \\beta + \\gamma$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2025-czerwiec-z10',
      deptId: 'phys-11',
      topicId: 'pn11-1',
      year: 2025,
      session: 'Czerwiec 2025',
      taskNumber: 'Zadanie 10',
      source: 'CKE Czerwiec 2025 • Zadanie 10',
      title: 'Pryzmat prostokątny równoramienny — kąt graniczny i całkowite odbicie',
      maxPoints: 5,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2025-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2025-czerwiec-z10.png',
      figureCaption: 'Promienie P1 i P2 padające prostopadle na ściany pryzmatu prostokątnego równoramiennego ABC (CKE Czerwiec 2025).',
      prompt:
        'Pryzmat $\\mathcal{P}$ wykonany ze szkła znajduje się w powietrzu ($v_{pow} = c$). Przekrojem pryzmatu jest trójkąt prostokątny równoramienny $ABC$. Kąt graniczny dla szkła pryzmatu względem powietrza wynosi $\\alpha_g = 44^\\circ$.',
      hint:
        'Warunek kąta granicznego: $\\sin\\alpha_g = \\frac{1}{n_{sz}}$. Skoro $\\alpha_g = 44^\\circ < 45^\\circ$, każdy promień padający wewnętrznie na ścianę pryzmatu pod kątem $45^\\circ$ ulega całkowitemu wewnętrznemu odbiciu.',
      subtasks: [
        {
          num: '10.1',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Oblicz $n_{sz}$ – współczynnik załamania światła dla szkła pryzmatu $\\mathcal{P}$.',
          expectedValue: 1.44,
          tolerance: 0.02,
          unit: '',
          officialAnswer: '$n_{sz} \\approx 1{,}44$',
          solutionSteps: [
            'Z warunku dla kąta granicznego (szkło–powietrze): $\\frac{\\sin\\alpha_g}{\\sin 90^\\circ} = \\frac{1}{n_{sz}} \\Rightarrow n_{sz} = \\frac{1}{\\sin\\alpha_g}$.',
            'Podstawiamy $\\alpha_g = 44^\\circ$: $n_{sz} = \\frac{1}{\\sin 44^\\circ} \\approx \\frac{1}{0{,}6947} \\approx 1{,}44$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia $n_{sz}$ oraz prawidłowy wynik liczbowy: $n_{sz} \\approx 1{,}44$.',
            '1 pkt — poprawne zapisanie równania z kątem granicznym ($\\sin\\alpha_g = \\frac{1}{n_{sz}}$).',
          ],
        },
        {
          num: '10.2',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Promień P1 pada prostopadle na przyprostokątną $AB$ (rys. 1.), a promień P2 pada prostopadle na przeciwprostokątną $AC$ (rys. 2.). Opisz i narysuj dalszy bieg promieni P1 i P2 w pryzmacie i po wyjściu z pryzmatu.',
          officialAnswer:
            'P1 przechodzi przez $AB$ bez załamania, pada na przeciwprostokątną $AC$ pod kątem $45^\\circ > 44^\\circ$, ulega całkowitemu odbiciu (skręt o $90^\\circ$) i wychodzi prostopadle przez $BC$. P2 przechodzi bez załamania przez $AC$, ulega dwukrotnemu całkowitemu odbiciu pod kątem $45^\\circ$ od ścian $AB$ i $BC$ (zawraca o $180^\\circ$) i wychodzi prostopadle przez $AC$.',
          solutionSteps: [
            'Promień padający prostopadle na granicę ośrodków nie zmienia kierunku.',
            'Wewnątrz pryzmatu o kątach $45^\\circ, 45^\\circ, 90^\\circ$ promień P1 pada na ścianę $AC$ pod kątem $45^\\circ > \\alpha_g = 44^\\circ$, więc odbija się całkowicie (pod kątem $45^\\circ$) i pada prostopadle na ścianę $BC$, opuszczając pryzmat bez załamania.',
            'Promień P2 po wniknięciu przez $AC$ pada kolejno na obie przyprostokątne pod kątem $45^\\circ > 44^\\circ$, dwukrotnie ulega całkowitemu wewnętrznemu odbiciu i wraca równolegle do pierwotnego kierunku, wychodząc prostopadle przez $AC$.',
          ],
          ckeKey: [
            '2 pkt — poprawne narysowanie dalszego biegu obu promieni P1 i P2 w pryzmacie i po wyjściu z niego.',
            '1 pkt — poprawne narysowanie biegu jednego z promieni (P1 albo P2).',
          ],
        },
        {
          num: '10.3',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Pryzmat $\\mathcal{P}$ zanurzono w wodzie. Dokończ zdanie (wybierz A/B/C i uzasadnienie 1./2./3.): Kąt graniczny dla szkła pryzmatu $\\mathcal{P}$ względem wody, w porównaniu do kąta granicznego względem powietrza, będzie:',
          options: [
            'A1: mniejszy, ponieważ prędkość światła w wodzie jest mniejsza od prędkości światła w powietrzu.',
            'B3: taki sam, ponieważ prędkość światła w wodzie jest równa prędkości światła w powietrzu.',
            'C1: większy, ponieważ prędkość światła w wodzie jest mniejsza od prędkości światła w powietrzu.',
            'C2: większy, ponieważ prędkość światła w wodzie jest większa od prędkości światła w powietrzu.',
          ],
          correctIndex: 2,
          officialAnswer: 'C1',
          solutionSteps: [
            '$\\sin\\alpha_g = \\frac{v_{sz}}{v_{\\text{otoczenia}}}$. Ponieważ prędkość światła w wodzie jest mniejsza niż w powietrzu ($v_w < v_{pow}$), iloraz $\\frac{v_{sz}}{v_w} > \\frac{v_{sz}}{v_{pow}}$, czyli kąt graniczny jest **większy** (**C1**).',
          ],
          ckeKey: ['1 pkt — odpowiedź poprawna: C1.'],
        },
      ],
    },
    {
      id: 'cke-2023-maj-z9',
      deptId: 'phys-11',
      topicId: 'pn11-1',
      year: 2023,
      session: 'Maj 2023',
      taskNumber: 'Zadanie 9',
      source: 'CKE Maj 2023 • Zadanie 9',
      title: 'Załamanie światła w szklanym krążku i wyznaczenie prędkości światła w szkle',
      maxPoints: 6,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2023-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2023-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2023-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2023-maj-z9.png',
      figureCaption: 'Bieg promienia lasera przez szklany krążek o środku O (CKE Maj 2023).',
      prompt:
        'Promień światła monochromatycznego biegnie w powietrzu ($v_{pow} = c$) i pada na brzeg szklanego krążka o środku $O$ w punkcie $A$ pod kątem padania $\\alpha$ (kąt załamania wynosi $\\beta$). Wewnątrz krążka promień dociera do brzegu w punkcie $D$, gdzie częściowo odbija się ($\\gamma_{\\text{odb}}$) i częściowo załamuje do powietrza ($\\gamma_{\\text{zał}}$). Odcinek $AB$ jest średnicą krążka, a $AC$ przedłużeniem promienia padającego. Długości odcinków wynoszą: $|AB| \\approx 9{,}0\\text{ cm}$, $|AC| \\approx 4{,}5\\text{ cm}$, $|AD| \\approx 7{,}7\\text{ cm}$, $|BC| \\approx 7{,}8\\text{ cm}$, $|BD| \\approx 4{,}8\\text{ cm}$.',
      hint:
        'Z symetrii trójkąta równoramiennego $AOD$ wynika $\\gamma_{\\text{pad}} = \\beta$. Kąty wpisane oparte na średnicy $AB$ ($\\angle ACB$ i $\\angle ADB$) są proste, więc $\\sin\\alpha = \\frac{|BC|}{|AB|}$ i $\\sin\\beta = \\frac{|BD|}{|AB|}$.',
      subtasks: [
        {
          num: '9.1',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Narysuj dalszy bieg promienia załamanego i odbitego w punkcie $D$, oznacz kąty $\\gamma_{\\text{zał}}$, $\\gamma_{\\text{odb}}$ oraz uzupełnij znaki ($>, =, <$) w relacjach: $\\gamma_{\\text{pad}} \\dots \\gamma_{\\text{odb}}$, $\\gamma_{\\text{pad}} \\dots \\gamma_{\\text{zał}}$, $\\gamma_{\\text{zał}} \\dots \\alpha$.',
          officialAnswer:
            '$\\gamma_{\\text{pad}} = \\gamma_{\\text{odb}}$, $\\gamma_{\\text{pad}} < \\gamma_{\\text{zał}}$, $\\gamma_{\\text{zał}} = \\alpha$.',
          solutionSteps: [
            'W punkcie $D$ normalną jest prosta przechodząca przez środek krążka $O$ (promień $OD$).',
            'Z prawa odbicia: $\\gamma_{\\text{pad}} = \\gamma_{\\text{odb}}$.',
            'Przy wyjściu ze szkła do powietrza (ośrodka optycznie rzadszego) promień załamuje się od normalnej, więc $\\gamma_{\\text{pad}} < \\gamma_{\\text{zał}}$.',
            'Trójkąt $OAD$ jest równoramienny ($|OA| = |OD| = R$), więc $\\gamma_{\\text{pad}} = \\beta$. Z odwracalności biegu promieni i prawa Snelliusa ($\\frac{\\sin\\gamma_{\\text{zał}}}{\\sin\\gamma_{\\text{pad}}} = n = \\frac{\\sin\\alpha}{\\sin\\beta}$) wynika $\\gamma_{\\text{zał}} = \\alpha$.',
          ],
          ckeKey: [
            '3 pkt — poprawne narysowanie promienia odbitego i załamanego, oznaczenie kątów $\\gamma_{\\text{odb}}$ i $\\gamma_{\\text{zał}}$ oraz wszystkie trzy poprawne relacje ($=$, $<$, $=$).',
            '2 pkt — spełnienie dwóch z trzech zestawów (a: odbity + $=$, b: załamany + $<$, c: załamany + $=$).',
            '1 pkt — spełnienie jednego z zestawów (a/b/c) LUB poprawne narysowanie obu promieni bez podpisów/relacji.',
          ],
        },
        {
          num: '9.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz wartość prędkości światła $v$ w szkle, z którego wykonany jest krążek, wykorzystując podane długości odcinków (wynik zaokrąglony do dwóch cyfr znaczących). *(Wpisz współczynnik w $10^8\\text{ m/s}$, np. 1.8.)*',
          expectedValue: 1.85,
          tolerance: 0.08,
          unit: '· 10⁸ m/s',
          officialAnswer: '$v \\approx 1{,}8 \\cdot 10^8\\text{ m/s}$ (akceptowane także $1{,}9 \\cdot 10^8\\text{ m/s}$)',
          solutionSteps: [
            'Z prawa załamania światła na granicy powietrze–szkło: $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c}{v}$.',
            'W trójkątach prostokątnych $ABC$ i $ABD$ (opartych na średnicy $AB$): $\\sin\\alpha = \\frac{|BC|}{|AB|}$ oraz $\\sin\\beta = \\frac{|BD|}{|AB|}$.',
            'Dzielimy sinusy: $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{|BC|}{|BD|} = \\frac{c}{v} \\Rightarrow v = \\frac{|BD|}{|BC|} \\cdot c$.',
            'Podstawiamy dane: $v = \\frac{4{,}8\\text{ cm}}{7{,}8\\text{ cm}} \\cdot 3{,}0\\cdot 10^8\\text{ m/s} \\approx 1{,}85\\cdot 10^8\\text{ m/s} \\approx 1{,}8\\cdot 10^8\\text{ m/s}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $v$ oraz wynik zaokrąglony do dwóch cyfr znaczących: $1{,}8\\cdot 10^8\\text{ m/s}$ lub $1{,}9\\cdot 10^8\\text{ m/s}$.',
            '2 pkt — zapisanie $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c}{v}$ oraz wyrażenie sinusów przez długości boków ($\\frac{|CB|}{|BD|}$) lub obliczenie $\\sin\\alpha \\approx 0{,}87$ i $\\sin\\beta \\approx 0{,}53$.',
            '1 pkt — samo zapisanie prawa załamania $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{c}{v}$ (lub z $n_{sz} = c/v$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2020-czerwiec-z8',
      deptId: 'phys-11',
      topicId: 'pn11-1',
      year: 2020,
      session: 'Czerwiec 2020',
      taskNumber: 'Zadanie 8',
      source: 'CKE Czerwiec 2020 • Zadanie 8',
      title: 'Dyspersja światła w szkle i aberracja chromatyczna soczewki skupiającej',
      maxPoints: 6,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2020-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2020-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2020-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2020-czerwiec-z8.png',
      figureCaption: 'Zależność współczynnika załamania n(λ) dla szkła oraz przejście wiązki przez soczewkę (CKE Czerwiec 2020).',
      prompt:
        'Na wykresie przedstawiono zależność bezwzględnego współczynnika załamania $n$ pewnego szkła od długości fali $\\lambda$ w próżni (dla światła fioletowego na lewym krańcu zakresu widzialnego $n_F \\approx 1{,}54$, dla $\\lambda = 0{,}50\\,\\mu\\text{m}$ jest $n \\approx 1{,}52$, a dla światła czerwonego na prawym krańcu $n_C \\approx 1{,}51$). Następnie równoległą wiązkę mieszaniny światła czerwonego i fioletowego skierowano na soczewkę skupiającą wykonaną z tego szkła, umieszczoną w powietrzu ($n_p = 1$).',
      hint:
        'Przy przejściu do innego ośrodka częstotliwość $f$ fali nie ulega zmianie, natomiast $v = \\frac{c}{n}$ i $\\lambda_{sz} = \\frac{\\lambda}{n}$. Z równania szlifierzy soczewek $\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)$.',
      subtasks: [
        {
          num: '8.1',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Uzupełnij zdanie (wybierz A/B/C oraz 1/2/3): Wartość prędkości i częstotliwość światła fioletowego ($v_F, f_F$) oraz czerwonego ($v_C, f_C$) po wniknięciu do szkła spełniają relacje:',
          options: [
            'A1: $v_F > v_C$ oraz $f_F > f_C$',
            'B2: $v_F = v_C$ oraz $f_F = f_C$',
            'C1: $v_F < v_C$ oraz $f_F > f_C$',
            'C3: $v_F < v_C$ oraz $f_F < f_C$',
          ],
          correctIndex: 2,
          officialAnswer: 'C1',
          solutionSteps: [
            'Z wykresu $n_F > n_C$, a ponieważ $v = \\frac{c}{n}$, to światło fioletowe biegnie w szkle wolniej: $v_F < v_C$ (**C**).',
            'Częstotliwość światła nie zmienia się po przejściu do szkła. Skoro w próżni $\\lambda_F < \\lambda_C$, to $f_F > f_C$ (**1**).',
          ],
          ckeKey: ['1 pkt — poprawna odpowiedź: C1.'],
        },
        {
          num: '8.2',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Światło o długości fali w próżni $\\lambda = 0{,}50\\,\\mu\\text{m}$ przechodzi do tego szkła. Oblicz długość fali $\\lambda_{sz}$ tego światła w szkle (w $\\mu\\text{m}$).',
          expectedValue: 0.33,
          tolerance: 0.01,
          unit: 'μm',
          officialAnswer: '$\\lambda_{sz} \\approx 0{,}33\\,\\mu\\text{m}$',
          solutionSteps: [
            'Ponieważ częstotliwość $f$ fali jest stała: $n = \\frac{c}{v_{sz}} = \\frac{\\lambda f}{\\lambda_{sz} f} = \\frac{\\lambda}{\\lambda_{sz}}$.',
            'Z wykresu dla $\\lambda = 0{,}50\\,\\mu\\text{m}$ odczytujemy $n \\approx 1{,}52$.',
            'Obliczamy: $\\lambda_{sz} = \\frac{0{,}50\\,\\mu\\text{m}}{1{,}52} \\approx 0{,}329\\,\\mu\\text{m} \\approx 0{,}33\\,\\mu\\text{m}$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia $\\lambda_{sz}$ oraz prawidłowy wynik liczbowy z jednostką ($0{,}33\\,\\mu\\text{m}$).',
            '1 pkt — poprawne zastosowanie wzoru $n = \\frac{\\lambda}{\\lambda_{sz}}$ lub $n = c/v$ ze związkiem $v = \\lambda f$.',
          ],
        },
        {
          num: '8.3',
          maxPoints: 1,
          type: 'open',
          prompt:
            'Rysunek 1. przedstawia dalsze z dwóch ustawień ekranu za soczewką (przy jednym środek plamki jest fioletowy, przy drugim — czerwony). Zapisz kolor środka plamki na rysunku 1. i opisz bieg promieni fioletowych ($P_{1F}, P_{2F}$) oraz czerwonych ($P_{1C}, P_{2C}$) od soczewki do ekranu.',
          officialAnswer:
            'Kolor środka plamki: **czerwony**. Promienie fioletowe załamują się silniej (mają krótszą ogniskową $f_F < f_C$), przecinają oś optyczną bliżej soczewki i dalej rozbiegają się na zewnątrz wiązki; promienie czerwone skupiają się bliżej ekranu, tworząc czerwony środek plamki.',
          solutionSteps: [
            'Ponieważ $n_F > n_C$, soczewka silniej załamuje światło fioletowe — ognisko dla barwy fioletowej leży bliżej soczewki niż dla barwy czerwonej ($f_F < f_C$).',
            'W dalszym położeniu ekranu promienie fioletowe zdążyły się już skrzyżować i rozbiec na zewnątrz plamki, podczas gdy promienie czerwone znajdują się bliżej osi optycznej — dlatego środek plamki jest **czerwony**.',
          ],
          ckeKey: [
            '1 pkt — poprawne podpisanie koloru środka plamki (czerwony) oraz narysowanie biegu promieni (lub samo poprawne narysowanie i podpisanie promieni czerwonych i fioletowych).',
          ],
        },
        {
          num: '8.4',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Oblicz stosunek ogniskowej soczewki dla światła fioletowego do ogniskowej dla światła czerwonego ($\\frac{f_F}{f_C}$).',
          expectedValue: 0.94,
          tolerance: 0.02,
          unit: '',
          officialAnswer: '$\\frac{f_F}{f_C} \\approx 0{,}94$',
          solutionSteps: [
            'Ze wzoru szlifierzy soczewek (w powietrzu $n_{ot} = 1$): $\\frac{1}{f_F} = (n_F - 1)\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)$ oraz $\\frac{1}{f_C} = (n_C - 1)\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)$.',
            'Dzielimy równania stronami: $\\frac{f_F}{f_C} = \\frac{n_C - 1}{n_F - 1}$.',
            'Z wykresu $n_C \\approx 1{,}51$, $n_F \\approx 1{,}54$, zatem $\\frac{f_F}{f_C} = \\frac{1{,}51 - 1}{1{,}54 - 1} = \\frac{0{,}51}{0{,}54} \\approx 0{,}94$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia ilorazu $f_F / f_C$ oraz prawidłowy wynik liczbowy ($\\approx 0{,}94$).',
            '1 pkt — zastosowanie wzoru szlifierzy dla obu barw z rozróżnieniem $n_C, n_F$ LUB zapisanie/wyprowadzenie $\\frac{f_F}{f_C} = \\frac{n_C - 1}{n_F - 1}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2026-styczen-probna-z8',
      deptId: 'phys-11',
      topicId: 'pn11-2',
      year: 2026,
      session: 'Styczeń 2026 (Próbna CKE)',
      taskNumber: 'Zadanie 8',
      source: 'CKE Styczeń 2026 (Próbna) • Zadanie 8',
      title: 'Aberracja sferyczna zwierciadła wklęsłego i granica dwóch ośrodków',
      maxPoints: 6,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2026-styczen-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-styczen-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-styczen-probna-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2026-styczen-probna-z8.png',
      figureCaption: 'Odbicie promienia równoległego w zwierciadle sferycznym (8.1) oraz padanie promienia na granicę ośrodków (8.2) (CKE Styczeń 2026).',
      prompt:
        'W zadaniu analizujemy dwa zagadnienia optyki geometrycznej: (8.1) odbicie promienia równoległego do osi symetrii zwierciadła sferycznego wklęsłego o promieniu krzywizny $R$ i środku krzywizny $S$ pod kątem padania $\\alpha$ oraz (8.2) padanie promienia światła z ośrodka 1 ($n_1 = 1{,}83$) na granicę z ośrodkiem 2 ($n_2 = 1{,}50$) pod kątem $\\alpha = 60^\\circ$.',
      hint:
        'W 8.1: z prawa odbicia i kątów naprzemianległych trójkąt $SPD$ jest równoramienny ($|SP| = |PD|$), więc wysokość z $P$ dzieli promień $SD = R$ na połowy ($R/2$). W 8.2: sprawdź warunek całkowitego wewnętrznego odbicia $\\sin\\alpha_g = \\frac{n_2}{n_1}$.',
      subtasks: [
        {
          num: '8.1',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Promień $P_1$ biegnie równolegle do osi symetrii zwierciadła sferycznego $Z$ (promień krzywizny $R$, wierzchołek $O$, środek $S$) i pada w punkcie $D$ pod kątem $\\alpha$, a po odbiciu przecina oś w punkcie $P$ w odległości $x = |OP|$. Wyznacz konstrukcyjnie punkt $P$ oraz wyprowadź wzór na $x$ w zależności tylko od $R$ i $\\alpha$. *(Wskazówka: $|\\angle DSO| = \\alpha$.)*',
          officialAnswer: '$x = R - \\frac{R}{2\\cos\\alpha}$',
          solutionSteps: [
            'Konstrukcja: promień odbity tworzy z normalną $SD$ kąt odbicia równy kątowi padania $\\alpha$ (odmierzamy równe odcinki na linii pomocniczej prostopadłej do $SD$) i przecina oś symetrii w punkcie $P$.',
            'Kąty $\\angle DSO$ oraz kąt padania są naprzemianległe, więc $|\\angle DSO| = \\alpha$. Ponieważ $|\\angle SDP| = \\alpha$, trójkąt $SPD$ jest równoramienny ($|SP| = |PD|$).',
            'Wysokość opuszczona z $P$ na bok $SD$ dzieli go na dwie równe części długości $\\frac{R}{2}$, skąd $\\cos\\alpha = \\frac{R/2}{|SP|} \\Rightarrow |SP| = \\frac{R}{2\\cos\\alpha}$.',
            'Zatem szukana odległość wynosi $x = |OP| = |SO| - |SP| = R - \\frac{R}{2\\cos\\alpha}$. (Dla $\\alpha \\to 0$ dostajemy znany wzór przyosiowy $f = \\frac{R}{2}$.)',
          ],
          ckeKey: [
            '3 pkt — poprawne wyznaczenie konstrukcyjne punktu $P$, poprawna metoda wyprowadzenia i końcowy wzór $x = R - \\frac{R}{2\\cos\\alpha}$.',
            '2 pkt — poprawna konstrukcja promienia odbitego i punktu $P$ oraz zauważenie, że $|SP| = |PD|$.',
            '1 pkt — samo poprawne wyznaczenie konstrukcyjne promienia odbitego pod kątem równym kątowi padania.',
          ],
        },
        {
          num: '8.2',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Promień $P$ biegnie w ośrodku 1 ($n_1 = 1{,}83$) i pada na granicę z ośrodkiem 2 ($n_2 = 1{,}50$) w punkcie $A$ pod kątem $\\alpha = 60^\\circ$. Ustal obliczeniami dalszy bieg promienia od punktu $A$ i opisz/narysuj jego dalszą drogę.',
          officialAnswer:
            'Kąt graniczny wynosi $\\alpha_g \\approx 55{,}1^\\circ < 60^\\circ$ (lub $\\sin\\alpha_2 \\approx 1{,}06 > 1$), więc zachodzi **całkowite wewnętrzne odbicie** — promień odbija się z powrotem do ośrodka 1 pod kątem $60^\\circ$ do normalnej.',
          solutionSteps: [
            'Ponieważ $n_1 = 1{,}83 > n_2 = 1{,}50$, istnieje kąt graniczny dla przejścia z ośrodka 1 do ośrodka 2.',
            'Obliczamy kąt graniczny: $\\sin\\alpha_g = \\frac{n_2}{n_1} = \\frac{1{,}50}{1{,}83} \\approx 0{,}8197 \\Rightarrow \\alpha_g \\approx 55{,}1^\\circ$.',
            'Ponieważ kąt padania $\\alpha = 60^\\circ > \\alpha_g = 55{,}1^\\circ$ (albo równoważnie z prawa Snelliusa $\\sin\\alpha_2 = \\frac{1{,}83}{1{,}50}\\sin 60^\\circ \\approx 1{,}06 > 1$), promień nie przechodzi do ośrodka 2, lecz ulega całkowitemu odbiciu pod kątem $60^\\circ$ w ośrodku 1.',
          ],
          ckeKey: [
            '3 pkt — poprawne obliczeniowe ustalenie całkowitego wewnętrznego odbicia ORAZ poprawne narysowanie promienia odbitego pod kątem $60^\\circ$ w ośrodku 1.',
            '2 pkt — poprawne obliczenie $\\alpha_g \\approx 55{,}1^\\circ$ (lub $\\sin\\alpha_g \\approx 0{,}8197 < \\sin 60^\\circ$, lub $\\sin\\alpha_2 > 1$ z wnioskiem o braku takiego kąta) bez poprawnego rysunku.',
            '1 pkt — samo poprawne zapisanie równania dla kąta granicznego ($\\sin\\alpha_g = \\frac{1{,}50}{1{,}83}$) albo prawa załamania ($\\frac{\\sin 60^\\circ}{\\sin\\alpha_2} = \\frac{1{,}50}{1{,}83}$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2025-maj-z7',
      deptId: 'phys-11',
      topicId: 'pn11-2',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 7',
      source: 'CKE Maj 2025 • Zadanie 7',
      title: 'Konstrukcyjne wyznaczanie położenia soczewki i jej ogniskowej',
      maxPoints: 5,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2025-maj-z7.png',
      figureCaption: 'Położenie przedmiotu AB oraz jego obrazu A′B′ na siatce (1 kratka = 1 cm) (CKE Maj 2025).',
      prompt:
        'Za pomocą cienkiej soczewki szklanej $S$ umieszczonej w powietrzu uzyskano ostry obraz $A\'B\'$ przedmiotu $AB$ (punkty $A$ i $A\'$ leżą na osi optycznej). Długość boku jednej kratki na rysunku odpowiada $1\\text{ cm}$. Na siatce przedmiot $AB$ ma wysokość $5\\text{ cm}$, odwrócony obraz $A\'B\'$ ma wysokość $10\\text{ cm}$, a odległość $|AA\'|$ wynosi $27\\text{ cm}$.',
      hint:
        'Promień przechodzący przez środek optyczny soczewki nie ulega załamaniu — łączy punkty $B$ i $B\'$ i przecina oś optyczną dokładnie w położeniu soczewki $S$. Promień równoległy do osi z punktu $B$ po załamaniu na soczewce przechodzi przez $B\'$ i przecina oś w ognisku $F$.',
      subtasks: [
        {
          num: '7.1',
          maxPoints: 2,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych stwierdzeń (P – prawdziwe, F – fałszywe).',
          statements: [
            {
              text: 'Wytworzony przez soczewkę $S$ ostry obraz $A\'B\'$ przedmiotu $AB$ można zaobserwować na ekranie.',
              answer: 'P',
            },
            {
              text: 'Soczewka $S$ jest soczewką skupiającą.',
              answer: 'P',
            },
            {
              text: 'Odległość przedmiotu $AB$ od soczewki $S$ jest mniejsza od ogniskowej tej soczewki.',
              answer: 'F',
            },
          ],
          officialAnswer: '1. P, 2. P, 3. F',
          solutionSteps: [
            '1. **Prawda**: Obraz $A\'B\'$ jest odwrócony i leży po drugiej stronie soczewki niż przedmiot — jest to obraz rzeczywisty, więc można go otrzymać na ekranie.',
            '2. **Prawda**: Tylko soczewka skupiająca wytwarza obrazy rzeczywiste i powiększone.',
            '3. **Fałsz**: Obraz rzeczywisty i powiększony powstaje dla $f < x < 2f$, zatem $x > f$.',
          ],
          ckeKey: [
            '2 pkt — poprawne zaznaczenia w trzech stwierdzeniach (P, P, F).',
            '1 pkt — poprawne zaznaczenia w dwóch stwierdzeniach.',
          ],
        },
        {
          num: '7.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Wyznacz konstrukcyjnie za pomocą promieni charakterystycznych położenie soczewki $S$ i jej ogniska $F$, a następnie podaj wartość ogniskowej $f$ soczewki $S$ (w cm). *(Na egzaminie wymagana jest pełna konstrukcja na rysunku!)*',
          expectedValue: 6,
          tolerance: 0.2,
          unit: 'cm',
          officialAnswer: '$f = 6\\text{ cm}$ (środek soczewki $S$ w odległości $9\\text{ cm}$ na prawo od $A$, ogniska w odległości $6\\text{ cm}$ od $S$)',
          solutionSteps: [
            'Prowadzimy promień $P_1$ przez $B$ i $B\'$: jego punkt przecięcia z osią optyczną wyznacza położenie soczewki $S$ (w odległości $x = 9\\text{ cm}$ od $A$ i $y = 18\\text{ cm}$ od $A\'$).',
            'Z punktu $B$ prowadzimy promień $P_2$ równolegle do osi optycznej do płaszczyzny soczewki $S$, a następnie łączymy punkt załamania na soczewce z $B\'$: przecina on oś optyczną w prawym ognisku $F_2$ w odległości $6$ kratek od $S$.',
            'Odczytujemy ogniskową: $f = 6\\text{ cm}$ (sprawdzenie algebraiczne: $\\frac{1}{f} = \\frac{1}{9} + \\frac{1}{18} = \\frac{1}{6} \\Rightarrow f = 6\\text{ cm}$).',
          ],
          ckeKey: [
            '3 pkt — poprawne wyznaczenie konstrukcyjne soczewki $S$ (promieniem przez $B$ i $B\'$) + poprawne wyznaczenie konstrukcyjne ogniska $F$ (promieniem równoległym) + podanie $f = 6\\text{ cm}$.',
            '2 pkt — poprawna konstrukcja $S$ i $F$ bez wyniku $f$, LUB oznaczenie jednego z nich bez konstrukcji + poprawna konstrukcja drugiego + $f = 6\\text{ cm}$.',
            '1 pkt — poprawna konstrukcja samej soczewki $S$, LUB oznaczenie $S$ bez konstrukcji + (konstrukcja $F$ lub wartość $f = 6\\text{ cm}$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2024-maj-z9',
      deptId: 'phys-11',
      topicId: 'pn11-2',
      year: 2024,
      session: 'Maj 2024',
      taskNumber: 'Zadanie 9',
      source: 'CKE Maj 2024 • Zadanie 9',
      title: 'Układ dwóch soczewek zmieniający szerokość równoległej wiązki światła',
      maxPoints: 4,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2024-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2024-maj-z9.png',
      figureCaption: 'Układ dwóch soczewek skupiających o wspólnym ognisku F (rys. 1) oraz układ z soczewką rozpraszającą R (rys. 2) (CKE Maj 2024).',
      prompt:
        'Układ dwóch soczewek na wspólnej osi optycznej $O$ można wykorzystać do poszerzania wiązki światła biegnącej równolegle do osi optycznej. W części 9.1. dwie soczewki skupiające $S_1$ ($f_1 = 15\\text{ cm}$) i $S_2$ ($f_2 = 40\\text{ cm}$) mają wspólne ognisko $F$ między nimi. W części 9.2. zastosowano soczewkę rozpraszającą $R$ ($f_R = -15\\text{ cm}$) i skupiającą $S$ ($f_S = 40\\text{ cm}$).',
      hint:
        'W 9.1. promienie tworzą parę trójkątów podobnych ze wspólnym wierzchołkiem w ognisku $F$, więc $\\frac{d_2}{d_1} = \\frac{f_2}{f_1}$. W 9.2. ognisko pozorne soczewki $R$ musi pokryć się z lewym ogniskiem soczewki $S$, więc odległość między soczewkami wynosi $f_S - |f_R|$.',
      subtasks: [
        {
          num: '9.1',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Szerokość wiązki padającej na $S_1$ wynosi $d_1 = 2{,}25\\text{ mm}$ ($f_1 = 15\\text{ cm}$, $f_2 = 40\\text{ cm}$). Oblicz szerokość $d_2$ wiązki wychodzącej z $S_2$ (w mm). Zapisz obliczenia.',
          expectedValue: 6,
          tolerance: 0.1,
          unit: 'mm',
          officialAnswer: '$d_2 = 6\\text{ mm}$',
          solutionSteps: [
            'Wszystkie promienie równoległe do osi optycznej po przejściu przez $S_1$ skupiają się w ognisku $F$ (w odległości $f_1$), a następnie rozbiegają do soczewki $S_2$ (w odległości $f_2$), po czym wychodzą znów równolegle do osi.',
            'Z podobieństwa trójkątów wyznaczonych przez skrajne promienie i płaszczyzny obu soczewek: $\\frac{f_1}{d_1} = \\frac{f_2}{d_2}$.',
            'Obliczamy: $d_2 = d_1 \\frac{f_2}{f_1} = 2{,}25\\text{ mm} \\cdot \\frac{40\\text{ cm}}{15\\text{ cm}} = 6\\text{ mm}$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia szerokości wiązki oraz wynik z jednostką: $d_2 = 6\\text{ mm}$.',
            '1 pkt — zapisanie proporcji $\\frac{f_1}{d_1} = \\frac{f_2}{d_2}$ z podobieństwa trójkątów (lub równoważnego układu z równania soczewki).',
          ],
        },
        {
          num: '9.2',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Na rysunku 2. (odległość między znacznikami na osi to $5\\text{ cm}$) narysuj soczewkę skupiającą $S$ ($f_S = 40\\text{ cm}$) względem soczewki rozpraszającej $R$ ($f_R = -15\\text{ cm}$) tak, aby wiązka wychodząca z $S$ była równoległa do osi i poszerzona, oraz dorysuj dalszy bieg promieni $P_1$ i $P_2$.',
          officialAnswer:
            'Soczewkę $S$ należy umieścić w odległości $25\\text{ cm}$ ($5$ działek) na prawo od soczewki $R$ (wtedy wspólne ognisko $F$ leży $15\\text{ cm}$ na lewo od $R$, czyli $40\\text{ cm}$ na lewo od $S$). Promienie $P_1, P_2$ po przejściu przez $R$ biegną wzdłuż prostych wychodzących z $F$, a po przejściu przez $S$ biegną równolegle do osi optycznej.',
          solutionSteps: [
            'Wiązka równoległa padająca na soczewkę rozpraszającą $R$ rozbiega się tak, jakby wychodziła z jej lewego ogniska pozornego $F$ (w odległości $|f_R| = 15\\text{ cm}$ na lewo od $R$).',
            'Aby soczewka skupiająca $S$ przekształciła tę wiązkę z powrotem w wiązkę równoległą do osi, punkt $F$ musi być jej lewym ogniskiem, czyli leżeć w odległości $f_S = 40\\text{ cm}$ na lewo od $S$.',
            'Zatem odległość między $R$ i $S$ wynosi $40\\text{ cm} - 15\\text{ cm} = 25\\text{ cm}$ (5 znaczników na prawo od $R$).',
          ],
          ckeKey: [
            '2 pkt — narysowanie soczewki $S$ w odległości $25\\text{ cm}$ od $R$ ORAZ poprawne narysowanie biegu promieni $P_1$ i $P_2$ między $R$ i $S$ oraz za $S$.',
            '1 pkt — samo poprawne wyznaczenie położenia $S$ ($25\\text{ cm}$ od $R$) LUB poprawne narysowanie biegu promieni (od $R$ jak z ogniska $R$, za $S$ równolegle do osi) przy błędnym położeniu $S$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2024-czerwiec-z7',
      deptId: 'phys-11',
      topicId: 'pn11-2',
      year: 2024,
      session: 'Czerwiec 2024',
      taskNumber: 'Zadanie 7',
      source: 'CKE Czerwiec 2024 • Zadanie 7',
      title: 'Obraz pozorny i rzeczywisty o jednakowej wysokości w soczewce skupiającej',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2024-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Świecącą strzałkę $OP$ ustawiano prostopadle na osi optycznej cienkiej soczewki skupiającej $S$ w powietrzu. W zależności od odległości obraz był rzeczywisty albo pozorny. Zauważono, że gdy strzałka znajdowała się w odległości $x_1 = 8\\text{ cm}$ albo $x_2 = 12\\text{ cm}$ od soczewki, obserwowane obrazy miały tę samą wysokość.',
      hint:
        'Dla soczewki skupiającej obraz pozorny powstaje dla $x_1 < f$ ($\\frac{1}{x_1} - \\frac{1}{|y_1|} = \\frac{1}{f}$), a rzeczywisty dla $x_2 > f$ ($\\frac{1}{x_2} + \\frac{1}{|y_2|} = \\frac{1}{f}$). Taka sama wysokość oznacza jednakowe powiększenie $k = \\frac{|y_1|}{x_1} = \\frac{|y_2|}{x_2}$.',
      subtasks: [
        {
          num: '7.1',
          maxPoints: 1,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych stwierdzeń (P – prawdziwe, F – fałszywe).',
          statements: [
            {
              text: 'Obraz pozorny obserwowano, gdy strzałka była ustawiona w odległości $x_1 = 8\\text{ cm}$ od soczewki.',
              answer: 'P',
            },
            {
              text: 'Rzeczywisty obraz strzałki był obrazem odwróconym.',
              answer: 'P',
            },
          ],
          officialAnswer: '1. P, 2. P',
          solutionSteps: [
            '1. **Prawda**: Dwa różne położenia dające tę samą wysokość obrazu odpowiadają jednemu obrazowi pozornemu ($x_1 < f$) i jednemu rzeczywistemu ($x_2 > f$). Ponieważ $x_1 < x_2$, to dla $x_1 = 8\\text{ cm}$ powstał obraz pozorny.',
            '2. **Prawda**: Każdy obraz rzeczywisty wytwarzany przez pojedynczą soczewkę skupiającą jest odwrócony.',
          ],
          ckeKey: ['1 pkt — poprawne zaznaczenia w obu zdaniach (P, P).'],
        },
        {
          num: '7.2',
          maxPoints: 4,
          type: 'numeric',
          prompt: 'Oblicz ogniskową $f$ soczewki $S$ (w cm). Zapisz obliczenia.',
          expectedValue: 10,
          tolerance: 0.1,
          unit: 'cm',
          officialAnswer: '$f = 10\\text{ cm}$',
          solutionSteps: [
            'Jednakowa wysokość obu obrazów oznacza jednakowe powiększenie $k$: $|y_1| = k x_1 = 8k$ oraz $|y_2| = k x_2 = 12k$.',
            'Zapisujemy równania soczewki dla obrazu pozornego ($x_1 = 8\\text{ cm}$, $y_1 < 0$) i rzeczywistego ($x_2 = 12\\text{ cm}$, $y_2 > 0$): $\\frac{1}{8} - \\frac{1}{8k} = \\frac{1}{f}$ oraz $\\frac{1}{12} + \\frac{1}{12k} = \\frac{1}{f}$.',
            'Mnożymy pierwsze równanie przez $2$, a drugie przez $3$ i dodajemy stronami (wyrazy z $k$ redukują się): $\\frac{2}{8} + \\frac{3}{12} = \\frac{2}{f} + \\frac{3}{f} \\Rightarrow \\frac{1}{4} + \\frac{1}{4} = \\frac{5}{f} \\Rightarrow \\frac{1}{2} = \\frac{5}{f}$.',
            'Otrzymujemy $f = 10\\text{ cm}$ (ogólnie dla równego powiększenia zachodzi $f = \\frac{x_1 + x_2}{2} = \\frac{8 + 12}{2} = 10\\text{ cm}$).',
          ],
          ckeKey: [
            '4 pkt — poprawna metoda obliczenia ogniskowej oraz wynik z jednostką: $f = 10\\text{ cm}$.',
            '3 pkt — zapisanie obu równań soczewki (z właściwymi znakami dla obrazu pozornego i rzeczywistego) oraz warunku równych powiększeń $\\frac{|y_1|}{8} = \\frac{|y_2|}{12}$.',
            '2 pkt — oba równania soczewki (bez warunku powiększeń) LUB jedno równanie soczewki + warunek równych powiększeń.',
            '1 pkt — jedno poprawne równanie soczewki LUB sam warunek równych powiększeń.',
          ],
        },
        {
          num: '7.3',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Rozważamy obraz pozorny $O\'P\'$ strzałki $OP$. Mając dane położenie soczewki $S$, jej ognisk $F_1, F_2$ oraz prostych $l$ (na wysokości $P$) i $l\'$ (na wysokości $P\'$) równoległych do osi optycznej, opisz i wykonaj konstrukcję położenia $OP$ i $O\'P\'$.',
          officialAnswer:
            '1) Prowadzimy promień wzdłuż $l$ do soczewki, za soczewką przez ognisko $F_2$; jego przedłużenie wstecz przecina linię $l\'$ w punkcie $P\'$ (rzut na oś daje $O\'$). 2) Prowadzimy prostą przez $P\'$ i środek soczewki — jej przecięcie z linią $l$ wyznacza punkt $P$ (rzut na oś daje $O$).',
          solutionSteps: [
            'Krok 1 (wyznaczenie $O\'P\'$): Promień równoległy do osi optycznej z punktu $P$ biegnie wzdłuż linii $l$, trafia w soczewkę na wysokości $l$ i załamuje się przez prawe ognisko $F_2$. Przedłużenie tego promienia załamanego (po stronie przedmiotu) przecina prostą $l\'$ dokładnie w punkcie $P\'$.',
            'Krok 2 (wyznaczenie $OP$): Promień biegnący przez środek optyczny soczewki nie ulega załamaniu i łączy punkty $P\'$ i $P$. Przecięcie prostej łączącej $P\'$ ze środkiem soczewki z prostą $l$ wyznacza punkt $P$.',
          ],
          ckeKey: [
            '2 pkt — poprawne wyznaczenie konstrukcyjne zarówno obrazu $O\'P\'$, jak i przedmiotu $OP$.',
            '1 pkt — poprawne wyznaczenie konstrukcyjne jednego z nich ($O\'P\'$ albo $OP$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2021-czerwiec-z10',
      deptId: 'phys-11',
      topicId: 'pn11-2',
      year: 2021,
      session: 'Czerwiec 2021',
      taskNumber: 'Zadanie 10',
      source: 'CKE Czerwiec 2021 • Zadanie 10',
      title: 'Konstrukcja obrazu ukośnej strzałki w zwierciadle kulistym wklęsłym',
      maxPoints: 3,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2021-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Świecący przedmiot w kształcie strzałki $AB$ umieszczono przed zwierciadłem kulistym wklęsłym tak, że początek $A$ leży na osi optycznej między ogniskiem $F$ a środkiem krzywizny $O$, a strzałka $AB$ jest nachylona (nie jest prostopadła do osi optycznej). Długość strzałki jest mała w porównaniu do promienia krzywizny zwierciadła.',
      hint:
        'Ponieważ punkt $A$ leży między ogniskiem $F$ ($R/2$) a środkiem krzywizny $O$ ($R$), obraz powstaje za środkiem krzywizny ($y > R$) — jest rzeczywisty, powiększony i odwrócony. Uwaga: obrazy końców $A\'$ i $B\'$ trzeba skonstruować osobno (obraz nie jest równoległy do przedmiotu!).',
      subtasks: [
        {
          num: '10.1',
          maxPoints: 1,
          type: 'tf',
          prompt:
            'Oceń prawdziwość każdego dokończenia zdania: Obraz $A\'B\'$ przedmiotu $AB$, jaki powstaje w zwierciadle wklęsłym w opisanej sytuacji, jest:',
          statements: [
            { text: 'rzeczywisty.', answer: 'P' },
            { text: 'powiększony.', answer: 'P' },
            { text: 'odwrócony.', answer: 'P' },
          ],
          officialAnswer: '1. P, 2. P, 3. P',
          solutionSteps: [
            'Przedmiot znajduje się w przedziale odległości $f < x < 2f = R$ przed zwierciadłem wklęsłym.',
            'W tym przedziale zwierciadło wklęsłe zawsze wytwarza obraz **rzeczywisty** (P), **powiększony** (P) i **odwrócony** (P).',
          ],
          ckeKey: ['1 pkt — wszystkie trzy odpowiedzi poprawne (P, P, P).'],
        },
        {
          num: '10.2',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Wyznacz konstrukcyjnie położenie obrazu $A\'B\'$ przedmiotu $AB$ (osobno dla punktów $A$ i $B$).',
          officialAnswer:
            'Wyznaczamy ognisko $F$ w połowie promienia krzywizny. Dla punktu $B$ prowadzimy dwa promienie charakterystyczne (równoległy do osi $\\to$ przez $F$ oraz przez $O$ lub przez $F$ $\\to$ równoległy do osi), uzyskując $B\'$. Dla punktu $A$ na osi prowadzimy promień pomocniczy przez $A$ (lub wykorzystujemy symetryczny punkt nad osią), uzyskując $A\'$ na osi optycznej. Odcinek $A\'B\'$ nie jest równoległy do $AB$.',
          solutionSteps: [
            'Wyznaczamy ognisko $F$ w połowie odcinka między środkiem krzywizny $O$ a wierzchołkiem zwierciadła.',
            'Konstruujemy obraz $B\'$ punktu $B$ jako przecięcie promienia równoległego do osi (po odbiciu przez $F$) oraz promienia przechodzącego przez $O$ (odbijającego się po sobie) lub przez $F$ (po odbiciu równolegle do osi).',
            'Konstruujemy osobno obraz $A\'$ punktu $A$ leżącego na osi optycznej (np. promień pod kątem do osi odbity z wykorzystaniem płaszczyzny ogniskowej lub konstrukcja pomocniczej pionowej strzałki w $A$). Łączymy $A\'$ z $B\'$ — uwaga CKE: $A\'B\'$ nie jest równoległe do $AB$!',
          ],
          ckeKey: [
            '2 pkt — poprawne wyznaczenie konstrukcyjne zarówno obrazu $A\'$ punktu $A$, jak i obrazu $B\'$ punktu $B$ (bez błędnego założenia równoległości $A\'B\' \\parallel AB$).',
            '1 pkt — poprawne wyznaczenie konstrukcyjne tylko jednego z punktów ($A\'$ albo $B\'$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2025-maj-z9',
      deptId: 'phys-11',
      topicId: 'pn11-3',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 9',
      source: 'CKE Maj 2025 • Zadanie 9',
      title: 'Układ dwóch polaryzatorów liniowych — prawo Malusa',
      maxPoints: 3,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2025-maj-z9.png',
      figureCaption: 'Światło niespolaryzowane przechodzące przez dwa polaryzatory P₁ i P₂ o osiach nachylonych pod kątem α (CKE Maj 2025).',
      prompt:
        'Wiązka niespolaryzowanego światła o natężeniu $I$ pada prostopadle na polaryzator liniowy $\\mathcal{P}_1$ (natężenie po przejściu wynosi $I_1 = \\frac{1}{2}I$, a amplituda pola elektrycznego to $\\vec{E}_1$), a następnie na polaryzator liniowy $\\mathcal{P}_2$ (natężenie $I_2$, amplituda $\\vec{E}_2$). Kąt między osiami polaryzacji $\\mathcal{O}_1$ i $\\mathcal{O}_2$ wynosi $\\alpha$.',
      hint:
        'Polaryzator przepuszcza składową wektora $\\vec{E}$ równoległą do swojej osi polaryzacji: $E_2 = E_1\\cos\\alpha$. Ponieważ natężenie fali jest proporcjonalne do kwadratu amplitudy ($I \\propto E^2$), zachodzi prawo Malusa: $I_2 = I_1\\cos^2\\alpha$.',
      subtasks: [
        {
          num: '9.1',
          maxPoints: 1,
          type: 'open',
          prompt:
            'Na rysunku 2. narysuj wektor $\\vec{E}_2$ – amplitudę natężenia pola elektrycznego po przejściu światła przez polaryzator $\\mathcal{P}_2$ (zachowaj kierunek, zwrot i długość).',
          officialAnswer:
            'Wektor $\\vec{E}_2$ leży wzdłuż osi polaryzacji $\\mathcal{O}_2$ i jest rzutem prostopadłym wektora $\\vec{E}_1$ na prostą $\\mathcal{O}_2$ (długość $E_2 = E_1\\cos\\alpha$).',
          solutionSteps: [
            'Z końca wektora $\\vec{E}_1$ prowadzimy prostą prostopadłą do osi $\\mathcal{O}_2$.',
            'Wektor $\\vec{E}_2$ ma początek w przecięciu osi $\\mathcal{O}_1$ i $\\mathcal{O}_2$, kierunek wzdłuż osi $\\mathcal{O}_2$ oraz długość $E_2 = E_1\\cos\\alpha$.',
          ],
          ckeKey: [
            '1 pkt — narysowanie wektora $\\vec{E}_2$ o poprawnym kierunku (wzdłuż $\\mathcal{O}_2$), zwrocie i długości (rzut prostopadły $\\vec{E}_1$ na $\\mathcal{O}_2$).',
          ],
        },
        {
          num: '9.2',
          maxPoints: 2,
          type: 'tf',
          prompt:
            'Polaryzatory ustawiono pod kątem $\\alpha = 45^\\circ$. Oceń prawdziwość poniższych zależności (P – prawdziwe, F – fałszywe).',
          statements: [
            { text: '$E_1 = \\sqrt{2}\\,E_2$', answer: 'P' },
            { text: '$I_1 = 2I_2$', answer: 'P' },
            { text: '$I = 4I_2$', answer: 'P' },
          ],
          officialAnswer: '1. P, 2. P, 3. P',
          solutionSteps: [
            '1. **Prawda**: $E_2 = E_1\\cos 45^\\circ = \\frac{E_1}{\\sqrt{2}} \\Rightarrow E_1 = \\sqrt{2}\\,E_2$.',
            '2. **Prawda**: $I_2 = I_1\\cos^2 45^\\circ = I_1 \\cdot \\frac{1}{2} \\Rightarrow I_1 = 2I_2$.',
            '3. **Prawda**: Skoro $I_1 = \\frac{1}{2}I$ oraz $I_2 = \\frac{1}{2}I_1$, to $I_2 = \\frac{1}{4}I \\Rightarrow I = 4I_2$.',
          ],
          ckeKey: [
            '2 pkt — poprawne zaznaczenia w trzech stwierdzeniach (P, P, P).',
            '1 pkt — poprawne zaznaczenia w dwóch stwierdzeniach.',
          ],
        },
      ],
    },
    {
      id: 'cke-2015-maj-z13',
      deptId: 'phys-11',
      topicId: 'pn11-3',
      year: 2015,
      session: 'Maj 2015',
      taskNumber: 'Zadanie 13',
      source: 'CKE Maj 2015 • Zadanie 13',
      title: 'Siatka dyfrakcyjna i ekran zanurzone w wodzie',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2015-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2015-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2015-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2015-maj-z13.png',
      figureCaption: 'Układ lasera, siatki dyfrakcyjnej i ekranu (CKE Maj 2015).',
      prompt:
        'Laser, siatkę dyfrakcyjną oraz ekran umieszczono w ustalonych wzajemnych odległościach. Po włączeniu lasera na ekranie zaobserwowano świecące punkty (prążki interferencyjne). Następnie siatkę oraz ekran całkowicie zanurzono w wodzie.',
      hint:
        'Równanie siatki dyfrakcyjnej: $d\\sin\\alpha_n = n\\lambda$. W wodzie ($n_w > 1$) prędkość światła i długość fali maleją ($\\lambda_w = \\frac{\\lambda}{n_w}$).',
      subtasks: [
        {
          num: '13',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Zaznacz właściwe uzupełnienie zdania (A–C) oraz uzasadnienie (1–3): Po całkowitym zanurzeniu siatki oraz ekranu w wodzie i oświetleniu siatki światłem tego samego lasera odległość pomiędzy kolejnymi punktami na ekranie:',
          options: [
            'A1: wzrosła, ponieważ długość fali wzrosła.',
            'B2: nie zmieniła się, ponieważ długość fali nie zmieniła się.',
            'C2: zmalała, ponieważ długość fali nie zmieniła się.',
            'C3: zmalała, ponieważ długość fali zmalała.',
          ],
          correctIndex: 3,
          officialAnswer: 'C3',
          solutionSteps: [
            'W wodzie prędkość fali świetlnej jest mniejsza niż w powietrzu przy tej samej częstotliwości, więc długość fali zmalała ($\\lambda_w = \\lambda / n_w$) (**3**).',
            'Ze wzoru siatki dyfrakcyjnej $\\sin\\alpha_n = \\frac{n\\lambda_w}{d}$ kąty ugięcia i odległości między prążkami na ekranie również zmalały (**C**).',
          ],
          ckeKey: ['1 pkt — zaznaczenie obu poprawnych odpowiedzi: C – 3.'],
        },
      ],
    },
  ],
  'phys-12': [
    {
      id: 'cke-2020-czerwiec-z9',
      deptId: 'phys-12',
      topicId: 'pn12-1',
      year: 2020,
      session: 'Czerwiec 2020',
      taskNumber: 'Zadanie 9',
      source: 'CKE Czerwiec 2020 • Zadanie 9',
      title: 'Lampa rentgenowska — widmo hamowania, prędkość elektronów i λ_min',
      maxPoints: 6,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2020-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2020-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2020-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2020-czerwiec-z9.png',
      figureCaption: 'Wykresy A–D zależności natężenia promieniowania rentgenowskiego od długości fali (CKE Czerwiec 2020).',
      prompt:
        'Wiązka elektronów o zerowej prędkości początkowej jest przyspieszana w próżni w lampie rentgenowskiej napięciem $U = 2500\\text{ V}$, po czym wyhamowuje na anodzie, emitując ciągłe widmo promieniowania rentgenowskiego (pomijamy widmo charakterystyczne anody).',
      hint:
        'Zasada zachowania energii: $eU = \\frac{1}{2}m_e v^2 = \\frac{hc}{\\lambda_{\\min}}$. Widmo ciągłe promieniowania X ma ostrą granicę krótkofalową $\\lambda_{\\min} > 0$, a dla $\\lambda < \\lambda_{\\min}$ natężenie jest równe zeru.',
      subtasks: [
        {
          num: '9.1',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Spośród rysunków A–D na ilustracji wybierz wykres prawidłowo przedstawiający zależność natężenia promieniowania rentgenowskiego $I_E$ (widma ciągłego) od długości fali $\\lambda$:',
          options: ['A. Wykres A', 'B. Wykres B', 'C. Wykres C', 'D. Wykres D'],
          correctIndex: 2,
          officialAnswer: 'C',
          solutionSteps: [
            'Energia kwantu promieniowania hamowania nie może przekroczyć energii kinetycznej elektronu $eU$, więc istnieje niezerowa minimalna długość fali $\\lambda_{\\min} = \\frac{hc}{eU}$.',
            'Dla $\\lambda < \\lambda_{\\min}$ natężenie wynosi $0$, dla $\\lambda > \\lambda_{\\min}$ szybko rośnie do maksimum, a następnie łagodnie maleje do zera — odpowiada to wykresowi **C**.',
          ],
          ckeKey: ['1 pkt — poprawna odpowiedź: C.'],
        },
        {
          num: '9.2',
          maxPoints: 1,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych zdań (P – prawdziwe, F – fałszywe).',
          statements: [
            {
              text: 'Minimalna długość fali promieniowania rentgenowskiego jest wprost proporcjonalna do napięcia przyspieszającego elektrony.',
              answer: 'F',
            },
            {
              text: 'Zwiększenie napięcia przyspieszającego elektrony spowoduje, że graniczna długość fali promieniowania rentgenowskiego zmaleje.',
              answer: 'P',
            },
            {
              text: 'Maksymalna energia kwantu promieniowania rentgenowskiego zależy od liczby elektronów w wiązce bombardującej anodę.',
              answer: 'F',
            },
          ],
          officialAnswer: '1. F, 2. P, 3. F',
          solutionSteps: [
            '1. **Fałsz**: $\\lambda_{\\min} = \\frac{hc}{eU}$ jest odwrotnie (a nie wprost) proporcjonalna do $U$.',
            '2. **Prawda**: Wzrost $U$ powoduje spadek $\\lambda_{\\min}$.',
            '3. **Fałsz**: Maksymalna energia fotonu $E_{\\max} = eU$ zależy wyłącznie od napięcia przyspieszającego, a nie od natężenia prądu (liczby elektronów).',
          ],
          ckeKey: ['1 pkt — wszystkie trzy odpowiedzi poprawne (F, P, F).'],
        },
        {
          num: '9.3',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Oblicz wartość prędkości elektronów padających na anodę. *(Wpisz współczynnik w $10^7\\text{ m/s}$, np. 2.96.)*',
          expectedValue: 2.96,
          tolerance: 0.08,
          unit: '· 10⁷ m/s',
          officialAnswer: '$v \\approx 2{,}96 \\cdot 10^7\\text{ m/s}$ (akceptowany przedział $2{,}9\\cdot 10^7$ – $3{,}0\\cdot 10^7\\text{ m/s}$)',
          solutionSteps: [
            'Zmiana energii kinetycznej elektronu równa jest pracy pola elektrycznego: $\\frac{1}{2}m_e v^2 = eU$.',
            '$v = \\sqrt{\\frac{2eU}{m_e}} = \\sqrt{\\frac{2 \\cdot 1{,}60\\cdot 10^{-19}\\text{ C} \\cdot 2500\\text{ V}}{9{,}11\\cdot 10^{-31}\\text{ kg}}} \\approx 2{,}96\\cdot 10^7\\text{ m/s}$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia prędkości elektronu oraz wynik z jednostką w przedziale $[2{,}9\\cdot 10^7; 3{,}0\\cdot 10^7]\\text{ m/s}$.',
            '1 pkt — zapisanie $\\frac{1}{2}m_e v^2 = eU$ (lub poprawnego wzoru relatywistycznego).',
          ],
        },
        {
          num: '9.4',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Oblicz najmniejszą długość fali $\\lambda_{\\min}$ promieniowania rentgenowskiego wytwarzanego przez tę lampę. *(Wpisz wynik w nanometrach $\\text{nm} = 10^{-9}\\text{ m}$.)*',
          expectedValue: 0.497,
          tolerance: 0.015,
          unit: 'nm',
          officialAnswer: '$\\lambda_{\\min} \\approx 4{,}97 \\cdot 10^{-10}\\text{ m} = 0{,}497\\text{ nm}$',
          solutionSteps: [
            'Gdy cała energia kinetyczna elektronu zamienia się w energię jednego fotonu: $eU = \\frac{hc}{\\lambda_{\\min}}$.',
            '$\\lambda_{\\min} = \\frac{hc}{eU} = \\frac{6{,}63\\cdot 10^{-34}\\text{ J}\\cdot\\text{s} \\cdot 3{,}00\\cdot 10^8\\text{ m/s}}{1{,}60\\cdot 10^{-19}\\text{ C} \\cdot 2500\\text{ V}} \\approx 4{,}97\\cdot 10^{-10}\\text{ m} = 0{,}497\\text{ nm}$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia $\\lambda_{\\min}$ oraz wynik z jednostką ($4{,}97\\cdot 10^{-10}\\text{ m}$).',
            '1 pkt — przyrównanie energii kinetycznej lub pracy $eU$ do energii fotonu $hf_{\\max}$ (lub $hc/\\lambda_{\\min}$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2018-maj-z14',
      deptId: 'phys-12',
      topicId: 'pn12-1',
      year: 2018,
      session: 'Maj 2018',
      taskNumber: 'Zadanie 14',
      source: 'CKE Maj 2018 • Zadanie 14',
      title: 'Liczba fotonów emitowanych w jednostce czasu przez źródła o tej samej mocy',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2018-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2018-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2018-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Źródło światła $Z_1$ emituje światło czerwone, a źródło światła $Z_2$ – zielone. Oba źródła emitują światło z tą samą mocą $P$.',
      hint:
        'Moc źródła to $P = \\frac{N}{t} \\cdot hf$. Dla stałej mocy $P$ liczba fotonów na sekundę $\\frac{N}{t} = \\frac{P}{hf}$ jest odwrotnie proporcjonalna do częstotliwości $f$.',
      subtasks: [
        {
          num: '14',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Zaznacz właściwe dokończenie zdania (A–C) oraz jego uzasadnienie (1.–3.): Liczba fotonów emitowanych w jednostce czasu przez źródło $Z_1$ (czerwone) w porównaniu z liczbą fotonów emitowanych w jednostce czasu przez źródło $Z_2$ (zielone) jest:',
          options: [
            'A1: większa, ponieważ światło emitowane przez źródło $Z_1$ ma mniejszą częstotliwość.',
            'B2: mniejsza, ponieważ światło emitowane przez źródło $Z_1$ ma większą częstotliwość.',
            'C3: taka sama, ponieważ wartości mocy zależą tylko od liczby fotonów wysyłanych w jednostce czasu.',
            'B1: mniejsza, ponieważ światło emitowane przez źródło $Z_1$ ma mniejszą częstotliwość.',
          ],
          correctIndex: 0,
          officialAnswer: 'A1',
          solutionSteps: [
            'Światło czerwone ($Z_1$) ma większą długość fali i mniejszą częstotliwość niż światło zielone ($Z_2$), więc pojedynczy foton czerwony ma mniejszą energię ($E = hf$).',
            'Aby uzyskać tę samą moc $P = \\frac{N}{t} E$, źródło $Z_1$ musi emitować **większą** liczbę fotonów w jednostce czasu (**A1**).',
          ],
          ckeKey: ['1 pkt — poprawna odpowiedź: A1.'],
        },
      ],
    },
    {
      id: 'cke-2015-maj-z15',
      deptId: 'phys-12',
      topicId: 'pn12-1',
      year: 2015,
      session: 'Maj 2015',
      taskNumber: 'Zadanie 15',
      source: 'CKE Maj 2015 • Zadanie 15',
      title: 'Zjawisko fotoelektryczne w fotokomórce i sprawność kwantowa',
      maxPoints: 6,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2015-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2015-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2015-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2015-maj-z15.png',
      figureCaption: 'Charakterystyka prądowo-napięciowa fotokomórki z prądem nasycenia 0,5 μA (CKE Maj 2015).',
      prompt:
        'Katodę fotokomórki oświetlono światłem o długości fali $\\lambda = 370\\text{ nm}$ i mocy $P = 6{,}0\\,\\mu\\text{W}$. Prace wyjścia wybranych metali wynoszą: glin $4{,}3\\text{ eV}$, cez $2{,}14\\text{ eV}$, cynk $4{,}3\\text{ eV}$, lit $2{,}9\\text{ eV}$, kobalt $5{,}0\\text{ eV}$, srebro $4{,}3\\text{ eV}$. Fotokomórkę połączono szeregowo z amperomierzem; ze wzrostem napięcia prąd osiągał wartość nasycenia $I = 0{,}5\\,\\mu\\text{A}$.',
      hint:
        'Zjawisko fotoelektryczne zachodzi, gdy $E_{\\text{fot}} = \\frac{hc}{\\lambda} \\ge W$. Liczba fotonów na sekundę to $\\frac{P}{E_{\\text{fot}}}$, a liczba elektronów na sekundę to $\\frac{I}{e}$.',
      subtasks: [
        {
          num: '15.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Wybierz z tabeli wszystkie metale, z których można wykonać katodę, aby móc obserwować zjawisko fotoelektryczne dla światła o $\\lambda = 370\\text{ nm}$. Wybór uzasadnij obliczeniami.',
          officialAnswer: '$E_{\\text{fot}} \\approx 3{,}36\\text{ eV}$ — katodę można wykonać z **cezu** ($2{,}14\\text{ eV}$) lub **litu** ($2{,}9\\text{ eV}$).',
          solutionSteps: [
            'Obliczamy energię pojedynczego fotonu: $E = \\frac{hc}{\\lambda} = \\frac{6{,}63\\cdot 10^{-34}\\text{ J}\\cdot\\text{s} \\cdot 3{,}00\\cdot 10^8\\text{ m/s}}{370\\cdot 10^{-9}\\text{ m}} \\approx 5{,}38\\cdot 10^{-19}\\text{ J}$.',
            'Przeliczamy na elektronowolty: $E = \\frac{5{,}38\\cdot 10^{-19}\\text{ J}}{1{,}60\\cdot 10^{-19}\\text{ J/eV}} \\approx 3{,}36\\text{ eV}$.',
            'Warunek $W < 3{,}36\\text{ eV}$ spełniają wyłącznie **cez** ($2{,}14\\text{ eV}$) oraz **lit** ($2{,}9\\text{ eV}$).',
          ],
          ckeKey: [
            '2 pkt — poprawne obliczenie energii fotonu ($3{,}36\\text{ eV}$) i wybór cezu oraz litu.',
            '1 pkt — samo poprawne obliczenie energii fotonu LUB poprawna metoda z błędem rachunkowym i konsekwentnym wyborem metali.',
          ],
        },
        {
          num: '15.2',
          maxPoints: 1,
          type: 'open',
          prompt: 'Wyjaśnij, dlaczego natężenie prądu w fotokomórce nie przekracza pewnej wartości ($0{,}5\\,\\mu\\text{A}$).',
          officialAnswer:
            'Gdy napięcie jest wystarczająco duże, do anody docierają już wszystkie fotoelektrony wybijane z katody w jednostce czasu, więc dalszy wzrost napięcia nie zwiększa natężenia prądu (prąd nasycenia).',
          solutionSteps: [
            'Liczba fotoelektronów wybijanych z katody w ciągu sekundy jest ograniczona natężeniem (mocą) padającego światła.',
            'Gdy przyłożone napięcie przyspieszające zbierze wszystkie wybite elektrony na anodzie, natężenie prądu osiąga wartość maksymalną (prąd nasycenia) i dalej już nie rośnie.',
          ],
          ckeKey: ['1 pkt — poprawne wyjaśnienie zjawiska nasycenia fotoprądu.'],
        },
        {
          num: '15.3',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'a) Oblicz liczbę fotonów padających na katodę w ciągu $1\\text{ s}$. b) Oblicz liczbę elektronów przepływających w obwodzie w ciągu $1\\text{ s}$ dla $I = 0{,}5\\,\\mu\\text{A}$. c) Oszacuj, jaki procent padających fotonów spowodował wybicie elektronów. *(W polu sprawdzania wpisz wynik z podpunktu c w procentach.)*',
          expectedValue: 28,
          tolerance: 2,
          unit: '%',
          officialAnswer: 'a) $n_{\\text{fot}} \\approx 1{,}12\\cdot 10^{13}$, b) $n_{\\text{el}} \\approx 3{,}1\\cdot 10^{12}$, c) $n_{\\text{el}} / n_{\\text{fot}} \\approx 0{,}28$ ($28\\%$)',
          solutionSteps: [
            'a) Liczba fotonów w czasie $\\Delta t = 1\\text{ s}$: $n_{\\text{fot}} = \\frac{P\\Delta t}{E_{\\text{fot}}} = \\frac{6{,}0\\cdot 10^{-6}\\text{ W} \\cdot 1\\text{ s}}{5{,}38\\cdot 10^{-19}\\text{ J}} \\approx 1{,}12\\cdot 10^{13}$.',
            'b) Liczba elektronów w czasie $\\Delta t = 1\\text{ s}$: $n_{\\text{el}} = \\frac{I\\Delta t}{e} = \\frac{0{,}5\\cdot 10^{-6}\\text{ A} \\cdot 1\\text{ s}}{1{,}60\\cdot 10^{-19}\\text{ C}} \\approx 3{,}125\\cdot 10^{12} \\approx 3{,}1\\cdot 10^{12}$.',
            'c) Ułamek fotonów wybijających elektrony: $\\frac{n_{\\text{el}}}{n_{\\text{fot}}} = \\frac{3{,}125\\cdot 10^{12}}{1{,}12\\cdot 10^{13}} \\approx 0{,}28 = 28\\%$.',
          ],
          ckeKey: [
            '3 pkt — poprawne obie metody obliczeń $n_{\\text{el}}$ i $n_{\\text{fot}}$ oraz poprawne wszystkie trzy wyniki ($1{,}12\\cdot 10^{13}$, $3{,}1\\cdot 10^{12}$, $0{,}28$).',
            '2 pkt — poprawne obie metody obliczeń $n_{\\text{el}}$ i $n_{\\text{fot}}$.',
            '1 pkt — poprawna jedna z metod obliczeń ($n_{\\text{el}}$ albo $n_{\\text{fot}}$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2026-czerwiec-z10',
      deptId: 'phys-12',
      topicId: 'pn12-2',
      year: 2026,
      session: 'Czerwiec 2026',
      taskNumber: 'Zadanie 10',
      source: 'CKE Czerwiec 2026 • Zadanie 10',
      title: 'Seria Balmera atomu wodoru i prędkość odrzutu atomu przy emisji fotonu',
      maxPoints: 6,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2026-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Podczas przejścia elektronu w atomie wodoru ze stanu $n \\in \\{3,4,5,6\\}$ do stanu $k = 2$ emitowany jest foton ze światła widzialnego o długości fali $\\lambda_{n2}$, częstotliwości $f_{n2}$ i energii $E_{n2}$. Dla przejścia $4 \\to 2$ podano $\\lambda_{42} = 486{,}1\\text{ nm}$ i $f_{42} = 616{,}8\\text{ THz}$, a dla $6 \\to 2$ podano $\\lambda_{62} = 410{,}2\\text{ nm}$ i $E_{62} = 3{,}024\\text{ eV}$. Masa atomu wodoru wynosi $m_{at} = 1{,}6735\\cdot 10^{-27}\\text{ kg}$.',
      hint:
        'Poziomy energetyczne atomu wodoru: $E_n = \\frac{-13{,}606\\text{ eV}}{n^2}$. Z zasady zachowania pędu podczas emisji z atomu spoczywającego: $m_{at} v_{at} = p_{\\text{fot}} = \\frac{E_{\\text{fot}}}{c}$.',
      subtasks: [
        {
          num: '10.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Uzupełnij brakujące dwie wartości w tabeli widma wodoru: oblicz energię fotonu $E_{42}$ (w $\\text{eV}$) dla przejścia $4 \\to 2$ oraz częstotliwość $f_{62}$ (w $\\text{THz}$) dla przejścia $6 \\to 2$.',
          officialAnswer: '$E_{42} = 2{,}55\\text{ eV}$ oraz $f_{62} = 731\\text{ THz}$',
          solutionSteps: [
            'Dla przejścia $4 \\to 2$: $E_{42} = E_4 - E_2 = -13{,}606\\text{ eV}\\left(\\frac{1}{16} - \\frac{1}{4}\\right) \\approx 2{,}55\\text{ eV}$ (lub $E_{42} = h f_{42} = \\frac{6{,}626\\cdot 10^{-34}\\cdot 616{,}8\\cdot 10^{12}}{1{,}602\\cdot 10^{-19}} \\approx 2{,}55\\text{ eV}$).',
            'Dla przejścia $6 \\to 2$: $f_{62} = \\frac{c}{\\lambda_{62}} = \\frac{2{,}9979\\cdot 10^8\\text{ m/s}}{410{,}2\\cdot 10^{-9}\\text{ m}} \\approx 7{,}308\\cdot 10^{14}\\text{ Hz} \\approx 731\\text{ THz}$.',
          ],
          ckeKey: [
            '2 pkt — poprawne wpisanie obu wartości: $E_{42} = 2{,}55\\text{ eV}$ oraz $f_{62} = 731\\text{ THz}$.',
            '1 pkt — poprawne wpisanie jednej z dwóch wartości.',
          ],
        },
        {
          num: '10.2',
          maxPoints: 4,
          type: 'numeric',
          prompt:
            'Na skutek emisji fotonu podczas przejścia $5 \\to 2$ początkowo spoczywający atom wodoru doznaje odrzutu z prędkością $v_{at} \\ll c$ (pomijamy $E_{\\text{kin at}}$ w bilansie energii). Oblicz $v_{at}$ (w $\\text{m/s}$). Zapisz obliczenia.',
          expectedValue: 0.912,
          tolerance: 0.015,
          unit: 'm/s',
          officialAnswer: '$v_{at} \\approx 0{,}912\\text{ m/s}$',
          solutionSteps: [
            'Z zasady zachowania pędu (przed emisją $p = 0$): $p_{at} = p_{f52} \\Rightarrow m_{at} v_{at} = \\frac{E_{f52}}{c} \\Rightarrow v_{at} = \\frac{E_{f52}}{c m_{at}}$.',
            'Energia emitowanego fotonu (z pominięciem $E_{\\text{kin at}}$): $E_{f52} = E_5 - E_2 = -13{,}606\\text{ eV}\\left(\\frac{1}{25} - \\frac{1}{4}\\right) \\approx 2{,}8573\\text{ eV}$.',
            'Przeliczamy na dżule: $E_{f52} = 2{,}8573 \\cdot 1{,}6022\\cdot 10^{-19}\\text{ J} \\approx 4{,}5778\\cdot 10^{-19}\\text{ J}$.',
            'Obliczamy prędkość odrzutu: $v_{at} = \\frac{4{,}5778\\cdot 10^{-19}\\text{ J}}{2{,}9979\\cdot 10^8\\text{ m/s} \\cdot 1{,}6735\\cdot 10^{-27}\\text{ kg}} \\approx 0{,}912\\text{ m/s}$.',
          ],
          ckeKey: [
            '4 pkt — poprawna metoda obliczenia $v_{at}$ oraz wynik z jednostką: $v_{at} \\approx 0{,}912\\text{ m/s}$.',
            '3 pkt — wyprowadzenie wzoru $v_{at} = \\frac{E_{f52}}{c m_{at}}$ (lub $\\frac{h}{\\lambda_{52} m_{at}}$) oraz zapisanie $E_{f52}$ z podstawionymi wartościami $E_5$ i $E_2$.',
            '2 pkt — ZZP + wzory na pędy atomu i fotonu, LUB ZZP + ZZE ($E_{f52} = E_5 - E_2$), LUB pełne wyznaczenie $E_{f52}$.',
            '1 pkt — samo zapisanie ZZP ($p_{at} = p_{f52}$), LUB wzorów na oba pędy, LUB ZZE ($E_{f52} = E_5 - E_2$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2026-styczen-probna-z11',
      deptId: 'phys-12',
      topicId: 'pn12-2',
      year: 2026,
      session: 'Styczeń 2026 (Próbna CKE)',
      taskNumber: 'Zadanie 11',
      source: 'CKE Styczeń 2026 (Próbna) • Zadanie 11',
      title: 'Stosunek energii kinetycznej odrzutu atomu wodoru do energii fotonu',
      maxPoints: 4,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2026-styczen-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-styczen-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-styczen-probna-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Podczas przejścia elektronu w początkowo spoczywającym atomie wodoru ze stanu $n = 6$ do stanu $k = 2$ emitowany jest foton o energii $E_{f62}$, a atom wodoru o masie $m_{at} = 1{,}6735\\cdot 10^{-27}\\text{ kg}$ doznaje odrzutu z energią kinetyczną $E_{\\text{kin at}}$ (prędkość odrzutu $v_{at} \\ll c$).',
      hint:
        'Z zasady zachowania pędu $p_{at} = p_{f62} = \\frac{E_{f62}}{c}$, skąd $E_{\\text{kin at}} = \\frac{p_{at}^2}{2m_{at}} = \\frac{E_{f62}^2}{2m_{at} c^2}$, czyli $\\frac{E_{\\text{kin at}}}{E_{f62}} = \\frac{E_{f62}}{2m_{at} c^2} \\approx \\frac{E_6 - E_2}{2m_{at} c^2}$.',
      subtasks: [
        {
          num: '11',
          maxPoints: 4,
          type: 'numeric',
          prompt:
            'Oblicz iloraz $\\frac{E_{\\text{kin at}}}{E_{f62}}$ (zaokrąglony do dwóch cyfr znaczących w notacji wykładniczej). *(Wpisz współczynnik przed $10^{-9}$, np. 1.6.)*',
          expectedValue: 1.6,
          tolerance: 0.1,
          unit: '· 10⁻⁹',
          officialAnswer: '$\\frac{E_{\\text{kin at}}}{E_{f62}} \\approx 1{,}6 \\cdot 10^{-9}$',
          solutionSteps: [
            'Z zasady zachowania pędu: $p_{at} = p_{f62}$. Ponieważ $E_{\\text{kin at}} = \\frac{p_{at}^2}{2m_{at}}$ oraz $E_{f62} = p_{f62} c$, otrzymujemy: $\\frac{E_{\\text{kin at}}}{E_{f62}} = \\frac{p_{f62}^2 / (2m_{at})}{p_{f62} c} = \\frac{E_{f62}}{2m_{at} c^2}$.',
            'Ponieważ $E_{\\text{kin at}} \\ll E_{f62}$, z zasady zachowania energii $E_{f62} \\approx E_6 - E_2 = -13{,}606\\text{ eV}\\left(\\frac{1}{36} - \\frac{1}{4}\\right) \\approx 3{,}0236\\text{ eV} \\approx 4{,}8443\\cdot 10^{-19}\\text{ J}$.',
            'Energia spoczynkowa atomu wodoru: $m_{at} c^2 = 1{,}6735\\cdot 10^{-27}\\text{ kg} \\cdot (2{,}9979\\cdot 10^8\\text{ m/s})^2 \\approx 1{,}5040\\cdot 10^{-10}\\text{ J}$.',
            'Szukany iloraz: $\\frac{E_{\\text{kin at}}}{E_{f62}} = \\frac{4{,}8443\\cdot 10^{-19}\\text{ J}}{2 \\cdot 1{,}5040\\cdot 10^{-10}\\text{ J}} \\approx 1{,}6\\cdot 10^{-9}$.',
          ],
          ckeKey: [
            '4 pkt — poprawna metoda obliczenia ilorazu oraz wynik zaokrąglony do dwóch cyfr znaczących w notacji wykładniczej: $1{,}6\\cdot 10^{-9}$.',
            '3 pkt — wyprowadzenie wzoru $\\frac{E_{\\text{kin at}}}{E_{f62}} = \\frac{E_6 - E_2}{2m_{at} c^2}$ LUB ZZP + wyrażenie energii przez pędy + podstawienie wartości poziomów $E_6, E_2$.',
            '2 pkt — spełnienie dwóch warunków z: ZZP, wyrażenie energii przez pędy, ZZE ($E_6 - E_2 = E_{f62}$), LUB samo pełne obliczenie $E_6 - E_2$.',
            '1 pkt — spełnienie jednego z powyższych warunków.',
          ],
        },
      ],
    },
    {
      id: 'cke-2025-maj-z11',
      deptId: 'phys-12',
      topicId: 'pn12-2',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 11',
      source: 'CKE Maj 2025 • Zadanie 11',
      title: 'Przejścia elektronu między poziomami energetycznymi w atomie wodoru',
      maxPoints: 4,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Rozważamy przejścia elektronu między stanami energetycznymi w atomie wodoru (przejście ze stanu $n$ do stanu $k$ oznaczamy jako $n \\to k$).',
      hint:
        'Energia $n$-tego poziomu w atomie wodoru: $E_n = \\frac{E_1}{n^2} = \\frac{-13{,}606\\text{ eV}}{n^2}$. Większa różnica energii oznacza krótszą długość fali ($E = \\frac{hc}{\\lambda}$).',
      subtasks: [
        {
          num: '11.1',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Porównaj długości fal ($\\lambda_{53}, \\lambda_{43}$) i energie ($E_{53}, E_{43}$) fotonów emitowanych podczas przejść $5 \\to 3$ oraz $4 \\to 3$. Wybierz poprawną parę (A/B/C oraz 1./2./3.):',
          options: [
            'A1: $\\lambda_{53} > \\lambda_{43}$ oraz $E_{53} > E_{43}$',
            'A2: $\\lambda_{53} > \\lambda_{43}$ oraz $E_{53} < E_{43}$',
            'B1: $\\lambda_{53} < \\lambda_{43}$ oraz $E_{53} > E_{43}$',
            'B2: $\\lambda_{53} < \\lambda_{43}$ oraz $E_{53} < E_{43}$',
          ],
          correctIndex: 2,
          officialAnswer: 'B1',
          solutionSteps: [
            'Poziom $n = 5$ leży wyżej niż poziom $n = 4$ ($E_5 > E_4$), więc różnica energii przy przeskoku na wspólny poziom $k = 3$ jest większa dla $5 \\to 3$: $E_{53} > E_{43}$ (**1**).',
            'Ponieważ $E = \\frac{hc}{\\lambda}$, większa energia fotonu odpowiada mniejszej długości fali: $\\lambda_{53} < \\lambda_{43}$ (**B**).',
          ],
          ckeKey: ['1 pkt — odpowiedź poprawna: B1.'],
        },
        {
          num: '11.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz energię $E_{42}$ (w $\\text{eV}$) fotonu emitowanego podczas przejścia $4 \\to 2$ w początkowo spoczywającym atomie wodoru (pomijamy energię kinetyczną odrzutu atomu).',
          expectedValue: 2.55,
          tolerance: 0.03,
          unit: 'eV',
          officialAnswer: '$E_{42} = 2{,}55\\text{ eV}$',
          solutionSteps: [
            'Z zasady zachowania energii (pomijając odrzut): $E_{42} = E_4 - E_2$.',
            'Podstawiamy wzór $E_n = \\frac{E_1}{n^2}$ ($E_1 \\approx -13{,}606\\text{ eV}$): $E_{42} = \\frac{-13{,}606\\text{ eV}}{4^2} - \\frac{-13{,}606\\text{ eV}}{2^2}$.',
            '$E_{42} = -0{,}850\\text{ eV} - (-3{,}402\\text{ eV}) \\approx 2{,}55\\text{ eV}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia energii fotonu oraz wynik w eV: $E_{42} = 2{,}55\\text{ eV}$.',
            '2 pkt — zapisanie $E_{42} = \\frac{E_1}{4^2} - \\frac{E_1}{2^2}$ (lub $-13{,}6\\left(\\frac{1}{16}-\\frac{1}{4}\\right)\\text{ eV}$).',
            '1 pkt — samo zapisanie $E_{42} = E_4 - E_2$ LUB poprawne obliczenie samego $E_4 \\approx -0{,}85\\text{ eV}$ albo $E_2 \\approx -3{,}4\\text{ eV}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2023-czerwiec-z9',
      deptId: 'phys-12',
      topicId: 'pn12-2',
      year: 2023,
      session: 'Czerwiec 2023',
      taskNumber: 'Zadanie 9',
      source: 'CKE Czerwiec 2023 • Zadanie 9',
      title: 'Odrzut atomu wodoru podczas emisji fotonu w przejściu 2 → 1',
      maxPoints: 6,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2023-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2023-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2023-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'W początkowo spoczywającym atomie wodoru o masie $m_{at} \\approx 1{,}6735\\cdot 10^{-27}\\text{ kg}$, w wyniku przejścia elektronu z poziomu $n = 2$ na poziom $n = 1$, wyemitowano foton. Atom wodoru doznał odrzutu (stosuj wzory mechaniki Newtona dla atomu oraz związek $E_{\\text{fot}} = c p_{\\text{fot}}$ dla fotonu).',
      hint:
        'Z zasady zachowania pędu $p_{at} = p_{\\text{fot}} = \\frac{E_{\\text{fot}}}{c}$. Stąd $E_{\\text{kin at}} = \\frac{p_{at}^2}{2m_{at}}$ oraz $v_{at} = \\frac{E_2 - E_1}{m_{at} c}$.',
      subtasks: [
        {
          num: '9.1',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Wyprowadź wzór pozwalający wyznaczyć $E_{\\text{kin at}}$ – energię kinetyczną uzyskaną przez atom wodoru w wyniku odrzutu – w zależności od $E_{\\text{fot}}$, $m_{at}$ oraz $c$.',
          officialAnswer: '$E_{\\text{kin at}} = \\frac{E_{\\text{fot}}^2}{2m_{at} c^2}$',
          solutionSteps: [
            'Z zasady zachowania pędu (przed emisją $p = 0$): $p_{at} - p_{\\text{fot}} = 0 \\Rightarrow p_{at} = p_{\\text{fot}}$.',
            'Wyrażamy energię kinetyczną atomu przez pęd: $E_{\\text{kin at}} = \\frac{p_{at}^2}{2m_{at}}$, a pęd fotonu przez jego energię: $p_{\\text{fot}} = \\frac{E_{\\text{fot}}}{c}$.',
            'Podstawiamy: $E_{\\text{kin at}} = \\frac{p_{\\text{fot}}^2}{2m_{at}} = \\frac{(E_{\\text{fot}}/c)^2}{2m_{at}} = \\frac{E_{\\text{fot}}^2}{2m_{at} c^2}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda wyprowadzenia wzoru oraz końcowa postać $E_{\\text{kin at}} = \\frac{E_{\\text{fot}}^2}{2m_{at} c^2}$.',
            '2 pkt — zapisanie ZZP ($p_{at} = p_{\\text{fot}}$) oraz wyrażenie $E_{\\text{kin at}}$ przez pęd atomu i $E_{\\text{fot}} = p_{\\text{fot}} c$.',
            '1 pkt — samo zapisanie ZZP LUB samo wyrażenie obu energii przez pędy.',
          ],
        },
        {
          num: '9.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Pomijając małą energię kinetyczną odrzutu w bilansie energii, oblicz wartość prędkości odrzutu $v_{at}$ atomu wodoru po emisji fotonu $2 \\to 1$ (w $\\text{m/s}$).',
          expectedValue: 3.26,
          tolerance: 0.05,
          unit: 'm/s',
          officialAnswer: '$v_{at} \\approx 3{,}26\\text{ m/s}$',
          solutionSteps: [
            'Z zasady zachowania pędu: $m_{at} v_{at} = \\frac{E_{\\text{fot}}}{c} \\Rightarrow v_{at} = \\frac{E_{\\text{fot}}}{m_{at} c}$.',
            'Z zasady zachowania energii (z pominięciem $E_{\\text{kin at}}$): $E_{\\text{fot}} = E_2 - E_1 = 13{,}606\\text{ eV}\\left(1 - \\frac{1}{4}\\right) \\approx 10{,}2045\\text{ eV} \\approx 1{,}635\\cdot 10^{-18}\\text{ J}$.',
            'Obliczamy prędkość: $v_{at} = \\frac{1{,}635\\cdot 10^{-18}\\text{ J}}{1{,}6735\\cdot 10^{-27}\\text{ kg} \\cdot 2{,}9979\\cdot 10^8\\text{ m/s}} \\approx 3{,}26\\text{ m/s}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $v_{at}$ oraz wynik z jednostką: $v_{at} \\approx 3{,}26\\text{ m/s}$.',
            '2 pkt — ZZP + wzory na pędy + ZZE ($v_{at} = \\frac{E_2 - E_1}{m_{at} c}$).',
            '1 pkt — samo zapisanie ZZP z pędem atomu $m_{at} v_{at} = p_{\\text{fot}}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2026-maj-z11',
      deptId: 'phys-12',
      topicId: 'pn12-3',
      year: 2026,
      session: 'Maj 2026',
      taskNumber: 'Zadanie 11',
      source: 'CKE Maj 2026 • Zadanie 11',
      title: 'Rozpad β⁻ izotopu neonu ²³Ne i wyznaczenie T₁/₂ z wykresu log₁₀(m)',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2026-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2026-maj-z11.png',
      figureCaption: 'Wykres zależności log₁₀(m) od czasu t dla próbki izotopu neonu ²³Ne (CKE Maj 2026).',
      prompt:
        'Izotop neonu $^{23}_{10}\\text{Ne}$ ulega rozpadowi $\\beta^-$, w wyniku którego powstają cząstka $\\beta^-$ (elektron), jądro pierwiastka $X$ oraz antyneutrino elektronowe $\\bar{\\nu}$ (zerowy ładunek, pomijalna masa). Badano próbkę izotopu $^{23}\\text{Ne}$ i sporządzono wykres zależności $\\log_{10} m$ od czasu $t$ (na wykresie prosta przechodzi przez punkty $(0\\text{ min}; 1{,}4)$ oraz $(3{,}3\\text{ min}; -0{,}2)$).',
      hint:
        'W rozpadzie $\\beta^-$ liczba masowa $A$ nie zmienia się, a liczba atomowa $Z$ rośnie o $1$. Z prawa rozpadu $m(t) = m_0\\left(\\frac{1}{2}\\right)^{t/T}$ po zlogarytmowaniu: $\\log_{10} m(t) = \\log_{10} m_0 + \\frac{\\log_{10}(1/2)}{T} t$.',
      subtasks: [
        {
          num: '11.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Uzupełnij schemat równania rozpadu $\\beta^-$: $^{23}_{10}\\text{Ne} \\to {}^A_Z X + \\beta^- + {}^0_0\\bar{\\nu}$ (podaj liczby $A$, $Z$ oraz symbol lub nazwę pierwiastka $X$).',
          officialAnswer: '$^{23}_{10}\\text{Ne} \\to {}^{23}_{11}\\text{Na} + \\beta^- + {}^0_0\\bar{\\nu}$; pierwiastek $X$: **Na** (sód).',
          solutionSteps: [
            'Z zasady zachowania liczby nukleonów: $A = 23 - 0 = 23$.',
            'Z zasady zachowania ładunku (elektron ma ładunek $-1$): $10 = Z + (-1) \\Rightarrow Z = 11$.',
            'Z układu okresowego w Karcie Wzorów pierwiastek o $Z = 11$ to **sód ($\\text{Na}$)**.',
          ],
          ckeKey: [
            '2 pkt — poprawne liczby ($A = 23, Z = 11$) oraz symbol/nazwa pierwiastka ($^{23}_{11}\\text{Na}$, Na albo sód).',
            '1 pkt — tylko poprawne liczby ($23$ i $11$) LUB tylko symbol/nazwa pierwiastka.',
          ],
        },
        {
          num: '11.2',
          maxPoints: 1,
          type: 'tf',
          prompt:
            'W chwili tuż przed rozpadem jądro $^{23}\\text{Ne}$ było nieruchome. Oceń prawdziwość stwierdzeń (P/F).',
          statements: [
            {
              text: 'Masa jądra neonu $^{23}\\text{Ne}$ jest większa od łącznej sumy mas produktów rozpadu $\\beta^-$ tego jądra.',
              answer: 'P',
            },
            {
              text: 'Produkty rozpadu $\\beta^-$ jądra neonu $^{23}\\text{Ne}$ uzyskują energię kinetyczną.',
              answer: 'P',
            },
          ],
          officialAnswer: '1. P, 2. P',
          solutionSteps: [
            '1. **Prawda** i 2. **Prawda**: Rozpad samorzutny spoczywającego jądra jest egzoenergetyczny ($m_{\\text{przed}} c^2 = m_{\\text{po}} c^2 + E_{\\text{kin}}$) — ubytek masy zamienia się w energię kinetyczną produktów.',
          ],
          ckeKey: ['1 pkt — odpowiedź poprawna: P, P.'],
        },
        {
          num: '11.3',
          maxPoints: 4,
          type: 'numeric',
          prompt:
            'Na podstawie wykresu $\\log_{10} m(t)$ oblicz $T$ – czas połowicznego rozpadu jąder $^{23}\\text{Ne}$ (w minutach). Zapisz obliczenia.',
          expectedValue: 0.62,
          tolerance: 0.03,
          unit: 'min',
          officialAnswer: '$T \\approx 0{,}62\\text{ min}$ (CKE akceptuje przedział $0{,}60$ – $0{,}65\\text{ min}$)',
          solutionSteps: [
            'Sposób 1 (z nachylenia prostej): Po zlogarytmowaniu prawa rozpadu $m(t) = m_0 (1/2)^{t/T}$ mamy $\\log_{10} m(t) = \\frac{\\log_{10}(1/2)}{T} t + \\log_{10} m_0 = A t + B$.',
            'Współczynnik kierunkowy prostej z punktów $(0; 1{,}4)$ i $(3{,}3\\text{ min}; -0{,}2)$: $A = \\frac{-0{,}2 - 1{,}4}{3{,}3 - 0}\\text{ min}^{-1} \\approx -0{,}485\\text{ min}^{-1}$.',
            'Stąd $T = \\frac{\\log_{10}(0{,}5)}{A} = \\frac{-0{,}301}{-0{,}485}\\text{ min} \\approx 0{,}62\\text{ min}$.',
            '(Sposób 2: dla $t = 0$ jest $\\log_{10} m_0 = 1{,}4$, więc dla $m_0/2$ mamy $\\log_{10}(m_0/2) = 1{,}4 - 0{,}301 \\approx 1{,}10$, czemu na wykresie odpowiada $T \\approx 0{,}62\\text{ min}$.)',
          ],
          ckeKey: [
            '4 pkt — poprawna metoda obliczenia $T$ oraz wynik z jednostką w przedziale $[0{,}60; 0{,}65]\\text{ min}$.',
            '3 pkt — wyznaczenie $\\log_{10}(m_0/2) \\approx 1{,}1$ (sposób 1) LUB wyznaczenie nachylenia $A \\approx -0{,}485\\text{ min}^{-1}$ (sposób 2) LUB równanie z wyeliminowanym $m_0$ dla dwóch punktów wykresu.',
            '2 pkt — odczyt $\\log_{10} m_0 = 1{,}4$ i warunek $m_T = m_0/2$ (lub $m_0 = 10^{1{,}4}$), LUB zlogarytmowanie prawa rozpadu z identyfikacją $A = \\frac{\\log_{10}(1/2)}{T}$.',
            '1 pkt — odczyt $\\log_{10} m_0 = 1{,}4$ LUB samo zlogarytmowanie prawa rozpadu.',
          ],
        },
      ],
    },
    {
      id: 'cke-2026-czerwiec-z11',
      deptId: 'phys-12',
      topicId: 'pn12-3',
      year: 2026,
      session: 'Czerwiec 2026',
      taskNumber: 'Zadanie 11',
      source: 'CKE Czerwiec 2026 • Zadanie 11',
      title: 'Rozpad β⁻ jądra żelaza ⁵⁹Fe do stanów wzbudzonych kobaltu ⁵⁹Co i emisja γ',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2026-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2026-czerwiec-z11.png',
      figureCaption: 'Diagramy energetyczne rozpadu β⁻ jądra ⁵⁹Fe przez stany wzbudzone X i Y jądra ⁵⁹Co (CKE Czerwiec 2026).',
      prompt:
        'Spoczywające jądro żelaza $^{59}\\text{Fe}$ ulega rozpadowi $\\beta^-$ na jądro kobaltu $^{59}\\text{Co}$, elektron $\\beta^-$ i antyneutrino $\\bar{\\nu}$ (masę $\\bar{\\nu}$ pomijamy). Rozpad może prowadzić do dwóch stanów wzbudzonych kobaltu: $X$ ($E_{\\text{X Co}} = E_{0\\text{ Co}} + 1{,}10\\text{ MeV}$) lub $Y$ ($E_{\\text{Y Co}} = E_{0\\text{ Co}} + 1{,}29\\text{ MeV}$), po czym następuje emisja fotonu $\\gamma$ do stanu podstawowego. Całkowita energia wydzielona w całym procesie ($E_{k,\\beta} + E_{k,\\bar{\\nu}} + E_\\gamma$) wynosi w obu przypadkach $E_r = 1{,}57\\text{ MeV}$. Pomijamy energię kinetyczną jądra kobaltu.',
      hint:
        'Całkowita energia reakcji dzieli się między rozpad $\\beta^-$ a późniejszy foton $\\gamma$: $E_r = E_\\gamma + E_{k,\\beta} + E_{k,\\bar{\\nu}}$. Im niższy stan wzbudzony kobaltu ($X$), tym mniejszy foton $\\gamma$ i większa maksymalna energia cząstki $\\beta^-$.',
      subtasks: [
        {
          num: '11.1',
          maxPoints: 1,
          type: 'open',
          prompt:
            'Uzupełnij schemat równania rozpadu $\\beta^-$: $^{59}_{\\dots}\\text{Fe} \\to {}^{\\dots}_{\\dots}\\text{Co} + \\beta^- + {}^0_0\\bar{\\nu}$.',
          officialAnswer: '$^{59}_{26}\\text{Fe} \\to {}^{59}_{27}\\text{Co} + \\beta^- + {}^0_0\\bar{\\nu}$',
          solutionSteps: [
            'Z układu okresowego liczba atomowa żelaza wynosi $Z_{\\text{Fe}} = 26$, a kobaltu $Z_{\\text{Co}} = 27$.',
            'Liczba masowa nie ulega zmianie ($A = 59$): $^{59}_{26}\\text{Fe} \\to {}^{59}_{27}\\text{Co} + \\beta^- + {}^0_0\\bar{\\nu}$.',
          ],
          ckeKey: ['1 pkt — poprawne wpisanie wszystkich liczb: $26$ dla Fe oraz $27$ i $59$ dla Co.'],
        },
        {
          num: '11.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz maksymalną możliwą energię kinetyczną cząstki $\\beta^-$ (w $\\text{MeV}$), gdy energia kinetyczna antyneutrina jest pomijalnie mała.',
          expectedValue: 0.47,
          tolerance: 0.02,
          unit: 'MeV',
          officialAnswer: '$E_{\\text{kin max }\\beta} = 0{,}47\\text{ MeV}$',
          solutionSteps: [
            'Cząstka $\\beta^-$ uzyskuje największą energię, gdy rozpad prowadzi do niższego stanu wzbudzonego $X$ (Diagram 1.), w którym foton $\\gamma$ unosi najmniejszą energię: $E_{\\gamma X} = E_{\\text{X Co}} - E_{0\\text{ Co}} = 1{,}10\\text{ MeV}$.',
            'Z zasady zachowania energii (dla $E_{k,\\bar{\\nu}} \\approx 0$): $E_r = E_{\\gamma X} + E_{\\text{kin max }\\beta}$.',
            'Obliczamy: $E_{\\text{kin max }\\beta} = 1{,}57\\text{ MeV} - 1{,}10\\text{ MeV} = 0{,}47\\text{ MeV}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia maksymalnej energii cząstki $\\beta^-$ oraz wynik z jednostką: $0{,}47\\text{ MeV}$.',
            '2 pkt — spełnienie dwóch z trzech warunków: ZZE ($E_r = E_\\gamma + E_{k\\max\\beta}$), identyfikacja $E_{\\gamma n} = E_{n\\text{ Co}} - E_{0\\text{ Co}}$, wybór Diagramu 1. (stan X).',
            '1 pkt — spełnienie jednego z powyższych trzech warunków.',
          ],
        },
        {
          num: '11.3',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Jądro kobaltu $^{59}\\text{Co}$ może przejść w wyniku przemiany $\\gamma$ ze stanu wzbudzonego $Y$ do stanu wzbudzonego $X$. Oblicz energię emitowanego fotonu $E_{\\gamma YX}$ (w $\\text{MeV}$).',
          expectedValue: 0.19,
          tolerance: 0.01,
          unit: 'MeV',
          officialAnswer: '$E_{\\gamma YX} = 0{,}19\\text{ MeV}$',
          solutionSteps: [
            'Energia emitowanego fotonu $\\gamma$ równa jest różnicy energii spoczynkowych obu stanów: $E_{\\gamma YX} = E_{\\text{Y Co}} - E_{\\text{X Co}}$.',
            '$E_{\\gamma YX} = (E_{0\\text{ Co}} + 1{,}29\\text{ MeV}) - (E_{0\\text{ Co}} + 1{,}10\\text{ MeV}) = 0{,}19\\text{ MeV}$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia $E_{\\gamma YX}$ oraz wynik z jednostką: $0{,}19\\text{ MeV}$.',
            '1 pkt — zapisanie $E_{\\gamma YX} = E_{\\text{Y Co}} - E_{\\text{X Co}}$.',
          ],
        },
        {
          num: '11.4',
          maxPoints: 1,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych stwierdzeń (P – prawdziwe, F – fałszywe).',
          statements: [
            {
              text: 'Jądro kobaltu $^{59}\\text{Co(Y)}$ (w stanie wzbudzonym $Y$) ma większą masę od jądra kobaltu $^{59}\\text{Co(X)}$ (w stanie wzbudzonym $X$).',
              answer: 'P',
            },
            {
              text: 'Energia wiązania jądra kobaltu $^{59}\\text{Co(Y)}$ jest większa od energii wiązania jądra kobaltu $^{59}\\text{Co(X)}$.',
              answer: 'F',
            },
          ],
          officialAnswer: '1. P, 2. F',
          solutionSteps: [
            '1. **Prawda**: $E_{\\text{Y Co}} > E_{\\text{X Co}}$, a z równoważności masy i energii $m = E_0 / c^2$, więc jądro w wyższym stanie wzbudzonym ma większą masę.',
            '2. **Fałsz**: Energia wiązania to $E_w = (Zm_p + Nm_n - m_{\\text{jądra}})c^2$; większa masa jądra wzbudzonego $Y$ oznacza **mniejszy** deficyt masy i **mniejszą** energię wiązania.',
          ],
          ckeKey: ['1 pkt — poprawne zaznaczenia w obu stwierdzeniach (P, F).'],
        },
      ],
    },
    {
      id: 'cke-2025-maj-z12',
      deptId: 'phys-12',
      topicId: 'pn12-3',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 12',
      source: 'CKE Maj 2025 • Zadanie 12',
      title: 'Rozpad α plutonu ²³⁸Pu — podział energii kinetycznej i czas połowicznego rozpadu',
      maxPoints: 8,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2025-maj-z12.png',
      figureCaption: 'Schemat rozpadu α izotopu plutonu ²³⁸Pu (CKE Maj 2025).',
      prompt:
        'Spoczywające jądro plutonu $^{238}_{94}\\text{Pu}$ ulega rozpadowi $\\alpha$, w wyniku którego powstają cząstka $\\alpha$ oraz jądro pierwiastka $X$ (iloraz mas $\\frac{m_X}{m_\\alpha} \\approx 58{,}5$, prędkości nierelatywistyczne). Próbka $\\mathcal{Z}$ izotopu $^{238}_{94}\\text{Pu}$ generowała w chwili $t_0$ moc cieplną $P_0 = 100\\text{ J/s}$, a po czasie $t = 5\\text{ lat}$ moc spadła do $P_t = 96{,}13\\text{ J/s}$ (moc cieplna jest wprost proporcjonalna do liczby jąder $^{238}_{94}\\text{Pu}$ w próbce).',
      hint:
        'W rozpadzie $\\alpha$ emitowane jest jądro $^4_2\\text{He}$. Z zasady zachowania pędu $p_X = p_\\alpha$, więc $E_k = \\frac{p^2}{2m} \\propto \\frac{1}{m}$. Dla mocy cieplnej: $\\frac{P_t}{P_0} = \\left(\\frac{1}{2}\\right)^{t/T}$.',
      subtasks: [
        {
          num: '12.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Uzupełnij schemat równania rozpadu $\\alpha$: $^{238}_{94}\\text{Pu} \\to {}^A_Z X + \\alpha$ oraz podaj symbol lub nazwę pierwiastka $X$.',
          officialAnswer: '$^{238}_{94}\\text{Pu} \\to {}^{234}_{92}\\text{U} + \\alpha$; pierwiastek $X$: **U** (uran).',
          solutionSteps: [
            'Cząstka $\\alpha$ to $^4_2\\text{He}$, więc $A = 238 - 4 = 234$ oraz $Z = 94 - 2 = 92$.',
            'Z układu okresowego pierwiastek o $Z = 92$ to **uran ($\\text{U}$)**.',
          ],
          ckeKey: [
            '2 pkt — poprawne liczby ($A = 234, Z = 92$) oraz symbol/nazwa pierwiastka ($^{234}_{92}\\text{U}$, U albo uran).',
            '1 pkt — tylko poprawne liczby LUB tylko symbol/nazwa pierwiastka.',
          ],
        },
        {
          num: '12.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz iloraz $\\frac{E_{\\text{kin X}}}{E_{\\text{kin }\\alpha}}$ energii kinetycznych jądra $X$ i cząstki $\\alpha$ tuż po rozpadzie (podaj wynik dziesiętny z dokładnością do $0{,}001$).',
          expectedValue: 0.017,
          tolerance: 0.001,
          unit: '',
          officialAnswer: '$\\frac{E_{\\text{kin X}}}{E_{\\text{kin }\\alpha}} = \\frac{1}{58{,}5} \\approx 0{,}017$',
          solutionSteps: [
            'Z zasady zachowania pędu (jądro początkowo spoczywało): $p_X - p_\\alpha = 0 \\Rightarrow p_X = p_\\alpha$.',
            'Korzystając z $E_k = \\frac{p^2}{2m}$, mamy: $\\frac{E_{\\text{kin X}}}{E_{\\text{kin }\\alpha}} = \\frac{p_X^2 / (2m_X)}{p_\\alpha^2 / (2m_\\alpha)} = \\frac{m_\\alpha}{m_X}$.',
            'Podstawiamy dany stosunek mas: $\\frac{E_{\\text{kin X}}}{E_{\\text{kin }\\alpha}} = \\frac{1}{58{,}5} \\approx 0{,}0171 \\approx 0{,}017$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia ilorazu oraz wynik ($\\frac{1}{58{,}5}$ albo $0{,}017$).',
            '2 pkt — zapisanie ZZP ($p_X = p_\\alpha$ lub $m_X v_X = m_\\alpha v_\\alpha$) oraz zapisanie stosunku energii kinetycznych.',
            '1 pkt — samo zapisanie ZZP LUB samo zapisanie stosunku wzorów na energie kinetyczne.',
          ],
        },
        {
          num: '12.3',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz $T$ – czas połowicznego rozpadu izotopu $^{238}_{94}\\text{Pu}$ (w latach, zaokrąglony do dwóch cyfr znaczących). Zapisz obliczenia.',
          expectedValue: 88,
          tolerance: 1,
          unit: 'lat',
          officialAnswer: '$T \\approx 88\\text{ lat}$',
          solutionSteps: [
            'Ponieważ $P(t) \\propto N(t)$, z prawa rozpadu promieniotwórczego: $\\frac{P_t}{P_0} = \\left(\\frac{1}{2}\\right)^{t/T}$.',
            'Podstawiamy dane: $\\frac{96{,}13}{100} = 0{,}9613 = \\left(\\frac{1}{2}\\right)^{5/T}$.',
            'Logarytmujemy stronami: $\\log_{10}(0{,}9613) = \\frac{5\\text{ lat}}{T} \\log_{10}(0{,}5) \\Rightarrow T = 5\\text{ lat} \\cdot \\frac{\\log_{10}(0{,}5)}{\\log_{10}(0{,}9613)} \\approx 87{,}8\\text{ lat} \\approx 88\\text{ lat}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $T$ oraz wynik w latach zaokrąglony do 2 cyfr znaczących: $T \\approx 88\\text{ lat}$.',
            '2 pkt — zapisanie równania $0{,}9613 = (1/2)^{5/T}$ LUB wyznaczenie $\\frac{t}{T} = \\log_{1/2}(P_t/P_0)$.',
            '1 pkt — zapisanie prawa rozpadu wraz z proporcjonalnością mocy do liczby jąder ($\\frac{P_t}{P_0} = (1/2)^{t/T}$).',
          ],
        },
      ],
    },
    {
      id: 'cke-2024-maj-z11',
      deptId: 'phys-12',
      topicId: 'pn12-3',
      year: 2024,
      session: 'Maj 2024',
      taskNumber: 'Zadanie 11',
      source: 'CKE Maj 2024 • Zadanie 11',
      title: 'Rozpad β⁺ fluoru ¹⁸F (tomografia PET) — wykres N_r/N_0 i deficyt masy',
      maxPoints: 6,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2024-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2024-maj-z11.png',
      figureCaption: 'Zależność ułamka rozpadłych jąder N_r / N_0 od czasu t dla izotopu ¹⁸F (CKE Maj 2024).',
      prompt:
        'Spoczywające jądro fluoru $^{18}_9\\text{F}$ ulega rozpadowi $\\beta^+$ z emisją cząstki $\\beta^+$, jądra $X$ i neutrina $\\nu$ (pomijalna masa). Masy wynoszą: $m_{\\text{F}} = 17{,}99600\\text{ u}$, $m_X = 17{,}99477\\text{ u}$, $m_\\beta = 0{,}00055\\text{ u}$, przy czym $1\\text{ u}\\cdot c^2 \\approx 931{,}5\\text{ MeV}$. Na wykresie przedstawiono zależność ilorazu $N_r / N_0$ (liczby jąder, które uległy rozpadowi, do początkowej liczby jąder) od czasu $t$.',
      hint:
        'Czas połowicznego rozpadu $T$ to chwila, gdy rozpadła się połowa jąder, czyli $N_r / N_0 = 0{,}5$. W rozpadzie $\\beta^+$ liczba atomowa maleje o $1$. Łączna energia kinetyczna produktów to $\\Delta m \\cdot c^2$.',
      subtasks: [
        {
          num: '11.1',
          maxPoints: 1,
          type: 'numeric',
          prompt: 'Odczytaj z wykresu czas połowicznego rozpadu jądra fluoru $^{18}_9\\text{F}$ (w minutach).',
          expectedValue: 110,
          tolerance: 3,
          unit: 'min',
          officialAnswer: '$110\\text{ minut}$',
          solutionSteps: [
            'Po upływie jednego okresu połowicznego rozpadu $T$ rozpadowi ulega połowa początkowej liczby jąder, czyli $\\frac{N_r}{N_0} = 0{,}5$.',
            'Z wykresu wartości $N_r / N_0 = 0{,}5$ odpowiada czas $T = 110\\text{ min}$.',
          ],
          ckeKey: ['1 pkt — wpisanie prawidłowego czasu połowicznego rozpadu: $110\\text{ min}$.'],
        },
        {
          num: '11.2',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Uzupełnij schemat równania rozpadu $\\beta^+$ (z pominięciem neutrina): $^{18}_9\\text{F} \\to {}^A_Z X + \\beta^+$ oraz podaj symbol lub nazwę pierwiastka $X$.',
          officialAnswer: '$^{18}_9\\text{F} \\to {}^{18}_8\\text{O} + \\beta^+$; pierwiastek $X$: **O** (tlen).',
          solutionSteps: [
            'Cząstka $\\beta^+$ (pozyton) ma ładunek $+1$ i liczbę masową $0$, zatem $A = 18$ i $Z = 9 - 1 = 8$.',
            'Pierwiastek o liczbie atomowej $Z = 8$ to **tlen ($\\text{O}$)**.',
          ],
          ckeKey: [
            '2 pkt — poprawne liczby ($A = 18, Z = 8$) oraz symbol/nazwa pierwiastka ($^{18}_8\\text{O}$, O albo tlen).',
            '1 pkt — tylko poprawne liczby LUB tylko symbol/nazwa pierwiastka.',
          ],
        },
        {
          num: '11.3',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz łączną energię kinetyczną produktów rozpadu $\\beta^+$ jądra $^{18}_9\\text{F}$ (w $\\text{MeV}$, zaokrągloną do dwóch cyfr znaczących).',
          expectedValue: 0.63,
          tolerance: 0.02,
          unit: 'MeV',
          officialAnswer: '$E_{\\text{kin}} \\approx 0{,}63\\text{ MeV}$',
          solutionSteps: [
            'Z zasady zachowania energii ($E_{k,\\text{F}} = 0$, $m_\\nu \\approx 0$): $m_{\\text{F}} c^2 = m_X c^2 + m_\\beta c^2 + E_{\\text{kin}}$.',
            'Ubytek masy: $\\Delta m = 17{,}99600\\text{ u} - 17{,}99477\\text{ u} - 0{,}00055\\text{ u} = 0{,}00068\\text{ u}$.',
            'Łączna energia kinetyczna produktów: $E_{\\text{kin}} = 0{,}00068 \\cdot 931{,}5\\text{ MeV} \\approx 0{,}633\\text{ MeV} \\approx 0{,}63\\text{ MeV}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia łącznej energii kinetycznej oraz wynik w MeV (2 cyfry znaczące): $0{,}63\\text{ MeV}$.',
            '2 pkt — zapisanie $m_{\\text{F}} c^2 = m_X c^2 + m_\\beta c^2 + E_{\\text{kin}}$.',
            '1 pkt — zapisanie ogólnego bilansu energii spoczynkowych i kinetycznych przed i po rozpadzie.',
          ],
        },
      ],
    },
    {
      id: 'cke-2024-czerwiec-z10',
      deptId: 'phys-12',
      topicId: 'pn12-3',
      year: 2024,
      session: 'Czerwiec 2024',
      taskNumber: 'Zadanie 10',
      source: 'CKE Czerwiec 2024 • Zadanie 10',
      title: 'Datowanie radiowęglowe ¹⁴C — rozpad β⁻, ułamek masy i bilans energii',
      maxPoints: 8,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2024-czerwiec-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-czerwiec-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-czerwiec-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2024-czerwiec-z10.png',
      figureCaption: 'Schemat rozpadu β⁻ izotopu węgla ¹⁴C (CKE Czerwiec 2024).',
      prompt:
        'Izotop węgla $^{14}_6\\text{C}$ ($T = 5730\\text{ lat}$) ulega rozpadowi $\\beta^-$ na jądro pierwiastka $X$, cząstkę $\\beta^-$ i antyneutrino $\\bar{\\nu}$ (pomijalna masa). Masy wynoszą: $m_{\\text{C}} = 13{,}99995\\text{ u}$, $m_X = 13{,}99923\\text{ u}$, $m_\\beta = 0{,}00055\\text{ u}$, przy czym $1\\text{ u}\\cdot c^2 \\approx 931{,}5\\text{ MeV}$.',
      hint:
        'Prawo rozpadu promieniotwórczego: $\\frac{m(t)}{m_0} = \\left(\\frac{1}{2}\\right)^{t/T}$. Zauważ, że $2865\\text{ lat} = \\frac{1}{2} \\cdot 5730\\text{ lat}$, więc ułamek wynosi $\\sqrt{\\frac{1}{2}}$ (nie $\\frac{3}{4}$!).',
      subtasks: [
        {
          num: '10.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Uzupełnij schemat równania rozpadu $\\beta^-$ (z pominięciem antyneutrina): $^{14}_6\\text{C} \\to {}^A_Z X + \\beta^-$ oraz podaj symbol lub nazwę pierwiastka $X$.',
          officialAnswer: '$^{14}_6\\text{C} \\to {}^{14}_7\\text{N} + \\beta^-$; pierwiastek $X$: **N** (azot).',
          solutionSteps: [
            'W rozpadzie $\\beta^-$ liczba masowa pozostaje równa $A = 14$, a liczba atomowa wzrasta o $1$: $Z = 6 + 1 = 7$.',
            'Pierwiastek o $Z = 7$ to **azot ($\\text{N}$)**.',
          ],
          ckeKey: [
            '2 pkt — poprawne liczby ($A = 14, Z = 7$) oraz symbol/nazwa pierwiastka ($^{14}_7\\text{N}$, N albo azot).',
            '1 pkt — tylko poprawne liczby LUB tylko symbol/nazwa pierwiastka.',
          ],
        },
        {
          num: '10.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Wiek pewnego przedmiotu oszacowano na $t = 2865\\text{ lat}$. Oblicz iloraz $\\frac{m_{\\text{C}}}{m_0}$ aktualnej masy izotopu $^{14}\\text{C}$ do masy początkowej sprzed $2865\\text{ lat}$ (zaokrąglony do dwóch cyfr znaczących).',
          expectedValue: 0.71,
          tolerance: 0.02,
          unit: '',
          officialAnswer: '$\\frac{m_{\\text{C}}}{m_0} \\approx 0{,}71$',
          solutionSteps: [
            'Z prawa rozpadu promieniotwórczego: $\\frac{m_{\\text{C}}}{m_0} = \\left(\\frac{1}{2}\\right)^{t/T}$.',
            'Obliczamy wykładnik: $\\frac{t}{T} = \\frac{2865\\text{ lat}}{5730\\text{ lat}} = \\frac{1}{2}$.',
            'Stąd $\\frac{m_{\\text{C}}}{m_0} = \\left(\\frac{1}{2}\\right)^{1/2} = \\sqrt{\\frac{1}{2}} \\approx 0{,}707 \\approx 0{,}71$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia ilorazu oraz wynik zaokrąglony do 2 cyfr znaczących: $0{,}71$.',
            '2 pkt — zapisanie $\\frac{m_{\\text{C}}}{m_0} = (1/2)^{1/2}$ (lub $\\sqrt{1/2}$).',
            '1 pkt — samo zapisanie prawa rozpadu $m_{\\text{C}} = m_0(1/2)^{t/T}$ LUB obliczenie $t/T = 1/2$.',
          ],
        },
        {
          num: '10.3',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz łączną energię kinetyczną produktów rozpadu $\\beta^-$ spoczywającego jądra $^{14}\\text{C}$ (w $\\text{MeV}$). Zapisz obliczenia.',
          expectedValue: 0.16,
          tolerance: 0.01,
          unit: 'MeV',
          officialAnswer: '$E_{\\text{kin}} \\approx 0{,}16\\text{ MeV}$',
          solutionSteps: [
            'Z zasady zachowania energii ($E_{k,\\text{C}} = 0$, $m_{\\bar{\\nu}} \\approx 0$): $m_{\\text{C}} c^2 = m_X c^2 + m_\\beta c^2 + E_{\\text{kin}}$.',
            'Ubytek masy: $\\Delta m = 13{,}99995\\text{ u} - 13{,}99923\\text{ u} - 0{,}00055\\text{ u} = 0{,}00017\\text{ u}$.',
            'Energia kinetyczna produktów: $E_{\\text{kin}} = 0{,}00017 \\cdot 931{,}5\\text{ MeV} \\approx 0{,}158\\text{ MeV} \\approx 0{,}16\\text{ MeV}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia łącznej energii kinetycznej oraz wynik w MeV ($\\approx 0{,}16\\text{ MeV}$).',
            '2 pkt — zapisanie $m_{\\text{C}} c^2 = m_X c^2 + m_\\beta c^2 + E_{\\text{kin}}$.',
            '1 pkt — ogólny bilans energii przed i po rozpadzie.',
          ],
        },
      ],
    },
    {
      id: 'cke-2026-maj-z10',
      deptId: 'phys-12',
      topicId: 'pn12-4',
      year: 2026,
      session: 'Maj 2026',
      taskNumber: 'Zadanie 10',
      source: 'CKE Maj 2026 • Zadanie 10',
      title: 'Prędkość relatywistycznej cząstki β⁻ na podstawie energii kinetycznej',
      maxPoints: 3,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2026-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2026-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Cząstka $\\beta^-$ emitowana podczas rozpadu pewnego jądra ma energię kinetyczną $E_{\\text{kin}} = 1{,}311\\text{ MeV}$, a jej energia spoczynkowa jest równa $E_0 = 0{,}511\\text{ MeV}$. Wartość prędkości tej cząstki oznaczamy jako $v$, a prędkości światła w próżni jako $c$.',
      hint:
        'Z Karty Wzorów CKE: $E = E_{\\text{kin}} + E_0 = \\frac{E_0}{\\sqrt{1 - (v/c)^2}}$. Wyznacz stąd iloraz $\\frac{v}{c}$.',
      subtasks: [
        {
          num: '10',
          maxPoints: 3,
          type: 'numeric',
          prompt: 'Oblicz $\\frac{v}{c}$ (zaokrąglone do dwóch cyfr znaczących). Zapisz obliczenia.',
          expectedValue: 0.96,
          tolerance: 0.01,
          unit: '',
          officialAnswer: '$\\frac{v}{c} \\approx 0{,}96$',
          solutionSteps: [
            'Energia całkowita cząstki wynosi $E = E_{\\text{kin}} + E_0 = 1{,}311 + 0{,}511 = 1{,}822\\text{ MeV}$.',
            'Z relatywistycznego wzoru na energię całkowitą: $E = \\frac{E_0}{\\sqrt{1 - (v/c)^2}} \\Rightarrow \\sqrt{1 - (v/c)^2} = \\frac{E_0}{E} = \\frac{0{,}511}{1{,}822} \\approx 0{,}2805$.',
            'Podnosimy do kwadratu i wyznaczamy $v/c$: $\\frac{v}{c} = \\sqrt{1 - (0{,}2805)^2} = \\sqrt{1 - 0{,}0787} = \\sqrt{0{,}9213} \\approx 0{,}96$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $v/c$ oraz wynik zaokrąglony do 2 cyfr znaczących: $v/c \\approx 0{,}96$.',
            '2 pkt — zapisanie jednego równania łączącego $E_0$, $E_{\\text{kin}}$ i $v/c$: $\\frac{E_0}{\\sqrt{1-(v/c)^2}} = E_{\\text{kin}} + E_0$.',
            '1 pkt — zapisanie $E = \\frac{mc^2}{\\sqrt{1-(v/c)^2}}$ oraz $E = E_{\\text{kin}} + E_0$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2025-maj-z10',
      deptId: 'phys-12',
      topicId: 'pn12-4',
      year: 2025,
      session: 'Maj 2025',
      taskNumber: 'Zadanie 10',
      source: 'CKE Maj 2025 • Zadanie 10',
      title: 'Energia spoczynkowa relatywistycznej cząstki poruszającej się z prędkością c/2',
      maxPoints: 3,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2025-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2025-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Pewna cząstka porusza się w inercjalnym układzie odniesienia $\\mathcal{U}$ z prędkością $v = \\frac{1}{2}c$. Jej energia kinetyczna w tym układzie wynosi $E_k = 79{,}05\\text{ keV}$.',
      hint:
        'Z Karty Wzorów CKE: $E_k = E - E_0 = E_0\\left(\\frac{1}{\\sqrt{1 - (v/c)^2}} - 1\\right)$. Dla $v = c/2$ czynnik Lorentza wynosi $\\gamma = \\frac{2}{\\sqrt{3}} \\approx 1{,}1547$.',
      subtasks: [
        {
          num: '10',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz $E_0$ – energię spoczynkową tej cząstki (w $\\text{keV}$, zaokrągloną do trzech cyfr znaczących). Zapisz obliczenia.',
          expectedValue: 511,
          tolerance: 2,
          unit: 'keV',
          officialAnswer: '$E_0 \\approx 511\\text{ keV}$ (CKE akceptuje także $510\\text{ keV}$)',
          solutionSteps: [
            'Energia kinetyczna relatywistyczna: $E_k = \\frac{E_0}{\\sqrt{1 - (v/c)^2}} - E_0 = E_0\\left(\\frac{1}{\\sqrt{1 - (1/2)^2}} - 1\\right)$.',
            'Obliczamy współczynnik przy $E_0$: $\\frac{1}{\\sqrt{0{,}75}} - 1 \\approx 1{,}15470 - 1 = 0{,}15470$.',
            'Stąd $E_0 = \\frac{79{,}05\\text{ keV}}{0{,}15470} \\approx 510{,}99\\text{ keV} \\approx 511\\text{ keV}$ (jest to elektron/pozyton!).',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $E_0$ oraz wynik w keV (3 cyfry znaczące): $511\\text{ keV}$ (lub $510\\text{ keV}$).',
            '2 pkt — zapisanie $E_k = \\frac{E_0}{\\sqrt{1 - (1/2)^2}} - E_0$.',
            '1 pkt — zapisanie $E = E_k + E_0$ oraz $E = \\frac{mc^2}{\\sqrt{1 - (v/c)^2}}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2024-grudzien-probna-z8',
      deptId: 'phys-12',
      topicId: 'pn12-4',
      year: 2024,
      session: 'Grudzień 2024 (Próbna CKE)',
      taskNumber: 'Zadanie 8',
      source: 'CKE Grudzień 2024 (Próbna) • Zadanie 8',
      title: 'Prawo Hubble’a i izotropowe rozszerzanie Wszechświata',
      maxPoints: 3,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2024-grudzien-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2024-grudzien-probna-z8.png',
      figureCaption: 'Diagramy położeń i prędkości galaktyk α i β względem obserwatora O (CKE Grudzień 2024).',
      prompt:
        'Na diagramie 1. przedstawiono aktualne położenia obserwatora $\\mathcal{O}$ i dwóch dalekich galaktyk $\\alpha$ (w odległości $d_\\alpha = 6$ kratek) oraz $\\beta$ (w odległości $d_\\beta = 9$ kratek poziomo w prawo od $\\mathcal{O}$). Prędkość ucieczki galaktyki $\\alpha$ na diagramie 2. wynosi $v_\\alpha = 4$ kratki. Wszechświat rozszerza się izotropowo zgodnie z prawem Hubble’a (pomijamy ruchy lokalne).',
      hint:
        'Prawo Hubble’a: $v = H d$, więc $\\frac{v_\\beta}{v_\\alpha} = \\frac{d_\\beta}{d_\\alpha}$, a kierunek wektora prędkości jest wzdłuż prostej $\\mathcal{O}$–galaktyka (od obserwatora). Izotropowość zachowuje stosunek odległości $d_\\alpha / d_\\beta$ w przeszłości.',
      subtasks: [
        {
          num: '8.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Na diagramie 2. narysuj wektor aktualnej prędkości $\\vec{v}_\\beta$ galaktyki $\\beta$ względem obserwatora $\\mathcal{O}$ (kierunek, zwrot i dokładna długość w kratkach).',
          officialAnswer:
            'Wektor $\\vec{v}_\\beta$ zaczepiony w punkcie $\\beta$, skierowany poziomo w prawo (od $\\mathcal{O}$), o długości dokładnie $6$ kratek.',
          solutionSteps: [
            'Z prawa Hubble’a prędkość oddalania się jest wprost proporcjonalna do odległości: $\\frac{v_\\alpha}{v_\\beta} = \\frac{d_\\alpha}{d_\\beta}$.',
            'Z siatki: $d_\\alpha = 6$, $d_\\beta = 9$, $v_\\alpha = 4$, zatem $v_\\beta = 4 \\cdot \\frac{9}{6} = 6$ umownych jednostek (kratek).',
            'Z izotropowości przestrzeni wektor $\\vec{v}_\\beta$ leży na prostej $\\mathcal{O}\\beta$ ze zwrotem od obserwatora $\\mathcal{O}$ — czyli poziomo w prawo.',
          ],
          ckeKey: [
            '2 pkt — wektor $\\vec{v}_\\beta$ zaczepiony w $\\beta$, skierowany poziomo w prawo, o długości dokładnie $6$ kratek.',
            '1 pkt — wektor zaczepiony w $\\beta$, skierowany poziomo w prawo, o długości większej niż $4$ kratki (ale różnej od $6$).',
          ],
        },
        {
          num: '8.2',
          maxPoints: 1,
          type: 'open',
          prompt:
            'Na diagramie 3. pokazano położenie galaktyki $\\alpha(t_p)$ w odległej przeszłości ($d_\\alpha(t_p) = 4$ kratki od $\\mathcal{O}$). Wyznacz i zaznacz położenie $\\beta(t_p)$.',
          officialAnswer:
            'Punkt $\\beta(t_p)$ leży w odległości $6$ kratek poziomo w prawo od obserwatora $\\mathcal{O}$.',
          solutionSteps: [
            'Izotropowe rozszerzanie przestrzeni zachowuje kierunki oraz stosunki odległości: $\\frac{d_\\alpha(t_p)}{d_\\beta(t_p)} = \\frac{d_\\alpha}{d_\\beta} = \\frac{6}{9} = \\frac{2}{3}$.',
            'Dla $d_\\alpha(t_p) = 4$ otrzymujemy $d_\\beta(t_p) = 4 \\cdot \\frac{9}{6} = 6$ kratek poziomo w prawo od $\\mathcal{O}$.',
          ],
          ckeKey: [
            '1 pkt — oznaczenie położenia $\\beta(t_p)$ w odległości $6$ jednostek poziomo w prawo od obserwatora $\\mathcal{O}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-2024-grudzien-probna-z10',
      deptId: 'phys-12',
      topicId: 'pn12-4',
      year: 2024,
      session: 'Grudzień 2024 (Próbna CKE)',
      taskNumber: 'Zadanie 10',
      source: 'CKE Grudzień 2024 (Próbna) • Zadanie 10',
      title: 'Pierwszy etap cyklu protonowego w gwiazdach (fuzja dwóch protonów)',
      maxPoints: 7,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2024-grudzien-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2024-grudzien-probna-z10.png',
      figureCaption: 'Schemat reakcji fuzji dwóch protonów w cyklu protonowym (CKE Grudzień 2024).',
      prompt:
        'Pierwszym etapem cyklu protonowego w gwiazdach jest fuzja dwóch protonów, w wyniku której powstają: pozyton $e^+$, jądro izotopu pierwiastka $X$ oraz neutrino elektronowe $\\nu_e$ (pomijalna masa). Masy cząstek wynoszą: $m_p = 1{,}007276\\text{ u}$, $m_X = 2{,}013553\\text{ u}$, $m_e = 0{,}000549\\text{ u}$ ($1\\text{ u}\\cdot c^2 \\approx 931{,}5\\text{ MeV}$).',
      hint:
        'Dwa protony ($2\\times {}^1_1\\text{p}$) dają deuter $^2_1\\text{H}$, pozyton $e^+$ i neutrino $\\nu_e$. Aby zaszła fuzja, protony muszą zbliżyć się na zasięg sił jądrowych ($\\sim 10^{-15}\\text{ m}$), pokonując barierę odpychania elektrostatycznego Coulomba.',
      subtasks: [
        {
          num: '10.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Uzupełnij schemat równania fuzji dwóch protonów: $p + p \\to {}^A_Z X + e^+ + {}^0_0\\nu_e$ oraz podaj nazwę lub symbol izotopu $X$.',
          officialAnswer: '$p + p \\to {}^2_1\\text{H} + e^+ + {}^0_0\\nu_e$; izotop $X$: **deuter** ($^2_1\\text{H}$ / $^2_1\\text{D}$ / wodór).',
          solutionSteps: [
            'Zasada zachowania liczby nukleonów: $A = 1 + 1 - 0 = 2$.',
            'Zasada zachowania ładunku: $1 + 1 = Z + 1 + 0 \\Rightarrow Z = 1$.',
            'Jądro o $Z = 1, A = 2$ to izotop wodoru — **deuter** ($^2_1\\text{H}$ lub $^2_1\\text{D}$).',
          ],
          ckeKey: [
            '2 pkt — poprawne liczby ($A = 2, Z = 1$) oraz symbol/nazwa izotopu ($^2_1\\text{H}$, H, wodór, deuter albo $^2_1\\text{D}$).',
            '1 pkt — tylko poprawne liczby LUB tylko symbol/nazwa izotopu.',
          ],
        },
        {
          num: '10.2',
          maxPoints: 1,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych stwierdzeń (P – prawdziwe, F – fałszywe).',
          statements: [
            {
              text: 'Suma energii kinetycznych dwóch protonów jest większa od sumy energii kinetycznych jądra $X$, cząstki $e^+$ oraz neutrina $\\nu_e$ powstałych w opisanej fuzji.',
              answer: 'F',
            },
            {
              text: 'Cząstka $e^+$ powstaje podczas opisanej fuzji w wyniku przemiany protonu w neutron.',
              answer: 'P',
            },
          ],
          officialAnswer: '1. F, 2. P',
          solutionSteps: [
            '1. **Fałsz**: Fuzja protonów w gwiazdach jest reakcją egzoenergetyczną (masa produktów jest mniejsza od masy dwóch protonów), więc produkty mają **większą** sumaryczną energię kinetyczną niż substraty.',
            '2. **Prawda**: Z dwóch protonów powstaje jądro złożone z protonu i neutronu (deuter), więc jeden proton zamienia się w neutron z emisją $e^+$ i $\\nu_e$.',
          ],
          ckeKey: ['1 pkt — poprawne zaznaczenia w obu zdaniach (F, P).'],
        },
        {
          num: '10.3',
          maxPoints: 1,
          type: 'open',
          prompt:
            'Fuzja dwóch protonów jest możliwa, gdy suma ich energii kinetycznych jest bardzo duża. Sformułuj uzasadnienie tego faktu, odwołując się do własności odpowiednich oddziaływań fizycznych.',
          officialAnswer:
            'Aby zadziałały krótkozasięgowe przyciągające siły jądrowe (zasięg rzędu femtometrów), dwa dodatnio naładowane protony muszą pokonać bardzo silne odpychanie elektrostatyczne Coulomba ($E_{p,\\text{el}} \\propto 1/r$), co wymaga dużej energii kinetycznej.',
          solutionSteps: [
            'Siły jądrowe silne mają bardzo mały zasięg ($\\sim 10^{-15}\\text{ m}$), więc protony muszą się zbliżyć na taką odległość.',
            'Protony są jednoimiennie naładowane i odpychają się elektrostatycznie (prawo Coulomba); na odległościach femtometrów bariera energii potencjalnej odpychania jest bardzo wysoka, dlatego protony potrzebują bardzo dużej energii kinetycznej.',
          ],
          ckeKey: [
            '1 pkt — odwołanie się do konieczności pokonania dużej siły/energii odpychania elektrycznego protonów, aby zbliżyły się na odległość zasięgu oddziaływań jądrowych.',
          ],
        },
        {
          num: '10.4',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz $\\Delta E_{\\text{kin}}$ – energię uwalnianą podczas fuzji dwóch protonów (w $\\text{MeV}$, zaokrągloną do dwóch cyfr znaczących, bez energii anihilacji $e^+$). Zapisz obliczenia.',
          expectedValue: 0.42,
          tolerance: 0.02,
          unit: 'MeV',
          officialAnswer: '$\\Delta E_{\\text{kin}} \\approx 0{,}42\\text{ MeV}$',
          solutionSteps: [
            'Z zasady zachowania energii ($m_\\nu \\approx 0$): $2m_p c^2 + E_{\\text{kin }2p} = m_X c^2 + m_e c^2 + E_{\\text{kin }X,e,\\nu}$.',
            'Stąd uwolniona energia: $\\Delta E_{\\text{kin}} = (2m_p - m_X - m_e)c^2$.',
            '$\\Delta m = 2\\cdot 1{,}007276\\text{ u} - 2{,}013553\\text{ u} - 0{,}000549\\text{ u} = 0{,}000450\\text{ u}$.',
            '$\\Delta E_{\\text{kin}} = 0{,}000450 \\cdot 931{,}5\\text{ MeV} \\approx 0{,}419\\text{ MeV} \\approx 0{,}42\\text{ MeV}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $\\Delta E_{\\text{kin}}$ oraz wynik w MeV (2 cyfry znaczące): $0{,}42\\text{ MeV}$.',
            '2 pkt — zapisanie $2m_p c^2 + E_{\\text{kin }2p} = m_X c^2 + m_e c^2 + E_{\\text{kin }X,e,\\nu}$ albo $\\Delta E_{\\text{kin}} = (2m_p - m_X - m_e)c^2$.',
            '1 pkt — zapisanie ogólnego bilansu energii przed i po fuzji ($E_{\\text{kin przed}} + E_{0\\text{ przed}} = E_{\\text{kin po}} + E_{0\\text{ po}}$ lub $\\Delta E_{\\text{kin}} = E_{0\\text{ przed}} - E_{0\\text{ po}}$).',
          ],
        },
      ],
    },
  ],
  'phys-13': [
    {
      id: 'cke-p13-2021-maj-z1',
      deptId: 'phys-13',
      topicId: 'pn13-1',
      year: 2021,
      session: 'Maj 2021',
      taskNumber: 'Zadanie 1',
      source: 'CKE Maj 2021 • Zadanie 1',
      title: 'Rzut poziomy dwóch kulek z różnych wysokości o jednakowym zasięgu',
      maxPoints: 5,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2021-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Z wysokości $h_1 = 5{,}0\\text{ m}$ ponad punktem $P$ rzucono poziomo kulkę K1 (prędkość początkowa $v_{01}$), a następnie z wysokości $h_2 = 2{,}0\\text{ m}$ ponad punktem $P$ rzucono poziomo taką samą kulkę K2 (prędkość początkowa $v_{02}$). Obie kulki upadły na poziome podłoże w tej samej odległości $d$ od punktu $P$. Pomijamy opory ruchu; $g = 9{,}8\\text{ m/s}^2$.',
      hint:
        'Zasięg w rzucie poziomym: $d = v_0 \\sqrt{\\frac{2h}{g}}$. Prędkość końcową najprościej obliczyć z zasady zachowania energii mechanicznej: $\\frac{1}{2}mv_0^2 + mgh = \\frac{1}{2}mv_k^2$.',
      subtasks: [
        {
          num: '1.1',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Oblicz iloraz $\\frac{v_{01}}{v_{02}}$ wartości prędkości początkowych kulek K1 i K2 (zaokrąglony do dwóch cyfr znaczących).',
          expectedValue: 0.63,
          tolerance: 0.01,
          unit: '',
          officialAnswer: '$\\frac{v_{01}}{v_{02}} \\approx 0{,}63$',
          solutionSteps: [
            'Zasięg rzutu poziomego wynosi $d = v_0 t$, gdzie czas spadania $t = \\sqrt{\\frac{2h}{g}}$.',
            'Przyrównujemy zasięgi obu kulek: $v_{01}\\sqrt{\\frac{2h_1}{g}} = v_{02}\\sqrt{\\frac{2h_2}{g}}$.',
            'Wyznaczamy iloraz: $\\frac{v_{01}}{v_{02}} = \\sqrt{\\frac{h_2}{h_1}} = \\sqrt{\\frac{2{,}0}{5{,}0}} = \\sqrt{0{,}4} \\approx 0{,}632 \\approx 0{,}63$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia ilorazu oraz wynik zaokrąglony do 2 cyfr znaczących: $0{,}63$.',
            '1 pkt — przyrównanie zasięgów $v_{01}\\sqrt{\\frac{2h_1}{g}} = v_{02}\\sqrt{\\frac{2h_2}{g}}$ (lub $v_{01} t_1 = v_{02} t_2$ z wyznaczeniem czasów lotu), LUB poprawna metoda z błędną liczbą cyfr znaczących (np. $0{,}632$ albo $0{,}6$).',
          ],
        },
        {
          num: '1.2',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Wartość prędkości początkowej kulki K1 wynosi $v_{01} = 7{,}9\\text{ m/s}$. Oblicz wartość $v_{k1}$ prędkości kulki K1 tuż przed uderzeniem w poziome podłoże (w $\\text{m/s}$).',
          expectedValue: 12.7,
          tolerance: 0.35,
          unit: 'm/s',
          officialAnswer: '$v_{k1} \\approx 12{,}7\\text{ m/s}$ (lub $13\\text{ m/s}$)',
          solutionSteps: [
            'Z zasady zachowania energii mechanicznej: $\\frac{1}{2}mv_{01}^2 + mgh_1 = \\frac{1}{2}mv_{k1}^2$.',
            'Po skróceniu przez $m$ i przekształceniu: $v_{k1} = \\sqrt{v_{01}^2 + 2gh_1}$.',
            'Podstawiamy dane: $v_{k1} = \\sqrt{(7{,}9)^2 + 2 \\cdot 9{,}8 \\cdot 5{,}0}\\text{ m/s} = \\sqrt{62{,}41 + 98}\\text{ m/s} = \\sqrt{160{,}41}\\text{ m/s} \\approx 12{,}7\\text{ m/s}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia $v_{k1}$ (z ZZE lub ze składania składowych prędkości) oraz wynik z jednostką ($12{,}7\\text{ m/s}$ lub $13\\text{ m/s}$).',
            '2 pkt — równanie $\\frac{1}{2}mv_{01}^2 + mgh_1 = \\frac{1}{2}mv_{k1}^2$ LUB $v_{k1} = \\sqrt{v_{01}^2 + v_{ky}^2}$ wraz z $v_{ky} = \\sqrt{2gh_1}$ (lub $t_1 \\approx 1{,}0\\text{ s}$).',
            '1 pkt — zapisanie $E_{k0} + E_{p0} = E_{kk}$ LUB $v_{k1} = \\sqrt{v_{01}^2 + (gt_1)^2}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-p13-2019-maj-z1',
      deptId: 'phys-13',
      topicId: 'pn13-1',
      year: 2019,
      session: 'Maj 2019',
      taskNumber: 'Zadanie 1',
      source: 'CKE Maj 2019 • Zadanie 1',
      title: 'Rzut z autu — analiza rzutu poziomego i wykresu energii kinetycznej',
      maxPoints: 6,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2019-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2019-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2019-maj-matura-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Podczas meczu piłkarz wyrzuca piłkę z autu w kierunku poziomym z wysokości $h = 1{,}96\\text{ m}$ ponad poziomym boiskiem. Piłka spada na boisko w odległości poziomej $x = 5{,}10\\text{ m}$ od miejsca wyrzutu. Pomijamy opory powietrza; $g = 9{,}81\\text{ m/s}^2$.',
      hint:
        'Rzut poziomy składa się ze spadku swobodnego w pionie ($h = \\frac{1}{2}gt^2$) i ruchu jednostajnego w poziomie ($x = v_0 t$). Energia kinetyczna w czasie lotu: $E_k(t) = \\frac{1}{2}m(v_0^2 + g^2 t^2)$.',
      subtasks: [
        {
          num: '1.1',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Oblicz czas lotu piłki $t_s$ od momentu wyrzutu do chwili uderzenia o ziemię (w sekundach).',
          expectedValue: 0.63,
          tolerance: 0.015,
          unit: 's',
          officialAnswer: '$t_s \\approx 0{,}632\\text{ s} \\approx 0{,}63\\text{ s}$',
          solutionSteps: [
            'Czas lotu w rzucie poziomym równy jest czasowi spadku swobodnego z wysokości $h$: $h = \\frac{1}{2}gt_s^2$.',
            'Stąd $t_s = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2 \\cdot 1{,}96\\text{ m}}{9{,}81\\text{ m/s}^2}} \\approx 0{,}632\\text{ s} \\approx 0{,}63\\text{ s}$.',
          ],
          ckeKey: [
            '2 pkt — prawidłowa metoda obliczenia czasu lotu oraz wynik z jednostką ($0{,}63\\text{ s}$).',
            '1 pkt — zapisanie równania spadku swobodnego $h = \\frac{1}{2}gt_s^2$.',
          ],
        },
        {
          num: '1.2',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Oblicz wartość $v_0$ prędkości początkowej piłki (w $\\text{m/s}$).',
          expectedValue: 8.1,
          tolerance: 0.15,
          unit: 'm/s',
          officialAnswer: '$v_0 \\approx 8{,}07\\text{ m/s} \\approx 8{,}1\\text{ m/s}$',
          solutionSteps: [
            'W kierunku poziomym ruch jest jednostajny: $x = v_0 t_s \\Rightarrow v_0 = \\frac{x}{t_s} = x\\sqrt{\\frac{g}{2h}}$.',
            'Podstawiamy dane: $v_0 = \\frac{5{,}10\\text{ m}}{0{,}632\\text{ s}} \\approx 8{,}07\\text{ m/s} \\approx 8{,}1\\text{ m/s}$.',
          ],
          ckeKey: [
            '2 pkt — prawidłowe obliczenie $v_0$ oraz wynik z jednostką ($8{,}07\\text{ m/s}$ lub $8{,}1\\text{ m/s}$).',
            '1 pkt — wykorzystanie $x = v_0 t_s$ z czasem z zad. 1.1 lub wzoru $v_0 = x\\sqrt{g/(2h)}$.',
          ],
        },
        {
          num: '1.3',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Który opis wykresu $E_k(t)$ (spośród A–D z arkusza CKE) prawidłowo przedstawia zależność energii kinetycznej piłki rzuconej poziomo od czasu $t$?',
          options: [
            'A. Funkcja liniowa rosnąca od wartości niezerowej $E_{k0} > 0$',
            'B. Gałąź paraboli rosnąca wklęsła w górę, startująca w $t = 0$ od wartości niezerowej $E_{k0} > 0$',
            'C. Gałąź paraboli startująca w początku układu współrzędnych ($E_k(0) = 0$)',
            'D. Gałąź paraboli wypukła w górę, startująca od $E_{k0} > 0$',
          ],
          correctIndex: 1,
          officialAnswer: 'B',
          solutionSteps: [
            'W chwili $t$ kwadrat prędkości wynosi $v^2(t) = v_0^2 + (gt)^2$, więc $E_k(t) = \\frac{1}{2}mv_0^2 + \\frac{1}{2}mg^2 t^2$.',
            'Jest to funkcja kwadratowa czasu z dodatnim współczynnikiem przy $t^2$ i dodatnią wartością początkową $E_k(0) = \\frac{1}{2}mv_0^2 > 0$ — wykres **B**.',
          ],
          ckeKey: ['1 pkt — poprawna odpowiedź: B.'],
        },
        {
          num: '1.4',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Piłkę P1 rzucono poziomo, a identyczną piłkę P2 upuszczono swobodnie z tej samej wysokości (pomijamy opór powietrza). Porównaj czasy lotu ($t_1, t_2$) i prędkości końcowe ($v_1, v_2$):',
          options: [
            'A1: $t_1 = t_2$ oraz $v_1 = v_2$',
            'A2: $t_1 = t_2$ oraz $v_1 > v_2$',
            'B2: $t_1 > t_2$ oraz $v_1 > v_2$',
            'C3: $t_1 < t_2$ oraz $v_1 < v_2$',
          ],
          correctIndex: 1,
          officialAnswer: 'A2',
          solutionSteps: [
            'W pionie obie piłki mają zerową składową początkową prędkości i spadają z tej samej wysokości $h$, więc czasy lotu są równe: $t_1 = t_2$ (**A**).',
            'Prędkość końcowa P1 to $\\sqrt{v_0^2 + 2gh}$, a P2 to $\\sqrt{2gh}$, zatem $v_1 > v_2$ (**2**).',
          ],
          ckeKey: ['1 pkt — poprawna odpowiedź: A2.'],
        },
      ],
    },
    {
      id: 'cke-p13-2024-grudzien-probna-z3',
      deptId: 'phys-13',
      topicId: 'pn13-2',
      year: 2024,
      session: 'Grudzień 2024 (Próbna CKE)',
      taskNumber: 'Zadanie 3',
      source: 'CKE Grudzień 2024 (Próbna) • Zadanie 3',
      title: 'Toczenie się walca ciągniętego u góry linką — prędkości punktów i zwrot siły tarcia',
      maxPoints: 6,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2024-grudzien-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2024-grudzien-probna-z3.png',
      figureCaption: 'Walec toczący się bez poślizgu po podłożu pod wpływem poziomej siły F przyłożonej do linki na szczycie walca (CKE Grudzień 2024).',
      prompt:
        'Jednorodny walec $\\mathcal{W}$ ($I_0 = \\frac{1}{2}mR^2$) toczy się bez poślizgu w prawo wzdłuż osi $x$ po poziomym podłożu, rozpędzany cienką nieważką linką nawiniętą na górną powierzchnię walca i ciągniętą stałą poziomą siłą $\\vec{F}$ w prawo. W pewnej chwili środek masy $S$ walca ma prędkość $v_S = 2{,}5\\text{ m/s}$. Punkty $A$ (na samej górze walca, $SA$ pionowy) i $B$ (z przodu walca, $SB$ poziomy) leżą na obwodzie walca.',
      hint:
        'W toczeniu bez poślizgu prędkość dowolnego punktu na obwodzie jest sumą wektorową $\\vec{v}_S + \\vec{v}_{\\text{obr}}$ (gdzie $v_{\\text{obr}} = \\omega R = v_S$). W dynamice zapisz II zasadę dla ruchu postępowego ($ma = F + T_x$) i obrotowego ($I_0\\varepsilon = R(F - T_x)$) z warunkiem $a = \\varepsilon R$.',
      subtasks: [
        {
          num: '3.1',
          maxPoints: 2,
          type: 'open',
          prompt:
            'Podaj wartości prędkości $v_A$ punktu $A$ oraz $v_B$ punktu $B$ walca względem podłoża (w $\\text{m/s}$).',
          officialAnswer: '$v_A = 5\\text{ m/s}$, $v_B = 2{,}5\\sqrt{2}\\text{ m/s} \\approx 3{,}5\\text{ m/s}$',
          solutionSteps: [
            'W toczeniu bez poślizgu punkt styku $C$ z podłożem ma prędkość chwilową $0$, więc prędkość liniowa obrotu punktów na obwodzie wynosi $v_{\\text{obr}} = \\omega R = v_S = 2{,}5\\text{ m/s}$.',
            'W punkcie $A$ (szczyt walca) wektory $\\vec{v}_S$ i $\\vec{v}_{\\text{obr}}$ mają ten sam kierunek i zwrot: $v_A = v_S + v_S = 2v_S = 5\\text{ m/s}$.',
            'W punkcie $B$ wektor $\\vec{v}_S$ jest poziomy (w prawo), a $\\vec{v}_{\\text{obr}}$ pionowy (w dół), więc są prostopadłe: $v_B = \\sqrt{v_S^2 + v_S^2} = v_S\\sqrt{2} = 2{,}5\\sqrt{2}\\text{ m/s} \\approx 3{,}5\\text{ m/s}$.',
          ],
          ckeKey: [
            '2 pkt — poprawne wpisanie obu wartości: $v_A = 5\\text{ m/s}$ oraz $v_B = 2{,}5\\sqrt{2}\\text{ m/s}$ (akceptowane $3{,}5\\text{ m/s}$).',
            '1 pkt — poprawne wpisanie jednej z dwóch wartości.',
          ],
        },
        {
          num: '3.2',
          maxPoints: 4,
          type: 'open',
          prompt:
            'Wyznacz współrzędną $T_x$ siły tarcia statycznego $\\vec{T}$ w zależności tylko od $F$, zweryfikuj przyjęty zwrot siły tarcia i opisz/narysuj wektor $\\vec{T}$ w punkcie styku $C$.',
          officialAnswer:
            '$T_x = +\\frac{1}{3}F$ — siła tarcia statycznego $\\vec{T}$ przyłożona w punkcie styku $C$ jest skierowana poziomo **w prawo** (zgodnie ze zwrotem osi $x$ i siły $\\vec{F}$!).',
          solutionSteps: [
            'Zakładamy roboczo $T_x = +T$ (w prawo, zgodnie z osią $x$). Wtedy równania II zasady dynamiki dla ruchu postępowego i obrotowego względem osi $S$ mają postać: $ma = F + T$ oraz $I_0 \\varepsilon = R(F - T)$ (siła $F$ obraca zgodnie z ruchem wskazówek, a tarcie w prawo przeciwnie).',
            'Uwzględniając warunek toczenia bez poślizgu $\\varepsilon = \\frac{a}{R}$ oraz $I_0 = \\frac{1}{2}mR^2$, drugie równanie upraszcza się do $\\frac{1}{2}ma = F - T$.',
            'Podstawiamy $ma = F + T$: $\\frac{1}{2}(F + T) = F - T \\Rightarrow \\frac{3}{2}T = \\frac{1}{2}F \\Rightarrow T = \\frac{1}{3}F$.',
            'Współrzędna $T_x = +\\frac{1}{3}F > 0$, więc założony zwrot był poprawny: siła tarcia statycznego w punkcie $C$ działa **w prawo** (w stronę ruchu walca!).',
          ],
          ckeKey: [
            '4 pkt — poprawna metoda wyznaczenia $T_x = +\\frac{1}{3}F$, weryfikacja zwrotu (zgodny z osią $x$) oraz poprawne narysowanie wektora $\\vec{T}$ w punkcie $C$ w prawo.',
            '3 pkt — poprawne wyznaczenie wartości $|T_x| = \\frac{1}{3}F$ (lub $T = -\\frac{1}{3}F$ przy założeniu zwrotu w lewo) bez pełnej weryfikacji/rysunku.',
            '2 pkt — poprawne zapisanie obu równań dynamiki ($ma = F \\pm T$ i $I_0\\frac{a}{R} = R(F \\mp T)$) z konsekwentnymi znakami i warunkiem $a = \\varepsilon R$.',
            '1 pkt — zapisanie obu równań dynamiki z konsekwentnym wyrażeniem co najmniej jednej z wielkości ($F_w$ albo $M$).',
          ],
        },
      ],
    },
    {
      id: 'cke-p13-2022-grudzien-probna-z4',
      deptId: 'phys-13',
      topicId: 'pn13-2',
      year: 2022,
      session: 'Grudzień 2022 (Próbna CKE)',
      taskNumber: 'Zadanie 4',
      source: 'CKE Grudzień 2022 (Próbna) • Zadanie 4',
      title: 'Ruch orbitalny satelitów i transfer między orbitami (manewr Hohmanna)',
      maxPoints: 8,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2022-grudzien-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-grudzien-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-grudzien-probna-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Dwa satelity SA i SB o jednakowych masach $m$ krążą wokół Ziemi (masa $M_Z$) po kołowych orbitach $\\mathcal{A}$ ($r_A$, $T_A = 2{,}0\\text{ h}$) i $\\mathcal{B}$ ($r_B$, $T_B = 12\\text{ h}$). Następnie satelita SA wykonuje manewr przejścia z orbity $\\mathcal{A}$ na wyższą orbitę $\\mathcal{B}$ po stycznej elipsie transferowej (krótkie uruchomienia silników w perygeum $A$ i apogeum $B$). Energia potencjalna dąży do zera w nieskończoności.',
      hint:
        'Z III prawa Keplera $\\frac{T_B^2}{T_A^2} = \\frac{r_B^3}{r_A^3}$. Dla orbity kołowej $E_{\\text{kin}} = \\frac{GM_Z m}{2r}$, $E_{\\text{pot}} = -\\frac{GM_Z m}{r}$, $E_{\\text{mech}} = -\\frac{GM_Z m}{2r}$. Praca silników to $W_{AB} = E_B - E_A$.',
      subtasks: [
        {
          num: '4.1',
          maxPoints: 1,
          type: 'choice',
          prompt: 'Prawidłową relację między promieniami orbit $\\mathcal{A}$ i $\\mathcal{B}$ określa zależność:',
          options: [
            'A. $r_B \\approx 3{,}3\\,r_A$',
            'B. $r_B \\approx 6\\,r_A$',
            'C. $r_B \\approx 15\\,r_A$',
            'D. $r_B \\approx 36\\,r_A$',
          ],
          correctIndex: 0,
          officialAnswer: 'A. $r_B \\approx 3{,}3\\,r_A$',
          solutionSteps: [
            'Z III prawa Keplera: $\\left(\\frac{r_B}{r_A}\\right)^3 = \\left(\\frac{T_B}{T_A}\\right)^2 = \\left(\\frac{12\\text{ h}}{2{,}0\\text{ h}}\\right)^2 = 36$.',
            'Stąd $r_B = \\sqrt[3]{36}\\,r_A \\approx 3{,}30\\,r_A$ (**A**).',
          ],
          ckeKey: ['1 pkt — odpowiedź poprawna: A.'],
        },
        {
          num: '4.2',
          maxPoints: 2,
          type: 'choice',
          prompt:
            'Ustal relacje ($>, =, <$) między energiami satelitów SA i SB na orbitach kołowych ($r_A < r_B$): $E_{\\text{kin}A} \\dots E_{\\text{kin}B}$, $E_{\\text{pot}A} \\dots E_{\\text{pot}B}$, $E_{\\text{mech}A} \\dots E_{\\text{mech}B}$. Wybierz poprawny zestaw:',
          options: [
            '$E_{\\text{kin}A} > E_{\\text{kin}B}$, $E_{\\text{pot}A} < E_{\\text{pot}B}$, $E_{\\text{mech}A} < E_{\\text{mech}B}$',
            '$E_{\\text{kin}A} > E_{\\text{kin}B}$, $E_{\\text{pot}A} > E_{\\text{pot}B}$, $E_{\\text{mech}A} > E_{\\text{mech}B}$',
            '$E_{\\text{kin}A} < E_{\\text{kin}B}$, $E_{\\text{pot}A} < E_{\\text{pot}B}$, $E_{\\text{mech}A} < E_{\\text{mech}B}$',
            '$E_{\\text{kin}A} > E_{\\text{kin}B}$, $E_{\\text{pot}A} < E_{\\text{pot}B}$, $E_{\\text{mech}A} > E_{\\text{mech}B}$',
          ],
          correctIndex: 0,
          officialAnswer: '$E_{\\text{kin}A} > E_{\\text{kin}B}$, $E_{\\text{pot}A} < E_{\\text{pot}B}$, $E_{\\text{mech}A} < E_{\\text{mech}B}$',
          solutionSteps: [
            'Ponieważ $r_A < r_B$:',
            '$E_{\\text{kin}} = \\frac{GM_Z m}{2r}$ — im niższa orbita, tym większa energia kinetyczna: $E_{\\text{kin}A} > E_{\\text{kin}B}$.',
            '$E_{\\text{pot}} = -\\frac{GM_Z m}{r}$ — niższa orbita leży głębiej w studni potencjału (bardziej ujemna): $E_{\\text{pot}A} < E_{\\text{pot}B}$.',
            '$E_{\\text{mech}} = -\\frac{GM_Z m}{2r}$ — wyższa orbita ma większą energię całkowitą (mniej ujemną): $E_{\\text{mech}A} < E_{\\text{mech}B}$.',
          ],
          ckeKey: [
            '2 pkt — poprawne wszystkie trzy relacje ($>$, $<$, $<$).',
            '1 pkt — poprawne dwie z trzech relacji.',
          ],
        },
        {
          num: '4.3',
          maxPoints: 2,
          type: 'tf',
          prompt:
            'Oceń prawdziwość stwierdzeń dotyczących manewru przejścia satelity SA z orbity $\\mathcal{A}$ na wyższą orbitę $\\mathcal{B}$ (P/F).',
          statements: [
            { text: 'Wartość prędkości satelity SA w punkcie $A$ została zwiększona.', answer: 'P' },
            {
              text: 'Wartość prędkości satelity SA podczas ruchu swobodnego (tylko pod wpływem grawitacji) od punktu $A$ do punktu $B$ maleje.',
              answer: 'P',
            },
            { text: 'Wartość prędkości satelity SA w punkcie $B$ została zmniejszona.', answer: 'F' },
          ],
          officialAnswer: '1. P, 2. P, 3. F',
          solutionSteps: [
            '1. **Prawda**: Aby wejść z orbity kołowej $\\mathcal{A}$ na elipsę sięgającą wyżej, trzeba w $A$ zwiększyć prędkość.',
            '2. **Prawda**: Podczas oddalania się od Ziemi (od perygeum $A$ do apogeum $B$) energia potencjalna rośnie, a kinetyczna (i prędkość) maleje.',
            '3. **Fałsz**: W apogeum $B$ elipsy satelita porusza się wolniej niż prędkość kołowa na orbicie $\\mathcal{B}$, więc aby pozostać na orbicie kołowej $\\mathcal{B}$, trzeba prędkość **zwiększyć**, a nie zmniejszyć!',
          ],
          ckeKey: [
            '2 pkt — poprawne zaznaczenia w trzech zdaniach (P, P, F).',
            '1 pkt — poprawne zaznaczenia w dwóch zdaniach.',
          ],
        },
        {
          num: '4.4',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Wyprowadź wzór pozwalający wyznaczyć $W_{AB}$ – pracę siły ciągu silników podczas przejścia satelity z orbity $\\mathcal{A}$ na orbitę $\\mathcal{B}$ – w zależności od $r_A, r_B, M_Z, m, G$ (pomiń zmianę masy satelity).',
          officialAnswer: '$W_{AB} = \\frac{GM_Z m}{2}\\left(\\frac{1}{r_A} - \\frac{1}{r_B}\\right)$',
          solutionSteps: [
            'Praca siły ciągu (siły zewnętrznej niepotencjalnej) równa jest przyrostowi całkowitej energii mechanicznej satelity: $W_{AB} = E_B - E_A$.',
            'Na orbicie kołowej o promieniu $r$ siła grawitacji pełni rolę siły dośrodkowej: $\\frac{mv^2}{r} = \\frac{GM_Z m}{r^2} \\Rightarrow \\frac{1}{2}mv^2 = \\frac{GM_Z m}{2r}$.',
            'Całkowita energia mechaniczna na orbicie kołowej: $E = E_{\\text{kin}} + E_{\\text{pot}} = \\frac{GM_Z m}{2r} - \\frac{GM_Z m}{r} = -\\frac{GM_Z m}{2r}$.',
            'Podstawiamy $E_A$ i $E_B$: $W_{AB} = -\\frac{GM_Z m}{2r_B} - \\left(-\\frac{GM_Z m}{2r_A}\\right) = \\frac{GM_Z m}{2}\\left(\\frac{1}{r_A} - \\frac{1}{r_B}\\right)$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda wyprowadzenia oraz końcowy wzór $W_{AB} = \\frac{GM_Z m}{2}\\left(\\frac{1}{r_A} - \\frac{1}{r_B}\\right)$.',
            '2 pkt — zapisanie $W_{AB} = E_B - E_A$, $E = \\frac{1}{2}mv^2 - \\frac{GM_Z m}{r}$ oraz $\\frac{mv^2}{r} = \\frac{GM_Z m}{r^2}$ (LUB pełne wyprowadzenie $E_A = -\\frac{GM_Z m}{2r_A}$).',
            '1 pkt — zapisanie $W_{AB} = E_B - E_A$ i $E = E_k + E_p$, LUB $E = E_k + E_p$ i $F_{do} = F_g$, LUB $E_A = \\frac{1}{2}mv_A^2 - \\frac{GM_Z m}{r_A}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-p13-2021-maj-z4',
      deptId: 'phys-13',
      topicId: 'pn13-2',
      year: 2021,
      session: 'Maj 2021',
      taskNumber: 'Zadanie 4',
      source: 'CKE Maj 2021 • Zadanie 4',
      title: 'Satelity na orbitach kołowych i okres obiegu satelity wokół Ziemi',
      maxPoints: 6,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2021-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2021-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2021-maj-z4.png',
      figureCaption: 'Orbity satelitów S1 i S2 (r₁ < r₂) oraz możliwe kierunki dodatkowej siły F dla satelity S3 (CKE Maj 2021).',
      prompt:
        'Dwa satelity S1 i S2 o jednakowych masach krążą wokół Ziemi ($M_Z = 5{,}97\\cdot 10^{24}\\text{ kg}$) po kołowych orbitach o promieniach $r_1$ i $r_2$ ($r_1 < r_2$) z wyłączonymi silnikami. W części 4.2. satelita S3 porusza się po orbicie o promieniu $r_2$ z włączonymi silnikami ze stałą prędkością $v_3 > v_2$. W części 4.3. $r_1 = 6770\\text{ km}$.',
      hint:
        'Dla swobodnego satelity: $\\frac{mv^2}{r} = \\frac{GM_Z m}{r^2} \\Rightarrow v = \\sqrt{\\frac{GM_Z}{r}}$ oraz $T = 2\\pi\\sqrt{\\frac{r^3}{GM_Z}}$. Jeśli $v_3 > v_2$ na tym samym promieniu $r_2$, potrzebna siła dośrodkowa jest większa od samej siły grawitacji.',
      subtasks: [
        {
          num: '4.1',
          maxPoints: 2,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych zdań (P – prawdziwe, F – fałszywe).',
          statements: [
            { text: 'Odległość pomiędzy satelitami S1 i S2 podczas ich ruchu pozostaje stała.', answer: 'F' },
            { text: 'Prędkość orbitalna satelity S1 zależy od jego masy.', answer: 'F' },
            { text: 'Siła grawitacji działająca na satelitę S2 (w układzie inercjalnym) jest siłą dośrodkową.', answer: 'P' },
            { text: 'Siła grawitacji działająca na satelitę S2 ma mniejszą wartość od siły grawitacji działającej na satelitę S1.', answer: 'P' },
          ],
          officialAnswer: '1. F, 2. F, 3. P, 4. P',
          solutionSteps: [
            '1. **Fałsz**: Satelita S1 ma mniejszy promień orbity, więc mniejszy okres obiegu ($T_1 < T_2$) — wyprzedza S2 i odległość między nimi się zmienia.',
            '2. **Fałsz**: $v_1 = \\sqrt{\\frac{GM_Z}{r_1}}$ nie zależy od masy satelity.',
            '3. **Prawda**: Jest to jedyna siła działająca na swobodnego satelitę w ruchu jednostajnym po okręgu.',
            '4. **Prawda**: Ponieważ masy satelitów są równe, a $r_2 > r_1$, z prawa powszechnego ciążenia $F_{g2} < F_{g1}$.',
          ],
          ckeKey: [
            '2 pkt — poprawne zaznaczenia we wszystkich czterech zdaniach (F, F, P, P).',
            '1 pkt — poprawne zaznaczenia w dwóch lub trzech zdaniach.',
          ],
        },
        {
          num: '4.2',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Na którym rysunku (A–D) prawidłowo narysowano dodatkową siłę $\\vec{F}$ silników umożliwiającą ruch satelity S3 po orbicie $r_2$ ze stałą prędkością $v_3 > v_2$?',
          options: [
            'A. Rysunek A (siła skierowana stycznie w przód)',
            'B. Rysunek B (siła skierowana radialnie na zewnątrz od Ziemi)',
            'C. Rysunek C (siła skierowana pod skosem)',
            'D. Rysunek D (siła skierowana radialnie do środka Ziemi)',
          ],
          correctIndex: 3,
          officialAnswer: 'D',
          solutionSteps: [
            'Wartość prędkości $v_3$ jest stała, więc składowa styczna siły wypadkowej musi być równa zero.',
            'Ponieważ $v_3 > v_2$, wymagana siła dośrodkowa $\\frac{mv_3^2}{r_2}$ przewyższa samą siłę grawitacji $\\frac{GM_Z m}{r_2^2}$, więc dodatkowa siła $\\vec{F}$ musi wspomagać grawitację — być skierowana radialnie **do środka Ziemi** (**D**).',
          ],
          ckeKey: ['1 pkt — poprawna odpowiedź: D.'],
        },
        {
          num: '4.3',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'Oblicz okres obiegu satelity S1 dookoła Ziemi dla $r_1 = 6770\\text{ km}$ i $M_Z = 5{,}97\\cdot 10^{24}\\text{ kg}$ (wynik podaj w sekundach).',
          expectedValue: 5550,
          tolerance: 100,
          unit: 's',
          officialAnswer: '$T \\approx 5{,}55 \\cdot 10^3\\text{ s} = 5550\\text{ s}$ (akceptowane $5{,}5\\cdot 10^3\\text{ s}$ lub $5{,}6\\cdot 10^3\\text{ s}$)',
          solutionSteps: [
            'Siła grawitacji pełni rolę siły dośrodkowej: $\\frac{mv^2}{r_1} = \\frac{GM_Z m}{r_1^2}$.',
            'Podstawiamy $v = \\frac{2\\pi r_1}{T}$: $\\frac{4\\pi^2 r_1}{T^2} = \\frac{GM_Z}{r_1^2} \\Rightarrow T = 2\\pi\\sqrt{\\frac{r_1^3}{GM_Z}}$.',
            'Podstawiamy dane ($r_1 = 6{,}77\\cdot 10^6\\text{ m}$, $G = 6{,}67\\cdot 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$): $T = 2\\pi\\sqrt{\\frac{(6{,}77\\cdot 10^6)^3}{6{,}67\\cdot 10^{-11} \\cdot 5{,}97\\cdot 10^{24}}}\\text{ s} \\approx 5550\\text{ s} = 5{,}55\\cdot 10^3\\text{ s}$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia okresu oraz wynik z jednostką ($5{,}5\\cdot 10^3\\text{ s}$ lub $5{,}6\\cdot 10^3\\text{ s}$).',
            '2 pkt — wyprowadzenie wzoru $T = 2\\pi\\sqrt{\\frac{r_1^3}{GM_Z}}$ (lub podanie III prawa Keplera ze stałą $\\frac{4\\pi^2}{GM_Z}$).',
            '1 pkt — zapisanie $\\frac{mv^2}{r_1} = \\frac{GM_Z m}{r_1^2}$ LUB $v = \\sqrt{\\frac{GM_Z}{r_1}}$ wraz z $v = \\frac{2\\pi r_1}{T}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-p13-2024-grudzien-probna-z5',
      deptId: 'phys-13',
      topicId: 'pn13-3',
      year: 2024,
      session: 'Grudzień 2024 (Próbna CKE)',
      taskNumber: 'Zadanie 5',
      source: 'CKE Grudzień 2024 (Próbna) • Zadanie 5',
      title: 'Prostokątny cykl silnika cieplnego na wykresie p(V) — praca, temperatury i sprawność',
      maxPoints: 6,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2024-grudzien-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona-odpowiedzi.pdf',
      prompt:
        'Ustalona masa jednoatomowego gazu doskonałego ($C_V = \\frac{3}{2}R$) przechodzi prostokątny cykl przemian silnika cieplnego S: $G_1(2p_1, V_1) \\xrightarrow{\\text{izoch.}} G_2(3p_1, V_1) \\xrightarrow{\\text{izob.}} G_3(3p_1, 3V_1) \\xrightarrow{\\text{izoch.}} G_4(2p_1, 3V_1) \\xrightarrow{\\text{izob.}} G_1(2p_1, V_1)$.',
      hint:
        'Z równania Clapeyrona $pV = nRT$ (więc $T \\propto pV$). Praca użyteczna w cyklu to pole prostokąta na wykresie $p(V)$: $W_c = \\Delta p \\cdot \\Delta V$. Ciepło jest pobierane w przemianach, w których rośnie temperatura ($G_1 \\to G_2$ i $G_2 \\to G_3$); $C_p = C_V + R = \\frac{5}{2}R$.',
      subtasks: [
        {
          num: '5.1',
          maxPoints: 1,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych stwierdzeń (P – prawdziwe, F – fałszywe).',
          statements: [
            {
              text: 'Wartość bezwzględna pracy siły parcia gazu w przemianie $G_2 \\to G_3$ jest $1{,}5$ razy większa od wartości bezwzględnej pracy przeciwko sile parcia gazu w przemianie $G_4 \\to G_1$.',
              answer: 'P',
            },
            {
              text: 'Wartość bezwzględna ciepła wymienionego przez gaz z otoczeniem w przemianie $G_3 \\to G_4$ jest $3$ razy większa od wartości bezwzględnej ciepła wymienionego przez gaz w przemianie $G_1 \\to G_2$.',
              answer: 'P',
            },
          ],
          officialAnswer: '1. P, 2. P',
          solutionSteps: [
            '1. **Prawda**: $|W_{23}| = 3p_1(3V_1 - V_1) = 6p_1 V_1$, $|W_{41}| = 2p_1(3V_1 - V_1) = 4p_1 V_1$; iloraz $\\frac{6}{4} = 1{,}5$.',
            '2. **Prawda**: W izochorach $|Q| = |\\Delta U| = \\frac{3}{2}|\\Delta p|V$. Dla $G_3 \\to G_4$: $|Q_{34}| = \\frac{3}{2} p_1 \\cdot 3V_1 = 4{,}5 p_1 V_1$; dla $G_1 \\to G_2$: $|Q_{12}| = \\frac{3}{2} p_1 \\cdot V_1 = 1{,}5 p_1 V_1$; iloraz wynosi $3$.',
          ],
          ckeKey: ['1 pkt — poprawne zaznaczenia w obu zdaniach (P, P).'],
        },
        {
          num: '5.2',
          maxPoints: 1,
          type: 'numeric',
          prompt: 'Oblicz iloraz temperatur $\\frac{T_2}{T_4}$ gazu w stanach $G_2$ i $G_4$.',
          expectedValue: 0.5,
          tolerance: 0.01,
          unit: '',
          officialAnswer: '$\\frac{T_2}{T_4} = \\frac{1}{2} = 0{,}5$',
          solutionSteps: [
            'Z równania Clapeyrona $T = \\frac{pV}{nR}$, więc $\\frac{T_2}{T_4} = \\frac{p_2 V_2}{p_4 V_4} = \\frac{3p_1 \\cdot V_1}{2p_1 \\cdot 3V_1} = \\frac{3}{6} = \\frac{1}{2} = 0{,}5$.',
          ],
          ckeKey: ['1 pkt — wpisanie prawidłowej wartości: $\\frac{1}{2}$ (lub $0{,}5$).'],
        },
        {
          num: '5.3',
          maxPoints: 4,
          type: 'numeric',
          prompt:
            'Oblicz sprawność $\\eta$ silnika cieplnego S (zapisz wynik w procentach). Zapisz obliczenia.',
          expectedValue: 12.1,
          tolerance: 0.5,
          unit: '%',
          officialAnswer: '$\\eta = \\frac{2}{16{,}5} \\approx 0{,}121 \\approx 12\\%$',
          solutionSteps: [
            'Praca użyteczna w całym cyklu (pole prostokąta): $W_c = (3p_1 - 2p_1)(3V_1 - V_1) = 2p_1 V_1$.',
            'Gaz pobiera ciepło podczas ogrzewania w przemianach $G_1 \\to G_2$ (izochora) oraz $G_2 \\to G_3$ (izobara): $Q_{\\text{pob}} = Q_{12} + Q_{23} = nC_V\\Delta T_{12} + nC_p\\Delta T_{23}$.',
            'Z równania stanu ($C_V = \\frac{3}{2}R$, $C_p = \\frac{5}{2}R$): $Q_{12} = \\frac{3}{2}\\Delta p_{12} V_1 = \\frac{3}{2}p_1 V_1$ oraz $Q_{23} = \\frac{5}{2} \\cdot 3p_1 \\cdot 2V_1 = 15p_1 V_1$.',
            'Łączne ciepło pobrane: $Q_{\\text{pob}} = 16{,}5\\,p_1 V_1$. Sprawność: $\\eta = \\frac{W_c}{Q_{\\text{pob}}} = \\frac{2p_1 V_1}{16{,}5 p_1 V_1} \\approx 0{,}121 \\approx 12\\%$.',
          ],
          ckeKey: [
            '4 pkt — poprawna metoda obliczenia sprawności oraz prawidłowy wynik ($\\approx 0{,}12$ lub $12\\%$).',
            '3 pkt — zapisanie $\\eta = W_c/Q_{\\text{pob}}$, poprawne wzory na $W_c$ i $Q_{\\text{pob}} = Q_{12} + Q_{23}$ z $C_V, C_p$ oraz wyznaczenie $nR\\Delta T_{12}$ i $nR\\Delta T_{23}$ z równania stanu.',
            '2 pkt — wzór na $\\eta$ + poprawne wzory na $W_c$ oraz $Q_{\\text{pob}}$ z temperaturami $\\Delta T$.',
            '1 pkt — wzór na $\\eta$ oraz $W_c = |W_{23}| - |W_{41}|$ LUB $Q_{\\text{pob}} = Q_{12} + Q_{23}$.',
          ],
        },
      ],
    },
    {
      id: 'cke-p13-2022-maj-z6',
      deptId: 'phys-13',
      topicId: 'pn13-3',
      year: 2022,
      session: 'Maj 2022',
      taskNumber: 'Zadanie 6',
      source: 'CKE Maj 2022 • Zadanie 6',
      title: 'Porównanie dwóch dróg przemiany gazu X → Y → Z oraz X → W → Z na wykresie p(V)',
      maxPoints: 5,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2022-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2022-maj-z6.png',
      figureCaption: 'Wykresy p(V) dla doświadczenia 1 (X → Y → Z) i doświadczenia 2 (X → W → Z) (CKE Maj 2022).',
      prompt:
        'Tę samą ustaloną masę gazu doskonałego (ciepło molowe $C_V$) przeprowadzono ze stanu początkowego $X(2p_1, V_1)$ do stanu końcowego $Z(3p_1, 3V_1)$ na dwa sposoby: w doświadczeniu 1. przez stan pośredni $Y(3p_1, V_1)$ ($X \\to Y \\to Z$), a w doświadczeniu 2. przez stan pośredni $W(2p_1, 3V_1)$ ($X \\to W \\to Z$).',
      hint:
        'Energia wewnętrzna gazu doskonałego jest funkcją stanu ($\\Delta U = nC_V\\Delta T$) i nie zależy od drogi przejścia, w przeciwieństwie do pracy $W$ (pola pod wykresem $p(V)$) i ciepła $Q = \\Delta U + W$.',
      subtasks: [
        {
          num: '6.1',
          maxPoints: 1,
          type: 'numeric',
          prompt:
            'Oblicz iloraz $\\frac{W_1}{W_2}$ pracy wykonanej przez siłę parcia gazu w przemianach $X \\to Y \\to Z$ do pracy w przemianach $X \\to W \\to Z$.',
          expectedValue: 1.5,
          tolerance: 0.02,
          unit: '',
          officialAnswer: '$\\frac{W_1}{W_2} = \\frac{3}{2} = 1{,}5$',
          solutionSteps: [
            'Praca jest wykonywana wyłącznie w przemianach izobarycznych: $W_1 = 3p_1(3V_1 - V_1) = 6p_1 V_1$, natomiast $W_2 = 2p_1(3V_1 - V_1) = 4p_1 V_1$.',
            'Iloraz prac: $\\frac{W_1}{W_2} = \\frac{6p_1 V_1}{4p_1 V_1} = \\frac{3}{2} = 1{,}5$.',
          ],
          ckeKey: ['1 pkt — wpisanie prawidłowej wartości: $\\frac{3}{2}$ (lub $1{,}5$).'],
        },
        {
          num: '6.2',
          maxPoints: 1,
          type: 'choice',
          prompt:
            'Dokończ zdanie (wybierz A/B/C i uzasadnienie 1./2./3.): Zmiany energii wewnętrznej gazu od stanu $X$ do stanu $Z$ w obu doświadczeniach spełniają relację:',
          options: [
            'A2: $\\Delta U_1 > \\Delta U_2$, ponieważ przyrost temperatury gazu od $X$ do $Z$ jest większy w doświadczeniu 1.',
            'B3: $\\Delta U_1 < \\Delta U_2$, ponieważ przyrost temperatury gazu od $X$ do $Z$ jest większy w doświadczeniu 2.',
            'C1: $\\Delta U_1 = \\Delta U_2$, ponieważ przyrost temperatury gazu od $X$ do $Z$ jest taki sam w obu doświadczeniach.',
            'A1: $\\Delta U_1 > \\Delta U_2$, ponieważ przyrost temperatury gazu od $X$ do $Z$ jest taki sam w obu doświadczeniach.',
          ],
          correctIndex: 2,
          officialAnswer: 'C1',
          solutionSteps: [
            'Stan początkowy $X$ i stan końcowy $Z$ są identyczne w obu doświadczeniach, więc przyrost temperatury $T_Z - T_X$ jest taki sam (**1**).',
            'Dla gazu doskonałego $\\Delta U = nC_V\\Delta T$, zatem $\\Delta U_1 = \\Delta U_2$ (**C1**).',
          ],
          ckeKey: ['1 pkt — poprawna odpowiedź: C1.'],
        },
        {
          num: '6.3',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Wyprowadź wzór pozwalający wyznaczyć ciepło pobrane łącznie w przemianach $X \\to Y \\to Z$ (doświadczenie 1.) tylko za pomocą $p_1, V_1, C_V, R$.',
          officialAnswer: '$Q_{XYZ} = p_1 V_1\\left(\\frac{7C_V}{R} + 6\\right)$',
          solutionSteps: [
            'Z I zasady termodynamiki: $Q_{XYZ} = \\Delta U_{XYZ} + W_{XYZ} = nC_V(T_Z - T_X) + W_{YZ}$.',
            'Z równania Clapeyrona: $nRT_X = 2p_1 V_1$ oraz $nRT_Z = 3p_1 \\cdot 3V_1 = 9p_1 V_1$, więc $n(T_Z - T_X) = \\frac{7p_1 V_1}{R}$.',
            'Praca w izobarze $Y \\to Z$: $W_{YZ} = 3p_1(3V_1 - V_1) = 6p_1 V_1$.',
            'Stąd $Q_{XYZ} = \\frac{7C_V}{R} p_1 V_1 + 6p_1 V_1 = p_1 V_1\\left(\\frac{7C_V}{R} + 6\\right)$.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda wyprowadzenia oraz końcowa postać wzoru $p_1 V_1\\left(\\frac{7C_V}{R} + 6\\right)$.',
            '2 pkt — zapisanie $Q = Q_{XY} + Q_{YZ}$ (lub I zasady termodynamiki z $\\Delta U$ i $W$) oraz poprawne wyznaczenie temperatur (lub $\\Delta T$) z równania stanu.',
            '1 pkt — zapisanie $Q = nC_V\\Delta T_{XY} + nC_p\\Delta T_{YZ}$ LUB I zasady termodynamiki z $\\Delta U = nC_V(T_Z - T_X)$ albo z $W = 6p_1 V_1$.',
          ],
        },
      ],
    },
    {
      id: 'cke-p13-2024-grudzien-probna-z7',
      deptId: 'phys-13',
      topicId: 'pn13-4',
      year: 2024,
      session: 'Grudzień 2024 (Próbna CKE)',
      taskNumber: 'Zadanie 7',
      source: 'CKE Grudzień 2024 (Próbna) • Zadanie 7',
      title: 'Konstrukcja biegu promienia przez układ dwóch soczewek skupiających',
      maxPoints: 4,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/matura-probna-fizyka-2024-grudzien-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2024-grudzien-probna-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2024-grudzien-probna-z7.png',
      figureCaption: 'Dwa ustawienia jednakowych soczewek skupiających S1 i S2 na wspólnej osi optycznej (CKE Grudzień 2024).',
      prompt:
        'Dwie jednakowe cienkie soczewki skupiające $S_1$ (ogniska $F_{1L}, F_{1P}$) i $S_2$ (ogniska $F_{2L}, F_{2P}$) ustawiono na wspólnej osi optycznej $O$ w dwóch konfiguracjach: na rysunku 1. ognisko $F_{1P}$ leży między $F_{2L}$ a $S_2$ (odległość od $S_2$ mniejsza niż $f$), natomiast na rysunku 2. ognisko $F_{1P}$ leży na lewo od $F_{2L}$ (odległość od $S_2$ większa niż $f$). Na soczewkę $S_1$ pada promień $P$ równoległy do osi optycznej.',
      hint:
        'Za $S_1$ promień przechodzi przez $F_{1P}$. Aby wyznaczyć jego dokładny kierunek za $S_2$, narysuj pomocniczy promień równoległy do niego przechodzący przez środek optyczny $S_2$ — oba promienie (lub ich przedłużenia) przecinają się w prawej płaszczyźnie ogniskowej soczewki $S_2$ (przechodzącej przez $F_{2P}$).',
      subtasks: [
        {
          num: '7',
          maxPoints: 4,
          type: 'open',
          prompt:
            'Na każdym z rysunków 1. i 2. opisz i wyznacz konstrukcyjnie dalszy bieg promienia $P$ od soczewki $S_1$ do $S_2$ oraz po przejściu przez soczewkę $S_2$.',
          officialAnswer:
            'Od $S_1$ do $S_2$ promień zawsze przechodzi przez $F_{1P}$. Za $S_2$: na rysunku 1. ($F_{1P}$ między $F_{2L}$ i $S_2$) promień nadal **oddala się** od osi optycznej (choć słabiej), natomiast na rysunku 2. ($F_{1P}$ przed $F_{2L}$) promień załamuje się tak, że **zbliża się** do osi optycznej i ją przecina. Dokładny kierunek wyznaczamy promieniem pomocniczym równoległym przez środek $S_2$ i prawą płaszczyzną ogniskową przez $F_{2P}$.',
          solutionSteps: [
            'Krok 1 (między $S_1$ i $S_2$): Promień $P$ biegnący równolegle do osi optycznej po przejściu przez $S_1$ zawsze przechodzi przez jej prawe ognisko $F_{1P}$ i pada na soczewkę $S_2$.',
            'Krok 2 (konstrukcja za $S_2$ metodą płaszczyzny ogniskowej): Rysujemy pomocniczy promień równoległy do odcinka promienia między $S_1$ i $S_2$, przechodzący bez załamania przez środek optyczny soczewki $S_2$. Wyznaczamy punkt jego przecięcia z prawą płaszczyzną ogniskową soczewki $S_2$ (pionowa prosta przez $F_{2P}$).',
            'Krok 3: Promień $P$ za soczewką $S_2$ musi przechodzić dokładnie przez ten wyznaczony punkt w płaszczyźnie ogniskowej (na rys. 1. oddala się od osi optycznej; na rys. 2. kieruje się ku osi i ją przecina).',
          ],
          ckeKey: [
            '4 pkt — poprawne narysowanie promienia przez $F_{1P}$ oraz konstrukcyjne wyznaczenie biegu za $S_2$ na obu rysunkach (rys. 1: oddala się od osi; rys. 2: zbliża się do osi).',
            '3 pkt — pełna konstrukcja na jednym rysunku + poprawny jakościowo kierunek bez konstrukcji na drugim.',
            '2 pkt — pełna konstrukcja tylko na jednym rysunku LUB poprawne kierunki jakościowe bez konstrukcji na obu rysunkach.',
            '1 pkt — poprawny bieg przez $F_{1P}$ i kierunek jakościowy bez konstrukcji na jednym rysunku.',
          ],
        },
      ],
    },
    {
      id: 'cke-p13-2022-maj-z11',
      deptId: 'phys-13',
      topicId: 'pn13-4',
      year: 2022,
      session: 'Maj 2022',
      taskNumber: 'Zadanie 11',
      source: 'CKE Maj 2022 • Zadanie 11',
      title: 'Identyfikacja linii widmowych wodoru w mieszaninie wodoru i helu',
      maxPoints: 5,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2022-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2022-maj-z11.png',
      figureCaption: 'Zarejestrowane widmo emisyjne mieszaniny wodoru i helu w zakresie 400–700 nm (CKE Maj 2022).',
      prompt:
        'Zarejestrowano widmo emisyjne (w zakresie $400\\text{–}700\\text{ nm}$) mieszaniny wodoru i helu. Atom wodoru emituje światło widzialne podczas przeskoków elektronu z poziomów $n \\in \\{3, 4, 5, 6\\}$ na poziom $k = 2$. Dane: $h \\approx 6{,}626\\cdot 10^{-34}\\text{ J}\\cdot\\text{s}$, $c \\approx 2{,}998\\cdot 10^8\\text{ m/s}$, $e \\approx 1{,}602\\cdot 10^{-19}\\text{ C}$, $E_1 \\approx -13{,}61\\text{ eV}$. Pomijamy odrzut atomu.',
      hint:
        'Ze wzoru $E_n - E_2 = \\frac{hc}{\\lambda_{n2}}$ (pamiętaj o przeliczeniu $\\text{eV}$ na dżule: $\\times 1{,}602\\cdot 10^{-19}$) wyznacz dowolną z czterech widzialnych linii serii Balmera ($656, 486, 434$ lub $410\\text{ nm}$).',
      subtasks: [
        {
          num: '11.1',
          maxPoints: 3,
          type: 'open',
          prompt:
            'Oblicz długość fali dla jednego wybranego przejścia $n \\to 2$ ($n \\in \\{3, 4, 5, 6\\}$) w atomie wodoru i zidentyfikuj odpowiadającą mu linię widmową na rysunku.',
          officialAnswer:
            'Jedna z czterech linii Balmera: $\\lambda_{32} \\approx 656\\text{ nm}$, $\\lambda_{42} \\approx 486\\text{ nm}$, $\\lambda_{52} \\approx 434\\text{ nm}$ albo $\\lambda_{62} \\approx 410\\text{ nm}$.',
          solutionSteps: [
            'Dla przejścia $3 \\to 2$: $E_{32} = E_3 - E_2 = -13{,}61\\text{ eV}\\left(\\frac{1}{9} - \\frac{1}{4}\\right) \\approx 1{,}890\\text{ eV} \\approx 3{,}028\\cdot 10^{-19}\\text{ J}$.',
            'Długość fali: $\\lambda_{32} = \\frac{hc}{E_{32}} = \\frac{6{,}626\\cdot 10^{-34} \\cdot 2{,}998\\cdot 10^8}{3{,}028\\cdot 10^{-19}}\\text{ m} \\approx 6{,}56\\cdot 10^{-7}\\text{ m} = 656\\text{ nm}$.',
            'Analogicznie dla pozostałych przejść widzialnych: $4 \\to 2$: $486\\text{ nm}$; $5 \\to 2$: $434\\text{ nm}$; $6 \\to 2$: $410\\text{ nm}$. Na widmie zaznaczamy wybraną linię znakiem X.',
          ],
          ckeKey: [
            '3 pkt — poprawna metoda obliczenia długości fali dla jednego z przejść $n \\in \\{3,4,5,6\\} \\to 2$, prawidłowy wynik liczbowy oraz zaznaczenie odpowiedniej linii na rysunku.',
            '2 pkt — wyprowadzenie wzoru $\\lambda_{n2} = \\frac{hc}{E_1(1/n^2 - 1/4)}$ LUB podstawienie wszystkich stałych LUB obliczenie $E_{n2}$ i zapisanie $hf = E_{n2}$.',
            '1 pkt — zapisanie $E_n - E_2 = E_{\\text{fot}}$ ze wzorami na poziomy energetyczne LUB zapisanie $E_n - E_2 = \\frac{hc}{\\lambda}$.',
          ],
        },
        {
          num: '11.2',
          maxPoints: 2,
          type: 'tf',
          prompt: 'Oceń prawdziwość poniższych stwierdzeń (P – prawdziwe, F – fałszywe).',
          statements: [
            {
              text: 'Energia fotonu emitowanego podczas przejścia $4 \\to 2$ jest równa energii fotonu pochłoniętego podczas przejścia $2 \\to 4$.',
              answer: 'P',
            },
            {
              text: 'Długość fali fotonu emitowanego podczas przejścia $4 \\to 2$ jest większa od długości fali fotonu emitowanego podczas przejścia $3 \\to 2$.',
              answer: 'F',
            },
            {
              text: 'Minimalna energia fotonu, który może spowodować wybicie elektronu z atomu wodoru w stanie podstawowym, wynosi w zaokrągleniu $13{,}6\\text{ eV}$.',
              answer: 'P',
            },
          ],
          officialAnswer: '1. P, 2. F, 3. P',
          solutionSteps: [
            '1. **Prawda**: Pomijając odrzut atomu, oba przejścia odpowiadają tej samej różnicy energii $|E_4 - E_2|$.',
            '2. **Fałsz**: $E_{42} > E_{32}$, więc długość fali $\\lambda_{42} = 486\\text{ nm}$ jest **mniejsza** od $\\lambda_{32} = 656\\text{ nm}$.',
            '3. **Prawda**: Energia jonizacji atomu wodoru ze stanu podstawowego ($n = 1 \\to \\infty$) wynosi $|E_1| \\approx 13{,}6\\text{ eV}$.',
          ],
          ckeKey: [
            '2 pkt — poprawne zaznaczenia w trzech zdaniach (P, F, P).',
            '1 pkt — poprawne zaznaczenia w dwóch zdaniach.',
          ],
        },
      ],
    },
    {
      id: 'cke-p13-2022-maj-z12',
      deptId: 'phys-13',
      topicId: 'pn13-4',
      year: 2022,
      session: 'Maj 2022',
      taskNumber: 'Zadanie 12',
      source: 'CKE Maj 2022 • Zadanie 12',
      title: 'Rozpad β⁻ ołowiu ²¹⁴Pb — krzywa R(t), czas połowicznego rozpadu i aktywność',
      maxPoints: 6,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/matura-fizyka-2022-maj-poziom-rozszerzony/',
      examPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-maj-matura-rozszerzona.pdf',
      keyPdfUrl: 'https://arkusze.pl/maturalne/fizyka-2022-maj-matura-rozszerzona-odpowiedzi.pdf',
      figureImage: '/cke/2022-maj-z12.png',
      figureCaption: 'Układ współrzędnych (t, R) do wykreślenia liczby zarejestrowanych rozpadów β⁻ izotopu ²¹⁴Pb (CKE Maj 2022).',
      prompt:
        'Detektor zliczał łączną liczbę $R$ cząstek $\\beta^-$ wyemitowanych od $t = 0$ przez próbkę izotopu ołowiu $^{214}\\text{Pb}$. Wyniki pomiarów $(t\\,[\\text{min}]; R)$: $(0; 0)$, $(40; 1275)$, $(80; 1749)$, $(120; 1903)$, $(160; 1966)$, $(200; 1986)$, $(240; 1996)$, $(280; 1998)$.',
      hint:
        'Liczba $R(t)$ dąży asymptotycznie do początkowej liczby jąder $N_0 \\approx 2000$. Czas połowicznego rozpadu $T_{1/2}$ odpowiada chwili, gdy rozpadło się $R = \\frac{1}{2}N_0 = 1000$ jąder. Średnia aktywność w przedziale $\\Delta t$ to $A_{\\Delta t} = \\frac{\\Delta R}{\\Delta t}$.',
      subtasks: [
        {
          num: '12.1',
          maxPoints: 3,
          type: 'numeric',
          prompt:
            'W układzie współrzędnych $(t, R)$ narysuj gładką krzywą $R(t)$ (dla $t \\in [0; 290\\text{ min}]$) i wyznacz czas połowicznego rozpadu $T_{1/2}$ izotopu $^{214}\\text{Pb}$ (w minutach).',
          expectedValue: 27,
          tolerance: 3,
          unit: 'min',
          officialAnswer: '$T_{1/2} \\approx 27\\text{ min}$ (CKE akceptuje przedział $26$ – $30\\text{ min}$)',
          solutionSteps: [
            'Z tabeli i gładkiej krzywej $R(t)$ widać, że liczba wszystkich rozpadłych jąder dąży do $N_0 = 2000$.',
            'Po czasie $t = T_{1/2}$ rozpadowi ulega połowa jąder, czyli $R(T_{1/2}) = 1000$.',
            'Z gładkiego wykresu dla $R = 1000$ odczytujemy $T_{1/2} \\approx 27\\text{ min}$ (analitycznie z $1275 = 2000(1 - 2^{-40/T})$ wychodzi $T \\approx 27{,}3\\text{ min}$).',
          ],
          ckeKey: [
            '3 pkt — naniesienie punktów, gładka krzywa ciągła $R(t)$, wskazanie połowy liczby jąder ($1000$) i odczyt $T_{1/2} \\in [26; 30]\\text{ min}$.',
            '2 pkt — gładki wykres + wskazanie $R = 1000$ bez odczytu $T_{1/2}$, LUB krzywa łamana + odczyt $T_{1/2}$, LUB liniowe oszacowanie z tabeli ($\\approx 31\\text{ min}$).',
            '1 pkt — samo naniesienie punktów i gładka krzywa $R(t)$ LUB samo stwierdzenie z tabeli, że połowa jąder to $1000$.',
          ],
        },
        {
          num: '12.2',
          maxPoints: 2,
          type: 'numeric',
          prompt:
            'Oblicz stosunek średniej aktywności badanej próbki w przedziale czasu od $t = 120\\text{ min}$ do $t = 160\\text{ min}$ do średniej aktywności w przedziale od $t = 0$ do $t = 40\\text{ min}$.',
          expectedValue: 0.05,
          tolerance: 0.01,
          unit: '',
          officialAnswer: '$\\frac{A_{120\\text{–}160}}{A_{0\\text{–}40}} = \\frac{63}{1275} \\approx 0{,}05$',
          solutionSteps: [
            'Średnia aktywność w przedziale $120\\text{–}160\\text{ min}$: $A_{120\\text{–}160} = \\frac{1966 - 1903}{160 - 120}\\text{ min}^{-1} = \\frac{63}{40}\\text{ min}^{-1} = 1{,}575\\text{ min}^{-1}$.',
            'Średnia aktywność w przedziale $0\\text{–}40\\text{ min}$: $A_{0\\text{–}40} = \\frac{1275 - 0}{40 - 0}\\text{ min}^{-1} = 31{,}875\\text{ min}^{-1}$.',
            'Iloraz aktywności: $\\frac{A_{120\\text{–}160}}{A_{0\\text{–}40}} = \\frac{63}{1275} \\approx 0{,}0494 \\approx 0{,}05$.',
          ],
          ckeKey: [
            '2 pkt — poprawna metoda obliczenia (lub oszacowania z $T_{1/2}$) ilorazu średnich aktywności oraz prawidłowy wynik ($\\approx 0{,}05$ lub $0{,}04$ przy szacowaniu z $T_{1/2}$).',
            '1 pkt — poprawne obliczenie średniej aktywności w jednym z przedziałów czasu (lub zapisanie ilorazu $(1/2)^{120/27}$).',
          ],
        },
        {
          num: '12.3',
          maxPoints: 1,
          type: 'open',
          prompt:
            'Uzupełnij równanie rozpadu $\\beta^-$ jądra ołowiu $^{214}\\text{Pb}$ (z pominięciem antyneutrina): $^{214}_{\\dots}\\text{Pb} \\to {}^{\\dots}_{\\dots}\\dots + \\beta^-$.',
          officialAnswer: '$^{214}_{82}\\text{Pb} \\to {}^{214}_{83}\\text{Bi} + \\beta^-$',
          solutionSteps: [
            'Z układu okresowego w Karcie Wzorów liczba atomowa ołowiu wynosi $Z_{\\text{Pb}} = 82$.',
            'W rozpadzie $\\beta^-$ liczba masowa pozostaje $A = 214$, a liczba atomowa rośnie do $Z = 82 + 1 = 83$, co odpowiada bizmutowi ($\\text{Bi}$): $^{214}_{82}\\text{Pb} \\to {}^{214}_{83}\\text{Bi} + \\beta^-$.',
          ],
          ckeKey: [
            '1 pkt — wpisanie właściwych liczb atomowych ($82, 83$), liczby masowej ($214$) oraz symbolu pierwiastka ($\\text{Bi}$).',
          ],
        },
      ],
    },
  ],
};
