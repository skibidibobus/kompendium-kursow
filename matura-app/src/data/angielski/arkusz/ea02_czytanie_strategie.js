export const ea02CzytanieStrategie = {
  id: 'enga-02',
  displayNum: 2,
  code: 'DZIAŁ 2',
  title: 'Strategie Rozumienia Tekstów Pisanych PR',
  subtitle:
    'Skuteczne rozwiązywanie zadań czytelniczych B2+/C1: dobieranie zdań i akapitów do luk, spójniki odniesienia (reference words), dopasowywanie akapitów oraz wielokrotny wybór.',
  duration: '4–5 h',
  xp: 250,

  notes: [
    {
      id: 'ean2-1',
      title: 'Dobieranie zdań lub akapitów do luk (Gapped Text)',
      badge: 'Spójność tekstu',
      intro:
        'Zadanie z lukami w tekście (wybór spośród zdań lub całych akapitów z jednym dystraktorem) sprawdza nie tylko słownictwo, ale przede wszystkim **architekturę dyskursu** — czyli to, jak zdania łączą się w logiczny łańcuch przyczynowo-skutkowy.',
      blocks: [
        {
          type: 'prose',
          heading: 'Metoda „Kotwic Przed i Po” (Before & After Anchoring)',
          paragraphs: [
            'Nigdy nie czytaj samego zdania przed luką! W zadaniach CKE PR zdanie wstawiane jest **pomostem** między końcem poprzedniego fragmentu a początkiem następnego. Zawsze sprawdzaj oba styki: lewy (co zostało właśnie zdefiniowane lub nazwane) i prawy (do czego odwołuje się kolejne zdanie po luce).',
            'Szukaj trójkąta powiązań: (1) **reference words** (zaimki *this, these, such, the former, the latter, it, they*), (2) **spójników logicznych** (*nevertheless, consequently, conversely, moreover*), (3) **łańcuchów leksykalnych** (np. w tekście przed luką pada nazwa *archaeological dig*, w luce *the excavation*, a po luce *those artefacts*).',
          ],
        },
        {
          type: 'table',
          title: 'Mapa „kotwic” gramatyczno-leksykalnych w Gapped Text',
          headers: ['Sygnał w tekście po luce lub w opcji', 'Czego szukasz bezpośrednio wcześniej?', 'Pułapka CKE'],
          rows: [
            [
              '`This phenomenon` / `Such an approach`',
              'Konkretnego zjawiska lub metody nazwanej tuż przed luką',
              'Opcja pasuje tematycznie do całego tekstu, ale w zdaniu przed luką była mowa o kimś innym (brak referenta).',
            ],
            [
              '`The former ... the latter`',
              'Dokładnie **dwóch** wymienionych wcześniej opcji, osób lub teorii',
              'Gdy przed luką podano 3 elementy albo tylko 1 element, `the latter` jest niemożliwe!',
            ],
            [
              '`However` / `Yet` / `Conversely`',
              'Tezy przeciwstawnej lub ustępstwa',
              'Wstawienie zdania rozwijającego ten sam kierunek zamiast kontrastu.',
            ],
            [
              '`Consequently` / `Hence` / `As a result`',
              'Przyczyny bezpośrednio wywołującej dany skutek',
              'Odwrócenie porządku chronologicznego: skutek przed przyczyną.',
            ],
            [
              '`She` / `They` / `Its` (bez imienia)',
              'Osoby lub instytucji o zgodnej liczbie i rodzaju',
              'Liczba mnoga `they` po pojedynczym rzeczowniku zbiorowym lub odwrotnie.',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: Dystraktor „za bardzo podobny”',
          items: [
            'W zadaniu z lukami zdanie, które zostaje niewykorzystane (dystraktor), niemal zawsze zawiera **identyczne słowa kluczowe** co fragment tekstu, ale psuje następstwo czasowe albo wprowadza błędny zaimek.',
            'Po dopasowaniu wszystkich luk przeczytaj cały tekst z wstawionymi zdaniami od początku do końca — nienaturalny przeskok myślowy natychmiast ujawni pomyłkę.',
          ],
        },
      ],
    },
    {
      id: 'ean2-2',
      title: 'Dopasowywanie akapitów do pytań (Multiple Matching)',
      badge: 'Skimming i Scanning',
      intro:
        'W zadaniu z 4 akapitami (A–D) i kilkoma pytaniami typu *„In which paragraph does the author mention…”* nie wolno tłumaczyć całego tekstu słowo po słowie — liczy się szybkość skanowania parafraz i eliminacja fałszywych tropów.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Strategia od akapitu, nie od pytania',
              desc: 'Czytaj najpierw pytania i skróć każde do 2 słów, a potem analizuj akapit A przeciw wszystkim pytaniom naraz.',
              details: {
                summary: 'Zamiast wracać do tekstu 8 razy dla każdego pytania osobno, przechodzisz przez każdy akapit raz lub dwa.',
                bullets: [
                  'Krok 1: Przeczytaj pytania 1–6 i podkreśl istotę pytania (np. *financial loss*, *unexpected benefit*, *historical origin*).',
                  'Krok 2: Przeczytaj uważnie akapit A i przypisz mu pasujące pytania.',
                  'Krok 3: Powtórz dla B, C, D — na końcu zweryfikuj sporne pary.',
                ],
                essayUse: 'Oszczędza nawet 8–10 minut w całym bloku czytania.',
              },
            },
            {
              term: 'Parafraza definicyjna zamiast słowa',
              desc: 'Pytanie zawiera pojęcie abstrakcyjne (np. *criticism of media*), a akapit podaje konkretny przykład.',
              details: {
                summary: 'CKE PR bardzo rzadko pisze wprost słowo z pytania w odpowiednim akapicie.',
                bullets: [
                  'Pytanie: *environmental hazard* → Tekst: *toxic runoff contaminating local aquifers*.',
                  'Pytanie: *initial reluctance* → Tekst: *at first, residents dragged their feet*.',
                ],
                essayUse: 'Szukaj kategorii nadrzędnej (hyperonym), a nie dokładnego wyrazu.',
              },
            },
            {
              term: 'Pułapka częściowego dopasowania',
              desc: 'Akapit B wspomina o jednym elemencie z pytania (np. o pieniądzach), ale nie o drugim (np. o stracie).',
              details: {
                summary: 'Wszystkie elementy pytania muszą znaleźć pokrycie w tym samym akapicie.',
                bullets: [
                  'Jeśli pytanie brzmi *a criticism that proved unfounded*, w akapicie musi być zarówno krytyka, jak i dowód, że była bezpodstawna.',
                  'Sama wzmianka o krytyce w innym akapicie to dystraktor.',
                ],
                essayUse: 'Weryfikuj każdy warunek z pytania punkt po punkcie.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Zasada eliminacji w zadaniach Multiple Matching',
          items: [
            'Jeśli ten sam akapit może być przypisany więcej niż raz (sprawdź polecenie: *Uwaga: niektóre akapity mogą pasować do kilku pytań*), nie zakładaj z góry rozkładu 1–1–1–1.',
            'Zaznaczaj w tekście ołówkiem numer pytania przy zdaniu, które je potwierdza — daje to 100% kontroli podczas sprawdzania.',
          ],
        },
      ],
    },
    {
      id: 'ean2-3',
      title: 'Wielokrotny wybór w długich tekstach B2+/C1',
      badge: 'Logika i wnioskowanie',
      intro:
        'Dłuższe teksty (publicystyczne i literackie) sprawdzają umiejętność odróżniania **faktów od opinii**, rozumienia **metafor i ironii** oraz wyciągania **uprawnionych wniosków** (*inference*) bez dopowiadania własnej wiedzy.',
      blocks: [
        {
          type: 'prose',
          heading: '4 typy dystraktorów w pytaniach ABCD CKE PR',
          paragraphs: [
            'W zadaniach wielokrotnego wyboru CKE konstruuje trzy błędne opcje według powtarzalnych schematów: (1) **Overgeneralisation** — zamiana łagodnego *some / occasionally / may* na skrajne *all / always / inevitably*; (2) **Out of scope** — zdanie prawdziwe w rzeczywistości pozatekstowej, ale niewynikające z artykułu; (3) **Reversed cause-effect** — zamiana przyczyny ze skutkiem; (4) **Wrong subject** — przypisanie opinii krytyków samemu autorowi tekstu.',
            'Kolejność pytań wielokrotnego wyboru niemal zawsze odpowiada **kolejności akapitów w tekście**. Ostatnie pytanie bardzo często dotyczy **głównej intencji autora** (*The author’s primary aim is to…*) albo **najlepszego tytułu** — odpowiedź nie może odnosić się tylko do jednego akapitu (np. pierwszego przykładu), lecz musi obejmować główną tezę całego tekstu.',
          ],
        },
        {
          type: 'table',
          title: 'Dekoder słów-kluczy w pytaniach o cel tekstu i nastawienie autora',
          headers: ['Czasownik w opcji', 'Znaczenie w kontekście CKE', 'Kiedy opcja jest poprawna?'],
          rows: [
            ['`advocate` / `endorse`', 'Popierać, promować rozwiązanie', 'Autor wyraźnie chwali i zachęca do przyjęcia danej koncepcji.'],
            ['`refute` / `debunk`', 'Obalać mit lub fałszywy pogląd', 'Tekst przytacza dowody przeciwko powszechnemu przekonaniu.'],
            ['`highlight` / `underscore`', 'Podkreślać wagę problemu', 'Autor zwraca uwagę na niedoceniane konsekwencje lub skalę zjawiska.'],
            ['`speculate` / `hypothesise`', 'Wysuwać przypuszczenia', 'W tekście dominują *might, could, remains to be seen*, brak twardego dowodu.'],
            ['`reconcile` / `bridge`', 'Godzić dwa sprzeczne stanowiska', 'Autor szuka wspólnego mianownika między dwiema stronami sporu.'],
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'eaf2-1',
      front: 'Ten pierwszy ... ten drugi (odniesienie do dokładnie dwóch pojęć)',
      back: '**the former ... the latter**',
      hint: 'Kluczowy wskaźnik spójności w zadaniach Gapped Text.',
      category: 'reference words',
      speak: 'the former and the latter',
    },
    {
      id: 'eaf2-2',
      front: 'W rezultacie / wskutek tego (formalny spójnik skutku)',
      back: '**consequently / hence / thereby**',
      hint: 'Wymaga wcześniejszego podania przyczyny przed luką.',
      category: 'spójniki',
      speak: 'consequently',
    },
    {
      id: 'eaf2-3',
      front: 'Natomiast / przeciwnie (wprowadza bezpośrednie przeciwieństwo)',
      back: '**conversely / by contrast**',
      hint: 'Zestawia dwie odmienne tendencje lub wyniki badań.',
      category: 'spójniki',
      speak: 'conversely',
    },
    {
      id: 'eaf2-4',
      front: 'Obalić (np. mit, teorię, błędne przekonanie)',
      back: '**debunk / refute** (np. *The study debunks the myth that…*)',
      hint: 'Częsty czasownik w opcjach A–D opisujących cel autora.',
      category: 'czytanie C1',
      speak: 'debunk a myth',
    },
    {
      id: 'eaf2-5',
      front: 'Bezpodstawny / nieuzasadniony (np. obawy, krytyka)',
      back: '**unfounded / unwarranted** (np. *Fears proved wholly unfounded*)',
      hint: 'Używane przy parafrazowaniu fałszywych alarmów w tekstach PR.',
      category: 'słownictwo C1',
      speak: 'wholly unfounded',
    },
    {
      id: 'eaf2-6',
      front: 'Ociągać się / celowo zwlekać z działaniem',
      back: '**drag one’s feet** (parafraza *be reluctant to act*)',
      hint: 'Idiom często pojawiający się w artykułach publicystycznych.',
      category: 'idiom C1',
      speak: 'drag their feet',
    },
    {
      id: 'eaf2-7',
      front: 'Popierać / opowiadać się za czymś (czasownik formalny)',
      back: '**advocate / endorse** (bez przyimka *for* po *advocate*!)',
      hint: 'Sprawdź czy autor tylko opisuje zjawisko, czy faktycznie je popiera.',
      category: 'czytanie C1',
      speak: 'advocate a policy',
    },
    {
      id: 'eaf2-8',
      front: 'Mimo to / niemniej jednak (spójnik ustępstwa)',
      back: '**nonetheless / nevertheless / even so**',
      hint: 'Łączy zdanie przyznające rację ze zdaniem korygującym.',
      category: 'spójniki',
      speak: 'nevertheless',
    },
    {
      id: 'eaf2-9',
      front: 'Co więcej / ponadto (dodanie mocniejszego argumentu)',
      back: '**moreover / furthermore / what is more**',
      hint: 'Sygnał kontynuacji tej samej linii argumentacyjnej.',
      category: 'spójniki',
      speak: 'furthermore',
    },
    {
      id: 'eaf2-10',
      front: 'Podkreślać / uwypuklać (częste w pytaniach o intencję akapitu)',
      back: '**underscore / highlight**',
      hint: 'Neutralny czasownik opisujący funkcję przykładu w tekście.',
      category: 'czytanie C1',
      speak: 'underscore the importance',
    },
    {
      id: 'eaf2-11',
      front: 'Nieuchronnie / nieuniknienie (uwaga na pułapkę nadmiernego uogólnienia!)',
      back: '**inevitably** (dystraktor zamieniający *may* lub *often* na pewność)',
      hint: 'Sprawdzaj, czy tekst rzeczywiście wyraża 100% pewności.',
      category: 'dystraktor',
      speak: 'inevitably',
    },
    {
      id: 'eaf2-12',
      front: 'Pogodzić (sprzeczne poglądy / interesy)',
      back: '**reconcile** (np. *reconcile economic growth with conservation*)',
      hint: 'Pojawia się w tekstach o kompromisach i debatach społecznych.',
      category: 'czytanie C1',
      speak: 'reconcile conflicting views',
    },
  ],

  quiz: [
    {
      id: 'eaq2-1',
      q: 'W zadaniu typu Gapped Text bezpośrednio **po luce** widnieje zdanie: *„The latter approach, however, proved far more cost-effective in rural areas.”* Co bezwzględnie musi znaleźć się przed luką lub w zdaniu wstawianym w lukę?',
      options: [
        'Jedna metoda określona przymiotnikiem w stopniu najwyższym',
        'Co najmniej dwie odrębne metody lub podejścia (z czego druga to wspomniana *the latter*)',
        'Statystyka kosztów w przeliczeniu na jednego mieszkańca',
        'Imię i nazwisko badacza z poprzedniego akapitu',
      ],
      correct: 1,
      explanation: 'Konstrukcja *the latter* („ta druga/późniejsza”) może odwoływać się wyłącznie do drugiego z **dwóch** wcześniej wymienionych elementów.',
      whyWrong: {
        0: 'Przy jednym elemencie nie można użyć *the latter*.',
        2: 'Szczegół kosztowy może, ale nie musi pojawiać się wcześniej — o poprawności gramatycznej decyduje liczba wymienionych podejść.',
        3: 'Imię badacza nie jest referentem dla słowa *approach*.',
      },
      examTip: 'Słowa *the former / the latter* są w zadaniach Gapped Text niemal jak matematyczne równanie — szukaj pary rzeczowników!',
    },
    {
      id: 'eaq2-2',
      q: 'W tekście o historii druku zdanie przed luką brzmi: *„Early metal movable type was prohibitively expensive to cast.”* Zdanie po luce brzmi: *„Consequently, handwritten manuscripts remained dominant for decades.”* Jaką funkcję pełni zdanie w luce?',
      options: [
        'Musi zaprzeczać wysokim kosztom druku metalowego',
        'Musi albo rozwinąć barierę kosztową/dostępności, albo bezpośrednio płynąć z faktu wysokich kosztów, nie przerywając ciągu przyczynowo-skutkowego',
        'Musi przenosić akcję do XX wieku',
        'Musi wprowadzać kontrast za pomocą *Nevertheless, manuscripts disappeared*',
      ],
      correct: 1,
      explanation: 'Słowo *Consequently* po luce wymaga utrzymania ciągu przyczynowego: wysokie koszty / ograniczenia techniczne → długie przetrwanie rękopisów.',
      whyWrong: {
        0: 'Zaprzeczenie kosztom sprawiłoby, że *Consequently, manuscripts remained dominant* straciłoby logikę.',
        2: 'Skok do XX wieku naruszyłby chronologię (*for decades* po wczesnym druku).',
        3: '*Disappeared* jest logicznie sprzeczne ze zdaniem po luce (*remained dominant*).',
      },
      examTip: 'Spójnik na początku zdania PO luce często precyzyjniej definiuje lukę niż samo zdanie PRZED luką.',
    },
    {
      id: 'eaq2-3',
      q: 'W tekście czytamy: *„Critics claim that remote work erodes team cohesion, yet recent longitudinal studies suggest productivity can actually rise when autonomy is respected.”* Która opcja najlepiej oddaje stanowisko autora wobec zdania krytyków?',
      options: [
        'Autor całkowicie podziela obawy krytyków.',
        'Autor przytacza opinię krytyków, ale kontruje ją wynikami badań wskazującymi na możliwe korzyści.',
        'Autor twierdzi, że praca zdalna niszczy produktywność w każdym zawodzie.',
        'Autor odmawia podania jakichkolwiek badań na ten temat.',
      ],
      correct: 1,
      explanation: 'Spójnik *yet* sygnalizuje przeciwwagę wobec tezy krytyków (*Critics claim…*), wprowadzając kontrargument z badań.',
      whyWrong: {
        0: 'To klasyczna pułapka *Wrong Subject* — przypisanie poglądu krytyków autorowi.',
        2: 'Tekst mówi o wzroście produktywności (*can actually rise*), a nie o jej niszczeniu.',
        3: 'Tekst wyraźnie powołuje się na *longitudinal studies*.',
      },
      examTip: 'Rozdzielaj w tekście głosy: *Critics argue / Proponents maintain / Some observers fear* to często stanowiska przytaczane, a nie teza autora.',
    },
    {
      id: 'eaq2-4',
      q: 'Która z poniższych opcji ABCD w zadaniu wielokrotnego wyboru nosi znamiona dystraktora typu **Overgeneralisation** (nadmierne uogólnienie), jeśli w tekście napisano: *„Urban trees may mitigate summer heatwaves in densely built districts”*?',
      options: [
        'City trees have the potential to lessen extreme heat in crowded neighbourhoods.',
        'Planting trees in cities always eliminates summer heatwaves completely.',
        'Greenery can help reduce high temperatures in built-up urban areas.',
        'Dense districts might benefit thermally from urban tree cover.',
      ],
      correct: 1,
      explanation: 'Słowa *always* oraz *eliminates ... completely* przekształcają ostrożne sformułowanie *may mitigate* (może łagodzić) w absolutną pewność.',
      whyWrong: {
        0: '*Have the potential to lessen* jest wierną parafrazą *may mitigate*.',
        2: '*Can help reduce* wiernie oddaje modalność oryginału.',
        3: '*Might benefit thermally* również zachowuje ostrożną modalność tekstu.',
      },
      examTip: 'W opcjach wielokrotnego wyboru wyrazom takim jak *always, never, solely, completely, every* przyglądaj się wyjątkowo podejrzliwie.',
    },
    {
      id: 'eaq2-5',
      q: 'W pytaniu do zadania Multiple Matching czytamy: *„Which paragraph mentions an unforeseen positive side-effect of a failed experiment?”* Co **musisz** odnaleźć w wybranym akapicie?',
      options: [
        'Wyłącznie opis niepowodzenia eksperymentu',
        'Jednocześnie niepowodzenie pierwotnego celu ORAZ nieoczekiwaną korzyść wynikłą z tej porażki',
        'Dowolny pozytywny skutek udanego eksperymentu',
        'Historię finansowania projektu',
      ],
      correct: 1,
      explanation: 'Każdy element pytania (*unforeseen* + *positive side-effect* + *failed experiment*) musi mieć odpowiednik w tym samym akapicie.',
      whyWrong: {
        0: 'Samo niepowodzenie bez pozytywnego efektu ubocznego nie spełnia całego warunku.',
        2: 'Eksperyment w pytaniu był nieudany (*failed*), a efekt uboczny nieplanowany (*unforeseen*).',
        3: 'Finansowanie nie pojawia się w pytaniu.',
      },
      examTip: 'Rozbij pytanie na 2–3 elementy kontrolne i odhaczaj każdy z nich na marginesie akapitu.',
    },
    {
      id: 'eaq2-6',
      q: 'W zdaniu z tekstu literackiego CKE PR napisano: *„Having weathered three harsh winters on the island, Clara was no longer the naive newcomer she had once been.”* Co oznacza wyraz *weathered* w tym kontekście?',
      options: [
        'Przewidziała prognozę pogody na trzy zimy',
        'Przetrwała i zniosła trudne warunki trzech zim',
        'Zbudowała schronienie z drewna zniszczonego przez wiatr',
        'Spędziła trzy zimy poza wyspą',
      ],
      correct: 1,
      explanation: 'Czasownik *weather (a storm / hardship)* w języku B2+/C1 oznacza „wytrzymać / przetrwać trudny okres lub kryzys”.',
      whyWrong: {
        0: 'To mylne skojarzenie z rzeczownikiem *weather* (pogoda).',
        2: 'Brak w tekście wzmianki o budowaniu schronienia.',
        3: '*On the island* wyklucza pobyt poza wyspą.',
      },
      examTip: 'Gdy znany rzeczownik pojawia się jako czasownik (np. *weather*, *harbour*, *champion*, *coin*), odczytaj jego znaczenie z kontekstu zdania.',
    },
    {
      id: 'eaq2-7',
      q: 'W pytaniu końcowym do długiego artykułu autor ma wybrać najlepszy tytuł. Tekst omawia najpierw eksperyment w Kopenhadze, potem dane z Tokio, a w konkluzji stawia tezę, że projektowanie miast wokół pieszych podnosi zarówno handel lokalny, jak i zdrowie mieszkańców. Który tytuł jest najlepszy?',
      options: [
        'Why Copenhagen Cyclists Prefer Wider Lanes',
        'Tokyo’s Underground Shopping Malls',
        'Pedestrian-First Cities: A Dual Boost for Commerce and Wellbeing',
        'The History of Asphalt Pavements in Europe',
      ],
      correct: 2,
      explanation: 'Poprawny tytuł całego tekstu obejmuje główną tezę (miasta dla pieszych = zysk dla handlu i zdrowia), a nie jednostkowy przykład z jednego akapitu.',
      whyWrong: {
        0: 'Dotyczy wyłącznie jednego przykładu (Kopenhaga) i błędnie skupia się na rowerzystach.',
        1: 'Dotyczy tylko fragmentu o Tokio.',
        3: 'Temat zastępczy spoza głównego wywodu.',
      },
      examTip: 'Opcje zbyt wąskie (obejmujące 1 akapit) oraz zbyt szerokie (obejmujące całą historię świata) są zawsze błędne w pytaniach o główną ideę.',
    },
    {
      id: 'eaq2-8',
      q: 'Który zestaw wyrazów odniesienia (*reference words*) służy wyłącznie do wprowadzania **przykładu** lub **doprecyzowania** w tekście?',
      options: [
        'Namely / For instance / Such as',
        'Nevertheless / Albeit / Notwithstanding',
        'Conversely / On the other hand / Whereas',
        'Thereby / Consequently / Thus',
      ],
      correct: 0,
      explanation: '*Namely* („mianowicie”), *for instance* („na przykład”) i *such as* („takie jak”) precyzują wcześniej wspomniane pojęcie.',
      whyWrong: {
        1: 'To wyrażenia kontrastu/ustępstwa.',
        2: 'To wyrażenia przeciwstawienia.',
        3: 'To wyrażenia skutku.',
      },
      examTip: 'Po *namely* w lukach Gapped Text prawie zawsze stoją konkretne nazwy lub wyliczenia rozwijające ogólny rzeczownik sprzed luki.',
    },
  ],

  examTasks: [
    {
      id: 'cke-enga-02-1',
      topicId: 'ean2-1',
      year: 2024,
      source: 'CKE PR • Formuła 2023 (Gapped Text — analiza kotwic)',
      title: 'Dobór zdania na podstawie łańcucha reference words',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przeczytaj fragment tekstu z luką:\n*„Over the past decade, vertical farming has promised to slash water consumption by up to 95 percent compared with open-field agriculture. [ LUKA ] High electricity bills for artificial lighting continue to make leafy greens far pricier than their conventional counterparts.”*\n\nWybierz literę (`A`, `B` lub `C`), która najlepiej wypełnia lukę:\n- **A.** *Consequently, outdoor farmers have completely abandoned traditional irrigation systems.*\n- **B.** *Yet this technological optimism obscures a stubborn economic hurdle.*\n- **C.** *The former method, moreover, requires vast expanses of fertile soil.*',
      inputLabel: 'Wpisz literę (A, B lub C):',
      placeholder: 'np. B',
      expectedText: ['B'],
      officialAnswer: 'B',
      hint: 'Sprawdź połączenie po luce: zdanie po luce mówi o wysokich rachunkach za prąd i wysokich cenach (*economic hurdle*).',
      solutionSteps: [
        'Zdanie przed luką przedstawia optymistyczną obietnicę rolnictwa wertykalnego (*promised to slash water consumption*).',
        'Zdanie po luce prezentuje problem finansowy (*High electricity bills... far pricier*), czyli przeszkodę ekonomiczną.',
        'Opcja `B` łączy oba fragmenty przez *Yet* (kontrast), *this technological optimism* (odniesienie w lewo) oraz *economic hurdle* (zapowiedź rachunków w prawo).',
      ],
      ckeKey: [
        '1 pkt — wybór litery `B`.',
        '0 pkt — wybór `A` (brak związku z kosztami energii) lub `C` (*the former* ma tylko jeden element lub sprzeczność z rolnictwem wertykalnym).',
      ],
    },
    {
      id: 'cke-enga-02-2',
      topicId: 'ean2-2',
      year: 2025,
      source: 'CKE PR • Formuła 2023 (Multiple Matching — parafraza)',
      title: 'Dopasowanie akapitu do pytania przez parafrazę',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Pytanie brzmi: *„In which extract does the writer describe a temporary measure that unexpectedly became permanent?”*\n\n- **A.** *The wooden footbridge was dismantled promptly once the stone arch was restored.*\n- **B.** *Erected solely to serve the 1962 exhibition for six weeks, the steel pavilion still anchors the city’s cultural district today.*\n- **C.** *Architects proposed turning the warehouse into flats, though the plan was shelved indefinitely.*\n\nWpisz literę właściwego akapitu (`A`, `B` lub `C`):',
      inputLabel: 'Wpisz literę (A, B lub C):',
      placeholder: 'np. B',
      expectedText: ['B'],
      officialAnswer: 'B',
      hint: 'Szukaj parafrazy *temporary measure* (na 6 tygodni / na czas wystawy) oraz *became permanent* (do dziś stoi w centrum dzielnicy).',
      solutionSteps: [
        'W `A` tymczasowy most został zgodnie z planem rozebrany (*dismantled promptly*).',
        'W `C` plan nigdy nie wszedł w życie (*shelved*).',
        'W `B` fraza *solely to serve the 1962 exhibition for six weeks* parafrazuje *temporary measure*, a *still anchors ... today* oznacza trwałość (*became permanent*).',
      ],
      ckeKey: [
        '1 pkt — wybór `B`.',
        '0 pkt — wybór `A` lub `C`.',
      ],
    },
    {
      id: 'cke-enga-02-3',
      topicId: 'ean2-3',
      year: 2023,
      source: 'CKE PR • Formuła 2023 (Wnioskowanie z tekstu)',
      title: 'Rozpoznawanie dystraktora typu Overgeneralisation',
      maxPoints: 1,
      difficulty: 'wysoki',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przeczytaj fragment: *„While bilingualism rarely delays ultimate vocabulary mastery, young children raised with two languages occasionally mix lexical items within a single sentence—a phase that linguists regard as a healthy sign of cognitive flexibility rather than confusion.”*\n\nWpisz `P` (prawda) lub `F` (fałsz) dla stwierdzenia: *„According to linguists, code-mixing in young bilingual children indicates lasting linguistic confusion.”*',
      inputLabel: 'Wpisz P lub F:',
      placeholder: 'np. F',
      expectedText: ['F', 'fałsz', 'false'],
      officialAnswer: 'F (Fałsz)',
      hint: 'Zwróć uwagę na konstrukcję *a healthy sign of cognitive flexibility rather than confusion*.',
      solutionSteps: [
        'Tekst stwierdza, że mieszanie słów zdarza się sporadycznie (*occasionally*) i jest przejściową fazą (*a phase*).',
        'Językoznawcy uznają to za oznakę elastyczności poznawczej, a NIE zagubienia (*rather than confusion*).',
        'Stwierdzenie jest więc fałszywe (`F`).',
      ],
      ckeKey: [
        '1 pkt — wskazanie `F` (fałsz).',
        '0 pkt — wskazanie `P` (dystraktor oparty na wyłapaniu samego słowa *confusion* bez *rather than*).',
      ],
    },
  ],

  exam: {
    title: 'SPRAWDZIAN DZIAŁU 2: Czytanie Ze Zrozumieniem PR',
    tabLabel: 'Sprawdzian',
    badge: 'SPRAWDZIAN NA CZAS • 5 ZADAŃ / 15 MIN',
    description:
      'Przetestuj umiejętność łączenia luk za pomocą *reference words*, wykrywania parafraz w akapitach oraz odrzucania dystraktorów CKE w zadaniach czytelniczych B2+/C1.',
    headerHint: 'Czas: 15 minut • 5 zadań CKE PR (cel: min. 4/5 pkt).',
    timeLimitMin: 15,
    tasks: [
      {
        id: 'ex-enga-02-1',
        title: 'Spójniki kontrastu w Gapped Text',
        maxPoints: 1,
        prompt:
          'Zdanie przed luką: *„Several European municipalities introduced free public transport hoping to curb commuter car use.”* Zdanie po luce: *„Instead, most new passengers turned out to be former cyclists and pedestrians.”* Które zdanie najlepiej pasuje do luki?',
        options: [
          'Consequently, traffic congestion vanished overnight across every capital.',
          'The policy, however, failed to lure many motorists away from their vehicles.',
          'What is more, bus ticket sales generated record municipal revenue.',
          'The latter scheme also doubled train speeds between suburbs.',
        ],
        correct: 1,
        officialAnswer: 'B — The policy, however, failed to lure many motorists away from their vehicles.',
        shortExplanation:
          'Słowo *Instead* po luce wskazuje, że pierwotny cel (odciągnięcie kierowców) się nie powiódł — opcja B łączy cel z efektem poprzez *however* i *motorists*.',
      },
      {
        id: 'ex-enga-02-2',
        title: 'Referencja zaimków: the former vs the latter',
        maxPoints: 1,
        prompt:
          'W zdaniu: *„Scholars remain divided between strict preservationists and adaptive-reuse proponents; the former insist on freezing historic monuments in time, whereas ______.”* Jakie wyrażenie logicznie zaczyna drugą część po *whereas*?',
        options: [
          'the former',
          'the latter',
          'both groups',
          'neither side',
        ],
        correct: 1,
        officialAnswer: 'B — the latter',
        shortExplanation:
          '*The former* dotyczy pierwszej grupy (*strict preservationists*), więc spójnik kontrastu *whereas* wymaga odniesienia do drugiej grupy (*the latter*).',
      },
      {
        id: 'ex-enga-02-3',
        title: 'Dystraktor typu Out of Scope',
        maxPoints: 1,
        prompt:
          'W tekście o renowacji teatru w Krakowie podano jedynie datę otwarcia (1893) i koszt remontu dachu. Która z poniższych opcji w pytaniu ABCD jest dystraktorem **Out of Scope**?',
        options: [
          'Teatr został otwarty pod koniec XIX wieku.',
          'Prace konserwatorskie objęły pokrycie dachowe budynku.',
          'W budynku znajduje się dziś najwyższa w Polsce scena obrotowa.',
          'W tekście wspomniano o dacie inauguracji obiektu.',
        ],
        correct: 2,
        officialAnswer: 'C — Informacja spoza tekstu (nawet jeśli prawdziwa w rzeczywistości)',
        shortExplanation:
          'W zadaniach czytelniczych CKE oceniasz wyłącznie zgodność z tekstem, nigdy z własną wiedzą ogólną.',
      },
      {
        id: 'ex-enga-02-4',
        title: 'Parafraza w Multiple Matching',
        maxPoints: 1,
        prompt:
          'Podaj angielskie słowo (bezokolicznik), które w opcjach pytań CKE oznacza „obalić mit lub fałszywe twierdzenie” (zaczynające się na `d`, np. *______ a myth*).',
        expectedText: ['debunk', 'disprove'],
        officialAnswer: 'debunk',
        shortExplanation:
          'Czasownik *debunk* (obok *refute* i *disprove*) należy do podstawowego repertuaru pytań CKE B2+/C1.',
      },
      {
        id: 'ex-enga-02-5',
        title: 'Wybór tytułu całego artykułu',
        maxPoints: 1,
        prompt:
          'Artykuł porusza: (1) spadek czytelnictwa papierowych gazet, (2) migrację dziennikarzy do płatnych newsletterów oraz (3) prognozę koegzystencji niszowych druków z mediami cyfrowymi. Który tytuł najlepiej oddaje całość?',
        options: [
          'Why Paper Newspapers Disappeared in 2010',
          'Paid Newsletters: The Only Medium Left',
          'From Newsprint to Inbox: How Journalism Is Reinventing Its Formats',
          'How to Print a Local Magazine at Home',
        ],
        correct: 2,
        officialAnswer: 'C — From Newsprint to Inbox: How Journalism Is Reinventing Its Formats',
        shortExplanation:
          'Tytuł C obejmuje zarówno prasę drukowaną (*newsprint*), newslettery (*inbox*), jak i ewolucję formatów bez nadmiernego uogólnienia.',
      },
    ],
  },
};
