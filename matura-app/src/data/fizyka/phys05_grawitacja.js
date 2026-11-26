export const phys05Grawitacja = {
  id: 'phys-05',
  displayNum: 5,
  code: 'DZIAŁ 5',
  title: 'Grawitacja i Astronomia',
  subtitle: 'Prawo powszechnego ciążenia, energia potencjalna, prędkości kosmiczne i prawa Keplera',
  duration: '7–8 h (Tydzień 8)',
  xp: 240,
  notes: [
    {
      id: 'pn5-1',
      title: 'Prawo powszechnego ciążenia i natężenie pola g(r)',
      badge: 'Pole centralne',
      intro:
        'Gdy oddalamy się od Ziemi na duże wysokości, przyspieszenie grawitacyjne $g$ przestaje być stałe ($9{,}81\\text{ m/s}^2$) i maleje jak $1/r^2$.',
      blocks: [
        {
          type: 'prose',
          heading: 'Siła Newtona i natężenie pola grawitacyjnego',
          paragraphs: [
            'Dwie masy $M$ i $m$ oddalone o $r$ (odległość między środkami!) przyciągają się siłą $F_g = G\\frac{Mm}{r^2}$, gdzie stała grawitacji wg Karty Wzorów CKE 2023 wynosi $G = 6{,}674\\cdot 10^{-11}\\,\\frac{\\text{N}\\cdot\\text{m}^2}{\\text{kg}^2}$ (a dane Ziemi z Karty Wzorów: $R_Z = 6{,}378\\cdot 10^6\\text{ m}$, $M_Z = 5{,}972\\cdot 10^{24}\\text{ kg}$).',
            'Natężenie pola grawitacyjnego: $g(r) = \\frac{F_g}{m} = G\\frac{M}{r^2}$. **Pułapka:** we wzorze jest $r = R_Z + h$ (odległość od środka planety, nie sama wysokość nad powierzchnią $h$!). Wewnątrz jednorodnej kuli ($r < R_Z$) natężenie rośnie liniowo od zera w środku do $g_0$ na powierzchni.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-05-natezenie-g-r',
          title: 'Rysunek 1. Zależność natężenia pola grawitacyjnego g(r) od odległości od środka Ziemi',
          caption: 'Wewnątrz jednorodnej kuli g ~ r, na zewnątrz g ~ 1/r².',
        },
      ],
    },
    {
      id: 'pn5-2',
      title: 'Energia potencjalna, prędkości kosmiczne i satelity',
      badge: 'Kluczowe wyprowadzenia CKE',
      intro:
        'Na maturze bardzo często trzeba wyprowadzić I lub II prędkość kosmiczną albo obliczyć energię potrzebną do zmiany orbity.',
      blocks: [
        {
          type: 'prose',
          heading: 'Ujemna energia potencjalna, orbity kołowe i eliptyczne',
          paragraphs: [
            'Dla pola centralnego poziom zerowy energii potencjalnej przyjmujemy w nieskończoności ($E_p(\\infty) = 0$). Dlatego dla każdego skończonego $r$ energia potencjalna jest **ujemna**: $E_p(r) = -G\\frac{Mm}{r}$. Im dalej od planety, tym $E_p$ jest większa (mniej ujemna!).',
            '**I prędkość kosmiczna** (orbita kołowa na promieniu $r$): $G\\frac{Mm}{r^2} = m\\frac{v_I^2}{r} \\Rightarrow v_I = \\sqrt{\\frac{GM}{r}}$. Dla Ziemi przy powierzchni ($R_Z = 6{,}378\\cdot 10^6\\text{ m}$): $\\approx 7{,}91\\text{ km/s}$.',
            '**II prędkość kosmiczna** (prędkość ucieczki do $\\infty$): $\\frac{1}{2}mv_{II}^2 - G\\frac{Mm}{R} = 0 \\Rightarrow v_{II} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_I \\approx 11{,}2\\text{ km/s}$.',
            '**Energia całkowita na orbicie kołowej i eliptycznej:** Na orbicie kołowej o promieniu $r$ zachodzi $E_k = \\frac{GMm}{2r}$ i $E_p = -\\frac{GMm}{r}$, skąd $E = -\\frac{GMm}{2r}$. Ogólniej, na dowolnej **orbicie eliptycznej** o półosi wielkiej $a = \\frac{r_P + r_A}{2}$ całkowita energia mechaniczna zależy wyłącznie od $a$: **$E = -\\frac{GMm}{2a}$** (nie zależy od mimośrodu elipsy!). Dla orbit zamkniętych (okrąg, elipsa) $E < 0$, dla ucieczki po paraboli $E = 0$, a po hiperboli $E > 0$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-05-studnia-potencjalu',
          title: 'Rysunek 2. Studnia potencjału grawitacyjnego E_p(r)',
          caption: 'Praca potrzebna na oddalenie satelity od r₁ do r₂ wynosi W = E_p(r₂) − E_p(r₁) > 0.',
        },
      ],
    },
    {
      id: 'pn5-3',
      title: 'Prawa Keplera i układ podwójny',
      badge: 'Astronomia CKE',
      intro:
        'Prawa Keplera opisują ruch planet i satelitów po orbitach eliptycznych. II prawo to wprost zasada zachowania momentu pędu, a z III prawa wyznaczamy masy i gęstości planet!',
      blocks: [
        {
          type: 'prose',
          heading: 'I, II i III prawo Keplera, gęstość planety oraz ruch wokół środka masy',
          paragraphs: [
            '**I prawo:** Każda planeta krąży wokół Słońca po elipsie, a Słońce znajduje się w jednym z jej ognisk. **Półoś wielka** elipsy to średnia arytmetyczna odległości w peryhelium ($r_P$) i aphelium ($r_A$): $a = \\frac{r_P + r_A}{2}$.',
            '**II prawo (prawo równych pól):** Promień wodzący zakreśla w równych czasach równe pola. W peryhelium ($r_P$) i aphelium ($r_A$) wektor prędkości jest prostopadły do promienia, więc z zachowania momentu pędu: $r_P v_P = r_A v_A$.',
            '**III prawo i wyznaczanie masy/gęstości planety:** Stosunek kwadratu okresu obiegu do sześcianu wielkiej półosi orbity jest stały dla ciał krążących wokół tej samej masy centralnej $M$: $\\frac{T^2}{a^3} = \\frac{4\\pi^2}{GM} = \\text{const}$. Przekształcając ten wzór, wyznaczamy **masę ciała centralnego**: $M = \\frac{4\\pi^2 a^3}{GT^2}$. Dla satelity krążącego tuż nad powierzchnią jednorodnej kulistej planety ($r \\approx R$, $M = \\frac{4}{3}\\pi R^3 \\rho$) promień $R^3$ się skraca, co pozwala wyznaczyć **średnią gęstość planety** wyłącznie z okresu obiegu: $\\rho = \\frac{3\\pi}{GT^2}$!',
            '**Układ podwójny (ruch wokół wspólnego środka masy, np. Ziemia–Księżyc lub dwie gwiazdy):** Gdy masy $m_1$ i $m_2$ są porównywalne (albo CKE pyta o ścisły ruch układu Ziemia–Księżyc), oba ciała krążą z tym samym okresem $T$ (i tą samą prędkością kątową $\\omega$) wokół wspólnego środka masy po okręgach o promieniach $r_1$ i $r_2$ takich, że $r_1 + r_2 = d$ oraz **$m_1 r_1 = m_2 r_2$** (większa masa krąży bliżej środka masy!). Uwaga na pułapkę CKE: w sile grawitacji stoi pełna odległość $d = r_1 + r_2$, a w sile dośrodkowej promień orbity danego ciała: $G\\frac{m_1 m_2}{d^2} = m_1\\omega^2 r_1 = m_2\\omega^2 r_2$, skąd wynika uogólnione III prawo Keplera $\\frac{T^2}{d^3} = \\frac{4\\pi^2}{G(m_1 + m_2)}$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-05-orbita-kepler',
          title: 'Rysunek 3. Orbita eliptyczna: peryhelium, aphelium i II prawo Keplera',
          caption: 'Bliżej Słońca (peryhelium) planeta porusza się szybciej niż w aphelium; półoś wielka to a = (r_P + r_A)/2.',
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf5-1', front: 'Wzór na I prędkość kosmiczną na orbicie o promieniu $r$:', back: '$v_I = \\sqrt{\\frac{GM}{r}}$', category: 'wzor' },
    { id: 'pf5-2', front: 'Jaki jest stosunek II prędkości kosmicznej do I prędkości kosmicznej przy powierzchni planety?', back: '$v_{II} = \\sqrt{2}\\,v_I$', category: 'wzor' },
    { id: 'pf5-3', front: 'Ile wynosi całkowita energia mechaniczna satelity na orbicie eliptycznej o półosi wielkiej $a$ (i kołowej o promieniu $r$)?', back: '$E = -\\frac{GMm}{2a}$, gdzie $a = \\frac{r_P + r_A}{2}$ (dla kołowej $a = r$, więc $E = -\\frac{GMm}{2r}$ — energia jest zawsze ujemna!).', category: 'wzor' },
    { id: 'pf5-4', front: 'Jak porównać prędkość planety w peryhelium ($r_P$) i aphelium ($r_A$)?', back: '$r_P v_P = r_A v_A$ (z II prawa Keplera / zasady zachowania momentu pędu).', category: 'prawo' },
    { id: 'pf5-5', front: 'Jak w układzie podwójnym gwiazd o masach $m_1, m_2$ w odległości $d$ wyznaczyć promienie orbit $r_1, r_2$ wokół środka masy?', back: '$r_1 + r_2 = d$ oraz $m_1 r_1 = m_2 r_2$ (skąd $r_1 = \\frac{m_2}{m_1 + m_2}d$, a w równaniu ruchu $G\\frac{m_1 m_2}{d^2} = m_1\\omega^2 r_1$).', category: 'wzor' },
    { id: 'pf5-6', front: 'Jak wyznaczyć średnią gęstość planety $\\rho$ z okresu obiegu $T$ niskiego satelity ($r \\approx R$)?', back: 'Z $G\\frac{Mm}{R^2} = m\\frac{4\\pi^2 R}{T^2}$ i $M = \\frac{4}{3}\\pi R^3\\rho$ promień $R^3$ się skraca i otrzymujemy $\\rho = \\frac{3\\pi}{GT^2}$.', category: 'wzor' },
  ],
  quiz: [
    {
      id: 'pq5-1',
      q: 'Na jakiej wysokości $h$ nad powierzchnią Ziemi (o promieniu $R_Z$) natężenie pola grawitacyjnego jest $4$ razy mniejsze niż na powierzchni?',
      options: ['$h = R_Z$', '$h = 2R_Z$', '$h = 3R_Z$', '$h = 4R_Z$'],
      correct: 0,
      explanation: '$g(r) \\sim \\frac{1}{r^2}$. Aby $g$ zmalało $4$ razy, odległość od środka Ziemi $r = R_Z + h$ musi wzrosnąć $2$ razy ($r = 2R_Z$), czyli $h = R_Z$.',
      examTip: 'Klasyczna pułapka CKE: pytają o wysokość $h$ nad powierzchnią, a nie o promień $r$ od środka!',
    },
    {
      id: 'pq5-2',
      q: 'Planeta X ma masę $2$ razy większą od masy Ziemi i promień $2$ razy większy od promienia Ziemi. Ile wynosi II prędkość kosmiczna na planecie X w porównaniu do ziemskiej $v_{II,Z}$?',
      options: ['$v_{II,Z}$', '$\\sqrt{2}\\,v_{II,Z}$', '$2\\,v_{II,Z}$', '$\\frac{1}{2}\\,v_{II,Z}$'],
      correct: 0,
      explanation: '$v_{II} = \\sqrt{\\frac{2GM}{R}}$. Jeśli $M$ rośnie $2\\times$ i $R$ rośnie $2\\times$, ich iloraz $M/R$ się nie zmienia!',
    },
    {
      id: 'pq5-3',
      q: 'Satelita krąży wokół Ziemi po orbicie eliptycznej o odległości w perygeum $r_P = 2R_Z$ oraz w apogeum $r_A = 6R_Z$. Jego całkowita energia mechaniczna $E$ jest równa energii satelity o tej samej masie krążącego po orbicie kołowej o promieniu:',
      options: ['$r = 3R_Z$', '$r = 4R_Z$', '$r = 8R_Z$', '$r = \\sqrt{12}R_Z$'],
      correct: 1,
      explanation: 'Energia całkowita na orbicie eliptycznej wynosi $E = -\\frac{GMm}{2a}$, gdzie półoś wielka $a = \\frac{r_P + r_A}{2} = \\frac{2R_Z + 6R_Z}{2} = 4R_Z$. Jest więc równa energii na orbicie kołowej o promieniu $r = a = 4R_Z$.',
      examTip: 'Z III prawa Keplera taki satelita ma również dokładnie taki sam okres obiegu $T$ jak na orbicie kołowej o promieniu $a = 4R_Z$!',
    },
    {
      id: 'pq5-4',
      q: 'Dwie gwiazdy o masach $m_1 = M$ i $m_2 = 3M$ tworzą układ podwójny oddalony o stałą odległość $d$, krążąc wokół wspólnego środka masy po orbitach kołowych. Stosunek prędkości liniowych gwiazd $v_1 / v_2$ wynosi:',
      options: ['$1 : 3$', '$1 : 1$', '$3 : 1$', '$9 : 1$'],
      correct: 2,
      explanation: 'Obie gwiazdy mają tę samą prędkość kątową $\\omega$, więc $\\frac{v_1}{v_2} = \\frac{\\omega r_1}{\\omega r_2} = \\frac{r_1}{r_2}$. Z warunku środka masy $m_1 r_1 = m_2 r_2$ otrzymujemy $\\frac{r_1}{r_2} = \\frac{m_2}{m_1} = \\frac{3M}{M} = 3$.',
    },
  ],
  examTasks: [],
};
