export const phys02Kinematyka = {
  id: 'phys-02',
  displayNum: 2,
  code: 'DZIAŁ 2',
  title: 'Kinematyka',
  subtitle: 'Opis ruchu, wykresy x(t), v(t), a(t), spadanie swobodne, rzuty i ruch po okręgu',
  duration: '12–15 h (Tygodnie 2–3)',
  xp: 260,
  notes: [
    {
      id: 'pn2-1',
      title: 'Opis ruchu: droga vs przemieszczenie i względność',
      badge: 'Podstawy kinematyki',
      intro:
        'Kinematyka odpowiada na pytanie „jak porusza się ciało?”, nie pytając jeszcze o przyczyny ruchu (siły). Najważniejsze rozróżnienie na starcie: skalarna droga vs wektorowe przemieszczenie.',
      blocks: [
        {
          type: 'prose',
          heading: 'Układy inercjalne, transformacja Galileusza, droga i przemieszczenie',
          paragraphs: [
            'Ruch jest pojęciem względnym — zawsze określamy go względem wybranego układu odniesienia. **Układ inercjalny** to taki układ odniesienia, w którym ciało swobodne (gdy wypadkowa sił wynosi zero) spoczywa lub porusza się ruchem jednostajnym prostoliniowym; każdy układ poruszający się ze stałą prędkością $\\vec{v}_u = \\text{const}$ względem układu inercjalnego również jest inercjalny (w przeciwieństwie do układów przyspieszających lub obracających się — nieinercjalnych).',
            '**Transformacja prędkości Galileusza** (klasyczne składanie prędkości): prędkość ciała $\\vec{v}$ względem nieruchomego układu odniesienia jest sumą wektorową prędkości ciała $\\vec{v}\'$ względem poruszającego się układu oraz prędkości tego układu $\\vec{v}_u$: $\\vec{v} = \\vec{v}\' + \\vec{v}_u$. Pamiętaj, że jest to dodawanie **wektorowe** (np. łódka płynąca w poprzek rzeki ma prędkość wypadkową względem brzegu $v = \\sqrt{v_\\text{ł}^2 + v_r^2}$).',
            '**Droga $s$** to długość toru przebytego przez ciało (zawsze nieujemna i nigdy nie maleje). **Przemieszczenie $\\Delta\\vec{r}$** to wektor łączący położenie początkowe z końcowym. Z tego wynika kluczowa pułapka maturalna: **średnia szybkość** to $v_{\\text{śr}} = \\frac{s}{\\Delta t}$, natomiast **średnia prędkość** (wektorowo) to $\\vec{v}_{\\text{śr}} = \\frac{\\Delta\\vec{r}}{\\Delta t}$. Jeśli wrócisz do punktu startu, Twoja średnia prędkość wektorowa wynosi $0$, mimo że szybkość była dodatnia!',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-02-droga-przemieszczenie',
          title: 'Rysunek 1. Droga s (skalar) a wektor przemieszczenia Δr⃗',
          caption: 'Droga jest długością krzywej toru; przemieszczenie to najkrótszy odcinek skierowany od A do B.',
        },
      ],
    },
    {
      id: 'pn2-2',
      title: 'Ruch prostoliniowy jednostajny i jednostajnie zmienny',
      badge: 'Wykresy i równania',
      intro:
        'Większość zadań maturalnych z kinematyki polega na odczycie lub narysowaniu wykresów $x(t)$, $v(t)$ oraz $a(t)$ i przejściu między nimi.',
      blocks: [
        {
          type: 'prose',
          heading: 'Równania ruchu i czytanie wykresów',
          paragraphs: [
            'W ruchu jednostajnym ($a = 0$, $v = \\text{const}$): $x(t) = x_0 + vt$. W ruchu jednostajnie zmiennym ($a = \\text{const}$): $v(t) = v_0 + at$ oraz $x(t) = x_0 + v_0 t + \\frac{1}{2}at^2$. Bardzo przydatny wzór bez czasu: $v^2 - v_0^2 = 2as$ — **uwaga: nie ma go w Karcie Wzorów CKE 2023**, ale błyskawicznie wyprowadza się go przez podstawienie $t = \\frac{v - v_0}{a}$ z $v(t)$ do równania drogi $s(t)$ (lub z twierdzenia o pracy i energii).',
            'Zasada wykresów: **nachylenie wykresu $x(t)$ daje prędkość $v$**, **nachylenie wykresu $v(t)$ daje przyspieszenie $a$**, a **pole pod wykresem $v(t)$ daje przemieszczenie $\\Delta x$** (uwaga: pole poniżej osi czasu ma znak minus — ciało cofa się!).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-02-wykresy-ruchu',
          title: 'Rysunek 2. Zestawienie wykresów x(t), v(t) i a(t) w ruchu jednostajnie przyspieszonym',
          caption: 'Pole trapezu/trójkąta pod wykresem v(t) jest liczbowo równe przemieszczeniu Δx.',
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Spadanie swobodne i droga w n-tej sekundzie',
          items: [
            'Przy spadaniu swobodnym z wysokości $h$ (bez prędkości początkowej, bez oporów powietrza): $h = \\frac{1}{2}gt^2$, skąd czas spadania $t = \\sqrt{\\frac{2h}{g}}$, a prędkość końcowa $v = \\sqrt{2gh}$.',
            'Drogi przebyte w kolejnych równych sekundach z $v_0 = 0$ mają się do siebie jak kolejne liczby nieparzyste: $1 : 3 : 5 : 7 : \\dots$ (prawo Galileusza).',
          ],
        },
      ],
    },
    {
      id: 'pn2-3',
      title: 'Rzuty w polu grawitacyjnym (poziomy i ukośny)',
      badge: 'Złożenie dwóch ruchów',
      intro:
        'Rzut poziomy i ukośny to nic nowego — to jednoczesne złożenie dwóch niezależnych ruchów: jednostajnego w poziomie ($X$) i jednostajnie zmiennego w pionie ($Y$).',
      blocks: [
        {
          type: 'prose',
          heading: 'Niezależność ruchów w osi X i osi Y',
          paragraphs: [
            'W osi poziomej $X$ nie działa żadna siła (pomijamy opór powietrza), więc $a_x = 0$, $v_x = v_{0x} = v_0\\cos\\alpha = \\text{const}$, a $x(t) = v_{0x} \\cdot t$.',
            'W osi pionowej $Y$ działa stałe przyspieszenie ziemskie skierowane w dół ($a_y = -g$): $v_y(t) = v_{0y} - gt$, $y(t) = y_0 + v_{0y}t - \\frac{1}{2}gt^2$, gdzie $v_{0y} = v_0\\sin\\alpha$. W najwyższym punkcie toru $v_y = 0$, ale **prędkość całkowita nie jest równa zero** — wynosi $v = v_x = v_0\\cos\\alpha$!',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-02-rzut-ukosny',
          title: 'Rysunek 3. Tor rzutu ukośnego i wektory prędkości',
          caption: 'W najwyższym punkcie toru składowa pionowa prędkości znika (vᵧ = 0), pozostaje stała składowa pozioma vₓ.',
        },
      ],
    },
    {
      id: 'pn2-4',
      title: 'Ruch jednostajny i niejednostajny po okręgu',
      badge: 'Kinematyka obrotowa',
      intro:
        'Mimo że w ruchu jednostajnym po okręgu wartość prędkości $v$ jest stała, ruch ten jest przyspieszony (zmienia się kierunek $\\vec{v}$). Gdy dodatkowo zmienia się wartość prędkości, pojawia się przyspieszenie styczne!',
      blocks: [
        {
          type: 'prose',
          heading: 'Ruch jednostajny i niejednostajny po okręgu (Karta Wzorów CKE 2023)',
          paragraphs: [
            'Okres $T$ to czas jednego pełnego obiegu, częstotliwość $f = \\frac{1}{T}$ to liczba obiegów na sekundę ($\\text{Hz}$). Prędkość liniowa (styczna do okręgu): $v = \\frac{2\\pi r}{T} = 2\\pi r f$. Prędkość kątowa: $\\omega = \\frac{2\\pi}{T} = 2\\pi f\\,[\\text{rad/s}]$, skąd $v = \\omega r$.',
            'Przyspieszenie dośrodkowe (normalne) $\\vec{a}_d$ jest zawsze skierowane **do środka okręgu** (prostopadle do $\\vec{v}$), odpowiada za zmianę **kierunku** prędkości i ma wartość: $a_d = \\frac{v^2}{r} = \\omega^2 r$.',
            '**Ruch niejednostajny po okręgu** (wszystkie poniższe wzory są w Karcie Wzorów CKE 2023!): gdy ciało na okręgu przyspiesza lub hamuje, opisujemy je **przyspieszeniem kątowym** $\\varepsilon = \\frac{\\Delta\\omega}{\\Delta t}\\,[\\text{rad/s}^2]$ (dla ruchu jednostajnie zmiennego po okręgu: $\\omega(t) = \\omega_0 + \\varepsilon t$, $\\alpha(t) = \\alpha_0 + \\omega_0 t + \\frac{1}{2}\\varepsilon t^2$).',
            'Zmianie **wartości** prędkości liniowej odpowiada **przyspieszenie styczne** (skierowane wzdłuż stycznej do okręgu): $a_{\\text{st}} = \\frac{\\Delta v}{\\Delta t} = \\varepsilon r$. Ponieważ wektory $\\vec{a}_d$ i $\\vec{a}_{\\text{st}}$ są zawsze prostopadłe, **przyspieszenie całkowite** $\\vec{a} = \\vec{a}_d + \\vec{a}_{\\text{st}}$ ma wartość: $a = \\sqrt{a_d^2 + a_{\\text{st}}^2}$ (klasyczny schemat CKE: ruszająca ze spoczynku platforma obrotowa — w chwili $t = 0$ jest $a_d = 0$, więc $a = a_{\\text{st}}$, a później rośnie $a_d = (\\varepsilon t)^2 r$!).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-02-ruch-okrag',
          title: 'Rysunek 4. Wektory prędkości i przyspieszenia dośrodkowego na okręgu',
          caption: 'W ruchu jednostajnym a_st = 0 i a = a_d; w ruchu niejednostajnym przyspieszenie całkowite jest sumą wektorową a_d (do środka) oraz a_st (stycznie).',
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf2-1', front: 'Czym różni się droga od przemieszczenia?', back: 'Droga to długość toru (skalar $\\ge 0$), a przemieszczenie $\\Delta\\vec{r}$ to wektor od punktu startu do punktu końcowego.', category: 'zjawisko' },
    { id: 'pf2-2', front: 'Co oznacza pole pod wykresem $v(t)$?', back: 'Przemieszczenie $\\Delta x$ (pole nad osią $t$ dodatnie, pod osią $t$ ujemne).', category: 'wykres' },
    { id: 'pf2-3', front: 'Ile wynosi prędkość w najwyższym punkcie rzutu ukośnego?', back: 'Wynosi $v = v_x = v_0\\cos\\alpha$ (składowa pionowa $v_y = 0$).', category: 'wzor' },
    { id: 'pf2-4', front: 'Jak zależy czas spadania w rzucie poziomym z wysokości $h$ od prędkości początkowej $v_0$?', back: 'Nie zależy od $v_0$! Wynosi $t = \\sqrt{\\frac{2h}{g}}$ (taki sam jak przy spadaniu swobodnym).', category: 'zjawisko' },
    { id: 'pf2-5', front: 'Wzory na przyspieszenie dośrodkowe w ruchu po okręgu:', back: '$a_d = \\frac{v^2}{r} = \\omega^2 r = \\frac{4\\pi^2 r}{T^2}$', category: 'wzor' },
    { id: 'pf2-6', front: 'Jaki kąt między $\\vec{v}$ a $\\vec{a}_d$ występuje w ruchu po okręgu?', back: 'Zawsze $90^\\circ$ (wektory są prostopadłe).', category: 'zjawisko' },
    { id: 'pf2-7', front: 'Wzory na przyspieszenie kątowe, styczne i całkowite w ruchu niejednostajnym po okręgu:', back: '$\\varepsilon = \\frac{\\Delta\\omega}{\\Delta t}$, $a_{\\text{st}} = \\varepsilon r$, $a = \\sqrt{a_d^2 + a_{\\text{st}}^2}$.', category: 'wzor' },
    { id: 'pf2-8', front: 'Jak brzmi transformacja prędkości Galileusza między układami odniesienia?', back: '$\\vec{v} = \\vec{v}\' + \\vec{v}_u$ (prędkość ciała względem układu nieruchomego to suma wektorowa prędkości względem układu ruchomego i prędkości tego układu).', category: 'prawo' },
  ],
  quiz: [
    {
      id: 'pq2-1',
      q: 'Z wysokości $h = 20\\text{ m}$ wyrzucono poziomo kamień z prędkością $v_0 = 15\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Po jakim czasie kamień spadnie na ziemię?',
      options: ['$1\\text{ s}$', '$2\\text{ s}$', '$3\\text{ s}$', '$4\\text{ s}$'],
      correct: 1,
      explanation: 'Czas spadania w rzucie poziomym zależy wyłącznie od wysokości: $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{40}{10}} = 2\\text{ s}$.',
      examTip: 'Prędkość pozioma $v_0 = 15\\text{ m/s}$ wpływa tylko na zasięg ($Z = v_0 t = 30\\text{ m}$), nie na czas spadania.',
    },
    {
      id: 'pq2-2',
      q: 'Ciało porusza się ruchem jednostajnie przyspieszonym z $v_0 = 0$. Stosunek drogi przebytej w 3. sekundzie ruchu do drogi przebytej w 1. sekundzie ruchu wynosi:',
      options: ['$3 : 1$', '$5 : 1$', '$9 : 1$', '$6 : 1$'],
      correct: 1,
      explanation: 'Drogi w kolejnych sekundach ($v_0=0$) mają się jak $1 : 3 : 5 : 7$, więc w 3. sekundzie ciało przebywa 5 razy dłuższą drogę niż w 1. sekundzie.',
      whyWrong: {
        2: '$9 : 1$ to stosunek dróg całkowitych po $3\\text{ s}$ i po $1\\text{ s}$, a nie drogi w samej 3. sekundzie.',
      },
    },
    {
      id: 'pq2-3',
      q: 'W ruchu jednostajnym po okręgu dwukrotne zwiększenie prędkości liniowej $v$ przy stałym promieniu $r$ powoduje, że przyspieszenie dośrodkowe:',
      options: ['zmaleje dwukrotnie', 'wzrośnie dwukrotnie', 'wzrośnie czterokrotnie', 'nie zmieni się'],
      correct: 2,
      explanation: 'Ze wzoru $a_d = \\frac{v^2}{r}$ przyspieszenie dośrodkowe jest proporcjonalne do kwadratu prędkości ($2^2 = 4$).',
    },
    {
      id: 'pq2-4',
      q: 'Biegacz przebiegł pełne okrążenie stadionu o długości $400\\text{ m}$ w czasie $50\\text{ s}$ i zatrzymał się w punkcie startu. Jego średnia prędkość wektorowa wynosi:',
      options: ['$8\\text{ m/s}$', '$4\\text{ m/s}$', '$0\\text{ m/s}$', '$16\\text{ m/s}$'],
      correct: 2,
      explanation: 'Przemieszczenie $\\Delta\\vec{r} = \\vec{0}$, ponieważ punkt końcowy pokrywa się ze startowym. Średnia szybkość wynosi $8\\text{ m/s}$, ale średnia prędkość wektorowa wynosi $0\\text{ m/s}$.',
    },
    {
      id: 'pq2-5',
      q: 'Punkt na brzegu karuzeli o promieniu $r = 2{,}0\\text{ m}$ rusza ze spoczynku ze stałym przyspieszeniem kątowym $\\varepsilon = 1{,}5\\,\\text{rad/s}^2$. Ile wynosi wartość jego przyspieszenia całkowitego w chwili $t = 1{,}0\\text{ s}$?',
      options: ['$3{,}0\\,\\text{m/s}^2$', '$4{,}5\\,\\text{m/s}^2$', '$\\sqrt{29{,}25}\\,\\text{m/s}^2 \\approx 5{,}4\\,\\text{m/s}^2$', '$7{,}5\\,\\text{m/s}^2$'],
      correct: 2,
      explanation: 'Przyspieszenie styczne wynosi $a_{\\text{st}} = \\varepsilon r = 1{,}5 \\cdot 2{,}0 = 3{,}0\\,\\text{m/s}^2$. Po czasie $t = 1{,}0\\text{ s}$ prędkość kątowa to $\\omega = \\varepsilon t = 1{,}5\\,\\text{rad/s}$, więc $a_d = \\omega^2 r = 2{,}25 \\cdot 2{,}0 = 4{,}5\\,\\text{m/s}^2$. Przyspieszenie całkowite: $a = \\sqrt{a_d^2 + a_{\\text{st}}^2} = \\sqrt{4{,}5^2 + 3{,}0^2} = \\sqrt{29{,}25} \\approx 5{,}4\\,\\text{m/s}^2$.',
      examTip: 'W ruchu niejednostajnym po okręgu nie wolno dodawać $a_d$ i $a_{\\text{st}}$ algebraicznie — zawsze użyj twierdzenia Pitagorasa!',
    },
    {
      id: 'pq2-6',
      q: 'W ruchu niejednostajnym po okręgu wektor przyspieszenia całkowitego $\\vec{a}$ tworzy z wektorem prędkości $\\vec{v}$ kąt ostry ($< 90^\\circ$). Oznacza to, że ciało:',
      options: [
        'porusza się ze stałą wartością prędkości',
        'zwiększa wartość swojej prędkości (przyspiesza po okręgu)',
        'zmniejsza wartość swojej prędkości (hamuje po okręgu)',
        'porusza się po linii prostej',
      ],
      correct: 1,
      explanation: 'Kąt ostry między $\\vec{a}$ a $\\vec{v}$ oznacza, że składowa styczna $\\vec{a}_{\\text{st}}$ ma ten sam zwrot co prędkość $\\vec{v}$, więc wartość prędkości rośnie.',
    },
  ],
  examTasks: [],
};
