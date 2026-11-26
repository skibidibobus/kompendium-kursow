export const phys06DrganiaFale = {
  id: 'phys-06',
  displayNum: 6,
  code: 'DZIAŁ 6',
  title: 'Drgania i Fale Mechaniczne z Akustyką',
  subtitle: 'Ruch harmoniczny prosty, wahadła, rezonans, interferencja, fale stojące i efekt Dopplera',
  duration: '12–14 h (Tygodnie 9–10)',
  xp: 260,
  notes: [
    {
      id: 'pn6-1',
      title: 'Kinematyka i dynamika ruchu harmonicznego',
      badge: 'Oscylator harmoniczny',
      intro:
        'Ruch harmoniczny powstaje wtedy, gdy siła wypadkowa jest proporcjonalna do wychylenia z położenia równowagi i skierowana zawsze w stronę tego położenia: $F = -kx$.',
      blocks: [
        {
          type: 'prose',
          heading: 'Równania $x(t), v(t), a(t)$ i zależności fazowe',
          paragraphs: [
            'Położenie w ruchu harmonicznym prostym opisuje funkcja: $x(t) = A\\sin(\\omega t + \\varphi_0)$ (lub z $\\cos$), gdzie $A$ to amplituda, a $\\omega = \\frac{2\\pi}{T} = 2\\pi f$ to częstość kołowa.',
            'Prędkość osiąga maksimum $v_{\\max} = \\omega A$ w położeniu równowagi ($x = 0$), a znika w punktach zwrotnych ($x = \\pm A$). Przyspieszenie spełnia równanie $a(t) = -\\omega^2 x(t)$, więc jest największe na końcach toru: $a_{\\max} = \\omega^2 A$.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-06-oscylator-wykresy',
          title: 'Rysunek 1. Wykresy x(t), v(t) i a(t) w ruchu harmonicznym',
          caption: 'Prędkość wyprzedza wychylenie w fazie o π/2, a przyspieszenie jest w przeciwfazie do wychylenia (a = −ω²x).',
        },
      ],
    },
    {
      id: 'pn6-2',
      title: 'Wahadła, energia drgań i rezonans',
      badge: 'Wahadło i energia',
      intro:
        'Okres drgań wahadła matematycznego nie zależy od masy ciężarka, a okres wahadła sprężynowego nie zależy od przyspieszenia grawitacyjnego $g$!',
      blocks: [
        {
          type: 'prose',
          heading: 'Okresy wahadeł, drgania tłumione i krzywa rezonansowa',
          paragraphs: [
            'Wahadło sprężynowe: $T = 2\\pi\\sqrt{\\frac{m}{k}}$ (takie samo na Ziemi i na Księżycu!). Jeśli ciężarek wisi pionowo w spoczynku, wydłuża sprężynę statycznie o $\\Delta l$ zgodnie z $mg = k\\Delta l \\Rightarrow \\frac{m}{k} = \\frac{\\Delta l}{g}$, skąd otrzymujemy bardzo przydatny związek okresu z wydłużeniem statycznym: **$T = 2\\pi\\sqrt{\\frac{\\Delta l}{g}}$**. Wahadło matematyczne (dla małych kątów): $T = 2\\pi\\sqrt{\\frac{l}{g}}$.',
            'Całkowita energia drgań nietłumionych jest stała: $E_c = \\frac{1}{2}kA^2 = \\frac{1}{2}mv_{\\max}^2 = \\frac{1}{2}m\\omega^2 A^2$. W rzeczywistych układach działają siły oporu — powstają **drgania tłumione**, w których amplituda stopniowo maleje w czasie (wykładniczo dla oporu proporcjonalnego do prędkości), a energia mechaniczna zamienia się w ciepło.',
            'Gdy na oscylator działa okresowa siła wymuszająca o częstotliwości $f_w$ zbliżonej do częstotliwości drgań własnych $f_0$, zachodzi **rezonans mechaniczny** (gwałtowny wzrost amplitudy). **Krzywa rezonansowa $A(f_w)$** zależy od tłumienia: dla **małego tłumienia** maksimum (pik) jest wysokie i wąskie (ostre) przy $f_w \\approx f_0$, natomiast dla **dużego tłumienia** pik jest znacznie niższy, szeroki i przesunięty w stronę mniejszych częstotliwości.',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-06-energia-drgan',
          title: 'Rysunek 2. Przemiany energii E_p(x) i E_k(x) w oscylatorze',
          caption: 'W położeniu równowagi cała energia jest kinetyczna; w punktach zwrotnych (±A) — wyłącznie potencjalna.',
        },
      ],
    },
    {
      id: 'pn6-3',
      title: 'Fale mechaniczne, interferencja i fale stojące',
      badge: 'Fale i struny',
      intro:
        'Fala przenosi energię, ale nie przenosi materii. Kluczowe wzory: $v = \\lambda f = \\frac{\\lambda}{T}$ (prędkość zależy od ośrodka, częstotliwość od źródła!).',
      blocks: [
        {
          type: 'prose',
          heading: 'Faza fali, interferencja i fale stojące (struny oraz piszczałki)',
          paragraphs: [
            '**Faza fali biegnącej** (Karta Wzorów CKE 2023!): równanie fali sinusoidalnej rozchodzącej się w stronę $+x$ ma postać $y(t, x) = A\\sin\\varphi(t, x)$, gdzie **faza fali** wynosi $\\varphi(t, x) = \\frac{2\\pi}{T}t - \\frac{2\\pi}{\\lambda}x + \\varphi_0$ (dla fali biegnącej w stronę $-x$ przed $\\frac{2\\pi}{\\lambda}x$ stoi znak $+$).',
            '**Interferencja dwóch fal spójnych** (Karta Wzorów CKE 2023!): decyduje różnica faz $\\Delta\\varphi = \\varphi_2 - \\varphi_1$. **Wzmocnienie** zachodzi, gdy $\\varphi_2 - \\varphi_1 = 2\\pi n$ ($n \\in \\mathbb{Z}$), a **wygaszenie**, gdy $\\varphi_2 - \\varphi_1 = 2\\pi\\left(n + \\frac{1}{2}\\right)$. Dla źródeł drgających w zgodnej fazie odpowiada to warunkowi na różnicę dróg: wzmocnienie dla $\\Delta r = n\\lambda$, wygaszenie dla $\\Delta r = \\left(n + \\frac{1}{2}\\right)\\lambda$.',
            '**Fala stojąca na strunie i w piszczałkach:** Odległość między sąsiednimi węzłami (lub strzałkami) to zawsze $\\frac{\\lambda}{2}$, a między węzłem a sąsiednią strzałką $\\frac{\\lambda}{4}$. Na **strunie** o długości $L$ (węzły na obu końcach) oraz w **piszczałce obustronnie otwartej** (strzałki na obu końcach) powstają wszystkie harmoniczne: $L = n\\frac{\\lambda_n}{2} \\Rightarrow f_n = n\\frac{v}{2L}$ ($n = 1, 2, 3, \\dots$). Natomiast w **piszczałce jednostronnie zamkniętej** (węzeł przy dnie, strzałka przy wylocie) powstają **wyłącznie nieparzyste harmoniczne**: $L = (2n - 1)\\frac{\\lambda_n}{4} \\Rightarrow f_n = (2n - 1)\\frac{v}{4L}$ ($f_1, 3f_1, 5f_1, \\dots$; ton podstawowy ma $\\lambda_1 = 4L$).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-06-fale-stojace',
          title: 'Rysunek 3. Kolejne harmoniczne fali stojącej na strunie (n = 1, 2, 3)',
          caption: 'Odległość między sąsiednimi węzłami wynosi λ/2; w piszczałce jednostronnie zamkniętej długość tonu podstawowego to λ₁ = 4L.',
        },
      ],
    },
    {
      id: 'pn6-4',
      title: 'Akustyka, natężenie fali i efekt Dopplera',
      badge: 'Dźwięk, światło i ruch źródła',
      intro:
        'Natężenie fali kulistej maleje z kwadratem odległości, a efekt Dopplera opisuje zmianę częstotliwości zarówno dla fal dźwiękowych w powietrzu, jak i dla światła z odległych galaktyk.',
      blocks: [
        {
          type: 'prose',
          heading: 'Natężenie fali, prędkość dźwięku w gazie i efekt Dopplera (Karta Wzorów CKE 2023)',
          paragraphs: [
            '**Natężenie fali i poziom natężenia dźwięku:** Natężenie fali to energia przenoszona w jednostce czasu przez jednostkę powierzchni prostopadłej do kierunku rozchodzenia się fali: **$I = \\frac{E_S}{S\\Delta t} = \\frac{P}{S}\\,[\\text{W/m}^2]$** (w Karcie Wzorów CKE 2023!). Natężenie fali jest proporcjonalne do **kwadratu amplitudy drgań** ($I \\propto A^2$, a także $I \\propto f^2$). Dla **fali kulistej** ze źródła punktowego bez tłumienia: **$I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}$** (skąd amplituda maleje jak $A \\propto \\frac{1}{r}$!). Poziom natężenia dźwięku w decybelach: $L = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)\\,[\\text{dB}]$, gdzie $I_0 = 10^{-12}\\text{ W/m}^2$ (próg słyszalności) — każdy 10-krotny wzrost $I$ daje $+10\\text{ dB}$.',
            '**Prędkość dźwięku w gazie doskonałym:** zależy od temperatury bezwzględnej $T$ (w kelwinach) i masy molowej gazu $\\mu$: **$v_d \\propto \\sqrt{\\frac{T}{\\mu}}$** (dokładniej $v_d = \\sqrt{\\frac{\\kappa RT}{\\mu}}$). W wyższej temperaturze oraz w lżejszych gazach (np. w helu) dźwięk rozchodzi się szybciej; w stałej temperaturze prędkość dźwięku w gazie doskonałym nie zależy od ciśnienia.',
            '**Efekt Dopplera dla dźwięku (dokładnie wg Karty Wzorów CKE 2023):** $f_{\\text{ob}} = f_{\\text{źr}} \\frac{v_d \\mp v_{\\text{ob}}}{v_d \\pm v_{\\text{źr}}}$, gdzie **górne znaki** ($-$ w liczniku, $+$ w mianowniku) odpowiadają **oddalaniu się** ($f_{\\text{ob}} < f_{\\text{źr}}$), a **dolne znaki** ($+$ w liczniku, $-$ w mianowniku) odpowiadają **zbliżaniu się** ($f_{\\text{ob}} > f_{\\text{źr}}$). Uwaga: dla dźwięku ma znaczenie, czy względem ośrodka porusza się źródło, czy obserwator!',
            '**Efekt Dopplera dla światła (fal elektromagnetycznych w próżni — Karta Wzorów CKE 2023):** $f_{\\text{ob}} = f_{\\text{źr}}\\sqrt{\\frac{c \\mp v_{\\text{źr}}}{c \\pm v_{\\text{źr}}}}$ (górne znaki — oddalanie, przesunięcie ku czerwieni *redshift*; dolne znaki — zbliżanie, przesunięcie ku fioletowi *blueshift*; tu liczy się wyłącznie prędkość względna). Dla małych prędkości ($v_{\\text{źr}} \\ll c$) stosujemy przybliżenie: $\\frac{\\Delta f}{f_{\\text{źr}}} \\approx \\mp\\frac{v_{\\text{źr}}}{c}$ oraz $\\frac{\\Delta\\lambda}{\\lambda_{\\text{źr}}} \\approx \\pm\\frac{v_{\\text{źr}}}{c}$ (dla oddalającej się galaktyki $\\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c} > 0$).',
          ],
        },
        {
          type: 'diagram',
          svgId: 'svg-06-doppler',
          title: 'Rysunek 4. Efekt Dopplera dla poruszającego się źródła',
          caption: 'Przed źródłem długość fali maleje (wyższa częstotliwość — dolne znaki w Karcie Wzorów), za źródłem rośnie (niższa częstotliwość — górne znaki).',
        },
      ],
    },
  ],
  flashcards: [
    { id: 'pf6-1', front: 'Co zmienia się, gdy fala dźwiękowa przechodzi z powietrza do wody: prędkość $v$, długość $\\lambda$ czy częstotliwość $f$?', back: 'Częstotliwość $f$ pozostaje STAŁA (zależy od źródła). Zmienia się prędkość $v$ (rośnie w wodzie) oraz długość fali $\\lambda = v/f$ (rośnie).', category: 'zjawisko' },
    { id: 'pf6-2', front: 'Jaka jest odległość między sąsiednim węzłem a strzałką fali stojącej?', back: '$\\frac{\\lambda}{4}$ (między dwoma węzłami jest $\\frac{\\lambda}{2}$).', category: 'wzor' },
    { id: 'pf6-3', front: 'O ile decybeli wzrośnie poziom natężenia dźwięku, jeśli natężenie $I$ wzrośnie $100$ razy?', back: 'O $+20\\text{ dB}$ ($10\\log_{10}(100) = 20\\text{ dB}$).', category: 'wzor' },
    { id: 'pf6-4', front: 'Jak zmieni się okres wahadła matematycznego po przeniesieniu na Księżyc ($g_K \\approx g_Z/6$)?', back: 'Wzrośnie $\\sqrt{6}$ razy (bo $T = 2\\pi\\sqrt{l/g}$).', category: 'zjawisko' },
    { id: 'pf6-5', front: 'Jak wyrazić okres drgań ciężarka na sprężynie przez jej wydłużenie statyczne $\\Delta l$?', back: '$T = 2\\pi\\sqrt{\\frac{\\Delta l}{g}}$ (bo w spoczynku $mg = k\\Delta l \\Rightarrow \\frac{m}{k} = \\frac{\\Delta l}{g}$).', category: 'wzor' },
    { id: 'pf6-6', front: 'Jak zmienia się natężenie $I$ oraz amplituda $A$ fali kulistej po trzykrotnym oddaleniu się od źródła?', back: 'Natężenie maleje $9$ razy ($I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}$), a amplituda maleje $3$ razy (bo $I \\propto A^2 \\Rightarrow A \\propto \\frac{1}{r}$).', category: 'prawo' },
    { id: 'pf6-7', front: 'Które harmoniczne powstają w piszczałce jednostronnie zamkniętej, a jakie jest wyrażenie na $f_n$?', back: 'Wyłącznie nieparzyste harmoniczne ($f_1, 3f_1, 5f_1, \\dots$): $f_n = (2n - 1)\\frac{v}{4L}$, gdzie $L = (2n - 1)\\frac{\\lambda_n}{4}$.', category: 'wzor' },
  ],
  quiz: [
    {
      id: 'pq6-1',
      q: 'Ciężarek o masie $m$ zawieszony na sprężynie wykonuje drgania o okresie $T = 2{,}0\\text{ s}$. Jaki będzie okres drgań, jeśli masę zwiększymy $4$ razy, a amplitudę $2$ razy?',
      options: ['$2{,}0\\text{ s}$', '$4{,}0\\text{ s}$', '$8{,}0\\text{ s}$', '$1{,}0\\text{ s}$'],
      correct: 1,
      explanation: 'Okres $T = 2\\pi\\sqrt{m/k}$ nie zależy od amplitudy, a od $\\sqrt{m}$. Czterokrotny wzrost masy daje $\\sqrt{4} = 2$-krotny wzrost okresu ($4{,}0\\text{ s}$).',
    },
    {
      id: 'pq6-2',
      q: 'Na strunie o długości $L = 0{,}60\\text{ m}$ powstała 3. harmoniczna fali stojącej (3 wybrzuszenia). Długość fali $\\lambda$ wynosi:',
      options: ['$0{,}20\\text{ m}$', '$0{,}40\\text{ m}$', '$0{,}60\\text{ m}$', '$1{,}20\\text{ m}$'],
      correct: 1,
      explanation: '3 wybrzuszenia to $3 \\cdot \\frac{\\lambda}{2} = L \\Rightarrow \\lambda = \\frac{2L}{3} = \\frac{1{,}20}{3} = 0{,}40\\text{ m}$.',
    },
    {
      id: 'pq6-3',
      q: 'Punktowe źródło emituje izotropową falę kulistą bez tłumienia w ośrodku. W odległości $r_1 = 2\\text{ m}$ od źródła amplituda fali wynosi $A_1$. W jakiej odległości $r_2$ od źródła natężenie fali jest $16$ razy mniejsze niż w punkcie $r_1$, i ile wynosi tam amplituda $A_2$?',
      options: [
        '$r_2 = 8\\text{ m}$, $A_2 = \\frac{1}{4}A_1$',
        '$r_2 = 8\\text{ m}$, $A_2 = \\frac{1}{16}A_1$',
        '$r_2 = 32\\text{ m}$, $A_2 = \\frac{1}{4}A_1$',
        '$r_2 = 4\\text{ m}$, $A_2 = \\frac{1}{2}A_1$',
      ],
      correct: 0,
      explanation: 'Dla fali kulistej $I \\propto \\frac{1}{r^2}$, więc $16$-krotny spadek natężenia odpowiada $4$-krotnemu wzrostowi odległości: $r_2 = 4 r_1 = 8\\text{ m}$. Ponieważ $I \\propto A^2$, amplituda maleje $\\sqrt{16} = 4$ razy: $A_2 = \\frac{1}{4}A_1$.',
      examTip: 'Zapamiętaj parę zależności dla fali kulistej: $I \\propto 1/r^2$ oraz $A \\propto 1/r$ (klasyczny motyw z CKE Maj 2025!).',
    },
    {
      id: 'pq6-4',
      q: 'Piszczałka jednostronnie zamknięta ma długość $L = 0{,}50\\text{ m}$, a prędkość dźwięku w powietrzu wynosi $v = 340\\text{ m/s}$. Częstotliwość tonu podstawowego ($f_1$) oraz kolejnej dopuszczalnej częstotliwości własnej wynoszą:',
      options: [
        '$340\\text{ Hz}$ oraz $680\\text{ Hz}$',
        '$170\\text{ Hz}$ oraz $340\\text{ Hz}$',
        '$170\\text{ Hz}$ oraz $510\\text{ Hz}$',
        '$85\\text{ Hz}$ oraz $255\\text{ Hz}$',
      ],
      correct: 2,
      explanation: 'W piszczałce jednostronnie zamkniętej dla tonu podstawowego $L = \\frac{\\lambda_1}{4} \\Rightarrow \\lambda_1 = 4L = 2{,}0\\text{ m}$, więc $f_1 = \\frac{v}{\\lambda_1} = \\frac{340}{2{,}0} = 170\\text{ Hz}$. Ponieważ powstają tylko nieparzyste harmoniczne, następną częstotliwością jest $3f_1 = 510\\text{ Hz}$.',
    },
  ],
  examTasks: [],
};
