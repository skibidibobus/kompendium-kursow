export const eg09InwersjaCleftEmfaza = {
  id: 'engg-09',
  displayNum: 9,
  code: 'DZIAŁ 9',
  title: 'Inwersja stylistyczna, Cleft Sentences, Subjunctive i emfaza',
  subtitle:
    'Inwersja po przysłówkach przeczących (Never, Seldom, Not only, Little did, No sooner...than, Only after), It-cleft / Wh-cleft, emfatyczne do/did oraz Subjunctive (C1).',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn9-1',
      title: 'Inwersja stylistyczna: szyk pytający i opóźniona inwersja (Only after / Not until)',
      badge: 'Poziom C1 • Pewniak',
      intro:
        'Gdy zdanie zaczyna się od wyrażenia przeczącego lub ograniczającego (`Never, Seldom, Rarely, Little, Not only, No sooner, Hardly, Under no circumstances`), przestawiamy szyk na **pytający**: `operator + podmiot + czasownik główny`. To wizytówka arkuszy rozszerzonych CKE.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-eng-inversion-cleft',
          title: 'Rysunek 5. Inwersja Stylistyczna i Zdania Rozszczepione (Cleft Sentences — C1)',
          caption: 'Wzór inwersji, pułapka opóźnionej inwersji w drugiej części zdania oraz schematy It-cleft i Wh-cleft.',
        },
        {
          type: 'table',
          title: 'Najczęstsze wyzwalacze inwersji w transformacjach CKE PR',
          headers: ['Początek zdania', 'Obowiązkowy szyk / spójnik', 'Przykład C1'],
          rows: [
            [
              '`Never / Seldom / Rarely`',
              '`+ have/has/had/did + S + V`',
              '`Seldom have I witnessed such remarkable teamwork.`',
            ],
            [
              '`Not only ... but also`',
              'Inwersja w **pierwszej** części!',
              '`Not only did he miss the train, but he also lost his ticket.`',
            ],
            [
              '`Little + did / does + S + know/realise`',
              '= Nie miał pojęcia, że...',
              '`Little did they know that the bridge had collapsed.`',
            ],
            [
              '`No sooner ... THAN`',
              '`No sooner + had + S + V3 + THAN + Past Simple`',
              '`No sooner had we sat down than the lights went out.`',
            ],
            [
              '`Hardly / Scarcely / Barely ... WHEN`',
              '`Hardly + had + S + V3 + WHEN + Past Simple`',
              '`Hardly had she entered the room when her phone rang.`',
            ],
            [
              '`Under no circumstances / On no account / At no time`',
              '`+ modal/auxiliary + S + V` (bez `not`!)',
              '`Under no circumstances must you open this valve.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'KRYTYCZNA PUŁAPKA CKE: Opóźniona inwersja po Only after / Only when / Not until!',
          items: [
            'Po wyrażeniach **`Only after`**, **`Only when`**, **`Only if`**, **`Not until`** (gdy wprowadzają cały zwrot lub zdanie podrzędne) inwersja NIE zachodzi od razu po nich, lecz dopiero **w drugim (głównym) zdaniu**!',
            'Poprawnie: `Only after he had read the letter` [szyk zwykły!] `DID he understand the truth` [tu inwersja!].',
            'Wyjątek: po krótkim `Only then` lub `Only by + -ing` zdanie główne idzie od razu: `Only by practising daily will you master inversion.`',
          ],
        },
      ],
    },
    {
      id: 'egn9-2',
      title: 'Cleft Sentences (It-cleft, Wh-cleft) oraz emfatyczne do/does/did',
      badge: 'Emfaza C1',
      intro:
        'Zdania rozszczepione (*Cleft Sentences*) pozwalają wyeksponować kluczową informację w zdaniu (kto, kiedy, co dokładnie). Na CKE są one równie częste w transformacjach jak inwersja.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'It-Cleft: It is / was + X + that / who...',
              desc: 'Wyróżnia konkretną osobę, czas, miejsce lub powód.',
              details: {
                summary: 'Mimo liczby mnogiej wyróżnionego elementu zawsze zaczynamy od **`It is / It was`** (nigdy *They were*)!',
                bullets: [
                  '`It was Maria who suggested the new layout.`',
                  '`It was ONLY when I got home that I noticed the stain.` (nie *when I noticed* — po `It is/was + czas` stawiamy **`that`**!).',
                  '`It isn’t the cost that worries me, it’s the delay.`',
                ],
                essayUse: 'W CKE uważaj na `It was because of the rain that...` (po `because` dajemy `that`, nie `why`).',
              },
            },
            {
              term: 'Wh-Cleft: What + S + V + is / was...',
              desc: 'Wyróżnia czynność lub przedmiot („Tym, czego potrzebuję, jest...”).',
              details: {
                summary: 'Słowo `What` zbiera znaną część informacji, a po `is/was` pojawia się najważniejsza nowość.',
                bullets: [
                  '`What I really appreciate is your honesty.`',
                  '`What the team did was (to) redesign the whole interface.` (gdy wyróżniamy czasownik!)',
                  'Warianty C1: `All I want is...`, `The reason why... is (that)...`, `The person who... is...`.',
                ],
                essayUse: 'Znakomity sposób na podkreślenie tezy w rozprawce argumentacyjnej.',
              },
            },
            {
              term: 'Emfatyczne do / does / did + V1',
              desc: 'Mocne potwierdzenie lub zaprzeczenie zarzutom („naprawdę”, „przecież”).',
              details: {
                summary: 'W zdaniu twierdzącym wstawiamy `do / does / did` przed gołym bezokolicznikiem.',
                bullets: [
                  '`I didn’t finish the essay, but I did send the summary.`',
                  '`Do sit down and make yourself comfortable.` (ciepłe zaproszenie w trybie rozkazującym)',
                  '`She does look exhausted today!`',
                ],
                essayUse: 'W transformacjach może zastąpić słowo *really / actually / indeed*.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'egn9-3',
      title: 'Tryb łączący (Subjunctive) i „So / Neither / Nor” oraz „So + adj + that”',
      badge: 'Rejestr Formalny C1',
      intro:
        'W formalnej angielszczyźnie (szczególnie po czasownikach i przymiotnikach wyrażających zalecenie lub pilność) stosuje się bezosobowy tryb łączący (`Subjunctive`) oraz inwersję z `So` i `Such` na początku zdania.',
      blocks: [
        {
          type: 'prose',
          heading: 'Mandative Subjunctive (bez -s i bez „to”!) oraz So / Such na początku',
          paragraphs: [
            'Po czasownikach `insist, suggest, recommend, demand, propose, urge` oraz po zwrotach `It is essential / vital / imperative / crucial that...` w stylu formalnym C1 stawiamy **goły bezokolicznik (V1)** dla wszystkich osób (nawet `he/she/it`!) lub `should + V1`: `The board insisted that the director resign immediately.` (albo `should resign`, albo w przeczeniu `that he NOT be allowed...`).',
            'Inwersja z `So` i `Such` na początku zdania: `So loud was the explosion that all the windows rattled.` (= The explosion was so loud that...) oraz `Such was her determination that nothing could stop her.` (= Her determination was such that...).',
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Inwersja z „So / Neither / Nor” oraz „As”',
          items: [
            'Zgoda z twierdzeniem: `So + operator + podmiot` (`I passed.` — `So did I.`). Zgoda z przeczeniem: `Neither / Nor + operator + podmiot` (`I haven’t seen it.` — `Neither have I.`).',
            'Porównania formalne z `as`: `Cycling is healthy, as is swimming.` (tak samo jak pływanie — z inwersją `as + is + swimming`!).',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf9-1',
      front: 'Jak połączysz zdania w konstrukcji `No sooner` oraz `Hardly / Scarcely`?',
      back: '`No sooner + had + S + V3 ... THAN + Past Simple`, natomiast `Hardly / Scarcely + had + S + V3 ... WHEN + Past Simple`.',
      hint: 'Pary obowiązkowe: No sooner...THAN; Hardly...WHEN.',
      category: 'Inwersja',
      speak: 'No sooner had the plane landed than the passengers started applauding.',
    },
    {
      id: 'egf9-2',
      front: 'Gdzie następuje inwersja w zdaniach zaczynających się od `Not until...` lub `Only after...`?',
      back: '**W drugiej (głównej) części zdania**, nigdy bezpośrednio po `Not until` ani `Only after`: `Not until midnight did the noise stop.`',
      hint: 'Pierwsza część ma normalny szyk; inwersja jest w zdaniu nadrzędnym.',
      category: 'Opóźniona inwersja',
      speak: 'Only after checking the backup did we realise the file was safe.',
    },
    {
      id: 'egf9-3',
      front: 'Jak przetłumaczysz „Nie miała pojęcia, co ją czeka”, używając inwersji?',
      back: '`Little did she know what awaited her.` (`Little + did/does + podmiot + know/realise`).',
      hint: 'Słówko `Little` pełni tu rolę przeczącą (= wcale nie).',
      category: 'Inwersja',
      speak: 'Little did the hikers realise that a blizzard was approaching.',
    },
    {
      id: 'egf9-4',
      front: 'Jak brzmi inwersja w zdaniu z `Not only ... but also`?',
      back: 'Inwersja występuje w **pierwszej** części: `Not only did he arrive late, but he also forgot the slides.`',
      hint: 'Druga część po `but also` ma zwykły szyk.',
      category: 'Inwersja',
      speak: 'Not only does this app save time, but it also reduces errors.',
    },
    {
      id: 'egf9-5',
      front: 'Czy po `Under no circumstances` lub `On no account` możemy użyć słowa `not` lub `never`?',
      back: '**NIE!** Te wyrażenia są już przeczące, więc czasownik stoi w formie twierdzącej (z inwersją): `On no account should you touch this switch.`',
      hint: 'Podwójne przeczenie jest w języku angielskim błędem.',
      category: 'Inwersja',
      speak: 'Under no circumstances should confidential data be shared online.',
    },
    {
      id: 'egf9-6',
      front: 'Jak poprawnie podkreślisz czas lub miejsce w `It-cleft` (np. „To dopiero wczoraj dowiedziałem się prawdy”)?',
      back: '`It was only yesterday THAT I found out the truth.` (używamy **`that`**, a NIE *when*!).',
      hint: 'W `It-cleft` dla czasu, miejsca i powodu stawiamy `that`.',
      category: 'Cleft Sentences',
      speak: 'It was only after the lecture that I understood the formula.',
    },
    {
      id: 'egf9-7',
      front: 'Jak działa `Wh-cleft` z wyróżnieniem czasownika (np. „Jedyne, co zrobił, to przeprosił”)?',
      back: '`What he did was (to) apologise.` / `All he did was (to) apologise.`',
      hint: 'Po `was` można dać goły bezokolicznik lub `to + V1`.',
      category: 'Cleft Sentences',
      speak: 'What the team needs most right now is a clear action plan.',
    },
    {
      id: 'egf9-8',
      front: 'Czym jest `Subjunctive` w zdaniu `It is vital that every candidate submit / be present...`?',
      back: 'Formalnym trybem łączącym używającym **gołego bezokolicznika (`V1`)** bez `-s` w 3. osobie i bez `do` w przeczeniu (`not be`).',
      hint: 'Występuje po *vital, essential, insist, demand, recommend*.',
      category: 'Subjunctive',
      speak: 'The committee insisted that the report be submitted before noon.',
    },
    {
      id: 'egf9-9',
      front: 'Jak użyjesz `So` z przymiotnikiem na początku zdania dla uzyskania dramatyzmu?',
      back: '`So + przymiotnik/przysłówek + be/operator + podmiot + that...`: `So fierce was the storm that the ferry stayed in port.`',
      hint: 'Również z `Such`: `Such was the force of the wind that...`.',
      category: 'Inwersja z So/Such',
      speak: 'So convincing was her argument that everyone voted in favour.',
    },
    {
      id: 'egf9-10',
      front: 'Do czego służy emfatyczne `do / does / did` w zdaniu twierdzącym?',
      back: 'Wzmacnia prawdziwość lub kontrastuje z zarzutem: `I didn’t call, but I did send you a text.`',
      hint: 'Czasownik główny wraca po nim do formy podstawowej V1.',
      category: 'Emfaza',
      speak: 'Although he seems shy, he does have a brilliant sense of humour.',
    },
    {
      id: 'egf9-11',
      front: 'Kiedy po `Only` NIE stosujemy inwersji w głównym czasowniku?',
      back: 'Gdy `Only` określa sam **podmiot** zdania: `Only two students passed the mock test.` (tu brak inwersji!).',
      hint: '`Only` + podmiot = zwykły szyk; `Only + przysłówek/okolicznik` = inwersja.',
      category: 'Inwersja',
      speak: 'Only by working together can we solve this complex issue.',
    },
    {
      id: 'egf9-12',
      front: 'Jak wyrazisz zgodę z przeczącym zdaniem `“I have never been to Iceland”`?',
      back: '`Neither have I.` lub `Nor have I.` (inwersja bez drugiego *not*!).',
      hint: 'Operator dopasowany do czasu z pierwszego zdania.',
      category: 'So / Neither',
      speak: 'Neither have I, though I would love to visit Reykjavik one day.',
    },
  ],

  quiz: [
    {
      id: 'egq9-1',
      q: 'Uzupełnij: „No sooner _____ the exhibition than the alarm went off.”',
      options: [
        'we had entered / when',
        'had we entered / than',
        'we entered / than',
        'did we enter / when',
      ],
      correct: 1,
      explanation: '`No sooner` wymaga inwersji z Past Perfect (`had we entered`) oraz spójnika `than`.',
      examTip: 'Zapamiętaj skrót: **No sooner...THAN**, **Hardly...WHEN**.',
    },
    {
      id: 'egq9-2',
      q: 'Wybierz zdanie z POPRAWNĄ inwersją:',
      options: [
        'Not until did the manager arrive the meeting started.',
        'Not until the manager arrived did the meeting start.',
        'Not until did the manager arrive did the meeting start.',
        'Only after did she call I realised what had happened.',
      ],
      correct: 1,
      explanation: 'Po `Not until` i `Only after` pierwsza część ma normalny szyk (`the manager arrived`), a inwersja występuje w zdaniu głównym (`did the meeting start`).',
      examTip: 'Zawsze szukaj granicy między zdaniem podrzędnym a głównym!',
    },
    {
      id: 'egq9-3',
      q: 'Uzupełnij: „Little _____ that his casual remark would spark a nationwide debate.”',
      options: [
        'he suspected',
        'suspected he',
        'did he suspect',
        'didn’t he suspect',
      ],
      correct: 2,
      explanation: '`Little` na początku zdania oznacza „wcale nie” i wymusza inwersję z operatorem `did` (`did he suspect`, bez kolejnego przeczenia!).',
      examTip: 'Nigdy nie dodawaj `didn’t` po `Little` — `Little` samo w sobie jest przeczące.',
    },
    {
      id: 'egq9-4',
      q: 'Wybierz poprawne zdanie rozszczepione (It-cleft):',
      options: [
        'It was in 2018 when the museum opened its new wing.',
        'It was in 2018 that the museum opened its new wing.',
        'They were the volunteers who cleaned the beach.',
        'What did I need was a quiet place to study.',
      ],
      correct: 1,
      explanation: 'W `It-cleft` po wyróżnionym okoliczniku czasu (`in 2018`) używamy `that` (nie `when`). Ponadto zawsze zaczynamy od `It was` (nie *They were*), a `What-clause` ma szyk oznajmujący (*What I needed*).',
      examTip: 'Częsty test CKE: `It was [czas/miejsce] THAT...`.',
    },
    {
      id: 'egq9-5',
      q: 'Uzupełnij formalne zdanie w trybie Subjunctive: „The regulations require that every visitor _____ a badge at all times.”',
      options: [
        'wears',
        'wear',
        'to wear',
        'wearing',
      ],
      correct: 1,
      explanation: 'Po `require that...` w stylu formalnym C1 stosuje się `Subjunctive` — goły bezokolicznik `wear` (bez końcówki `-s` mimo 3. osoby *every visitor*!).',
      examTip: 'Poprawne byłoby również `should wear`, ale nie ma go wśród opcji.',
    },
    {
      id: 'egq9-6',
      q: 'Wybierz najlepsze uzupełnienie: „Under no circumstances _____ leave the laboratory unattended.”',
      options: [
        'you must',
        'mustn’t you',
        'are you to',
        'you are to',
      ],
      correct: 2,
      explanation: '`Under no circumstances` jest już przeczące (wyklucza `mustn’t`) i wymaga inwersji (`are you to`, nigdy `you must` / `you are`).',
      examTip: 'Sprawdź 2 rzeczy: inwersja + brak dodatkowego `not`.',
    },
    {
      id: 'egq9-7',
      q: 'Uzupełnij: „_____ was the popularity of the course that the university opened three extra groups.”',
      options: [
        'So',
        'Such',
        'Very',
        'Too',
      ],
      correct: 1,
      explanation: 'Mamy rzeczownik (`the popularity`), więc na początku zdania stawiamy `Such` (`Such was the popularity...`), a nie `So` (które łączy się z przymiotnikiem/przysłówkiem).',
      examTip: '`So + adj/adv + be` vs `Such + be + rzeczownik`.',
    },
    {
      id: 'egq9-8',
      q: 'Wybierz zdanie z poprawnym emfatycznym `did`:',
      options: [
        'I didn’t see Mark, though I did spoke to his sister.',
        'I didn’t see Mark, though I did speak to his sister.',
        'Did I spoke to his sister, I wouldn’t remember.',
        'He does looks much healthier since he started running.',
      ],
      correct: 1,
      explanation: 'Po emfatycznym `do / does / did` czasownik główny występuje zawsze w formie podstawowej (`speak`, nie `spoke` ani `looks`).',
      examTip: 'Zasada identyczna jak w pytaniach i przeczeniach: po `did/does` czasownik jest w V1.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-09-1',
      topicId: 'egn9-1',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: SOONER',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby zachowało sens zdania wyjściowego, używając słowa `SOONER`.\n\n**Zdanie wyjściowe:** As soon as the orchestra stopped playing, the audience burst into applause.\n**Słowo klucz:** `SOONER`\n\n**Uzupełnij lukę:** No ____________________________ playing than the audience burst into applause.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. sooner had the orchestra stopped',
      expectedText: [
        'sooner had the orchestra stopped',
        'sooner did the orchestra stop',
      ],
      officialAnswer: 'sooner had the orchestra stopped',
      hint: 'Zastosuj inwersję: `No sooner + had + podmiot + V3` (słowo `No` jest już przed luką, a `than` po luce).',
      solutionSteps: [
        'Przed luką jest `No`, więc zaczynamy od `sooner`.',
        'Wcześniejsza czynność w przeszłości otrzymuje inwersję Past Perfect: `had the orchestra stopped`.',
        'Wynik: `sooner had the orchestra stopped`.',
      ],
      ckeKey: [
        '1 pkt — `sooner had the orchestra stopped` (akceptowane także `sooner did the orchestra stop`).',
        '0 pkt — brak inwersji (`sooner the orchestra had stopped`).',
      ],
    },
    {
      id: 'cke-engg-09-2',
      topicId: 'egn9-1',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: CIRCUMSTANCES',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie z wykorzystaniem słowa klucza `CIRCUMSTANCES`.\n\n**Zdanie wyjściowe:** Students are not allowed to bring smartphones into the exam hall at all.\n**Słowo klucz:** `CIRCUMSTANCES`\n\n**Uzupełnij lukę:** Under ____________________________ bring smartphones into the exam hall.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. no circumstances are students allowed to',
      expectedText: [
        'no circumstances are students allowed to',
        'no circumstances may students',
        'no circumstances can students',
        'no circumstances should students',
        'no circumstances are students permitted to',
      ],
      officialAnswer: 'no circumstances are students allowed to',
      hint: 'Po `Under no circumstances` zastosuj inwersję (bez powtarzania `not`!), np. `are students allowed to` lub `may/can students`.',
      solutionSteps: [
        'Wyrażenie przeczące na początku: `Under no circumstances`.',
        'Przekształcamy `Students are not allowed to` w inwersję twierdzącą: `are students allowed to` (lub `may/can students`).',
      ],
      ckeKey: [
        '1 pkt — `no circumstances are students allowed to` / `no circumstances may/can/should students`.',
        '0 pkt — użycie `aren’t` (podwójne przeczenie) lub brak inwersji (`students are allowed`).',
      ],
    },
    {
      id: 'cke-engg-09-3',
      topicId: 'egn9-2',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: Wh-Cleft Sentence',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz fragment w nawiasie na język angielski, używając zdania rozszczepionego ze słowem `What`.\n\n**(Tym, co najbardziej zaskoczyło recenzentów, był)** the sudden twist in the final chapter.',
      inputLabel: 'Wpisz angielskie tłumaczenie:',
      placeholder: 'np. What surprised the reviewers most was',
      expectedText: [
        'What surprised the reviewers most was',
        'What most surprised the reviewers was',
        'What surprised reviewers the most was',
        'What surprised the reviewers the most was',
        'What surprised critics most was',
      ],
      officialAnswer: 'What surprised the reviewers most was',
      hint: 'Użyj schematu `What + czasownik + dopełnienie + was`: `What surprised the reviewers most was...`.',
      solutionSteps: [
        'Polskie „Tym, co...” w Wh-cleft to pojedyncze słowo `What`.',
        'Czas przeszły („zaskoczyło... był”): `What surprised the reviewers (the) most was`.',
      ],
      ckeKey: [
        '1 pkt — `What (most) surprised (the) reviewers (the most) was`.',
        '0 pkt — `That what surprised...` (błąd kalki z polskiego „to, co”!).',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 9: Inwersja, Cleft i Emfaza',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-09-1',
        title: 'Transformacja ze słowem LITTLE',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę używając słowa `LITTLE`:\nMaya had no idea that the scholarship committee was watching her presentation.\n____________________________ that the scholarship committee was watching her presentation.',
        roundingRule: 'Wpisz brakujący początek zdania.',
        expectedText: [
          'Little did Maya know',
          'Little did Maya realise',
          'Little did Maya realize',
        ],
        officialAnswer: 'Little did Maya know',
        shortExplanation:
          'Inwersja C1: `Little did + podmiot + know / realise` zastępuje `had no idea`.',
      },
      {
        id: 'ex-engg-09-2',
        title: 'Opóźniona inwersja po Only when',
        maxPoints: 1,
        prompt:
          'Wybierz poprawne dokończenie: „Only when the fog finally lifted _____ the mountain hut.”',
        options: [
          'the climbers spotted',
          'did the climbers spot',
          'were the climbers spotting',
          'had spotted the climbers',
        ],
        correct: 1,
        officialAnswer: 'did the climbers spot',
        shortExplanation:
          'Po `Only when + zdanie podrzędne` inwersja następuje w zdaniu głównym (`did the climbers spot`).',
      },
      {
        id: 'ex-engg-09-3',
        title: 'Tłumaczenie fragmentu: It-cleft',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie (użyj konstrukcji `It was...`):\n**(To właśnie dzięki Twojemu wsparciu)** I managed to complete the project ahead of schedule.',
        roundingRule: 'Wpisz brakujący początek zdania po angielsku.',
        expectedText: [
          'It was thanks to your support that',
          'It was because of your support that',
          'It was due to your support that',
        ],
        officialAnswer: 'It was thanks to your support that',
        shortExplanation:
          'Konstrukcja `It was + [wyróżniony element] + that` eksponuje przyczynę sukcesu.',
      },
      {
        id: 'ex-engg-09-4',
        title: 'Mandative Subjunctive',
        maxPoints: 1,
        prompt:
          'Wybierz najbardziej formalną i poprawną formę w stylu C1: „It is imperative that the new software _____ tested before Monday’s launch.”',
        options: [
          'is being',
          'be',
          'to be',
          'was',
        ],
        correct: 1,
        officialAnswer: 'be',
        shortExplanation:
          'Po `It is imperative that...` tryb łączący (`Subjunctive`) wymaga gołego bezokolicznika `be` (lub `should be`).',
      },
      {
        id: 'ex-engg-09-5',
        title: 'Transformacja ze słowem ONLY',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `ONLY`:\nHe broke his promise and also refused to apologise.\nNot ____________________________, but he also refused to apologise.',
        roundingRule: 'Wpisz brakujący fragment (pamiętaj o inwersji!).',
        expectedText: [
          'only did he break his promise',
        ],
        officialAnswer: 'only did he break his promise',
        shortExplanation:
          '`Not only` na początku zdania wymaga inwersji w pierwszej części: `Not only did he break his promise`.',
      },
    ],
  },
};
