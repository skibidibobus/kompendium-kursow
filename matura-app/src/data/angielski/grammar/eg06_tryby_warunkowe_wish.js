export const eg06TrybyWarunkoweWish = {
  id: 'engg-06',
  displayNum: 6,
  code: 'DZIAŁ 6',
  title: 'Tryby warunkowe (0–III, Mixed), inwersja i konstrukcje życzeniowe',
  subtitle:
    'Conditionals 0, I, II, III i mieszane, inwersja warunkowa (Should / Were / Had), zamienniki „if” oraz wish / if only, it’s high time i would rather.',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn6-1',
      title: 'Tryby warunkowe 0, I, II, III oraz Mixed Conditionals',
      badge: 'CKE Pewniak',
      intro:
        'Tryby warunkowe to absolutny kręgosłup gramatyki maturalnej. Na poziomie rozszerzonym najwięcej punktów dają **tryby mieszane (Mixed Conditionals)**, w których przeszły warunek wpływa na teraźniejszość (III + II) lub stała cecha w teraźniejszości wpłynęła na przeszłość (II + III).',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-eng-conditionals-map',
          title: 'Rysunek 4. Mapa Trybów Warunkowych CKE PR (0, I, II, III, Mixed + Inwersja)',
          caption: 'Schemat budowy 5 głównych typów zdań warunkowych wraz z formami inwersyjnymi i zamiennikami spójnika if.',
        },
        {
          type: 'table',
          title: 'Mixed Conditionals i zamienniki spójnika „if”',
          headers: ['Typ / Spójnik', 'Budowa i znaczenie', 'Przykład CKE'],
          rows: [
            [
              '**Mixed: III → II** (najczęstszy!)',
              '`If + Past Perfect` (przeszły warunek), `would + V1` + *now/today* (teraźniejszy skutek).',
              '`If you had taken the map, we wouldn’t be lost now.`',
            ],
            [
              '**Mixed: II → III**',
              '`If + Past Simple` (stała cecha teraz), `would have + V3` (przeszły skutek).',
              '`If she spoke French, she would have got that job yesterday.`',
            ],
            [
              '`unless`',
              '= `if ... not` (łączy się z **twierdzeniem** czasownika!).',
              '`Unless you hurry, we’ll miss the bus.` (= If you don’t hurry)',
            ],
            [
              '`provided (that) / as long as / on condition that`',
              '= pod warunkiem że, o ile (bez `will` po spójniku!).',
              '`You can borrow my car provided you drive carefully.`',
            ],
            [
              '`in case` vs `if`',
              '`in case` = na wypadek gdyby (środek ostrożności z góry!).',
              '`Take an umbrella in case it rains.` (biorę z góry, niezależnie od deszczu)',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: ZERO „will” i „would” w zdaniu z „if” (poza wyjątkami grzecznościowymi!)',
          items: [
            'W typowych zdaniach warunkowych po `if`, `unless`, `provided that`, `suppose` **nie stawiamy** `will` ani `would`! Wyjątkiem są grzeczne prośby (`If you would wait here...`) oraz wyrażenie odmowy (`If he won’t listen...`).',
            'Wyrażenie **`but for + rzeczownik / -ing`** oznacza „gdyby nie...” i zastępuje cały warunek II lub III trybu: `But for your help, I would have failed.` (= *If it hadn’t been for your help...*).',
          ],
        },
      ],
    },
    {
      id: 'egn6-2',
      title: 'Inwersja warunkowa (Should / Were / Had) — styl formalny C1',
      badge: 'Poziom C1',
      intro:
        'W języku formalnym, rozprawkach oraz transformacjach CKE PR spójnik `if` można usunąć, stawiając na początku zdania operator **Should**, **Were** lub **Had**. To jeden z najbardziej punktowanych zwrotów na maturze rozszerzonej.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'I tryb: Should + podmiot + V1',
              desc: 'Zastępuje `If + podmiot + happen to / V1` (formalne „gdyby przypadkiem”).',
              details: {
                summary: '`If you need any assistance, please call.` → `Should you need any assistance, please call.`',
                bullets: [
                  'Czasownik główny wraca do gołego bezokolicznika (nawet przy `he/she`: `Should she decide to come...`, NIE *decides*!).',
                  'Przeczenie bez ściągania: `Should you NOT receive a confirmation...`',
                ],
                essayUse: 'Idealne do listu formalnego (zakończenie: *Should you require further details...*).',
              },
            },
            {
              term: 'II tryb: Were + podmiot + (to + V1)',
              desc: 'Zastępuje `If + podmiot + were` lub `If + podmiot + Past Simple` (dodając `to + V1`!).',
              details: {
                summary: 'Jeśli w zdaniu jest czasownik inny niż *be* (np. *lived, won*), po inwersji pojawia się `to + V1`!',
                bullets: [
                  '`If I were in your shoes...` → `Were I in your shoes, I would resign.`',
                  '`If we agreed to their terms...` → `Were we TO agree to their terms...`',
                  'Przeczenie: `Were it not for...` (= `If it weren’t for...` — nigdy *Weren’t it for*!).',
                ],
                essayUse: 'Częsta pułapka w CKE: uczniowie zapominają o `to` w `Were they to accept...`.',
              },
            },
            {
              term: 'III tryb: Had + podmiot + V3',
              desc: 'Zastępuje `If + podmiot + had + V3` (bez słowa `if`).',
              details: {
                summary: '`If she had checked the forecast...` → `Had she checked the forecast, she wouldn’t have climbed.`',
                bullets: [
                  'W przeczeniu `not` stoi PO podmiocie (nigdy `Hadn’t I...`!): `Had he NOT missed the train...`',
                  '`Had it not been for + rzeczownik` = „Gdyby nie (w przeszłości)”.',
                ],
                essayUse: 'Najwyżej oceniana struktura gramatyczna w zadaniach transformacyjnych CKE.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'egn6-3',
      title: 'Konstrukcje życzeniowe: wish / if only, it’s high time, would rather',
      badge: 'Klucz CKE',
      intro:
        'Wszystkie wyrażenia z tej grupy opisują **nierealne życzenia lub zalecenia**, dlatego zawsze **cofają czas** o jeden stopień w stosunku do rzeczywistości — podobnie jak tryby II i III.',
      blocks: [
        {
          type: 'table',
          title: 'Zestawienie konstrukcji życzeniowych (Unreal Past)',
          headers: ['Konstrukcja', 'Odnosi się do...', 'Czas po konstrukcji + przykład'],
          rows: [
            [
              '`I wish / If only` (teraźniejszość)',
              'Żal, że teraz nie jest inaczej',
              '**Past Simple / `were` / `could`**: `I wish I knew the answer.` / `If only I were taller.`',
            ],
            [
              '`I wish / If only` (przeszłość)',
              'Żal za błędem z przeszłości (`regret`)',
              '**Past Perfect**: `I wish I hadn’t sold my flat in 2019.`',
            ],
            [
              '`I wish / If only + would`',
              'Irytacja czyimś zachowaniem lub pogoda (zmiana zależna od kogoś)',
              '**`would + V1`** (**tylko dla INNEJ osoby/rzeczy!**): `I wish you would stop tapping your pen!`',
            ],
            [
              '`It’s (high/about) time...`',
              'Najwyższy czas, żeby coś zrobić (teraz!)',
              '**`sb + Past Simple`** lub **`to + V1`**: `It’s high time the government took action.`',
            ],
            [
              '`would rather + inny podmiot`',
              'Wolałbym, żeby **ktoś inny** coś zrobił (teraz lub w przeszłości)',
              'Teraz: **Past Simple** (`I’d rather you didn’t smoke here.`); Przeszłość: **Past Perfect** (`I’d rather you had told me.`).',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Pułapka CKE: Zakaz „I wish I would...” przy tym samym podmiocie!',
          items: [
            'Nie mówimy *I wish I would be rich* ani *I wish I would speak Spanish* — gdy podmiot w obu częściach jest ten sam (*I ... I*), zamiast `would` używamy **Past Simple** lub **`could`**: `I wish I could speak Spanish.`',
            'Dla `would rather` z **jednym** podmiotem nie cofamy czasu: `I’d rather stay at home tonight` (teraz) lub `I’d rather have stayed at home` (przeszłość). Dopiero zmiana podmiotu uruchamia Past Simple / Past Perfect!',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf6-1',
      front: 'Jak zbudujesz zdanie mieszane (Mixed Conditional III → II) dla przeszłego powodu i teraźniejszego skutku?',
      back: '`If + Past Perfect, podmiot + would + V1 (+ now/today)`: `If I had slept longer, I wouldn’t feel so dizzy now.`',
      hint: 'Warunek z przeszłości (III) + skutek dzisiaj (II).',
      category: 'Mixed Conditionals',
      speak: 'If we had taken the earlier train, we would be in Krakow by now.',
    },
    {
      id: 'egf6-2',
      front: 'Jak przekształcisz `If I had known the truth, I would have acted differently` na zdanie z inwersją?',
      back: '`Had I known the truth, I would have acted differently.` (usuwamy *if*, `Had` na początek).',
      hint: 'Inwersja w III trybie warunkowym.',
      category: 'Inwersja warunkowa',
      speak: 'Had I known about the traffic jam, I would have taken the metro.',
    },
    {
      id: 'egf6-3',
      front: 'Jak w inwersji II trybu brzmi przeczenie `If he were not my brother...`?',
      back: '`Were he NOT my brother...` (NIGDY *Weren’t he...* — nie ściągamy `not` w inwersji!).',
      hint: 'Partykula `not` zawsze po podmiocie.',
      category: 'Inwersja warunkowa',
      speak: 'Were it not for your encouragement, I would give up.',
    },
    {
      id: 'egf6-4',
      front: 'Co zastępuje przyimek `But for + rzeczownik` w zdaniach warunkowych?',
      back: 'Oznacza „Gdyby nie...” (`If it weren’t for...` lub `If it hadn’t been for...`), np. `But for the seatbelt, he would have been killed.`',
      hint: 'Bardzo zwięzły zamiennik zdania z *if*.',
      category: 'Zamienniki IF',
      speak: 'But for the quick response of the crew, the fire would have spread.',
    },
    {
      id: 'egf6-5',
      front: 'Dlaczego zdanie `I wish I would have more free time` jest niepoprawne?',
      back: 'Przy tym samym podmiocie (*I ... I*) po `wish` nie używamy `would`. Poprawnie: `I wish I had more free time.`',
      hint: '`wish + would` tylko gdy narzekamy na kogoś innego lub na pogodę.',
      category: 'Wish / If only',
      speak: 'I wish I had enough courage to apply for that scholarship.',
    },
    {
      id: 'egf6-6',
      front: 'Jak wyrazisz po angielsku irytację, że współlokator ciągle trzaska drzwiami?',
      back: '`I wish / If only my flatmate would stop slamming the door!` (`wish + inny podmiot + would + V1`).',
      hint: 'Irytacja wymagająca zmiany zachowania innej osoby.',
      category: 'Wish / If only',
      speak: 'I wish you would stop checking your phone during dinner.',
    },
    {
      id: 'egf6-7',
      front: 'Jakiego czasu używamy po `It’s high time + podmiot`?',
      back: '**Past Simple** (mimo że chodzi o teraźniejszość!): `It’s high time you started revising for the finals.`',
      hint: 'Unreal Past — cofnięcie o jeden stopień.',
      category: 'It’s high time',
      speak: 'It is high time the council repaired that damaged bridge.',
    },
    {
      id: 'egf6-8',
      front: 'Czym różni się `I’d rather leave` od `I’d rather you left`?',
      back: 'Jeden podmiot → goły bezokolicznik (`leave`). Dwa różne podmioty → **Past Simple** dla teraźniejszości (`you left`).',
      hint: 'Zmiana podmiotu wymusza czas przeszły.',
      category: 'Would rather',
      speak: 'I would rather you did not mention this plan to anyone yet.',
    },
    {
      id: 'egf6-9',
      front: 'Jak w II trybie warunkowym tworzymy inwersję dla czasownika innego niż `be` (np. `If the company went bankrupt`)?',
      back: '`Were the company TO go bankrupt...` (`Were + podmiot + to + V1`).',
      hint: 'Nie zapomnij o cząstce `to` przed bezokolicznikiem!',
      category: 'Inwersja warunkowa',
      speak: 'Were the negotiations to fail, both sides would suffer heavy losses.',
    },
    {
      id: 'egf6-10',
      front: 'Jaka jest różnica między `if` a `in case`?',
      back: '`if` = warunek (*Jeśli pada, nie idziemy*); `in case` = na wypadek gdyby (*Weź płaszcz, na wypadek gdyby padało* — robisz to zapobiegawczo).',
      hint: 'Zapobiegawczość z wyprzedzeniem.',
      category: 'Zamienniki IF',
      speak: 'Write down the confirmation number in case you need it later.',
    },
    {
      id: 'egf6-11',
      front: 'Jak powiesz formalnie w I trybie: „Gdyby Pan/Pani potrzebował(a) dodatkowych informacji...” bez użycia `if`?',
      back: '`Should you require any further information...` (`Should + podmiot + V1`).',
      hint: 'Klasyczne zakończenie listu formalnego CKE.',
      category: 'Inwersja warunkowa',
      speak: 'Should you require any further assistance, please do not hesitate to contact us.',
    },
    {
      id: 'egf6-12',
      front: 'Jak powiesz „Żałuję, że nie zapisałem tego pliku” z konstrukcją `If only`?',
      back: '`If only I had saved that file!` (`If only + Past Perfect` dla przeszłości).',
      hint: 'Żal dotyczący przeszłości = Past Perfect.',
      category: 'Wish / If only',
      speak: 'If only I had backed up my thesis before the laptop crashed.',
    },
  ],

  quiz: [
    {
      id: 'egq6-1',
      q: 'Uzupełnij zdanie mieszane: „If Maya _____ so reckless when she was younger, she wouldn’t have this chronic knee pain now.”',
      options: [
        'wasn’t',
        'weren’t',
        'hadn’t been',
        'wouldn’t be',
      ],
      correct: 2,
      explanation: 'Przyczyna leży w przeszłości (`when she was younger`), a skutek jest teraz (`now`) → Mixed Conditional III + II: `If + Past Perfect` (`hadn’t been`).',
      examTip: 'Rozdziel ramy czasowe obu części: przeszłość (*when she was younger*) vs teraźniejszość (*now*).',
    },
    {
      id: 'egq6-2',
      q: 'Wybierz zdanie z poprawną inwersją warunkową:',
      options: [
        'Hadn’t he reacted so fast, the boat would have capsized.',
        'Had he not reacted so fast, the boat would have capsized.',
        'If had he not reacted so fast, the boat would have capsized.',
        'Did he not react so fast, the boat would have capsized.',
      ],
      correct: 1,
      explanation: 'W inwersji `not` zawsze stawiamy za podmiotem (`Had he not reacted...`), nigdy jako ściągnięte `Hadn’t he`, i bez `if`.',
      examTip: 'W inwersji warunkowej nie istnieją skróty *Hadn’t / Weren’t / Shouldn’t* na początku zdania!',
    },
    {
      id: 'egq6-3',
      q: 'Uzupełnij: „I’d rather you _____ my laptop without asking me first yesterday.”',
      options: [
        'didn’t borrow',
        'wouldn’t borrow',
        'hadn’t borrowed',
        'not borrow',
      ],
      correct: 2,
      explanation: 'Mamy dwa różne podmioty (`I` i `you`) oraz odniesienie do **przeszłości** (`yesterday`) → po `would rather` stawiamy Past Perfect (`hadn’t borrowed`).',
      examTip: 'Zwracaj uwagę na słówka czasu (`yesterday` vs `now/tonight`) przy `would rather`!',
    },
    {
      id: 'egq6-4',
      q: 'Wybierz poprawną formę: „It’s about time you _____ blaming others for your own mistakes.”',
      options: [
        'stop',
        'stopped',
        'will stop',
        'would stop',
      ],
      correct: 1,
      explanation: 'Konstrukcja `It’s (high/about) time + podmiot` wymaga czasu Past Simple (`stopped`).',
      examTip: 'Alternatywą jest bezosobowe `It’s time to stop` (bez podmiotu `you`).',
    },
    {
      id: 'egq6-5',
      q: 'Uzupełnij: „_____ the sudden thunderstorm, the outdoor festival would have lasted until midnight.”',
      options: [
        'Unless',
        'Provided that',
        'But for',
        'In case of',
      ],
      correct: 2,
      explanation: 'Za luką stoi grupa rzeczownikowa (`the sudden thunderstorm`), a zdanie główne jest w III trybie (`would have lasted`) → `But for` (= Gdyby nie).',
      examTip: '`But for + rzeczownik` łączy się z II lub III trybem warunkowym.',
    },
    {
      id: 'egq6-6',
      q: 'Które zdanie z `wish` jest POPRAWNE?',
      options: [
        'I wish I would know how to play the cello.',
        'I wish it would stop drizzling so we could go hiking.',
        'She wishes she didn’t spend all her savings last summer.',
        'If only I can turn back time.',
      ],
      correct: 1,
      explanation: '`wish + would` jest poprawne, gdy życzymy zmiany pogody lub czyjegoś zachowania (`it would stop`). W A ten sam podmiot (*I...I*), w C potrzebny Past Perfect (*hadn’t spent*), w D *could*.',
      examTip: 'Pogoda (`it would stop raining`) to jeden z klasycznych przypadków użycia `wish + would`.',
    },
    {
      id: 'egq6-7',
      q: 'Uzupełnij: „_____ they to discover a flaw in the prototype, the launch would have to be postponed.”',
      options: [
        'Should',
        'Were',
        'Had',
        'Would',
      ],
      correct: 1,
      explanation: 'Widzimy `to discover` po podmiocie oraz `would have to` w drugiej części (II tryb) → schemat `Were + podmiot + to + V1`.',
      examTip: 'Obecność `to + V1` za podmiotem jednoznacznie wskazuje na `Were` (II tryb).',
    },
    {
      id: 'egq6-8',
      q: 'Wybierz zdanie równoznaczne z: „We won’t get a refund if we don’t keep the receipt.”',
      options: [
        'We won’t get a refund unless we don’t keep the receipt.',
        'We won’t get a refund unless we keep the receipt.',
        'We won’t get a refund in case we keep the receipt.',
        'We won’t get a refund provided we keep the receipt.',
      ],
      correct: 1,
      explanation: '`unless` znaczy *if not*, więc czasownik po nim stoi w formie twierdzącej (`unless we keep`).',
      examTip: 'Podwójne przeczenie (`unless ... don’t`) odwraca sens zdania — unikaj go!',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-06-1',
      topicId: 'egn6-2',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: Inwersja w III trybie (HAD)',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby zachowało sens zdania wyjściowego, używając słowa `HAD`.\n\n**Zdanie wyjściowe:** If the paramedics hadn’t arrived within five minutes, the climber wouldn’t have survived.\n**Słowo klucz:** `HAD`\n\n**Uzupełnij lukę:** ____________________________ within five minutes, the climber wouldn’t have survived.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. Had the paramedics not arrived',
      expectedText: [
        'Had the paramedics not arrived',
        'Had it not been for the paramedics arriving',
      ],
      officialAnswer: 'Had the paramedics not arrived',
      hint: 'Usuń `If` i przestaw `Had` na początek zdania, ale pamiętaj: `not` musi zostać PO podmiocie (`Had the paramedics not arrived`).',
      solutionSteps: [
        'To III tryb warunkowy w formie przeczącej (`hadn’t arrived`).',
        'Przy inwersji rozbijamy `hadn’t` na `Had + podmiot + not + V3`.',
        'Prawidłowy początek zdania (wielką literą): `Had the paramedics not arrived`.',
      ],
      ckeKey: [
        '1 pkt — poprawna inwersja `Had the paramedics not arrived`.',
        '0 pkt — `Hadn’t the paramedics arrived` (błąd szyku przeczenia w inwersji!).',
      ],
    },
    {
      id: 'cke-engg-06-2',
      topicId: 'egn6-3',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: WISH (przeszłość)',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie z wykorzystaniem słowa klucza `WISH`.\n\n**Zdanie wyjściowe:** Leo deeply regrets turning down the internship offer in Berlin.\n**Słowo klucz:** `WISH`\n\n**Uzupełnij lukę:** “I ____________________________ the internship offer in Berlin,” Leo said.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. wish I had not turned down',
      expectedText: [
        'wish I had not turned down',
        "wish I hadn't turned down",
        'wish I had accepted',
      ],
      officialAnswer: "wish I hadn't turned down",
      hint: 'Żal dotyczący czynu z przeszłości (`regrets turning down`) wyrażamy przez `I wish + Past Perfect`.',
      solutionSteps: [
        'Leo wypowiada żal w pierwszej osobie (`“I ...”`).',
        'Zdarzenie z przeszłości (odrzucenie stażu) po `wish` wymaga **Past Perfect** w przeczeniu: `wish I hadn’t turned down` (lub w twierdzeniu `wish I had accepted`).',
      ],
      ckeKey: [
        '1 pkt — `wish I hadn’t turned down` / `wish I had not turned down` (lub `wish I had accepted`).',
        '0 pkt — `wish I didn’t turn down` (zły czas — to oznaczałoby teraźniejszość!).',
      ],
    },
    {
      id: 'cke-engg-06-3',
      topicId: 'egn6-1',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: Mixed Conditional (III → II)',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz fragment w nawiasie na język angielski.\n\nIf you had invested in solar panels five years ago, your electricity bills **(byłyby znacznie niższe teraz)**.',
      inputLabel: 'Wpisz angielskie tłumaczenie:',
      placeholder: 'np. would be much lower now',
      expectedText: [
        'would be much lower now',
        'would be far lower now',
        'would be significantly lower now',
        'would be a lot lower now',
      ],
      officialAnswer: 'would be much lower now',
      hint: 'Pierwsza część to III tryb (`had invested ... five years ago`), ale skutek dotyczy chwili obecnej (`teraz`) → w drugiej części użyj II trybu (`would + V1`).',
      solutionSteps: [
        'Rozpoznaj Mixed Conditional: przeszły warunek → teraźniejszy rezultat.',
        'Część wynikowa dla teraźniejszości to `would + bezokolicznik` (`would be`).',
        'Dodajemy porównanie i okolicznik czasu: `would be much lower now`.',
      ],
      ckeKey: [
        '1 pkt — `would be much/far/a lot/significantly lower now`.',
        '0 pkt — `would have been much lower now` (brak trybu mieszanego!).',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 6: Tryby warunkowe i życzenia',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-06-1',
        title: 'Transformacja ze słowem FOR',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę używając słowa `FOR`:\nIf it hadn’t been for our neighbour’s quick reaction, the fire would have destroyed the whole barn.\n____________________________ our neighbour’s quick reaction, the fire would have destroyed the whole barn.',
        roundingRule: 'Wpisz brakujący początek zdania.',
        expectedText: [
          'But for',
          'If it were not for',
          'Were it not for',
        ],
        officialAnswer: 'But for',
        shortExplanation:
          '`But for + rzeczownik` to zwięzły odpowiednik `If it hadn’t been for...` („Gdyby nie...”).',
      },
      {
        id: 'ex-engg-06-2',
        title: 'Konstrukcja would rather (zmiana podmiotu)',
        maxPoints: 1,
        prompt:
          'Wybierz poprawną formę: „Actually, I’d rather you _____ the parcel to my office address tomorrow.”',
        options: [
          'deliver',
          'delivered',
          'will deliver',
          'had delivered',
        ],
        correct: 1,
        officialAnswer: 'delivered',
        shortExplanation:
          'Mimo słówka `tomorrow` (przyszłość/teraźniejszość) zmiana podmiotu (`I` → `you`) po `would rather` wymusza Past Simple (`delivered`).',
      },
      {
        id: 'ex-engg-06-3',
        title: 'Tłumaczenie fragmentu: It’s high time',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie:\nOur website looks outdated; **(najwyższy czas, abyśmy przeprojektowali)** the whole layout.',
        roundingRule: 'Wpisz brakujący fragment po angielsku.',
        expectedText: [
          "it is high time we redesigned",
          "it's high time we redesigned",
          "it is about time we redesigned",
          "it's about time we redesigned",
          "it is high time that we redesigned",
          "it's high time that we redesigned",
        ],
        officialAnswer: "it's high time we redesigned",
        shortExplanation:
          'Po `it’s high time + podmiot` stosujemy Past Simple (`we redesigned`).',
      },
      {
        id: 'ex-engg-06-4',
        title: 'Inwersja w II trybie warunkowym',
        maxPoints: 1,
        prompt:
          'Wybierz poprawne uzupełnienie: „_____ the CEO to step down unexpectedly, the share price would plunge.”',
        options: [
          'Should',
          'Had',
          'Were',
          'Did',
        ],
        correct: 2,
        officialAnswer: 'Were',
        shortExplanation:
          'Schemat `Were + podmiot + to + V1` + `would + V1` tworzy formalną inwersję II trybu warunkowego.',
      },
      {
        id: 'ex-engg-06-5',
        title: 'Transformacja ze słowem CONDITION',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `CONDITION`:\nI’ll lend you my tripod, but you must return it undamaged by Sunday.\nI’ll lend you my tripod ____________________________ it undamaged by Sunday.',
        roundingRule: 'Wpisz brakujący fragment.',
        expectedText: [
          'on condition that you return',
          'on condition you return',
        ],
        officialAnswer: 'on condition that you return',
        shortExplanation:
          'Wyrażenie `on condition (that)` wprowadza warunek w czasie teraźniejszym (`you return`), bez modalnego `must`.',
      },
    ],
  },
};
