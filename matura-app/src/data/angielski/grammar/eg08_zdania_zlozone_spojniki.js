export const eg08ZdaniaZlozoneSpojniki = {
  id: 'engg-08',
  displayNum: 8,
  code: 'DZIAŁ 8',
  title: 'Zdania przydawkowe (Relative Clauses) i spójniki złożone',
  subtitle:
    'Defining, Non-defining i Reduced Relative Clauses, zaimki whose/whom/which (zdanie nadrzędne), spójniki kontrastu (despite/although/much as), celu i skutku (so/such...that).',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn8-1',
      title: 'Relative Clauses: Defining, Non-defining i zdania zredukowane',
      badge: 'CKE Pewniak',
      intro:
        'Zdania przydawkowe określają rzeczownik lub całe poprzedzające zdanie. Na maturze rozszerzonej CKE testuje szczególnie **interpunkcję i ograniczenia zaimka `that`**, użycie `which` odnoszącego się do całego zdania oraz skracanie (*Reduced Relative Clauses*).',
      blocks: [
        {
          type: 'table',
          title: 'Defining vs Non-defining Relative Clauses',
          headers: ['Cecha', 'Defining (definiujące)', 'Non-defining (niedefiniujące, wtrącone)'],
          rows: [
            [
              'Przecinki',
              '**BRAK przecinków** (niezbędne dla sensu)',
              '**OBOWIĄZKOWE przecinki** (dodatkowa informacja)',
            ],
            [
              'Czy wolno użyć `that`?',
              'TAK (zamiast `who` lub `which`)',
              '**NIGDY!** Wyłącznie `who`, `which`, `whose`, `where`, `when`',
            ],
            [
              'Pominięcie zaimka (Zero Relative)',
              'TAK, gdy zaimek jest dopełnieniem: `The book (that) I read...`',
              '**NIGDY** nie wolno pominąć zaimka!',
            ],
            [
              'Odniesienie do całego zdania',
              '—',
              'Przecinek + **`which`**: `He passed without studying, which surprised everyone.`',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Przyimek przed zaimkiem (whom / which)',
              desc: 'W stylu formalnym przyimek wędruje przed zaimek: `to whom`, `in which`, `by which`.',
              details: {
                summary: 'Po przyimku NIGDY nie stawiamy `who` ani `that` — wyłącznie `whom` (osoba) lub `which` (rzecz)!',
                bullets: [
                  '`The colleague to whom I spoke was very helpful.` (NIE: *to who* ani *to that*).',
                  '`The company for which she works went public.`',
                  '`where` = `in/at which`, `when` = `on/in which`, `why` = `for which`.',
                ],
                essayUse: 'W CKE Open Cloze słówko `whom` lub `which` po przyimku pojawia się bardzo regularnie.',
              },
            },
            {
              term: 'Reduced Relative Clauses (redukcja)',
              desc: 'Usuwamy zaimek względny (`who/which/that`) + `be`, zostawiając imiesłów `V-ing` lub `V3`.',
              details: {
                summary: 'Strona czynna → `V-ing`; strona bierna → `V3`; po `the first/last/only` → `to + V1`.',
                bullets: [
                  '`Students who want to apply...` → `Students wanting to apply...`',
                  '`The emails that were sent yesterday...` → `The emails sent yesterday...`',
                  '`She was the first woman who reached the summit.` → `...the first woman to reach the summit.`',
                ],
                essayUse: 'Bardzo elegancka zwięzłość w rozprawkach i częsty element zadań testowych.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: what vs which oraz whose vs who’s',
          items: [
            '**`what`** znaczy „to, co” i NIE ma przed sobą rzeczownika (*I didn’t hear what he said*). Jeśli przed luką stoi rzeczownik lub całe zdanie po przecinku, użyj **`that`** lub **`which`** (*Everything that he said*, *He arrived late, which annoyed us*).',
            '**`whose`** wyraża przynależność („którego/której”) zarówno dla ludzi, jak i rzeczy/miejsc: `a village whose inhabitants...`; **`who’s`** to skrót od *who is* lub *who has*!',
          ],
        },
      ],
    },
    {
      id: 'egn8-2',
      title: 'Spójniki kontrastu: although, despite, in spite of, however, much as',
      badge: 'Klucz Transformacji',
      intro:
        'Transformacje między `although / even though` a `despite / in spite of` to klasyk CKE. Różnica leży w tym, co gramatycznie może stać bezpośrednio po spójniku.',
      blocks: [
        {
          type: 'table',
          title: 'Składnia spójników przyzwolenia i kontrastu',
          headers: ['Spójnik', 'Co stawiamy bezpośrednio po nim?', 'Przykład CKE PR'],
          rows: [
            [
              '`although / though / even though`',
              '**Zdanie** (`podmiot + orzeczenie`)',
              '`Although the weather was freezing, we went out.`',
            ],
            [
              '`despite / in spite of`',
              '**Rzeczownik, `-ing`, zaimek** lub **`the fact that + zdanie`** (NIGDY *despite of*!)',
              '`Despite the freezing weather / Despite it being freezing...`',
            ],
            [
              '`however / nevertheless`',
              'Przysłówek zdaniowy (zwykle z przecinkiem) LUB **`however + przymiotnik/przysłówek`** (= jakkolwiek)',
              '`However hard he tried, he couldn’t win.`',
            ],
            [
              '`adj / adv + as / though + S + V`',
              'Szyk emfatyczny C1 („chociaż był bardzo...”)',
              '`Exhausted as she was, she finished the marathon.`',
            ],
            [
              '`much as + S + V`',
              '= chociaż bardzo (z czasownikami upodobań/uczucia)',
              '`Much as I admire his talent, I disagree with his methods.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Złota sztuczka CKE: „Despite the fact that...” i „Despite + -ing”',
          items: [
            'Gdy w transformacji musisz użyć `DESPITE` lub `IN SPITE OF`, a nie umiesz zwinąć zdania w pojedynczy rzeczownik, zawsze możesz użyć w 100% poprawnego wzorca: `Despite the fact that + [oryginalne zdanie]` albo `Despite + [podmiot lub jego brak] + V-ing` (np. `Despite having little experience...`).',
            'Nigdy nie pisz *despite of* ani *in spite* bez *of*!',
          ],
        },
      ],
    },
    {
      id: 'egn8-3',
      title: 'Zdania celu (so that / in order to / for fear of) i skutku (so / such...that)',
      badge: 'Poziom B2+/C1',
      intro:
        'Wyrażanie celu i skutku wymaga precyzyjnego doboru konstrukcji przy zmianie podmiotu oraz rozróżnienia przymiotnika od rzeczownika w parach `so...that` i `such...that`.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Zdania celu: in order (not) to vs so that',
              desc: 'Ten sam podmiot → `to / in order (not) to / so as (not) to + V1`. Różne podmioty → `so that + S + can/could/will/would`.',
              details: {
                summary: 'W zdaniach przeczących przy `to` używamy `in order NOT to` lub `so as NOT to` (nigdy samego *not to* na początku celu!).',
                bullets: [
                  '`He left early so as not to miss the ferry.` (ten sam podmiot)',
                  '`He left early so that his children wouldn’t wake up.` (różne podmioty!)',
                  'C1: `for fear of + -ing` / `for fear (that) + S + might/should` (= w obawie przed).',
                ],
                essayUse: 'W CKE bardzo lubią transformacje ze słowem `ORDER` (`in order not to`) oraz `SO` (`so as not to`).',
              },
            },
            {
              term: 'Zdania skutku: so ... that vs such ... that',
              desc: '`so + przymiotnik/przysłówek (+ that)` vs `such + (a/an) + przymiotnik + rzeczownik (+ that)`.',
              details: {
                summary: 'Wyjątek ilościowy: `so many / so few / so much / so little + rzeczownik` bierze **`so`**, NIE `such`!',
                bullets: [
                  '`It was such a heavy box that I couldn’t lift it.` (rzeczownik policzalny `a box` → `such a`)',
                  '`The box was so heavy that...` (sam przymiotnik → `so`)',
                  '`There was so much noise that...` / `such a lot of noise that...`',
                  'Szyk C1 z `so`: `so + przymiotnik + a/an + rzeczownik` (`It was so boring a lecture that...`).',
                ],
                essayUse: 'Uwaga na niepoliczalne rzeczowniki jak *weather, advice, news, information* — po `such` bez `a` (`such terrible weather`)!',
              },
            },
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf8-1',
      front: 'Kiedy w zdaniu przydawkowym NIE wolno użyć zaimka `that`?',
      back: '1) W zdaniach **non-defining** (po przecinku!), 2) bezpośrednio po **przyimku** (`to whom`, `in which`, nigdy *in that*).',
      hint: 'Dwie absolutne blokady dla *that*.',
      category: 'Relative Clauses',
      speak: 'My sister, who lives in Bristol, is a marine biologist.',
    },
    {
      id: 'egf8-2',
      front: 'Jakiego zaimka użyjesz po przecinku, by skomentować całe poprzedzające zdanie?',
      back: 'Wyłącznie **`which`** (nigdy *what* ani *that*): `He forgot my birthday again, which really hurt me.`',
      hint: 'Sentential relative clause.',
      category: 'Relative Clauses',
      speak: 'The train arrived forty minutes early, which surprised all the passengers.',
    },
    {
      id: 'egf8-3',
      front: 'Czym różnią się `what` i `which/that` w zdaniach typu `Everything ____ he told us`?',
      back: '**what** (= to, co) zastępuje rzeczownik i zaimek razem, więc NIE stoi po rzeczowniku (*Everything, All, Nothing, The only thing* + **`that`**).',
      hint: '`I know what you mean` vs `Everything that you say`.',
      category: 'what vs that',
      speak: 'Everything that she predicted about the market came true.',
    },
    {
      id: 'egf8-4',
      front: 'Jak skrócisz zdanie przydawkowe: `The delegates who are attending the summit...` oraz `The letters which were posted...`?',
      back: 'Strona czynna → `The delegates attending the summit...`; strona bierna → `The letters posted...` (Reduced Relative Clauses).',
      hint: 'Wyrzuć zaimek względny i czasownik `be`.',
      category: 'Reduced Clauses',
      speak: 'Passengers wishing to upgrade their seats should contact the desk.',
    },
    {
      id: 'egf8-5',
      front: 'Jaka jest różnica składniowa między `although` a `despite`?',
      back: '**although** + zdanie (`podmiot + orzeczenie`); **despite** + rzeczownik / `-ing` / `the fact that + zdanie` (bez słowa `of`!).',
      hint: 'Nigdy *despite of*!',
      category: 'Kontrast',
      speak: 'Despite having sprained her ankle, she completed the trek.',
    },
    {
      id: 'egf8-6',
      front: 'Co oznacza szyk `Tired as he was, he kept working`?',
      back: 'Formalna konstrukcja przyzwolenia (= `Although he was very tired`): `przymiotnik/przysłówek + as/though + podmiot + czasownik`.',
      hint: 'Przymiotnik wędruje przed `as` lub `though`.',
      category: 'C1 Kontrast',
      speak: 'Brilliant as the proposal was, the board lacked the funds to back it.',
    },
    {
      id: 'egf8-7',
      front: 'Jak użyjesz wyrażenia `much as` na początku zdania?',
      back: '`Much as + podmiot + czasownik` (= Chociaż bardzo...): `Much as I respect your opinion, I cannot agree.`',
      hint: 'Świetne do esejów i listów formalnych.',
      category: 'C1 Kontrast',
      speak: 'Much as I would love to join you, I have an urgent deadline.',
    },
    {
      id: 'egf8-8',
      front: 'Jak poprawnie wyrazisz cel przeczący („żeby nie spóźnić się”)?',
      back: '`in order NOT to be late` lub `so as NOT to be late` (z różnym podmiotem: `so that I wouldn’t be late`).',
      hint: 'Nie używaj samego `not to` po zdaniu głównym jako celu!',
      category: 'Zdania celu',
      speak: 'She set three alarms so as not to oversleep before the exam.',
    },
    {
      id: 'egf8-9',
      front: 'Dlaczego przy `many, much, few, little` z rzeczownikiem stawiamy `so`, a nie `such`?',
      back: 'Zasada wyjątkowa: `so many people`, `so much traffic`, `so few options`, `so little time` (choć `such a lot of`!).',
      hint: 'Określniki ilościowe z *so*.',
      category: 'so vs such',
      speak: 'There was so much noise outside that I could hardly hear myself think.',
    },
    {
      id: 'egf8-10',
      front: 'Jak brzmi poprawne użycie `such` z niepoliczalnym rzeczownikiem `advice` lub `weather`?',
      back: 'Bez przedimka `a/an`: `such useful advice`, `such awful weather` (NIE: *such a useful advice*!).',
      hint: 'Rzeczowniki niepoliczalne nigdy nie biorą `a/an`.',
      category: 'so vs such',
      speak: 'It was such unpredictable weather that we cancelled the boat trip.',
    },
    {
      id: 'egf8-11',
      front: 'Co oznacza `However + przymiotnik/przysłówek` na początku zdania?',
      back: 'Oznacza „Jakkolwiek (bardzo) by nie...”: `However hard you try, you can’t please everyone.` (= *No matter how hard...*).',
      hint: 'Zastępuje `no matter how`.',
      category: 'C1 Kontrast',
      speak: 'However tempting the offer may look, read the small print first.',
    },
    {
      id: 'egf8-12',
      front: 'Jakiej formy używamy po `the first / the second / the only + rzeczownik`, gdy skracamy zdanie przydawkowe?',
      back: 'Bezokolicznika **`to + V1`**: `Neil Armstrong was the first person to walk on the Moon.`',
      hint: 'Nie imiesłów `-ing`, lecz `to + V1`!',
      category: 'Reduced Clauses',
      speak: 'She was the only candidate to answer all five bonus questions.',
    },
  ],

  quiz: [
    {
      id: 'egq8-1',
      q: 'Uzupełnij: „My cousin, _____ lives in Edinburgh, has just published a collection of short stories.”',
      options: [
        'that',
        'which',
        'who',
        'whom',
      ],
      correct: 2,
      explanation: 'Zdanie jest wtrącone między przecinkami (non-defining), więc `that` jest zabronione. Ponieważ zaimek pełni funkcję podmiotu przed czasownikiem `lives`, używamy `who`.',
      examTip: 'Przecinek przed luką w Relative Clause natychmiast wyklucza `that`!',
    },
    {
      id: 'egq8-2',
      q: 'Wybierz poprawną formę: „The hotel has reopened after six months, _____ is great news for local tourism.”',
      options: [
        'what',
        'that',
        'which',
        'who',
      ],
      correct: 2,
      explanation: 'Gdy odnosimy się do całego poprzedniego zdania (po przecinku), używamy wyłącznie `which`.',
      examTip: 'Polskie „co” po przecinku = angielskie `, which` (nigdy `, what`!).',
    },
    {
      id: 'egq8-3',
      q: 'Uzupełnij: „_____ his lack of formal training, he outperformed all the other applicants.”',
      options: [
        'Although',
        'Even though',
        'Despite',
        'Despite of',
      ],
      correct: 2,
      explanation: 'Za luką stoi fraza rzeczownikowa (`his lack of formal training`), nie zdanie z czasownikiem, więc pasuje `Despite` (forma `Despite of` nie istnieje!).',
      examTip: 'Szukaj orzeczenia po spójniku: brak czasownika = `despite / in spite of`.',
    },
    {
      id: 'egq8-4',
      q: 'Wybierz zdanie poprawne gramatycznie:',
      options: [
        'It was so a gripping film that we watched it twice.',
        'There were such many guests that we ran out of chairs.',
        'It was such terrible weather that the match was called off.',
        'She spoke so quiet that nobody in the back row heard her.',
      ],
      correct: 2,
      explanation: '`weather` jest niepoliczalne, więc `such terrible weather` jest bezbłędne. Błędy: `such a gripping film`, `so many guests`, `so quietly` (przysłówek!).',
      examTip: 'Sprawdzaj policzalność rzeczowników po `such` (`advice, weather, news, furniture`).',
    },
    {
      id: 'egq8-5',
      q: 'Uzupełnij: „We spoke in whispers _____ wake the sleeping toddler.”',
      options: [
        'not to',
        'in order not to',
        'so that not to',
        'for not to',
      ],
      correct: 1,
      explanation: 'Przeczący cel przy tym samym podmiocie wyrażamy przez `in order not to` lub `so as not to`.',
      examTip: 'W zdaniach pisemnych CKE samo `not to` w zdaniu celu jest uznawane za błąd lub kolokwializm — wybieraj `in order not to` / `so as not to`.',
    },
    {
      id: 'egq8-6',
      q: 'Wybierz właściwą redukcję zdania: „The research paper _____ by Dr Patel last month has already been cited fifty times.”',
      options: [
        'publishing',
        'published',
        'having published',
        'was published',
      ],
      correct: 1,
      explanation: 'To skrót od `which was published` (strona bierna) → zostaje samo `published`.',
      examTip: 'Bez słowa `which` wstawienie `was published` stworzyłoby błąd podwójnego orzeczenia.',
    },
    {
      id: 'egq8-7',
      q: 'Uzupełnij: „The person to _____ you should address the complaint is the regional director.”',
      options: [
        'who',
        'that',
        'whom',
        'whose',
      ],
      correct: 2,
      explanation: 'Bezpośrednio po przyimku (`to`) dla osoby możemy użyć wyłącznie `whom`.',
      examTip: 'Przyimek + osoba = `whom`; przyimek + rzecz = `which`.',
    },
    {
      id: 'egq8-8',
      q: 'Wybierz najlepsze uzupełnienie: „_____ I admire her determination, I think her timeline is completely unrealistic.”',
      options: [
        'Despite',
        'However',
        'Much as',
        'In spite of',
      ],
      correct: 2,
      explanation: '`Much as + podmiot + czasownik` oznacza „Chociaż bardzo...” i świetnie łączy się z czasownikami typu *admire, like, want, respect*.',
      examTip: '`However` wymagałoby po sobie przymiotnika/przysłówka lub przecinka.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-08-1',
      topicId: 'egn8-2',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: SPITE',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby zachowało sens zdania wyjściowego, używając słowa `SPITE`.\n\n**Zdanie wyjściowe:** Although the tickets were extraordinarily expensive, the concert hall was packed.\n**Słowo klucz:** `SPITE`\n\n**Uzupełnij lukę:** ____________________________ being extraordinarily expensive, the concert hall was packed.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. In spite of the tickets',
      expectedText: [
        'In spite of the tickets',
        'In spite of tickets',
        'In spite of their',
      ],
      officialAnswer: 'In spite of the tickets',
      hint: 'Za luką stoi już gerund `being`, a jego podmiotem muszą być bilety (`the tickets`), bo za przecinkiem jest `the concert hall`!',
      solutionSteps: [
        'Słowo klucz `SPITE` daje konstrukcję `In spite of`.',
        'Ponieważ `being` odnosi się do biletów, a nie do sali koncertowej, musimy zostawić podmiot przed `-ing`: `the tickets`.',
        'Całość: `In spite of the tickets`.',
      ],
      ckeKey: [
        '1 pkt — `In spite of the tickets` (poprawna spójność podmiotów!).',
        '0 pkt — samo `In spite of` (wtedy zdanie znaczyłoby, że to *sala koncertowa* była droga!).',
      ],
    },
    {
      id: 'cke-engg-08-2',
      topicId: 'egn8-3',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: ORDER',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie z wykorzystaniem słowa klucza `ORDER`.\n\n**Zdanie wyjściowe:** We booked the table a month ahead because we didn’t want to wait in a long queue.\n**Słowo klucz:** `ORDER`\n\n**Uzupełnij lukę:** We booked the table a month ahead ____________________________ in a long queue.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. in order not to wait',
      expectedText: [
        'in order not to wait',
        'in order not to have to wait',
        'in order to avoid waiting',
      ],
      officialAnswer: 'in order not to wait',
      hint: 'Cel przeczący z tym samym podmiotem (`we ... we`) oddajemy przez `in order not to + V1`.',
      solutionSteps: [
        'Oba zdania mają ten sam podmiot (`we`).',
        'Wyrażenie celu w przeczeniu przy pomocy `ORDER` to `in order not to wait`.',
      ],
      ckeKey: [
        '1 pkt — `in order not to wait` (lub `in order to avoid waiting`).',
        '0 pkt — `in order to not wait` (błędna pozycja `not` w standardzie CKE) lub `for not waiting`.',
      ],
    },
    {
      id: 'cke-engg-08-3',
      topicId: 'egn8-1',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: Relative Clause z „which” do całego zdania',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz fragment w nawiasie na język angielski.\n\nThe committee postponed the vote until next month, **(co rozczarowało wielu studentów)**.',
      inputLabel: 'Wpisz angielskie tłumaczenie:',
      placeholder: 'np. which disappointed many students',
      expectedText: [
        'which disappointed many students',
        'which disappointed a lot of students',
        'which left many students disappointed',
      ],
      officialAnswer: 'which disappointed many students',
      hint: 'Po przecinku polskie „co” odnoszące się do całego zdania tłumaczymy zawsze jako `which` (NIE `what`!).',
      solutionSteps: [
        'Odniesienie do całego faktu przełożenia głosowania → zaimek `which`.',
        'Czas przeszły (`postponed`) → `disappointed many students`.',
      ],
      ckeKey: [
        '1 pkt — `which disappointed many / a lot of students`.',
        '0 pkt — użycie `what` lub `that` po przecinku.',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 8: Zdania złożone i spójniki',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-08-1',
        title: 'Transformacja ze słowem SUCH',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę używając słowa `SUCH`:\nThe instructions were so confusing that nobody managed to assemble the shelf.\nThey were ____________________________ that nobody managed to assemble the shelf.',
        roundingRule: 'Wpisz brakujący fragment (uwaga: `instructions` to liczba mnoga!).',
        expectedText: [
          'such confusing instructions',
        ],
        officialAnswer: 'such confusing instructions',
        shortExplanation:
          'Rzeczownik `instructions` w liczbie mnogiej nie bierze przedimka `a` → `such confusing instructions`.',
      },
      {
        id: 'ex-engg-08-2',
        title: 'Zdanie przydawkowe z whose',
        maxPoints: 1,
        prompt:
          'Wybierz właściwy zaimek: „That is the architect _____ latest eco-tower won three international awards.”',
        options: [
          'who’s',
          'whose',
          'which',
          'whom',
        ],
        correct: 1,
        officialAnswer: 'whose',
        shortExplanation:
          '`whose` wyraża przynależność („którego wieżowiec”); `who’s` to skrót od *who is / who has*.',
      },
      {
        id: 'ex-engg-08-3',
        title: 'Tłumaczenie fragmentu: szyk przymiotnik + as + S + V',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie (użyj konstrukcji ze słowem `as`):\n**(Chociaż zadanie wydawało się trudne)**, Lena solved it in under ten minutes.',
        roundingRule: 'Wpisz brakujący fragment zaczynający się od przymiotnika.',
        expectedText: [
          'Difficult as the task seemed',
          'Hard as the task seemed',
          'Difficult as the task appeared',
          'Tough as the task seemed',
        ],
        officialAnswer: 'Difficult as the task seemed',
        shortExplanation:
          'Konstrukcja emfatyczna C1: `Przymiotnik + as + podmiot + czasownik` (`Difficult as the task seemed`).',
      },
      {
        id: 'ex-engg-08-4',
        title: 'Zasada so many vs such',
        maxPoints: 1,
        prompt:
          'Wybierz poprawne uzupełnienie: „There were _____ applicants for the scholarship that the interviews lasted a week.”',
        options: [
          'such many',
          'so many',
          'so much',
          'such a lot',
        ],
        correct: 1,
        officialAnswer: 'so many',
        shortExplanation:
          'Z rzeczownikiem policzalnym w liczbie mnogiej (`applicants`) oraz słowem `many` używamy `so`: `so many applicants`.',
      },
      {
        id: 'ex-engg-08-5',
        title: 'Transformacja ze słowem FEAR',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `FEAR`:\nThey spoke quietly because they didn’t want to wake the neighbours.\nThey spoke quietly ____________________________ the neighbours.',
        roundingRule: 'Wpisz brakujący fragment (użyj przyimka po `fear`).',
        expectedText: [
          'for fear of waking',
          'for fear of waking up',
          'for fear they might wake',
          'for fear that they might wake',
        ],
        officialAnswer: 'for fear of waking',
        shortExplanation:
          'Konstrukcja C1 `for fear of + -ing` oznacza „z obawy przed zrobieniem czegoś”.',
      },
    ],
  },
};
