export const phys13WzoryPozaKarta = {
  id: 'phys-13',
  displayNum: 13,
  code: 'DZIAŁ 13',
  title: 'Wzory Spoza Karty Wzorów CKE (Niezbędnik 100%)',
  subtitle: 'Wszystkie realnie przydatne wzory i zależności, których nie ma w Karcie Wzorów CKE, a oszczędzają czas i punkty na maturze',
  duration: '4–5 h (Powtórka końcowa)',
  xp: 300,
  notes: [
    {
      id: 'pn13-1',
      title: 'Kinematyka i rzuty — wzory skrócone',
      badge: 'Dział 2 • Bezpośrednio do zadań',
      intro:
        'W Karcie Wzorów CKE znajdziesz tylko podstawowe równania $v(t)$ i $x(t)$. Poniższe wzory pojawiają się na maturze co roku — część warto znać z pamięci do testów, a w zadaniach otwartych umieć je w 2 linijkach wyprowadzić.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Ruch zmienny bez czasu: $v^2 - v_0^2 = 2as$',
              desc: 'Natychmiastowe wyznaczenie prędkości lub drogi hamowania bez liczenia czasu $t$.',
              details: {
                summary: 'Dla hamowania do zera ($v=0$) z opóźnieniem $a$: $s_{\\text{ham}} = \\frac{v_0^2}{2a}$.',
                bullets: [
                  'Spadek swobodny z $v_0 = 0$: $v = \\sqrt{2gh}$.',
                  'Dwukrotny wzrost prędkości to **czterokrotny** wzrost drogi hamowania!',
                ],
                essayUse: 'W zadaniu otwartym dopisz jedno zdanie: „Z połączenia równań ruchu (lub bilansu pracy i energii) wynika $v^2 - v_0^2 = 2as$”.',
              },
            },
            {
              term: 'Rzut ukośny (z poziomu $0$): $H_{\\max}, Z, t_c$',
              desc: '$t_c = \\frac{2v_0\\sin\\alpha}{g}$, $H_{\\max} = \\frac{v_0^2\\sin^2\\alpha}{2g}$, $Z = \\frac{v_0^2\\sin(2\\alpha)}{g}$',
              details: {
                summary: 'Uwaga: te 3 wzory działają WYŁĄCZNIE wtedy, gdy ciało spada na ten sam poziom, z którego wystartowało!',
                bullets: [
                  'Maksymalny zasięg na płaskim terenie: $\\alpha = 45^\\circ$ ($\\sin 90^\\circ = 1$).',
                  'Te same zasięgi dają kąty dopełniające się do $90^\\circ$ (np. $30^\\circ$ i $60^\\circ$).',
                ],
              },
            },
            {
              term: 'Średnia szybkość na dwóch równych odcinkach',
              desc: '$v_{\\text{śr}} = \\frac{2 v_1 v_2}{v_1 + v_2}$ (średnia harmoniczna, NIE arytmetyczna!)',
              details: {
                summary: 'Działa, gdy ciało pokonuje dwie RÓWNE drogi z różnymi prędkościami $v_1$ i $v_2$.',
                bullets: [
                  'Gdy równe są CZASY jazdy ($t_1 = t_2$), wtedy działa średnia arytmetyczna: $v_{\\text{śr}} = \\frac{v_1 + v_2}{2}$.',
                ],
              },
            },
            {
              term: 'Prawo Galileusza (kolejne sekundy z $v_0 = 0$)',
              desc: 'Drogi w kolejnych równych odstępach czasu mają się jak $1 : 3 : 5 : 7 : \\dots : (2n-1)$',
              details: {
                summary: 'Droga w $n$-tej sekundzie: $s_n = \\frac{1}{2}a(2n-1)\\cdot (1\\text{ s})^2$.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'pn13-2',
      title: 'Dynamika, bryła sztywna i grawitacja',
      badge: 'Działy 3–5 • Zderzenia, równia, orbity',
      intro:
        'W Karcie Wzorów CKE nie ma gotowych wzorów na zderzenia sprężyste, maszynę Atwooda, prędkość staczania brył ani energię całkowitą na orbicie.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Równia pochyła z tarciem',
              desc: '$a = g(\\sin\\alpha - \\mu\\cos\\alpha)$; warunek ruszenia: $\\operatorname{tg}\\alpha > \\mu_s$',
              details: {
                summary: 'Przy ruchu jednostajnym w dół równi ($a = 0$): $\\mu_k = \\operatorname{tg}\\alpha$.',
                bullets: [
                  'Przy wjeżdżaniu w górę równi tarcie i grawitacja hamują razem: $a = -g(\\sin\\alpha + \\mu\\cos\\alpha)$.',
                ],
              },
            },
            {
              term: 'Maszyna Atwooda i układ z bloczkiem',
              desc: 'Atwood: $a = \\frac{m_2 - m_1}{m_1 + m_2}g$, $N_n = \\frac{2m_1 m_2}{m_1 + m_2}g$',
              details: {
                summary: 'Dla klocka na gładkim stole ($m_1$) i wiszącego ($m_2$): $a = \\frac{m_2}{m_1 + m_2}g$, $N_n = \\frac{m_1 m_2}{m_1 + m_2}g$.',
              },
            },
            {
              term: 'Zderzenie centralne sprężyste ($v_2 = 0$)',
              desc: '$u_1 = \\frac{m_1 - m_2}{m_1 + m_2}v_1$, $u_2 = \\frac{2m_1}{m_1 + m_2}v_1$',
              details: {
                summary: 'Gdy $m_1 = m_2$, ciała wymieniają się prędkościami ($u_1 = 0, u_2 = v_1$).',
                bullets: [
                  'W zderzeniu całkowicie niesprężystym strata energii wynosi $\\Delta E_k = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(v_1 - v_2)^2$.',
                ],
              },
            },
            {
              term: 'Toczenie bez poślizgu bryły ($I = c\\cdot mR^2$)',
              desc: '$a = \\frac{g\\sin\\alpha}{1 + c}$, $v = \\sqrt{\\frac{2gh}{1 + c}}$ oraz warunek braku poślizgu: $\\mu_s \\ge \\frac{c}{1 + c}\\operatorname{tg}\\alpha$',
              details: {
                summary: 'Współczynnik $c$: kula pełna $2/5$, walec pełny $1/2$, obręcz $1$.',
                bullets: [
                  'Kula: $v = \\sqrt{\\frac{10}{7}gh}$; Walec: $v = \\sqrt{\\frac{4}{3}gh}$; Obręcz: $v = \\sqrt{gh}$.',
                  'Minimalny współczynnik tarcia statycznego na równi: kula $\\frac{2}{7}\\operatorname{tg}\\alpha$, walec $\\frac{1}{3}\\operatorname{tg}\\alpha$, obręcz $\\frac{1}{2}\\operatorname{tg}\\alpha$.',
                ],
              },
            },
            {
              term: 'Twierdzenie Steinera i momenty bezwładności $I_0$ (BRAK w Karcie CKE!)',
              desc: '$I = I_0 + m d^2$ (oś przesunięta o $d$ od środka masy)',
              details: {
                summary: 'Tablica $I_0$ względem osi przechodzącej przez środek masy:',
                bullets: [
                  'Obręcz / cienki pierścień: $I_0 = mR^2$; walec pełny / krążek: $I_0 = \\frac{1}{2}mR^2$.',
                  'Kula pełna: $I_0 = \\frac{2}{5}mR^2$; sfera (pusta powłoka): $I_0 = \\frac{2}{3}mR^2$.',
                  'Cienki jednorodny pręt (oś $\\perp$ przez środek): $I_0 = \\frac{1}{12}ml^2$ (przez koniec ze Steinera: $\\frac{1}{3}ml^2$).',
                ],
              },
            },
            {
              term: 'Energia na orbicie kołowej i gęstość planety',
              desc: '$E_c = -\\frac{GMm}{2r} = -E_k = \\frac{1}{2}E_p$ oraz $\\rho = \\frac{3\\pi}{G T^2}$ (niski satelita $r \\approx R$)',
              details: {
                summary: 'Uwaga: same prędkości $v_{\\text{or}} = \\sqrt{GM/r}$ i $v_{II} = \\sqrt{2GM/R}$ SĄ w Karcie Wzorów CKE 2023 (str. 16), ale gotowych wzorów na $E_c$ i $\\rho$ tam nie ma!',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'pn13-3',
      title: 'Drgania, fale, hydrostatyka i termodynamika',
      badge: 'Działy 6–7 • Piszczałki, sprężyny, gazy',
      intro:
        'Kilka prostych zależności z drgań, akustyki i termodynamiki pozwala rozwiązać zadania testowe w 15 sekund bez długich przekształceń.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Sprężyny szeregowo / równolegle i wydłużenie statyczne',
              desc: 'Równolegle: $k_z = k_1 + k_2$; Szeregowo: $\\frac{1}{k_z} = \\frac{1}{k_1} + \\frac{1}{k_2}$; $T = 2\\pi\\sqrt{\\frac{\\Delta l}{g}}$',
              details: {
                summary: 'Przecięcie sprężyny na $n$ równych części zwiększa stałą $k$ każdej części $n$-krotnie!',
              },
            },
            {
              term: 'Piszczałki otwarte i zamknięte',
              desc: 'Otwarta: $f_n = n\\frac{v}{2L}$ ($n=1,2,3\\dots$); Zamknięta: $f_n = (2n-1)\\frac{v}{4L}$',
              details: {
                summary: 'W piszczałce jednostronnie zamkniętej przy dnie jest WĘZEŁ, a u wylotu STRZAŁKA — powstają tylko nieparzyste harmoniczne ($1, 3, 5\\dots$).',
              },
            },
            {
              term: 'Pływanie ciał i gęstość gazu',
              desc: '$\\frac{V_{\\text{zan}}}{V_c} = \\frac{\\rho_c}{\\rho_{\\text{cieczy}}}$ oraz $\\rho_{\\text{gazu}} = \\frac{pM}{RT}$',
              details: {
                summary: 'Wzór $\\rho = \\frac{pM}{RT}$ wynika wprost z $pV = \\frac{m}{M}RT$ — idealny do porównywania gęstości gazów.',
              },
            },
            {
              term: 'Podział ciepła w przemianie izobarycznej ($Q_p = \\Delta U + W_{\\text{gazu}}$)',
              desc: 'Gaz 1-atomowy: $W_{\\text{gazu}} = \\frac{2}{5}Q_p$ ($40\\%$); Gaz 2-atomowy: $W_{\\text{gazu}} = \\frac{2}{7}Q_p$ ($28{,}6\\%$)',
              details: {
                summary: 'W Karcie Wzorów jest $C_p = C_V + R$ i $U = \\frac{s}{2}nRT$, ale szybkie proporcje: 1-atomowy ($60\\%$ w $\\Delta U$, $40\\%$ w pracę) i 2-atomowy ($\\frac{5}{7}$ w $\\Delta U$, $\\frac{2}{7}$ w pracę) ratują czas w testach!',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'pn13-4',
      title: 'Elektryczność, magnetyzm, optyka i fizyka współczesna',
      badge: 'Działy 8–12 • Szybkie przeliczniki CKE',
      intro:
        'Te wzory i stałe (szczególnie $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$, prawo Malusa oraz $P = 4\\pi R^2\\sigma T^4$) to prawdziwy „cheat code” w drugiej połowie arkusza maturalnego.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Prąd stały: moc maks., bocznik i posobnik',
              desc: '$P_{\\max} = \\frac{\\mathcal{E}^2}{4R_w}$ (gdy $R=R_w$); bocznik $R_b = \\frac{R_A}{n-1}$; posobnik $R_p = (n-1)R_V$',
              details: {
                summary: '$n$ oznacza krotność zwiększenia zakresu miernika (np. $10$-krotne zwiększenie zakresu amperomierza: $R_b = R_A / 9$).',
              },
            },
            {
              term: 'Indukcja: pręt na szynach i ładunek $\\Delta q$',
              desc: '$\\mathcal{E} = Blv$, $F_{\\text{ham}} = \\frac{B^2 l^2 v}{R}$, $\\Delta q = \\frac{|\\Delta\\Phi|}{R}$',
              details: {
                summary: 'Ładunek $\\Delta q$ zależy TYLKO od całkowitej zmiany strumienia $\\Delta\\Phi$ i oporu $R$ — nie zależy od czasu ani prędkości obrotu!',
              },
            },
            {
              term: 'Optyka: układ soczewek, powiększenie i prawo Malusa',
              desc: '$\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}$; $p = \\frac{f}{x - f}$ (rzeczywisty); **prawo Malusa:** $I = I_0 \\cos^2\\alpha$',
              details: {
                summary: 'W Karcie Wzorów CKE 2023 przy polaryzacji jest tylko rysunek rzutowania $E_P = E_0\\cos\\alpha$ — samego wzoru na natężenie $I = I_0\\cos^2\\alpha$ (oraz $I_1 = \\frac{1}{2}I_0$ po 1. polaryzatorze) nie ma!',
                bullets: [
                  'Metoda Bessela (dwa położenia soczewki odległe o $d$ między przedmiotem a ekranem w odległości $D$): $f = \\frac{D^2 - d^2}{4D}$.',
                ],
              },
            },
            {
              term: 'Kwantowa, jądrowa i astrofizyka: $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$, X, gwiazdy',
              desc: '$E_f\\,[\\text{eV}] \\approx \\frac{1240}{\\lambda\\,[\\text{nm}]}$; $\\lambda_{\\min} = \\frac{hc}{eU}$; $P = 4\\pi R^2 \\sigma T^4$; $1\\text{ u}\\cdot c^2 \\approx 931{,}5\\text{ MeV}$',
              details: {
                summary: 'Wyliczenie energii fotonu dla $\\lambda = 400\\text{ nm}$: $1240 / 400 = 3{,}10\\text{ eV}$ w 2 sekundy! Energia spoczynkowa elektronu: $m_e c^2 \\approx 0{,}511\\text{ MeV}$.',
                bullets: [
                  'Moc promieniowania gwiazdy: w Karcie Wzorów jest tylko $I = \\sigma T^4$, więc $P = S\\cdot I = 4\\pi R^2 \\sigma T^4$ musisz złożyć sam.',
                  'Aktywność źródła: $A = \\lambda N = \\frac{\\ln 2}{T_{1/2}} N$ ($\\ln 2 \\approx 0{,}693$). (Uwaga: wzór $E_n = -13{,}606\\text{ eV}/n^2$ JEST w Karcie Wzorów CKE 2023 str. 19!).',
                ],
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Zasada CKE w zadaniach otwartych',
          items: [
            'W zadaniach zamkniętych (testowych) możesz od razu użyć dowolnego z powyższych wzorów.',
            'W zadaniach **otwartych za 3–5 pkt** egzaminator CKE wymaga pokazania punktu wyjścia z Karty Wzorów (np. z zasady zachowania energii $mgh = \\frac{1}{2}mv^2 + \\frac{1}{2}I\\omega^2$ wyprowadzasz $v = \\sqrt{\\frac{2gh}{1+c}}$, albo z równań ruchu $s = \\frac{v_0^2}{2a}$). Traktuj te wzory jako mapę celu i błyskawiczne sprawdzenie wyniku!',
          ],
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf13-1', front: 'Wzór bez czasu w ruchu jednostajnie zmiennym prostoliniowym:', back: '$v^2 - v_0^2 = 2as$', category: 'wzor' },
    { id: 'pf13-2', front: 'Średnia szybkość przy dwóch RÓWNYCH odcinkach drogi ($v_1, v_2$):', back: '$v_{\\text{śr}} = \\frac{2v_1 v_2}{v_1 + v_2}$', category: 'wzor' },
    { id: 'pf13-3', front: 'Przyspieszenie, prędkość i warunek braku poślizgu przy staczaniu bryły ($I = c\\cdot mR^2$):', back: '$a = \\frac{g\\sin\\alpha}{1+c}$, $v = \\sqrt{\\frac{2gh}{1+c}}$, $\\mu_s \\ge \\frac{c}{1+c}\\operatorname{tg}\\alpha$', category: 'wzor' },
    { id: 'pf13-4', front: 'Gęstość planety z okresu satelity na bardzo niskiej orbicie ($r\\approx R$):', back: '$\\rho = \\frac{3\\pi}{G T^2}$', category: 'wzor' },
    { id: 'pf13-5', front: 'Częstotliwości harmonicznych w piszczałce jednostronnie zamkniętej:', back: '$f_n = (2n - 1)\\frac{v}{4L}$ (wyłącznie nieparzyste wielokrotności tonu podstawowego!)', category: 'wzor' },
    { id: 'pf13-6', front: 'Gęstość gazu doskonałego z równania Clapeyrona:', back: '$\\rho = \\frac{p M}{R T}$', category: 'wzor' },
    { id: 'pf13-7', front: 'Maksymalna moc wydzielana na odbiorniku $R$ przy źródle $(\\mathcal{E}, R_w)$:', back: '$P_{\\max} = \\frac{\\mathcal{E}^2}{4R_w}$ (osiągana dla $R = R_w$)', category: 'wzor' },
    { id: 'pf13-8', front: 'Całkowity ładunek przepływający w obwodzie przy zmianie strumienia $\\Delta\\Phi$:', back: '$\\Delta q = \\frac{|\\Delta\\Phi|}{R}$', category: 'wzor' },
    { id: 'pf13-9', front: 'Ogniskowa układu dwóch stykających się cienkich soczewek:', back: '$\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}$ ($Z = Z_1 + Z_2$)', category: 'wzor' },
    { id: 'pf13-10', front: 'Szybki przelicznik energii fotonu z długości fali $\\lambda$ w nanometrach:', back: '$E\\,[\\text{eV}] \\approx \\frac{1240}{\\lambda\\,[\\text{nm}]}$', category: 'jednostka' },
    { id: 'pf13-11', front: 'Minimalna długość fali promieniowania rentgenowskiego (hamowania) oraz energia spoczynkowa elektronu $m_e c^2$:', back: '$\\lambda_{\\min} = \\frac{hc}{eU}$; $m_e c^2 \\approx 0{,}511\\text{ MeV}$ oraz $1\\text{ u}\\cdot c^2 \\approx 931{,}5\\text{ MeV}$', category: 'wzor' },
    { id: 'pf13-12', front: 'Stała rozpadu promieniotwórczego $\\lambda$ a czas połowicznego rozpadu $T_{1/2}$:', back: '$\\lambda = \\frac{\\ln 2}{T_{1/2}} \\approx \\frac{0{,}693}{T_{1/2}}$', category: 'wzor' },
    { id: 'pf13-13', front: 'Twierdzenie Steinera oraz momenty bezwładności $I_0$ walca, kuli, obręczy i pręta (brak w Karcie CKE!):', back: '$I = I_0 + md^2$. Walec: $\\frac{1}{2}mR^2$, kula: $\\frac{2}{5}mR^2$, obręcz: $mR^2$, pręt (środek): $\\frac{1}{12}ml^2$.', category: 'wzor' },
    { id: 'pf13-14', front: 'Prawo Malusa oraz całkowita moc promieniowania gwiazdy o promieniu $R$ i temperaturze $T$:', back: 'Malus: $I = I_0 \\cos^2\\alpha$ (po 1. polaryzatorze dla niespolaryzowanego: $I_1 = \\frac{1}{2}I_0$). Gwiazda: $P = 4\\pi R^2 \\sigma T^4$.', category: 'wzor' },
  ],
  quiz: [
    {
      id: 'pq13-1',
      q: 'Sprężynę o stałej sprężystości $k$ przecięto na $3$ równe części. Stała sprężystości jednej takiej części wynosi:',
      options: ['$k/3$', '$k$', '$3k$', '$9k$'],
      correct: 2,
      explanation: 'Krótsza sprężyna jest sztywniejsza — pod tą samą siłą wydłuży się $3$ razy mniej, więc jej stała $k$ rośnie $3$ razy ($3k$).',
    },
    {
      id: 'pq13-2',
      q: 'Amperomierz o oporze $R_A = 18\\,\\Omega$ chcemy przystosować do pomiaru prądów $10$ razy większych. Jaki bocznik $R_b$ należy wpiąć równolegle?',
      options: ['$1{,}8\\,\\Omega$', '$2{,}0\\,\\Omega$', '$162\\,\\Omega$', '$20\\,\\Omega$'],
      correct: 1,
      explanation: 'Ze wzoru $R_b = \\frac{R_A}{n - 1} = \\frac{18}{10 - 1} = 2{,}0\\,\\Omega$.',
    },
    {
      id: 'pq13-3',
      q: 'Piszczałka jednostronnie zamknięta wydaje ton podstawowy o częstotliwości $100\\text{ Hz}$. Która z poniższych częstotliwości NIE może powstać w tej piszczałce jako wyższa harmoniczna?',
      options: ['$300\\text{ Hz}$', '$500\\text{ Hz}$', '$200\\text{ Hz}$', '$700\\text{ Hz}$'],
      correct: 2,
      explanation: 'W piszczałce zamkniętej powstają wyłącznie nieparzyste wielokrotności tonu podstawowego ($100, 300, 500, 700\\dots\\text{ Hz}$).',
    },
    {
      id: 'pq13-4',
      q: 'Dwie cienkie soczewki skupiające o zdolnościach skupiających $Z_1 = +4\\text{ D}$ i $Z_2 = +6\\text{ D}$ złożono ściśle razem. Ogniskowa takiego układu wynosi:',
      options: ['$10\\text{ cm}$', '$25\\text{ cm}$', '$40\\text{ cm}$', '$5\\text{ cm}$'],
      correct: 0,
      explanation: '$Z = Z_1 + Z_2 = 10\\text{ D} \\Rightarrow f = 1/Z = 0{,}10\\text{ m} = 10\\text{ cm}$.',
    },
  ],
  examTasks: [],
};
