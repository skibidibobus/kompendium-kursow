export const phys12Wspolczesna = {
  id: 'phys-12',
  displayNum: 12,
  code: 'DZIAŁ 12',
  title: 'Fizyka Atomowa, Kwantowa, Jądrowa i Astrofizyka',
  subtitle: 'Fotoefekt, ciało czarne, promieniowanie X, atom Bohra z odrzutem, fizyka jądrowa, relatywistyka i astrofizyka',
  duration: '12–14 h (Tygodnie 19–20)',
  xp: 280,
  notes: [
    {
      id: 'pn12-1',
      title: 'Fotony, fotoefekt, ciało doskonale czarne i promieniowanie X',
      badge: 'Kwantowanie światła i promieniowanie cieplne',
      intro:
        'Efekt fotoelektryczny udowodnił, że światło składa się z porcji energii — fotonów ($E = hf = \\frac{hc}{\\lambda}$). O tym, czy elektron zostanie wybity z metalu, decyduje CZĘSTOTLIWOŚĆ światła, a nie jego natężenie!',
      blocks: [
        {
          type: 'prose',
          heading: 'Równanie Einsteina i napięcie hamowania',
          paragraphs: [
            '**Równanie Einsteina dla fotoefektu:** $hf = W + E_{k\\max}$, gdzie $W$ to praca wyjścia elektronu z danego metalu. Zjawisko zachodzi tylko wtedy, gdy $hf \\ge W$ (czyli $f \\ge f_0 = W/h$, albo $\\lambda \\le \\lambda_0$).',
            'Maksymalną energię kinetyczną fotoelektronów mierzymy przez **napięcie hamowania $U_h$**: $E_{k\\max} = e U_h$. Zwiększenie natężenia (jasności) światła zwiększa liczbę wybitych elektronów (fotoprąd nasycenia), ale **nie zmienia** $E_{k\\max}$ ani $U_h$!',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-12-fotoefekt-wykres',
          title: 'Rysunek 1. Wykres E_kmax(f) dla efektu fotoelektrycznego',
          caption: 'Nachylenie prostej wynosi zawsze h (stała Plancka), niezależnie od rodzaju metalu; przecięcie z osią pionową to −W.',
        },
        {
          type: 'prose',
          heading: 'Promieniowanie ciała doskonale czarnego i promieniowanie rentgenowskie (X)',
          paragraphs: [
            '**Prawo przesunięć Wiena (Karta Wzorów CKE 2023):** Długość fali $\\lambda_{\\max}$, dla której ciało doskonale czarne emituje najwięcej promieniowania, jest odwrotnie proporcjonalna do jego temperatury bezwzględnej: $\\lambda_{\\max} \\cdot T = b$, gdzie $b \\approx 2{,}90\\cdot 10^{-3}\\text{ m}\\cdot\\text{K}$. Dlatego gwiazdy najgorętsze świecą na błękitno, a chłodniejsze na czerwono.',
            '**Prawo Stefana-Boltzmanna (Karta Wzorów CKE 2023):** Całkowita moc promieniowania emitowana z jednostki powierzchni ciała doskonale czarnego rośnie z czwartą potęgą temperatury: $I = \\frac{P}{S} = \\sigma T^4$ ($\\sigma \\approx 5{,}67\\cdot 10^{-8}\\,\\frac{\\text{W}}{\\text{m}^2\\cdot\\text{K}^4}$). Dla kulistej gwiazdy o promieniu $R$ całkowita moc promieniowania wynosi $P = 4\\pi R^2 \\sigma T^4$ (dwukrotny wzrost $T$ zwiększa moc aż **$16$-krotnie**!).',
            '**Promieniowanie rentgenowskie (X):** Powstaje w lampie rentgenowskiej podczas gwałtownego hamowania elektronów przyspieszonych napięciem $U$ ($E_k = eU$) na metalowej anodzie. Ma dwie składowe: (1) **widmo ciągłe hamowania** z ostrą granicą krótkofalową $\\lambda_{\\min} = \\frac{hc}{eU}$ (gdy cała energia elektronu zamienia się w jeden foton X — zależy *wyłącznie* od napięcia $U$, nie od metalu anody!), oraz (2) **widmo charakterystyczne (liniowe)** — ostre piki z przeskoków elektronów w wewnętrznych powłokach atomów anody (zależne *wyłącznie* od pierwiastka anody!).',
          ],
        },
      ],
    },
    {
      id: 'pn12-2',
      title: 'Dualizm korpuskularno-falowy, model Bohra i odrzut atomu',
      badge: 'Fale materii, serie widmowe i odrzut',
      intro:
        'Nie tylko światło ma naturę falową i cząsteczkową — każda rozpędzona cząstka (elektron, proton) ma przypisaną falę de Broglie’a, a foton niesie pęd $p = h/\\lambda$ powodujący odrzut atomu!',
      blocks: [
        {
          type: 'prose',
          heading: 'Fale de Broglie’a, model Bohra, serie widmowe i odrzut atomu',
          paragraphs: [
            '**Długość fali de Broglie’a:** $\\lambda = \\frac{h}{p} = \\frac{h}{mv}$ (dla elektronu przyspieszonego napięciem $U$: $p = \\sqrt{2m_e eU}$).',
            '**Model Bohra atomu wodoru:** Dozwolone energie elektronu (Karta Wzorów CKE 2023): $E_n = \\frac{-13{,}606\\text{ eV}}{n^2}$ ($n = 1, 2, 3, \\dots$; energia jonizacji ze stanu podstawowego wynosi $13{,}6\\text{ eV}$). **Serie widmowe:** przejścia kończące się na $n=1$ to **seria Lymana** (ultrafiolet UV), na $n=2$ — **seria Balmera** (światło widzialne), na $n=3$ — **seria Paschena** (podczerwień IR). **Widmo emisyjne** rozrzedzonego gazu składa się z jasnych linii na ciemnym tle, natomiast **widmo absorpcyjne** (światło białe przechodzące przez chłodny gaz) ma ciemne linie na tle widma ciągłego dokładnie w tych samych długościach fal $\\lambda$!',
            '**Odrzut atomu przy emisji i absorpcji fotonu (Karta Wzorów CKE 2023 + CKE Czerwiec 2023 Zad. 9!):** Foton ma pęd $p_{\\text{fotonu}} = \\frac{h}{\\lambda} = \\frac{E}{c}$. Z zasady zachowania pędu swobodny, początkowo spoczywający atom podczas emisji doznaje odrzutu o pędzie **$p_{\\text{atomu}} = p_{\\text{fotonu}} = \\frac{h}{\\lambda}$** i energii kinetycznej $E_{\\text{odrzutu}} = \\frac{p_{\\text{atomu}}^2}{2m_{\\text{at}}}$. Bilans energii (Karta Wzorów): **$E_m - E_n = hf_{mn} + E_{\\text{odrzutu}}$** (energia fotonu jest minimalnie mniejsza od $E_m - E_n$; odwrotnie przy absorpcji: foton musi dostarczyć $(E_m - E_n) + E_{\\text{odrzutu}}$).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-12-poziomy-bohra',
          title: 'Rysunek 2. Poziomy energetyczne atomu wodoru i przejścia kwantowe',
          caption: 'Przejścia na n = 1 to seria Lymana (UV); na n = 2 to seria Balmera (światło widzialne); na n = 3 to seria Paschena (IR).',
        },
      ],
    },
    {
      id: 'pn12-3',
      title: 'Fizyka jądrowa: rozpady, wychwyt K, anihilacja, rozszczepienie i fuzja',
      badge: 'Jądro atomowe i energia jądrowa',
      intro:
        'W każdej reakcji jądrowej muszą być zachowane: suma liczb masowych ($A$), suma liczb atomowych / ładunku ($Z$), pęd oraz energia całkowita (z uwzględnieniem $mc^2$!).',
      blocks: [
        {
          type: 'prose',
          heading: 'Rozpady promieniotwórcze, wychwyt elektronu i prawo rozpadu',
          paragraphs: [
            '**Rozpad $\\alpha$** (emisja jądra helu $^4_2\\text{He}$): $A \\to A-4$, $Z \\to Z-2$. **Rozpad $\\beta^-$** (emisja elektronu $^0_{-1}e$ + antyneutrina $\\bar{\\nu}_e$): $A$ bez zmian, $Z \\to Z+1$. **Rozpad $\\beta^+$** (emisja pozytonu $^0_{+1}e$ + neutrina $\\nu_e$): $A$ bez zmian, $Z \\to Z-1$. **Emisja $\\gamma$:** spadek energii wzbudzonego jądra ($A$ i $Z$ bez zmian).',
            '**Wychwyt elektronu (wychwyt K):** Jądro bogate w protony wychwytuje elektron z najbliższej powłoki K: $p + e^- \\to n + \\nu_e$. Liczba masowa $A$ pozostaje bez zmian, a liczba atomowa maleje o $1$ ($Z \\to Z - 1$) — powstaje ten sam izotop co w rozpadzie $\\beta^+$, bez emisji pozytonu (towarzyszy mu charakterystyczne promieniowanie X przy zapełnianiu luki w powłoce K).',
            '**Prawo rozpadu promieniotwórczego:** $N(t) = N_0 \\left(\\frac{1}{2}\\right)^{t / T_{1/2}}$, gdzie $T_{1/2}$ to czas połowicznego rozpadu.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-12-rozpad-wykres',
          title: 'Rysunek 3. Krzywa rozpadu promieniotwórczego N(t)',
          caption: 'Po każdym czasie T₁/₂ liczba nierozpadniętych jąder maleje o połowę.',
        },
        {
          type: 'prose',
          heading: 'Defekt masy, anihilacja, kreacja par, rozszczepienie i synteza',
          paragraphs: [
            '**Defekt masy i energia wiązania:** Masa jądra jest mniejsza od sumy mas jego nukleonów o $\\Delta m = Z m_p + (A-Z)m_n - m_{\\text{jądra}}$. Energia wiązania: $\\Delta E = \\Delta m c^2$ ($1\\text{ u} \\cdot c^2 \\approx 931{,}5\\text{ MeV}$). Maksimum energii wiązania na jeden nukleon ($E_w/A$) przypada na żelazo $^{56}\\text{Fe}$.',
            '**Anihilacja i kreacja par:** Zderzenie spoczywającego elektronu i pozytonu zamienia ich masy w energię fotonów: **$e^- + e^+ \\to 2\\gamma$** (muszą powstać co najmniej **dwa** fotony lecące w przeciwnych kierunkach, by zachować pęd!), a każdy foton ma energię $E_\\gamma = m_e c^2 \\approx 0{,}511\\text{ MeV}$. Proces odwrotny — **kreacja pary** ($\\gamma \\to e^- + e^+$) — wymaga fotonu o energii $E_\\gamma \\ge 2m_e c^2 \\approx 1{,}022\\text{ MeV}$ i obecności jądra atomowego (które przejmuje nadmiar pędu).',
            '**Rozszczepienie i synteza termojądrowa:** W reaktorach jądrowych zachodzi **rozszczepienie** ciężkich jąder (np. $^{235}_{92}\\text{U} + ^1_0\\text{n} \\to \\text{fragmenty} + 2\\text{–}3\\,^1_0\\text{n} + \\text{energia}$, reakcja łańcuchowa). W gwiazdach głównym źródłem energii jest **synteza termojądrowa (fuzja)** lekkich jąder — w Słońcu dominuje **cykl proton–proton** (CKE Grudzień 2024 Zad. 10!): $4\\,^1_1\\text{p} \\to ^4_2\\text{He} + 2\\,^0_{+1}e + 2\\nu_e + \\gamma$ (uwalniane ok. $26{,}7\\text{ MeV}$ na jedno jądro helu).',
          ],
        },
      ],
    },
    {
      id: 'pn12-4',
      title: 'Relatywistyka (Karta Wzorów CKE 2023) i Astrofizyka',
      badge: 'Mechanika relatywistyczna i kosmologia',
      intro:
        'Dla prędkości bliskich prędkości światła $c$ mechanika Newtona zawodzi — wchodzą wzory Einsteina z czynnikiem Lorentza $\\gamma$ i niezmiennikiem $E_0^2 = E^2 - (cp)^2$.',
      blocks: [
        {
          type: 'prose',
          heading: 'Pełna mechanika relatywistyczna wg Karty Wzorów CKE 2023',
          paragraphs: [
            'Współczynnik Lorentza: $\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}} \\ge 1$. **Dylatacja czasu:** zegar poruszający się z prędkością $v$ tyka wolniej: $\\Delta t = \\frac{\\Delta t_0}{\\sqrt{1 - v^2/c^2}} = \\gamma\\Delta t_0$ ($\\Delta t_0$ — czas własny). **Skrócenie Lorentza:** długość ciała mierzona wzdłuż kierunku ruchu skraca się: $l = l_0\\sqrt{1 - v^2/c^2} = \\frac{l_0}{\\gamma}$.',
            '**Pęd i energia relatywistyczna (Karta Wzorów CKE 2023):** Pęd cząstki $p = \\frac{mv}{\\sqrt{1 - v^2/c^2}} = \\gamma mv$. Energia spoczynkowa $E_0 = mc^2$, energia całkowita $E = \\frac{mc^2}{\\sqrt{1 - v^2/c^2}} = \\gamma mc^2$, **energia kinetyczna $E_{\\text{kin}} = E - E_0 = (\\gamma - 1)mc^2$**, zmiana energii a masy: $\\Delta E = \\Delta m c^2$.',
            '**Niezmiennik relatywistyczny (pewniak CKE Maj 2025/2026 Zad. 10!):** Energia i pęd cząstki o masie spoczynkowej $m$ spełniają związek **$E_0^2 = E^2 - (cp)^2$** (czyli $E^2 = (mc^2)^2 + (pc)^2$). Dla fotonu ($m = 0$) natychmiast dostajemy $E = pc$!',
          ],
        },
        {
          type: 'prose',
          heading: 'Astrofizyka, prawo Hubble’a, promieniowanie reliktowe i ewolucja gwiazd',
          paragraphs: [
            '**Jednostki odległości w astronomii:** jednostka astronomiczna $1\\text{ au} \\approx 1{,}50\\cdot 10^{11}\\text{ m}$ (średnia odległość Ziemia–Słońce), rok świetlny $1\\text{ ly} \\approx 9{,}46\\cdot 10^{15}\\text{ m}$, parsek $1\\text{ pc} \\approx 3{,}26\\text{ ly} \\approx 3{,}09\\cdot 10^{16}\\text{ m}$.',
            '**Prawo Hubble’a i Wielki Wybuch:** Przesunięcie linii widmowych odległych galaktyk ku czerwieni $z = \\frac{\\Delta\\lambda}{\\lambda_0}$ ($v \\approx cz$ dla $z \\ll 1$) dowodzi rozszerzania Wszechświata zgodnie z prawem Hubble’a: **$v = H_0 \\cdot d$**. Drugim kluczowym dowodem Wielkiego Wybuchu jest izotropowe **mikrofalowe promieniowanie tła (reliktowe)** o widmie ciała doskonale czarnego w temperaturze **$T_0 \\approx 2{,}7\\text{ K}$**.',
            '**Ewolucja gwiazd:** Zapadający się grawitacyjnie obłok gazu i pyłu tworzy protogwiazdę; po zapłonie syntezy wodoru w hel gwiazda trafia na **ciąg główny**. Gwiazdy o masie zbliżonej do Słońca ewoluują w czerwonego olbrzyma, odrzucają mgławicę planetarną i kończą jako **biały karzeł**. Gwiazdy znacznie masywniejsze stają się nadolbrzymami i wybuchają jako **supernowe** (wtedy powstają pierwiastki cięższe od żelaza!), pozostawiając po sobie **gwiazdę neutronową** lub **czarną dziurę**.',
          ],
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf12-1', front: 'Równanie Einsteina dla efektu fotoelektrycznego:', back: '$hf = W + E_{k\\max} = W + eU_h$', category: 'wzor' },
    { id: 'pf12-2', front: 'Co się stanie z napięciem hamowania $U_h$, gdy zwiększymy jasność (natężenie) światła bez zmiany jego barwy?', back: 'Nie zmieni się! Rośnie tylko natężenie fotoprądu (liczba wybitych elektronów), a nie ich maksymalna energia.', category: 'zjawisko' },
    { id: 'pf12-3', front: 'Jak zmieniają się $A$ i $Z$ jądra po rozpadzie $\\beta^-$, a jak po wychwycie elektronu (K)?', back: 'Rozpad $\\beta^-$: $A$ bez zmian, $Z \\to Z+1$. Wychwyt K ($p + e^- \\to n + \\nu_e$): $A$ bez zmian, $Z \\to Z-1$.', category: 'prawo' },
    { id: 'pf12-4', front: 'Ile energii odpowiada masie $1\\text{ u}$, a ile masie spoczynkowej elektronu $m_e$?', back: '$1\\text{ u}\\cdot c^2 \\approx 931{,}5\\text{ MeV}$; $m_e c^2 \\approx 0{,}511\\text{ MeV}$.', category: 'jednostka' },
    { id: 'pf12-5', front: 'Prawo przesunięć Wiena i prawo Stefana-Boltzmanna (oraz całkowita moc gwiazdy o promieniu $R$):', back: 'Wien: $\\lambda_{\\max} T = b \\approx 2{,}90\\cdot 10^{-3}\\text{ m}\\cdot\\text{K}$. Stefan-Boltzmann: $I = \\sigma T^4$, a dla gwiazdy $P = 4\\pi R^2 \\sigma T^4$.', category: 'wzor' },
    { id: 'pf12-6', front: 'Minimalna długość fali widma ciągłego promieniowania X w lampie o napięciu przyspieszającym $U$:', back: '$\\lambda_{\\min} = \\frac{hc}{eU}$ (zależy wyłącznie od napięcia $U$, nie od materiału anody!).', category: 'wzor' },
    { id: 'pf12-7', front: 'Dlaczego w anihilacji spoczywającej pary $e^- + e^+$ muszą powstać co najmniej DWA fotony $\\gamma$ i jaką mają energię?', back: 'Ze względu na **zasadę zachowania pędu** (pęd początkowy $= 0$, więc fotony lecą przeciwnie). Każdy foton ma energię $E_\\gamma = m_e c^2 \\approx 0{,}511\\text{ MeV}$.', category: 'prawo' },
    { id: 'pf12-8', front: 'Niezmiennik relatywistyczny (związek energii całkowitej $E$, spoczynkowej $E_0$ i pędu $p$ z Karty Wzorów CKE 2023):', back: '$E_0^2 = E^2 - (cp)^2$ oraz $E_{\\text{kin}} = E - E_0 = (\\gamma - 1)mc^2$.', category: 'wzor' },
  ],
  quiz: [
    {
      id: 'pq12-1',
      q: 'Praca wyjścia elektronu z cezu wynosi $W = 2{,}1\\text{ eV}$. Na płytkę cezową padają fotony o energii $3{,}5\\text{ eV}$. Maksymalna energia kinetyczna fotoelektronów wynosi:',
      options: ['$5{,}6\\text{ eV}$', '$1{,}4\\text{ eV}$', '$2{,}1\\text{ eV}$', '$3{,}5\\text{ eV}$'],
      correct: 1,
      explanation: '$E_{k\\max} = E_{\\text{fotonu}} - W = 3{,}5 - 2{,}1 = 1{,}4\\text{ eV}$.',
    },
    {
      id: 'pq12-2',
      q: 'Czas połowicznego rozpadu izotopu wynosi $T_{1/2} = 8\\text{ dni}$. Po $24\\text{ dniach}$ z początkowej masy $80\\text{ g}$ tego izotopu pozostanie nierozpadnięte:',
      options: ['$40\\text{ g}$', '$20\\text{ g}$', '$10\\text{ g}$', '$5\\text{ g}$'],
      correct: 2,
      explanation: '$24\\text{ dni} = 3 \\cdot T_{1/2}$. Pozostanie $80 \\cdot (1/2)^3 = 80 / 8 = 10\\text{ g}$.',
    },
    {
      id: 'pq12-3',
      q: 'Gwiazda A ma taki sam promień jak gwiazda B, ale jej temperatura powierzchniowa jest dwukrotnie wyższa ($T_A = 2 T_B$). Stosunek całkowitych mocy promieniowania $P_A / P_B$ oraz długości fal maksimów emisji $\\lambda_{\\max, A} / \\lambda_{\\max, B}$ wynosi:',
      options: ['$P_A/P_B = 16$, $\\lambda_{\\max, A}/\\lambda_{\\max, B} = 1/2$', '$P_A/P_B = 4$, $\\lambda_{\\max, A}/\\lambda_{\\max, B} = 1/2$', '$P_A/P_B = 16$, $\\lambda_{\\max, A}/\\lambda_{\\max, B} = 2$', '$P_A/P_B = 8$, $\\lambda_{\\max, A}/\\lambda_{\\max, B} = 1/4$'],
      correct: 0,
      explanation: 'Z prawa Stefana-Boltzmanna $P \\propto T^4 \\Rightarrow 2^4 = 16$. Z prawa Wiena $\\lambda_{\\max} \\propto 1/T \\Rightarrow 1/2$.',
    },
    {
      id: 'pq12-4',
      q: 'Cząstka o energii spoczynkowej $E_0 = 3\\text{ MeV}$ ma energię całkowitą $E = 5\\text{ MeV}$. Wartość iloczynu $cp$ (czyli pędu w jednostkach $\\text{MeV}/c$) oraz energii kinetycznej $E_{\\text{kin}}$ tej cząstki wynoszą:',
      options: ['$cp = 4\\text{ MeV}$, $E_{\\text{kin}} = 2\\text{ MeV}$', '$cp = 2\\text{ MeV}$, $E_{\\text{kin}} = 2\\text{ MeV}$', '$cp = 4\\text{ MeV}$, $E_{\\text{kin}} = 5\\text{ MeV}$', '$cp = 8\\text{ MeV}$, $E_{\\text{kin}} = 2\\text{ MeV}$'],
      correct: 0,
      explanation: 'Z niezmiennika relatywistycznego $E_0^2 = E^2 - (cp)^2 \\Rightarrow cp = \\sqrt{5^2 - 3^2} = \\sqrt{16} = 4\\text{ MeV}$. Energia kinetyczna $E_{\\text{kin}} = E - E_0 = 5 - 3 = 2\\text{ MeV}$.',
      examTip: 'Trójkąt pitagorejski $(E_0, cp, E)$ oszczędza mnóstwo czasu w zadaniach relatywistycznych CKE!',
    },
    {
      id: 'pq12-5',
      q: 'W lampie rentgenowskiej dwukrotnie zwiększono napięcie przyspieszające $U$ (bez zmiany materiału anody). Jak zmieni się graniczna długość fali $\\lambda_{\\min}$ widma ciągłego oraz długości fal linii widma charakterystycznego?',
      options: [
        '$\\lambda_{\\min}$ zmaleje $2\\times$, a linie charakterystyczne pozostaną w tych samych miejscach',
        '$\\lambda_{\\min}$ wzrośnie $2\\times$, a linie charakterystyczne przesuną się w lewo',
        'Zarówno $\\lambda_{\\min}$, jak i linie charakterystyczne zmaleją $2\\times$',
        '$\\lambda_{\\min}$ nie zmieni się, wzrośnie tylko natężenie promieniowania',
      ],
      correct: 0,
      explanation: 'Granica krótkofalowa $\\lambda_{\\min} = \\frac{hc}{eU}$ jest odwrotnie proporcjonalna do $U$, więc zmaleje $2\\times$. Natomiast widmo charakterystyczne zależy wyłącznie od różnic poziomów energetycznych atomów materiału anody, więc jego długości fal się nie zmieniają!',
    },
  ],
  examTasks: [],
};
