export const phys11Optyka = {
  id: 'phys-11',
  displayNum: 11,
  code: 'DZIAŁ 11',
  title: 'Optyka Geometryczna i Falowa',
  subtitle: 'Prawo Snella, pryzmat i dyspersja, soczewki i zwierciadła, siatka dyfrakcyjna oraz polaryzacja światła',
  duration: '7–8 h (Tydzień 18)',
  xp: 240,
  notes: [
    {
      id: 'pn11-1',
      title: 'Odbicie, załamanie (prawo Snella), całkowite odbicie i pryzmat',
      badge: 'Optyka geometryczna i dyspersja',
      intro:
        'Uwaga na definicję kątów w optyce: kąt padania $\\alpha$ i załamania $\\beta$ mierzymy ZAWSZE względem **normalnej** (prostopadłej do granicy ośrodków), nigdy względem samej powierzchni!',
      blocks: [
        {
          type: 'prose',
          heading: 'Prawo Snella, kąt graniczny, pryzmat i dyspersja',
          paragraphs: [
            'Współczynnik załamania ośrodka $n = \\frac{c}{v}$ mówi, ile razy światło zwalnia w ośrodku względem próżni. Częstotliwość $f$ przy przejściu do innego ośrodka **nie zmienia się**, zmienia się prędkość $v$ i długość fali $\\lambda = \\lambda_0 / n$.',
            '**Prawo Snella:** $n_1 \\sin\\alpha = n_2 \\sin\\beta$. Jeśli światło przechodzi z ośrodka optycznie gęstszego ($n_1 > n_2$, np. szkło $\\to$ powietrze), może zajść **całkowite wewnętrzne odbicie** (brak promienia załamanego!) dla kątów $\\alpha \\ge \\alpha_{\\text{gr}}$, gdzie $\\sin\\alpha_{\\text{gr}} = \\frac{n_2}{n_1}$.',
            '**Pryzmat i dyspersja światła:** Dyspersja to zależność współczynnika załamania $n$ od barwy (długości fali). W szkle $n_{\\text{fiolet}} > n_{\\text{czerwień}}$, więc przy przejściu przez pryzmat światło białe ulega rozszczepieniu, a **fiolet załamuje się najsilniej** (odwrotnie niż ugięcie na siatce dyfrakcyjnej!). W **pryzmacie prostokątnym równoramiennym ($45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$)** promień padający prostopadle na przyprostokątną trafia na przeciwprostokątną pod kątem $45^\\circ$. Dla szkła w powietrzu ($n \\approx 1{,}5$) mamy $\\alpha_{\\text{gr}} = \\arcsin(1/1{,}5) \\approx 41{,}8^\\circ < 45^\\circ$, więc zachodzi **całkowite wewnętrzne odbicie** (zastosowanie w peryskopach i lornetkach — motyw CKE Czerwiec 2025/2026!). Uwaga: po zanurzeniu takiego pryzmatu w wodzie ($n_2 = 1{,}33$) kąt graniczny rośnie do ok. $62{,}5^\\circ > 45^\\circ$ i promień wychodzi do wody!',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-11-snell-cio',
          title: 'Rysunek 1. Załamanie światła i całkowite wewnętrzne odbicie',
          caption: 'Dla kąta granicznego α_gr promień załamany ślizga się wzdłuż granicy ośrodków (β = 90°).',
        },
      ],
    },
    {
      id: 'pn11-2',
      title: 'Soczewki cienkie, wzór szlifierzy i zwierciadła sferyczne',
      badge: 'Równanie soczewki i zwierciadła',
      intro:
        'Najwięcej błędów w soczewkach i zwierciadłach bierze się ze znaków przy $f$ i $y$. Na szczęście w Karcie Wzorów CKE 2023 oba urządzenia opisuje dokładnie ta sama konwencja znaków!',
      blocks: [
        {
          type: 'prose',
          heading: 'Równanie soczewki, wzór szlifierzy i zwierciadła sferyczne',
          paragraphs: [
            'Równanie soczewki cienkiej: $\\frac{1}{f} = \\frac{1}{x} + \\frac{1}{y}$, gdzie $x$ to odległość przedmiotu, $y$ — obrazu, a zdolność skupiająca $Z = \\frac{1}{f}\\,[\\text{D}]$. Powiększenie liniowe: $p = \\frac{|y|}{x} = \\frac{h_{\\text{obr}}}{h_{\\text{przed}}}$.',
            '**Konwencja znaków:** dla soczewki skupiającej $f > 0$, dla rozpraszającej $f < 0$. Dla obrazu **rzeczywistego** (po przeciwnej stronie soczewki, odwróconego, można rzucić na ekran) $y > 0$. Dla obrazu **pozornego** (po tej samej stronie co przedmiot, prostego) $y < 0$.',
            '**Wzór szlifierzy soczewek (Karta Wzorów CKE 2023):** $\\frac{1}{f} = \\left(\\frac{n_{\\text{socz}}}{n_{\\text{otocz}}} - 1\\right)\\left(\\pm\\frac{1}{R_1} \\pm \\frac{1}{R_2}\\right)$ (znak $+$ dla powierzchni wypukłej, $-$ dla wklęsłej). **Pułapka CKE:** gdy soczewkę skupiającą zanurzymy w cieczy o **większym** współczynniku załamania niż szkło ($n_{\\text{otocz}} > n_{\\text{socz}}$), nawias staje się ujemny, więc ogniskowa zmienia znak i **soczewka skupiająca staje się rozpraszającą**! (W wodzie, gdzie $1 < n_{\\text{otocz}} < n_{\\text{socz}}$, pozostaje skupiająca, ale jej ogniskowa $f$ rośnie).',
            '**Zwierciadła sferyczne (wklęsłe i wypukłe):** Dla promieni przyosiowych ogniskowa wynosi $f = \\frac{R}{2}$, a zależność między $x, y, f$ ma identyczną postać: $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{f}$ oraz $p = \\frac{|y|}{x}$. Zwierciadło **wklęsłe** (skupiające) ma $f > 0$ (obraz rzeczywisty $y > 0$ powstaje *przed* zwierciadłem, a pozorny $y < 0$ *za* zwierciadłem). Zwierciadło **wypukłe** (rozpraszające — np. lusterko samochodowe) ma $f < 0$ i tworzy wyłącznie obrazy **pozorne ($y < 0$), proste i pomniejszone**.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-11-soczewka-konstrukcje',
          title: 'Rysunek 2. Konstrukcja obrazu w soczewce skupiającej',
          caption: 'Promień równoległy do osi przechodzi przez ognisko F; promień przez środek soczewki biegnie bez załamania.',
        },
      ],
    },
    {
      id: 'pn11-3',
      title: 'Optyka falowa: siatka dyfrakcyjna, interferencja i polaryzacja',
      badge: 'Siatka dyfrakcyjna, prawo Malusa i kąt Brewstera',
      intro:
        'Siatka dyfrakcyjna i polaryzacja światła pojawiają się w arkuszach CKE niezwykle często — wzory $d\\sin\\alpha_n = n\\lambda$, $I = I_0\\cos^2\\alpha$ i $\\operatorname{tg}\\alpha_B = n_2/n_1$ to gwarancja pewnych punktów!',
      blocks: [
        {
          type: 'prose',
          heading: 'Siatka dyfrakcyjna i maksymalny rząd widma',
          paragraphs: [
            'Stała siatki $d = \\frac{1\\text{ mm}}{N}$ to odległość między sąsiednimi rysami (np. $500\\text{ rys/mm} \\Rightarrow d = 2\\cdot 10^{-6}\\text{ m}$). Kierunki wzmocnień (prążków jasnych) spełniają równanie: $d\\sin\\alpha_n = n\\lambda$ ($n = 0, 1, 2, \\dots$).',
            '**Maksymalny rząd widma:** ponieważ $\\sin\\alpha_n < 1$, to $n_{\\max} < \\frac{d}{\\lambda}$ (bierzemy część całkowitą mniejszą od $d/\\lambda$!). Całkowita liczba prążków na ekranie to $2n_{\\max} + 1$ (bo prążki są symetrycznie po obu stronach prążka zerowego $n=0$).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-11-siatka-dyfrakcyjna',
          title: 'Rysunek 3. Ugięcie światła na siatce dyfrakcyjnej',
          caption: 'Światło czerwone (większe λ) ugina się pod większym kątem niż światło fioletowe.',
        },
        {
          type: 'prose',
          heading: 'Polaryzacja światła: prawo Malusa i kąt Brewstera',
          paragraphs: [
            'Światło jest **falą poprzeczną**, dlatego ulega polaryzacji (w przeciwieństwie do podłużnych fal dźwiękowych w powietrzu). Gdy **światło niespolaryzowane** o natężeniu $I_0$ przechodzi przez pierwszy idealny polaryzator, staje się spolaryzowane liniowo, a jego natężenie spada dokładnie o połowę: **$I_1 = \\frac{1}{2} I_0$**.',
            '**Prawo Malusa (CKE Maj 2025 Zad. 9!):** Jeśli światło spolaryzowane liniowo o natężeniu $I_0$ pada na drugi polaryzator (analizator), którego kierunek polaryzacji tworzy kąt $\\alpha$ z wektorem $\\vec{E}_0$, przechodzi składowa amplitudy $E_P = E_0\\cos\\alpha$ (rysunek w Karcie Wzorów). Ponieważ natężenie fali jest proporcjonalne do kwadratu amplitudy ($I \\propto E^2$), otrzymujemy **$I = I_0 \\cos^2\\alpha$** (dla skrzyżowanych polaryzatorów $\\alpha = 90^\\circ \\Rightarrow I = 0$).',
            '**Kąt Brewstera (polaryzacja przy odbiciu):** Światło odbite od granicy dwóch ośrodków jest całkowicie spolaryzowane liniowo (w płaszczyźnie równoległej do granicy ośrodków), gdy promień odbity i załamany są do siebie prostopadłe: $\\alpha_B + \\beta = 90^\\circ$. Z prawa Snella: $n_1 \\sin\\alpha_B = n_2 \\sin(90^\\circ - \\alpha_B) = n_2 \\cos\\alpha_B \\Rightarrow \\operatorname{tg}\\alpha_B = \\frac{n_2}{n_1}$.',
          ],
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf11-1', front: 'Warunek całkowitego wewnętrznego odbicia:', back: 'Światło musi biec z ośrodka o większym $n_1$ do mniejszego $n_2$ pod kątem $\\alpha \\ge \\alpha_{\\text{gr}}$, gdzie $\\sin\\alpha_{\\text{gr}} = \\frac{n_2}{n_1}$.', category: 'prawo' },
    { id: 'pf11-2', front: 'Kiedy w równaniu soczewki lub zwierciadła $\\frac{1}{f} = \\frac{1}{x} + \\frac{1}{y}$ wstawiamy $y < 0$?', back: 'Gdy obraz jest POZORNY (dla soczewki po tej samej stronie co przedmiot, dla zwierciadła za zwierciadłem; obraz prosty).', category: 'wzor' },
    { id: 'pf11-3', front: 'Jak obliczyć maksymalny rząd prążka $n_{\\max}$ dla siatki dyfrakcyjnej o stałej $d$?', back: 'Z warunku $\\sin\\alpha_n < 1 \\Rightarrow n_{\\max} < d / \\lambda$ (największa liczba całkowita ostro mniejsza od $d/\\lambda$).', category: 'wzor' },
    { id: 'pf11-4', front: 'Która barwa światła widzialnego ugina się na siatce dyfrakcyjnej pod NAJWIĘKSZYM kątem, a która na pryzmacie?', back: 'Na siatce: czerwone (największe $\\lambda$). Na pryzmacie: fioletowe (największy współczynnik załamania $n$).', category: 'zjawisko' },
    { id: 'pf11-5', front: 'Jak zmienia się natężenie światła niespolaryzowanego po przejściu przez 1. polaryzator, a jak światła spolaryzowanego przez analizator pod kątem $\\alpha$?', back: 'Po 1. polaryzatorze: $I_1 = \\frac{1}{2}I_0$. Po analizatorze (prawo Malusa): $I = I_1 \\cos^2\\alpha$.', category: 'wzor' },
    { id: 'pf11-6', front: 'Wzór na kąt Brewstera $\\alpha_B$ i warunek geometryczny między promieniem odbitym a załamanym:', back: '$\\operatorname{tg}\\alpha_B = \\frac{n_2}{n_1}$; promień odbity jest prostopadły do załamanego ($\\alpha_B + \\beta = 90^\\circ$).', category: 'wzor' },
    { id: 'pf11-7', front: 'Co się stanie ze szklaną soczewką skupiającą ($n_{\\text{socz}} = 1{,}5$), gdy zanurzymy ją w cieczy o $n_{\\text{otocz}} = 1{,}63$?', back: 'Zmieni znak ogniskowej ($\\frac{n_{\\text{socz}}}{n_{\\text{otocz}}} - 1 < 0$) i stanie się soczewką **rozpraszającą**!', category: 'zjawisko' },
  ],
  quiz: [
    {
      id: 'pq11-1',
      q: 'Przedmiot ustawiono w odległości $x = 30\\text{ cm}$ od soczewki skupiającej o ogniskowej $f = 10\\text{ cm}$. Obraz powstanie w odległości $y$ równej:',
      options: ['$15\\text{ cm}$ (rzeczywisty)', '$15\\text{ cm}$ (pozorny)', '$7{,}5\\text{ cm}$ (rzeczywisty)', '$20\\text{ cm}$ (rzeczywisty)'],
      correct: 0,
      explanation: '$\\frac{1}{y} = \\frac{1}{10} - \\frac{1}{30} = \\frac{2}{30} = \\frac{1}{15} \\Rightarrow y = +15\\text{ cm} > 0$ (obraz rzeczywisty).',
    },
    {
      id: 'pq11-2',
      q: 'Na siatkę dyfrakcyjną o stałej $d = 2{,}0\\,\\mu\\text{m}$ pada prostopadle światło o długości fali $\\lambda = 500\\text{ nm}$. Ile prążków rzędu $n \\ge 1$ powstanie po JEDNEJ stronie prążka zerowego (kąt ugięcia $< 90^\\circ$)?',
      options: ['$2$', '$3$', '$4$', '$5$'],
      correct: 1,
      explanation: '$d/\\lambda = \\frac{2{,}0\\cdot 10^{-6}}{0{,}5\\cdot 10^{-6}} = 4$. Ponieważ dla $n=4$ mamy $\\sin\\alpha_4 = 1$ ($\\alpha = 90^\\circ$, wiązka biegnie wzdłuż siatki, nie trafia na ekran), widać rzędy $n = 1, 2, 3$ (czyli $3$ prążki).',
      examTip: 'Uwaga na przypadek brzegowy $\\sin\\alpha = 1$: taki prążek nie trafia na ekran!',
    },
    {
      id: 'pq11-3',
      q: 'Wiązka światła **niespolaryzowanego** o natężeniu $I_0$ przechodzi przez dwa idealne polaryzatory, których kierunki polaryzacji tworzą kąt $\\alpha = 60^\\circ$. Natężenie światła wychodzącego z drugiego polaryzatora wynosi:',
      options: ['$\\frac{1}{2}I_0$', '$\\frac{1}{4}I_0$', '$\\frac{1}{8}I_0$', '$\\frac{3}{8}I_0$'],
      correct: 2,
      explanation: 'Po pierwszym polaryzatorze natężenie spada o połowę: $I_1 = \\frac{1}{2}I_0$. Po drugim (prawo Malusa): $I_2 = I_1 \\cos^2 60^\\circ = \\frac{1}{2}I_0 \\cdot \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{8}I_0$.',
      examTip: 'Nie zapomnij o czynniku $1/2$ na pierwszym polaryzatorze, gdy światło początkowe jest NIESPOLARYZOWANE!',
    },
    {
      id: 'pq11-4',
      q: 'Wypukłe zwierciadło sferyczne o promieniu krzywizny $R = 40\\text{ cm}$ tworzy obraz przedmiotu ustawionego w odległości $x = 20\\text{ cm}$ przed nim. Odległość obrazu od zwierciadła oraz jego rodzaj to:',
      options: ['$10\\text{ cm}$, pozorny', '$10\\text{ cm}$, rzeczywisty', '$20\\text{ cm}$, pozorny', 'Obraz powstaje w nieskończoności'],
      correct: 0,
      explanation: 'Zwierciadło wypukłe jest rozpraszające, więc $f = -R/2 = -20\\text{ cm}$. Z równania $\\frac{1}{y} = \\frac{1}{f} - \\frac{1}{x} = -\\frac{1}{20} - \\frac{1}{20} = -\\frac{1}{10} \\Rightarrow y = -10\\text{ cm}$ (obraz pozorny, za zwierciadłem, dwukrotnie pomniejszony).',
    },
  ],
  examTasks: [],
};
