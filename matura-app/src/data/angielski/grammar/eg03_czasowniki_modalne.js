export const eg03CzasownikiModalne = {
  id: 'engg-03',
  displayNum: 3,
  code: 'DZIAŁ 3',
  title: 'Czasowniki modalne teraźniejsze i przeszłe',
  subtitle:
    'Spekulacja teraźniejsza i przeszła (must/can’t/might have done), needn’t have vs didn’t need to, żal (should/ought to have) oraz be able to / manage to.',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn3-1',
      title: 'Dedukcja i spekulacja w teraźniejszości i przeszłości',
      badge: 'CKE Pewniak',
      intro:
        'Czasowniki modalne w funkcji epistemicznej wyrażają **stopień pewności mówiącego**. Na maturze rozszerzonej niemal w każdym arkuszu pojawia się konstrukcja przeszła `modal + have + V3` (lub `modal + have been + -ing`).',
      blocks: [
        {
          type: 'table',
          title: 'Skala pewności: Teraźniejszość vs Przeszłość',
          headers: ['Pewność', 'Teraźniejszość (`modal + V1 / be -ing`)', 'Przeszłość (`modal + have + V3 / been -ing`)'],
          rows: [
            [
              '**~95–100% TAK** (logiczny wniosek)',
              '`must + V1`: `She must be exhausted.`',
              '`must have + V3`: `She must have forgotten the key.`',
            ],
            [
              '**~95–100% NIE** (niemożliwość!)',
              '`can’t / couldn’t + V1`: `He can’t be serious!`',
              '`can’t / couldn’t have + V3`: `You can’t have seen Tom — he is in Rome!`',
            ],
            [
              '**~30–50% MOŻE** (przypuszczenie)',
              '`may / might / could + V1`: `They might be waiting outside.`',
              '`may / might / could have + V3`: `She might have missed the bus.`',
            ],
            [
              '**Oczekiwanie / norma**',
              '`should / ought to + V1`: `The parcel should arrive today.`',
              '`should / ought to have + V3`: `They should have arrived by now.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Krytyczna pułapka CKE: Przeczenie od „must be” to „can’t be”, NIE „mustn’t be”!',
          items: [
            'Czasownik `mustn’t` oznacza **zakaz** (*Nie wolno ci*), a nigdy logiczne zaprzeczenie pewności. Jeśli jesteś pewien, że coś **nie** jest prawdą (albo **nie mogło** się wydarzyć), używasz `can’t` / `couldn’t`: `It can’t have been Lisa!`',
            'Uwaga na różnicę `may/might not have + V3` (= być może nie zrobił) vs `can’t / couldn’t have + V3` (= na pewno nie mógł zrobić).',
          ],
        },
      ],
    },
    {
      id: 'egn3-2',
      title: 'Konieczność, brak konieczności i krytyka przeszłości',
      badge: 'Klasyka Transformacji',
      intro:
        'Drugim najczęstszym tematem CKE w obrębie modali jest rozróżnienie między **brakiem obowiązku**, **niepotrzebnie wykonaną czynnością** oraz **krytyką/żalem po fakcie**.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'needn’t have + V3 vs didn’t need to + V1',
              desc: 'Czy czynność została w końcu wykonana, czy nie?',
              details: {
                summary: 'Obie formy mówią o braku konieczności w przeszłości, ale mają zupełnie inny skutek!',
                bullets: [
                  '`I needn’t have bought bread.` = **Kupiłem** chleb, a potem okazało się, że niepotrzebnie (w domu już był).',
                  '`I didn’t need to buy bread.` (lub `didn’t have to`) = Nie było potrzeby, więc **najprawdopodobniej nie kupiłem** (bo wiedziałem o tym wcześniej).',
                  'W transformacji ze słowem `NEEDN’T` szukaj w zdaniu wyjściowym sygnałów typu *unnecessarily, wasn’t necessary, didn’t need to do it, shouldn’t have bothered*.',
                ],
                essayUse: 'Jedna z topowych transformacji na CKE PR: `It wasn’t necessary for you to bring a gift` → `You needn’t have brought a gift` (jeśli gość już przyniósł prezent!).',
              },
            },
            {
              term: 'should have + V3 / ought to have + V3',
              desc: 'Żal, wyrzut lub krytyka dotycząca przeszłości („powinien był”).',
              details: {
                summary: 'Mówi, co było słuszne, ale **nie zostało zrobione** (lub w przeczeniu: zostało zrobione niesłusznie).',
                bullets: [
                  '`You should have told me earlier!` (Ale nie powiedziałeś — mam pretensję).',
                  '`I shouldn’t have eaten so much cake.` (Zjadłem i żałuję).',
                  '`ought to have + V3` znaczy dokładnie to samo i ma identyczny rejestr, choć w pytaniach/przeczeniach częstsze jest `should`.',
                ],
                essayUse: 'Świetnie łączy się z trybami warunkowymi (III tryb) oraz z transformacjami ze słowem `SUPPOSED` (*were supposed to*).',
              },
            },
            {
              term: 'could have + V3 (niewykorzystana szansa)',
              desc: 'Mógł coś zrobić w przeszłości, ale tego nie zrobił (albo miał szczęście, że uniknął wypadku).',
              details: {
                summary: 'Dwa konteksty C1: szansa oraz ostrzeżenie po fakcie.',
                bullets: [
                  '`He could have won the race, but he fell.` (miał potencjał, ale nie wygrał).',
                  '`Drive carefully! You could have hit that cyclist!` (na szczęście nie uderzyłeś).',
                ],
                essayUse: 'Często pojawia się w zdaniach z `luckily` lub `fortunately`.',
              },
            },
            {
              term: 'was/were supposed to + V1',
              desc: 'Coś było zaplanowane lub oczekiwane, ale prawdopodobnie nie doszło do skutku.',
              details: {
                summary: 'Przeszły odpowiednik `should have + V3` w znaczeniu naruszonego planu lub obowiązku.',
                bullets: [
                  '`The plumber was supposed to come at 10, but he never showed up.`',
                  '`You weren’t supposed to read my diary!` (Nie wolno ci było / nie miałeś prawa).',
                ],
                essayUse: 'Słowo klucz `SUPPOSED` pojawia się regularnie w transformacjach maturalnych.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'egn3-3',
      title: 'Umiejętność i konkretny sukces: could vs was able to vs managed to',
      badge: 'Pułapka B2+/C1',
      intro:
        'W czasie teraźniejszym *can* i *be able to* są w większości przypadków wymienne. W przeszłości pojawia się jednak subtelna reguła dotycząca **jednorazowego sukcesu w trudnej sytuacji**.',
      blocks: [
        {
          type: 'table',
          title: 'Umiejętność ogólna vs jednorazowe pokonanie trudności',
          headers: ['Sytuacja w przeszłości', 'Poprawna forma', 'Komentarz CKE'],
          rows: [
            [
              'Ogólna umiejętność w przeszłości',
              '`could` lub `was/were able to`',
              '`Mozart could play the piano at four.`',
            ],
            [
              'Jednorazowy sukces mimo przeszkód (**twierdzenie**)',
              '`was/were able to` / `managed to` / `succeeded in + -ing`',
              '`The fire spread fast, but everyone was able to / managed to escape.` (NIE: *everyone could escape*!)',
            ],
            [
              'Jednorazowa porażka (**przeczenie**)',
              '`couldn’t` lub `wasn’t able to`',
              '`I tried hard, but I couldn’t open the jammed door.` (W przeczeniu *couldn’t* jest zawsze OK!)',
            ],
            [
              'Czasowniki zmysłów (*see, hear, smell, feel, understand*)',
              '`could` (nawet jednorazowo!)',
              '`Despite the fog, we could clearly see the lighthouse.`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Schemat transformacji: managed to ↔ succeeded in',
          items: [
            '`managed to + V1` (np. *managed to convince him*) = `succeeded in + -ing` (*succeeded in convincing him*) = `was/were able to + V1`.',
            'W czasach złożonych (np. po *will*, *would*, *have*, *to*) brakuje bezokolicznika od *can* — zawsze wstawiamy **`be able to`**: `I would like to be able to speak Spanish.` / `She hasn’t been able to sleep.`',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf3-1',
      front: 'Jak w czasie przeszłym wyrazisz 99% pewności, że coś się **NIE wydarzyło**?',
      back: '`can’t have + V3` lub `couldn’t have + V3`: `She can’t have stolen the ring — she wasn’t even there.`',
      hint: 'Nigdy nie używaj w tej funkcji *mustn’t have*!',
      category: 'Dedukcja',
      speak: 'He cannot have written this report alone; the style is completely different.',
    },
    {
      id: 'egf3-2',
      front: 'Jaka jest różnica między `needn’t have done` a `didn’t need to do`?',
      back: '**needn’t have done** = zrobił to, choć nie było trzeba (strata czasu). **didn’t need to do** = nie było trzeba, więc tego nie zrobił.',
      hint: 'Czy czynność została wykonana?',
      category: 'Brak konieczności',
      speak: 'You need not have washed the dishes; we have a dishwasher.',
    },
    {
      id: 'egf3-3',
      front: 'Jak wyrazisz żal lub krytykę, że ktoś nie zrobił czegoś w przeszłości?',
      back: '`should have + V3` lub `ought to have + V3`: `You should have backed up your files before the update.`',
      hint: 'Polskie „powinien był”.',
      category: 'Krytyka przeszłości',
      speak: 'We ought to have booked the ferry tickets a month earlier.',
    },
    {
      id: 'egf3-4',
      front: 'Dlaczego zdanie `Although the exam was hard, I could pass it` jest błędne?',
      back: 'Ponieważ chodzi o **jednorazowy sukces w trudnej sytuacji**. Musimy użyć `was able to pass` lub `managed to pass`.',
      hint: '*could* opisuje ogólną umiejętność albo przeczenie (*couldn’t*).',
      category: 'Umiejętność',
      speak: 'Although the road was icy, the driver managed to stop in time.',
    },
    {
      id: 'egf3-5',
      front: 'Jak przekształcisz `managed to repair` na konstrukcję z czasownikiem `succeed`?',
      back: '`succeeded in repairing` (`succeed in + -ing`).',
      hint: 'Uwaga na przyimek i formę kolejnego czasownika!',
      category: 'Transformacje CKE',
      speak: 'The engineers finally succeeded in restoring the power supply.',
    },
    {
      id: 'egf3-6',
      front: 'Co oznacza `mustn’t` w przeciwieństwie do `don’t have to`?',
      back: '**mustn’t** = zakaz (*nie wolno*); **don’t have to / needn’t** = brak przymusu (*nie musisz, ale możesz*).',
      hint: 'Najczęstsza pułapka myląca Polaków (bo po polsku „nie musisz”).',
      category: 'Zakaz vs Brak przymusu',
      speak: 'You do not have to wear a tie, but you must not take photos inside.',
    },
    {
      id: 'egf3-7',
      front: 'Jak połączysz `may/might` ze spekulacją o czynności **trwającej właśnie teraz**?',
      back: '`may / might / could + be + -ing`: `Don’t call him now — he might be driving.`',
      hint: 'Modal + forma ciągła bezokolicznika.',
      category: 'Dedukcja',
      speak: 'Do not disturb her right now; she might be having a call.',
    },
    {
      id: 'egf3-8',
      front: 'Co wyraża konstrukcja `be bound to` w porównaniu z `must`?',
      back: '`must` wnioskuje na podstawie dowodów (*He has a tan — he must have been on holiday*); `be bound to` przewiduje nieuniknioną przyszłość.',
      hint: 'Wniosek vs nieuchronna przyszłość.',
      category: 'Modalność',
      speak: 'Looking at his pale face, he must be feeling really unwell.',
    },
    {
      id: 'egf3-9',
      front: 'Jakie są wyjątki od zakazu używania `could` dla jednorazowego zdarzenia w przeszłości?',
      back: 'Czasowniki zmysłów i procesów umysłowych: **see, hear, smell, taste, feel, remember, understand** oraz zdania przeczące (**couldn’t**).',
      hint: 'Zmysły + przeczenia.',
      category: 'Umiejętność',
      speak: 'From the balcony we could hear the orchestra rehearsing.',
    },
    {
      id: 'egf3-10',
      front: 'Co znaczy `You might have told me!` wypowiedziane z irytacją?',
      back: 'Wyrzut o niezrobienie czegoś („Mogłeś mi chociaż powiedzieć!” — odpowiednik `You could/should have told me`).',
      hint: 'Z irytacją w tonie, tylko dla *might/could*.',
      category: 'C1 Modale',
      speak: 'You might have warned me that the meeting had been cancelled!',
    },
    {
      id: 'egf3-11',
      front: 'Jaka forma po `have` zastępuje brakujące czasy od `can` (np. po `will` albo w Present Perfect)?',
      back: '`be able to`: `I haven’t been able to reach him all week.` / `Will you be able to join us?`',
      hint: '*can* to czasownik ułomny (nie ma bezokolicznika ani imiesłowu).',
      category: 'be able to',
      speak: 'Unfortunately, I have not been able to contact the supplier yet.',
    },
    {
      id: 'egf3-12',
      front: 'Co znaczy `must have been + -ing`?',
      back: 'Logiczny wniosek o czynności **trwającej przez pewien czas w przeszłości**: `His eyes were red — he must have been working at the screen all night.`',
      hint: 'Past deduction + Continuous.',
      category: 'Dedukcja przeszła',
      speak: 'The kitchen smells of garlic; someone must have been cooking.',
    },
  ],

  quiz: [
    {
      id: 'egq3-1',
      q: 'Wybierz poprawne zdanie: „Look! The lights are off and nobody is answering the bell. They _____ out.”',
      options: [
        'must go',
        'must have gone',
        'can’t have gone',
        'should have gone',
      ],
      correct: 1,
      explanation: 'Mamy dowody teraz (zgaszone światła), na podstawie których wnioskujemy o czynności z przeszłości (wyszli) → `must have + V3`.',
      examTip: 'Rozdziel czas dowodu (teraz) od czasu ocenianego zdarzenia (przeszłość).',
    },
    {
      id: 'egq3-2',
      q: 'Uzupełnij: „You _____ all that food! Half of the guests cancelled at the last minute, so now we have huge leftovers.”',
      options: [
        'didn’t need to cook',
        'needn’t have cooked',
        'mustn’t have cooked',
        'couldn’t cook',
      ],
      correct: 1,
      explanation: 'Skoro zostały resztki („we have huge leftovers”), jedzenie zostało ugotowane niepotrzebnie → `needn’t have + V3`.',
      examTip: 'Szukaj wskazówki w drugim zdaniu, czy dana czynność faktycznie się odbyła!',
    },
    {
      id: 'egq3-3',
      q: 'Wybierz poprawną formę: „The ferry was cancelled, so we _____ catch the night train instead.”',
      options: [
        'must',
        'had to',
        'should',
        'must have',
      ],
      correct: 1,
      explanation: '`must` nie ma formy czasu przeszłego dla obowiązku/konieczności. W przeszłości używamy wyłącznie `had to`.',
      examTip: '`must have + V3` to TYLKO dedukcja („na pewno coś zrobił”), nigdy przeszły obowiązek!',
    },
    {
      id: 'egq3-4',
      q: 'Uzupełnij: „That _____ Mark you saw at the airport yesterday — he has been in hospital since Monday.”',
      options: [
        'mustn’t have been',
        'needn’t have been',
        'can’t have been',
        'shouldn’t have been',
      ],
      correct: 2,
      explanation: 'Logiczna niemożliwość w przeszłości wymaga `can’t / couldn’t have + V3`.',
      examTip: 'Nigdy nie wybieraj `mustn’t have` w funkcji dedukcji — taka forma praktycznie nie istnieje jako zaprzeczenie pewności.',
    },
    {
      id: 'egq3-5',
      q: 'Które zdanie jest poprawne gramatycznie?',
      options: [
        'The climbers could reach the summit just before the storm hit.',
        'The climbers succeeded to reach the summit before the storm.',
        'The climbers managed to reach the summit just before the storm hit.',
        'The climbers were able reach the summit before the storm.',
      ],
      correct: 2,
      explanation: 'Jednorazowy sukces w trudnej sytuacji wymaga `managed to + V1`, `was/were able to + V1` lub `succeeded in + -ing`.',
      examTip: '`succeed in + -ing`, a `manage to + V1` — nie mieszaj przyimków!',
    },
    {
      id: 'egq3-6',
      q: 'Uzupełnij: „Visitors _____ touch any of the exhibits under any circumstances.”',
      options: [
        'don’t have to',
        'needn’t',
        'mustn’t',
        'aren’t able to',
      ],
      correct: 2,
      explanation: 'Wyrażenie `under any circumstances` wskazuje na kategoryczny zakaz → `mustn’t`.',
      examTip: 'Każde *not allowed to / prohibited* w CKE równa się `mustn’t`.',
    },
    {
      id: 'egq3-7',
      q: 'Wybierz najlepsze uzupełnienie: „I deeply regret my reaction. I _____ my temper during the interview.”',
      options: [
        'shouldn’t have lost',
        'needn’t have lost',
        'can’t have lost',
        'didn’t need to lose',
      ],
      correct: 0,
      explanation: '`I deeply regret...` sygnalizuje żal za popełniony błąd w przeszłości → `shouldn’t have + V3`.',
      examTip: 'Słowa `regret / blame / mistake` to sygnały dla `should (not) have + V3`.',
    },
    {
      id: 'egq3-8',
      q: 'Uzupełnij: „Since the entrance fee was waived for students, we _____ anything to enter the museum.”',
      options: [
        'needn’t have paid',
        'didn’t need to pay',
        'shouldn’t have paid',
        'mustn’t pay',
      ],
      correct: 1,
      explanation: 'Opłatę zniesiono z góry, więc studenci nie musieli płacić i po prostu nie zapłacili → `didn’t need to pay`.',
      examTip: 'Brak przymusu przed akcją (i brak jej wykonania) = `didn’t need to / didn’t have to`.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-03-1',
      topicId: 'egn3-1',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: dedukcja przeszła (CAN’T)',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby zachowało sens zdania wyjściowego, używając słowa `CAN’T`.\n\n**Zdanie wyjściowe:** I am sure it wasn’t Leo who deleted the shared folder.\n**Słowo klucz:** `CAN’T`\n\n**Uzupełnij lukę:** It ____________________________ who deleted the shared folder.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: "np. can't have been Leo",
      expectedText: [
        "can't have been Leo",
        'cannot have been Leo',
        "can't be Leo",
      ],
      officialAnswer: "can't have been Leo",
      hint: 'Zdanie wyjściowe dotyczy przeszłości (`wasn’t Leo`), więc po `can’t` potrzebujesz formy przeszłej `have + V3` od `be`.',
      solutionSteps: [
        '`I am sure it wasn’t...` wyraża niemal stuprocentowe przekonanie, że coś w przeszłości nie było prawdą.',
        'Stosujemy konstrukcję `can’t have + V3`.',
        'Czasownik `wasn’t` daje `have been`, stąd: `can’t have been Leo`.',
      ],
      ckeKey: [
        '1 pkt — poprawne `can’t have been Leo` / `cannot have been Leo`.',
        '0 pkt — brak `have` (`can’t be Leo` zmienia czas!) lub użycie `mustn’t`.',
      ],
    },
    {
      id: 'cke-engg-03-2',
      topicId: 'egn3-2',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: needn’t have + V3',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie z wykorzystaniem słowa klucza `NEEDN’T`.\n\n**Zdanie wyjściowe:** You printed out all forty pages, although the teacher only wanted an electronic copy.\n**Słowo klucz:** `NEEDN’T`\n\n**Uzupełnij lukę:** You ____________________________ all forty pages, as the teacher only wanted an electronic copy.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: "np. needn't have printed out",
      expectedText: [
        "needn't have printed out",
        'need not have printed out',
        "needn't have printed",
        'need not have printed',
      ],
      officialAnswer: "needn't have printed out",
      hint: 'Czynność została już wykonana (`You printed out...`), ale okazała się zbędna → `needn’t have + V3`.',
      solutionSteps: [
        'Adresat faktycznie wydrukował strony (czynność wykonana niepotrzebnie).',
        'Zastępujemy to konstrukcją `needn’t have + V3`.',
        'Zachowujemy frazę czasownikową `print out`: `needn’t have printed out`.',
      ],
      ckeKey: [
        '1 pkt — `needn’t have printed out` (lub `needn’t have printed`).',
        '0 pkt — `didn’t need to print` (brak słowa klucza) lub `needn’t print`.',
      ],
    },
    {
      id: 'cke-engg-03-3',
      topicId: 'egn3-3',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: succeed in + -ing',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz na język angielski fragment podany w nawiasie.\n\nEven though the software crashed twice, the students **(zdołali odzyskać wszystkie)** unsaved graphs before the deadline.',
      inputLabel: 'Wpisz angielskie tłumaczenie:',
      placeholder: 'np. managed to recover all',
      expectedText: [
        'managed to recover all',
        'managed to recover all the',
        'were able to recover all',
        'were able to recover all the',
        'succeeded in recovering all',
        'succeeded in recovering all the',
      ],
      officialAnswer: 'managed to recover all the',
      hint: 'Jednorazowy sukces w trudnej sytuacji (`crashed twice`) — NIE wolno tu użyć `could`! Użyj `managed to` lub `were able to`.',
      solutionSteps: [
        'Kontekst trudności + jednorazowy sukces w przeszłości wyklucza `could`.',
        'Poprawne warianty: `managed to recover`, `were able to recover` lub `succeeded in recovering`.',
        'Dodajemy dopełnienie: `all (the)`.',
      ],
      ckeKey: [
        '1 pkt — poprawne użycie `managed to` / `were able to` / `succeeded in -ing` z czasownikiem `recover` / `retrieve` / `restore`.',
        '0 pkt — użycie `could recover`.',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 3: Czasowniki modalne',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-03-1',
        title: 'Transformacja ze słowem SUPPOSED',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę używając słowa `SUPPOSED`:\nYou should have handed in the assignment yesterday.\nYou ____________________________ the assignment yesterday.',
        roundingRule: 'Wpisz wyłącznie brakujący fragment.',
        expectedText: [
          'were supposed to hand in',
          'were supposed to have handed in',
          'were supposed to submit',
        ],
        officialAnswer: 'were supposed to hand in',
        shortExplanation:
          'Niewywiązanie się z obowiązku z przeszłości oddajemy przez `were supposed to + V1` (lub `to have + V3`).',
      },
      {
        id: 'ex-engg-03-2',
        title: 'Dedukcja teraźniejsza vs przeszła',
        maxPoints: 1,
        prompt:
          'Wybierz właściwą opcję: „Why is the kitchen floor soaking wet? Someone _____ the tap running.”',
        options: [
          'must leave',
          'must have left',
          'can’t have left',
          'should leave',
        ],
        correct: 1,
        officialAnswer: 'must have left',
        shortExplanation:
          'Mokra podłoga teraz jest skutkiem czynności z przeszłości — wnioskujemy z dużym prawdopodobieństwem przez `must have + V3`.',
      },
      {
        id: 'ex-engg-03-3',
        title: 'Tłumaczenie fragmentu: nie wolno (zakaz w przeszłości)',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie:\nDuring the archive visit, researchers **(nie wolno było używać)** flash photography near the manuscripts.',
        roundingRule: 'Wpisz brakujące słowa po angielsku.',
        expectedText: [
          'were not allowed to use',
          "weren't allowed to use",
          'were forbidden to use',
          'were not permitted to use',
        ],
        officialAnswer: 'were not allowed to use',
        shortExplanation:
          '`mustn’t` nie ma formy czasu przeszłego — przeszły zakaz wyrażamy przez `was/were not allowed to` lub `were forbidden to`.',
      },
      {
        id: 'ex-engg-03-4',
        title: 'Kontrast: needn’t have vs didn’t need to',
        maxPoints: 1,
        prompt:
          'W którym zdaniu mówiący **wykonał** niepotrzebną czynność?',
        options: [
          'Because the lecture was online, I didn’t need to commute to campus.',
          'I carried my heavy umbrella all day, though I needn’t have taken it — not a drop of rain fell.',
          'She didn’t have to wake up early on Sunday.',
          'They weren’t required to submit a paper copy.',
        ],
        correct: 1,
        officialAnswer: 'I needn’t have taken it',
        shortExplanation:
          'Tylko `needn’t have + V3` informuje, że czynność została wykonana („nosiłem parasol cały dzień”), mimo że była zbędna.',
      },
      {
        id: 'ex-engg-03-5',
        title: 'Transformacja ze słowem SUCCEEDED',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `SUCCEEDED`:\nAfter three attempts, Maya finally managed to unlock the encrypted archive.\nAfter three attempts, Maya finally ____________________________ the encrypted archive.',
        roundingRule: 'Wpisz brakujący fragment.',
        expectedText: [
          'succeeded in unlocking',
        ],
        officialAnswer: 'succeeded in unlocking',
        shortExplanation:
          'Po czasowniku `succeed` stosujemy przyimek `in` oraz gerund (`-ing`): `succeeded in unlocking`.',
      },
    ],
  },
};
