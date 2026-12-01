export const eg02CzasyPrzeszleNawyki = {
  id: 'engg-02',
  displayNum: 2,
  code: 'DZIAŁ 2',
  title: 'Czasy przeszłe i nawyki (used to / would / be used to)',
  subtitle:
    'Past Simple, Past Continuous, Past Perfect i Past Perfect Continuous oraz rozróżnienie used to, would, be used to i get used to.',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn2-1',
      title: 'Past Simple vs Past Continuous vs Past Perfect (Chronologia zdarzeń)',
      badge: 'Narracja CKE',
      intro:
        'W zadaniach gramatycznych oraz w opowiadaniach/artykułach CKE kluczowa jest **kolejność wydarzeń w przeszłości**. Kiedy dwie czynności następują po sobie (A, potem B), obie stawiamy w Past Simple. Gdy jedna była tłem dla drugiej lub wydarzyła się **przed** punktem odniesienia w przeszłości, sięgamy po Continuous lub Past Perfect.',
      blocks: [
        {
          type: 'table',
          title: 'Zestawienie czasów przeszłych (B2+/C1)',
          headers: ['Czas', 'Funkcja narracyjna', 'Przykład i kontrast'],
          rows: [
            [
              '**Past Simple** (`V2 / did`)',
              'Zakończone czynności w określonym momencie, ciąg kolejnych zdarzeń.',
              '`She opened the envelope, read the letter and smiled.`',
            ],
            [
              '**Past Continuous** (`was/were + -ing`)',
              'Tło opowieści, czynność przerwana, dwie równoległe czynności w trakcie.',
              '`While I was cooking, the power went out.`',
            ],
            [
              '**Past Perfect** (`had + V3`)',
              'Czynność zaprzeszła (wydarzyła się przed inną czynnością przeszłą).',
              '`When we arrived at the cinema, the film had already started.`',
            ],
            [
              '**Past Perfect Continuous** (`had been + -ing`)',
              'Długość trwania czynności przed punktem w przeszłości + widoczny ślad/zmęczenie.',
              '`Her hands were covered in flour because she had been baking.`',
            ],
          ],
        },
        {
          type: 'prose',
          heading: 'Kiedy Past Perfect jest OBOWIĄZKOWY, a kiedy zbędny?',
          paragraphs: [
            'Jeśli spójniki `before` lub `after` jednoznacznie pokazują kolejność zdarzeń, Past Simple jest często dopuszczalny obok Past Perfect: `After he (had) finished his speech, he left the stage.`',
            'Natomiast ze spójnikiem `when` Past Perfect **zmienia sens całego zdania**: `When I arrived, Mark left` (= przyjechałem i wtedy wyszedł) vs `When I arrived, Mark had left` (= już go nie było, gdy przyszedłem).',
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: Present Perfect vs Past Simple przy nieżyjących osobach i zakończonym okresie',
          items: [
            'Jeśli okres czasu już minął (`this morning` mówione wieczorem, `in the 19th century`), albo osoba już nie żyje (`Shakespeare wrote 39 plays`), używamy **Past Simple**, nawet gdy widzisz słowo `ever` lub `never` (*Did your grandfather ever visit Rome?*).',
            'Konstrukcja `That was the first/worst time...` w przeszłości łączy się z **Past Perfect**: `That was the first time I had seen snow.`',
          ],
        },
      ],
    },
    {
      id: 'egn2-2',
      title: 'Nawyki z przeszłości: used to vs would',
      badge: 'CKE Klasyk',
      intro:
        'Oba wyrażenia opisują dawne zwyczaje, które już nie mają miejsca. Na maturze rozszerzonej CKE bezlitośnie sprawdza jedno ograniczenie: **czy czasownik jest dynamiczny (czynność), czy statyczny (stan)**.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'used to + V1',
              desc: 'Dawne czynności powtarzalne ORAZ dawne stany (mieszkanie, posiadanie, poglądy).',
              details: {
                summary: 'Tworzy pytania i przeczenia z operatorem `did`: `Did you use to...` / `didn’t use to...` (bez końcowego `-d`!).',
                bullets: [
                  '`We used to live in Gdańsk.` (stan — poprawnie!)',
                  '`I used to have long hair when I was a teenager.` (stan — poprawnie!)',
                  '`She didn’t use to like coffee, but now she drinks it daily.`',
                ],
                essayUse: 'W transformacjach ze słowem `USED` pamiętaj o usunięciu `-d` po `didn’t` i `Did`: `didn’t use to`.',
              },
            },
            {
              term: 'would + V1 (dawny nawyk)',
              desc: 'WYŁĄCZNIE powtarzalne czynności z przeszłości (często z odcieniem nostalgii).',
              details: {
                summary: 'NIGDY nie używamy `would` do dawnych stanów (*live, be, have, own, love, know*) ani w pytaniach o nawyk!',
                bullets: [
                  '`Every summer my grandad would take us fishing.` (czynność — OK)',
                  'BŁĄD: `We would live in a small village.` (stan — musi być `used to live`!)',
                  'W tekście narracyjnym często zaczyna się od `used to`, a kolejne czynności rozwija przez `would`.',
                ],
                essayUse: 'Częsty dystraktor w zadaniach wyboru wielokrotnego CKE: wstawiają `would be` lub `would own` jako pułapkę.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'blue',
          title: 'Jednorazowe zdarzenie w przeszłości = ZAWSZE Past Simple',
          items: [
            'Ani `used to`, ani `would` nie wolno użyć do jednorazowej czynności ani gdy podajemy, **ile razy** coś się stało: `We visited Rome three times in 2018.` (NIE: *used to visit*).',
          ],
        },
      ],
    },
    {
      id: 'egn2-3',
      title: 'Przyzwyczajenie: be used to vs get used to (+ -ing / noun)',
      badge: 'Pułapka CKE',
      intro:
        'Mimo niemal identycznego wyglądu `used to + V1` (dawniej robiłem) nie ma nic wspólnego z konstrukcją `be/get used to + -ing / rzeczownik` (jestem przyzwyczajony / przyzwyczajam się). Tu słówko **to** jest przyimkiem, więc wymaga końcówki **-ing**!',
      blocks: [
        {
          type: 'table',
          title: 'Porównanie: used to vs be used to vs get used to',
          headers: ['Konstrukcja', 'Znaczenie', 'Co stoi po „to”?', 'Przykład'],
          rows: [
            [
              '`used to`',
              'Dawny nawyk lub stan (kiedyś tak było)',
              'Bezokolicznik (**V1**)',
              '`I used to wake up at 5 a.m.` (kiedyś wstawałem)',
            ],
            [
              '`be used to`',
              'Być przyzwyczajonym (stan — już mnie to nie dziwi/nie męczy)',
              'Rzeczownik, zaimek lub **V-ing**',
              '`I am used to waking up at 5 a.m.` (jestem przyzwyczajony)',
            ],
            [
              '`get used to`',
              'Przyzwyczajać się (proces adaptacji w dowolnym czasie)',
              'Rzeczownik, zaimek lub **V-ing**',
              '`It took me months to get used to driving on the left.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Jak odmieniać be/get used to w transformacjach CKE PR?',
          items: [
            '`be used to` i `get used to` działają w **każdym czasie**: `I am still getting used to...`, `You will soon get used to...`, `She wasn’t used to working night shifts.`',
            'Przymiotnik `accustomed to` działa identycznie jak `used to` (wymaga `-ing` / rzeczownika): `He is accustomed to speaking in public.`',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf2-1',
      front: 'Czym różnią się zdania `When I got home, he cooked dinner` i `When I got home, he had cooked dinner`?',
      back: 'Pierwsze: wróciłem i **dopiero potem** zaczął gotować. Drugie: gdy wróciłem, obiad **był już ugotowany** (czynność wcześniejsza).',
      hint: 'Past Simple = kolejność; Past Perfect = wcześniejszość.',
      category: 'Past Perfect',
      speak: 'When I arrived home, my flatmate had already cooked dinner.',
    },
    {
      id: 'egf2-2',
      front: 'Dlaczego zdanie `I would have a bicycle when I was seven` jest błędne?',
      back: '`would` dla dawnych nawyków nie łączy się z czasownikami statycznymi (posiadanie, stany). Poprawnie: `I used to have a bicycle.`',
      hint: 'Czy *have* (= posiadać) to czynność czy stan?',
      category: 'used to vs would',
      speak: 'I used to have a red bicycle when I was seven.',
    },
    {
      id: 'egf2-3',
      front: 'Jak poprawnie tworzymy przeczenie i pytanie z `used to`?',
      back: '`didn’t use to + V1` oraz `Did + podmiot + use to + V1` (bez końcowego `-d` w *use*!).',
      hint: 'Operator did przejmuje formę przeszłą.',
      category: 'used to',
      speak: 'Did you use to play chess at primary school?',
    },
    {
      id: 'egf2-4',
      front: 'Co stoi po `be used to` oraz `get used to`?',
      back: 'Rzeczownik, zaimek lub czasownik z końcówką **-ing** (Gerund), ponieważ `to` jest tu przyimkiem.',
      hint: 'Zastąp w myślach wyrazem *it* — skoro pasuje *to it*, po *to* idzie *-ing*.',
      category: 'be / get used to',
      speak: 'She is not used to speaking in front of a large audience.',
    },
    {
      id: 'egf2-5',
      front: 'Jaka jest różnica między `be used to` a `get used to`?',
      back: '**be used to** = być już przyzwyczajonym (stan); **get used to** = dopiero się przyzwyczajać (proces).',
      hint: 'Stan vs proces zmiany.',
      category: 'be / get used to',
      speak: 'It took me several weeks to get used to the humid climate.',
    },
    {
      id: 'egf2-6',
      front: 'Kiedy używamy `Past Perfect Continuous` zamiast `Past Perfect Simple`?',
      back: 'Gdy chcemy podkreślić **długotrwały proces** przed momentem w przeszłości lub wyjaśnić **widoczny ślad/skutek** w przeszłości (np. zmęczenie, brud).',
      hint: 'Np. mokra ulica, bo wcześniej padało.',
      category: 'Past Perfect Continuous',
      speak: 'The pavements were wet because it had been raining all night.',
    },
    {
      id: 'egf2-7',
      front: 'Jaki jest formalny synonim `be used to` często spotykany na poziomie C1?',
      back: '`be accustomed to + -ing / noun` (oraz `get/grow accustomed to`).',
      hint: 'Zaczyna się na a-.',
      category: 'C1 Słownictwo',
      speak: 'Diplomats are accustomed to working under immense pressure.',
    },
    {
      id: 'egf2-8',
      front: 'Jakiego czasu użyjemy po `That was the second time...`?',
      back: '**Past Perfect**: `That was the second time I had forgotten my passport.`',
      hint: 'W teraźniejszości *This is the first time* bierze Present Perfect; w przeszłości cofamy o jeden stopień.',
      category: 'Past Perfect',
      speak: 'That was the second time he had missed his connecting flight.',
    },
    {
      id: 'egf2-9',
      front: 'Dlaczego nie można użyć `used to` w zdaniu: „W zeszłym roku byłem w Londynie pięć razy”?',
      back: 'Ponieważ podana jest **konkretna liczba powtórzeń** i zamknięty przedział czasu (*last year*). Poprawnie: `I went to London five times last year.`',
      hint: 'Konkretna liczba zdarzeń wymusza Past Simple.',
      category: 'used to vs Past Simple',
      speak: 'We visited Edinburgh three times during our gap year.',
    },
    {
      id: 'egf2-10',
      front: 'Co oznacza `Past Continuous` w pytaniu `I was wondering if you could help me`?',
      back: 'To konstrukcja **grzecznościowa** (distancing) sprawiająca, że prośba brzmi uprzejmiej i mniej bezpośrednio niż `I wonder`.',
      hint: 'Dotyczy teraźniejszej prośby, mimo formy przeszłej.',
      category: 'Past Continuous',
      speak: 'I was wondering if you could lend me your notes for a day.',
    },
    {
      id: 'egf2-11',
      front: 'Jak w mowie potocznej i zadaniach CKE można wyrazić ciągłą czynność z przeszłości, używając `always + Past Continuous`?',
      back: 'Wyraża **irytujący dawny nawyk**: `My old boss was always calling me at weekends.`',
      hint: 'Przeszły odpowiednik irytującego nawyku z Present Continuous.',
      category: 'Past Continuous',
      speak: 'My flatmate was always borrowing my charger without asking.',
    },
    {
      id: 'egf2-12',
      front: 'Jak przetłumaczysz: „Ledwo wyszedłem z domu, zaczęło padać” (z Past Perfect)?',
      back: '`Hardly had I left the house when it started to rain.` lub `I had no sooner left the house than it started to rain.`',
      hint: 'Past Perfect świetnie łączy się z *hardly/no sooner*.',
      category: 'C1 Past Perfect',
      speak: 'We had barely sat down when the fire alarm went off.',
    },
  ],

  quiz: [
    {
      id: 'egq2-1',
      q: 'Uzupełnij zdanie: „Before moving to Warsaw, Anna _____ in a tiny mountain village.”',
      options: [
        'would live',
        'was used to live',
        'used to live',
        'got used to live',
      ],
      correct: 2,
      explanation: '*live* jest czasownikiem statycznym (stan), więc nie można użyć `would`. Po `used to` stawiamy bezokolicznik `live`, natomiast `was used to` i `got used to` wymagałyby `-ing` (*living*).',
      examTip: 'Sprawdź zarówno rodzaj czasownika (stan/czynność), jak i formę po *to*.',
    },
    {
      id: 'egq2-2',
      q: 'Wybierz poprawną formę: „When I finally reached the station, the express train _____ ten minutes earlier.”',
      options: [
        'left',
        'was leaving',
        'had left',
        'has left',
      ],
      correct: 2,
      explanation: 'Wyjazd pociągu nastąpił *wcześniej* niż dotarcie na stację (*reached*). Czynność zaprzeszła wymaga Past Perfect (*had left*).',
      examTip: 'Wyrażenie `ten minutes earlier` przy narracji w Past Simple to mocny sygnał Past Perfect.',
    },
    {
      id: 'egq2-3',
      q: 'Uzupełnij: „At first the noise from the motorway bothered me, but now I _____ it.”',
      options: [
        'used to',
        'am used to',
        'would be used to',
        'use to',
      ],
      correct: 1,
      explanation: 'Mowa o obecnym stanie przyzwyczajenia („teraz jestem do tego przyzwyczajony”) → `am used to + it`.',
      examTip: 'Słówko *now* wyklucza dawny nawyk `used to`.',
    },
    {
      id: 'egq2-4',
      q: 'Które zdanie zawiera błąd?',
      options: [
        'Did your parents use to grow their own vegetables?',
        'When we were kids, Dad would read us stories every night.',
        'She is slowly getting used to live on her own.',
        'He was out of breath because he had been sprinting.',
      ],
      correct: 2,
      explanation: 'Po `get used to` musi stać forma `-ing` (*getting used to living*), ponieważ `to` jest tu przyimkiem.',
      examTip: 'Na CKE zawsze sprawdzaj, czy po *be/get used to* stoi czasownik z końcówką *-ing*.',
    },
    {
      id: 'egq2-5',
      q: 'Uzupełnij: „Paul _____ in the garden all afternoon, which explained why his boots were covered in mud.”',
      options: [
        'worked',
        'had been working',
        'used to work',
        'would work',
      ],
      correct: 1,
      explanation: 'Błoto na butach w przeszłości (*were*) to widoczny ślad po długiej czynności bezpośrednio wcześniejszej → Past Perfect Continuous.',
      examTip: 'Pytaj: czy widzę skutek procesu w momencie z przeszłości?',
    },
    {
      id: 'egq2-6',
      q: 'Wybierz zdanie, w którym `would` jest użyte POPRAWNIE jako dawny nawyk:',
      options: [
        'My uncle would be a professional violinist.',
        'We would spend every August at my grandmother’s farm.',
        'Did you would visit her often?',
        'She would hate spicy food as a child.',
      ],
      correct: 1,
      explanation: '*spend* to powtarzalna czynność, więc `would` jest idealne. W opcjach A i D mamy stany (*be, hate*), a w C błędne pytanie z `would`.',
      examTip: 'W pytaniach o nawyki z przeszłości używaj wyłącznie `Did ... use to?`.',
    },
    {
      id: 'egq2-7',
      q: 'Uzupełnij: „That was the very first time I _____ an authentic Japanese tea ceremony.”',
      options: [
        'have witnessed',
        'witnessed',
        'had witnessed',
        'was witnessing',
      ],
      correct: 2,
      explanation: '`That was the first time...` wprowadza perspektywę przeszłą, dlatego cofamy Present Perfect do Past Perfect (*had witnessed*).',
      examTip: '`This is the first time` → Present Perfect; `That was the first time` → Past Perfect.',
    },
    {
      id: 'egq2-8',
      q: 'Wybierz najlepsze uzupełnienie: „I found the night shifts exhausting at first, because I _____ working until 6 a.m.”',
      options: [
        'didn’t use to',
        'wasn’t used to',
        'wouldn’t be',
        'hadn’t been',
      ],
      correct: 1,
      explanation: 'Po luce stoi gerund `working`, co automatycznie wymaga konstrukcji `be used to` w odpowiednim czasie przeszłym (`wasn’t used to`).',
      examTip: 'Obecność `-ing` bezpośrednio po luce eliminuje `didn’t use to` (które wymaga V1).',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-02-1',
      topicId: 'egn2-3',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: get used to',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby znaczyło to samo co pierwsze, używając podanego słowa.\n\n**Zdanie wyjściowe:** It was difficult for Tom to adapt to wearing a uniform every day.\n**Słowo klucz:** `GET`\n\n**Uzupełnij lukę:** Tom found it difficult ____________________________ a uniform every day.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. to get used to wearing',
      expectedText: [
        'to get used to wearing',
        'getting used to wearing',
      ],
      officialAnswer: 'to get used to wearing',
      hint: 'Po `find it difficult` stawiamy bezokolicznik `to...`, a słówko `adapt to` zastępujemy przez `get used to + -ing`.',
      solutionSteps: [
        'Konstrukcja bazowa: `find it + przymiotnik + to + V1` → `found it difficult to...`.',
        '`adapt to` (przyzwyczaić się) zamieniamy na `get used to`.',
        'Ponieważ `to` jest przyimkiem, czasownik `wear` otrzymuje końcówkę `-ing`: `to get used to wearing`.',
      ],
      ckeKey: [
        '1 pkt — poprawna struktura `to get used to wearing`.',
        '0 pkt — `to get used to wear` (błąd bezokolicznika zamiast gerundu).',
      ],
    },
    {
      id: 'cke-engg-02-2',
      topicId: 'egn2-2',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: used to (przeczenie)',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie z użyciem słowa klucza.\n\n**Zdanie wyjściowe:** In the past, Sarah wasn’t as confident as she is now.\n**Słowo klucz:** `USE`\n\n**Uzupełnij lukę:** Sarah ____________________________ as confident as she is now.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. did not use to be',
      expectedText: [
        'did not use to be',
        "didn't use to be",
      ],
      officialAnswer: "didn't use to be",
      hint: 'Przeczenie od `used to` tworzymy przez `didn’t use to + V1` (czasownik `be` musi pojawić się w luce!).',
      solutionSteps: [
        'Dawny stan w przeczeniu („kiedyś nie była”) oddajemy przez `didn’t use to be`.',
        'Słowo klucz `USE` nie może mieć dopisanego `-d`, bo w przeczeniu występuje `did`.',
        'Nie zapomnij o czasowniku `be` przed przymiotnikiem `as confident`.',
      ],
      ckeKey: [
        '1 pkt — `did not use to be` lub `didn’t use to be`.',
        '0 pkt — `didn’t used to be` lub brak `be`.',
      ],
    },
    {
      id: 'cke-engg-02-3',
      topicId: 'egn2-1',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: Past Perfect Continuous',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz fragment w nawiasie na język angielski.\n\nWhen the rescue helicopter finally spotted the climbers, they **(błądzili po górach od ponad pięciu godzin)** in thick fog.',
      inputLabel: 'Wpisz angielskie tłumaczenie:',
      placeholder: 'np. had been wandering in the mountains for over five hours',
      expectedText: [
        'had been wandering in the mountains for over five hours',
        'had been wandering through the mountains for over five hours',
        'had been wandering around the mountains for over five hours',
        'had been wandering in the mountains for more than five hours',
        'had been getting lost in the mountains for over five hours',
      ],
      officialAnswer: 'had been wandering in the mountains for over five hours',
      hint: 'Czynność trwała nieprzerwanie przed momentem w przeszłości (`spotted`) i podano czas trwania (`od ponad pięciu godzin`) → użyj Past Perfect Continuous + `for`.',
      solutionSteps: [
        'Punkt odniesienia w przeszłości to `spotted` (Past Simple) → wcześniejszy proces o podanej długości wymaga **Past Perfect Continuous** (`had been + -ing`).',
        '„błądzić” to `wander` (lub `roam`).',
        'Polskie „od pięciu godzin” (przedział czasu, a nie konkretny punkt startu) tłumaczymy przyimkiem **for**: `for over five hours` / `for more than five hours`.',
      ],
      ckeKey: [
        '1 pkt — poprawne użycie Past Perfect Continuous (`had been wandering...`) oraz `for over/more than five hours`.',
        '0 pkt — użycie `since five hours` albo Present Perfect Continuous (`have been`).',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 2: Czasy przeszłe i nawyki',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-02-1',
        title: 'Transformacja ze słowem ACCUSTOMED',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `ACCUSTOMED`:\nLiving in a noisy city centre is nothing new for Alex.\nAlex ____________________________ in a noisy city centre.',
        roundingRule: 'Wpisz wyłącznie brakujący fragment.',
        expectedText: [
          'is accustomed to living',
          "'s accustomed to living",
        ],
        officialAnswer: 'is accustomed to living',
        shortExplanation:
          '`be accustomed to + -ing` jest formalnym odpowiednikiem `be used to + -ing`.',
      },
      {
        id: 'ex-engg-02-2',
        title: 'Wybór: would vs used to',
        maxPoints: 1,
        prompt:
          'W którym zdaniu NIE można wstawić słowa `would`?',
        options: [
          'After school, we _____ always buy ice cream at the corner shop.',
          'Before the renovation, there _____ be an old fountain in the square.',
          'Whenever it rained, my grandmother _____ bake apple pie.',
          'On Sundays, they _____ walk along the river for hours.',
        ],
        correct: 1,
        officialAnswer: 'Before the renovation, there used to be an old fountain...',
        shortExplanation:
          '`there be` opisuje dawny stan istnienia obiektu — ze stanami używamy wyłącznie `used to`, nigdy `would`.',
      },
      {
        id: 'ex-engg-02-3',
        title: 'Tłumaczenie fragmentu: Past Perfect',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie:\nI couldn’t enter the flat because I **(zapomniałem zabrać)** my spare key from the office.',
        roundingRule: 'Wpisz tłumaczenie w odpowiednim czasie przeszłym.',
        expectedText: [
          'had forgotten to take',
          'had forgotten to bring',
          'forgot to take',
        ],
        officialAnswer: 'had forgotten to take',
        shortExplanation:
          'Zapomnienie klucza wydarzyło się przed próbą wejścia (`couldn’t enter`) → `had forgotten to take` (`forget to do` = zapomnieć coś zrobić).',
      },
      {
        id: 'ex-engg-02-4',
        title: 'Uprzejme pytanie w Past Continuous',
        maxPoints: 1,
        prompt:
          'Wybierz najbardziej uprzejmą i naturalną formę prośby na poziomie B2+/C1: „Excuse me, I _____ if you had a spare copy of the timetable.”',
        options: [
          'wondered',
          'had wondered',
          'was wondering',
          'used to wonder',
        ],
        correct: 2,
        officialAnswer: 'was wondering',
        shortExplanation:
          '`I was wondering if...` to klasyczna struktura dystansująca, łagodząca prośbę w języku angielskim.',
      },
      {
        id: 'ex-engg-02-5',
        title: 'Transformacja ze słowem HAD',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `HAD`:\nShe started writing her novel and two years later she published it.\nBy the time she published her novel, she ____________________________ it for two years.',
        roundingRule: 'Wpisz wyłącznie brakujący fragment.',
        expectedText: [
          'had been writing',
          'had written',
        ],
        officialAnswer: 'had been writing',
        shortExplanation:
          '`By the time + Past Simple` + określenie czasu trwania (`for two years`) wymaga **Past Perfect Continuous** (`had been writing`).',
      },
    ],
  },
};
