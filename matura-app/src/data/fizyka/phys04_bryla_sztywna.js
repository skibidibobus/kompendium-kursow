export const phys04BrylaSztywna = {
  id: 'phys-04',
  displayNum: 4,
  code: 'DZIAŁ 4',
  title: 'Bryła Sztywna i Statyka',
  subtitle: 'Moment siły, równowaga statyczna, moment bezwładności, toczenie bez poślizgu i moment pędu',
  duration: '7–8 h (Tydzień 7)',
  xp: 240,
  notes: [
    {
      id: 'pn4-1',
      title: 'Moment siły i dwa warunki równowagi statycznej',
      badge: 'Statyka CKE',
      intro:
        'Gdy ciało nie jest punktem materialnym (belka, drabina, dźwignia), oprócz przesunięcia może się obrócić. O obrocie decyduje moment siły.',
      blocks: [
        {
          type: 'prose',
          heading: 'Moment siły, równowaga i środek masy układu',
          paragraphs: [
            'Wartość momentu siły względem wybranej osi obrotu wynosi: $M = r F \\sin\\alpha = F \\cdot d$, gdzie $d = r\\sin\\alpha$ to **ramię siły** (najkrótsza, prostopadła odległość od osi obrotu do linii działania siły). Jednostka: $\\text{N}\\cdot\\text{m}$.',
            '**Dwa warunki równowagi bryły sztywnej:** (1) Wypadkowa sił wynosi zero: $\\sum \\vec{F} = \\vec{0}$ (brak ruchu postępowego) oraz (2) Wypadkowy moment sił względem dowolnej osi wynosi zero: $\\sum M_{\\text{zgodnie}} = \\sum M_{\\text{przeciwnie}}$ (brak obrotu).',
            '**Środek masy układu punktów materialnych** (wzór z Karty Wzorów CKE 2023!): $\\vec{r}_{\\text{SM}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$, czyli po współrzędnych $x_{\\text{SM}} = \\frac{m_1 x_1 + m_2 x_2 + \\dots}{m_1 + m_2 + \\dots}$ (analogicznie $y_{\\text{SM}}$). W **równowadze brył złożonych** (np. obręcz z doczepionymi prętami lub niejednorodna belka) ciężar każdego jednorodnego elementu przykładamy w jego własnym środku masy albo zastępujemy cały układ jedną siłą ciężkości przyłożoną we wspólnym środku masy. Bryła podparta nie przewróci się, dopóki pionowa linia poprowadzona ze środka masy trafia w obszar podstawy podparcia.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-04-ramie-sily',
          title: 'Rysunek 1. Ramię siły d = r·sin α względem osi obrotu O',
          caption: 'Oś obrotu najlepiej wybierać w punkcie przyłożenia nieznanej siły (np. na zawiasie), wtedy jej moment znika (d = 0)!',
        },
        {
          type: 'diagram',
          svgId: 'svg-04-belka-rownowaga',
          title: 'Rysunek 2. Równowaga belki na dwóch podporach',
          caption: 'Ciężar jednorodnej belki przyłożony jest dokładnie w jej środku geometrycznym.',
        },
      ],
    },
    {
      id: 'pn4-2',
      title: 'Moment bezwładności i II zasada dynamiki dla ruchu obrotowego',
      badge: 'Dynamika obrotu',
      intro:
        'W ruchu obrotowym odpowiednikiem masy $m$ jest moment bezwładności $I$, odpowiednikiem siły $F$ — moment siły $M$, a przyspieszenia $a$ — przyspieszenie kątowe $\\varepsilon$.',
      blocks: [
        {
          type: 'prose',
          heading: 'Analogia ruch postępowy ↔ obrotowy, praca i moc obrotu',
          paragraphs: [
            'Dla bryły obracającej się wokół stałej osi: $M_w = I\\varepsilon$, gdzie $\\varepsilon = \\frac{\\Delta\\omega}{\\Delta t}\\,[\\text{rad/s}^2]$. Jeśli nić odwija się z krążka o promieniu $R$ bez poślizgu, to przyspieszenie styczne brzegu krążka spełnia warunek $a = \\varepsilon R$.',
            '**Moment bezwładności i uwaga do Karty Wzorów CKE 2023:** W Karcie Wzorów CKE 2023 podana jest **wyłącznie definicja** dla układu punktów materialnych: $I = \\sum m_i r_i^2$. **Nie ma w niej** gotowych wzorów na $I_0$ konkretnych brył (walec pełny $\\frac{1}{2}mR^2$, kula pełna $\\frac{2}{5}mR^2$, obręcz/cienkościenny walec $mR^2$, jednorodny pręt względem środka $\\frac{1}{12}ml^2$) ani **twierdzenia Steinera** ($I = I_0 + m d^2$, gdy oś obrotu jest przesunięta równolegle o $d$ od osi przez środek masy). CKE podaje potrzebny wzór na $I_0$ w treści zadania, ale znajomość tych czterech podstawowych wzorów i twierdzenia Steinera bardzo pomaga w szybkiej analizie porównawczej.',
            '**Praca momentu siły i moc w ruchu obrotowym** (oba wzory w Karcie Wzorów CKE 2023!): stały moment siły $M$ obracający bryłę o kąt $\\Delta\\alpha$ (w radianach!) wykonuje pracę $W_M = M\\Delta\\alpha$ (dla zmiennego $M(\\alpha)$ — pole pod wykresem $M(\\alpha)$), co zmienia energię kinetyczną ruchu obrotowego: $\\Delta E_{k,\\text{obr}} = W_M$. Moc chwilowa w ruchu obrotowym wynosi $P = M\\omega\\,[\\text{W}]$.',
          ],
        },
      ],
    },
    {
      id: 'pn4-3',
      title: 'Energia toczenia bez poślizgu i moment pędu',
      badge: 'Zasady zachowania w obrocie',
      intro:
        'Kula, walec i obręcz staczają się z równi różnie szybko — wygrywa ta bryła, która ma najmniejszy ułamek w momencie bezwładności!',
      blocks: [
        {
          type: 'prose',
          heading: 'Toczenie bez poślizgu i zachowanie momentu pędu',
          paragraphs: [
            'Całkowita energia kinetyczna toczącej się bryły to suma energii ruchu postępowego środka masy i obrotowego wokół środka masy: $E_k = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$.',
            '**Warunek toczenia bez poślizgu:** punkt styku bryły z podłożem chwilowo spoczywa ($v_{\\text{styk}} = v - \\omega R = 0$), co daje związki kinematyczne **$v = \\omega R$** oraz **$a = \\varepsilon R$**. Warunkiem dynamicznym braku poślizgu jest to, aby wymagana do nadania obrotu siła tarcia statycznego nie przekroczyła wartości maksymalnej: **$T_s \\le \\mu_s F_N$**. Ponieważ punkt styku nie przesuwa się względem podłoża, tarcie statyczne **nie wykonuje pracy**, więc energia mechaniczna podczas toczenia bez poślizgu jest zachowana!',
            '**Moment pędu:** dla bryły sztywnej obracającej się wokół osi symetrii $L = I\\omega$. Dla **punktu materialnego** względem wybranego punktu (osi) $O$ moment pędu jest wektorem $\\vec{L} = \\vec{r} \\times \\vec{p}$ o wartości **$L = r p \\sin\\angle(\\vec{r}, \\vec{p}) = m v r \\sin\\alpha$** (czyli pęd razy ramię pędu). Gdy wypadkowy moment sił zewnętrznych wynosi zero ($M_w = \\frac{\\Delta L}{\\Delta t} = 0$), moment pędu jest zachowany: $I_1\\omega_1 = I_2\\omega_2$ (np. łyżwiarz przyciągający ręce zmniejsza $I$, więc jego $\\omega$ rośnie!).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-04-staczanie-rownia',
          title: 'Rysunek 3. Toczenie bez poślizgu z równi pochyłej',
          caption: 'Na równi działa tarcie statyczne T_s ≤ μ_s F_N, które wprawia bryłę w obrót (a = εR), ale nie zabiera energii mechanicznej.',
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf4-1', front: 'Dwa warunki równowagi statycznej bryły sztywnej:', back: '1) $\\sum \\vec{F} = \\vec{0}$, 2) $\\sum \\vec{M} = \\vec{0}$ względem dowolnie wybranej osi.', category: 'prawo' },
    { id: 'pf4-2', front: 'Twierdzenie Steinera (o osiach równoległych) — czy jest w Karcie Wzorów CKE 2023?', back: '$I = I_0 + md^2$ (gdzie $I_0$ to moment bezwładności względem osi przez środek masy). Uwaga: NIE ma go w Karcie Wzorów CKE 2023 (tak jak gotowych wzorów na $I_0$ brył).', category: 'wzor' },
    { id: 'pf4-3', front: 'Która bryła dotoczy się pierwsza z równi (bez poślizgu): kula pełna ($\\frac{2}{5}mR^2$), walec ($\\frac{1}{2}mR^2$) czy obręcz ($mR^2$)?', back: 'Kula pełna — ma najmniejszy współczynnik przy $mR^2$, więc najmniej energii idzie w obrót, a najwięcej w prędkość postępową $v$.', category: 'zjawisko' },
    { id: 'pf4-4', front: 'Jak zmienia się energia kinetyczna łyżwiarza, gdy przyciąga ręce do tułowia podczas piruetu?', back: 'Moment pędu $L = I\\omega$ jest stały, więc przy spadku $I$ rośnie $\\omega$, a energia kinetyczna $E_k = \\frac{L^2}{2I}$ ROŚNIE (kosztem pracy mięśni łyżwiarza).', category: 'zjawisko' },
    { id: 'pf4-5', front: 'Wzór na położenie środka masy układu punktów materialnych (Karta Wzorów CKE 2023):', back: '$\\vec{r}_{\\text{SM}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$ (po współrzędnej $x$: $x_{\\text{SM}} = \\frac{m_1 x_1 + m_2 x_2 + \\dots}{m_1 + m_2 + \\dots}$).', category: 'wzor' },
    { id: 'pf4-6', front: 'Wzory na pracę momentu siły i moc w ruchu obrotowym (Karta Wzorów CKE 2023):', back: 'Praca: $W_M = M\\Delta\\alpha$ ($\\Delta\\alpha$ w radianach); moc chwilowa: $P = M\\omega$.', category: 'wzor' },
    { id: 'pf4-7', front: 'Pełny warunek (kinematyczny i dynamiczny) toczenia bez poślizgu:', back: 'Kinematycznie: $v = \\omega R$ i $a = \\varepsilon R$; dynamicznie: wymagane tarcie statyczne spełnia $T_s \\le \\mu_s F_N$.', category: 'prawo' },
  ],
  quiz: [
    {
      id: 'pq4-1',
      q: 'Jednorodna belka o długości $L = 4\\text{ m}$ i masie $m = 20\\text{ kg}$ spoczywa poziomo na dwóch podporach umieszczonych na jej końcach. Jaka siła nacisku działa na każdą z podpór (odpowiednio lewą i prawą), jeśli na belce w odległości $1\\text{ m}$ od lewego końca położono ciężarek o masie $10\\text{ kg}$ ($g = 10\\text{ m/s}^2$)?',
      options: ['$125\\text{ N}$ i $175\\text{ N}$', '$150\\text{ N}$ i $150\\text{ N}$', '$100\\text{ N}$ i $200\\text{ N}$', '$175\\text{ N}$ i $125\\text{ N}$'],
      correct: 3,
      explanation: 'Moment sił względem lewej podpory: $200\\text{ N}\\cdot 2\\text{ m} + 100\\text{ N}\\cdot 1\\text{ m} = R_P \\cdot 4\\text{ m} \\Rightarrow R_P = 125\\text{ N}$. Zatem $R_L = 300 - 125 = 175\\text{ N}$.',
    },
    {
      id: 'pq4-2',
      q: 'Walec o masie $m$ i promieniu $R$ ($I = \\frac{1}{2}mR^2$) stacza się bez poślizgu z wysokości $h$. Jaka część jego początkowej energii potencjalnej zamieniła się w energię kinetyczną ruchu obrotowego?',
      options: ['$1/2$', '$1/3$', '$2/3$', '$1/4$'],
      correct: 1,
      explanation: '$E_{\\text{post}} = \\frac{1}{2}mv^2$, $E_{\\text{obr}} = \\frac{1}{2}(\\frac{1}{2}mR^2)(\\frac{v}{R})^2 = \\frac{1}{4}mv^2$. Stosunek $E_{\\text{obr}} / (E_{\\text{post}} + E_{\\text{obr}}) = \\frac{1/4}{3/4} = 1/3$.',
    },
    {
      id: 'pq4-3',
      q: 'Na lekkim pręcie o długości $L = 1{,}2\\text{ m}$ umieszczono na końcach dwie kulki o masach $m_1 = 2\\text{ kg}$ (w $x_1 = 0$) oraz $m_2 = 4\\text{ kg}$ (w $x_2 = 1{,}2\\text{ m}$). W jakiej odległości od lżejszej kulki znajduje się środek masy tego układu?',
      options: ['$0{,}4\\text{ m}$', '$0{,}6\\text{ m}$', '$0{,}8\\text{ m}$', '$0{,}9\\text{ m}$'],
      correct: 2,
      explanation: 'Ze wzoru $x_{\\text{SM}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \\frac{2 \\cdot 0 + 4 \\cdot 1{,}2}{2 + 4} = \\frac{4{,}8}{6} = 0{,}8\\text{ m}$. Środek masy leży zawsze bliżej cięższego ciała!',
    },
    {
      id: 'pq4-4',
      q: 'Silnik elektryczny napędza wał stałym momentem siły $M = 15\\text{ N}\\cdot\\text{m}$ przy stałej prędkości kątowej $\\omega = 40\\text{ rad/s}$. Jaką moc rozwija silnik i jaką pracę wykonuje podczas $1$ pełnego obrotu wału?',
      options: [
        '$P = 600\\text{ W}$, $W = 15\\text{ J}$',
        '$P = 600\\text{ W}$, $W = 30\\pi\\text{ J} \\approx 94{,}2\\text{ J}$',
        '$P = 300\\text{ W}$, $W = 30\\pi\\text{ J} \\approx 94{,}2\\text{ J}$',
        '$P = 600\\text{ W}$, $W = 15\\pi\\text{ J} \\approx 47{,}1\\text{ J}$',
      ],
      correct: 1,
      explanation: 'Moc w ruchu obrotowym: $P = M\\omega = 15 \\cdot 40 = 600\\text{ W}$. Podczas jednego pełnego obrotu kąt wynosi $\\Delta\\alpha = 2\\pi\\text{ rad}$, więc praca $W_M = M\\Delta\\alpha = 15 \\cdot 2\\pi = 30\\pi\\text{ J} \\approx 94{,}2\\text{ J}$.',
      examTip: 'We wzorze $W_M = M\\Delta\\alpha$ kąt $\\Delta\\alpha$ MUSI być wyrażony w radianach ($1\\text{ obrót} = 2\\pi\\text{ rad}$)!',
    },
  ],
  examTasks: [],
};
