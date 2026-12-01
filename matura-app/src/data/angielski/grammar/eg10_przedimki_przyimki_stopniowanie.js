export const eg10PrzedimkiPrzyimkiStopniowanie = {
  id: 'engg-10',
  displayNum: 10,
  code: 'DZIAŁ 10',
  title: 'Przedimki, policzalność, określniki, stopniowanie i Question Tags',
  subtitle:
    'Rzeczowniki niepoliczalne i pluralia tantum, przedimki a/an/the/zero, few vs a few, neither/either, stopniowanie (the more...the more) oraz przyimki zależne i Question Tags.',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn10-1',
      title: 'Policzalność, przedimki (a/an/the/zero) i określniki ilościowe',
      badge: 'CKE Klasyk',
      intro:
        'W zadaniach typu *Open Cloze* i *Gramatykalizacja* CKE uwielbia rzeczowniki, które po polsku są policzalne, a po angielsku **zawsze niepoliczalne**, oraz subtelne różnice między `few / a few` i `neither / either / both / none`.',
      blocks: [
        {
          type: 'table',
          title: 'Pułapki policzalności i liczby pojedynczej/mnogiej w CKE PR',
          headers: ['Kategoria', 'Przykłady angielskie', 'Jak liczyć / czasownik?'],
          rows: [
            [
              '**Zawsze niepoliczalne** (czasownik w lp., BEZ `a/an` i BEZ `-s`)',
              '`advice, information, news, furniture, luggage, baggage, equipment, research, knowledge, progress, accommodation, weather, traffic, money`',
              '`a piece of advice / information / furniture`, `much research`, `The news IS encouraging.`',
            ],
            [
              '**Zawsze w liczbie mnogiej** (`pluralia tantum`)',
              '`scissors, trousers, jeans, glasses, outskirts, belongings, savings, surroundings, congratulations`',
              '`Where ARE my glasses?` / `a pair of scissors`',
            ],
            [
              '**Rzeczowniki zbiorowe** (`collective`)',
              '`police, people, cattle` (zawsze lm.!) vs `team, staff, government, audience` (lp. lub lm. w BrE)',
              '`The police ARE investigating.` (NIGDY *is*!)',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'few / little vs a few / a little',
              desc: 'Z przedimkiem `a` = **trochę (pozytywnie, wystarczy)**; bez `a` = **mało, prawie wcale (negatywnie)**.',
              details: {
                summary: '`few / a few` łączą się z policzalną liczbą mnogą; `little / a little` z niepoliczalnymi.',
                bullets: [
                  '`We have a few eggs, so we can make pancakes.` (wystarczy)',
                  '`Few people know the real reason.` (= prawie nikt, brzmi jak przeczenie!).',
                  'W Question Tags po `few/little` dajemy **twierdzący** tag: `Little progress was made, was it?`',
                ],
                essayUse: 'W CKE Open Cloze sprawdź ton zdania (*luckily* → `a few`; *unfortunately* → `few`).',
              },
            },
            {
              term: 'Przedimki: a/an, the i przedimek zerowy',
              desc: '`the` dla instytucji w innym celu niż podstawowy, nazw geograficznych i unikatów.',
              details: {
                summary: '`go to school/hospital/prison` (jako uczeń/pacjent/więzień = zero) vs `go to THE school/hospital` (w odwiedziny/budynek).',
                bullets: [
                  'ZERO przedimka: posiłki (`have breakfast`), języki, sporty, uogólnienia (`Life is short`), większość państw i pojedyncze góry (*Mount Everest*).',
                  '`THE`: rzeki, morza, oceany, pasma górskie (*the Alps*), archipelagi, pustynie, kraje w lm. lub z *Republic/Kingdom* (*the UK, the Netherlands*), instrumenty muzyczne (*play the violin*).',
                  '`THE + przymiotnik` = grupa społeczna w liczbie mnogiej (`the elderly, the unemployed ARE...`).',
                ],
                essayUse: 'W transformacjach pamiętaj też o `a` w wykrzyknikach: `What a pity!`, `What terrible weather!` (niepoliczalne!).',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'egn10-2',
      title: 'Stopniowanie przymiotników i przysłówków + „the more... the more”',
      badge: 'Transformacje CKE',
      intro:
        'Poziom B2+/C1 wykracza poza zwykłe *taller than*. CKE sprawdza **wzmacnianie stopnia wyższego**, konstrukcję proporcjonalną **`the + stopień wyższy..., the + stopień wyższy...`** oraz dwukrotne lub trzykrotne porównania (`twice as ... as`).',
      blocks: [
        {
          type: 'table',
          title: 'Zaawansowane konstrukcje porównawcze',
          headers: ['Konstrukcja', 'Reguła i wzmacniacze', 'Przykład CKE'],
          rows: [
            [
              '**Wzmacnianie stopnia wyższego**',
              '`much / far / a lot / significantly / slightly + stopień wyższy` (NIGDY *very taller*!)',
              '`This solution is far more efficient than the previous one.`',
            ],
            [
              '**Im..., tym...** (`the + comp., the + comp.`)',
              'Obie części zaczynają się od **`the` + stopień wyższy**!',
              '`The sooner we set off, the better.` / `The more you practise, the more confident you feel.`',
            ],
            [
              '**Porównanie krotności**',
              '`twice / three times / half + as + przymiotnik + as` (NIE *twice bigger than* w standardzie CKE!)',
              '`This flat is twice as spacious as our old one.`',
            ],
            [
              '**Stopniowanie ciągłe**',
              '`more and more...` / `bigger and bigger`',
              '`Electric cars are becoming increasingly / more and more affordable.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: no longer / any longer oraz nothing like as...as',
          items: [
            '`no longer` stoi przed czasownikiem głównym (po `be`), a `not ... any longer / any more` na końcu zdania: `She no longer lives here` = `She doesn’t live here any longer.`',
            'Mocne zaprzeczenie równości: `nowhere near as ... as` / `nothing like as ... as` (= ani trochę tak... jak): `The sequel is nowhere near as good as the original.`',
          ],
        },
      ],
    },
    {
      id: 'egn10-3',
      title: 'Przyimki zależne (Dependent Prepositions), neither/either i Question Tags',
      badge: 'Open Cloze & Testy',
      intro:
        'Ostatnia grupa to mikro-pułapki, na których najłatwiej stracić punkt w zadaniach z lukami: **przyimki zależne po przymiotnikach i czasownikach**, zgodność orzeczenia z `neither/either` oraz wyjątki w **Question Tags**.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Kluczowe przyimki zależne CKE (B2+/C1)',
              desc: 'Czasowniki, przymiotniki i rzeczowniki, które łączą się ze specyficznym przyimkiem.',
              details: {
                summary: 'Nie tłumacz polskich przyimków 1:1 — zapamiętaj angielskie pary!',
                bullets: [
                  '`capable OF`, `aware OF`, `jealous OF`, `ashamed OF`, `consist OF` (NIE *from*!), `approve OF`.',
                  '`keen ON`, `dependent ON`, `insist ON`, `congratulate ON`, `rely ON`.',
                  '`responsible FOR`, `eligible FOR`, `famous FOR`, `apologise FOR`, `demand FOR` (rzeczownik!).',
                  '`interested IN`, `succeed IN`, `result IN` (skutkować czymś) vs `result FROM` (wynikać z).',
                  '`different FROM/to`, `prevent sb FROM`, `suffer FROM`, `recover FROM`.',
                ],
                essayUse: 'W CKE PR bardzo często pytają o `consist of` (zawsze czynne!), `result in` vs `result from` oraz `cope with` (= poradzić sobie z).',
              },
            },
            {
              term: 'Neither / Either / None + Question Tags',
              desc: 'Zgoda orzeczenia i nietypowe „pytania ogonowe”.',
              details: {
                summary: '`neither` i `either` dotyczą **2** rzeczy; `none` **3 lub więcej**.',
                bullets: [
                  '`Neither of the answers IS correct.` (w stylu formalnym CKE zawsze liczba pojedyncza; przy `neither A nor B` orzeczenie dopasowujemy do B!).',
                  'Wyjątki Question Tags: `I am right, AREN’T I?` | `Let’s go, SHALL WE?` | `Open the door, WILL YOU?`',
                  'Po wyrazach przeczących (`never, hardly, seldom, nobody, nothing`) tag jest **twierdzący**: `Nobody called, did THEY?` / `He rarely smiles, does he?`',
                ],
                essayUse: 'Pamiętaj, że dla `Everyone / Nobody / Someone` w tagu zaimkiem jest zawsze **`they`**!',
              },
            },
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf10-1',
      front: 'Jakiej formy czasownika wymagają rzeczowniki `news`, `information`, `advice`, `research`, `luggage`?',
      back: 'Zawsze **liczby pojedynczej** (są niepoliczalne, nigdy z `a/an` ani `-s`): `The news IS promising.` / `a piece of advice`.',
      hint: 'Nawet `news` kończące się na `-s` jest w liczbie pojedynczej!',
      category: 'Policzalność',
      speak: 'All the research we conducted has led to a clear conclusion.',
    },
    {
      id: 'egf10-2',
      front: 'Jaka jest liczba czasownika po `the police` oraz po `the elderly / the unemployed`?',
      back: 'Zawsze **liczba mnoga**: `The police ARE searching the area.` / `The elderly NEED better healthcare.`',
      hint: '*the + przymiotnik* oznacza całą grupę ludzi (lm.).',
      category: 'Policzalność',
      speak: 'The local police are appealing for eyewitnesses to come forward.',
    },
    {
      id: 'egf10-3',
      front: 'Czym różnią się `few` i `a few` (oraz `little` i `a little`)?',
      back: '**few / little** (bez `a`) = mało, prawie wcale (negatywnie); **a few / a little** = kilka / trochę, ale wystarczająco (pozytywnie).',
      hint: 'Obecność `a` zmienia wydźwięk z pesymistycznego na wystarczający.',
      category: 'Określniki',
      speak: 'Unfortunately, few applicants met all the language requirements.',
    },
    {
      id: 'egf10-4',
      front: 'Kiedy mówimy `go to hospital` (bez `the`), a kiedy `go to THE hospital`?',
      back: 'Bez `the` = w podstawowym celu instytucji (jako pacjent); z `the` = w konkretnym celu pobocznym (np. odwiedzić chorego albo naprawić windę).',
      hint: 'Dotyczy też *school, university, prison, church*.',
      category: 'Przedimki',
      speak: 'She went to the hospital yesterday to visit her injured colleague.',
    },
    {
      id: 'egf10-5',
      front: 'Jak po angielsku wyrazisz zależność „Im dłużej czekamy, tym bardziej nerwowi się stajemy”?',
      back: '`The longer we wait, the more nervous we become.` (`the + stopień wyższy..., the + stopień wyższy...`).',
      hint: 'Przedimki `the` w obu częściach!',
      category: 'Stopniowanie',
      speak: 'The higher you climb, the thinner the air becomes.',
    },
    {
      id: 'egf10-6',
      front: 'Dlaczego zdanie `This suitcase is twice heavier than mine` jest nienaturalne w standardzie CKE?',
      back: 'Krotności (`twice, three times, half`) łączymy z konstrukcją `as + przymiotnik + as`: `twice as heavy as mine`.',
      hint: 'Schemat: *twice as ... as*.',
      category: 'Stopniowanie',
      speak: 'The new battery lasts twice as long as the previous model.',
    },
    {
      id: 'egf10-7',
      front: 'Jaka jest różnica między `result IN` a `result FROM`?',
      back: '**result IN** = prowadzić do skutku (*The storm resulted in power cuts*); **result FROM** = wynikać z przyczyny (*The cuts resulted from the storm*).',
      hint: 'IN = skutek; FROM = przyczyna.',
      category: 'Przyimki zależne',
      speak: 'Poor communication often results in costly misunderstandings.',
    },
    {
      id: 'egf10-8',
      front: 'Jak brzmi poprawne Question Tag po zdaniu `I’m late again, ____?` oraz `Let’s start, ____?`?',
      back: '`I’m late again, aren’t I?` (wyjątek: *aren’t I*!) oraz `Let’s start, shall we?`.',
      hint: 'Dwa klasyczne wyjątki Question Tags.',
      category: 'Question Tags',
      speak: 'I am supposed to bring my ID card, aren’t I?',
    },
    {
      id: 'egf10-9',
      front: 'Jakiego Question Tag użyjesz po zdaniach z `Nobody`, `Never` albo `Hardly`?',
      back: '**Twierdzącego** tagu (bo zdanie jest już przeczące znaczeniowo), a dla `Nobody/Everyone` zaimka **`they`**: `Nobody noticed, did they?`',
      hint: 'Przeczenie w zdaniu + twierdzenie w ogonku.',
      category: 'Question Tags',
      speak: 'Hardly anyone knew the exact address, did they?',
    },
    {
      id: 'egf10-10',
      front: 'Z jakim przyimkiem łączy się czasownik `consist` oraz czy tworzy stronę bierną?',
      back: '`consist OF` („składać się z”). **NIGDY** nie używamy go w stronie biernej (*is consisted of* to błąd! Poprawnie: *consists of* lub *is composed of*).',
      hint: 'Wyłącznie strona czynna + *of*.',
      category: 'Przyimki zależne',
      speak: 'The writing paper consists of two parts and lasts ninety minutes.',
    },
    {
      id: 'egf10-11',
      front: 'Jaka jest zasada zgody orzeczenia w konstrukcji `Neither A nor B`?',
      back: 'Orzeczenie zgadza się z **bliższym podmiotem (B)**: `Neither the teacher nor the students WERE aware of the change.`',
      hint: 'Zasada bliskości przy *neither...nor* i *either...or*.',
      category: 'Określniki',
      speak: 'Neither the manager nor the assistants were informed about the audit.',
    },
    {
      id: 'egf10-12',
      front: 'Co oznacza wyrażenie `nowhere near as ... as`?',
      back: '„Ani w połowie tak ... jak / zdecydowanie mniej ... niż”: `The remake is nowhere near as atmospheric as the 1990 film.`',
      hint: 'Mocny zamiennik stopnia wyższego w transformacjach.',
      category: 'Stopniowanie C1',
      speak: 'This year’s winter is nowhere near as harsh as last year’s.',
    },
  ],

  quiz: [
    {
      id: 'egq10-1',
      q: 'Wybierz zdanie poprawne gramatycznie:',
      options: [
        'Could you give me an advice on how to prepare for the interview?',
        'The police is currently questioning two suspects.',
        'All the information on this website is up to date.',
        'We bought several new furnitures for the study.',
      ],
      correct: 2,
      explanation: '`information` jest niepoliczalne i łączy się z czasownikiem w liczbie pojedynczej (`is`). Błędy: *an advice* (brak `a`), *police is* (zawsze `are`), *furnitures* (brak `-s`).',
      examTip: 'Zapamiętaj wielką piątkę niepoliczalnych na CKE: *advice, information, research, furniture, luggage*.',
    },
    {
      id: 'egq10-2',
      q: 'Uzupełnij: „The test was so tough that _____ students managed to score above 80 percent.”',
      options: [
        'a few',
        'few',
        'a little',
        'little',
      ],
      correct: 1,
      explanation: '*students* to rzeczownik policzalny w lm., a kontekst (`so tough`) jest negatywny („mało kto zdał na ponad 80%”) → `few`.',
      examTip: 'Kontrastuj nastrój zdania: sukces (`a few`) vs trudność/porażka (`few`).',
    },
    {
      id: 'egq10-3',
      q: 'Wybierz właściwą formę: „_____ you practise speaking aloud, _____ confident you will feel during the oral exam.”',
      options: [
        'More / more',
        'The more / the most',
        'The more / the more',
        'Most / the most',
      ],
      correct: 2,
      explanation: 'Konstrukcja „im bardziej..., tym bardziej...” wymaga `the + stopień wyższy` w obu częściach zdania.',
      examTip: 'Nigdy nie mieszaj stopnia wyższego z najwyższym w tej strukturze.',
    },
    {
      id: 'egq10-4',
      q: 'Uzupełnij Question Tag: „Everyone handed in their lab reports on time, _____?”',
      options: [
        'didn’t he',
        'didn’t they',
        'did they',
        'wasn’t it',
      ],
      correct: 1,
      explanation: 'Zdanie główne jest twierdzące w Past Simple (`handed in`), więc tag jest przeczący, a dla `Everyone` używamy zaimka `they` → `didn’t they?`.',
      examTip: 'Zaimki nieokreślone osobowe (`everyone, someone, nobody`) w tagach zawsze zamieniają się w `they`.',
    },
    {
      id: 'egq10-5',
      q: 'Wybierz poprawny przyimek: „Due to a sudden illness, she was prevented _____ attending the ceremony.”',
      options: [
        'to',
        'for',
        'from',
        'of',
      ],
      correct: 2,
      explanation: 'Poprawna konstrukcja to `prevent someone FROM doing something`.',
      examTip: 'Podobnie działa `stop sb (from) -ing` oraz `prohibit sb from -ing`.',
    },
    {
      id: 'egq10-6',
      q: 'Uzupełnij: „Neither the pilot nor the flight attendants _____ aware of the technical glitch at first.”',
      options: [
        'was',
        'were',
        'has been',
        'is',
      ],
      correct: 1,
      explanation: 'Przy `neither A nor B` orzeczenie dopasowujemy do drugiego podmiotu (`the flight attendants` — liczba mnoga) → `were`.',
      examTip: 'Gdyby kolejność była odwrotna (`Neither the flight attendants nor the pilot...`), wybralibyśmy `was`.',
    },
    {
      id: 'egq10-7',
      q: 'Wybierz właściwy przedimek: „My brother plays _____ cello in a youth orchestra, and he is currently at _____ university in Edinburgh.”',
      options: [
        'the / —',
        '— / the',
        'a / the',
        'the / a',
      ],
      correct: 0,
      explanation: 'Przed instrumentami muzycznymi po `play` stawiamy `the` (`play the cello`); `at university` jako student używamy bez przedimka.',
      examTip: 'Gra na instrumencie = `play the + instrument`; dyscyplina sportu = `play + sport` (bez `the`).',
    },
    {
      id: 'egq10-8',
      q: 'Uzupełnij: „The hotel’s actual rooms are _____ as luxurious as the photos on the website suggest.”',
      options: [
        'not nearly',
        'nowhere near',
        'far from',
        'by far',
      ],
      correct: 1,
      explanation: 'Idiom porównawczy z `as ... as` brzmi `nowhere near as [przymiotnik] as` (w opcji A musiałoby być `not nearly as`, lecz tu mamy już `as` po luce — `not nearly` też czasem działa, jednak `nowhere near as ... as` to wzorzec C1; uwaga: `far from` nie łączy się z `as`).',
      examTip: 'Zapamiętaj pełną frazę: `nowhere near as + adj + as`.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-10-1',
      topicId: 'egn10-2',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: NOWHERE',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby zachowało sens zdania wyjściowego, używając słowa `NOWHERE`.\n\n**Zdanie wyjściowe:** The new smartphone is much less durable than the previous model.\n**Słowo klucz:** `NOWHERE`\n\n**Uzupełnij lukę:** The new smartphone is ____________________________ as the previous model.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. nowhere near as durable',
      expectedText: [
        'nowhere near as durable',
        'nowhere near so durable',
      ],
      officialAnswer: 'nowhere near as durable',
      hint: 'Użyj konstrukcji `nowhere near as + przymiotnik + as` (`as the previous model` jest już za luką).',
      solutionSteps: [
        'Znaczenie `much less durable than` oddajemy idiomem `nowhere near as durable as`.',
        'Drugie `as` stoi już po luce, więc wpisujemy `nowhere near as durable`.',
      ],
      ckeKey: [
        '1 pkt — `nowhere near as durable` (lub `so durable`).',
        '0 pkt — brak `as` przed przymiotnikiem (`nowhere near durable`).',
      ],
    },
    {
      id: 'cke-engg-10-2',
      topicId: 'egn10-3',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: CAPABLE',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie z wykorzystaniem słowa klucza `CAPABLE`.\n\n**Zdanie wyjściowe:** I’m sure Mia can handle such a demanding project on her own.\n**Słowo klucz:** `CAPABLE`\n\n**Uzupełnij lukę:** I’m sure Mia ____________________________ such a demanding project on her own.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. is capable of handling',
      expectedText: [
        'is capable of handling',
        "'s capable of handling",
      ],
      officialAnswer: 'is capable of handling',
      hint: 'Schemat przymiotnika `capable`: `be capable OF + -ing` (uwaga na brak `to`!).',
      solutionSteps: [
        'Przymiotnik `capable` łączy się wyłącznie z przyimkiem `of` i formą `-ing`.',
        'Dodajemy czasownik `is`: `is capable of handling`.',
      ],
      ckeKey: [
        '1 pkt — `is capable of handling`.',
        '0 pkt — `is capable to handle` (błąd składni przyimkowej!).',
      ],
    },
    {
      id: 'cke-engg-10-3',
      topicId: 'egn10-2',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: Im więcej..., tym szybciej...',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz fragment w nawiasie na język angielski.\n\n**(Im szybciej zrozumiemy)** how the algorithm works, the easier it will be to fix the bug.',
      inputLabel: 'Wpisz angielskie tłumaczenie:',
      placeholder: 'np. The sooner we understand',
      expectedText: [
        'The sooner we understand',
        'The faster we understand',
        'The quicker we understand',
      ],
      officialAnswer: 'The sooner we understand',
      hint: 'Użyj konstrukcji proporcjonalnej `The + przysłówek w stopniu wyższym + podmiot + Present Simple` (`The sooner / faster we understand`).',
      solutionSteps: [
        'Polskie „Im szybciej” w parze z „tym łatwiej” (`the easier`) wymaga przedimka `The` i stopnia wyższego `sooner` / `faster`.',
        'W odniesieniu do przyszłości po `The sooner...` nie stawiamy `will`, lecz Present Simple: `The sooner we understand`.',
      ],
      ckeKey: [
        '1 pkt — `The sooner/faster/quicker we understand`.',
        '0 pkt — brak `The` lub użycie `will understand`.',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 10: Przedimki, przyimki i stopniowanie',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-10-1',
        title: 'Transformacja ze słowem LONGER',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę używając słowa `LONGER`:\nMark used to work as a night-shift paramedic, but he gave it up last year.\nMark ____________________________ as a night-shift paramedic.',
        roundingRule: 'Wpisz brakujący fragment (użyj czasownika `work`).',
        expectedText: [
          'no longer works',
          'does not work any longer',
          "doesn't work any longer",
        ],
        officialAnswer: 'no longer works',
        shortExplanation:
          '`no longer` stawiamy przed czasownikiem głównym (`no longer works`), albo używamy `doesn’t work any longer`.',
      },
      {
        id: 'ex-engg-10-2',
        title: 'Wyjątki w Question Tags',
        maxPoints: 1,
        prompt:
          'Wybierz właściwe Question Tag: „Nothing in that report seemed accurate to you, _____?”',
        options: [
          'didn’t it',
          'did it',
          'did they',
          'wasn’t it',
        ],
        correct: 1,
        officialAnswer: 'did it',
        shortExplanation:
          '`Nothing` jest wyrazem przeczącym (więc tag jest twierdzący) i odnosi się do rzeczy (więc zaimek to `it`, nie `they`!) → `did it?`.',
      },
      {
        id: 'ex-engg-10-3',
        title: 'Tłumaczenie fragmentu: rzeczownik niepoliczalny',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie:\nBefore buying a flat, my brother gave me **(kilka bardzo cennych rad)** about checking the mortgage terms.',
        roundingRule: 'Wpisz brakujący fragment (pamiętaj, że `advice` jest niepoliczalne!).',
        expectedText: [
          'several pieces of very valuable advice',
          'a few pieces of very valuable advice',
          'some very valuable advice',
          'some really valuable advice',
          'a few very valuable pieces of advice',
        ],
        officialAnswer: 'some very valuable advice',
        shortExplanation:
          '`advice` nigdy nie ma liczby mnogiej (`advices` to błąd!). Mówimy `some ... advice` lub `(a few) pieces of ... advice`.',
      },
      {
        id: 'ex-engg-10-4',
        title: 'Przyimek zależny: result in vs result from',
        maxPoints: 1,
        prompt:
          'Wybierz poprawny przyimek: „The flight cancellation resulted _____ severe icing on the main runway.”',
        options: [
          'in',
          'from',
          'of',
          'to',
        ],
        correct: 1,
        officialAnswer: 'from',
        shortExplanation:
          'Odwołanie lotu **wynikło z** oblodzenia (podajemy przyczynę po czasowniku) → `resulted from`.',
      },
      {
        id: 'ex-engg-10-5',
        title: 'Transformacja ze słowem AS',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `AS`:\nThe new auditorium holds three times more spectators than the old hall.\nThe new auditorium holds ____________________________ the old hall.',
        roundingRule: 'Wpisz brakujący fragment (użyj przymiotnika `many`).',
        expectedText: [
          'three times as many spectators as',
          '3 times as many spectators as',
        ],
        officialAnswer: 'three times as many spectators as',
        shortExplanation:
          'Krotności wyrażamy przez `three times as many [rzeczownik policzalny] as`.',
      },
    ],
  },
};
