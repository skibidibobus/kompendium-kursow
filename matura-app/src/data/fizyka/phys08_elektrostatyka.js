export const phys08Elektrostatyka = {
  id: 'phys-08',
  displayNum: 8,
  code: 'DZIAŁ 8',
  title: 'Elektrostatyka',
  subtitle: 'Prawo Coulomba, superpozycja, przewodnik w polu E, energia potencjalna układu i kondensatory',
  duration: '7–8 h (Tydzień 13)',
  xp: 240,
  notes: [
    {
      id: 'pn8-1',
      title: 'Ładunek, prawo Coulomba, superpozycja i przewodnik w polu E',
      badge: 'Oddziaływania ładunków i przewodniki',
      intro:
        'Elektrostatyka jest matematycznie bliźniaczo podobna do grawitacji — z jedną zasadniczą różnicą: ładunki mogą mieć znak $+$ lub $-$, więc potrafią się zarówno przyciągać, jak i odpychać.',
      blocks: [
        {
          type: 'prose',
          heading: 'Prawo Coulomba, natężenie $\\vec{E}$ i zasada superpozycji',
          paragraphs: [
            'Wartość siły między ładunkami punktowymi $q_1, q_2$ w odległości $r$: $F = k\\frac{|q_1 q_2|}{r^2}$, gdzie $k = \\frac{1}{4\\pi\\varepsilon_0} \\approx 8{,}99\\cdot 10^9\\,\\frac{\\text{N}\\cdot\\text{m}^2}{\\text{C}^2}$.',
            'Natężenie pola elektrycznego: $\\vec{E} = \\frac{\\vec{F}}{q}\\,[\\text{N/C} = \\text{V/m}]$ (dla ładunku punktowego $E = k\\frac{|q|}{r^2}$). Zwrot wektora $\\vec{E}$ jest zgodny z siłą działającą na **ładunek dodatni** (linie pola wychodzą z $+$, wchodzą do $-$).',
            '**Zasada superpozycji:** Wypadkowe natężenie pola od kilku ładunków to **suma wektorowa** $\\vec{E} = \\sum \\vec{E}_i$ (rysujemy wektory i dodajemy składowe!), natomiast wypadkowy potencjał w danym punkcie to **suma algebraiczna** (skalarna, ze znakami ładunków!): $V = \\sum V_i = \\sum k\\frac{q_i}{r_i}$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-08-linie-pola',
          title: 'Rysunek 1. Linie pola elektrycznego (dipol oraz kondensator płaski)',
          caption: 'Wewnątrz kondensatora płaskiego linie pola są równoległe i równoodległe (pole jednorodne E = const).',
        },
        {
          type: 'prose',
          heading: 'Przewodnik w polu elektrostatycznym, klatka Faradaya i indukcja',
          paragraphs: [
            '**Przewodnik w równowadze elektrostatycznej:** Wewnątrz przewodnika natężenie pola elektrycznego wynosi zawsze **zero** ($\\vec{E}_{\\text{wew}} = \\vec{0}$), a cały nadmiarowy ładunek gromadzi się **wyłącznie na zewnętrznej powierzchni** (najgęściej na ostrzach o najmniejszym promieniu krzywizny). Cały przewodnik jest **obszarem ekwipotencjalnym** ($V = \\text{const}$), a linie pola $\\vec{E}$ są zawsze prostopadłe do jego powierzchni.',
            '**Naładowana kula przewodząca o promieniu $R$ i ładunku $Q$:** Na zewnątrz ($r \\ge R$) pole i potencjał są takie jak od ładunku punktowego w środku ($E = k\\frac{|Q|}{r^2}$, $V = k\\frac{Q}{r}$). **Wewnątrz kuli ($r < R$):** natężenie $E = 0$, ale potencjał jest **stały i równy potencjałowi na powierzchni**: $V = k\\frac{Q}{R} \\neq 0$!',
            '**Klatka Faradaya, indukcja elektrostatyczna i uziemienie:** Metalowa obudowa (klatka Faradaya) ekranuje wnętrze przed zewnętrznym polem elektrostatycznym, bo rozdzielone na jej ściankach ładunki wytwarzają pole dokładnie znoszące pole zewnętrzne. Zbliżenie naładowanego ciała do obojętnego przewodnika wywołuje **indukcję elektrostatyczną** (rozdział ładunków $+$ i $-$). Jeśli w obecności tego ciała **uziemimy** przewodnik (połączymy z Ziemią o $V = 0$), jednoimienny ładunek odpłynie do Ziemi — po odłączeniu uziemienia i oddaleniu ciała indukującego przewodnik pozostanie trwale naładowany ładunkiem **przeciwnego znaku**.',
          ],
        },
      ],
    },
    {
      id: 'pn8-2',
      title: 'Potencjał, energia potencjalna układu i ruch ładunku w polu',
      badge: 'Energia potencjalna i rzut w polu E',
      intro:
        'Jeśli opanowałeś rzut poziomy w Dziale 2, to ruch elektronu w kondensatorze masz już w małym palcu — działa dokładnie ta sama matematyka. Do tego dochodzi bilans energii $E_k + qV = \\text{const}$!',
      blocks: [
        {
          type: 'prose',
          heading: 'Potencjał, energia potencjalna układu ładunków i odchylanie wiązki',
          paragraphs: [
            'Potencjał $V = \\frac{E_p}{q}\\,[\\text{V}] \\Rightarrow$ **energia potencjalna ładunku w polu elektrycznym: $E_p = qV$**. Napięcie między punktami $A$ i $B$: $U_{AB} = V_A - V_B$. Praca sił pola przy przeniesieniu ładunku $q$ z $A$ do $B$: $W_{A\\to B} = qU_{AB} = -\\Delta E_p$. W polu jednorodnym między okładkami odległymi o $d$: $E = \\frac{U}{d}$.',
            '**Energia potencjalna układu ładunków punktowych:** Dla pary ładunków w odległości $r$ wynosi $E_p = k\\frac{q_1 q_2}{r}$ (ze znakami ładunków: dla jednoimiennych $E_p > 0$, dla różnoimiennych $E_p < 0$). Dla układu wielu ładunków sumujemy po **wszystkich parach** (każdą parę liczymy raz!): $E_p = \\sum_{i < j} k\\frac{q_i q_j}{r_{ij}}$. Z zasady zachowania energii dla poruszającej się cząstki w polu elektrostatycznym: $E_{k1} + qV_1 = E_{k2} + qV_2$.',
            'Elektron wlatujący równolegle do okładek kondensatora z prędkością $v_0$ porusza się w osi $X$ ruchem jednostajnym ($x = v_0 t$), a w osi $Y$ ruchem jednostajnie przyspieszonym z przyspieszeniem $a_y = \\frac{eE}{m_e} = \\frac{eU}{m_e d}$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-08-elektron-w-kondensatorze',
          title: 'Rysunek 2. Tor paraboliczny elektronu w kondensatorze płaskim',
          caption: 'Elektron (ładunek ujemny) zakrzywia tor w stronę okładki dodatniej (+), przeciwnie do zwrotu wektora E⃗.',
        },
      ],
    },
    {
      id: 'pn8-3',
      title: 'Kondensator płaski, dielektryk i łączenie kondensatorów',
      badge: 'Pułapka CKE: bateria podłączona vs odłączona',
      intro:
        'To jedno z najbardziej ulubionych pytań maturalnych CKE: co się stanie z $C, Q, U, E$ po wsunięciu dielektryka, rozsunięciu okładek albo połączeniu dwóch kondensatorów?',
      blocks: [
        {
          type: 'prose',
          heading: 'Pojemność, energia i łączenie kondensatorów',
          paragraphs: [
            'Pojemność kondensatora płaskiego: $C = \\frac{Q}{U} = \\varepsilon_0 \\varepsilon_r \\frac{S}{d}\\,[\\text{F}]$. Energia zgromadzona w kondensatorze: $E_c = \\frac{1}{2}CU^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QU$.',
            '**Łączenie kondensatorów:** W połączeniu **równoległym** napięcie na obu jest takie samo ($U = \\text{const}$), a ładunki się dodają: $C_z = C_1 + C_2$. W połączeniu **szeregowym** ładunek na okładkach jest taki sam ($Q = \\text{const}$), a napięcia się dodają: $\\frac{1}{C_z} = \\frac{1}{C_1} + \\frac{1}{C_2}$ (odwrotnie niż dla oporników!).',
            '**Łączenie naładowanych kondensatorów (zachowanie ładunku):** Gdy dwa naładowane kondensatory $(C_1, Q_1)$ i $(C_2, Q_2)$ połączymy równolegle okładkami jednoimiennymi (bez baterii), ładunek całkowity jest zachowany: $Q_{\\text{całk}} = Q_1 + Q_2$ (dla różnoimiennych: $|Q_1 - Q_2|$), a napięcie końcowe wyrównuje się do $U_k = \\frac{Q_1 + Q_2}{C_1 + C_2}$. **Uwaga CKE:** jeśli początkowo $U_1 \\neq U_2$, to energia końcowa $E_{c,k} = \\frac{(Q_1+Q_2)^2}{2(C_1+C_2)}$ jest **mniejsza** od początkowej — różnica $\\Delta E$ wydziela się w postaci **ciepła** w przewodach łączących (i promieniowania EM)!',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-08-kondensator-dielektryk',
          title: 'Rysunek 3. Dwa scenariusze zmiany parametrów kondensatora',
          caption: 'Podłączony do baterii: U = const. Odłączony od baterii: Q = const!',
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Złota reguła CKE dla kondensatora',
          items: [
            '**Kondensator PODŁĄCZONY do baterii ($U = \\text{const}$):** wsunięcie dielektryka ($\\varepsilon_r > 1$) zwiększa $C$, więc ładunek $Q = CU$ rośnie, a natężenie $E = U/d$ nie zmienia się.',
            '**Kondensator ODŁĄCZONY od baterii ($Q = \\text{const}$):** wsunięcie dielektryka zwiększa $C$, więc napięcie $U = Q/C$ maleje, a energia $E_c = \\frac{Q^2}{2C}$ maleje (dielektryk jest wciągany do środka!).',
          ],
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf8-1', front: 'Związek między natężeniem pola $E$ a napięciem $U$ w kondensatorze płaskim o odległości okładek $d$:', back: '$E = \\frac{U}{d}$ (jednostka: $\\text{V/m} = \\text{N/C}$).', category: 'wzor' },
    { id: 'pf8-2', front: 'Co jest stałe w kondensatorze odłączonym od źródła napięcia podczas rozsuwania okładek?', back: 'Ładunek $Q = \\text{const}$ (bo nie ma dokąd odpłynąć).', category: 'zjawisko' },
    { id: 'pf8-3', front: 'Co jest stałe w kondensatorze podłączonym cały czas do baterii?', back: 'Napięcie $U = \\text{const}$.', category: 'zjawisko' },
    { id: 'pf8-4', front: 'Jak obliczyć prędkość elektronu przyspieszonego ze spoczynku napięciem $U$?', back: '$eU = \\frac{1}{2}m_e v^2 \\Rightarrow v = \\sqrt{\\frac{2eU}{m_e}}$.', category: 'wzor' },
    { id: 'pf8-5', front: 'Ile wynoszą natężenie pola $E$ i potencjał $V$ WEWNĄTRZ naładowanej kuli przewodzącej o promieniu $R$ i ładunku $Q$?', back: 'Wewnątrz ($r < R$): $E = 0$, natomiast potencjał jest stały i niezerowy: $V = k\\frac{Q}{R}$ (taki jak na powierzchni!).', category: 'prawo' },
    { id: 'pf8-6', front: 'Wzór na energię potencjalną układu ładunków punktowych oraz związek $E_p$ z potencjałem $V$:', back: '$E_p = \\sum_{i < j} k\\frac{q_i q_j}{r_{ij}}$ (każdą parę liczymy raz, ze znakami!); dla ładunku $q$ w polu o potencjale $V$: $E_p = qV$.', category: 'wzor' },
    { id: 'pf8-7', front: 'Pojemność zastępcza kondensatorów połączonych równolegle i szeregowo + co dzieje się z energią przy łączeniu naładowanych kondensatorów?', back: 'Równolegle: $C_z = C_1 + C_2$; Szeregowo: $\\frac{1}{C_z} = \\frac{1}{C_1} + \\frac{1}{C_2}$. Przy łączeniu kondensatorów o różnych napięciach ładunek jest zachowany ($U_k = \\frac{Q_1+Q_2}{C_1+C_2}$), ale część energii zamienia się w ciepło!', category: 'wzor' },
  ],
  quiz: [
    {
      id: 'pq8-1',
      q: 'Naładowany kondensator płaski odłączono od baterii, a następnie dwukrotnie zwiększono odległość $d$ między jego okładkami. Energia zgromadzona w kondensatorze:',
      options: ['zmalała dwukrotnie', 'wzrosła dwukrotnie', 'nie zmieniła się', 'wzrosła czterokrotnie'],
      correct: 1,
      explanation: 'Przy odłączonej baterii $Q = \\text{const}$. Gdy $d$ rośnie $2\\times$, pojemność $C = \\varepsilon_0 S/d$ maleje $2\\times$. Zatem $E_c = \\frac{Q^2}{2C}$ rośnie $2\\times$ (wykonaliśmy pracę nad przyciągającymi się okładkami!).',
    },
    {
      id: 'pq8-2',
      q: 'Elektron przyspieszony napięciem $U = 100\\text{ V}$ uzyskuje energię kinetyczną równą:',
      options: ['$100\\text{ J}$', '$100\\text{ eV}$', '$1{,}6\\cdot 10^{-19}\\text{ J}$', '$100\\text{ V}$'],
      correct: 1,
      explanation: '$E_k = e \\cdot U = 1\\,e \\cdot 100\\text{ V} = 100\\text{ eV} = 1{,}6\\cdot 10^{-17}\\text{ J}$.',
    },
    {
      id: 'pq8-3',
      q: 'Metalową kulę o promieniu $R$ naładowano dodatnim ładunkiem $Q$. W punkcie leżącym wewnątrz kuli, w odległości $R/2$ od jej środka:',
      options: ['$E = 0$ oraz $V = 0$', '$E = 0$ oraz $V = k\\frac{Q}{R}$', '$E = k\\frac{4Q}{R^2}$ oraz $V = k\\frac{2Q}{R}$', '$E = k\\frac{Q}{R^2}$ oraz $V = k\\frac{Q}{R}$'],
      correct: 1,
      explanation: 'Wewnątrz przewodnika w równowadze elektrostatycznej natężenie pola wynosi $E = 0$, a cały przewodnik jest obszarem ekwipotencjalnym o potencjale równym potencjałowi powierzchni $V = k\\frac{Q}{R}$.',
      examTip: 'Bardzo częsta pułapka CKE: $E = 0$ wewnątrz kuli NIE oznacza, że $V = 0$ — oznacza tylko, że $V = \\text{const}$!',
    },
    {
      id: 'pq8-4',
      q: 'Kondensator o pojemności $C$ naładowany do napięcia $U$ (energia początkowa $E_0$) odłączono od źródła i połączono równolegle z identycznym, nienaładowanym kondensatorem o pojemności $C$. Całkowita energia układu po ustaleniu równowagi wynosi:',
      options: ['$E_0$', '$\\frac{1}{2}E_0$', '$\\frac{1}{4}E_0$', '$2E_0$'],
      correct: 1,
      explanation: 'Ładunek $Q = CU$ dzieli się po równo między oba kondensatory, więc $U_k = \\frac{Q}{2C} = \\frac{U}{2}$. Energia końcowa $E_k = \\frac{Q^2}{2(2C)} = \\frac{1}{2}\\cdot\\frac{Q^2}{2C} = \\frac{1}{2}E_0$ — dokładnie połowa energii zamieniła się w ciepło!',
    },
  ],
  examTasks: [],
};
