export const phys09PradStaly = {
  id: 'phys-09',
  displayNum: 9,
  code: 'DZIAŁ 9',
  title: 'Prąd Stały',
  subtitle: 'Prawo Ohma, elementy nieliniowe (dioda, NTC), moc, prawa Kirchhoffa, SEM, sprawność i błędy pomiaru oporu',
  duration: '12–14 h (Tygodnie 14–15)',
  xp: 260,
  notes: [
    {
      id: 'pn9-1',
      title: 'Natężenie, opór właściwy, prawo Ohma i elementy nieliniowe',
      badge: 'Oporniki, diody i czujniki',
      intro:
        'Uwaga na wykres $I(U)$: dla opornika metalowego w stałej temperaturze jest to linia prosta, ale dla żarówki opór rośnie ze wzrostem temperatury włókna, a dioda półprzewodnikowa przewodzi prąd praktycznie tylko w jedną stronę!',
      blocks: [
        {
          type: 'prose',
          heading: 'Prawo Ohma i zależność oporu od temperatury',
          paragraphs: [
            'Natężenie prądu: $I = \\frac{\\Delta q}{\\Delta t}\\,[\\text{A}]$. Opór przewodnika: $R = \\rho\\frac{l}{S}\\,[\\Omega]$, gdzie $\\rho$ to opór właściwy.',
            'Prawo Ohma: $I = \\frac{U}{R}$ (dla odcinka o stałym $R$). W metalach wraz ze wzrostem temperatury opór rośnie (drgania sieci utrudniają ruch elektronów), natomiast w półprzewodnikach opór **maleje** wraz ze wzrostem temperatury.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-09-charakterystyka-iu',
          title: 'Rysunek 1. Charakterystyka I(U) opornika liniowego i żarówki',
          caption: 'Dla żarówki wraz ze wzrostem napięcia rośnie temperatura włókna i opór R = U/I, więc wykres I(U) zakrzywia się w dół.',
        },
        {
          type: 'prose',
          heading: 'Elementy nieliniowe: dioda półprzewodnikowa, termistor NTC i fotorezystor',
          paragraphs: [
            '**Dioda półprzewodnikowa (złącze p–n — pewniak CKE!):** Ma silnie niesymetryczną charakterystykę $I(U)$. W **kierunku przewodzenia** (anoda $+$ do warstwy $p$, katoda $-$ do $n$) dla napięć poniżej napięcia progowego ($U < U_{\\text{prog}}$) prąd jest znikomy; po przekroczeniu **$U_{\\text{prog}}$** (ok. $0{,}6\\text{–}0{,}7\\text{ V}$ dla diody krzemowej, ok. $1{,}8\\text{–}3{,}3\\text{ V}$ dla diody LED) natężenie prądu rośnie bardzo stromo przy niemal stałym napięciu na diodzie. Dlatego z diodą LED wpinamy szeregowo opornik ograniczający prąd: $R = \\frac{U_{\\text{zas}} - U_{\\text{LED}}}{I_{\\text{LED}}}$. W **kierunku zaporowym** (polaryzacja odwrotna) dioda nie przewodzi ($I \\approx 0$ aż do napięcia przebicia) — stąd jej rola w prostownikach.',
            '**Termistor NTC (Negative Temperature Coefficient):** Element półprzewodnikowy, w którym wzrost temperatury uwalnia dodatkowe nośniki ładunku, więc jego opór **gwałtownie maleje** ze wzrostem temperatury (wykorzystywany jako czujnik temperatury).',
            '**Fotorezystor:** Półprzewodnik wykorzystujący wewnętrzny efekt fotoelektryczny — padające światło generuje dodatkowe pary elektron–dziura, dzięki czemu opór fotorezystora **maleje** wraz ze wzrostem natężenia oświetlenia (czujnik zmierzchu).',
          ],
        },
      ],
    },
    {
      id: 'pn9-2',
      title: 'Praca, moc prądu i łączenie elementów',
      badge: 'Moc i prawa Kirchhoffa',
      intro:
        'W obwodach z kilkoma opornikami pamiętaj: w połączeniu szeregowym prąd $I$ jest taki sam; w równoległym napięcie $U$ jest takie samo!',
      blocks: [
        {
          type: 'prose',
          heading: 'Moc prądu i prawa Kirchhoffa',
          paragraphs: [
            'Moc prądu elektrycznego: $P = U I = I^2 R = \\frac{U^2}{R}\\,[\\text{W}]$. Ciepło wydzielone na oporniku (prawo Joule’a-Lenza): $Q = I^2 R t$.',
            'Łączenie oporników: szeregowo $R_z = R_1 + R_2$, równolegle $\\frac{1}{R_z} = \\frac{1}{R_1} + \\frac{1}{R_2}$. Uwaga na **kondensatory w obwodzie prądu stałego**: po naładowaniu przez gałąź z kondensatorem prąd NIE płynie ($I = 0$), a napięcie na kondensatorze równa się napięciu między punktami, do których jest podłączony!',
            '**I prawo Kirchhoffa:** $\\sum I_{\\text{wpł}} = \\sum I_{\\text{wypł}}$ (zachowanie ładunku). **II prawo Kirchhoffa:** w zamkniętym oczku algebraiczna suma SEM równa się sumie spadków napięć: $\\sum \\mathcal{E}_i = \\sum I_k R_k$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-09-kirchhoff-petla',
          title: 'Rysunek 2. Obwód z oczkiem i strzałkowaniem prądów',
          caption: 'Przy przejściu przez oczko spadki napięć zgodne z kierunkiem obiegu bierzemy z plusem.',
        },
      ],
    },
    {
      id: 'pn9-3',
      title: 'SEM źródła, opór wewnętrzny, sprawność i mierniki',
      badge: 'Wykres U(I), moc maksymalna i metoda techniczna',
      intro:
        'Rzeczywista bateria ma własny opór wewnętrzny $R_w$ (oznaczany też jako $r$), przez który napięcie na zaciskach spada podczas poboru prądu, a rzeczywiste mierniki zawsze wprowadzają niewielki błąd systematyczny!',
      blocks: [
        {
          type: 'prose',
          heading: 'Równanie ogniwa, sprawność źródła i maksymalna moc na odbiorniku',
          paragraphs: [
            'Natężenie prądu w obwodzie z jednym źródłem: $I = \\frac{\\mathcal{E}}{R + R_w}$. Napięcie na zaciskach źródła: $U = \\mathcal{E} - I R_w$. Na wykresie $U(I)$ punkt przecięcia z osią $U$ (dla $I = 0$) to **SEM $\\mathcal{E}$**, a wartość bezwzględna współczynnika kierunkowego $|\\Delta U/\\Delta I|$ to **opór wewnętrzny $R_w$**!',
            '**Sprawność źródła:** Stosunek mocy użytecznej wydzielanej na odbiorniku $P_{\\text{uż}} = I^2 R$ do mocy całkowitej źródła $P_c = \\mathcal{E} I = I^2(R + R_w)$ wynosi $\\eta = \\frac{P_{\\text{uż}}}{P_c} = \\frac{U}{\\mathcal{E}} = \\frac{R}{R + R_w}$ (im większy opór $R$ względem $R_w$, tym większa sprawność).',
            '**Warunek maksymalnej mocy na odbiorniku (dopasowanie oporowe):** Moc na odbiorniku $P = \\frac{\\mathcal{E}^2 R}{(R + R_w)^2}$ osiąga maksimum, gdy **$R = R_w$**. Wówczas $P_{\\max} = \\frac{\\mathcal{E}^2}{4 R_w}$, napięcie na zaciskach wynosi $U = \\frac{1}{2}\\mathcal{E}$, a sprawność źródła wynosi dokładnie $\\eta = 50\\%$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-09-sem-wykres',
          title: 'Rysunek 3. Charakterystyka U(I) rzeczywistego ogniwa',
          caption: 'Dla I = 0 odczytujemy U = SEM; dla U = 0 mamy prąd zwarcia I_zw = SEM / R_w.',
        },
        {
          type: 'prose',
          heading: 'Mierniki i błędy metody technicznej pomiaru oporu',
          paragraphs: [
            '**Mierniki:** Amperomierz wpinamy **szeregowo** (idealny ma $R_A = 0$). Woltomierz wpinamy **równolegle** (idealny ma $R_V = \\infty$). W rzeczywistych obwodach $R_A > 0$ i $R_V < \\infty$, co rodzi dwa układy pomiaru oporu $R = U/I$ metodą techniczną (Rysunek 4):',
            '**Układ (a) — układ poprawnie mierzonego napięcia** (woltomierz bezpośrednio równolegle do $R$): woltomierz mierzy dokładne $U_R$, ale amperomierz mierzy $I_A = I_R + I_V > I_R$, więc wyznaczony opór $R_{\\text{zm}} = U/I_A$ jest **zaniżony**. Stosujemy go dla **małych oporów ($R \\ll R_V$)**, bo wtedy prąd przez woltomierz $I_V = U/R_V$ jest pomijalnie mały.',
            '**Układ (b) — układ poprawnie mierzonego prądu** (amperomierz bezpośrednio szeregowo z $R$): amperomierz mierzy dokładne $I_R$, ale woltomierz mierzy $U_V = U_R + U_A > U_R$, więc wyznaczony opór $R_{\\text{zm}} = U_V/I = R + R_A$ jest **zawyżony**. Stosujemy go dla **dużych oporów ($R \\gg R_A$)**, bo wtedy spadek napięcia na amperomierzu $U_A = I R_A$ jest pomijalnie mały.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-09-mierniki',
          title: 'Rysunek 4. Dwa układy pomiaru oporu R metodą techniczną',
          caption: 'W układzie (a) woltomierz mierzy dokładnie U na oporniku (wybieraj dla R << R_V); w (b) amperomierz mierzy dokładnie I przez opornik (wybieraj dla R >> R_A).',
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf9-1', front: 'Jak odczytać $\\mathcal{E}$ oraz $R_w$ z wykresu $U(I)$ ogniwa?', back: 'Przecięcie z osią pionową ($I=0$) daje $\\mathcal{E}$; nachylenie prostej ($|\\Delta U / \\Delta I|$) daje $R_w$.', category: 'wykres' },
    { id: 'pf9-2', front: 'Kiedy na odbiorniku $R$ zasilanym ze źródła $(\\mathcal{E}, R_w)$ wydziela się maksymalna moc i ile wynosi wtedy sprawność $\\eta$?', back: 'Gdy $R = R_w$ (dopasowanie oporowe). Wtedy $P_{\\max} = \\frac{\\mathcal{E}^2}{4 R_w}$, a sprawność źródła $\\eta = \\frac{R}{R + R_w} = 50\\%$.', category: 'prawo' },
    { id: 'pf9-3', front: 'Jak wpinamy amperomierz, a jak woltomierz? Jakie mają idealne opory?', back: 'Amperomierz: szeregowo ($R_A \\to 0$). Woltomierz: równolegle ($R_V \\to \\infty$).', category: 'doswiadczenie' },
    { id: 'pf9-4', front: 'Co się dzieje w gałęzi z kondensatorem w obwodzie prądu stałego po ustaleniu się stanu?', back: 'Prąd w tej gałęzi nie płynie ($I = 0$), gałąź traktujemy jak przerwę w obwodzie.', category: 'zjawisko' },
    { id: 'pf9-5', front: 'Jak zachowuje się dioda półprzewodnikowa w kierunku przewodzenia i w kierunku zaporowym?', back: 'W kierunku przewodzenia przewodzi silnie dla $U > U_{\\text{prog}}$ (ok. $0{,}7\\text{ V}$ dla Si); w kierunku zaporowym blokuje prąd ($I \\approx 0$).', category: 'zjawisko' },
    { id: 'pf9-6', front: 'Który układ metody technicznej pomiaru oporu wybrać dla $R \\ll R_V$, a który dla $R \\gg R_A$?', back: 'Dla małych oporów ($R \\ll R_V$): układ poprawnie mierzonego napięcia (woltomierz przy samym $R$; wynik lekko zaniżony). Dla dużych oporów ($R \\gg R_A$): układ poprawnie mierzonego prądu (amperomierz przy samym $R$; wynik lekko zawyżony).', category: 'doswiadczenie' },
  ],
  quiz: [
    {
      id: 'pq9-1',
      q: 'Dwie żarówki o mocach znamionowych $P_1 = 40\\text{ W}$ i $P_2 = 100\\text{ W}$ (obie na $230\\text{ V}$) połączono **szeregowo** i podłączono do $230\\text{ V}$. Która żarówka będzie świecić jaśniej?',
      options: ['$100\\text{ W}$', '$40\\text{ W}$', 'Obie jednakowo', 'Żadna nie zaświeci'],
      correct: 1,
      explanation: 'Żarówka $40\\text{ W}$ ma większy opór ($R = U^2/P$). W połączeniu szeregowym płynie przez obie ten sam prąd $I$, więc moc wydzielana $P = I^2 R$ jest większa na żarówce o większym oporze ($40\\text{ W}$)!',
      examTip: 'Klasyczna pułapka CKE! Równolegle jaśniej świeci $100\\text{ W}$, ale szeregowo — $40\\text{ W}$!',
    },
    {
      id: 'pq9-2',
      q: 'Bateria o $\\mathcal{E} = 4{,}5\\text{ V}$ przy poborze prądu $I = 1{,}0\\text{ A}$ daje na zaciskach napięcie $U = 4{,}0\\text{ V}$. Opór wewnętrzny baterii wynosi:',
      options: ['$0{,}5\\,\\Omega$', '$4{,}0\\,\\Omega$', '$4{,}5\\,\\Omega$', '$0{,}25\\,\\Omega$'],
      correct: 0,
      explanation: '$U = \\mathcal{E} - I R_w \\Rightarrow R_w = \\frac{\\mathcal{E} - U}{I} = \\frac{4{,}5 - 4{,}0}{1{,}0} = 0{,}5\\,\\Omega$.',
    },
    {
      id: 'pq9-3',
      q: 'Diodę LED o napięciu przewodzenia $U_{\\text{LED}} = 2{,}0\\text{ V}$ i znamionowym prądzie $I = 20\\text{ mA}$ podłączono w kierunku przewodzenia do baterii $U = 6{,}0\\text{ V}$ przez szeregowy opornik ochronny $R$. Jaki opór powinien mieć ten opornik?',
      options: ['$100\\,\\Omega$', '$200\\,\\Omega$', '$300\\,\\Omega$', '$400\\,\\Omega$'],
      correct: 1,
      explanation: 'Na oporniku musi odłożyć się napięcie $U_R = U - U_{\\text{LED}} = 6{,}0 - 2{,}0 = 4{,}0\\text{ V}$. Z prawa Ohma: $R = \\frac{U_R}{I} = \\frac{4{,}0\\text{ V}}{0{,}020\\text{ A}} = 200\\,\\Omega$.',
      examTip: 'Motyw z arkuszy CKE (Maj 2021, Grudzień 2022): zawsze odejmuj napięcie przewodzenia diody od napięcia zasilania!',
    },
    {
      id: 'pq9-4',
      q: 'Mierzymy opór $R \\approx 5\\,\\Omega$ metodą techniczną za pomocą amperomierza o $R_A = 1\\,\\Omega$ i woltomierza o $R_V = 10\\text{ k}\\Omega$. Który układ da mniejszy błąd względny i czy wynik będzie zawyżony czy zaniżony?',
      options: [
        'Układ poprawnie mierzonego prądu; wynik zawyżony',
        'Układ poprawnie mierzonego napięcia; wynik zaniżony',
        'Układ poprawnie mierzonego napięcia; wynik zawyżony',
        'Układ poprawnie mierzonego prądu; wynik zaniżony',
      ],
      correct: 1,
      explanation: 'Ponieważ $R = 5\\,\\Omega \\ll R_V = 10000\\,\\Omega$ (za to $R_A = 1\\,\\Omega$ to aż $20\\%$ wartości $R$!), wybieramy układ poprawnie mierzonego napięcia (woltomierz przy samym oporniku). Amperomierz mierzy wtedy $I_A = I_R + I_V > I_R$, więc $R_{\\text{zm}} = U/I_A$ jest minimalnie zaniżony (o $0{,}05\\%$).',
    },
  ],
  examTasks: [],
};
