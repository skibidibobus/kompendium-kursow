export const phys01Fundamenty = {
  id: 'phys-01',
  displayNum: 1,
  code: 'DZIAŁ 1',
  title: 'Fundamenty Matematyczne, Wektory i Wykresy',
  subtitle: 'Start od zera: jednostki SI, trygonometria, wektory, analiza wykresów i niepewności pomiarowe CKE',
  duration: '6–8 h (Tydzień 1)',
  xp: 220,
  notes: [
    {
      id: 'pn1-1',
      title: 'Układ SI, przedrostki i analiza wymiarowa',
      badge: 'Podstawa narzędziowa',
      intro:
        'Na maturze z fizyki ponad 20% błędów rachunkowych wynika ze złej zamiany jednostek. Zanim policzysz cokolwiek na liczbach, zawsze sprowadź dane do jednostek podstawowych układu SI.',
      blocks: [
        {
          type: 'prose',
          heading: '7 jednostek podstawowych SI i zamiana jednostek złożonych',
          paragraphs: [
            'Układ SI opiera się na dokładnie **7 jednostkach podstawowych**: metr ($\\text{m}$ — długość), kilogram ($\\text{kg}$ — masa), sekunda ($\\text{s}$ — czas), amper ($\\text{A}$ — natężenie prądu elektrycznego), kelwin ($\\text{K}$ — temperatura termodynamiczna), mol ($\\text{mol}$ — liczność materii) oraz **kandela ($\\text{cd}$ — światłość)**. Wszystkie inne jednostki (np. niuton $1\\text{ N} = 1\\,\\frac{\\text{kg}\\cdot\\text{m}}{\\text{s}^2}$, dżul $1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$, wat $1\\text{ W} = 1\\text{ J/s}$) są jednostkami pochodnymi i wynikają bezpośrednio ze wzorów.',
            'Złota zasada zamiany jednostek kwadratowych i sześciennych: jeśli $1\\text{ m} = 100\\text{ cm}$, to $1\\text{ m}^2 = (100\\text{ cm})^2 = 10^4\\text{ cm}^2$, a $1\\text{ m}^3 = (100\\text{ cm})^3 = 10^6\\text{ cm}^3$. Dlatego $1\\,\\frac{\\text{g}}{\\text{cm}^3} = 1000\\,\\frac{\\text{kg}}{\\text{m}^3}$.',
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Przedrostki CKE ($10^n$)',
              desc: 'piko ($10^{-12}$), nano ($10^{-9}$), mikro ($10^{-6}$), mili ($10^{-3}$), kilo ($10^3$), mega ($10^6$), giga ($10^9$)',
              details: {
                summary: 'W Karcie Wzorów CKE znajdziesz pełną tabelę przedrostków, ale poniższe musisz znać z pamięci.',
                bullets: [
                  '$1\\text{ nm} = 10^{-9}\\text{ m}$ (długości fal światła, rozmiary atomów)',
                  '$1\\,\\mu\\text{C} = 10^{-6}\\text{ C}$ (ładunki w elektrostatyce)',
                  '$1\\text{ MeV} = 10^6\\text{ eV} = 1{,}6\\cdot 10^{-13}\\text{ J}$ (fizyka jądrowa)',
                ],
                essayUse: 'Zawsze zapisuj wykładniki w notacji naukowej $a \\cdot 10^n$, zanim wklepiesz je do kalkulatora.',
              },
            },
            {
              term: 'Prędkość: $\\text{km/h} \\leftrightarrow \\text{m/s}$',
              desc: '$1\\,\\frac{\\text{m}}{\\text{s}} = 3{,}6\\,\\frac{\\text{km}}{\\text{h}}$ oraz $1\\,\\frac{\\text{km}}{\\text{h}} = \\frac{1}{3{,}6}\\,\\frac{\\text{m}}{\\text{s}}$',
              details: {
                summary: 'Dziel przez $3{,}6$, gdy zamieniasz $\\text{km/h} \\to \\text{m/s}$. Mnoż przez $3{,}6$ w drugą stronę.',
                bullets: [
                  '$36\\text{ km/h} = 10\\text{ m/s}$',
                  '$72\\text{ km/h} = 20\\text{ m/s}$',
                  '$108\\text{ km/h} = 30\\text{ m/s}$',
                ],
              },
            },
            {
              term: 'Analiza wymiarowa',
              desc: 'Sprawdzanie poprawności wyprowadzonego wzoru przez porównanie jednostek lewej i prawej strony.',
              details: {
                summary: 'Jeśli wyprowadziłeś wzór $v = \\sqrt{2gh}$, sprawdź jednostki: $\\sqrt{\\frac{\\text{m}}{\\text{s}^2} \\cdot \\text{m}} = \\sqrt{\\frac{\\text{m}^2}{\\text{s}^2}} = \\frac{\\text{m}}{\\text{s}}$. Zgadza się!',
                essayUse: 'Na maturze 10 sekund analizy wymiarowej potrafi uratować 3–4 punkty przed oddaniem błędnego wzoru.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: Liczba cyfr znaczących',
          items: [
            'Jeśli w zadaniu dane mają 2 lub 3 cyfry znaczące (np. $m = 2{,}0\\text{ kg}$, $g = 9{,}81\\text{ m/s}^2$), wynik końcowy podaj z dokładnością do **2 lub 3 cyfr znaczących**.',
            'Nie zaokrąglaj wyników pośrednich! Zapisuj na symbolach do samego końca i dopiero na końcu podstawiaj liczby.',
          ],
        },
      ],
    },
    {
      id: 'pn1-2',
      title: 'Przekształcanie wzorów i trygonometria maturalna',
      badge: 'Matematyka w fizyce',
      intro:
        'Fizyka na maturze polega na operowaniu symbolami. Wzory przekształcasz na literach, a trygonometria trójkąta prostokątnego pozwala rozłożyć każdą siłę i prędkość na składowe.',
      blocks: [
        {
          type: 'prose',
          heading: 'Trójkąt prostokątny i funkcje trygonometryczne',
          paragraphs: [
            'W trójkącie prostokątnym o przeciwprostokątnej $c$ oraz przyprostokątnych $a$ (naprzeciw kąta $\\alpha$) i $b$ (przy kącie $\\alpha$): $\\sin\\alpha = \\frac{a}{c}$, $\\cos\\alpha = \\frac{b}{c}$, $\\operatorname{tg}\\alpha = \\frac{a}{b} = \\frac{\\sin\\alpha}{\\cos\\alpha}$.',
            'Kluczowa zależność przy rozkładaniu wektorów: bok **przy kącie $\\alpha$** dostaje $\\cos\\alpha$ ($b = c\\cos\\alpha$), a bok **naprzeciw kąta $\\alpha$** dostaje $\\sin\\alpha$ ($a = c\\sin\\alpha$).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-01-rozklad-na-osie',
          title: 'Rysunek 1. Rozkład wektora na osie X i Y',
          caption: 'Składowa przy kącie α to F·cos α, a składowa prostopadła (naprzeciw kąta α) to F·sin α.',
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Przekształcanie wzorów krok po kroku',
          items: [
            'Przykład: wyznacz $r$ ze wzoru $v = \\sqrt{\\frac{GM}{r}}$. Podnieś obie strony do kwadratu: $v^2 = \\frac{GM}{r}$, a następnie zamień miejscami $v^2$ i $r$: $r = \\frac{GM}{v^2}$.',
            'Zasada proporcji: jeśli $y = \\frac{a \\cdot b^2}{c}$, to dwukrotny wzrost $b$ powoduje **czterokrotny** wzrost $y$, a dwukrotny wzrost $c$ powoduje **dwukrotny spadek** $y$.',
          ],
        },
      ],
    },
    {
      id: 'pn1-3',
      title: 'Działania na wektorach',
      badge: 'Klucz do mechaniki i pól',
      intro:
        'Prędkość, przyspieszenie, siła, pęd, natężenie pola elektrycznego i indukcja magnetyczna to wektory. Błąd w kierunku lub zwrocie przekreśla całe zadanie.',
      blocks: [
        {
          type: 'prose',
          heading: 'Dodawanie, odejmowanie i wartość wypadkowa',
          paragraphs: [
            'Dwa wektory $\\vec{a}$ i $\\vec{b}$ dodajemy metodą równoległoboku (zaczepione w jednym punkcie) lub wieloboku (koniec pierwszego z początkiem drugiego). Jeśli wektory są prostopadłe, wartość wypadkowej liczymy z twierdzenia Pitagorasa: $c = \\sqrt{a^2 + b^2}$.',
            'Odejmowanie wektorów jest kluczowe przy zmianie pędu lub prędkości: $\\Delta\\vec{v} = \\vec{v}_2 - \\vec{v}_1$. Wektor $\\Delta\\vec{v}$ rysujemy od grotu $\\vec{v}_1$ do grotu $\\vec{v}_2$!',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-01-wektory-skladanie',
          title: 'Rysunek 2. Dodawanie i odejmowanie wektorów',
          caption: 'Po lewej: reguła równoległoboku. Po prawej: zmiana wektora Δv = v₂ − v₁.',
        },
      ],
    },
    {
      id: 'pn1-4',
      title: 'Wykresy, nachylenie stycznej, pole i niepewności pomiarowe',
      badge: 'Zadania doświadczalne CKE',
      intro:
        'W każdym arkuszu maturalnym CKE pojawia się zadanie doświadczalne z tabelą pomiarów, wykresem, prostą dopasowania lub szacowaniem niepewności.',
      blocks: [
        {
          type: 'prose',
          heading: 'Co mówią nachylenie i pole pod wykresem?',
          paragraphs: [
            'Współczynnik kierunkowy prostej (lub stycznej do krzywej) to $a = \\frac{\\Delta y}{\\Delta x}$. Zawsze spójrz na jednostki osi: jeśli na osi pionowej jest $v\\,[\\text{m/s}]$, a na poziomej $t\\,[\\text{s}]$, to iloraz $\\frac{\\Delta v}{\\Delta t}$ ma jednostkę $\\text{m/s}^2$, czyli jest **przyspieszeniem**.',
            'Pole pod wykresem odpowiada iloczynowi osi $y \\cdot x$. Pole pod wykresem $v(t)$ daje przemieszczenie ($\\frac{\\text{m}}{\\text{s}}\\cdot\\text{s} = \\text{m}$), pole pod $F(x)$ daje pracę ($\\text{N}\\cdot\\text{m} = \\text{J}$), a pole pod $I(t)$ daje ładunek ($\\text{A}\\cdot\\text{s} = \\text{C}$).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-01-wykres-styczna-pole',
          title: 'Rysunek 3. Nachylenie wykresu oraz pole pod wykresem',
          caption: 'Jednostka ilorazu osi wskazuje sens fizyczny nachylenia; jednostka iloczynu osi wskazuje sens pola.',
        },
        {
          type: 'diagram',
          svgId: 'svg-01-niepewnosci-prosta',
          title: 'Rysunek 4. Prosta najlepszego dopasowania i prostokąty niepewności',
          caption: 'Prosta powinna przechodzić przez wszystkie prostokąty niepewności (lub jak najbliżej ich środków), nie łączymy punktów łamaną!',
        },
        {
          type: 'prose',
          heading: 'Metodologia doświadczalna CKE: niepewność typu B, skrajne proste i linearyzacja',
          paragraphs: [
            '**Niepewność typu B (przyrządowa):** wynika z dokładności przyrządu pomiarowego (działki elementarnej). Dla przyrządów cyfrowych przyjmujemy zazwyczaj $\\Delta x = 1$ działka elementarna (ostatnia cyfra wyświetlacza), a dla przyrządów ze skalą analogową (np. linijka) $\\Delta x = \\frac{1}{2}$ lub $1$ działka elementarna — na maturze CKE często wprost podaje wartość niepewności. Na wykresie wokół każdego punktu pomiarowego rysujemy **prostokąt niepewności** o szerokości $2\\Delta x$ i wysokości $2\\Delta y$ (lub sam pionowy/poziomy odcinek, gdy niepewność jednej ze zmiennych jest pomijalna).',
            '**Metoda skrajnych prostych:** aby oszacować niepewność współczynnika kierunkowego prostej $y = ax + b$, rysujemy dwie skrajne proste przechodzące przez prostokąty niepewności: o największym możliwym nachyleniu $a_{\\max}$ oraz o najmniejszym możliwym nachyleniu $a_{\\min}$. Wówczas niepewność współczynnika kierunkowego wynosi $\\Delta a = \\frac{a_{\\max} - a_{\\min}}{2}$ (a wartość najlepsza $a = \\frac{a_{\\max} + a_{\\min}}{2}$ lub odczytana z prostej najlepszego dopasowania).',
            '**Linearyzacja wykresów:** gdy teoria przewiduje zależność nieliniową, wprowadzamy nowe zmienne osi tak, aby otrzymać linię prostą $Y = aX + b$. Przykłady maturalne: dla wahadła $T = 2\\pi\\sqrt{l/g}$ rysujemy **$T^2(l)$** (nachylenie $a = \\frac{4\\pi^2}{g}$); dla ruchu ze spoczynku $s = \\frac{1}{2}at^2$ rysujemy **$s(t^2)$** (nachylenie $\\frac{1}{2}a$); dla równania soczewki $\\frac{1}{x} + \\frac{1}{y} = \\frac{1}{f}$ rysujemy **$\\frac{1}{y}$ od $\\frac{1}{x}$** (prosta o nachyleniu $-1$ przecinająca osie w $\\frac{1}{f}$); dla $v^2 = v_0^2 + 2as$ rysujemy **$v^2(s)$** (nachylenie $2a$, wyraz wolny $v_0^2$).',
            '**Propagacja niepewności i zapis wyniku $(x \\pm \\Delta x)$:** dla sumy i różnicy $z = x \\pm y$ dodajemy niepewności bezwzględne: $\\Delta z = \\Delta x + \\Delta y$. Dla iloczynu ($z = xy$) i ilorazu ($z = x/y$) dodajemy **niepewności względne**: $\\frac{\\Delta z}{z} = \\frac{\\Delta x}{x} + \\frac{\\Delta y}{y}$. Dla potęgi $z = x^n$ zachodzi $\\frac{\\Delta z}{z} = |n|\\frac{\\Delta x}{x}$ (ogólnie dla $z = c\\,x^p y^q$: $\\frac{\\Delta z}{z} = |p|\\frac{\\Delta x}{x} + |q|\\frac{\\Delta y}{y}$).',
          ],
        },
        {
          type: 'callout',
          variant: 'blue',
          title: 'Zasady CKE dla wykresów i zapisu wyniku $(x \\pm \\Delta x)$',
          items: [
            'Nigdy nie łącz punktów pomiarowych łamaną! Rysuj jedną gładką prostą lub krzywą dopasowania przechodzącą przez prostokąty niepewności.',
            'Do obliczenia współczynnika kierunkowego wybieraj **dwa punkty leżące na narysowanej prostej** możliwie daleko od siebie (nie z tabeli pomiarowej, chyba że leżą dokładnie na prostej).',
            'Niepewność wyniku $\\Delta x$ zaokrąglamy do **1 cyfry znaczącej** (w górę, np. $0{,}23 \\to 0{,}3$) lub **2 cyfr znaczących** (zwłaszcza gdy pierwszą cyfrą jest $1$ lub $2$), a sam wynik $x$ zaokrąglamy do **tej samej pozycji dziesiętnej** co niepewność, zapisując $(x \\pm \\Delta x)\\text{ [jedn.]}$.',
          ],
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf1-1', front: 'Jak zamienić prędkość z $\\text{km/h}$ na $\\text{m/s}$?', back: 'Podzielić przez $3{,}6$ (np. $72\\text{ km/h} = 20\\text{ m/s}$).', hint: '$1\\text{ km} = 1000\\text{ m}$, $1\\text{ h} = 3600\\text{ s}$', category: 'jednostka' },
    { id: 'pf1-2', front: 'Ile wynosi $1\\,\\text{g/cm}^3$ w jednostkach SI ($\\text{kg/m}^3$)?', back: '$1000\\,\\text{kg/m}^3$', hint: '$1\\text{ g} = 10^{-3}\\text{ kg}$, $1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$', category: 'jednostka' },
    { id: 'pf1-3', front: 'Co oznaczają przedrostki: nano ($\\text{n}$), mikro ($\\mu$), mili ($\\text{m}$)?', back: 'nano $= 10^{-9}$, mikro $= 10^{-6}$, mili $= 10^{-3}$', category: 'jednostka' },
    { id: 'pf1-4', front: 'Jak rozłożyć wektor $\\vec{F}$ pod kątem $\\alpha$ do osi $X$ na składowe $F_x$ i $F_y$?', back: '$F_x = F\\cos\\alpha$ (przy kącie) oraz $F_y = F\\sin\\alpha$ (naprzeciw kąta).', category: 'wzor' },
    { id: 'pf1-5', front: 'Jaka jest wartość sumy dwóch wektorów prostopadłych o długościach $3$ i $4$?', back: '$c = \\sqrt{3^2 + 4^2} = 5$', category: 'wzor' },
    { id: 'pf1-6', front: 'Jaką wielkość fizyczną reprezentuje pole pod wykresem $F(x)$?', back: 'Pracę $W$ (jednostka: $\\text{N}\\cdot\\text{m} = \\text{J}$).', category: 'wykres' },
    { id: 'pf1-7', front: 'Jaką wielkość fizyczną reprezentuje nachylenie stycznej do wykresu $v(t)$?', back: 'Przyspieszenie chwilowe $a = \\frac{\\Delta v}{\\Delta t}$ (jednostka: $\\text{m/s}^2$).', category: 'wykres' },
    { id: 'pf1-8', front: 'Jaką wielkość fizyczną reprezentuje pole pod wykresem $I(t)$?', back: 'Ładunek elektryczny $\\Delta q$ (jednostka: $\\text{A}\\cdot\\text{s} = \\text{C}$).', category: 'wykres' },
    { id: 'pf1-9', front: 'Czy prostą dopasowania na wykresie rysujemy łącząc kolejne punkty pomiarowe łamaną?', back: 'Nie! Rysujemy jedną prostą przechodzącą przez prostokąty niepewności tak, aby punkty rozkładały się równomiernie po obu jej stronach.', category: 'doswiadczenie' },
    { id: 'pf1-10', front: 'Jak zapisać wynik pomiaru $x = 9{,}814\\text{ m/s}^2$ z niepewnością $\\Delta x = 0{,}23\\text{ m/s}^2$?', back: '$x = (9{,}8 \\pm 0{,}3)\\text{ m/s}^2$ (przy zaokrągleniu w górę do 1 c.z.) lub $(9{,}81 \\pm 0{,}23)\\text{ m/s}^2$ — wynik i niepewność muszą mieć tę samą pozycję dziesiętną.', category: 'doswiadczenie' },
    { id: 'pf1-11', front: 'Jak wyznaczyć niepewność współczynnika kierunkowego metodą skrajnych prostych?', back: 'Rysujemy prostą maksymalnie stromą ($a_{\\max}$) i minimalnie stromą ($a_{\\min}$) przechodzące przez prostokąty niepewności, a następnie liczymy $\\Delta a = \\frac{a_{\\max} - a_{\\min}}{2}$.', category: 'doswiadczenie' },
    { id: 'pf1-12', front: 'Jak zlinearyzować zależność $T = 2\\pi\\sqrt{\\frac{l}{g}}$ oraz ile wynosi współczynnik kierunkowy otrzymanej prostej?', back: 'Podnosimy do kwadratu i rysujemy wykres $T^2(l)$. Współczynnik kierunkowy prostej wynosi $a = \\frac{4\\pi^2}{g}$.', category: 'wykres' },
    { id: 'pf1-13', front: 'Jak wyznaczyć niepewność względną dla wielkości złożonej $z = \\frac{x \\cdot y^2}{w}$?', back: 'Sumujemy niepewności względne z wagami równymi modułom wykładników: $\\frac{\\Delta z}{z} = \\frac{\\Delta x}{x} + 2\\frac{\\Delta y}{y} + \\frac{\\Delta w}{w}$.', category: 'doswiadczenie' },
  ],
  quiz: [
    {
      id: 'pq1-1',
      q: 'Gęstość cieczy wynosi $0{,}8\\,\\frac{\\text{g}}{\\text{cm}^3}$. Ile wynosi ta gęstość w jednostkach układu SI?',
      options: ['$80\\,\\frac{\\text{kg}}{\\text{m}^3}$', '$800\\,\\frac{\\text{kg}}{\\text{m}^3}$', '$8000\\,\\frac{\\text{kg}}{\\text{m}^3}$', '$0{,}0008\\,\\frac{\\text{kg}}{\\text{m}^3}$'],
      correct: 1,
      explanation: '$1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$, więc $0{,}8 \\cdot 1000 = 800\\,\\text{kg/m}^3$.',
      examTip: 'Gęstość wody to $1\\,\\text{g/cm}^3 = 1000\\,\\text{kg/m}^3$ — traktuj to jako punkt odniesienia.',
    },
    {
      id: 'pq1-2',
      q: 'Wektor siły o wartości $F = 20\\text{ N}$ tworzy z osią poziomą $X$ kąt $\\alpha = 30^\\circ$. Ile wynosi składowa $F_x$?',
      options: ['$10\\text{ N}$', '$10\\sqrt{3}\\text{ N}$', '$20\\text{ N}$', '$40\\text{ N}$'],
      correct: 1,
      explanation: 'Składowa leżąca przy kącie $30^\\circ$ to $F_x = F\\cos 30^\\circ = 20 \\cdot \\frac{\\sqrt{3}}{2} = 10\\sqrt{3}\\text{ N}$.',
      whyWrong: {
        0: '$10\\text{ N}$ to składowa pionowa $F_y = F\\sin 30^\\circ$.',
      },
    },
    {
      id: 'pq1-3',
      q: 'Samochód porusza się na wschód z prędkością $v_1 = 3\\text{ m/s}$, a po zakręcie na północ z prędkością $v_2 = 4\\text{ m/s}$. Ile wynosi wartość zmiany prędkości $|\\Delta\\vec{v}| = |\\vec{v}_2 - \\vec{v}_1|$?',
      options: ['$1\\text{ m/s}$', '$5\\text{ m/s}$', '$7\\text{ m/s}$', '$12\\text{ m/s}$'],
      correct: 1,
      explanation: 'Wektory $\\vec{v}_1$ i $\\vec{v}_2$ są prostopadłe, więc różnica $\\Delta\\vec{v}$ tworzy przeciwprostokątną trójkąta prostokątnego: $\\sqrt{3^2 + 4^2} = 5\\text{ m/s}$.',
    },
    {
      id: 'pq1-4',
      q: 'Wyznaczając współczynnik kierunkowy prostej najlepszego dopasowania na wykresie, należy wybrać:',
      options: [
        'pierwszy i ostatni punkt z tabeli pomiarowej',
        'dwa sąsiednie punkty z tabeli pomiarowej',
        'dwa punkty leżące na narysowanej prostej, możliwie daleko od siebie',
        'dowolny jeden punkt na wykresie i podzielić $y/x$',
      ],
      correct: 2,
      explanation: 'Prosta uśrednia błędy pomiarowe wszystkich punktów. Branie punktów z tabeli (zwłaszcza bliskich sobie) wprowadza duży błąd odczytu.',
      examTip: 'To jeden z najczęstszych wymogów w kluczu CKE do zadań z wykresem!',
    },
    {
      id: 'pq1-5',
      q: 'Ze wzoru $T = 2\\pi\\sqrt{\\frac{l}{g}}$ wyznaczono przyspieszenie $g$. Który zapis jest poprawny?',
      options: [
        '$g = \\frac{4\\pi^2 l}{T^2}$',
        '$g = \\frac{2\\pi l}{T^2}$',
        '$g = \\frac{4\\pi^2 T^2}{l}$',
        '$g = \\frac{l}{4\\pi^2 T^2}$',
      ],
      correct: 0,
      explanation: 'Podnosimy obie strony do kwadratu: $T^2 = 4\\pi^2 \\frac{l}{g}$, skąd $g = \\frac{4\\pi^2 l}{T^2}$. Sprawdzenie jednostek: $\\frac{\\text{m}}{\\text{s}^2}$ — zgadza się!',
    },
    {
      id: 'pq1-6',
      q: 'Aby zlinearyzować zależność drogi od czasu w ruchu jednostajnie przyspieszonym ze spoczynku ($s = \\frac{1}{2}at^2$), uczeń narysował wykres $s(t^2)$. Współczynnik kierunkowy otrzymanej prostej wynosi $2{,}5\\,\\frac{\\text{m}}{\\text{s}^2}$. Przyspieszenie ciała wynosi:',
      options: ['$1{,}25\\,\\frac{\\text{m}}{\\text{s}^2}$', '$2{,}5\\,\\frac{\\text{m}}{\\text{s}^2}$', '$5{,}0\\,\\frac{\\text{m}}{\\text{s}^2}$', '$6{,}25\\,\\frac{\\text{m}}{\\text{s}^2}$'],
      correct: 2,
      explanation: 'Na wykresie $s(t^2)$ zależność ma postać $Y = \\left(\\frac{1}{2}a\\right)X$, więc współczynnik kierunkowy wynosi $\\frac{1}{2}a = 2{,}5\\,\\text{m/s}^2 \\Rightarrow a = 5{,}0\\,\\text{m/s}^2$.',
      examTip: 'Zawsze porównuj wzór fizyczny z równaniem prostej $Y = kX + b$, żeby nie zgubić czynnika $\\frac{1}{2}$ lub $4\\pi^2$!',
    },
    {
      id: 'pq1-7',
      q: 'Metodą skrajnych prostych uczeń wyznaczył największe i najmniejsze dopuszczalne nachylenie prostej dopasowania: $a_{\\max} = 4{,}26\\,\\frac{\\text{s}^2}{\\text{m}}$ oraz $a_{\\min} = 3{,}86\\,\\frac{\\text{s}^2}{\\text{m}}$. Niepewność współczynnika kierunkowego $\\Delta a$ wynosi:',
      options: ['$0{,}40\\,\\frac{\\text{s}^2}{\\text{m}}$', '$0{,}20\\,\\frac{\\text{s}^2}{\\text{m}}$', '$0{,}10\\,\\frac{\\text{s}^2}{\\text{m}}$', '$4{,}06\\,\\frac{\\text{s}^2}{\\text{m}}$'],
      correct: 1,
      explanation: 'W metodzie skrajnych prostych $\\Delta a = \\frac{a_{\\max} - a_{\\min}}{2} = \\frac{4{,}26 - 3{,}86}{2} = 0{,}20\\,\\frac{\\text{s}^2}{\\text{m}}$.',
    },
  ],
  examTasks: [],
};
