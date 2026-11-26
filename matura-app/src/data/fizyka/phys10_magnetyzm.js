export const phys10Magnetyzm = {
  id: 'phys-10',
  displayNum: 10,
  code: 'DZIAŁ 10',
  title: 'Magnetyzm, Indukcja EM i Prąd Przemienny',
  subtitle: 'Siła Lorentza, selektor, źródła pola B, siła elektrodynamiczna, prawo Faradaya, prądnica, transformator i fale EM',
  duration: '14–16 h (Tygodnie 16–17)',
  xp: 280,
  notes: [
    {
      id: 'pn10-1',
      title: 'Pole magnetyczne, siła Lorentza, selektor i cyklotron',
      badge: 'Ruch ładunku w polu B',
      intro:
        'Pole magnetyczne działa siłą Lorentza wyłącznie na ładunek będący w RUCHU — i to siłą zawsze prostopadłą do prędkości, przez co siła Lorentza NIE wykonuje pracy i NIE zmienia szybkości cząstki!',
      blocks: [
        {
          type: 'prose',
          heading: 'Siła Lorentza, tor kołowy i linia śrubowa',
          paragraphs: [
            'Wartość siły Lorentza: $F_L = |q| v B \\sin\\alpha$, gdzie $\\alpha$ to kąt między $\\vec{v}$ a $\\vec{B}$. Kierunek wyznaczamy regułą lewej dłoni (dla ładunku dodatniego; dla elektronu przeciwnie!).',
            'Gdy $\\vec{v} \\perp \\vec{B}$, cząstka porusza się po okręgu (siła Lorentza pełni rolę siły dośrodkowej): $|q|vB = \\frac{mv^2}{R} \\Rightarrow R = \\frac{mv}{|q|B}$, a okres obiegu $T = \\frac{2\\pi m}{|q|B}$ **nie zależy od prędkości $v$**!',
            '**Ruch po linii śrubowej (helisie):** Gdy $\\vec{v}$ tworzy kąt $\\alpha$ ($0^\\circ < \\alpha < 90^\\circ$) z jednorodnym polem $\\vec{B}$, rozkładamy prędkość na składową równoległą $v_\\parallel = v\\cos\\alpha$ (ruch jednostajny wzdłuż linii $\\vec{B}$, bo $\\sin 0^\\circ = 0$) i prostopadłą $v_\\perp = v\\sin\\alpha$ (ruch po okręgu o promieniu $R = \\frac{m v_\\perp}{|q|B}$). Skok linii śrubowej wynosi $h = v_\\parallel T = v\\cos\\alpha \\cdot \\frac{2\\pi m}{|q|B}$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-10-lorentz-okrag',
          title: 'Rysunek 1. Ruch ładunku dodatniego i ujemnego w jednorodnym polu B⃗',
          caption: 'Krzyżyki oznaczają wektor B⃗ skierowany za płaszczyznę rysunku; dla ładunku (−) zwrot siły Lorentza jest przeciwny.',
        },
        {
          type: 'prose',
          heading: 'Selektor prędkości, spektrometr mas i cyklotron',
          paragraphs: [
            '**Selektor prędkości:** Cząstka wpada w obszar skrzyżowanych, wzajemnie prostopadłych pól $\\vec{E} \\perp \\vec{B}$ (prostopadłych także do $\\vec{v}$). Przelatuje prostoliniowo bez odchylenia tylko wtedy, gdy siła elektryczna równoważy siłę Lorentza: $|q|E = |q|vB \\Rightarrow v = \\frac{E}{B}$ (niezależnie od masy i ładunku!).',
            '**Spektrometr mas:** Jony o znanej prędkości (z selektora lub przyspieszone napięciem $U$: $v = \\sqrt{\\frac{2|q|U}{m}}$) wpadają prostopadle do pola $\\vec{B}$ i zakreślają półokręgi o promieniu $R = \\frac{mv}{|q|B} = \\frac{1}{B}\\sqrt{\\frac{2mU}{|q|}}$, dzięki czemu izotopy o różnych masach $m$ trafiają w różne miejsca detektora.',
            '**Cyklotron:** Cząstki są przyspieszane zmiennym polem elektrycznym w szczelinie między dwoma metalowymi duantami, a stałe pole magnetyczne $\\vec{B}$ zawraca je po coraz większych półokręgach. Ponieważ dla prędkości nierelatywistycznych ($v \\ll c$) okres obiegu $T = \\frac{2\\pi m}{|q|B}$ jest **stały** (niezależny od $v$ i $R$), napięcie przyspieszające przełącza się ze stałą częstotliwością $f = \\frac{|q|B}{2\\pi m}$.',
          ],
        },
      ],
    },
    {
      id: 'pn10-2',
      title: 'Źródła pola magnetycznego, siła elektrodynamiczna i moment siły',
      badge: 'Prąd w polu B i wzory z Karty Wzorów',
      intro:
        'Każdy prąd elektryczny wytwarza wokół siebie pole magnetyczne, a przewodnik z prądem umieszczony w polu magnetycznym doznaje siły elektrodynamicznej — to podstawa działania silników elektrycznych!',
      blocks: [
        {
          type: 'prose',
          heading: 'Źródła pola magnetycznego (Karta Wzorów CKE 2023)',
          paragraphs: [
            'Przenikalność magnetyczna próżni: $\\mu_0 = 4\\pi\\cdot 10^{-7}\\,\\frac{\\text{T}\\cdot\\text{m}}{\\text{A}}$.',
            '**Długi prostoliniowy przewodnik z prądem $I$:** Indukcja pola w odległości $r$ od przewodnika wynosi $B = \\frac{\\mu_0 I}{2\\pi r}$. Linie pola są współśrodkowymi okręgami wokół przewodu, a ich zwrot wyznaczamy **regułą prawej dłoni**: kciuk wskazuje kierunek prądu $I$, a zgięte palce zwrot wektora $\\vec{B}$ (motyw CKE Maj 2025 Zad. 8!).',
            '**Długa zwojnica (solenoid)** o $N$ zwojach i długości $L$ z prądem $I$: wewnątrz pole jest jednorodne, a jego indukcja wynosi $B = \\frac{\\mu_0 N I}{L}$ (reguła prawej dłoni: zgięte palce wzdłuż prądu w zwojach, kciuk wskazuje zwrot $\\vec{B}$ i biegun północny $\\text{N}$).',
          ],
        },
        {
          type: 'prose',
          heading: 'Siła elektrodynamiczna i moment siły na pętlę z prądem',
          paragraphs: [
            'Wartość siły działającej na prostoliniowy odcinek przewodnika o długości $l$ z prądem $I$: $F_{\\text{ed}} = B I l \\sin\\alpha$. Dwa równoległe przewodniki z prądami płynącymi w **tę samą stronę przyciągają się**, a w **przeciwne strony odpychają się**.',
            '**Moment siły działający na pętlę (ramkę) z prądem w jednorodnym polu $\\vec{B}$ (Karta Wzorów CKE 2023):** $M = I S B \\sin\\angle(\\vec{S}, \\vec{B})$ (dla cewki o $N$ zwojach: $M = N I S B \\sin\\beta$, gdzie $\\vec{S}$ jest wektorem prostopadłym do płaszczyzny pętli). Gdy płaszczyzna ramki jest równoległa do linii $\\vec{B}$ ($\\angle(\\vec{S}, \\vec{B}) = 90^\\circ$), moment obrotowy jest maksymalny ($M_{\\max} = I S B$) — to zasada działania silnika elektrycznego i miernika magnetoelektrycznego!',
          ],
        },
      ],
    },
    {
      id: 'pn10-3',
      title: 'Indukcja elektromagnetyczna i reguła Lenza',
      badge: 'Prawo Faradaya',
      intro:
        'Zmieniający się strumień pola magnetycznego wzbudza w obwodzie siłę elektromotoryczną indukcji. Reguła Lenza mówi wprost: przyroda nie lubi zmian strumienia!',
      blocks: [
        {
          type: 'prose',
          heading: 'Strumień $\\Phi$, prawo Faradaya i pręt na szynach',
          paragraphs: [
            'Strumień magnetyczny: $\\Phi = B S \\cos\\alpha\\,[\\text{Wb}]$, gdzie $\\alpha$ to kąt między $\\vec{B}$ a **normalną** (prostopadłą) do powierzchni ramki!',
            '**Prawo Faradaya:** $\\mathcal{E}_{\\text{ind}} = -\\frac{\\Delta\\Phi}{\\Delta t}$ (dla zwojnicy o $N$ zwojach: $\\times N$). **Reguła Lenza:** prąd indukcyjny ma taki kierunek, aby wytworzone przez niego pole magnetyczne **przeciwdziałało zmianie strumienia**, która ten prąd wywołała.',
            'Pręt o długości $l$ przesuwany z prędkością $v$ prostopadle do linii pola $B$ indukuje SEM: $\\mathcal{E}_{\\text{ind}} = B l v$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-10-pret-na-szynach',
          title: 'Rysunek 2. Pręt poruszający się po szynach w polu B⃗',
          caption: 'Prąd indukcyjny I_ind wywołuje siłę elektrodynamiczną F_ed hamującą ruch pręta (reguła Lenza).',
        },
      ],
    },
    {
      id: 'pn10-4',
      title: 'Prądnica, prąd przemienny, transformator i fale EM',
      badge: 'Prądnica, transformator i widmo EM',
      intro:
        'Transformator działa wyłącznie dla prądu zmiennego (bo potrzebna jest zmiana strumienia $\\Delta\\Phi/\\Delta t$!), a prądnica zamienia energię mechaniczną obrotu ramki w sinusoidalne napięcie.',
      blocks: [
        {
          type: 'prose',
          heading: 'Prądnica, wartości skuteczne, praca prądu i transformator (Karta Wzorów CKE 2023)',
          paragraphs: [
            '**Prądnica prądu przemiennego:** Ramka o $N$ zwojach i polu $S$ obracająca się w jednorodnym polu $B$ ze stałą prędkością kątową $\\omega = 2\\pi f$ generuje sinusoidalną SEM: $\\mathcal{E}(t) = N B S \\omega \\sin(\\omega t + \\varphi_0)$, gdzie amplituda napięcia (maksymalna SEM) wynosi $\\mathcal{E}_0 = N B S \\omega$. Dwukrotne przyspieszenie obrotu podwoi zarówno częstotliwość $f$, jak i amplitudę $\\mathcal{E}_0$!',
            '**Wartości skuteczne i praca prądu sinusoidalnego:** Dla prądu sinusoidalnego $U_{\\text{sk}} = \\frac{U_0}{\\sqrt{2}}$ oraz $I_{\\text{sk}} = \\frac{I_0}{\\sqrt{2}}$ (w gniazdku $U_{\\text{sk}} = 230\\text{ V}$, więc amplituda $U_0 \\approx 325\\text{ V}$!). Praca prądu sinusoidalnego na odbiorniku oporowym w czasie jednego okresu $T$ (Karta Wzorów CKE 2023): $W = \\frac{1}{2} U_0 I_0 T = U_{\\text{sk}} I_{\\text{sk}} T$ (moc średnia $P_{\\text{śr}} = U_{\\text{sk}} I_{\\text{sk}} = \\frac{1}{2}U_0 I_0$).',
            '**Transformator idealny i realne straty:** Dla transformatora idealnego $\\frac{U_1}{U_2} = \\frac{N_1}{N_2}$ oraz $P_1 = P_2 \\Rightarrow U_1 I_1 = U_2 I_2$. W rzeczywistym transformatorze sprawność $\\eta = \\frac{P_2}{P_1} < 100\\%$ z powodu: (1) **prądów wirowych** indukowanych w rdzeniu (ogranicza się je, składając rdzeń z cienkich, odizolowanych od siebie blach transformatorowych!), (2) **strat ciepła Joule’a** na oporze uzwojeń ($I^2 R$), (3) rozproszenia strumienia magnetycznego i przemagnesowywania rdzenia.',
            '**Widmo fal EM (rosnąca częstotliwość / malejąca długość $\\lambda$):** radiowe $\\to$ mikrofale $\\to$ podczerwień (IR) $\\to$ światło widzialne ($400\\text{–}700\\text{ nm}$) $\\to$ ultrafiolet (UV) $\\to$ rentgenowskie (X) $\\to$ gamma ($\\gamma$). W próżni wszystkie biegną z prędkością $c \\approx 3{,}0\\cdot 10^8\\text{ m/s}$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-10-transformator',
          title: 'Rysunek 3. Budowa transformatora idealnego',
          caption: 'Przekładnia napięciowa zależy od stosunku liczby zwojów N₁/N₂.',
        },
        {
          type: 'diagram',
          svgId: 'svg-10-widmo-em',
          title: 'Rysunek 4. Widmo fal elektromagnetycznych',
          caption: 'Wraz ze wzrostem częstotliwości f rośnie energia fotonu E = hf, a maleje długość fali λ = c/f.',
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf10-1', front: 'Czy siła Lorentza może zmienić wartość prędkości cząstki w stałym polu magnetycznym?', back: 'NIE — jest zawsze prostopadła do $\\vec{v}$, więc nie wykonuje pracy ($W = 0$) i zmienia tylko kierunek prędkości.', category: 'prawo' },
    { id: 'pf10-2', front: 'Wzór na promień okręgu cząstki o masie $m$ i ładunku $q$ w polu magnetycznym $B$ ($\\vec{v}\\perp\\vec{B}$):', back: '$R = \\frac{mv}{|q|B}$', category: 'wzor' },
    { id: 'pf10-3', front: 'Dlaczego transformator nie działa dla prądu stałego?', back: 'Bo przy stałym prądzie strumień magnetyczny w rdzeniu jest stały ($\\Delta\\Phi/\\Delta t = 0$), więc nie indukuje się SEM w uzwojeniu wtórnym.', category: 'zjawisko' },
    { id: 'pf10-4', front: 'Jak obliczyć napięcie maksymalne (amplitudę) prądu przemiennego w gniazdku $230\\text{ V}$?', back: '$U_0 = U_{\\text{sk}}\\sqrt{2} \\approx 230\\cdot 1{,}41 \\approx 325\\text{ V}$.', category: 'wzor' },
    { id: 'pf10-5', front: 'Jaką prędkość $v$ mają cząstki przechodzące bez odchylenia przez selektor prędkości ($\\vec{E}\\perp\\vec{B}$)?', back: '$v = \\frac{E}{B}$ (z równowagi $|q|E = |q|vB$; niezależnie od masy i ładunku!).', category: 'wzor' },
    { id: 'pf10-6', front: 'Wzory z Karty Wzorów na indukcję $B$ prostoliniowego przewodu, długiego solenoidu oraz moment siły na ramkę z prądem:', back: 'Przewód: $B = \\frac{\\mu_0 I}{2\\pi r}$; solenoid: $B = \\frac{\\mu_0 N I}{L}$; moment siły: $M = I S B \\sin\\angle(\\vec{S}, \\vec{B})$.', category: 'wzor' },
    { id: 'pf10-7', front: 'Wzór na SEM prądnicy prądu przemiennego oraz dlaczego rdzeń transformatora robi się z izolowanych blach?', back: '$\\mathcal{E}(t) = N B S \\omega \\sin(\\omega t + \\varphi_0)$. Rdzeń z cienkich, izolowanych blach ogranicza straty energii na **prądy wirowe**.', category: 'zjawisko' },
  ],
  quiz: [
    {
      id: 'pq10-1',
      q: 'Proton i cząstka $\\alpha$ ($m_\\alpha \\approx 4m_p$, $q_\\alpha = 2e$) wlatują z tą samą prędkością $v$ prostopadle do jednorodnego pola magnetycznego $B$. Stosunek promieni ich torów $R_\\alpha / R_p$ wynosi:',
      options: ['$1 : 2$', '$1 : 1$', '$2 : 1$', '$4 : 1$'],
      correct: 2,
      explanation: '$R = \\frac{mv}{qB}$. Zatem $\\frac{R_\\alpha}{R_p} = \\frac{m_\\alpha / q_\\alpha}{m_p / q_p} = \\frac{4/2}{1/1} = 2$.',
    },
    {
      id: 'pq10-2',
      q: 'Które z poniższych fal elektromagnetycznych mają **największą częstotliwość**?',
      options: ['Mikrofale', 'Światło czerwone', 'Promieniowanie UV', 'Promieniowanie gamma'],
      correct: 3,
      explanation: 'Promieniowanie gamma ma najmniejszą długość fali i największą częstotliwość oraz energię fotonów w całym widmie EM.',
    },
    {
      id: 'pq10-3',
      q: 'Przez selektor prędkości o skrzyżowanych polach $E = 2{,}0\\cdot 10^4\\text{ V/m}$ i $B = 0{,}050\\text{ T}$ przelatuje bez odchylenia wiązka jonów. Prędkość tych jonów wynosi:',
      options: ['$1{,}0\\cdot 10^3\\text{ m/s}$', '$4{,}0\\cdot 10^5\\text{ m/s}$', '$2{,}5\\cdot 10^{-6}\\text{ m/s}$', 'Zależy od masy i ładunku jonu'],
      correct: 1,
      explanation: 'Warunek braku odchylenia w selektorze: $|q|E = |q|vB \\Rightarrow v = \\frac{E}{B} = \\frac{2{,}0\\cdot 10^4}{0{,}050} = 4{,}0\\cdot 10^5\\text{ m/s}$.',
    },
    {
      id: 'pq10-4',
      q: 'Ramka prądnicy prądu przemiennego obraca się w jednorodnym polu magnetycznym $B$. Jeśli dwukrotnie zwiększymy częstotliwość obrotów ramki (bez zmiany $N, B, S$), to maksymalna indukowana SEM ($\\mathcal{E}_0$) oraz okres $T$ napięcia zmienią się następująco:',
      options: [
        '$\\mathcal{E}_0$ wzrośnie $2\\times$, $T$ zmaleje $2\\times$',
        '$\\mathcal{E}_0$ nie zmieni się, $T$ zmaleje $2\\times$',
        '$\\mathcal{E}_0$ wzrośnie $4\\times$, $T$ zmaleje $2\\times$',
        '$\\mathcal{E}_0$ wzrośnie $2\\times$, $T$ wzrośnie $2\\times$',
      ],
      correct: 0,
      explanation: 'Z $\\mathcal{E}_0 = N B S \\omega = 2\\pi f N B S$ wynika, że dwukrotny wzrost $f$ podwaja $\\mathcal{E}_0$ i jednocześnie zmniejsza okres $T = 1/f$ dwukrotnie.',
    },
  ],
  examTasks: [],
};
