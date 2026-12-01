export const eg05MowaZalezna = {
  id: 'engg-05',
  displayNum: 5,
  code: 'DZIAŁ 5',
  title: 'Mowa zależna i czasowniki raportujące',
  subtitle:
    'Reguła Backshift, wyjątki od cofnięcia czasu, pytania pośrednie, rozkazy i prośby oraz zaawansowane czasowniki raportujące (deny, accuse, insist, suggest, advise).',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn5-1',
      title: 'Zasada Backshift, zaimki, czas i wyjątki (CKE PR)',
      badge: 'Fundament B2+',
      intro:
        'Gdy czasownik wprowadzający mowę zależną stoi w czasie przeszłym (`said, told, explained, admitted`), przesuwamy czasy o jeden krok wstecz (*Backshift*) oraz zmieniamy określenia czasu i miejsca. Równie ważne na poziomie C1 są sytuacje, w których **czasu NIE cofamy**.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-eng-reported-backshift',
          title: 'Rysunek 3. Mowa Zależna (Reported Speech) — Reguła Cofnięcia Czasów (Backshift)',
          caption: 'Przesunięcie czasów, czasowników modalnych i określeń czasu oraz szyk pytań pośrednich.',
        },
        {
          type: 'table',
          title: 'Zmiany czasów i okoliczników w Reported Speech',
          headers: ['Mowa niezależna (Direct)', 'Mowa zależna (Reported)', 'Przykład'],
          rows: [
            ['Present Simple / Continuous', 'Past Simple / Continuous', '`“I am leaving.”` → `She said she was leaving.`'],
            ['Past Simple / Present Perfect', 'Past Perfect (`had + V3`)', '`“I lost my key.”` → `He said he had lost his key.`'],
            ['`will / can / may / must`', '`would / could / might / had to`', '`“I must go.”` → `She said she had to go.`'],
            ['`now / today / here / this`', '`then / that day / there / that`', '`“See you tomorrow.”` → `...the next/following day.`'],
            ['`yesterday / last week / ago`', '`the day before / the previous week / before`', '`“Two days ago.”` → `...two days before / earlier.`'],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Kiedy NIE cofamy czasu mimo przeszłego „said”?',
          items: [
            'Gdy czasownik wprowadzający stoi w czasie teraźniejszym lub Present Perfect: `He says he is tired.`',
            'Gdy przytaczamy **prawdy ogólne i aktualne nadal fakty**: `The teacher explained that water boils at 100 degrees.`',
            'W modalach, które **nie mają formy przeszłej**: **`would, could, should, might, ought to, had better`** oraz w **II i III trybie warunkowym** (*If I were you...*, *If he had known...* zostają bez zmian!).',
          ],
        },
      ],
    },
    {
      id: 'egn5-2',
      title: 'Pytania zależne (Reported Questions) oraz rozkazy i prośby',
      badge: 'Pułapka Szyku',
      intro:
        'Najczęstszy błąd na maturze w pytaniach pośrednich i zależnych to zostawianie szyku pytającego z operatorem `do/does/did` lub inwersji. Pamiętaj: pytanie zależne staje się **zdaniem oznajmującym**!',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Pytania szczegółowe (Wh-questions)',
              desc: '`asked (sb) + wh-word + podmiot + orzeczenie` (bez `do/does/did`, bez znaku zapytania!).',
              details: {
                summary: 'Szyk podmiot → orzeczenie obowiązuje również po zwrotach grzecznościowych (`Could you tell me...`, `Do you know...`, `I wonder...`).',
                bullets: [
                  '`“Where did you buy it?”` → `She asked me where I had bought it.` (NIE: *where had I bought it*).',
                  '`“What time does the train leave?”` → `Could you tell me what time the train leaves?`',
                  'Uwaga na `who/what` jako podmiot: `“Who broke the vase?”` → `He asked who had broken the vase.`',
                ],
                essayUse: 'Szyk pytań pośrednich pojawia się niemal w każdym secie transformacji lub tłumaczeń CKE.',
              },
            },
            {
              term: 'Pytania ogólne (Yes/No) oraz rozkazy',
              desc: '`asked + if / whether + podmiot + orzeczenie` oraz `told / asked + osoba + (not) to + V1`.',
              details: {
                summary: '`whether` jest bardziej formalne od `if` i obowiązkowe przy `whether or not` oraz po przyimkach.',
                bullets: [
                  '`“Are you ready?”` → `He asked if / whether I was ready.`',
                  '`“Don’t touch that!”` → `She told / warned me NOT TO touch that.` (uwaga: `not` przed `to`!).',
                  'Różnica `say` vs `tell`: `say (that)...` / `say TO sb`, ale `tell sb (that)...` (nigdy *told to me*!).',
                ],
                essayUse: 'W CKE często testują pozycję przeczenia `not to`: `warned us not to leave`.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'egn5-3',
      title: 'Czasowniki raportujące (Reporting Verbs): wzorce składniowe C1',
      badge: 'Klucz do CKE PR',
      intro:
        'Na maturze rozszerzonej zwykłe *said* i *asked* zastępuje się precyzyjnymi czasownikami raportującymi (*deny, accuse, insist, apologise, advise, suggest, threaten*). Każdy z nich wymusza konkretny schemat gramatyczny po sobie!',
      blocks: [
        {
          type: 'table',
          title: '5 grup czasowników raportujących (wzorce CKE)',
          headers: ['Schemat składniowy', 'Czasowniki', 'Przykład wzorcowy'],
          rows: [
            [
              '**verb + (not) to + V1**',
              '`agree, refuse, offer, promise, threaten, claim`',
              '`He refused to sign the contract.` / `She threatened to call the police.`',
            ],
            [
              '**verb + sb + (not) to + V1**',
              '`advise, encourage, remind, warn, invite, persuade, order, urge`',
              '`They advised us not to invest in that startup.`',
            ],
            [
              '**verb + (not) -ing**',
              '`admit, deny, suggest, recommend, regret`',
              '`He denied having stolen / stealing the files.`',
            ],
            [
              '**verb + przyimek + -ing**',
              '`apologise (to sb) for, insist on, boast about, complain about, object to, confess to`',
              '`She insisted on paying the bill.` / `He apologised for being late.`',
            ],
            [
              '**verb + sb + przyimek + -ing**',
              '`accuse sb of, blame sb for, congratulate sb on, warn sb against, praise sb for`',
              '`They accused him of leaking the exam paper.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Pułapka CKE: suggest / recommend + (that) + sb + (should) + V1',
          items: [
            'Po `suggest` oraz `recommend` **NIGDY** nie stawiamy `sb to do`! Poprawne są tylko dwie ścieżki: **1)** `suggest + -ing` (`He suggested taking a taxi`), albo **2)** `suggest (that) + podmiot + (should) + V1` (`He suggested that we (should) take a taxi` — działa też w przeszłości!).',
            'To samo dotyczy `insist`: `insist on + -ing` LUB `insist that + podmiot + (should) + V1`.',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf5-1',
      front: 'Jaka jest żelazna różnica składniowa między `say` a `tell`?',
      back: '**tell + osoba** (`He told me that...`), nigdy *tell to me*. **say + (to + osoba) + that...** (`He said (to me) that...`).',
      hint: 'Czy po czasowniku od razu stoi dopełnienie osobowe?',
      category: 'Podstawy',
      speak: 'She told me that the flight had been rescheduled.',
    },
    {
      id: 'egf5-2',
      front: 'Jak poprawnie przekształcisz pytanie `“Where did you put my glasses?”` na mowę zależną?',
      back: '`He asked me where I had put his glasses.` (szyk oznajmujący bez `did` + cofnięcie Past Simple do Past Perfect).',
      hint: 'Najpierw podmiot, potem czasownik.',
      category: 'Pytania zależne',
      speak: 'He asked me where I had left the spare keys.',
    },
    {
      id: 'egf5-3',
      front: 'Dlaczego zdanie `She suggested me to book a hotel` jest błędne i jak je poprawić?',
      back: '`suggest` nie łączy się z `sb to do`. Poprawnie: `She suggested booking a hotel` lub `She suggested (that) I (should) book a hotel.`',
      hint: 'Użyj `-ing` albo `that + should + V1`.',
      category: 'Reporting Verbs',
      speak: 'The travel agent suggested booking the ferry tickets in advance.',
    },
    {
      id: 'egf5-4',
      front: 'Jakiego przyimka wymaga `accuse` oraz `congratulate`?',
      back: '`accuse sb OF + -ing` (oskarżyć o) oraz `congratulate sb ON + -ing` (pogratulować czegoś).',
      hint: 'Nie tłumacz dosłownie polskiego „o” czy „za”!',
      category: 'Reporting Verbs',
      speak: 'The journalist accused the minister of concealing the truth.',
    },
    {
      id: 'egf5-5',
      front: 'Jak po czasowniku raportującym przekażesz zaprzeczenie czynności z przeszłości za pomocą `deny`?',
      back: '`deny + -ing` lub `deny + having + V3` (albo `deny that...`): `He denied breaking / having broken the window.`',
      hint: 'Czasownik *deny* jest już zaprzeczony znaczeniowo — bez *not*!',
      category: 'Reporting Verbs',
      speak: 'The suspect denied having seen the victim that evening.',
    },
    {
      id: 'egf5-6',
      front: 'Jaki jest schemat dla rozkazów i zakazów w mowie zależnej (np. `“Don’t open that file!”`)?',
      back: '`warned / told + sb + NOT TO + V1`: `He warned us not to open that file.`',
      hint: '`not` stoi ZAWSZE przed `to`.',
      category: 'Rozkazy i prośby',
      speak: 'The instructor told us not to touch the high-voltage cable.',
    },
    {
      id: 'egf5-7',
      front: 'Jakie przyimki łączą się z `insist`, `apologise` i `blame`?',
      back: '`insist ON + -ing`, `apologise (to sb) FOR + -ing`, `blame sb FOR + -ing`.',
      hint: 'Zapamiętaj trójkę: insist ON, apologise FOR, blame FOR.',
      category: 'Reporting Verbs',
      speak: 'The manager insisted on checking every invoice personally.',
    },
    {
      id: 'egf5-8',
      front: 'Co dzieje się w mowie zależnej z czasownikami `would, could, should, might` oraz II/III trybem warunkowym?',
      back: '**Nie cofają się** (zostają bez zmian): `“I would help you.”` → `He said he would help me.`',
      hint: 'Te czasowniki są już w formie dystansującej/przeszłej.',
      category: 'Wyjątki Backshift',
      speak: 'She said that if she had more time, she would join the choir.',
    },
    {
      id: 'egf5-9',
      front: 'Jak poprawnie użyć `object` w znaczeniu „sprzeciwiać się”?',
      back: '`object TO + -ing / noun`: `The residents objected to building a highway near the park.` (`to` jest przyimkiem!).',
      hint: 'Podobnie jak *look forward to* i *confess to*.',
      category: 'Reporting Verbs',
      speak: 'Several committee members objected to raising the membership fee.',
    },
    {
      id: 'egf5-10',
      front: 'Co dzieje się z `must` (obowiązek) oraz `must` (dedukcja) w mowie zależnej?',
      back: '`must` jako obowiązek cofa się zwykle do **`had to`**; `must` jako dedukcja (*He must be tired*) **zostaje jako `must`**.',
      hint: 'Obowiązek → had to; dedukcja → bez zmian.',
      category: 'Backshift Modali',
      speak: 'The doctor told me I had to take the antibiotics for seven days.',
    },
    {
      id: 'egf5-11',
      front: 'Kiedy musimy użyć `whether` zamiast `if` w pytaniu zależnym?',
      back: 'Przed **`or not`** (`whether or not`), po **przyimkach** (*depends on whether...*) oraz przed **bezokolicznikiem** (*I don’t know whether to stay*).',
      hint: 'Trzy pozycje zarezerwowane dla *whether*.',
      category: 'Pytania zależne',
      speak: 'I have not decided whether to accept the scholarship or stay here.',
    },
    {
      id: 'egf5-12',
      front: 'Jak użyjesz czasownika `warn` z przyimkiem w znaczeniu „ostrzec przed czymś”?',
      back: '`warn sb AGAINST + -ing / noun` (lub `warn sb about sth` / `warn sb not to do sth`).',
      hint: 'Forma `warn sb against doing` często pojawia się w kluczach CKE.',
      category: 'Reporting Verbs',
      speak: 'Experts warned investors against putting all their savings into one fund.',
    },
  ],

  quiz: [
    {
      id: 'egq5-1',
      q: 'Wybierz poprawne przekształcenie pytania: `“Did you finish the translation on time?” Mark asked me.`',
      options: [
        'Mark asked me if did I finish the translation on time.',
        'Mark asked me if I had finished the translation on time.',
        'Mark asked me had I finished the translation on time.',
        'Mark asked me whether I finish the translation on time.',
      ],
      correct: 1,
      explanation: 'Pytanie ogólne wprowadzamy przez `if/whether`, usuwamy `did`, stosujemy szyk oznajmujący (`I ...`) i cofamy Past Simple do Past Perfect (`had finished`).',
      examTip: 'W pytaniach zależnych nigdy nie używaj inwersji ani `did`.',
    },
    {
      id: 'egq5-2',
      q: 'Uzupełnij: „The security guard accused the teenager _____ the museum alarm.”',
      options: [
        'to trigger',
        'for triggering',
        'of triggering',
        'about triggering',
      ],
      correct: 2,
      explanation: 'Poprawna rekcja czasownika to `accuse someone OF doing something`.',
      examTip: 'Nie myl z `blame sb FOR` ani `charge sb WITH`.',
    },
    {
      id: 'egq5-3',
      q: 'Wybierz zdanie poprawne gramatycznie:',
      options: [
        'The coach suggested us to take a ten-minute break.',
        'The coach suggested that we took a ten-minute break.',
        'The coach suggested taking a ten-minute break.',
        'The coach suggested us taking a ten-minute break.',
      ],
      correct: 2,
      explanation: 'Po `suggest` możemy użyć bezpośrednio gerundu (`suggest taking`) lub zdania z `that + podmiot + (should) + V1` (*that we take / should take*). Nie stawiamy dopełnienia osobowego bezpośrednio po `suggest`!',
      examTip: 'Opcja A i D to klasyczne błędy polonistyczne — zapamiętaj: zero `us` bezpośrednio po `suggest`!',
    },
    {
      id: 'egq5-4',
      q: 'Uzupełnij: „Despite repeated offers of help, the elderly artist insisted _____ the exhibition himself.”',
      options: [
        'to organise',
        'on organising',
        'organising',
        'for organising',
      ],
      correct: 1,
      explanation: '`insist` łączy się z przyimkiem `on` i formą `-ing`: `insist on organising`.',
      examTip: 'Alternatywna poprawna forma to `insisted that he (should) organise`.',
    },
    {
      id: 'egq5-5',
      q: 'Uzupełnij pytanie pośrednie: „Excuse me, do you happen to know _____?”',
      options: [
        'where does the express bus stop',
        'where stops the express bus',
        'where the express bus stops',
        'does the express bus stop here',
      ],
      correct: 2,
      explanation: 'Po wyrażeniu grzecznościowym `do you happen to know...` druga część ma szyk zdania twierdzącego (`podmiot + czasownik`).',
      examTip: 'Szyk `where + subject + verb` obowiązuje w każdym pytaniu pośrednim!',
    },
    {
      id: 'egq5-6',
      q: 'Wybierz właściwą formę: „The eyewitness denied _____ anyone enter the building after midnight.”',
      options: [
        'to see',
        'not seeing',
        'having seen',
        'to have seen',
      ],
      correct: 2,
      explanation: '`deny` łączy się z `-ing` (`seeing`) lub formą uprzednią `having + V3` (`having seen`), bez dodatkowego `not`.',
      examTip: '`deny + -ing` vs `refuse + to V1` — to bardzo częsty kontrast w testach CKE.',
    },
    {
      id: 'egq5-7',
      q: 'Uzupełnij: „The doctor warned the patient _____ heavy weights for at least six weeks.”',
      options: [
        'to not lift',
        'not to lift',
        'against to lift',
        'that he doesn’t lift',
      ],
      correct: 1,
      explanation: 'Przeczenie w bezokoliczniku po `warn/tell/advise sb` stawiamy przed `to`: `not to lift`.',
      examTip: 'Równie poprawna byłaby forma `against lifting`, ale w opcji C było błędne `to lift`.',
    },
    {
      id: 'egq5-8',
      q: 'Wybierz zdanie, w którym zmiana z mowy niezależnej na zależną jest BEZ BŁĘDU:',
      options: [
        '“I’ll call you tomorrow.” → She said me she would call me the next day.',
        '“I haven’t seen Tom.” → He said he didn’t see Tom.',
        '“You should leave now.” → She told me that I should leave then.',
        '“Don’t be late!” → He asked me don’t be late.',
      ],
      correct: 2,
      explanation: '`should` nie ulega cofnięciu, `told me` ma poprawny brak `to`, a `now` zmienia się w `then`. W A błędne `said me`, w B brak Past Perfect (`hadn’t seen`), w D brak `not to be`.',
      examTip: 'Zawsze weryfikuj 3 elementy: czasownik wprowadzający, czas/modal oraz okoliczniki czasu.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-05-1',
      topicId: 'egn5-3',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: ACCUSED',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby zachowało sens zdania wyjściowego, używając słowa `ACCUSED`.\n\n**Zdanie wyjściowe:** “You copied my essay from the internet!” Kate said to Ben.\n**Słowo klucz:** `ACCUSED`\n\n**Uzupełnij lukę:** Kate ____________________________ her essay from the internet.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. accused Ben of copying',
      expectedText: [
        'accused Ben of copying',
        'accused Ben of having copied',
      ],
      officialAnswer: 'accused Ben of copying',
      hint: 'Użyj schematu `accuse + osoba + of + -ing`.',
      solutionSteps: [
        'Wypowiedź Kate to oskarżenie skierowane do Bena → `accused Ben`.',
        'Po `accuse sb` stawiamy przyimek `of` i gerund (`copying` lub `having copied`).',
        'Całość luki: `accused Ben of copying`.',
      ],
      ckeKey: [
        '1 pkt — poprawne `accused Ben of copying` (lub `of having copied`).',
        '0 pkt — błędny przyimek (`for`, `about`) lub brak obiektu `Ben`.',
      ],
    },
    {
      id: 'cke-engg-05-2',
      topicId: 'egn5-3',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: APOLOGISED',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie z wykorzystaniem słowa klucza `APOLOGISED`.\n\n**Zdanie wyjściowe:** “I’m terribly sorry I forgot to reply to your email,” Mark said to Anna.\n**Słowo klucz:** `APOLOGISED`\n\n**Uzupełnij lukę:** Mark ____________________________ to reply to Anna’s email.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. apologised to Anna for forgetting',
      expectedText: [
        'apologised to Anna for forgetting',
        'apologized to Anna for forgetting',
        'apologised to her for forgetting',
        'apologized to her for forgetting',
        'apologised for forgetting',
        'apologized for forgetting',
        'apologised to Anna for having forgotten',
        'apologized to Anna for having forgotten',
      ],
      officialAnswer: 'apologised to Anna for forgetting',
      hint: 'Schemat czasownika `apologise`: `apologise (to sb) for + -ing`.',
      solutionSteps: [
        'Przeprosiny adresowane do konkretnej osoby wymagają `to`: `apologised to Anna` (lub bez osoby, ponieważ imię Anna pojawia się jeszcze za luką).',
        'Powód przeprosin wprowadzamy przyimkiem `for` + formą `-ing`: `for forgetting` (lub `for having forgotten`).',
      ],
      ckeKey: [
        '1 pkt — `apologised (to Anna/her) for forgetting` (lub `having forgotten`, dopuszczalna pisownia US `apologized`).',
        '0 pkt — `apologised Anna` (brak `to`) lub `for forget`.',
      ],
    },
    {
      id: 'cke-engg-05-3',
      topicId: 'egn5-2',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: Pytanie zależne w czasie przeszłym',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz fragment w nawiasie na język angielski.\n\nThe receptionist asked us **(czy zarezerwowaliśmy)** a parking space in advance.',
      inputLabel: 'Wpisz angielskie tłumaczenie:',
      placeholder: 'np. if we had booked',
      expectedText: [
        'if we had booked',
        'whether we had booked',
        'if we had reserved',
        'whether we had reserved',
      ],
      officialAnswer: 'if we had booked',
      hint: 'Pytanie ogólne („czy”) wprowadzamy przez `if` lub `whether`, a czynność wcześniejsza po `asked` wymaga Past Perfect (`had booked`).',
      solutionSteps: [
        'Słowo „czy” w pytaniu pośrednim to `if` lub `whether`.',
        'Szyk oznajmujący: `we` przed orzeczeniem.',
        'Czynność rezerwacji odbyła się przed pytaniem recepcjonistki → `had booked` / `had reserved`.',
      ],
      ckeKey: [
        '1 pkt — `if/whether we had booked/reserved`.',
        '0 pkt — szyk pytający (`had we booked`) lub brak cofnięcia czasu (`did we book`).',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 5: Mowa zależna',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-05-1',
        title: 'Transformacja ze słowem OBJECTED',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę używając słowa `OBJECTED`:\n“I don’t want you to publish my real name in the article,” the whistleblower said.\nThe whistleblower ____________________________ his real name in the article.',
        roundingRule: 'Wpisz brakujący fragment (pamiętaj o formie po `object to`!).',
        expectedText: [
          'objected to publishing',
          'objected to them publishing',
          'objected to their publishing',
          'objected to having',
        ],
        officialAnswer: 'objected to publishing',
        shortExplanation:
          'Po `object to` używamy formy `-ing` (ponieważ `to` jest przyimkiem): `objected to (them) publishing`.',
      },
      {
        id: 'ex-engg-05-2',
        title: 'Szyk pytania pośredniego',
        maxPoints: 1,
        prompt:
          'Wybierz poprawne dokończenie: „Nobody could explain _____.”',
        options: [
        'why had the server crashed',
        'why did the server crash',
        'why the server had crashed',
        'what had caused did the crash',
        ],
        correct: 2,
        officialAnswer: 'why the server had crashed',
        shortExplanation:
          'W pytaniu zależnym stosujemy szyk oznajmujący (`the server had crashed`) oraz cofnięcie do Past Perfect.',
      },
      {
        id: 'ex-engg-05-3',
        title: 'Tłumaczenie fragmentu: suggest + -ing',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie:\nSince the traffic was unbearable, our guide **(zasugerował, żebyśmy pojechali)** by underground instead.',
        roundingRule: 'Wpisz poprawne tłumaczenie po angielsku.',
        expectedText: [
          'suggested that we go',
          'suggested that we should go',
          'suggested going',
          'suggested we go',
          'suggested we should go',
          'suggested taking',
          'suggested that we went',
        ],
        officialAnswer: 'suggested that we should go',
        shortExplanation:
          'Po `suggest` stosujemy `that + podmiot + (should) + V1` albo sam gerund (`suggested going`). Nigdy *suggested us to go*!',
      },
      {
        id: 'ex-engg-05-4',
        title: 'Wzorzec czasownika raportującego',
        maxPoints: 1,
        prompt:
          'Które zdanie zawiera błąd składniowy?',
        options: [
          'The lawyer advised his client to remain silent.',
          'She promised to return the borrowed textbook by Friday.',
          'They threatened calling the security if we didn’t leave.',
          'He admitted making a serious calculation error.',
        ],
        correct: 2,
        officialAnswer: 'They threatened calling the security...',
        shortExplanation:
          'Czasownik `threaten` łączy się wyłącznie z bezokolicznikiem (`threatened TO call`), nie z gerundem.',
      },
      {
        id: 'ex-engg-05-5',
        title: 'Transformacja ze słowem WARNED',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `WARNED`:\n“Don’t click on suspicious links in text messages,” the IT specialist told the staff.\nThe IT specialist ____________________________ on suspicious links in text messages.',
        roundingRule: 'Wpisz brakujący fragment.',
        expectedText: [
          'warned the staff not to click',
          'warned the staff against clicking',
        ],
        officialAnswer: 'warned the staff not to click',
        shortExplanation:
          'Ostrzeżenie z przeczeniem w mowie zależnej przyjmuje formę `warned sb not to + V1` lub `warned sb against + -ing`.',
      },
    ],
  },
};
