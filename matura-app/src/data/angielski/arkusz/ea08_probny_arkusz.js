export const ea08ProbnyArkusz = {
  id: 'enga-08',
  displayNum: 8,
  code: 'DZIAŁ 8',
  title: 'Próbny Mini-Arkusz Finałowy PR (150 Minut w Pigułce)',
  subtitle:
    'Kompletna checklista 150 minut na sali egzaminacyjnej, katalog najczęstszych błędów obniżających wynik, zadania przekrojowe CKE oraz finałowy sprawdzian na czas (10 zadań / 25 min).',
  duration: '4–5 h',
  xp: 250,

  notes: [
    {
      id: 'ean8-1',
      title: 'Checklista 150 minut — plan operacyjny przed i w trakcie matury PR',
      badge: 'Protokół Egzaminu',
      intro:
        'Ostatni dział spina całą wiedzę ze wszystkich części arkusza pisemnego PR (60 pkt / 150 min). Nawet kandydat na poziomie C1 może stracić 6–10 punktów wyłącznie przez złą gospodarkę czasem lub przeoczenia techniczne.',
      blocks: [
        {
          type: 'table',
          title: 'Harmonogram 150 minut na sali egzaminacyjnej (CKE Formuła 2023)',
          headers: ['Przedział czasu', 'Etap pracy', 'Cel kontrolny'],
          rows: [
            [
              '00:00 – 00:25',
              'Rozumienie ze słuchu (15 pkt)',
              'Wykorzystanie pauz na predykcję synonimów; natychmiastowe wpisanie odpowiedzi ołówkiem/długopisem w arkusz, kontrola limitu wyrazów w lukach.',
            ],
            [
              '00:25 – 00:58',
              'Znajomość środków językowych (17 pkt)',
              '4-krokowy algorytm Word Formation; kontrola przyimków i zaimków w Open Cloze; liczenie wyrazów w transformacjach (skróty = 2 słowa!).',
            ],
            [
              '00:58 – 01:35',
              'Rozumienie tekstów pisanych (15 pkt)',
              'Kotwice lewy/prawy w Gapped Text; podkreślanie różnic w Multiple Matching; eliminacja *Overgeneralisation* i *Out of Scope*.',
            ],
            [
              '01:35 – 02:23',
              'Wypowiedź pisemna (13 pkt)',
              '5 min konspekt (wybór formy + 2 elementy polecenia) → 35 min pisanie czystopisu (220–245 słów) → 8 min rewizja gramatyki, rejestru i liczby słów.',
            ],
            [
              '02:23 – 02:30',
              'Karta odpowiedzi i kontrola końcowa',
              'Spokojne przeniesienie wszystkich zadań zamkniętych na kartę odpowiedzi (wiersz po wierszu!) oraz sprawdzenie, czy nie ma pustych kratek.',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Zasada ostatnich 8 minut korekty wypracowania',
          items: [
            '**Przejście 1 (Treść i Forma)**: Czy zrealizowałem oba punkty polecenia? Czy artykuł ma tytuł, a list poprawną parę `Dear… / Yours…`?',
            '**Przejście 2 (Gramatyka)**: Sprawdź każde `-s` w 3. os. l. poj., czasy po *when/until/by the time*, przedimki `a/an/the` oraz spójność przyimków (*depend on, insist on, conducive to*).',
            '**Przejście 3 (Liczba słów i rejestr)**: Policz słowa w 3 linijkach × liczba linijek (albo policz dokładnie przy granicy 185 lub 265 słów). Usuń skróty z rozprawki i listu formalnego!',
          ],
        },
      ],
    },
    {
      id: 'ean8-2',
      title: 'Top 8 błędów, które najczęściej odbierają punkty w arkuszu PR',
      badge: 'Audyt Pułapek CKE',
      intro:
        'Analiza arkuszy maturalnych CKE pokazuje, że ponad połowa straconych punktów na poziomie B2+/C1 wynika nie z braku wiedzy, lecz z ośmiu powtarzalnych pułapek technicznych.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: '1. Brak negacji w Word Formation',
              desc: 'Wpisanie `reliable` lub `reversible`, gdy zdanie z *despite / failed* wymagało `unreliable` / `irreversible`.',
              details: {
                summary: 'Nigdy nie wypełniaj luki w Word Formation, patrząc tylko na 2 słowa przed nią.',
                bullets: [
                  'Przeczytaj całe zdanie od wielkiej litery do kropki.',
                  'Sprawdź prefiksy: `un-`, `in-`, `im-` (`m/p`), `il-` (`l`), `ir-` (`r`), `dis-`, `mis-` oraz sufiks `-less`.',
                ],
                essayUse: 'Weryfikuj logiczny sens całego zdania po wpisaniu wyrazu.',
              },
            },
            {
              term: '2. Przekroczenie limitu w Transformacjach',
              desc: 'Użycie 6 wyrazów przy limicie 5 lub policzenie `don’t` jako 1 słowa zamiast 2.',
              details: {
                summary: 'CKE liczy skróty typu `isn’t`, `didn’t`, `I’d` jako **2 słowa** (`is + not`).',
                bullets: [
                  'Zawsze pisz pełne formy (*is not, did not*) — unikniesz niejasności.',
                  'Jedno słowo ponad limit = **0 punktów** nawet za perfekcyjną gramatykę!',
                ],
                essayUse: 'Policz słowa w każdej luce transformacyjnej na palcach tuż po wpisaniu.',
              },
            },
            {
              term: '3. Przeoczenie liczby mnogiej w lukach',
              desc: 'Zapisanie `researcher` zamiast `researchers` w słuchaniu lub słowotwórstwie.',
              details: {
                summary: 'Sprawdź czasownik po luce (`were`, `have`, `argue`) oraz brak przedimka `a/an`.',
                bullets: [
                  'Brak `a/an` przed rzeczownikiem policzalnym niemal zawsze wskazuje na liczbę mnogą.',
                  'Zwróć uwagę na nieregularne liczby mnogie: *phenomenon → phenomena*, *criterion → criteria*.',
                ],
                essayUse: 'Jedna brakująca litera `-s` w zadaniu otwartym to strata całego punktu.',
              },
            },
            {
              term: '4. Mylenie *the former* i *the latter*',
              desc: 'Błędne przypisanie odniesienia w Gapped Text, gdy w poprzednim zdaniu był tylko 1 obiekt lub 3 obiekty.',
              details: {
                summary: '*The former* = pierwszy z dwóch; *the latter* = drugi z dwóch.',
                bullets: [
                  'Działa wyłącznie wtedy, gdy bezpośrednio wcześniej zestawiono dokładnie **dwie** rzeczy lub grupy.',
                ],
                essayUse: 'Sprawdzaj lewą i prawą kotwicę przy każdej luce.',
              },
            },
            {
              term: '5. Mieszanie form wypracowania',
              desc: 'Wstęp rozprawki *For & Against* z jednostronną opinią albo artykuł zakończony *Yours faithfully*.',
              details: {
                summary: 'Każda z czterech form (rozprawka za/przeciw, opinia, artykuł, list formalny) ma własny kod otwarcia i zamknięcia.',
                bullets: [
                  'Artykuł = tytuł + lead + puenta.',
                  'List formalny = `Dear…` + cel + `Yours faithfully/sincerely`.',
                  'For & Against = neutralna teza; Opinion = wyraźna teza.',
                ],
                essayUse: 'Zapisz typ formy na górze brudnopisu przed pisaniem konspektu.',
              },
            },
            {
              term: '6. Błąd „wiszącego imiesłowu”',
              desc: 'Zdania typu *„Having arrived late, the meeting had already started.”*',
              details: {
                summary: 'Podmiot stojący po przecinku musi być tym samym podmiotem, który wykonał czynność z imiesłowu.',
                bullets: [
                  'Poprawnie: *Having arrived late, **we** realised the meeting had already started.*',
                ],
                essayUse: 'Weryfikuj każde zdanie zaczynające się od `V-ing` lub `Having + V3`.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'ean8-3',
      title: 'Przekrój umiejętności B2+/C1: szybka powtórka przed finałem',
      badge: 'Powtórka Generalna',
      intro:
        'Przed przejściem do finałowego sprawdzianu na czas (10 zadań / 25 min), utrwal najważniejsze mikro-reguły łączące Use of English i Pisanie C1.',
      blocks: [
        {
          type: 'table',
          title: 'Ostatnia ściągawka struktur pewniaków CKE PR',
          headers: ['Konstrukcja / Reguła', 'Wzorzec gramatyczny', 'Przykład maturalny C1'],
          rows: [
            ['Inwersja warunkowa (II i III)', '`Were + S + to V1` / `Had + S + V3`', '`Had I known` earlier, I would have acted differently.'],
            ['Inwersja przecząca', '`Not only / Seldom / Little + aux + S + V`', '`Not only did` she win, but she also broke the record.'],
            ['Impersonal Passive (przeszłość)', '`S + is/are said + to have + V3`', 'The castle `is believed to have been built` in 1340.'],
            ['Unreal Past (życzenia / czas)', '`I wish + Past Perf.` / `It’s high time + Past Simple`', '`It is high time we tackled` this issue seriously.'],
            ['Przyimek `to` + gerund', '`object to / conducive to / look forward to + -ing`', 'She strongly `objected to paying` extra fees.'],
            ['Refutacja + Spójnik skutku', '`Far from + -ing` / `thereby + -ing`', '`Far from harming` trade, pedestrian zones boost footfall, `thereby increasing` profits.'],
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'eaf8-1',
      front: 'Niewątpliwie / ponad wszelką wątpliwość',
      back: '**beyond a shadow of a doubt / undeniably**',
      hint: 'Wysoki rejestr do podkreślenia tezy lub opinii.',
      category: 'pisanie C1',
      speak: 'beyond a shadow of a doubt',
    },
    {
      id: 'eaf8-2',
      front: 'W świetle powyższych faktów (przejście do zakończenia)',
      back: '**In light of the above, …**',
      hint: 'Elegancki łącznik konkluzji w rozprawce i liście.',
      category: 'spójność',
      speak: 'In light of the above',
    },
    {
      id: 'eaf8-3',
      front: 'Nie można nie zauważyć, że… (otwarcie mocnego argumentu)',
      back: '**It is hard to overstate the importance of…**',
      hint: 'Dosłownie: „trudno przecenić wagę…”.',
      category: 'argumentacja C1',
      speak: 'It is hard to overstate the importance of',
    },
    {
      id: 'eaf8-4',
      front: 'Pora najwyższa, żebyśmy zajęli się… (Unreal Past)',
      back: '**It is high time we addressed…**',
      hint: 'Zawsze czas Past Simple po `It is high time + podmiot`!',
      category: 'składnia C1',
      speak: 'It is high time we addressed this issue',
    },
    {
      id: 'eaf8-5',
      front: 'Gdybym był wiedział… (inwersja III trybu warunkowego)',
      back: '**Had I known…**',
      hint: 'Zastępuje `If I had known…` w tekstach formalnych i transformacjach.',
      category: 'inwersja',
      speak: 'Had I known earlier',
    },
    {
      id: 'eaf8-6',
      front: 'Mimo to / bez względu na to (do Open Cloze i pisania)',
      back: '**regardless of / irrespective of**',
      hint: 'Łączy się bezpośrednio z rzeczownikiem lub `-ing` (*regardless of cost*).',
      category: 'open cloze',
      speak: 'regardless of the cost',
    },
    {
      id: 'eaf8-7',
      front: 'Nie wspominając już o… (wzmocnienie drugiego argumentu)',
      back: '**not to mention / let alone** (w przeczeniach)',
      hint: '*Let alone* używa się głównie w kontekstach negatywnych (*He cannot walk, let alone run*).',
      category: 'spójność',
      speak: 'not to mention',
    },
    {
      id: 'eaf8-8',
      front: 'Rozsądny / przezorny / dalekowzroczny',
      back: '**prudent / far-sighted** (przeciwieństwo *short-sighted*)',
      hint: 'Często przydatne w ocenach polityki społecznej i ekologii.',
      category: 'leksyka C1',
      speak: 'a prudent and far-sighted decision',
    },
    {
      id: 'eaf8-9',
      front: 'Złagodzić skutki (np. kryzysu, zmian klimatu)',
      back: '**mitigate / alleviate the effects of…**',
      hint: 'Obowiązkowy czasownik C1 do rozprawek.',
      category: 'leksyka C1',
      speak: 'mitigate the effects of',
    },
    {
      id: 'eaf8-10',
      front: 'Wzrost liczby odwiedzających / klientów (w mieście)',
      back: '**boost footfall**',
      hint: '*Footfall* = liczba pieszych wchodzących do sklepu lub dzielnicy.',
      category: 'leksyka C1',
      speak: 'boost footfall',
    },
    {
      id: 'eaf8-11',
      front: 'Podjąć nieodwracalne kroki / działania',
      back: '**take irreversible action**',
      hint: 'Uwaga: *action* w znaczeniu działania zbiorowego jest tu niepoliczalne (bez `an`).',
      category: 'kolokacje',
      speak: 'take irreversible action',
    },
    {
      id: 'eaf8-12',
      front: 'Zasługiwać na pilną uwagę (do listu formalnego)',
      back: '**warrant urgent attention**',
      hint: 'Czasownik *warrant* = uzasadniać / wymagać.',
      category: 'list formalny',
      speak: 'warrant urgent attention',
    },
  ],

  quiz: [
    {
      id: 'eaq8-1',
      q: 'Ile słów maksymalnie można zapisać w transformacji ze słowem kluczem, jeśli polecenie dopuszcza **maksymalnie 5 wyrazów**, a zdanie ucznia to `hadn’t he arrived so late`?',
      options: [
        '4 wyrazy — jest bezpieczne',
        '5 wyrazów — bo `hadn’t` liczy się jako 2 słowa (`had` + `not`), a ponadto szyk jest błędny (powinno być `had he not`)',
        '3 wyrazy — bo skróty nie są liczone',
        '6 wyrazów',
      ],
      correct: 1,
      explanation: 'W systemie CKE skrót z apostrofem liczy się jako 2 wyrazy, a w inwersji przeczącej po przestawieniu operatora przed podmiot `not` zostaje za podmiotem: `had he not arrived` (nigdy `hadn’t he`).',
      whyWrong: {
        0: 'Skrót `hadn’t` nie jest liczony jako jedno słowo.',
        2: 'Każde słowo skrótu jest liczone.',
        3: '`had` + `not` + `he` + `arrived` + `so` + `late` = 6 słów jeśli doliczymy `late`! Zawsze licz każde słowo.',
      },
      examTip: 'W inwersji warunkowej III trybu NIGDY nie stawiaj skrótu `hadn’t` przed podmiotem — zawsze pełne `Had + S + not + V3`!',
    },
    {
      id: 'eaq8-2',
      q: 'Które z poniższych zdań zawiera **ukrytą negację** mogącą zmylić zdającego w Rozumieniu ze słuchu lub Czytaniu?',
      options: [
        'The proposal was enthusiastically endorsed by all members.',
        'The new software is anything but user-friendly.',
        'Participants expressed genuine relief after the announcement.',
        'Sales soared dramatically in the final quarter.',
      ],
      correct: 1,
      explanation: '*Anything but + przymiotnik* oznacza „absolutnie nie” (*anything but user-friendly* = wyjątkowo nieprzyjazne użytkownikowi).',
      whyWrong: {
        0: 'Zdanie jednoznacznie pozytywne.',
        2: 'Wyraża ulgę bez ukrytej negacji.',
        3: 'Wyraża gwałtowny wzrost.',
      },
      examTip: 'Gdy w tekście lub audio padnie `anything but`, zamień je w myślach na `definitely NOT`.',
    },
    {
      id: 'eaq8-3',
      q: 'W zadaniu typu **Gapped Text** bezpośrednio przed luką wspomniano wyłącznie *solar panels*. Zdanie w opcji C zaczyna się od słów *„The latter technology, however, depends heavily on tides.”* Dlaczego opcja C odpada?',
      options: [
        'Ponieważ przed luką wystąpiła tylko jedna technologia, więc *the latter* nie ma drugiego referenta, a ponadto treść dotyczy przypływów (pływów morskich)',
        'Ponieważ słowo *however* nie może stać po przecinku',
        'Ponieważ *solar panels* są w liczbie mnogiej',
        'Ponieważ opcja C jest za krótka',
      ],
      correct: 0,
      explanation: '*The latter* wymaga dokładnie dwóch wymienionych wcześniej technologii (tutaj brak wcześniejszej wzmianki o energii pływów).',
      whyWrong: {
        1: '*However* jak najbardziej może stać po przecinku jako wtrącenie.',
        2: 'Liczba słowa *panels* nie wpływa na słowo *technology*.',
        3: 'Długość zdania nie decyduje o poprawności.',
      },
      examTip: 'Kontrola zaimków wskazujących (*the former, the latter, such, these*) eliminuje błędne dopasowania w 5 sekund.',
    },
    {
      id: 'eaq8-4',
      q: 'Które słowo poprawnie uzupełnia zdanie Open Cloze: *„He can barely afford his rent, ______ alone buy a new car.”*?',
      options: ['not', 'let', 'leave', 'keep'],
      correct: 1,
      explanation: 'Stałe wyrażenie *let alone* („a co dopiero / nie mówiąc już o”) stosuje się po zdaniu przeczącym lub półprzeczącym (*barely*).',
      whyWrong: {
        0: 'Mówi się *not to mention*, ale nie *not alone* w tym znaczeniu.',
        2: '*leave alone* znaczy „zostawić w spokoju”.',
        3: '*keep alone* nie tworzy tego idiomu.',
      },
      examTip: 'Zapamiętaj parę do Open Cloze: zdanie półprzeczące (`barely/hardly/cannot`) + `let alone` + drugi, trudniejszy przypadek.',
    },
    {
      id: 'eaq8-5',
      q: 'Który element **musi** pojawić się na końcu wypowiedzi pisemnej, jeśli wybrałeś **list do redakcji** (`Dear Editor,`), a **nie wolno** go umieszczać w **artykule**?',
      options: [
        'Akapit podsumowujący temat',
        'Zwrot grzecznościowy `Yours faithfully,` / `Yours sincerely,` oraz podpis (`XYZ`)',
        'Przymiotniki wartościujące na poziomie C1',
        'Zdania złożone z *Although*',
      ],
      correct: 1,
      explanation: 'Zwroty pożegnalne listu oraz podpis należą wyłącznie do korespondencji (listu/e-maila), nigdy do artykułu czy rozprawki.',
      whyWrong: {
        0: 'Akapit końcowy występuje we wszystkich czterech formach.',
        2: 'Słownictwo C1 obowiązuje w każdej formie pisemnej.',
        3: 'Zdania przyzwolone są cenne w każdej formie.',
      },
      examTip: 'Wybierając temat wypracowania (1 z 2), zawsze najpierw sprawdź, w której formie czujesz się pewniej pod kątem konwencji.',
    },
    {
      id: 'eaq8-6',
      q: 'Jaką formę wyrazu `EXPLAIN` należy wpisać w luce Word Formation: *„The manual includes an ______ diagram showing how to assemble the frame.”*?',
      options: ['explaining', 'explanation', 'explanatory', 'explainable'],
      correct: 2,
      explanation: 'Przed rzeczownikiem *diagram* potrzebujemy przymiotnika znaczącego „objaśniający / instruktażowy”, czyli `explanatory` (uwaga na utratę `i` z `explain`!).',
      whyWrong: {
        0: 'Forma przymiotnikowa słowotwórczo to `explanatory` (rzadziej używane `explaining` nie sprawdza znajomości derywacji).',
        1: '`explanation` jest rzeczownikiem.',
        3: '`explainable` oznacza „dający się wyjaśnić”, a nie „objaśniający”.',
      },
      examTip: 'Nieregularne derywaty CKE bez `i` w środku: *explain → explanatory*, *maintain → maintenance*, *pronounce → pronunciation*.',
    },
    {
      id: 'eaq8-7',
      q: 'W jaki sposób najlepiej zarządzać kolejnością rozwiązywania zadań po zakończeniu 25-minutowego Rozumienia ze słuchu?',
      options: [
        'Zostawić 5 minut na napisanie całej rozprawki na samym końcu',
        'Zarezerwować pełne 45–50 minut na wypracowanie (13 pkt) + 5 minut na przeniesienie odpowiedzi zamkniętych na kartę',
        'Przepisywać wypracowanie trzy razy na czysto',
        'Nie czytać polecenia wypracowania, tylko pisać od razu po tytule',
      ],
      correct: 1,
      explanation: 'Wypracowanie to prawie jedna czwarta wszystkich punktów — potrzebuje spokojnych 45–50 minut na plan, napisanie i rzetelną korektę.',
      whyWrong: {
        0: 'W 5 minut nie da się napisać spójnej pracy 200–250 słów.',
        2: 'Przepisywanie na czysto zajmuje za dużo czasu — rób zwięzły konspekt w punktach, a następnie pisz bezpośrednio czytelny tekst w wyznaczonym miejscu.',
        3: 'Brak dokładnej analizy obu elementów polecenia to najczęstsza przyczyna utraty punktów za treść.',
      },
      examTip: 'Krótki plan w punktach (5 minut) oszczędza 15 minut błądzenia w połowie drugiego akapitu.',
    },
    {
      id: 'eaq8-8',
      q: 'W którym z poniższych zdań popełniono błąd „wiszącego imiesłowu” (*dangling participle*)?',
      options: [
        'Having finished the report, Maria switched off her laptop.',
        'Walked into the museum, the guide greeted the visitors.',
        'Exhausted after the climb, the hikers rested by the stream.',
        'Looking out of the window, I noticed a flock of geese.',
      ],
      correct: 1,
      explanation: 'W zdaniu B po przecinku stoi `the guide`, co sugeruje błędnie bierne znaczenie („będąc wpuszczonym do muzeum”), a ponadto imiesłów bierny *Walked* przy czasowniku nieprzechodnim *walk* jest niepoprawny.',
      whyWrong: {
        0: 'Maria wykonała czynność *Having finished* i stoi tuż po przecinku — w pełni poprawnie.',
        2: 'Wędrowcy (*hikers*) byli zmęczeni (*Exhausted*) — podmiot się zgadza.',
        3: 'To „I” patrzyło przez okno (*Looking out*) — podmiot się zgadza.',
      },
      examTip: 'Jeśli zaczynasz zdanie od imiesłowu w swojej rozprawce lub liście, natychmiast po przecinku postaw wykonawcę tej czynności.',
    },
  ],

  examTasks: [
    {
      id: 'cke-enga-08-1',
      topicId: 'ean8-2',
      year: 2025,
      source: 'CKE PR • Formuła 2023 (Przekrój Use of English — Word Formation)',
      title: 'Nieregularne słowotwórstwo: rdzeń MAINTAIN',
      maxPoints: 1,
      difficulty: 'wysoki',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij lukę odpowiednią formą wyrazu podanego wielkimi literami:\n*„Regular ______ is essential if the historic clock tower is to remain operational.”* **(MAINTAIN)**',
      inputLabel: 'Wpisz przekształcony wyraz:',
      placeholder: 'np. maintenance',
      expectedText: ['maintenance'],
      officialAnswer: 'maintenance',
      hint: 'Uwaga na pułapkę ortograficzną: czasownik ma `ai` w drugiej sylabie (`maintain`), ale rzeczownik traci `i` i zmienia samogłoskę na `e`!',
      solutionSteps: [
        'Po przymiotniku `Regular` i przed czasownikiem `is` potrzebujemy rzeczownika niepoliczalnego („konserwacja / utrzymanie”).',
        'Poprawna pisownia rzeczownika od *maintain* to `maintenance` (przez `-ten-`, nie `-tain-`).',
      ],
      ckeKey: [
        '1 pkt — bezbłędne wpisanie `maintenance`.',
        '0 pkt — jakakolwiek literówka (np. `maintainance`).',
      ],
    },
    {
      id: 'cke-enga-08-2',
      topicId: 'ean8-3',
      year: 2026,
      source: 'CKE PR • Formuła 2023 (Przekrój Use of English — Transformacja)',
      title: 'Transformacja ze słowem kluczem: IT IS HIGH TIME',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie, używając słowa `TIME` (nie zmieniaj jego formy; maksymalnie **5 wyrazów**):\n*We really ought to replace the outdated heating system now.*\n**TIME**\n*It is ______ the outdated heating system.*',
      inputLabel: 'Wpisz brakujący fragment (maks. 5 słów):',
      placeholder: 'np. high time we replaced',
      expectedText: ['high time we replaced', 'about time we replaced', 'time we replaced', 'time to replace'],
      officialAnswer: 'high time we replaced',
      hint: 'Konstrukcja `It is high time + podmiot + Past Simple` świetnie oddaje pilną konieczność zmiany.',
      solutionSteps: [
        'Zdanie wyjściowe zawiera podmiot `We` oraz czasownik `replace`.',
        'Przekształcenie z `TIME`: `It is high time we replaced` (4 słowa, Past Simple po `high time we`).',
      ],
      ckeKey: [
        '1 pkt — wpisanie `high time we replaced` (lub `about time we replaced` / `time we replaced`).',
        '0 pkt — użycie Present Simple (`replace` po `we`).',
      ],
    },
    {
      id: 'cke-enga-08-3',
      topicId: 'ean8-1',
      year: 2024,
      source: 'CKE PR • Formuła 2023 (Przekrój Open Cloze)',
      title: 'Wyrażenie przyimkowe w Open Cloze: BY NO MEANS',
      maxPoints: 1,
      difficulty: 'wysoki',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Wpisz **jeden** brakujący wyraz w lukę:\n*„Although the initial test results are encouraging, our work is by no ______ finished.”*',
      inputLabel: 'Wpisz jedno słowo:',
      placeholder: 'np. means',
      expectedText: ['means'],
      officialAnswer: 'means',
      hint: 'Stały idiom C1 oznaczający „w żadnym razie / bynajmniej nie” to `by no ______`.',
      solutionSteps: [
        'Kontekst kontrastowy po `Although` informuje, że praca nie jest jeszcze skończona.',
        'Wyrażenie `by no means` oznacza „w żadnym wypadku / wcale nie” → wpisujemy `means` (zawsze w liczbie mnogiej z `-s`!).',
      ],
      ckeKey: [
        '1 pkt — wpisanie `means`.',
        '0 pkt — wpisanie `mean` (bez `-s`) lub innego wyrazu.',
      ],
    },
  ],

  exam: {
    title: 'FINAŁOWY SPRAWDZIAN PRZEKROJOWY: Cały Arkusz CKE PR',
    tabLabel: 'Sprawdzian finałowy',
    badge: 'FINAŁOWA SYMULACJA • 10 ZADAŃ / 25 MIN',
    description:
      'Przekrojowy sprawdzian obejmujący wszystkie bloki matury rozszerzonej (Słuchanie/Czytanie — strategie, Use of English — wszystkie typy, zasady 4 form wypowiedzi pisemnej i parafrazy C1). Limit czasu: **25 minut**.',
    headerHint: 'Czas: 25 minut • 10 zadań przekrojowych CKE PR (cel mistrzowski: min. 8/10 pkt).',
    timeLimitMin: 25,
    tasks: [
      {
        id: 'ex-enga-08-1',
        title: 'Anatomia arkusza CKE PR (60 pkt / 150 min)',
        maxPoints: 1,
        prompt:
          'Która kombinacja czasu trwania, maksymalnej punktacji arkusza oraz objętości wypowiedzi pisemnej jest w 100% zgodna z wymogami CKE PR (Formuła 2023)?',
        options: [
          '120 minut • 50 pkt • 100–150 słów',
          '150 minut • 60 pkt • 200–250 słów',
          '180 minut • 60 pkt • 250–300 słów',
          '150 minut • 50 pkt • 200–250 słów',
        ],
        correct: 1,
        officialAnswer: 'B — 150 minut • 60 pkt • 200–250 słów',
        shortExplanation:
          'Arkusz pisemny CKE PR trwa 150 minut, daje 60 punktów (15 + 15 + 17 + 13), a wypracowanie ma liczyć 200–250 słów.',
      },
      {
        id: 'ex-enga-08-2',
        title: 'Słuchanie PR: ukryta negacja i autokorekta',
        maxPoints: 1,
        prompt:
          'W wywiadzie radiowym gość stwierdza: *„At first, the renovation seemed prohibitively costly; yet having consulted independent engineers, I’m convinced the upgrade is anything but wasteful.”* Co uważa gość **obecnie**?',
        options: [
          'Uważa modernizację za całkowicie zbędne marnotrawstwo pieniędzy.',
          'Uważa, że modernizacja wcale nie jest marnotrawstwem.',
          'Nadal odrzuca wyliczenia niezależnych inżynierów.',
          'Twierdzi, że remont został wstrzymany z braku środków.',
        ],
        correct: 1,
        officialAnswer: 'B — Modernizacja wcale nie jest marnotrawstwem',
        shortExplanation:
          '*Anything but wasteful* znaczy „wszystko, tylko nie marnotrawne”, co po sygnale *yet* oznacza zmianę oceny na pozytywną.',
      },
      {
        id: 'ex-enga-08-3',
        title: 'Czytanie PR: spójność i reference words',
        maxPoints: 1,
        prompt:
          'W tekście: *„Whereas automated tutors offer instant feedback, human mentors provide emotional encouragement; ______ is virtually impossible to replicate via algorithms.”* Wpisz dwuwyrazową frazę odniesienia wskazującą na drugi element (*emotional encouragement*):',
        expectedText: ['the latter', 'this quality', 'such support'],
        officialAnswer: 'the latter',
        shortExplanation:
          'Z dwóch wcześniej wymienionych aspektów (`instant feedback` vs `emotional encouragement`) drugi oznaczamy za pomocą `the latter`.',
      },
      {
        id: 'ex-enga-08-4',
        title: 'Word Formation: negacja i przysłówek',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę odpowiednią formą wyrazu `DENY`: *„______, transitioning to renewable energy demands massive grid investment.”*',
        expectedText: ['Undeniably'],
        officialAnswer: 'Undeniably',
        shortExplanation:
          'Na początku zdania przed przecinkiem potrzebny jest przysłówek zdaniowy z negacją: `Undeniably` („bezsprzecznie / niezaprzeczalnie”).',
      },
      {
        id: 'ex-enga-08-5',
        title: 'Open Cloze: korelaty inwersyjne',
        maxPoints: 1,
        prompt:
          'Wpisz **jeden** brakujący wyraz: *„No sooner had the train pulled out of the station ______ the storm broke.”*',
        expectedText: ['than'],
        officialAnswer: 'than',
        shortExplanation:
          'Stała para korelatywna to `No sooner ... than` (w odróżnieniu od `Hardly / Scarcely ... when`).',
      },
      {
        id: 'ex-enga-08-6',
        title: 'Key Word Transformation: HAD IT NOT BEEN FOR',
        maxPoints: 1,
        prompt:
          'Przekształć zdanie, używając słowa `BEEN` (maks. 5 słów): *„If the paramedics had not arrived so promptly, the climber would not have survived.”* → *„Had ______ prompt arrival, the climber would not have survived.”*',
        expectedText: ['it not been for their', 'it not been for the'],
        officialAnswer: 'it not been for their (lub it not been for the)',
        shortExplanation:
          'Inwersja III trybu warunkowego `Had it not been for...` zastępuje `If it had not been for...` (5 wyrazów: `it not been for their/the`).',
      },
      {
        id: 'ex-enga-08-7',
        title: 'Gapped Sentences: polisemia C1',
        maxPoints: 1,
        prompt:
          'Wpisz **jedno** słowo uzupełniające wszystkie trzy zdania w tej samej formie:\n1. *You must ______ in mind that deadlines are strict.*\n2. *I simply cannot ______ the thought of losing this opportunity.*\n3. *Who will ______ the financial cost of the repairs?*',
        expectedText: ['bear'],
        officialAnswer: 'bear',
        shortExplanation:
          '`bear in mind` (pamiętać), `cannot bear` (nie móc znieść), `bear the cost` (ponosić koszt).',
      },
      {
        id: 'ex-enga-08-8',
        title: 'Tłumaczenie fragmentu: Unreal Past / Rekcja',
        maxPoints: 1,
        prompt:
          'Wybierz poprawne tłumaczenie fragmentu w nawiasie: *„Local residents (sprzeciwiają się budowie) a motorway next to the nature reserve.”*',
        options: [
          'object to build',
          'object to building',
          'are objecting build',
          'prevent building',
        ],
        correct: 1,
        officialAnswer: 'B — object to building',
        shortExplanation:
          'Po `object to` przyimek `to` wymusza formę `-ing` (`building`).',
      },
      {
        id: 'ex-enga-08-9',
        title: 'Zasady form pisemnych: Artykuł vs Rozprawka vs List',
        maxPoints: 1,
        prompt:
          'Które stwierdzenie dotyczące kryteriów wypowiedzi pisemnej CKE PR jest **FAŁSZYWE**?',
        options: [
          'W rozprawce *For and Against* wstęp powinien pozostać neutralny i zapowiadać rozważenie obu stron.',
          'W liście formalnym rozpoczętym od *Dear Sir or Madam,* należy podpisać się przez *Yours faithfully,*.',
          'W artykule publicystycznym obowiązkowy jest tytuł, a niedopuszczalne jest zakończenie listowym *Yours sincerely*.',
          'W rozprawce *Opinion Essay* wolno pominąć jeden z dwóch elementów polecenia, jeśli napisze się co najmniej 250 słów.',
        ],
        correct: 3,
        officialAnswer: 'D — Twierdzenie fałszywe (pominięcie elementu polecenia obniża punkty za treść)',
        shortExplanation:
          'Oba elementy wymienione w poleceniu muszą być zrealizowane niezależnie od liczby słów.',
      },
      {
        id: 'ex-enga-08-10',
        title: 'Parafraza C1 do pisania i transformacji',
        maxPoints: 1,
        prompt:
          'Które zdanie najdokładniej i w najwyższym rejestrze C1 parafrazuje myśl: *„If cities do not invest in parks, summer heatwaves will get much worse”*?',
        options: [
          'Cities need parks or heatwaves will be super bad.',
          'Unless municipalities invest in urban greenery, summer heatwaves are bound to intensify.',
          'Parks don’t stop summer heatwaves at all.',
          'Despite investing in parks, cities will become hotter.',
        ],
        correct: 1,
        officialAnswer: 'B — Unless municipalities invest in urban greenery, summer heatwaves are bound to intensify.',
        shortExplanation:
          '`Unless` = `If ... not`, `municipalities` parafrazuje `cities`, `urban greenery` zastępuje `parks`, a `are bound to intensify` precyzyjnie oddaje `will get much worse` na poziomie C1.',
      },
    ],
  },
};
