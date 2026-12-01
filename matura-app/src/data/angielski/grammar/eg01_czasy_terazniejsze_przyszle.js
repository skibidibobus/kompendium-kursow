export const eg01CzasyTerazniejszePrzyszle = {
  id: 'engg-01',
  displayNum: 1,
  code: 'DZIAŁ 1',
  title: 'Czasy teraźniejsze i wyrażanie przyszłości',
  subtitle:
    'Present Simple, Continuous, Perfect i Perfect Continuous, czasowniki statyczne, Future forms oraz be due / bound / about to (B2+/C1).',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn1-1',
      title: 'Czasy teraźniejsze i czasowniki statyczne (State vs Dynamic)',
      badge: 'Fundament B2+',
      intro:
        'Na poziomie rozszerzonym CKE czasy teraźniejsze nie sprawdzają już prostego „teraz vs codziennie”, lecz subtelne różnice między **stanem a czynnością**, irytujące nawyki z *always*, czasownikami performatywnymi oraz podwójnym znaczeniem czasowników typu *think, have, see, weigh, taste*.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-eng-tenses-timeline',
          title: 'Rysunek 1. Oś 12 Czasów Angielskich',
          caption: 'Zestawienie czasów i aspektów od Past Perfect po Future Perfect Continuous.',
        },
        {
          type: 'table',
          title: 'Kontrast: 4 aspekty teraźniejsze na poziomie B2+/C1',
          headers: ['Czas', 'Kluczowe użycie (CKE PR)', 'Przykład wzorcowy'],
          rows: [
            [
              '**Present Simple**',
              'Fakty, harmonogramy (*timetable*), komentarze sportowe, recenzje/streszczenia, czasowniki statyczne.',
              '`The conference starts at 9 a.m. tomorrow.` / `I promise I will call.`',
            ],
            [
              '**Present Continuous**',
              'Czynność w toku, trend/zmiana (*more and more*), plany osobiste, irytujący nawyk z *always/constantly*.',
              '`She is always leaving her wet towels on the floor!`',
            ],
            [
              '**Present Perfect**',
              'Skutek w teraźniejszości, doświadczenie bez daty, czynność od przeszłości do teraz (stative), konstrukcje *It is the first time...*.',
              '`It is the second time I have missed this train.`',
            ],
            [
              '**Present Perfect Continuous**',
              'Czas trwania czynności trwającej nadal lub właśnie zakończonej z widocznym skutkiem (nacisk na proces, *how long*).',
              '`Why are your eyes red? Have you been crying?`',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'State vs Dynamic: think / have / see / taste',
              desc: 'Czasowniki statyczne zmieniają znaczenie w formie Continuous, gdy oznaczają działanie lub chwilowe zachowanie.',
              details: {
                summary: 'W znaczeniu stanu (opinia, posiadanie, zmysł) używamy Simple; w znaczeniu procesu/czynności — Continuous.',
                bullets: [
                  '`I think he is right.` (opinia = stan) vs `I am thinking of changing my major.` (rozważanie = proces).',
                  '`She has a new flat.` (posiadanie) vs `We are having lunch / a great time.` (czynność/doświadczenie).',
                  '`You are being unusually quiet today.` — chwilowe zachowanie (nie cecha charakteru).',
                  '`The soup tastes salty.` (cecha) vs `The chef is tasting the soup.` (próbowanie).',
                ],
                essayUse: 'W transformacjach CKE często pojawia się zmiana `be` → `be being` albo `think` (opinia) vs `think about/of` (rozważanie).',
              },
            },
            {
              term: 'Present Perfect vs Present Perfect Continuous',
              desc: 'Skutek i liczba (*how many*) vs czas trwania i proces (*how long*).',
              details: {
                summary: 'Jeśli podana jest liczba powtórzeń lub osiągnięty rezultat, zawsze wybieramy **Present Perfect Simple**.',
                bullets: [
                  '`I have written three essays today.` (ile? 3 — Simple) vs `I have been writing essays all morning.` (jak długo? — Continuous).',
                  'Z czasownikami statycznymi (*know, own, belong, believe*) nawet przy *for/since* używamy **Simple**: `I have known him for ten years.`',
                  'Z czasownikami *live* i *work* obie formy są poprawne, ale Continuous podkreśla tymczasowość.',
                ],
                essayUse: 'Typowa pułapka w teście wyboru wielokrotnego CKE: `How many emails have you sent?` (NIGDY *have you been sending* przy konkretnej liczbie!).',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: It is the first time / It has been ages since',
          items: [
            'Po `It / This is the first (second, best) time...` w języku angielskim używamy **Present Perfect**: `This is the first time I have driven a hybrid car.` (NIE: *I drive* ani *I am driving*).',
            'W konstrukcji `It is / has been + okres + since + Past Simple`: `It has been five years since we last met.` (po *since* czasownik w Past Simple, bez przeczenia!).',
          ],
        },
      ],
    },
    {
      id: 'egn1-2',
      title: 'Wyrażanie przyszłości: Future forms i Time Clauses',
      badge: 'CKE Pewniak',
      intro:
        'Angielski rozróżnia **spontaniczną decyzję** (*will*), **wcześniejszy zamiar lub dowód zmysłowy** (*be going to*), **ustalony termin z osobą trzecią** (*Present Continuous*), **rozkład jazdy** (*Present Simple*), czynność **w trakcie w konkretnym momencie przyszłości** (*Future Continuous*) oraz czynność **zakończoną przed punktem w przyszłości** (*Future Perfect*).',
      blocks: [
        {
          type: 'table',
          title: 'Zestawienie form przyszłych (B2+/C1)',
          headers: ['Forma', 'Kiedy używamy', 'Słowa-klucze / Przykład'],
          rows: [
            [
              '**will + V1**',
              'Spontaniczna decyzja, obietnica, prośba, prognoza oparta na opinii (*I think, probably*).',
              '`I will help you with those boxes.` / `It will probably rain.`',
            ],
            [
              '**be going to + V1**',
              'Wcześniejszy plan/intencja lub prognoza oparta na **widocznym dowodzie** teraz.',
              '`Look at those dark clouds! It is going to pour.`',
            ],
            [
              '**Present Continuous**',
              'Sztywne ustalenie (rezerwacja, bilet, umówione spotkanie z kimś).',
              '`I am seeing the dentist at 4 p.m. on Friday.`',
            ],
            [
              '**Future Continuous** (`will be + -ing`)',
              'Czynność w trakcie w konkretnym momencie przyszłości lub uprzejme pytanie o czyjeś plany.',
              '`This time tomorrow we will be flying over Paris.`',
            ],
            [
              '**Future Perfect** (`will have + V3`)',
              'Czynność ukończona **przed** określonym momentem w przyszłości.',
              '`By next June, she will have graduated from university.`',
            ],
            [
              '**Future Perfect Continuous** (`will have been + -ing`)',
              'Podkreślenie długości trwania czynności aż do punktu w przyszłości.',
              '`By December, I will have been working here for five years.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Żelazna reguła zdań czasowych (Time Clauses): ZERO „will” po spójniku!',
          items: [
            'Po spójnikach czasu: **when, as soon as, until / till, before, after, once, by the time, the moment** nie używamy *will* ani *would* (w odniesieniu do przyszłości).',
            'Zamiast *will* stosujemy **Present Simple** lub (gdy chcemy podkreślić zakończenie pierwszej czynności przed drugą) **Present Perfect**: `I will text you as soon as I have landed.`',
            'Uwaga na różnicę: w pytaniu pośrednim lub zdaniu dopełnieniowym po *when/if* **można** użyć *will*: `I do not know when she will arrive.`',
          ],
        },
      ],
    },
    {
      id: 'egn1-3',
      title: 'Zaawansowane konstrukcje przyszłości (C1): be due to, be bound to, be about to',
      badge: 'Poziom C1',
      intro:
        'W transformacjach CKE PR oraz w zadaniach typu *Open Cloze* niezwykle często testuje się wyrażenia modalno-przyszłościowe bez słowa *will*. Każde z nich niesie inną informację o pewności lub bliskości zdarzenia w czasie.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'be about to + V1 / be on the verge of + -ing',
              desc: 'Coś wydarzy się za dosłownie chwilę („właśnie ma coś zrobić”).',
              details: {
                summary: 'Wskazuje na bezpośrednią bliskość w czasie; nie łączymy *be about to* z odległymi określeniami typu *next year*.',
                bullets: [
                  '`Hurry up! The show is about to start.`',
                  'W przeszłości oznacza przerwany zamiar: `I was just about to leave when the phone rang.`',
                  'Synonim C1: `be on the point / verge / brink of + -ing / noun`.',
                ],
                essayUse: 'W transformacji ze słowem kluczem `VERGE` / `POINT`: `was on the verge of quitting`.',
              },
            },
            {
              term: 'be due to + V1',
              desc: 'Coś ma nastąpić zgodnie z oficjalnym harmonogramem lub terminem.',
              details: {
                summary: 'Używane przy pociągach, lotach, premierach, terminach płatności i narodzinach.',
                bullets: [
                  '`The train is due to arrive at 18:15.`',
                  '`The new regulations are due to come into force next month.`',
                  'Nie myl z `due to + noun` (= z powodu): `The delay was due to fog.`',
                ],
                essayUse: 'Częste słowo-klucz `DUE` w transformacjach CKE PR.',
              },
            },
            {
              term: 'be bound to + V1 / be sure to + V1',
              desc: 'Coś jest praktycznie pewne, nieuniknione („na pewno się wydarzy”).',
              details: {
                summary: 'Zastępuje `is certain to` lub `will definitely`.',
                bullets: [
                  '`With so much traffic, we are bound to be late.`',
                  '`If you keep practising, your score is bound to improve.`',
                  'Forma przecząca dla pewności to częściej `is unlikely to`, choć `is bound not to` bywa używane rzadziej.',
                ],
                essayUse: 'Słowo-klucz `BOUND`: `It is certain that he will win` → `He is bound to win.`',
              },
            },
            {
              term: 'be to + V1 (formalne / rozkazy)',
              desc: 'Oficjalne plany, komunikaty prasowe, instrukcje lub przeznaczenie (*was to become*).',
              details: {
                summary: 'Bardzo formalny rejestr, typowy dla nagłówków BBC oraz zdań warunkowych (`If we are to succeed...`).',
                bullets: [
                  '`The Prime Minister is to visit Warsaw next week.`',
                  '`You are not to leave this room without permission.` (zakaz)',
                  '`Little did she know she was to win the Nobel Prize.` (przyszłość w przeszłości)',
                ],
                essayUse: 'Świetna konstrukcja do listu formalnego lub eseju na poziomie C1.',
              },
            },
          ],
        },
        {
          type: 'prose',
          heading: 'Future in the Past (Przyszłość widziana z przeszłości)',
          paragraphs: [
            'Gdy opowiadamy o planach z przeszłości, cofamy czas form przyszłych: `will` → `would`, `am/is/are going to` → `was/were going to`, `is about to` → `was about to`.',
            'Różnica znaczeniowa w CKE: `was going to call` często implikuje, że **ostatecznie nie zadzwoniłem** (zmiana planów), np. `I was going to buy those tickets, but they had already sold out.`',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf1-1',
      front: 'Jaka jest różnica między `I think you are right` a `I am thinking of moving abroad`?',
      back: '**think** = mieć opinię (czasownik statyczny, Simple); **be thinking of/about** = rozważać, planować (czynność umysłowa, Continuous).',
      hint: 'Opinia nie ma formy ciągłej; rozważanie ma.',
      category: 'State vs Dynamic',
      speak: 'I am thinking of moving abroad next autumn.',
    },
    {
      id: 'egf1-2',
      front: 'Jak powiesz po angielsku, że czyjeś zachowanie jest **chwilowo** nietypowe (np. jest dziś wyjątkowo niemiły)?',
      back: '`He is being unusually rude today.` (czasownik *be* w Continuous opisuje tymczasowe zachowanie, nie stałą cechę).',
      hint: 'Użyj formy ciągłej od czasownika to be.',
      category: 'State vs Dynamic',
      speak: 'He is being unusually rude today.',
    },
    {
      id: 'egf1-3',
      front: 'Jakiego czasu używamy po zwrocie `This is the first time...`?',
      back: '**Present Perfect Simple**: `This is the first time I have ever eaten sushi.` (dla teraźniejszości) lub Past Perfect dla `That was the first time...`.',
      hint: 'W języku polskim mówimy tu w czasie teraźniejszym, co jest pułapką!',
      category: 'Present Perfect',
      speak: 'This is the first time I have travelled by high-speed train.',
    },
    {
      id: 'egf1-4',
      front: 'Kiedy musimy wybrać Present Perfect Simple zamiast Present Perfect Continuous, nawet jeśli czynność trwała długo?',
      back: 'Gdy podajemy **konkretną liczbę / ilość** (np. *three reports*) lub gdy czasownik jest **statyczny** (np. *know, own, believe*).',
      hint: 'How many vs How long.',
      category: 'Present Perfect',
      speak: 'I have written three reports since nine o clock.',
    },
    {
      id: 'egf1-5',
      front: 'Jak w języku angielskim wyrażamy irytację powtarzającym się nawykiem?',
      back: '`always / constantly / forever + Present Continuous`: `Why are you always interrupting me?`',
      hint: 'Słowo always nie zawsze wymusza Present Simple!',
      category: 'Present Continuous',
      speak: 'Why are you always interrupting me during meetings?',
    },
    {
      id: 'egf1-6',
      front: 'Czym różni się `by the time + Present Simple` w kontekście przyszłości?',
      back: 'W zdaniu głównym łączymy je najczęściej z **Future Perfect** (`will have + V3`): `By the time we get there, the film will have started.`',
      hint: 'Czynność zostanie ukończona przed momentem dotarcia.',
      category: 'Future Perfect',
      speak: 'By the time we arrive, the concert will have started.',
    },
    {
      id: 'egf1-7',
      front: 'Co oznacza wyrażenie `be bound to + V1` i w jakich transformacjach CKE zastępuje inne zwroty?',
      back: 'Oznacza **być pewnym, nieuniknionym** („na pewno coś zrobi/stanie się”). Zastępuje `will definitely` lub `is certain to`.',
      hint: 'Synonim: be certain to.',
      category: 'C1 Future',
      speak: 'With this weather, our flight is bound to be delayed.',
    },
    {
      id: 'egf1-8',
      front: 'Jaka jest różnica między `be due to + V1` a `be about to + V1`?',
      back: '**be due to** = planowane zgodnie z rozkładem/terminem (*at 6 p.m.*); **be about to** = ma się wydarzyć dosłownie za sekundę.',
      hint: 'Rozkład jazdy vs natychmiastowa chwila.',
      category: 'C1 Future',
      speak: 'The train is due to arrive in five minutes, so the doors are about to open.',
    },
    {
      id: 'egf1-9',
      front: 'Jak użyjesz wyrażenia `be on the verge of` poprawnie gramatycznie?',
      back: '`be on the verge of + gerund (-ing) / rzeczownik`: `The company was on the verge of going bankrupt.`',
      hint: 'Przyimek of wymusza rzeczownik lub formę -ing.',
      category: 'C1 Future',
      speak: 'The researchers are on the verge of making a major breakthrough.',
    },
    {
      id: 'egf1-10',
      front: 'Czy po spójnikach `as soon as`, `once`, `until` w odniesieniu do przyszłości stawiamy `will`?',
      back: '**NIE.** Używamy Present Simple lub Present Perfect (dla podkreślenia ukończenia pierwszej czynności): `Once you have finished, let me know.`',
      hint: 'Zasada Time Clauses.',
      category: 'Time Clauses',
      speak: 'I will send you the link as soon as I get home.',
    },
    {
      id: 'egf1-11',
      front: 'Jaką funkcję pełni konstrukcja `It has been ages since...`?',
      back: 'Mówi, ile czasu upłynęło od ostatniego zdarzenia. Po `since` stawiamy **Past Simple** (bez `not`!): `It has been ages since I last saw Maya.`',
      hint: 'Polskie „odkąd nie widziałem” tłumaczymy bez przeczenia!',
      category: 'Present Perfect',
      speak: 'It has been ages since I last went to the theatre.',
    },
    {
      id: 'egf1-12',
      front: 'Kiedy używamy `Future Continuous` (`will be + -ing`), pytając kogoś o plany?',
      back: 'Gdy chcemy brzmieć **uprzejmie i nienachalnie**, nie wywierając presji (np. prosząc o przysługę przy okazji): `Will you be passing the post office today?`',
      hint: 'Uprzejme pytanie o rutynowy plan, bez podtekstu rozkazu.',
      category: 'Future Continuous',
      speak: 'Will you be using your laptop later this evening?',
    },
  ],

  quiz: [
    {
      id: 'egq1-1',
      q: 'Wybierz poprawną formę: „Why _____ the milk? Has it gone sour?”',
      options: [
        'do you smell',
        'are you smelling',
        'have you smelled',
        'will you smell',
      ],
      correct: 1,
      explanation: 'Czasownik *smell* oznacza tu celową czynność wąchania (dynamic), a nie wydzielanie zapachu (state), dlatego używamy Present Continuous.',
      examTip: 'Podobnie działają *taste* (próbować) i *feel* (dotykać/sprawdzać).',
    },
    {
      id: 'egq1-2',
      q: 'Uzupełnij zdanie: „This is by far the most gripping novel I _____.”',
      options: [
        'ever read',
        'am ever reading',
        'have ever read',
        'will ever read',
      ],
      correct: 2,
      explanation: 'Po konstrukcjach *This is the first/second/best/most...* w odniesieniu do doświadczeń aż do teraz stosujemy Present Perfect Simple.',
      examTip: 'Słówko *ever* + stopień najwyższy to klasyczny sygnał dla Present Perfect.',
    },
    {
      id: 'egq1-3',
      q: 'Które zdanie jest poprawne gramatycznie?',
      options: [
        'It has been three years since we haven’t spoken.',
        'It is three years since we last spoke.',
        'It has been three years since we have spoken last.',
        'Three years passed since we speak.',
      ],
      correct: 1,
      explanation: 'W konstrukcji `It is / has been + czas + since + Past Simple` nie wstawiamy przeczenia po *since* (bo „minęło 3 lata, odkąd rozmawialiśmy”).',
      examTip: 'Uważaj na polską kalkę „odkąd NIE rozmawialiśmy” — po angielsku bez *not*!',
    },
    {
      id: 'egq1-4',
      q: 'Uzupełnij lukę: „By the end of this decade, scientists _____ a cure for several rare genetic diseases.”',
      options: [
        'will be finding',
        'are going to find',
        'will have found',
        'have been finding',
      ],
      correct: 2,
      explanation: 'Określenie `By the end of...` wyznacza granicę w przyszłości, przed którą czynność zostanie ukończona — wymagany jest Future Perfect (*will have + V3*).',
      examTip: 'Przyimek `by + moment w przyszłości` niemal zawsze łączy się z Future Perfect lub Future Perfect Continuous.',
    },
    {
      id: 'egq1-5',
      q: 'Wybierz zdanie oznaczające, że coś wydarzy się dosłownie za chwilę:',
      options: [
        'The conference is due to open in October.',
        'The plane is about to take off — please fasten your seatbelt.',
        'He is bound to pass with such high mock scores.',
        'We are to submit the forms by Friday.',
      ],
      correct: 1,
      explanation: '`be about to + V1` opisuje czynność mającą nastąpić natychmiast (za moment). `due to` dotyczy harmonogramu, a `bound to` — pewności.',
      examTip: 'Zwróć uwagę na kontekst „please fasten your seatbelt” wskazujący na natychmiastowość.',
    },
    {
      id: 'egq1-6',
      q: 'Uzupełnij: „Do not worry, I will call you the moment I _____ the test results.”',
      options: [
        'will receive',
        'am receiving',
        'have received',
        'would receive',
      ],
      correct: 2,
      explanation: '`the moment` wprowadza zdanie czasowe (Time Clause), w którym zakazane jest *will*. Present Perfect (*have received*) podkreśla ukończenie otrzymania wyników przed telefonem.',
      examTip: 'Obok *the moment* pamiętaj też o *once*, *as soon as* i *by the time*.',
    },
    {
      id: 'egq1-7',
      q: 'Wskaż zdanie zawierające błąd gramatyczny:',
      options: [
        'I have been knowing Anna since primary school.',
        'I have been waiting here for forty minutes.',
        'How many chapters have you revised so far?',
        'She is constantly losing her keys.',
      ],
      correct: 0,
      explanation: 'Czasownik *know* jest czasownikiem statycznym i nie tworzy form Continuous (*have been knowing* jest błędne; poprawnie: *have known*).',
      examTip: 'Statyczne z *for/since*: *know, own, belong, understand, believe, hate*.',
    },
    {
      id: 'egq1-8',
      q: 'Wybierz najlepsze uzupełnienie: „He has practised for months, so he _____ win the regional finals.”',
      options: [
        'is due to',
        'is on the point of',
        'is bound to',
        'is about to',
      ],
      correct: 2,
      explanation: '`be bound to` wyraża bardzo wysokie prawdopodobieństwo wynikające z przesłanek („na pewno wygra”).',
      examTip: 'W CKE PR często paruje się *certain / definitely* z *be bound to*.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-01-1',
      topicId: 'egn1-1',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: since + Past Simple',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Wykorzystując podane słowo, uzupełnij drugie zdanie tak, aby zachowało sens zdania wyjściowego. Wymagana jest pełna poprawność gramatyczna i ortograficzna.\n\n**Zdanie wyjściowe:** The last time Mia attended a live concert was three years ago.\n**Słowo klucz:** `BEEN`\n\n**Uzupełnij lukę:** It ____________________________ Mia last attended a live concert.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. has been three years since',
      expectedText: [
        'has been three years since',
        'has been 3 years since',
        "'s been three years since",
      ],
      officialAnswer: 'has been three years since',
      hint: 'Zastosuj konstrukcję `It has been + okres czasu + since + Past Simple`. Czasownik `last attended` jest już za luką!',
      solutionSteps: [
        'Rozpoznaj wyrażenie `The last time ... was ... ago`, które w CKE zamienia się na `It has been [okres] since...`.',
        'Podmiot `It` znajduje się przed luką, a `Mia last attended...` po luce.',
        'Wpisz `has been three years since` (lub `’s been three years since`).',
      ],
      ckeKey: [
        '1 pkt — w pełni poprawny fragment `has been three years since` (akceptowane także `is three years since` w mowie potocznej, ale wzorcowe CKE to `has been`).',
        '0 pkt — dodanie przeczenia (`hasn’t attended`) lub użycie `for` zamiast `since`.',
      ],
    },
    {
      id: 'cke-engg-01-2',
      topicId: 'egn1-3',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: be bound to',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij lukę z wykorzystaniem słowa klucza (nie zmieniaj jego formy).\n\n**Zdanie wyjściowe:** I am convinced that the city council will reject our proposal.\n**Słowo klucz:** `BOUND`\n\n**Uzupełnij lukę:** The city council ____________________________ our proposal.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. is bound to reject',
      expectedText: [
        'is bound to reject',
        'are bound to reject',
      ],
      officialAnswer: 'is bound to reject',
      hint: 'Wyrażenie `I am convinced that ... will ...` zastępujemy konstrukcją `be bound to + bezokolicznik`.',
      solutionSteps: [
        'Przekonanie o nieuniknionym zdarzeniu w przyszłości wyrażamy przez `be bound to + V1`.',
        'Podmiot `The city council` w liczbie pojedynczej wymaga `is` (w BrE dopuszczalne też `are` dla rzeczownika zbiorowego).',
        'Łączymy: `is bound to reject`.',
      ],
      ckeKey: [
        '1 pkt — poprawna forma `is bound to reject` (lub `are bound to reject`).',
        '0 pkt — błędny bezokolicznik (`to rejecting`), opuszczenie `is` lub zmiana słowa `BOUND`.',
      ],
    },
    {
      id: 'cke-engg-01-3',
      topicId: 'egn1-2',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: Future Perfect z by the time',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz na język angielski fragment podany w nawiasie, aby otrzymać logiczne i gramatycznie poprawne zdanie.\n\nBy the time the rescue team reaches the cabin, the hikers **(zdołają już rozpalić)** a fire.',
      inputLabel: 'Tłumaczenie fragmentu po angielsku:',
      placeholder: 'np. will have already managed to light',
      expectedText: [
        'will have already managed to light',
        'will already have managed to light',
        'will have already started',
        'will have already made',
        'will already have made',
      ],
      officialAnswer: 'will have already managed to light',
      hint: '`By the time + Present Simple` wymaga w zdaniu głównym czasu Future Perfect (`will have + V3`). Czasownik „zdołać” to `manage to`.',
      solutionSteps: [
        'Określenie `By the time ... reaches` wskazuje na czynność ukończoną przed przyszłym punktem w czasie → Future Perfect.',
        '„zdołać coś zrobić” to `manage to do sth` (III forma: `managed`).',
        '„rozpalić ogień” to kolokacja `light a fire` (lub `make/start a fire`). Wstawiamy `already` po `will have`: `will have already managed to light`.',
      ],
      ckeKey: [
        '1 pkt — zachowanie Future Perfect (`will have ... managed to light/make/start`).',
        '0 pkt — użycie `will manage` (Future Simple) lub `would have managed`.',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 1: Czasy teraźniejsze i przyszłe',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-01-1',
        title: 'Transformacja ze słowem VERGE',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę tak, aby zachować znaczenie zdania wyjściowego (użyj słowa `VERGE`).\n\nThe orchestra was just about to start playing when the lights went out.\nThe orchestra ____________________________ playing when the lights went out.',
        roundingRule: 'Wpisz wyłącznie brakujące słowa (bez kropek).',
        expectedText: [
          'was on the verge of starting',
          'was just on the verge of starting',
          'was on the verge of',
        ],
        officialAnswer: 'was on the verge of starting',
        shortExplanation:
          'Zwrot `was about to start` w rejestrze B2+/C1 zastępujemy konstrukcją `was on the verge of starting` (`of + -ing`).',
      },
      {
        id: 'ex-engg-01-2',
        title: 'Time Clause w przyszłości',
        maxPoints: 1,
        prompt: 'Wybierz poprawną formę: „Please do not sign the contract until you _____ every single clause carefully.”',
        options: [
          'will read',
          'have read',
          'are going to read',
          'would have read',
        ],
        correct: 1,
        officialAnswer: 'have read',
        shortExplanation:
          'Po spójniku czasu `until` nie stosujemy `will`. `have read` (Present Perfect) podkreśla, że najpierw musisz przeczytać całość, zanim podpiszesz.',
      },
      {
        id: 'ex-engg-01-3',
        title: 'Tłumaczenie fragmentu: be due to',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie na język angielski:\nThe new metro line **(ma zostać otwarta)** to passengers next Monday according to the official schedule.',
        roundingRule: 'Wpisz wyłącznie przetłumaczony fragment.',
        expectedText: [
          'is due to be opened',
          'is due to open',
          'is scheduled to open',
          'is scheduled to be opened',
        ],
        officialAnswer: 'is due to be opened',
        shortExplanation:
          'Oficjalny harmonogram (`according to the official schedule`) wyrażamy przez `is due to open / be opened`.',
      },
      {
        id: 'ex-engg-01-4',
        title: 'State vs Dynamic Verbs',
        maxPoints: 1,
        prompt: 'Które zdanie jest w pełni poprawne w języku angielskim?',
        options: [
          'I am owning this vintage guitar since 2019.',
          'How much is the parcel weighing right now?',
          'The parcel weighs over four kilograms.',
          'She is tasting the soup and says it is tasting great.',
        ],
        correct: 2,
        officialAnswer: 'The parcel weighs over four kilograms.',
        shortExplanation:
          '`weigh` w znaczeniu „mieć wagę” jest statyczne (Simple). `own` nie tworzy Continuous, a `taste` jako cecha potrawy wymaga Simple (*it tastes great*).',
      },
      {
        id: 'ex-engg-01-5',
        title: 'Future Perfect Continuous',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę odpowiednią formą czasownika `live`:\nBy October next year, my grandparents ____________________________ in this cottage for fifty years.',
        roundingRule: 'Wpisz samą formę czasownika.',
        expectedText: [
          'will have been living',
          'will have lived',
        ],
        officialAnswer: 'will have been living',
        shortExplanation:
          'Wyrażenie `By October next year` + okres trwania `for fifty years` wskazuje na Future Perfect Continuous (`will have been living`).',
      },
    ],
  },
};
