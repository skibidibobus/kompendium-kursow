export const eg04StronaBiernaCausative = {
  id: 'engg-04',
  displayNum: 4,
  code: 'DZIAŁ 4',
  title: 'Strona bierna, konstrukcje bezosobowe i Causative',
  subtitle:
    'Passive Voice we wszystkich czasach, bezokolicznik bierny, Impersonal Passive (It is believed / He is thought to have...) oraz have/get something done.',
  duration: '4–5 h',
  xp: 240,

  notes: [
    {
      id: 'egn4-1',
      title: 'Strona bierna: czasy złożone, przyimki i konstrukcje z dwoma dopełnieniami',
      badge: 'Fundament B2+',
      intro:
        'Strona bierna (`be + V3`) na poziomie rozszerzonym wymaga płynnego łączenia z czasami Continuous (`is being repaired`, `was being built`), bezokolicznikiem biernym (`to be / to have been + V3`) oraz czasownikami złożonymi (*phrasal verbs*), gdzie przyimek **zawsze zostaje przy czasowniku**.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-eng-passive-causative',
          title: 'Rysunek 2. Strona Bierna, Konstrukcje Bez­osobowe i Causative (PR)',
          caption: 'Zestawienie schematów Impersonal Passive (to + V1 vs to have + V3) oraz konstrukcji kauzatywnych.',
        },
        {
          type: 'table',
          title: 'Odmiana strony biernej w kluczowych strukturach CKE',
          headers: ['Struktura czynna', 'Odpowiednik bierny', 'Uwaga CKE'],
          rows: [
            [
              'Present / Past Continuous (`is/was writing`)',
              '`is / was being written`',
              'Nie zgub słówka **`being`** — bez niego zmieniasz czas na Simple!',
            ],
            [
              'Present / Past Perfect (`has/had written`)',
              '`has / had been written`',
              'W stronie biernej Perfect ma zawsze **`been + V3`**.',
            ],
            [
              'Modal Perfect (`must have stolen`)',
              '`must have been stolen`',
              'Bezokolicznik przeszły bierny po modalach.',
            ],
            [
              'Czasownik + przyimek (`look after, laugh at`)',
              '`The baby is being looked after.`',
              'Przyimek zostaje na końcu zdania!',
            ],
            [
              'Gerund (`hate people lying to me`)',
              '`hate being lied to`',
              'Bierna forma gerundu: **`being + V3`**.',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: make sb DO sth vs be made TO DO sth + need -ing',
          items: [
            'Czasownik `make` w stronie czynnej ma **goły bezokolicznik** (*They made him apologise*), ale w stronie biernej **odzyskuje słówko `to`**: `He was made TO apologise.` (to samo dotyczy `hear/see sb do` → `was seen to leave`).',
            'Konstrukcja `need + -ing` ma znaczenie bierne: `The roof needs repairing` = `The roof needs to be repaired.`',
            'Wyrażenia z `by` (wykonawca) vs `with` (narzędzie/materiał): `The window was smashed by a burglar with a brick.`',
          ],
        },
      ],
    },
    {
      id: 'egn4-2',
      title: 'Impersonal Passive: It is said that... / He is thought to...',
      badge: 'CKE Pewniak',
      intro:
        'Konstrukcja z czasownikami opinii i przekazu (*say, believe, think, expect, report, rumour, allege, know, claim*) pojawia się na maturze rozszerzonej niemal co roku. Kluczem do bezbłędnych transformacji jest dobranie właściwego **bezokolicznika** po czasowniku w stronie biernej.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: '1. Czynność teraźniejsza lub przyszła → to + V1',
              desc: 'Czasownik w zdaniu podrzędnym jest równoczesny z orzeczeniem głównym (lub dotyczy przyszłości).',
              details: {
                summary: '`People think he lives in Oslo.` → `It is thought that he lives in Oslo.` → `He is thought to live in Oslo.`',
                bullets: [
                  'Jeśli czynność trwa w tej chwili (*is living / is working*), użyj bezokolicznika ciągłego: `He is thought to be living in Oslo.`',
                  'W stronie biernej zdania podrzędnego (*will be signed*): `The deal is expected to be signed soon.`',
                ],
                essayUse: 'W rozprawkach forma `It is widely believed that...` podnosi ocenę za zakres środków.',
              },
            },
            {
              term: '2. Czynność wcześniejsza (przeszłość!) → to have + V3',
              desc: 'Czasownik w zdaniu podrzędnym odnosi się do przeszłości (*stole, lived, has escaped, was built*).',
              details: {
                summary: '`Police believe the thief escaped at night.` → `The thief is believed TO HAVE ESCAPED at night.`',
                bullets: [
                  'Jeśli czynność w przeszłości była bierna (*was built in 1920*): `The bridge is thought to have been built in 1920.`',
                  'Jeśli czynność w przeszłości trwała (*was hiding*): `He is alleged to have been hiding in the woods.`',
                  'Gdy czasownik raportujący też jest w przeszłości (*was thought*), a zdanie podrzędne jest jeszcze wcześniejsze (*had stolen*): również `to have stolen`!',
                ],
                essayUse: 'Najczęstszy błąd maturzystów to pisanie `is believed to escape` zamiast `to have escaped` dla przeszłości!',
              },
            },
          ],
        },
        {
          type: 'prose',
          heading: 'Dwa modele z czasownikiem w czasie przeszłym: was said vs is said',
          paragraphs: [
            'Uważnie czytaj czas pierwszego czasownika! `People said that he was a spy` (obie czynności w tym samym momencie w przeszłości) → `He was said to be a spy.` (tu `to be`, bo `was` jest równoczesne z `said`!).',
            'Natomiast `People say that he was a spy` (teraz mówią o przeszłości) → `He is said to have been a spy.` (tu `to have been`, bo między `say` a `was` jest różnica czasu!).',
          ],
        },
      ],
    },
    {
      id: 'egn4-3',
      title: 'Causative Form: have / get something done & have sb do / get sb to do',
      badge: 'Poziom B2+/C1',
      intro:
        'Gdy **zlecasz komuś usługę** (mechanikowi, fryzjerowi, tłumaczowi) albo **doświadczasz przykrego zdarzenia** (ukradziono ci portfel), po angielsku nie mówisz, że zrobiłeś to sam (*I cut my hair* = sam się ostrzygłem!), lecz używasz konstrukcji kauzatywnej.',
      blocks: [
        {
          type: 'table',
          title: 'Zestawienie konstrukcji kauzatywnych (Causative)',
          headers: ['Wzór', 'Znaczenie i rejestr', 'Przykład'],
          rows: [
            [
              '`have + obiekt + V3`',
              'Zlecenie usługi (wszystkie czasy) lub przykry incydent (kradzież, wypadek).',
              '`We are having the kitchen painted next week.` / `He had his bike stolen.`',
            ],
            [
              '`get + obiekt + V3`',
              'Nieco mniej formalne zlecenie; podkreśla wysiłek lub dopilnowanie sprawy.',
              '`I finally got my laptop repaired.`',
            ],
            [
              '`have + osoba + V1`',
              'Zlecić/kazać konkretnej osobie coś zrobić (goły bezokolicznik!).',
              '`The manager had his assistant send the invoices.`',
            ],
            [
              '`get + osoba + TO + V1`',
              'Przekonać / namówić / skłonić kogoś do zrobienia czegoś (z `to`!).',
              '`How did you get your brother to help you move?`',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Uwaga w czasie Present Simple i Past Simple!',
          items: [
            'W konstrukcji `have sth done` czasownik `have` jest czasownikiem pełnym (nie posiłkowym!), więc pytania i przeczenia tworzymy przez **do / does / did**: `Did you have your eyes tested?` (NIE: *Had you your eyes tested?*), `We don’t have our windows cleaned.`',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'egf4-1',
      front: 'Jak przekształcisz zdanie z `make` na stronę bierną: `They made him sign the confession`?',
      back: '`He was made TO sign the confession.` (w stronie biernej po `make` wraca słówko `to`).',
      hint: 'Active: make sb DO; Passive: be made TO DO.',
      category: 'Passive Voice',
      speak: 'The witness was made to repeat his statement twice.',
    },
    {
      id: 'egf4-2',
      front: 'Kiedy w Impersonal Passive używamy `to have + V3` zamiast `to + V1`?',
      back: 'Gdy czynność w zdaniu podrzędnym wydarzyła się **wcześniej** niż czasownik raportujący (np. *People say he stole...* → `He is said to have stolen...`).',
      hint: 'Różnica czasów między *say* a czynnością.',
      category: 'Impersonal Passive',
      speak: 'The manuscript is believed to have been written in the fifteenth century.',
    },
    {
      id: 'egf4-3',
      front: 'Jaka jest różnica między `I cut my hair` a `I had my hair cut`?',
      back: '`I cut my hair` = obciąłem je sam nożyczkami; `I had my hair cut` = poszedłem do fryzjera (zleciłem usługę).',
      hint: 'Causative = wykonuje ktoś inny dla ciebie.',
      category: 'Causative',
      speak: 'I am going to have my hair cut before the graduation ceremony.',
    },
    {
      id: 'egf4-4',
      front: 'Jakie dwa znaczenia ma konstrukcja `have + obiekt + V3`?',
      back: '1) **Zlecenie usługi** (*I had my car serviced*); 2) **Nieszczęśliwy wypadek / doświadczenie niezależne od nas** (*I had my wallet stolen*).',
      hint: 'Nie tylko fryzjer i mechanik, ale też kradzież czy złamana ręka.',
      category: 'Causative',
      speak: 'Unfortunately, Mark had his passport stolen at the train station.',
    },
    {
      id: 'egf4-5',
      front: 'Czym różnią się `have sb DO sth` i `get sb TO DO sth`?',
      back: '**have + osoba + V1** (bez `to`, polecenie/zlecenie) vs **get + osoba + TO + V1** (z `to`, przekonanie/nakłonienie).',
      hint: 'Obecność lub brak cząstki `to`.',
      category: 'Causative',
      speak: 'She finally got her flatmate to clean the kitchen.',
    },
    {
      id: 'egf4-6',
      front: 'Jak zadasz pytanie w Past Simple z konstrukcją `have sth done`?',
      back: '`Did you have + obiekt + V3?` (np. `Did you have the roof fixed?` — używamy operatora `did`).',
      hint: '*have* jest tu czasownikiem głównym, jak *buy* czy *make*.',
      category: 'Causative',
      speak: 'Did you have your bike repaired at the local workshop?',
    },
    {
      id: 'egf4-7',
      front: 'Co oznacza `The brakes need checking` i jak zapisać to w stronie biernej z bezokolicznikiem?',
      back: 'Znaczy „Hamulce wymagają sprawdzenia” = `The brakes need to be checked.`',
      hint: '`need + -ing` = `need to be + V3`.',
      category: 'Passive Voice',
      speak: 'These old floorboards need replacing as soon as possible.',
    },
    {
      id: 'egf4-8',
      front: 'Jak utworzysz stronę bierną od czasownika z przyimkiem, np. `Nobody has slept in this bed`?',
      back: '`This bed hasn’t been slept IN.` (przyimek zawsze zostaje na końcu przy czasowniku).',
      hint: 'Nie opuszczaj przyimka `in`!',
      category: 'Passive Voice',
      speak: 'The missing documents are still being looked for.',
    },
    {
      id: 'egf4-9',
      front: 'Jak tworzymy bierny gerund (np. po `hate`, `avoid`, `can’t stand`)?',
      back: '`being + V3`: `I hate being interrupted.` / `She avoided being seen.`',
      hint: 'Po czasownikach biorących *-ing* wstawiamy *being + V3*.',
      category: 'Passive Gerund',
      speak: 'Most people dislike being photographed without permission.',
    },
    {
      id: 'egf4-10',
      front: 'Przekształć: `People say that the company is losing money` (zaczynając od `The company...`).',
      back: '`The company is said to be losing money.` (bezokolicznik ciągły `to be + -ing` dla czynności w toku).',
      hint: 'Czynność w trakcie teraz → `to be + -ing`.',
      category: 'Impersonal Passive',
      speak: 'The board is reported to be considering a merger.',
    },
    {
      id: 'egf4-11',
      front: 'Kiedy używamy `by`, a kiedy `with` w stronie biernej?',
      back: '**by** wskazuje wykonawcę/sprawcę (*painted by Monet*); **with** wskazuje narzędzie, materiał lub składnik (*filled with water, cut with a knife*).',
      hint: 'Agent = by; Instrument/material = with.',
      category: 'Passive Voice',
      speak: 'The lock was forced open with a crowbar.',
    },
    {
      id: 'egf4-12',
      front: 'Co wyraża `get + V3` w mowie codziennej (np. `get promoted`, `get caught`, `get stuck`)?',
      back: 'Dynamiczną zmianę stanu lub nieoczekiwane/przypadkowe zdarzenie w stronie biernej (bardziej potoczne niż `be + V3`).',
      hint: 'Np. awans, złapanie, utknięcie w korku.',
      category: 'Get-Passive',
      speak: 'Several commuters got stuck in the lift for an hour.',
    },
  ],

  quiz: [
    {
      id: 'egq4-1',
      q: 'Uzupełnij: „The suspect is believed _____ the country using a forged passport last month.”',
      options: [
        'to leave',
        'to have left',
        'that he left',
        'to be leaving',
      ],
      correct: 1,
      explanation: 'Określenie `last month` wskazuje na czynność wcześniejszą od teraźniejszego `is believed` → wymagany jest bezokolicznik przeszły `to have left`.',
      examTip: 'Po `He is believed...` nigdy nie stawiamy *that*!',
    },
    {
      id: 'egq4-2',
      q: 'Wybierz poprawną formę: „Wait in the reception — your documents _____ right now.”',
      options: [
        'are printing',
        'are being printed',
        'have been printed',
        'will be printing',
      ],
      correct: 1,
      explanation: 'Dokumenty nie drukują się same (strona bierna), a czynność trwa teraz (`right now`) → Present Continuous Passive (`are being printed`).',
      examTip: 'Sprawdź, czy podmiot jest wykonawcą czy odbiorcą czynności!',
    },
    {
      id: 'egq4-3',
      q: 'Które zdanie jest poprawne gramatycznie?',
      options: [
        'The recruits were made run five kilometres.',
        'The recruits were made to run five kilometres.',
        'The recruits had made to run five kilometres.',
        'The recruits were making to run five kilometres.',
      ],
      correct: 1,
      explanation: 'W stronie biernej po `make` zawsze pojawia się `to`: `be made to + V1`.',
      examTip: 'Identycznie zachowuje się `see/hear`: `was seen to enter`.',
    },
    {
      id: 'egq4-4',
      q: 'Uzupełnij: „We _____ the central heating installed before the winter frosts arrived.”',
      options: [
        'had',
        'were having',
        'have had',
        'got to',
      ],
      correct: 0,
      explanation: '`had + obiekt (the central heating) + V3 (installed)` tworzy Causative w Past Simple.',
      examTip: 'Zwróć uwagę na szyk: najpierw rzecz (`the central heating`), potem V3 (`installed`).',
    },
    {
      id: 'egq4-5',
      q: 'Wybierz właściwą opcję: „How did you manage to get your teenage son _____ his room?”',
      options: [
        'tidy',
        'to tidy',
        'tidied',
        'tidying',
      ],
      correct: 1,
      explanation: 'Konstrukcja `get + osoba + TO + V1` („namówić/skłonić kogoś do zrobienia czegoś”) wymaga `to` przed czasownikiem.',
      examTip: 'Zapamiętaj parę kontrastową: `have sb DO` vs `get sb TO DO`.',
    },
    {
      id: 'egq4-6',
      q: 'Uzupełnij: „I can’t stand _____ like a child whenever I ask a technical question.”',
      options: [
        'treating',
        'to treat',
        'being treated',
        'having treated',
      ],
      correct: 2,
      explanation: '`can’t stand` łączy się z gerundem (`-ing`), a znaczenie jest bierne („być traktowanym”) → `being treated`.',
      examTip: 'Po czasownikach takich jak *avoid, hate, mind, risk* bierność tworzysz przez `being + V3`.',
    },
    {
      id: 'egq4-7',
      q: 'Wybierz zdanie równoważne zdaniu: „This printer needs servicing.”',
      options: [
        'This printer needs to service.',
        'This printer needs to be serviced.',
        'This printer is serviced.',
        'Someone has serviced this printer.',
      ],
      correct: 1,
      explanation: '`need + -ing` jest dokładnie równoważne konstrukcji `need to be + V3`.',
      examTip: 'Podobnie działa czasem czasownik `require` (*requires checking = requires to be checked*).',
    },
    {
      id: 'egq4-8',
      q: 'Uzupełnij: „The ancient coins are thought _____ during the construction of the tunnel in 1998.”',
      options: [
        'to find',
        'to be found',
        'to have found',
        'to have been found',
      ],
      correct: 3,
      explanation: 'Monety nie znalazły kogoś, lecz **zostały znalezione** (strona bierna), i to w **1998 roku** (przeszłość) → bezokolicznik przeszły bierny `to have been found`.',
      examTip: 'Sprawdzaj 2 rzeczy naraz: 1) czas (teraz vs przeszłość), 2) stronę (czynna vs bierna).',
    },
  ],

  examTasks: [
    {
      id: 'cke-engg-04-1',
      topicId: 'egn4-2',
      year: 2024,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: Impersonal Passive (RUMOUR)',
      maxPoints: 1,
      difficulty: 'rozszerzenie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby zachowało sens zdania wyjściowego, używając podanego słowa.\n\n**Zdanie wyjściowe:** People say that the director resigned after a heated argument.\n**Słowo klucz:** `RUMOURED`\n\n**Uzupełnij lukę:** The director ____________________________ after a heated argument.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. is rumoured to have resigned',
      expectedText: [
        'is rumoured to have resigned',
        'is rumored to have resigned',
      ],
      officialAnswer: 'is rumoured to have resigned',
      hint: 'Podmiot `The director` stoi przed luką, a rezygnacja nastąpiła w przeszłości (`resigned`) → użyj `is rumoured + to have + V3`.',
      solutionSteps: [
        'Czasownik `People say` (Present Simple) zamieniamy na `The director is rumoured...`.',
        'Czynność `resigned` jest wcześniejsza (Past Simple) niż teraźniejsze plotki → potrzebujemy bezokolicznika przeszłego `to have resigned`.',
        'Łączymy w całość: `is rumoured to have resigned`.',
      ],
      ckeKey: [
        '1 pkt — poprawna forma `is rumoured to have resigned` (akceptowana też pisownia amerykańska `rumored`).',
        '0 pkt — `is rumoured to resign` (błąd czasu!) lub `was rumoured`.',
      ],
    },
    {
      id: 'cke-engg-04-2',
      topicId: 'egn4-3',
      year: 2025,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Transformacja ze słowem kluczem: Causative (HAD)',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie z wykorzystaniem słowa klucza `HAD`.\n\n**Zdanie wyjściowe:** A professional photographer took our wedding photos last Saturday.\n**Słowo klucz:** `HAD`\n\n**Uzupełnij lukę:** We ____________________________ by a professional photographer last Saturday.',
      inputLabel: 'Wpisz wyłącznie brakujący fragment:',
      placeholder: 'np. had our wedding photos taken',
      expectedText: [
        'had our wedding photos taken',
        'had our wedding photographs taken',
        'had our wedding pictures taken',
      ],
      officialAnswer: 'had our wedding photos taken',
      hint: 'Zastosuj konstrukcję `have + obiekt + V3` w czasie Past Simple (`had our wedding photos taken`).',
      solutionSteps: [
        'Zlecenie usługi w przeszłości (`took ... last Saturday`) przekształcamy w `We had + [obiekt] + [V3]`.',
        'Obiektem jest `our wedding photos`, a III formą od `take` jest `taken`.',
        'Wynik: `had our wedding photos taken`.',
      ],
      ckeKey: [
        '1 pkt — poprawny szyk `had our wedding photos taken`.',
        '0 pkt — `had taken our wedding photos` (zmiana sensu na Past Perfect!).',
      ],
    },
    {
      id: 'cke-engg-04-3',
      topicId: 'egn4-1',
      year: 2023,
      source: 'CKE PR • Transformacje / Gramatyka',
      title: 'Tłumaczenie fragmentu: Strona bierna z czasownikiem make',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz fragment podany w nawiasie na język angielski.\n\nBecause of the security breach, all employees **(zostali zmuszeni do zmiany)** their passwords immediately.',
      inputLabel: 'Wpisz angielskie tłumaczenie:',
      placeholder: 'np. were made to change',
      expectedText: [
        'were made to change',
        'were forced to change',
      ],
      officialAnswer: 'were made to change',
      hint: 'Użyj strony biernej od `make` w Past Simple (`were made to + V1`) lub `were forced to + V1`.',
      solutionSteps: [
        '„zostali zmuszeni” w przeszłości to `were made` lub `were forced`.',
        'W stronie biernej po `made` obowiązkowo dodajemy `to`: `were made to change`.',
      ],
      ckeKey: [
        '1 pkt — `were made to change` lub `were forced to change`.',
        '0 pkt — `were made change` (brak `to` w stronie biernej!).',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Gramatyka 4: Strona bierna i Causative',
    timeLimitMin: 15,
    description:
      'Rozwiąż 5 zadań gramatycznych CKE (transformacje, tłumaczenia i testy wyboru) w 15 minut.',
    tasks: [
      {
        id: 'ex-engg-04-1',
        title: 'Transformacja ze słowem STOLEN',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę używając słowa `STOLEN`:\nSomeone stole Claire’s suitcase while she was buying a ticket.\nClaire ____________________________ while she was buying a ticket.',
        roundingRule: 'Wpisz wyłącznie brakujący fragment.',
        expectedText: [
          'had her suitcase stolen',
          'got her suitcase stolen',
        ],
        officialAnswer: 'had her suitcase stolen',
        shortExplanation:
          'Przykry incydent w przeszłości wyrażamy konstrukcją `had + obiekt + V3`: `had her suitcase stolen`.',
      },
      {
        id: 'ex-engg-04-2',
        title: 'Impersonal Passive w stronie biernej',
        maxPoints: 1,
        prompt:
          'Wybierz poprawną formę: „The lost Roman villa is thought _____ during an earthquake in the 4th century.”',
        options: [
          'to destroy',
          'to be destroyed',
          'to have destroyed',
          'to have been destroyed',
        ],
        correct: 3,
        officialAnswer: 'to have been destroyed',
        shortExplanation:
          'Zniszczenie nastąpiło dawno temu (przeszłość) i w stronie biernej (została zniszczona) → `to have been destroyed`.',
      },
      {
        id: 'ex-engg-04-3',
        title: 'Tłumaczenie fragmentu: Present Continuous Passive',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie:\nWe have to take a detour because the main bridge **(jest właśnie remontowany)**.',
        roundingRule: 'Wpisz brakujący fragment po angielsku.',
        expectedText: [
          'is being renovated',
          'is being repaired',
          'is currently being renovated',
          'is currently being repaired',
        ],
        officialAnswer: 'is being renovated',
        shortExplanation:
          'Czynność bierna trwająca teraz wymaga Present Continuous Passive (`is being + V3`).',
      },
      {
        id: 'ex-engg-04-4',
        title: 'Causative: pytanie w Past Simple',
        maxPoints: 1,
        prompt:
          'Wybierz poprawne pytanie: „_____ recently? They look spotless!”',
        options: [
          'Have you had cleaned your windows',
          'Did you have your windows cleaned',
          'Had you your windows cleaned',
          'Did you clean your windows had',
        ],
        correct: 1,
        officialAnswer: 'Did you have your windows cleaned',
        shortExplanation:
          'Pytania z `have sth done` w Past Simple wymagają operatora `Did` oraz szyku `have + obiekt + V3`.',
      },
      {
        id: 'ex-engg-04-5',
        title: 'Transformacja ze słowem NEEDS',
        maxPoints: 1,
        prompt:
          'Uzupełnij drugie zdanie używając słowa `NEEDS`:\nSomeone really ought to polish the wooden floor before the guests arrive.\nThe wooden floor ____________________________ before the guests arrive.',
        roundingRule: 'Wpisz brakujący fragment.',
        expectedText: [
          'really needs polishing',
          'needs polishing',
          'really needs to be polished',
          'needs to be polished',
        ],
        officialAnswer: 'really needs polishing',
        shortExplanation:
          '`need + -ing` (lub `need to be + V3`) ma znaczenie bierne: `needs polishing` = `needs to be polished`.',
      },
    ],
  },
};
