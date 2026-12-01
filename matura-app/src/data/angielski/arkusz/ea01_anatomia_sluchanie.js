export const ea01AnatomiaSluchanie = {
  id: 'enga-01',
  displayNum: 1,
  code: 'DZIAŁ 1',
  title: 'Anatomia Arkusza CKE PR i Strategie Słuchania',
  subtitle:
    'Struktura matury pisemnej (60 pkt / 150 min), zarządzanie czasem oraz dekodowanie pułapek w zadaniach ze słuchu (dobieranie, wielokrotny wybór, luki).',
  duration: '4–5 h',
  xp: 250,

  notes: [
    {
      id: 'ean1-1',
      title: 'Architektura arkusza CKE Formuła 2023 (60 pkt / 150 min)',
      badge: 'Mapa egzaminu',
      intro:
        'Arkusz matury rozszerzonej z języka angielskiego (Formuła 2023) to **150 minut** ciągłej pracy i **60 punktów** podzielonych na cztery bloki umiejętności. Dobra strategia czasowa pozwala uniknąć pośpiechu przy wypracowaniu za 13 punktów.',
      blocks: [
        {
          type: 'table',
          title: 'Budowa arkusza pisemnego CKE PR (Formuła 2023)',
          headers: ['Blok arkusza', 'Typowe zadania (poziom B2+/C1)', 'Punktacja', 'Zalecany czas'],
          rows: [
            [
              '1. Rozumienie ze słuchu',
              'Dobieranie (4–5 wypowiedzi), wielokrotny wybór (wywiad/dyskusja), uzupełnianie luk w notatce/streszczeniu',
              '15 pkt (25%)',
              'ok. 25 min (narzucone nagraniem)',
            ],
            [
              '2. Rozumienie tekstów pisanych',
              'Dobieranie zdań/akapitów do luk, dopasowywanie akapitów do pytań, wielokrotny wybór (2 dłuższe teksty)',
              '15 pkt (25%)',
              '35–40 min',
            ],
            [
              '3. Znajomość środków językowych',
              'Słowotwórstwo, transformacje ze słowem kluczem, tłumaczenia fragmentów, open cloze, gramatykalizacja, gapped sentences',
              '17 pkt (28%)',
              '30–35 min',
            ],
            [
              '4. Wypowiedź pisemna (200–250 słów)',
              'Wybór 1 z 2 tematów: rozprawka (za i przeciw / opinia), artykuł publicystyczny lub list formalny',
              '13 pkt (22%)',
              '45–50 min + 5 min korekta',
            ],
          ],
        },
        {
          type: 'prose',
          heading: 'Żelazny protokół 150 minut na sali egzaminacyjnej',
          paragraphs: [
            'Pierwsze 25 minut dyktuje nagranie — nie zostawiaj pustych miejsc i od razu przenoś pewne odpowiedzi na kartę lub zaznaczaj je wyraźnie w brudnopisie arkusza. Jeśli stracisz wątek w jednym podpunkcie słuchania, natychmiast przejdź wzrokiem do kolejnego pytania, aby jedno potknięcie nie wywołało efektu domina.',
            'Po zakończeniu nagrania warto najpierw wykonać **Środki językowe** (świeży umysł lepiej wyłapuje końcówki słowotwórcze i kolokacje) albo **Czytanie**, a na wypowiedź pisemną zostawić pełne **50 minut** bez patrzenia nerwowo na zegar. Ostatnie 5 minut przeznacz wyłącznie na przeniesienie odpowiedzi zamkniętych na kartę odpowiedzi i policzenie słów w wypracowaniu.',
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: Poziom B2+/C1 i brak „prostych” powtórzeń',
          items: [
            'W arkuszu rozszerzonym poprawna odpowiedź niemal nigdy nie powtarza dosłownie słów z nagrania czy tekstu — CKE systematycznie używa **synonimów, parafraz i zmian części mowy** (np. *reduce expenses* → *cut down on spending*).',
            'Zapisy w zadaniach otwartych (luki ze słuchu, środki językowe) muszą być w **100% poprawne ortograficznie i gramatycznie** — pojedyncza literówka albo brak końcówki `-s` / `-ed` zabiera cały punkt.',
          ],
        },
      ],
    },
    {
      id: 'ean1-2',
      title: 'Dobieranie i wielokrotny wybór w Rozumieniu ze słuchu',
      badge: 'Słuchanie • Strategie',
      intro:
        'Każde nagranie odtwarzane jest **dwukrotnie**. Kluczem do 15/15 punktów jest wykorzystanie ciszy przed pierwszym odsłuchem na predykcję treści i rozpoznanie mechanizmu dystraktorów.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Pułapka „Word Spotting”',
              desc: 'Usłyszane słowo kluczowe z opcji A często jest przynętą (dystraktorem), a nie odpowiedzią.',
              details: {
                summary: 'Mówiący wymienia 2–3 elementy z opcji, ale neguje lub odrzuca dwa z nich, wybierając trzeci.',
                bullets: [
                  'Przykład: w opcji jest *a coastal resort*, a w nagraniu: „I had originally booked a coastal resort, yet ultimately opted for a remote mountain cabin.”',
                  'Zawsze słuchaj **całego zdania i intencji** mówiącego, a nie pojedynczego rzeczownika.',
                ],
                essayUse: 'W zadaniu wielokrotnego wyboru odrzucaj opcje, które opierają się na wyrwanym z kontekstu słowie.',
              },
            },
            {
              term: 'Zwroty korygujące (Self-correction)',
              desc: 'Sygnały zmiany zdania: *actually, mind you, having said that, on second thoughts*.',
              details: {
                summary: 'W wywiadach i dialogach B2+/C1 pierwsza teza bardzo często bywa modyfikowana w kolejnym wersie.',
                bullets: [
                  '*To be honest, I used to think…*, *What really tipped the scales was…*, *Despite initial reservations…*.',
                  'Po takich sygnałach niemal zawsze pada właściwa odpowiedź CKE.',
                ],
                essayUse: 'Podczas pierwszego odsłuchu wyłapuj kierunek wypowiedzi, a podczas drugiego weryfikuj zwroty typu *however / nevertheless*.',
              },
            },
            {
              term: 'Pułapki negacji i zawężenia',
              desc: 'Wyrazy takie jak *hardly, barely, scarcely, seldom, reluctant, fail to, refrain from*.',
              details: {
                summary: 'Brak słowa *not* nie oznacza zdania twierdzącego! CKE uwielbia ukryte przeczenia.',
                bullets: [
                  '*She was anything but pleased* = była bardzo niezadowolona.',
                  '*Little did they realise* = zupełnie nie zdawali sobie sprawy.',
                  '*By no means* / *far from being* = w żadnym razie nie.',
                ],
                essayUse: 'Zwracaj szczególną uwagę na przysłówki półprzeczące — odwracają one sens opcji A/B/C/D.',
              },
            },
            {
              term: 'Pytania o cel, ton i nastawienie',
              desc: 'Rozróżnianie *criticism, scepticism, relief, indifference, enthusiasm*.',
              details: {
                summary: 'W pytaniach o stosunek mówiącego (attitude/purpose) decydują przymiotniki oceniające i intonacja.',
                bullets: [
                  '*Sceptical / doubtful* → *I take it with a pinch of salt, unconvincing, questionable*.',
                  '*Concerned / apprehensive* → *alarming, bound to backfire, worrying trend*.',
                  '*Indifferent / ambivalent* → *neither here nor there, couldn’t care less, mixed feelings*.',
                ],
                essayUse: 'Przed pierwszym odsłuchem podkreśl w pytaniu, czy CKE pyta o *main purpose*, *opinion of X*, czy *agreement between speakers*.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Technika 2 odsłuchów w zadaniu typu Matching (Dobieranie)',
          items: [
            'Przed nagraniem: przeczytaj wszystkie zdania (A–E lub A–F), zakreśl **różnicę** między zdaniami o podobnej tematyce i napisz nad nimi 1–2 angielskie synonimy, których spodziewasz się w audio.',
            '1. odsłuch: zaznaczaj ołówkiem nawet dwie opcje (np. `B/D`), nie blokuj się przy jednym mówcy.',
            '2. odsłuch: rozstrzygnij wątpliwości, skupiając się na puencie ostatniego zdania każdego mówcy i potwierdzeniu jedynej niepasującej opcji (dystraktora).',
          ],
        },
      ],
    },
    {
      id: 'ean1-3',
      title: 'Uzupełnianie luk w notatce/streszczeniu (Gap-fill ze słuchu)',
      badge: 'Słuchanie • Zadanie otwarte',
      intro:
        'Zadanie 3 w arkuszu PR polega na uzupełnieniu luk w streszczeniu lub notatce (zwykle **po angielsku**, zgodnie z limitem słów podanym w poleceniu, np. do 3 wyrazów). Tutaj liczy się precyzja gramatyczna i umiejętność przewidzenia części mowy.',
      blocks: [
        {
          type: 'prose',
          heading: 'Analiza przedodsłuchowa luki krok po kroku',
          paragraphs: [
            'Zanim lektor włączy nagranie, spójrz na wyrazy stojące bezpośrednio przed i po każdej luce. Określ: (1) **część mowy** (rzeczownik, czasownik w odpowiedniej formie, przymiotnik, liczebnik), (2) **liczbę** (pojedyncza czy mnoga — sprawdź przedimek `a/an` lub czasownik `is/are`), (3) **kolokację przyimkową** (np. jeśli po luce stoi `of` albo `to`, brakujące słowo musi z nim współgrać).',
            'CKE często formułuje streszczenie jako **parafrazę** nagrania. Czasami słowo wpisujesz dokładnie w formie usłyszanej, a czasami musisz dopasować jego formę do składni notatki (np. w nagraniu pada *„They decided to postpone the launch”*, a notatka brzmi *„Decision about ______ the launch”* → wpisujesz `postponing`).',
          ],
        },
        {
          type: 'table',
          title: 'Najczęstsze błędy odbierające punkty w zadaniu z lukami',
          headers: ['Typ błędu', 'Przykład błędny', 'Wersja punktowana CKE', 'Jak uniknąć błędu'],
          rows: [
            [
              'Błąd ortograficzny',
              '`enviroment`, `accomodation`, `goverment`',
              '`environment`, `accommodation`, `government`',
              'Sprawdź podwójne spółgłoski i nieme litery w czasie 5-minutowej rewizji.',
            ],
            [
              'Przekroczenie limitu słów',
              '4 słowa przy limicie „maks. 3 wyrazy”',
              'Zwięzła fraza nominalna mieszcząca się w limicie',
              'Licz każde słowo (przedimek i przyimek to osobne wyrazy!).',
            ],
            [
              'Powtórzenie słowa spoza luki',
              'Notatka: `take ______ in` → uczeń pisze `take part`',
              '`part` (bez powtarzania `take`)',
              'Przeczytaj całe zdanie z wpisaną odpowiedzią po zakończeniu nagrania.',
            ],
            [
              'Brak końcówki `-s` lub `-ed`',
              '`two researcher`, `was cancel`',
              '`two researchers`, `was cancelled`',
              'Weryfikuj zgodność gramatyczną z podmiotem i czasem zdania.',
            ],
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'eaf1-1',
      front: 'Być dalekim od czegoś / w żadnym razie nie (ukryta negacja CKE)',
      back: '**be anything but / far from being** (np. *His response was anything but reassuring* = nie była ani trochę uspokajająca).',
      hint: 'Bardzo częsty dystraktor w zadaniach ze słuchu B2+/C1.',
      category: 'negacja',
      speak: 'anything but',
    },
    {
      id: 'eaf1-2',
      front: 'Po namyśle / zmieniając zdanie (sygnał autokorekty w audio)',
      back: '**on second thoughts** (często wprowadza właściwą decyzję po odrzuceniu pierwszej opcji).',
      hint: 'Uważaj na ten zwrot tuż po wspomnieniu pierwszego pomysłu.',
      category: 'dyskurs',
      speak: 'on second thoughts',
    },
    {
      id: 'eaf1-3',
      front: 'Przeważyć szalę / ostatecznie zadecydować o czymś',
      back: '**tip the scales** (np. *What really tipped the scales was the location*).',
      hint: 'Idiom wskazujący główny powód decyzji.',
      category: 'idiom C1',
      speak: 'tip the scales',
    },
    {
      id: 'eaf1-4',
      front: 'Niechętny do zrobienia czegoś (parafraza *unwilling*)',
      back: '**reluctant to do something** (rzeczownik: *reluctance*).',
      hint: 'Często parafrazuje *refuse* lub *hesitate*.',
      category: 'słownictwo C1',
      speak: 'reluctant to do something',
    },
    {
      id: 'eaf1-5',
      front: 'Powstrzymać się od czegoś (formalna parafraza *avoid doing*)',
      back: '**refrain from doing something** (np. *Guests are asked to refrain from filming*).',
      hint: 'Łączy się z przyimkiem *from* + gerund.',
      category: 'słownictwo C1',
      speak: 'refrain from',
    },
    {
      id: 'eaf1-6',
      front: 'Podchodzić do czegoś z przymrużeniem oka / sceptycznie',
      back: '**take something with a pinch of salt**',
      hint: 'Wskazuje na postawę *sceptical / doubtful* w pytaniach o ton wypowiedzi.',
      category: 'idiom C1',
      speak: 'take something with a pinch of salt',
    },
    {
      id: 'eaf1-7',
      front: 'Przynieść odwrotny skutek / obrócić się przeciwko komuś',
      back: '**backfire** (np. *The marketing campaign is bound to backfire*).',
      hint: 'Sygnalizuje krytykę lub obawę mówiącego.',
      category: 'słownictwo C1',
      speak: 'backfire',
    },
    {
      id: 'eaf1-8',
      front: 'Zaledwie / ledwo (przysłówek półprzeczący)',
      back: '**barely / scarcely / hardly** (zmienia sens zdania na niemal przeczący; po inwersji bez *not*).',
      hint: 'Nigdy nie łącz z podwójnym przeczeniem w języku angielskim.',
      category: 'negacja',
      speak: 'scarcely',
    },
    {
      id: 'eaf1-9',
      front: 'Mimo początkowych zastrzeżeń / wątpliwości',
      back: '**despite initial reservations**',
      hint: 'Typowa konstrukcja kontrastowa w wywiadach maturalnych.',
      category: 'dyskurs',
      speak: 'despite initial reservations',
    },
    {
      id: 'eaf1-10',
      front: 'Ograniczyć wydatki (parafraza *reduce spending*)',
      back: '**cut down on expenses / curb expenditure**',
      hint: 'Klasyczna parafraza z phrasal verbem na poziomie B2+/C1.',
      category: 'parafraza',
      speak: 'cut down on expenses',
    },
    {
      id: 'eaf1-11',
      front: 'Niepewny / mający mieszane uczucia (opis postawy mówiącego)',
      back: '**ambivalent about something**',
      hint: 'Często pojawia się w opcjach A–D w pytaniach o nastawienie autora.',
      category: 'nastawienie',
      speak: 'ambivalent about',
    },
    {
      id: 'eaf1-12',
      front: 'Przejść do rzeczy / bez ogródek (zwrot porządkujący)',
      back: '**get straight to the point / not mince one’s words**',
      hint: 'Pomaga określić styl lub intencję rozmówcy.',
      category: 'idiom C1',
      speak: 'get straight to the point',
    },
  ],

  quiz: [
    {
      id: 'eaq1-1',
      q: 'Ile trwa pisemny egzamin maturalny z języka angielskiego na poziomie rozszerzonym (CKE Formuła 2023) i ile punktów można zdobyć łącznie?',
      options: [
        '120 minut i 50 punktów',
        '150 minut i 60 punktów',
        '180 minut i 60 punktów',
        '150 minut i 50 punktów',
      ],
      correct: 1,
      explanation: 'Matura rozszerzona z języka angielskiego w Formule 2023 trwa dokładnie 150 minut, a maksymalny wynik arkusza to 60 punktów.',
      whyWrong: {
        0: '120 minut trwa egzamin na poziomie podstawowym.',
        2: '180 minut to czas trwania niektórych innych przedmiotów (np. fizyki czy matematyki PR), nie języka angielskiego.',
        3: 'Maksymalna liczba punktów w arkuszu PR wynosi 60 (15 + 15 + 17 + 13), a nie 50.',
      },
      examTip: 'Wypowiedź pisemna (13 pkt) stanowi niemal 22% całego wyniku — zarezerwuj na nią pełne 45–50 minut.',
    },
    {
      id: 'eaq1-2',
      q: 'W nagraniu pada zdanie: *„I had set my heart on the architectural tour, yet on second thoughts, it seemed far too strenuous for a single afternoon.”* Jaki błąd popełnia zdający, który wybiera opcję „architectural tour”?',
      options: [
        'Myli stronę czynną z bierną',
        'Ulega pułapce *word spotting* i ignoruje sygnał autokorekty *yet on second thoughts*',
        'Nie rozumie czasu Past Perfect',
        'Błędnie interpretuje przyimek *for*',
      ],
      correct: 1,
      explanation: 'Zwrot *yet on second thoughts* sygnalizuje odrzucenie pierwszego planu (*architectural tour*). Słyszenie samego słowa kluczowego bez analizy kontrastu to klasyczny dystraktor CKE.',
      whyWrong: {
        0: 'W zdaniu nie występuje strona bierna.',
        2: 'Czas Past Perfect wyjaśnia jedynie wcześniejsze nastawienie mówiącego, ale istotą pułapki jest zmiana decyzji.',
        3: 'Przyimek *for* określa tu jedynie przedział czasu (*for a single afternoon*).',
      },
      examTip: 'Gdy w audio usłyszysz dokładne słowo z jednej z opcji A–D, zachowaj szczególną czujność — to często przynęta.',
    },
    {
      id: 'eaq1-3',
      q: 'Które z poniższych zdań z nagrania oznacza, że recenzent był **bardzo niezadowolony** z wystawy?',
      options: [
        'The exhibition was nothing short of breathtaking.',
        'The exhibition was anything but impressive.',
        'I had mixed feelings about the exhibition at first.',
        'The exhibition barely lacked originality.',
      ],
      correct: 1,
      explanation: 'Konstrukcja *anything but + przymiotnik* oznacza „wszystko, tylko nie… / w żadnym razie nie…”. Zatem *anything but impressive* = zupełnie nieimponująca.',
      whyWrong: {
        0: '*Nothing short of breathtaking* oznacza „wręcz zapierająca dech w piersiach” (bardzo wysoka ocena).',
        2: '*Mixed feelings* oznacza ocenę niejednoznaczną/mieszaną.',
        3: 'Zdanie *barely lacked originality* sugeruje, że wystawie niemal nie brakowało oryginalności.',
      },
      examTip: 'Odróżniaj *nothing short of* (wzmocnienie pozytywne lub negatywne: „ni mniej, ni więcej tylko…”) od *anything but* („zupełnie nie…”).',
    },
    {
      id: 'eaq1-4',
      q: 'W zadaniu na uzupełnianie luk ze słuchu instrukcja brzmi: *„Uzupełnij luki 3.1–3.4 w języku angielskim (maksymalnie 3 wyrazy w każdej luce)”*. Zdanie w arkuszu to: *„The museum failed to attract visitors due to ______.”* W audio słyszysz: *„Sadly, our advertising efforts were completely inadequate.”* Która odpowiedź jest najbezpieczniejsza?',
      options: [
        'poorly advertising efforts',
        'inadequate advertising',
        'because of inadequate advertising efforts',
        'completely inadequate advertising efforts',
      ],
      correct: 1,
      explanation: '*Inadequate advertising* mieści się w limicie 3 wyrazów (2 słowa) i poprawnie łączy się gramatycznie z *due to* (grupa rzeczownikowa).',
      whyWrong: {
        0: '*Poorly* jest przysłówkiem i nie opisuje rzeczownika *efforts*.',
        2: 'Powtarza spójnik przyczyny po *due to* i ma aż 5 wyrazów (przekroczony limit).',
        3: 'Ma 4 wyrazy, co przekracza limit maksymalnie 3 wyrazów.',
      },
      examTip: 'Zawsze wstawiaj swoją odpowiedź w całe zdanie z luki i policz dokładnie wyrazy przed oddaniem arkusza.',
    },
    {
      id: 'eaq1-5',
      q: 'Mówiący w wywiadzie stwierdza: *„While the initial findings appear promising, I’d take such bold projections with a pinch of salt until long-term trials conclude.”* Jaką postawę reprezentuje mówiący?',
      options: [
        'Enthusiasm',
        'Scepticism',
        'Indifference',
        'Regret',
      ],
      correct: 1,
      explanation: 'Idiom *take something with a pinch of salt* oznacza podchodzenie do czegoś z dystansem i rezerwą, czyli sceptycyzm.',
      whyWrong: {
        0: 'Entuzjazm wyklucza wyraźna rezerwa i warunek dalszych badań.',
        2: 'Mówiący nie jest obojętny — wyraża merytoryczną ostrożność.',
        3: 'Brak tu żalu za przeszłą decyzją.',
      },
      examTip: 'W pytaniach o *attitude* (nastawienie) szukaj przymiotników i idiomów sygnalizujących dystans (*questionable, unconvincing, with caution*).',
    },
    {
      id: 'eaq1-6',
      q: 'Jaki jest najlepszy sposób wykorzystania 30–45 sekund ciszy przed pierwszym odsłuchem zadania typu Dobieranie (Matching)?',
      options: [
        'Zamknąć oczy i całkowicie odpocząć przed nagraniem',
        'Przeczytać wszystkie zdania (A–E), podkreślić słowa różnicujące i przewidzieć ich synonimy po angielsku',
        'Przejść od razu do czytania tematu rozprawki na końcu arkusza',
        'Przepisać zdania A–E na margines',
      ],
      correct: 1,
      explanation: 'Aktywne przewidywanie synonimów sprawia, że podczas słuchania rozpoznajesz sens parafrazy natychmiast, zamiast tłumaczyć w głowie opcje A–E w trakcie trwania audio.',
      whyWrong: {
        0: 'Pasywne czekanie powoduje, że pierwsze 10 sekund nagrania mija na gorączkowym czytaniu opcji.',
        2: 'Rozpraszanie uwagi na pisanie przed startem słuchania zmniejsza koncentrację na pierwszych zdaniach nagrania.',
        3: 'Przepisywanie jest zbędną stratą czasu.',
      },
      examTip: 'Różnice między opcjami są kluczowe: jeśli dwie opcje mówią o finansach, podkreśl czasownik/rzeczownik odróżniający (np. *lack of funding* vs *unexpected profit*).',
    },
    {
      id: 'eaq1-7',
      q: 'W rozmowie radiowej kobieta mówi: *„Not only did the renovation exceed our budget, but the contractor also missed every single deadline.”* Mężczyzna odpowiada: *„Tell me about it — our experience with them was no different.”* Co wyraża mężczyzna?',
      options: [
        'Prosi kobietę o podanie szczegółów kosztorysu',
        'Całkowicie zgadza się z kobietą, dzieląc podobne negatywne doświadczenie',
        'Uważa, że kobieta przesadza i broni wykonawcy',
        'Twierdzi, że jego firma miała zupełnie inną ekipę',
      ],
      correct: 1,
      explanation: 'Kolokwialny zwrot *Tell me about it!* w kontekście narzekania oznacza mocne potwierdzenie („Coś o tym wiem! / Dokładnie!”), a *no different* to potwierdza.',
      whyWrong: {
        0: 'Zwrot *Tell me about it* nie jest tu dosłowną prośbą o opowiedzenie historii.',
        2: 'Wręcz przeciwnie — potwierdza tezę kobiety.',
        3: '*Experience with them* wskazuje na tego samego wykonawcę i taki sam rezultat.',
      },
      examTip: 'W dialogach CKE PR często pojawiają się krótkie reakcje idiomatyczne: *Tell me about it!* (zgoda), *You’re telling me!* (zgoda), *Speak for yourself!* (brak zgody).',
    },
    {
      id: 'eaq1-8',
      q: 'Która zasada przenoszenia odpowiedzi z brudnopisu arkusza na kartę odpowiedzi jest najbezpieczniejsza?',
      options: [
        'Zaznaczać odpowiedzi na karcie dopiero na 30 sekund przed końcem egzaminu',
        'Zostawić 5 minut pod koniec na spokojne przeniesienie i sprawdzenie numeracji zadań',
        'Wypełniać kartę tylko długopisem zmazywalnym',
        'Pomijać puste pola w zadaniach zamkniętych, przesuwając numerację w dół',
      ],
      correct: 1,
      explanation: 'Zaplanowane 5 minut pod koniec egzaminu minimalizuje ryzyko przesunięcia wiersza na karcie odpowiedzi.',
      whyWrong: {
        0: 'Pośpiech w ostatnich 30 sekundach to najczęstsza przyczyna przesunięcia krzyżyków o jeden wiersz.',
        2: 'Na maturze CKE obowiązuje wyłącznie czarny długopis lub pióro — tusz zmazywalny bywa nieczytelny dla skanera lub rozmazuje się.',
        3: 'Przesunięcie numeracji unieważnia wszystkie kolejne odpowiedzi.',
      },
      examTip: 'W zadaniach zamkniętych nigdy nie zostawiaj pustego pola — jeśli nie masz pewności, wyeliminuj 2 ewidentnie błędne opcje i wybierz najbardziej logiczną z pozostałych.',
    },
  ],

  examTasks: [
    {
      id: 'cke-enga-01-1',
      topicId: 'ean1-2',
      year: 2024,
      source: 'CKE PR • Formuła 2023 (Rozumienie ze słuchu — parafraza)',
      title: 'Dekodowanie ukrytej negacji i autokorekty w dialogu',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przeanalizuj fragment transkrypcji z zadania wielokrotnego wyboru CKE PR:\n\n*Interviewer: „So the public backlash forced the council to scrap the pedestrianisation scheme?”*\n*Guest: „Well, the local press certainly made it look like a done deal. Yet, truth be told, the committee was reluctant to bow to pressure, and the proposal is merely undergoing minor revisions rather than being shelved.”*\n\nWpisz **jedno angielskie słowo** (czasownik lub rzeczownik z tekstu bądź jego synonim B2+/C1), które w pytaniu opisuje rzeczywisty status projektu — czy projekt został *cancelled* czy *modified*?',
      inputLabel: 'Wpisz jedno słowo (cancelled lub modified):',
      placeholder: 'np. modified',
      expectedText: ['modified', 'revised', 'amended'],
      officialAnswer: 'modified (lub revised)',
      hint: 'Zwróć uwagę na opozycję *undergoing minor revisions rather than being shelved* (*shelve* = odłożyć na półkę / anulować).',
      solutionSteps: [
        'Dziennikarz sugeruje anulowanie (*scrap the scheme*), co stanowi przynętę.',
        'Gość używa zwrotu korygującego *Yet, truth be told...* i zaprzecza uległości (*reluctant to bow to pressure*).',
        'Faktyczny status oddaje fraza *undergoing minor revisions rather than being shelved*, co oznacza, że projekt jest jedynie modyfikowany (`modified` / `revised`).',
      ],
      ckeKey: [
        '1 pkt — poprawne rozpoznanie sensu wypowiedzi (`modified` / `revised` / `amended`).',
        '0 pkt — ulegnięcie dystraktorowi (*cancelled* / *scrapped*).',
      ],
    },
    {
      id: 'cke-enga-01-2',
      topicId: 'ean1-3',
      year: 2025,
      source: 'CKE PR • Formuła 2023 (Gap-fill ze słuchu — symulacja)',
      title: 'Uzupełnienie notatki ze słuchu z limitem słów',
      maxPoints: 1,
      difficulty: 'wysoki',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Wysłuchujesz (w formie transkrypcji) wykładu popularnonaukowego:\n*„Contrary to popular belief, the steep decline in urban bee populations was not primarily triggered by mobile phone masts. Instead, researchers point to a severe shortage of diverse wildflowers across manicured city parks.”*\n\nUzupełnij lukę w notatce (maksymalnie **2 słowa**):\n*Main cause of the decline in urban bees: a lack of ______.*',
      inputLabel: 'Uzupełnienie luki (maks. 2 słowa):',
      placeholder: 'Wpisz brakujące 1–2 słowa...',
      expectedText: ['diverse wildflowers', 'wildflowers', 'wild flowers', 'diverse wild flowers'],
      officialAnswer: 'diverse wildflowers',
      hint: 'W notatce słowo *shortage* zostało już sparafrazowane jako *a lack of*. Nie powtarzaj słowa *shortage*!',
      solutionSteps: [
        'Pierwsze zdanie to dystraktor (*Contrary to popular belief... not primarily triggered by mobile phone masts*).',
        'Sygnał *Instead* wprowadza właściwą przyczynę: *a severe shortage of diverse wildflowers*.',
        'Ponieważ przed luką jest już *a lack of*, wpisujemy dokładnie dopełnienie spełniające limit 2 wyrazów: `diverse wildflowers`.',
      ],
      ckeKey: [
        '1 pkt — wpisanie `diverse wildflowers` (lub `wildflowers`), poprawne pod względem gramatycznym, ortograficznym i mieszczące się w limicie wyrazów.',
        '0 pkt — wpisanie `mobile phone masts`, powtórzenie `shortage of` lub błąd ortograficzny.',
      ],
    },
    {
      id: 'cke-enga-01-3',
      topicId: 'ean1-1',
      year: 2023,
      source: 'CKE PR • Formuła 2023 (Zarządzanie strukturą arkusza)',
      title: 'Kalkulacja progów i struktury arkusza pisemnego PR',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Na maturze rozszerzonej z języka angielskiego (Formuła 2023) uczeń zdobył komplet punktów z Rozumienia ze słuchu (15 pkt), 12 pkt z Czytania, 14 pkt ze Środków językowych oraz 11 pkt za Wypowiedź pisemną. Ile punktów zdobył łącznie i jaka jest maksymalna pula punktów całego arkusza? Wpisz wynik w formacie `X/Y` (np. `40/60`).',
      inputLabel: 'Wynik w formacie X/Y:',
      placeholder: 'np. 52/60',
      expectedText: ['52/60', '52 / 60'],
      officialAnswer: '52/60',
      hint: 'Zsumuj 15 + 12 + 14 + 11 oraz porównaj z łączną pulą punktów arkusza PR.',
      solutionSteps: [
        'Suma punktów ucznia: 15 + 12 + 14 + 11 = 52 pkt.',
        'Maksymalna liczba punktów w całym arkuszu pisemnym CKE PR (Formuła 2023): 15 + 15 + 17 + 13 = 60 pkt.',
        'Łączny wynik to `52/60` (ok. 87%).',
      ],
      ckeKey: [
        '1 pkt — poprawne podanie sumy `52/60`.',
        '0 pkt — błąd rachunkowy lub błędna maksymalna liczba punktów arkusza.',
      ],
    },
  ],

  exam: {
    title: 'SPRAWDZIAN DZIAŁU 1: Anatomia Arkusza i Słuchanie PR',
    tabLabel: 'Sprawdzian',
    badge: 'SPRAWDZIAN NA CZAS • 5 ZADAŃ / 15 MIN',
    description:
      'Zweryfikuj znajomość architektury arkusza CKE Formuła 2023 (60 pkt / 150 min) oraz umiejętność wykrywania dystraktorów, ukrytych negacji i parafraz w zadaniach ze słuchu.',
    headerHint: 'Czas: 15 minut • 5 zadań CKE PR (cel: min. 4/5 pkt).',
    timeLimitMin: 15,
    tasks: [
      {
        id: 'ex-enga-01-1',
        title: 'Punktacja bloku Wypowiedź pisemna',
        maxPoints: 1,
        prompt:
          'Ile punktów maksymalnie można zdobyć za zadanie z Wypowiedzi pisemnej (200–250 słów) na maturze rozszerzonej Formuła 2023?',
        options: ['10 pkt', '12 pkt', '13 pkt', '15 pkt'],
        correct: 2,
        officialAnswer: 'C — 13 pkt (5 + 2 + 3 + 3)',
        shortExplanation:
          'W Formule 2023 wypracowanie na poziomie rozszerzonym oceniane jest w 4 kryteriach: zgodność z poleceniem (5), spójność i logika (2), zakres (3) i poprawność (3), co daje 13 pkt.',
      },
      {
        id: 'ex-enga-01-2',
        title: 'Rozpoznawanie ukrytej negacji',
        maxPoints: 1,
        prompt:
          'W nagraniu prelegent mówi: *„Far from being a breakthrough, the new battery design barely outperforms its predecessor.”* Co wynika z tej wypowiedzi?',
        options: [
          'Nowa bateria jest przełomowa i znacznie wydajniejsza od poprzedniej.',
          'Nowa bateria nie jest żadnym przełomem i jest niemal tak samo wydajna jak poprzednia.',
          'Poprzedni model baterii całkowicie przestał działać.',
          'Nowa bateria przewyższa poprzedniczkę o ponad połowę.',
        ],
        correct: 1,
        officialAnswer: 'B — Nie jest przełomem i ledwo przewyższa poprzedniczkę',
        shortExplanation:
          '*Far from being* neguje bycie przełomem, a *barely outperforms* oznacza „ledwo przewyższa”.',
      },
      {
        id: 'ex-enga-01-3',
        title: 'Sygnał autokorekty mówiącego',
        maxPoints: 1,
        prompt:
          'W rozmowie pada zdanie: *„I’d always assumed the course was overpriced, though having attended the taster session, I’m inclined to eat my words.”* Jaką opinię ma mówiący **obecnie**?',
        options: [
          'Nadal uważa, że kurs nie jest wart swojej ceny.',
          'Zmienił zdanie na pozytywne po lekcji próbnej.',
          'Zrezygnował z kursu z powodu wysokich kosztów.',
          'Uważa, że lekcja próbna była stratą czasu.',
        ],
        correct: 1,
        officialAnswer: 'B — Zmienił zdanie na pozytywne',
        shortExplanation:
          'Idiom *eat one’s words* oznacza przyznać się do błędu / wycofać wcześniejszy sceptycyzm po zweryfikowaniu faktów.',
      },
      {
        id: 'ex-enga-01-4',
        title: 'Parafraza w zadaniu Gap-fill',
        maxPoints: 1,
        prompt:
          'W nagraniu słyszysz: *„The festival organisers had no choice but to call off the open-air concert because of gale-force winds.”* Wpisz **jedno słowo** uzupełniające streszczenie: *The outdoor concert was ______ due to severe weather.*',
        expectedText: ['cancelled', 'canceled', 'called off'],
        officialAnswer: 'cancelled',
        shortExplanation:
          'Phrasal verb *call off* jest na poziomie B2+/C1 odpowiednikiem czasownika *cancel* (w stronie biernej: *was cancelled*).',
      },
      {
        id: 'ex-enga-01-5',
        title: 'Nastawienie mówiącego (Attitude)',
        maxPoints: 1,
        prompt:
          'Komentator mówi: *„While the government’s intentions are laudable, the proposed timetable is utterly unrealistic and bound to hit a brick wall.”* Jakie jest jego nastawienie do harmonogramu?',
        options: [
          'Bezwarunkowo entuzjastyczne',
          'Krytyczne i sceptyczne wobec wykonalności planu',
          'Całkowicie obojętne',
          'Pełne ulgi po ogłoszeniu zmian',
        ],
        correct: 1,
        officialAnswer: 'B — Krytyczne i sceptyczne wobec wykonalności planu',
        shortExplanation:
          'Mimo pochwały intencji (*laudable*), słowa *utterly unrealistic* i *hit a brick wall* wyrażają jednoznaczny sceptycyzm co do realizacji.',
      },
    ],
  },
};
