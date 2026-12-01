export const eg07GerundInfinitiveImieslowy = {
  id: 'engg-07',
  displayNum: 7,
  code: 'DZIAŁ 7',
  title: 'Gerund (-ing), Bezokolicznik oraz Participle Clauses',
  subtitle:
    'Czasowniki z -ing i to-infinitive, zmiana znaczenia (stop/remember/regret/try/mean), bare infinitive, konstrukcje z przyimkiem „to” + -ing oraz imiesłowowe równoważniki zdań.',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn7-1',
      title: 'Gerund (-ing) vs Bezokolicznik (to + V1 / bare V1)',
      badge: 'Fundament B2+',
      intro:
        'Wybór między formą z końcówką `-ing` a bezokolicznikiem z `to` lub bez `to` (*bare infinitive*) to jedna z najczęstszych osi testów leksykalno-gramatycznych CKE. Na poziomie B2+/C1 liczy się także odróżnienie `to` jako części bezokolicznika od `to` będącego **przyimkiem**.',
      blocks: [
        {
          type: 'table',
          title: 'Najczęstsze grupy czasowników i zwrotów (B2+/C1)',
          headers: ['Forma', 'Typowe czasowniki i zwroty CKE', 'Przykład'],
          rows: [
            [
              '**Gerund (`-ing`)**',
              '`avoid, admit, deny, fancy, imagine, involve, miss, postpone, risk, suggest, can’t stand, can’t help, it’s no use / worth`',
              '`It’s no use complaining; the decision is final.`',
            ],
            [
              '**`to`-Infinitive**',
              '`afford, agree, arrange, attempt, claim, decide, deserve, fail, hesitate, manage, pretend, refuse, tend, threaten`',
              '`She pretended not to notice the mistake.`',
            ],
            [
              '**Bare Infinitive (`V1` bez `to`)**',
              '`let sb do, make sb do` (strona czynna!), `had better, would rather, why not`, zmysły (`see/hear sb do` — cała akcja)',
              '`You had better check the brakes before setting off.`',
            ],
            [
              '**Przyimek `to` + `-ing`!**',
              '`look forward to, be/get used to, be accustomed to, object to, admit to, confess to, be committed to, with a view to`',
              '`We look forward to hearing from you soon.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: Perfect Gerund / Perfect Infinitive oraz „worth”',
          items: [
            'Przymiotnik **`worth`** łączy się z formą czynną `-ing` mimo znaczenia biernego: `This documentary is definitely worth watching.` (NIGDY *worth to watch* ani *worth being watched*!).',
            'Konstrukcja `be seen/heard + V-ing` (fragment czynności w toku) vs `be seen/heard + V1` (cała czynność od początku do końca): `I saw him crossing the street` vs `I saw him cross the street.`',
          ],
        },
      ],
    },
    {
      id: 'egn7-2',
      title: 'Czasowniki ze zmianą znaczenia: stop, remember, regret, try, mean, go on',
      badge: 'CKE Pewniak',
      intro:
        'Siedem czasowników zmienia znaczenie w zależności od tego, czy następuje po nich `-ing` (zazwyczaj czynność **wcześniejsza / proces / eksperyment**), czy `to + V1` (czynność **późniejsza / cel / obowiązek**).',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'remember / forget',
              desc: 'Pamiętać/zapomnieć o przeszłym wspomnieniu (`-ing`) vs o obowiązku do wykonania (`to + V1`).',
              details: {
                summary: 'Sprawdź kolejność w czasie: czy najpierw pamiętasz, czy najpierw robisz?',
                bullets: [
                  '`I’ll never forget meeting the astronaut.` (wspomnienie z przeszłości)',
                  '`Don’t forget to lock the back door.` (obowiązek na przyszłość)',
                  '`I remember locking the door.` (= pamiętam, że go zamknąłem) vs `I remembered to lock it.` (= przypomniałem sobie i zamknąłem).',
                ],
                essayUse: 'W CKE PR szukaj zwrotów typu `clearly recall / have a memory of` → zawsze `-ing`!',
              },
            },
            {
              term: 'regret / stop',
              desc: '`regret + -ing` (żałować przeszłości) vs `regret to inform` (przykrość teraz); `stop + -ing` (rzucić) vs `stop to + V1` (zatrzymać się w celu).',
              details: {
                summary: '`stop to do` to w istocie okolicznik celu („zatrzymać się, ŻEBY coś zrobić”).',
                bullets: [
                  '`I regret spending so much on gadgets.` (żałuję czynu z przeszłości)',
                  '`We regret to inform you that your application was unsuccessful.` (formalna formuła)',
                  '`He stopped smoking` (rzucił palenie) vs `He stopped to smoke` (zatrzymał się, żeby zapalić).',
                ],
                essayUse: 'Formuła `regret to say / inform / announce` często otwiera oficjalne pisma CKE.',
              },
            },
            {
              term: 'try / mean / go on',
              desc: '`try -ing` (wypróbować metodę) vs `try to V1` (wysilać się); `mean -ing` (oznaczać/wiązać się) vs `mean to V1` (zamierzać).',
              details: {
                summary: 'To najtrudniejsza trójka w testach wyboru CKE PR.',
                bullets: [
                  '`Try restarting the router.` (przetestuj sposób) vs `I tried to lift the crate, but it was too heavy.` (podjąłem wysiłek).',
                  '`Accepting this job means moving to Berlin.` (wiąże się z) vs `I didn’t mean to offend you.` (nie miałem zamiaru).',
                  '`She went on talking for an hour.` (kontynuowała) vs `After explaining theory, he went on to discuss examples.` (przeszedł do nowego etapu).',
                ],
                essayUse: 'W tłumaczeniach pamiętaj: „nie chciałem / nie miałem zamiaru” = `didn’t mean to + V1`.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'egn7-3',
      title: 'Participle Clauses (Imiesłowowe równoważniki zdań — C1)',
      badge: 'Styl C1',
      intro:
        'W rozprawkach, artykułach i transformacjach C1 długie zdania czasowe lub przyczynowe skraca się za pomocą **imiesłowów** (`V-ing`, `V3`, `Having + V3`). Warunek bezwzględny: **podmiot obu części zdania musi być ten sam!**',
      blocks: [
        {
          type: 'table',
          title: '4 typy Participle Clauses (zastępujące zdania podrzędne)',
          headers: ['Typ imiesłowu', 'Znaczenie', 'Przykład C1'],
          rows: [
            [
              '**Present Participle** (`V-ing`)',
              'Czynność równoczesna lub przyczyna (strona czynna).',
              '`Walking through the forest, we spotted a deer.` / `Not knowing the language, he used gestures.`',
            ],
            [
              '**Past Participle** (`V3`)',
              'Znaczenie bierne (zamiast *Because/If it was V3...*).',
              '`Built in 1890, the bridge still carries heavy traffic.`',
            ],
            [
              '**Perfect Participle** (`Having + V3`)',
              'Czynność wyraźnie **wcześniejsza** od głównej (strona czynna).',
              '`Having finished her degree, Maya moved to Zurich.` (= After she had finished...)',
            ],
            [
              '**Passive Perfect** (`Having been + V3`)',
              'Czynność wcześniejsza w **stronie biernej**.',
              '`Having been warned about the storm, they stayed indoors.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Pułapka logiczna (Dangling Participle): sprawdź podmiot po przecinku!',
          items: [
            'Zdanie *Driving down the motorway, a deer suddenly jumped out* oznacza absurdalnie, że to **jeleń prowadził samochód**! Poprawnie: `Driving down the motorway, WE suddenly saw a deer jump out.`',
            'W przeczeniu imiesłowowym `Not` stoi zawsze na samym początku: `Not having received a reply, she sent a reminder.`',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf7-1',
      front: 'Jaka jest różnica między `stop smoking` a `stop to smoke`?',
      back: '**stop smoking** = przestać palić (rzucić nałóg); **stop to smoke** = zatrzymać się (w drodze/pracy), żeby zapalić.',
      hint: '`to + V1` wyraża cel zatrzymania się.',
      category: 'Zmiana znaczenia',
      speak: 'On our way to Gdańsk, we stopped to admire the castle.',
    },
    {
      id: 'egf7-2',
      front: 'Czym różnią się `remember locking` i `remember to lock`?',
      back: '**remember locking** = pamiętać z przeszłości, że zamknąłem (wspomnienie); **remember to lock** = nie zapomnieć zamknąć (obowiązek).',
      hint: 'Wspomnienie wstecz vs obowiązek naprzód.',
      category: 'Zmiana znaczenia',
      speak: 'Please remember to switch off the projector after the presentation.',
    },
    {
      id: 'egf7-3',
      front: 'Kiedy używamy `try + -ing`, a kiedy `try + to + V1`?',
      back: '**try + -ing** = wypróbować coś jako eksperyment/metodę (*Try adding lemon*); **try + to + V1** = starać się, podejmować trud (*Try to lift it*).',
      hint: 'Eksperyment vs wysiłek.',
      category: 'Zmiana znaczenia',
      speak: 'If the screen freezes, try holding the power button for ten seconds.',
    },
    {
      id: 'egf7-4',
      front: 'Jaka jest różnica między `mean + -ing` a `mean + to + V1`?',
      back: '**mean + -ing** = oznaczać, wiązać się z (*means waking up early*); **mean + to + V1** = mieć zamiar, chcieć (*I didn’t mean to hurt you*).',
      hint: 'Konsekwencja vs intencja.',
      category: 'Zmiana znaczenia',
      speak: 'Accepting the promotion means relocating to another city.',
    },
    {
      id: 'egf7-5',
      front: 'Jakiej formy czasownika wymaga konstrukcja `look forward to` oraz `with a view to`?',
      back: '**Gerund (`-ing`)** (lub rzeczownik), ponieważ w obu zwrotach `to` jest przyimkiem.',
      hint: 'Nie daj się zwieść słówku *to* na końcu zwrotu!',
      category: 'Przyimek to + -ing',
      speak: 'The local council opened a new hub with a view to supporting startups.',
    },
    {
      id: 'egf7-6',
      front: 'Jak poprawnie użyjesz przymiotnika `worth` w zdaniu „Ten raport warto przeczytać”?',
      back: '`This report is worth reading.` (zawsze `worth + -ing`, w formie czynnej, bez `to` i bez `being`!).',
      hint: 'Bez *to* i bez strony biernej!',
      category: 'Gerund',
      speak: 'The exhibition at the National Museum is well worth visiting.',
    },
    {
      id: 'egf7-7',
      front: 'Kiedy w Participle Clause używamy `Having + V3` zamiast samego `V-ing`?',
      back: 'Gdy pierwsza czynność została **zakończona wyraźnie wcześniej** niż czynność ze zdania głównego: `Having packed his bags, he called a cab.`',
      hint: 'Zastępuje zdanie z *After he had packed...*.',
      category: 'Participle Clauses',
      speak: 'Having checked all the calculations, the engineer signed the report.',
    },
    {
      id: 'egf7-8',
      front: 'Jakie znaczenie ma imiesłów przeszły (`V3`) na początku zdania, np. `Written in simple English, the guide...`?',
      back: 'Znaczenie **bierne** (= *Because / Although it was written in simple English...*).',
      hint: 'Podmiot za przecinkiem (*the guide*) nie wykonuje czynności pisania, tylko jej podlega.',
      category: 'Participle Clauses',
      speak: 'Founded in the thirteenth century, the university attracts scholars worldwide.',
    },
    {
      id: 'egf7-9',
      front: 'Gdzie stawiamy `not` w przeczących Participle Clauses?',
      back: 'Na samym początku, **przed imiesłowem**: `Not knowing the answer, he stayed silent.` / `Not having seen her...`',
      hint: 'Nigdy po imiesłowie ani z *didn’t*.',
      category: 'Participle Clauses',
      speak: 'Not wishing to disturb the meeting, she quietly slipped out.',
    },
    {
      id: 'egf7-10',
      front: 'Co oznacza `I saw him cross the street` w odróżnieniu od `I saw him crossing the street`?',
      back: '`cross` (bare infinitive) = widziałem **całą** czynność od krawężnika do krawężnika; `crossing` = widziałem go **w trakcie** przechodzenia.',
      hint: 'Czasowniki zmysłów: całość (V1) vs fragment w toku (-ing).',
      category: 'Bare Infinitive',
      speak: 'We watched the rescue boat approach the rocky shore.',
    },
    {
      id: 'egf7-11',
      front: 'Czym różni się `go on + -ing` od `go on + to + V1`?',
      back: '**go on + -ing** = kontynuować tę samą czynność; **go on + to + V1** = przejść do **następnego, nowego etapu** lub tematu.',
      hint: 'Kontynuacja vs zmiana na kolejny krok.',
      category: 'Zmiana znaczenia',
      speak: 'After graduating in law, she went on to become a diplomat.',
    },
    {
      id: 'egf7-12',
      front: 'Jakiego typu bezokolicznika używamy po `had better` oraz `would rather`?',
      back: '**Gołego bezokolicznika (`bare infinitive`, bez `to`)**: `You’d better leave now.` / `You’d better not tell him.`',
      hint: 'Przeczenie: `had better NOT + V1`.',
      category: 'Bare Infinitive',
      speak: 'You had better not leave your valuables unattended on the beach.',
    },
  ],

  quiz: [
    {
      id: 'egq7-1',
      q: 'Uzupełnij: „I clearly remember _____ the front door before we got into the taxi, so the alarm must be faulty.”',
      options: [
        'to lock',
        'locking',
        'lock',
        'to have lock',
      ],
      correct: 1,
      explanation: 'Mowa o wyraźnym wspomnieniu czynności wykonanej w przeszłości (`clearly remember...`) → `remember + -ing`.',
      examTip: 'Słowa `clearly / vividly` przy *remember* niemal zawsze wskazują na wspomnienie (-ing).',
    },
    {
      id: 'egq7-2',
      q: 'Wybierz poprawną formę: „The charity launched the campaign with a view to _____ awareness of urban biodiversity.”',
      options: [
        'raise',
        'raising',
        'be raised',
        'having raised',
      ],
      correct: 1,
      explanation: 'Wyrażenie `with a view to` kończy się przyimkiem `to`, po którym zawsze stoi gerund (`raising`).',
      examTip: 'Zapamiętaj zwrot C1: `with a view to + -ing` (= w celu).',
    },
    {
      id: 'egq7-3',
      q: 'Uzupełnij zdanie imiesłowowe: „_____ all his savings on the failed startup, Tom had to look for a full-time job.”',
      options: [
        'Lost',
        'Having lost',
        'Being lost',
        'To lose',
      ],
      correct: 1,
      explanation: 'Utrata oszczędności jest czynnością czynną (Tom je stracił) i **wcześniejszą** od szukania pracy → `Having lost`.',
      examTip: 'Sprawdź podmiot po przecinku (`Tom`) oraz kolejność zdarzeń w czasie.',
    },
    {
      id: 'egq7-4',
      q: 'Które zdanie jest poprawne gramatycznie?',
      options: [
        'This historical novel is well worth to read.',
        'It’s no use to argue with someone who won’t listen.',
        'The director didn’t let the actors to improvise.',
        'We regret to inform you that all seats have been taken.',
      ],
      correct: 3,
      explanation: '`regret to inform` jest poprawną formułą grzecznościową. Błędy w pozostałych: `worth reading`, `no use arguing`, `let the actors improvise` (bez `to`).',
      examTip: 'Zawsze weryfikuj konstrukcję po `let`, `make`, `worth` i `it’s no use`.',
    },
    {
      id: 'egq7-5',
      q: 'Uzupełnij: „_____ from the hill above the bay, the medieval town looks like a postcard.”',
      options: [
        'Seeing',
        'Having seen',
        'Seen',
        'To see',
      ],
      correct: 2,
      explanation: 'Podmiotem za przecinkiem jest `the medieval town` (miasto **jest widziane** ze wzgórza, nie patrzy samo!) → strona bierna `Seen`.',
      examTip: 'Zawsze dopasuj stronę imiesłowu (`V-ing` czynna vs `V3` bierna) do podmiotu po przecinku!',
    },
    {
      id: 'egq7-6',
      q: 'Wybierz właściwą opcję: „Taking the night bus means _____ in Warsaw at 4 a.m., when the metro is still closed.”',
      options: [
        'to arrive',
        'arriving',
        'arrive',
        'to have arrived',
      ],
      correct: 1,
      explanation: '`mean + -ing` oznacza „wiązać się z / pociągać za sobą konsekwencję”.',
      examTip: '`mean to + V1` oznacza „zamierzać” (dotyczy osób, nie sytuacji).',
    },
    {
      id: 'egq7-7',
      q: 'Uzupełnij: „_____ what to say during the awkward silence, Julia simply smiled.”',
      options: [
        'Knowing not',
        'Not knowing',
        'Didn’t know',
        'Not to know',
      ],
      correct: 1,
      explanation: 'Przeczące zdanie imiesłowowe budujemy przez `Not + V-ing` na początku zdania.',
      examTip: 'Nigdy nie wstawiaj `don’t/didn’t` do imiesłowu!',
    },
    {
      id: 'egq7-8',
      q: 'Wybierz najlepsze uzupełnienie: „After discussing the budget, the committee went on _____ the marketing strategy.”',
      options: [
        'outlining',
        'to outline',
        'outline',
        'having outlined',
      ],
      correct: 1,
      explanation: 'Komisja zakończyła temat budżetu i przeszła do **nowego punktu** (strategii) → `go on + to + V1`.',
      examTip: 'Wskazówka w zdaniu: `After discussing X` oznacza zmianę tematu na Y.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-07-1',
      topicId: 'egn7-1',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: FORWARD (przyimek to + -ing)',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby zachowało sens zdania wyjściowego, używając słowa `FORWARD`.\n\n**Zdanie wyjściowe:** We are really excited about meeting our exchange partners next week.\n**Słowo klucz:** `FORWARD`\n\n**Uzupełnij lukę:** We are really ____________________________ our exchange partners next week.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. looking forward to meeting',
      expectedText: [
        'looking forward to meeting',
      ],
      officialAnswer: 'looking forward to meeting',
      hint: 'Zwrot `look forward to` w Present Continuous (`are ... looking forward to`) wymaga końcówki `-ing` po `to`.',
      solutionSteps: [
        '`be excited about` zamieniamy na `be looking forward to` (w Present Continuous, bo przed luką jest `are really`).',
        'Po przyimku `to` czasownik `meet` dostaje końcówkę `-ing`: `looking forward to meeting`.',
      ],
      ckeKey: [
        '1 pkt — `looking forward to meeting`.',
        '0 pkt — `looking forward to meet` (brak gerundu po przyimku `to`).',
      ],
    },
    {
      id: 'cke-engg-07-2',
      topicId: 'egn7-2',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: MEAN',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie z wykorzystaniem słowa klucza `MEAN`.\n\n**Zdanie wyjściowe:** I had no intention of revealing your secret to anyone.\n**Słowo klucz:** `MEAN`\n\n**Uzupełnij lukę:** I ____________________________ your secret to anyone.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: "np. didn't mean to reveal",
      expectedText: [
        "didn't mean to reveal",
        'did not mean to reveal',
      ],
      officialAnswer: "didn't mean to reveal",
      hint: '„Nie mieć zamiaru” w przeszłości (`had no intention of`) oddajemy przez `didn’t mean to + V1`.',
      solutionSteps: [
        'Znaczenie „nie zamierzać” wymaga konstrukcji `mean to + V1` (nie `-ing`!).',
        'Czas przeszły `had` zamieniamy na `didn’t mean to reveal`.',
      ],
      ckeKey: [
        '1 pkt — `didn’t mean to reveal` / `did not mean to reveal`.',
        '0 pkt — `didn’t mean revealing` (błędna składnia dla intencji).',
      ],
    },
    {
      id: 'cke-engg-07-3',
      topicId: 'egn7-3',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: Perfect Participle Clause',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz fragment w nawiasie na język angielski, stosując konstrukcję imiesłowową (bez użycia spójnika *after*).\n\n**(Przeczytawszy uważnie umowę)**, the freelance designer noticed a hidden penalty clause.',
      inputLabel: 'Wpisz angielskie tłumaczenie:',
      placeholder: 'np. Having read the contract carefully',
      expectedText: [
        'Having read the contract carefully',
        'Having carefully read the contract',
        'Reading the contract carefully',
      ],
      officialAnswer: 'Having read the contract carefully',
      hint: 'Imiesłów uprzedni (zrobiwszy coś wcześniej) tworzymy za pomocą `Having + V3`.',
      solutionSteps: [
        'Czynność czytania umowy zakończyła się przed zauważeniem klauzuli → Perfect Participle `Having + V3`.',
        'III forma od `read` to `read` (wymowa /red/).',
        'Łączymy: `Having read the contract carefully`.',
      ],
      ckeKey: [
        '1 pkt — `Having (carefully) read the contract (carefully)` lub `Reading the contract carefully`.',
        '0 pkt — użycie spójnika `After` wbrew poleceniu lub zła forma imiesłowu.',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 7: Gerund, Infinitive i Imiesłowy',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-07-1',
        title: 'Transformacja ze słowem USE',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę używając słowa `USE`:\nThere is no point in asking Luke for advice — he never listens.\nIt ____________________________ Luke for advice — he never listens.',
        roundingRule: 'Wpisz brakujący fragment (pamiętaj o formie po tym zwrocie!).',
        expectedText: [
          'is no use asking',
          "'s no use asking",
          'is of no use asking',
        ],
        officialAnswer: 'is no use asking',
        shortExplanation:
          'Zwrot `There is no point in + -ing` zastępujemy przez `It is no use + -ing` (`is no use asking`).',
      },
      {
        id: 'ex-engg-07-2',
        title: 'Imiesłów bierny vs czynny',
        maxPoints: 1,
        prompt:
          'Wybierz poprawny początek zdania: „_____ to the public in 1924, the botanical garden has since undergone three major restorations.”',
        options: [
          'Opening',
          'Having opened',
          'Opened',
          'To open',
        ],
        correct: 2,
        officialAnswer: 'Opened',
        shortExplanation:
          'Ogród botaniczny **został otwarty** (znaczenie bierne) w 1924 r., więc potrzebujemy imiesłowu przeszłego biernego `Opened`.',
      },
      {
        id: 'ex-engg-07-3',
        title: 'Tłumaczenie fragmentu: worth + -ing',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie:\nAlthough the climb is steep, the panoramic view from the ridge **(jest zdecydowanie wart zobaczenia)**.',
        roundingRule: 'Wpisz brakujący fragment po angielsku.',
        expectedText: [
          'is definitely worth seeing',
          'is certainly worth seeing',
          'is well worth seeing',
          'is definitely worth viewing',
        ],
        officialAnswer: 'is definitely worth seeing',
        shortExplanation:
          'Przymiotnik `worth` łączy się wyłącznie z gerundem w stronie czynnej (`is definitely worth seeing`).',
      },
      {
        id: 'ex-engg-07-4',
        title: 'Czasownik ze zmianą znaczenia: stop',
        maxPoints: 1,
        prompt:
          'Wybierz właściwą opcję: „During the four-hour drive, we only stopped once _____ some petrol.”',
        options: [
          'buying',
          'to buy',
          'buy',
          'having bought',
        ],
        correct: 1,
        officialAnswer: 'to buy',
        shortExplanation:
          'Zatrzymali się **po to, aby** kupić paliwo (okolicznik celu) → `stop + to + V1`.',
      },
      {
        id: 'ex-engg-07-5',
        title: 'Transformacja ze słowem BETTER',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `BETTER`:\nI strongly advise you not to reply to that email right away.\nYou ____________________________ to that email right away.',
        roundingRule: 'Wpisz brakujący fragment.',
        expectedText: [
          'had better not reply',
          "'d better not reply",
        ],
        officialAnswer: 'had better not reply',
        shortExplanation:
          'Silna rada z przeczeniem to `had better not + V1` (bez `to`!).',
      },
    ],
  },
};
