export const phys07Termodynamika = {
  id: 'phys-07',
  displayNum: 7,
  code: 'DZIAŁ 7',
  title: 'Hydrostatyka i Termodynamika',
  subtitle: 'Hydrostatyka i aerostatyka, własności materii, bilans cieplny, gaz doskonały, I i II zasada termodynamiki',
  duration: '12–14 h (Tygodnie 11–12)',
  xp: 260,
  notes: [
    {
      id: 'pn7-1',
      title: 'Hydrostatyka, aerostatyka i własności materii',
      badge: 'Płyny, powierzchnia i rozszerzalność',
      intro:
        'W hydrostatyce ciśnienie działa jednakowo we wszystkich kierunkach, a siła wyporu zależy wyłącznie od objętości zanurzonej części ciała i gęstości płynu — dotyczy to zarówno cieczy, jak i gazów (balony!).',
      blocks: [
        {
          type: 'prose',
          heading: 'Ciśnienie hydrostatyczne, prawo Pascala i Archimedesa',
          paragraphs: [
            'Ciśnienie całkowite na głębokości $h$ w nieściśliwej cieczy o gęstości $\\rho_c$: $p = p_{\\text{atm}} + \\rho_c g h$. Prawo Pascala: ciśnienie zewnętrzne wywierane na ciecz rozchodzi się jednakowo w całej objętości (zasada prasy hydraulicznej: $\\frac{F_1}{S_1} = \\frac{F_2}{S_2}$).',
            '**Prawo Archimedesa:** Na ciało zanurzone w płynie (cieczy lub gazie) działa skierowana w górę siła wyporu równa ciężarowi wypartego płynu: $F_w = \\rho_{\\text{płynu}} g V_{\\text{zan}}$. Ciało pływa częściowo zanurzone, gdy $\\rho_{\\text{ciała}} < \\rho_c$ (wówczas $F_w = Q \\Rightarrow \\frac{V_{\\text{zan}}}{V_c} = \\frac{\\rho_{\\text{ciała}}}{\\rho_c}$).',
            '**Aerostatyka:** Ciśnienie atmosferyczne przy powierzchni Ziemi wynosi ok. $p_0 \\approx 1013\\text{ hPa} \\approx 1{,}013\\cdot 10^5\\text{ Pa}$. W przeciwieństwie do cieczy powietrze jest ściśliwe — wraz ze wzrostem wysokości maleje zarówno ciśnienie, jak i gęstość powietrza (spadek wykładniczy, a nie liniowy!). **Balon** o objętości $V$ unosi się w powietrzu, gdy siła wyporu przewyższa ciężar całkowity: $\\rho_{\\text{pow}} g V > (m_{\\text{powłoki}} + m_{\\text{gazu}}) g$. W balonie na ogrzane powietrze wzrost temperatury obniża gęstość powietrza wewnątrz ($\\rho = \\frac{pM}{RT}$).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-07-archimedes',
          title: 'Rysunek 1. Równowaga sił dla ciała pływającego',
          caption: 'Ułamek zanurzonej objętości V_zan/V równa się stosunkowi gęstości ciała do gęstości cieczy.',
        },
        {
          type: 'prose',
          heading: 'Zjawiska powierzchniowe i rozszerzalność cieplna',
          paragraphs: [
            '**Napięcie powierzchniowe:** Cząsteczki na powierzchni cieczy są wciągane do jej wnętrza, przez co ciecz dąży do minimalizacji pola powierzchni (stąd kulisty kształt drobnych kropel). Współczynnik napięcia powierzchniowego $\\sigma = \\frac{F}{l} = \\frac{\\Delta E_p}{\\Delta S}\\,[\\text{N/m} = \\text{J/m}^2]$ maleje ze wzrostem temperatury i po dodaniu detergentów.',
            '**Menisk i kapilarność:** O kształcie powierzchni cieczy przy ściance naczynia decyduje rywalizacja sił spójności (kohezji) i przylegania (adhezji). Gdy ciecz zwilża ściankę (przyleganie $>$ spójność, np. woda w szkle), tworzy się **menisk wklęsły**, a w cienkiej rurce (kapilarze) ciecz **wznosi się** ponad poziom w naczyniu. Gdy ciecz nie zwilża ścianki (spójność $>$ przyleganie, np. rtęć w szkle), tworzy się **menisk wypukły**, a poziom w kapilarze **obniża się**. Im mniejszy promień kapilary, tym większa różnica poziomów.',
            '**Rozszerzalność cieplna:** Ciała stałe wydłużają się ze wzrostem temperatury zgodnie z zależnością $\\Delta l = \\alpha l_0 \\Delta T$ (czyli $l = l_0(1 + \\alpha\\Delta T)$), a ciecze i ciała stałe zwiększają objętość: $\\Delta V = \\beta V_0 \\Delta T$ (dla izotropowych ciał stałych $\\beta \\approx 3\\alpha$). **Anomalia wody:** w przedziale $0^\\circ\\text{C}\\text{–}4^\\circ\\text{C}$ woda przy ogrzewaniu *zmniejsza* objętość; maksymalną gęstość ($1000\\text{ kg/m}^3$) ma w temperaturze **$4^\\circ\\text{C}$** — dlatego zimą jeziora zamarzają od góry, a przy dnie utrzymuje się woda o temperaturze $4^\\circ\\text{C}$.',
          ],
        },
      ],
    },
    {
      id: 'pn7-2',
      title: 'Ciepło, bilans cieplny, przemiany fazowe i wilgotność',
      badge: 'Kalorymetria i para nasycona',
      intro:
        'Podczas topnienia lub wrzenia dostarczane ciepło zużywane jest na zerwanie wiązań międzycząsteczkowych — temperatura pozostaje stała!',
      blocks: [
        {
          type: 'prose',
          heading: 'Bilans cieplny i przemiany fazowe',
          paragraphs: [
            'Zmiana temperatury bez zmiany stanu skupienia: $Q = m c_w \\Delta T$ (w Karcie Wzorów ciepło właściwe oznaczane jest też jako $c$). Zmiana stanu skupienia w stałej temperaturze: $Q = m L_t$ (topnienie/krzepnięcie) lub $Q = m L_p$ (parowanie/skraplanie).',
            'W układzie izolowanym (kalorymetr): $\\sum Q_{\\text{pobrane}} = \\sum |Q_{\\text{oddane}}|$ (lub algebraicznie $\\sum Q_i = 0$). Pamiętaj, aby przed ułożeniem równania sprawdzić, czy cały lód zdąży się stopić!',
          ],
        },
        {
          type: 'prose',
          heading: 'Parowanie a wrzenie, para nasycona i wilgotność względna',
          paragraphs: [
            '**Parowanie vs wrzenie:** Parowanie zachodzi w *każdej* temperaturze i wyłącznie z powierzchni cieczy (uciekają najszybsze cząsteczki, więc parująca ciecz się ochładza). **Wrzenie** zachodzi w całej objętości cieczy w stałej temperaturze wrzenia $T_w$, gdy ciśnienie pary nasyconej zrówna się z ciśnieniem zewnętrznym. Dlatego wysoko w górach (niższe $p_{\\text{atm}}$) woda wrze w temperaturze niższej niż $100^\\circ\\text{C}$, a w szczelnym szybkowarze — w temperaturze wyższej niż $100^\\circ\\text{C}$.',
            '**Para nasycona:** Nad powierzchnią cieczy w zamkniętym naczyniu ustala się równowaga dynamiczna (tyle samo cząsteczek paruje, co wraca do cieczy). Ciśnienie pary nasyconej $p_{\\text{nas}}$ zależy **wyłącznie od temperatury** (rośnie wraz z $T$) i nie zależy od objętości (przy izotermicznym sprężaniu część pary po prostu się skrapla).',
            '**Wilgotność względna powietrza:** stosunek rzeczywistego ciśnienia (lub gęstości) pary wodnej w powietrzu do ciśnienia (gęstości) pary nasyconej w tej samej temperaturze: $\\varphi = \\frac{p}{p_{\\text{nas}}(T)}\\cdot 100\\% = \\frac{\\rho}{\\rho_{\\text{nas}}(T)}\\cdot 100\\%$. Gdy ochładzamy powietrze bez zmiany zawartości pary, $p_{\\text{nas}}(T)$ maleje i wilgotność względna rośnie, aż w **temperaturze punktu rosy** osiąga $100\\%$ i para zaczyna się skraplać (rosa, mgła, zaparowane okulary).',
          ],
        },
      ],
    },
    {
      id: 'pn7-3',
      title: 'Gaz doskonały, teoria kinetyczna i ciepło molowe',
      badge: 'Równanie Clapeyrona i C_V, C_p',
      intro:
        'W każdym wzorze termodynamicznym z temperaturą bezwzględną $T$ MUSISZ zamienić stopnie Celsjusza na kelwiny: $T\\,[\\text{K}] = t\\,[^\\circ\\text{C}] + 273{,}15$!',
      blocks: [
        {
          type: 'prose',
          heading: 'Równanie stanu, energia wewnętrzna i ciepło molowe (Karta Wzorów CKE 2023)',
          paragraphs: [
            'Równanie Clapeyrona: $pV = nRT = N k_B T$, gdzie $n = \\frac{m}{M}$ to liczba moli, $R = 8{,}31\\,\\frac{\\text{J}}{\\text{mol}\\cdot\\text{K}}$, $k_B = 1{,}38\\cdot 10^{-23}\\,\\frac{\\text{J}}{\\text{K}}$. Dla stałej masy gazu: $\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$.',
            '**Energia wewnętrzna gazu jedno- i wieloatomowego:** Zgodnie z Kartą Wzorów CKE 2023 średnia energia cząsteczki o $s$ stopniach swobody wynosi $E_{\\text{śr}} = \\frac{s}{2} k_B T$, a energia wewnętrzna $n$ moli gazu doskonałego: $U = n C_V T = \\frac{s}{2} n R T$ (zależy *wyłącznie* od temperatury $T$, więc $\\Delta U = n C_V \\Delta T$ w **każdej** przemianie!). Dla gazu jednoatomowego (np. He, Ne, Ar) $s = 3$ ($E_{k,\\text{śr}} = \\frac{3}{2}k_B T$, $U = \\frac{3}{2}nRT = \\frac{3}{2}pV$); dla dwuatomowego (np. $\\text{N}_2, \\text{O}_2, \\text{H}_2$ w temp. pokojowej) $s = 5$ ($U = \\frac{5}{2}nRT$).',
            '**Ciepło molowe i relacja Mayera:** Ciepło molowe definiujemy jako $C = \\frac{Q}{n\\Delta T}\\,[\\frac{\\text{J}}{\\text{mol}\\cdot\\text{K}}]$. Przy stałej objętości ($W = 0$) całe ciepło idzie na zmianę $U$, więc $C_V = \\frac{s}{2}R$. Przy stałym ciśnieniu gaz dodatkowo wykonuje pracę $p\\Delta V = nR\\Delta T$, stąd **relacja Mayera**: $C_p = C_V + R$. Zapamiętaj wartości: gaz jednoatomowy ($s=3$): $C_V = \\frac{3}{2}R$, $C_p = \\frac{5}{2}R$; gaz dwuatomowy ($s=5$): $C_V = \\frac{5}{2}R$, $C_p = \\frac{7}{2}R$.',
          ],
        },
      ],
    },
    {
      id: 'pn7-4',
      title: 'I i II zasada termodynamiki, wykresy p(V), silniki i pompy ciepła',
      badge: 'Praca gazu, silniki i chłodziarki',
      intro:
        'Wykres $p(V)$ to najczęstsze zadanie z termodynamiki na maturze. Pilnuj konwencji znaków z Karty Wzorów CKE 2023: $W$ w $\\Delta U = Q + W$ to praca sił zewnętrznych wykonana NAD gazem!',
      blocks: [
        {
          type: 'prose',
          heading: 'I zasada termodynamiki, znak pracy W i 4 przemiany gazowe',
          paragraphs: [
            '**I zasada termodynamiki (Karta Wzorów CKE 2023):** $\\Delta U = Q + W$, gdzie $Q > 0$ oznacza ciepło pobrane przez gaz ($Q < 0$ — oddane), a **$W$ to praca wykonana NAD gazem przez siły zewnętrzne**: przy sprężaniu ($\\Delta V < 0$) mamy **$W > 0$**, a przy rozprężaniu ($\\Delta V > 0$) mamy **$W < 0$** (w przemianie izobarycznej $W = -p\\Delta V$). Praca wykonana *przez gaz* ma znak przeciwny: $W_{\\text{gazu}} = -W$ (czyli $W_{\\text{gazu}} = p\\Delta V > 0$ przy rozprężaniu; geometrycznie to pole pod wykresem $p(V)$).',
            '**Izochoryczna ($V = \\text{const}$):** $W = 0$, $\\Delta U = Q = n C_V \\Delta T$. **Izobaryczna ($p = \\text{const}$):** $W = -p\\Delta V$, $Q = n C_p \\Delta T$. **Izotermiczna ($T = \\text{const}$):** $\\Delta U = 0 \\Rightarrow Q = -W = W_{\\text{gazu}}$. **Adiabatyczna ($Q = 0$):** $\\Delta U = W$ (krzywa na $p(V)$ bardziej stroma niż izoterma, bo przy rozprężaniu spada temperatura!).',
            '**Cykl termodynamiczny, silnik, chłodziarka i pompa cieplna:** Po zamknięciu całego cyklu gaz wraca do stanu początkowego, więc $\\Delta U_{\\text{cykl}} = 0$, co w Karcie Wzorów CKE 2023 zapisano jako **$0 = Q_{\\text{całk}} + W_{\\text{całk}}$**. Jeśli cykl na wykresie $p(V)$ przebiega **zgodnie ze wskazówkami zegara**, gaz wykonuje dodatnią pracę użyteczną równą polu pętli ($W_{\\text{gazu}} > 0$, $W_{\\text{całk}} < 0$) — to **silnik cieplny** o sprawności $\\eta = \\frac{W_{\\text{uż}}}{Q_{\\text{pob}}} = \\frac{Q_1 - |Q_2|}{Q_1} \\le \\eta_{\\max} = 1 - \\frac{T_{\\text{chł}}}{T_{\\text{grz}}}$ (Carnot).',
            'Jeśli cykl na $p(V)$ przebiega **przeciwnie do wskazówek zegara**, siły zewnętrzne wykonują pracę nad gazem ($W_{\\text{całk}} > 0$, $W_{\\text{gazu}} < 0$), wymuszając przepływ ciepła od źródła chłodniejszego do cieplejszego — tak działa **chłodziarka** oraz **pompa cieplna**. Z bilansu $0 = Q_{\\text{pob}} - |Q_{\\text{odd}}| + W_{\\text{zewn}}$ wynika $|Q_{\\text{odd}}| = Q_{\\text{pob}} + W_{\\text{zewn}}$, co oznacza, że pompa cieplna oddaje do ogrzewanego budynku *więcej* ciepła, niż zużywa energii elektrycznej ($W_{\\text{zewn}}$)!',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-07-przemiany-pv',
          title: 'Rysunek 2. Cztery przemiany gazowe na wykresie p(V)',
          caption: 'Adiabata opada bardziej stromo niż izoterma, ponieważ podczas rozprężania adiabatycznego spada temperatura.',
        },
        {
          type: 'diagram',
          svgId: 'svg-07-cykl-silnika',
          title: 'Rysunek 3. Zamknięty cykl termodynamiczny na wykresie p(V)',
          caption: 'Obieg zgodny ze wskazówkami zegara to silnik (W_gazu > 0); obieg przeciwny to chłodziarka lub pompa cieplna (W_zewn > 0).',
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf7-1', front: 'Wzór na siłę wyporu (prawo Archimedesa):', back: '$F_w = \\rho_{\\text{płynu}} \\cdot g \\cdot V_{\\text{zanurzona}}$ (działa w cieczach i gazach!).', category: 'wzor' },
    { id: 'pf7-2', front: 'Od czego zależy energia wewnętrzna $U$ gazu doskonałego i jaki jest jej wzór dla gazu wieloatomowego?', back: 'Wyłącznie od temperatury bezwzględnej $T$: $U = n C_V T = \\frac{s}{2}nRT$ ($s=3$ dla 1-atomowego, $s=5$ dla 2-atomowego).', category: 'prawo' },
    { id: 'pf7-3', front: 'Co się dzieje z temperaturą gazu doskonałego podczas rozprężania adiabatycznego ($Q = 0$)?', back: 'Temperatura SPADA, ponieważ gaz wykonuje pracę kosztem własnej energii wewnętrznej ($\\Delta U < 0$).', category: 'zjawisko' },
    { id: 'pf7-4', front: 'Wzór na maksymalną sprawność silnika cieplnego (cykl Carnota):', back: '$\\eta_{\\max} = 1 - \\frac{T_{\\text{chł}}}{T_{\\text{grz}}}$ (temperatury obowiązkowo w kelwinach!).', category: 'wzor' },
    { id: 'pf7-5', front: 'Relacja Mayera oraz wartości $C_V$ i $C_p$ dla gazu jedno- i dwuatomowego:', back: '$C_p = C_V + R$. Gaz 1-atomowy: $C_V = \\frac{3}{2}R, C_p = \\frac{5}{2}R$; gaz 2-atomowy: $C_V = \\frac{5}{2}R, C_p = \\frac{7}{2}R$.', category: 'wzor' },
    { id: 'pf7-6', front: 'Czym różni się obieg cyklu na wykresie $p(V)$ dla silnika od obiegu chłodziarki / pompy cieplnej?', back: 'Zgodnie ze wskazówkami zegara: silnik ($W_{\\text{gazu}} > 0$). Przeciwnie do wskazówek zegara: chłodziarka lub pompa cieplna ($W_{\\text{zewn}} > 0$, $|Q_{\\text{odd}}| = Q_{\\text{pob}} + W_{\\text{zewn}}$).', category: 'wykres' },
    { id: 'pf7-7', front: 'Kiedy ciecz zaczyna wrzeć i od czego zależy ciśnienie pary nasyconej?', back: 'Wrzenie zachodzi, gdy ciśnienie pary nasyconej zrówna się z ciśnieniem zewnętrznym. Ciśnienie pary nasyconej zależy wyłącznie od temperatury (nie od objętości!).', category: 'zjawisko' },
  ],
  quiz: [
    {
      id: 'pq7-1',
      q: 'W szklance z wodą pływa kostka lodu. Po całkowitym stopieniu się lodu (przy stałej temperaturze wody) poziom wody w szklance:',
      options: ['wzrośnie', 'opadnie', 'nie zmieni się', 'zależy od masy lodu'],
      correct: 2,
      explanation: 'Masa wody powstałej ze stopionego lodu jest równa masie wypartej wcześniej wody ($F_w = Q_{\\text{lodu}} = m_{\\text{wyp}}g$), więc objętość wody po stopieniu dokładnie wypełni zanurzoną wcześniej objętość.',
      examTip: 'Klasyczne pytanie pojęciowe CKE! Uwaga: jeśli w lodzie jest zatopiony ciężki kamień, po stopieniu poziom OPADNIE.',
    },
    {
      id: 'pq7-2',
      q: 'Silnik Carnota pracuje między grzejnicą o temperaturze $327^\\circ\\text{C}$ a chłodnicą o temperaturze $27^\\circ\\text{C}$. Jego sprawność wynosi:',
      options: ['$91{,}7\\%$', '$50\\%$', '$25\\%$', '$75\\%$'],
      correct: 1,
      explanation: 'Zamieniamy na kelwiny: $T_1 = 600\\text{ K}$, $T_2 = 300\\text{ K}$. $\\eta = 1 - \\frac{300}{600} = 0{,}5 = 50\\%$.',
    },
    {
      id: 'pq7-3',
      q: 'Dwa mole gazu doskonałego **dwuatomowego** ($C_V = \\frac{5}{2}R$) ogrzano izobarycznie o $\\Delta T = 100\\text{ K}$. Jaka część dostarczonego ciepła zamieniła się w pracę wykonaną przez gaz?',
      options: ['$\\frac{2}{5}$ ($40\\%$)', '$\\frac{2}{7}$ ($\\approx 28{,}6\\%$)', '$\\frac{5}{7}$ ($\\approx 71{,}4\\%$)', '$\\frac{3}{5}$ ($60\\%$)'],
      correct: 1,
      explanation: 'W przemianie izobarycznej $Q_p = n C_p \\Delta T = \\frac{7}{2}nR\\Delta T$, a praca wykonana przez gaz to $W_{\\text{gazu}} = p\\Delta V = nR\\Delta T$. Stosunek wynosi $\\frac{W_{\\text{gazu}}}{Q_p} = \\frac{1}{7/2} = \\frac{2}{7}$.',
      examTip: 'Sprawdzaj w treści zadania, czy gaz jest jednoatomowy (np. hel: $C_p = \\frac{5}{2}R$), czy dwuatomowy (np. azot, powietrze: $C_p = \\frac{7}{2}R$)!',
    },
    {
      id: 'pq7-4',
      q: 'Idealna pompa cieplna w jednym cyklu (przebiegającym na wykresie $p(V)$ przeciwnie do wskazówek zegara) pobiera z otoczenia ciepło $Q_{\\text{pob}} = 600\\text{ J}$, a siły zewnętrzne wykonują nad gazem pracę $W_{\\text{zewn}} = 200\\text{ J}$. Ile ciepła pompa oddaje do ogrzewanego pomieszczenia?',
      options: ['$400\\text{ J}$', '$600\\text{ J}$', '$800\\text{ J}$', '$200\\text{ J}$'],
      correct: 2,
      explanation: 'Z bilansu energii w cyklu $0 = Q_{\\text{całk}} + W_{\\text{całk}} = (Q_{\\text{pob}} - |Q_{\\text{odd}}|) + W_{\\text{zewn}}$, skąd $|Q_{\\text{odd}}| = Q_{\\text{pob}} + W_{\\text{zewn}} = 600 + 200 = 800\\text{ J}$.',
    },
  ],
  examTasks: [],
};
