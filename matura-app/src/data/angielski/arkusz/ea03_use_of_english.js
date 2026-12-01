export const ea03UseOfEnglish = {
  id: 'enga-03',
  displayNum: 3,
  code: 'DZIAŁ 3',
  title: 'Znajomość Środków Językowych (Use of English PR)',
  subtitle:
    'Trening mistrzowski wszystkich 6 typów zadań CKE PR: word formation, key word transformations, translations, open cloze, grammaticalisation oraz gapped sentences.',
  duration: '4–5 h',
  xp: 250,

  notes: [
    {
      id: 'ean3-1',
      title: 'Word Formation i Open Cloze — algorytm CKE',
      badge: 'Słowotwórstwo i Luki',
      intro:
        'Blok Znajomości środków językowych daje aż **17 punktów** (ok. 28% całego egzaminu). W zadaniach ze słowotwórstwem i otwartym cloze decyduje nie intuicja, lecz systematyczna analiza składniowa luki.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-eng-word-formation',
          title: 'Rysunek 1. Algorytm Słowotwórstwa CKE',
          caption: 'Cztery kroki analizy luki w zadaniu Word Formation.',
        },
        {
          type: 'prose',
          heading: 'Pułapki słowotwórcze oraz kluczowe wyrazy w Open Cloze',
          paragraphs: [
            'W **Word Formation** (uzupełnianie luk wyrazem pochodnym od podanego rdzenia) najwięcej punktów traci się przez pominięcie **przeczenia** (np. `RELY` → `unreliable`, gdy kontekst wyraża kontrast lub zawód) oraz **liczby mnogiej** rzeczownika (sprawdź przedimek oraz czasownik po luce). Pamiętaj też o nieregularnych zmianach pisowni w rdzeniu: *high → height*, *deep → depth*, *broad → breadth*, *long → length*, *succeed → success/successfully*, *explain → explanatory*.',
            'W **Open Cloze** (uzupełnianie luk jednym wyrazem bez podpowiedzi) w 85% przypadków brakuje słowa funkcyjnego: przyimka (`in spite of`, `regardless of`, `result in`), zaimka względnego (`whose`, `which`, `whom`), spójnika (`whereas`, `unless`, `lest`, `provided`), słowa do inwersji lub emphatic (`Little did we know`, `It was John who`), części phrasal verba albo słowa z wyrażenia stałego (`by no means`, `take advantage of`, `pay attention to`).',
          ],
        },
        {
          type: 'table',
          title: 'Najczęstsze rodziny słowotwórcze i słowa funkcyjne na maturze PR',
          headers: ['Rdzeń / Kontekst', 'Pułapka CKE', 'Poprawna forma PR', 'Przykład użycia'],
          rows: [
            ['`WORTH` / `PRICE`', 'Mylenie znaczeń negacji', '`worthless` vs `priceless`', 'A `priceless` painting (bezcenny) vs `worthless` advice (bezwartościowy).'],
            ['`PROVE` / `EXPLAIN`', 'Zmiana samogłoski w rdzeniu', '`proof`, `explanatory`', 'There is no conclusive `proof` / an `explanatory` note.'],
            ['`SHORT` / `BROAD`', 'Tworzenie czasownika', '`shorten`, `broaden`', 'To `broaden` one’s horizons / `shorten` the wait.'],
            ['`DOUBT` / `DENY`', 'Podwójny afiks (negacja + przysłówek)', '`undoubtedly`, `undeniably`', '`Undoubtedly`, this remains a major challenge.'],
            ['Open Cloze: `what` vs `which`', 'Brak poprzednika rzeczownikowego', '`what` (= the thing which)', 'This is exactly `what` we needed.'],
            ['Open Cloze: `so` vs `such`', 'Szyk z przymiotnikiem i rzeczownikiem', '`such a/an` vs `so + adj + a`', 'It was `such` a relief / `so` compelling a film.'],
          ],
        },
      ],
    },
    {
      id: 'ean3-2',
      title: 'Transformacje, Tłumaczenia i Gramatykalizacja',
      badge: 'Składnia B2+/C1',
      intro:
        'Te trzy typy zadań sprawdzają czynne opanowanie zaawansowanych struktur: inwersji, strony biernej bezosobowej, okresów warunkowych (w tym mieszanych), mowy zależnej oraz przyimków po czasownikach.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Key Word Transformations',
              desc: 'Przekształć zdanie, używając słowa klucza (NIE wolno zmieniać jego formy!) w limicie zwykle 2–5 słów.',
              details: {
                summary: 'Wykreśl w pamięci elementy już przeniesione do drugiego zdania — zostanie dokładnie sens, który musisz oddać w luce.',
                bullets: [
                  'Limit słów (np. *maksymalnie 5 wyrazów*): skróty takie jak `don’t` lub `couldn’t` liczone są jako **2 wyrazy** (`do` + `not`), lepiej pisać formy pełne.',
                  'Najczęstsze motywy: *regret* → `wish / if only + Past Perfect`, *people say* → `be said to have V3`, *prevent* → `keep/prevent sb from + -ing`, *despite* → `in spite of the fact that`.',
                ],
                essayUse: 'Słowo kluczowe zapisane wielkimi literami (np. `SPITE`, `RATHER`, `USED`) musi wystąpić w dokładnie tej samej formie.',
              },
            },
            {
              term: 'Translations (Tłumaczenia fragmentów)',
              desc: 'Przetłumacz polski fragment w nawiasie na język angielski w granicach narzuconej składni.',
              details: {
                summary: 'Nigdy nie tłumacz słowo po słowie z polskiego na angielski — sprawdź czas, stronę i rekcję czasownika.',
                bullets: [
                  '„Gdyby nie twoja pomoc…” → *If it weren’t for / Had it not been for your help…* (NIE: *If no your help*).',
                  '„Żałuję, że nie pojechałem” → *I wish I had gone* / *I regret not going*.',
                  '„Zanim przyjedziesz” (czas przyszły po *before/when/by the time*) → *by the time you arrive* (bez `will`!).',
                ],
                essayUse: 'Zwróć uwagę na przedimki (`a/an/the`) — ich brak w tłumaczeniu bywa oceniany jako błąd leksykalno-gramatyczny.',
              },
            },
            {
              term: 'Grammaticalisation (Wstawianie w nawiasie)',
              desc: 'Uzupełnij luki wyrazami z nawiasu w odpowiedniej formie i szyku, dodając potrzebne słowa funkcyjne.',
              details: {
                summary: 'Wyrazy w nawiasie są podane w formie podstawowej (np. `(not / see / she)`), zachowując kolejność logiczną lub wymagając dodania operatorów.',
                bullets: [
                  'Sprawdź, czy zdanie wymaga strony biernej (`have + sth + V3`, `be made to do`), okresu warunkowego lub czasownika z `-ing` / `to V1`.',
                  'Nie zmieniaj podanych słów na zupełnie inne synonimy — odmieniaj i uzupełniaj o przedimki, przyimki oraz czasowniki posiłkowe.',
                ],
                essayUse: 'Po uzupełnieniu przeczytaj całe zdanie, sprawdzając zgodność czasów (*sequence of tenses*).',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: Szyk i rekcja w konstrukcjach testowych',
          items: [
            '**I’d rather + podmiot + Past Simple / Past Perfect**: *I’d rather you didn’t smoke here* (teraźniejszość/przyszłość), ale *I’d rather you hadn’t told him* (przeszłość)!',
            '**Used to vs Be used to + -ing**: *He used to live in London* (kiedyś mieszkał) vs *He is used to living in London* (jest przyzwyczajony do mieszkania).',
            '**Suggest / Recommend**: *She suggested going* albo *She suggested that he (should) go* — **nigdy** *She suggested me to go*!',
          ],
        },
      ],
    },
    {
      id: 'ean3-3',
      title: 'Gapped Sentences (Jedno słowo do 2 lub 3 luk) oraz Set Lexis',
      badge: 'Kolokacje i Polisemia',
      intro:
        'Zadanie typu **Gapped Sentences** polega na wpisaniu **jednego i tego samego słowa** w identycznej formie gramatycznej do dwóch lub trzech różnych zdań. Testuje ono wieloznaczność (*polysemy*), kolokacje oraz czasowniki frazowe.',
      blocks: [
        {
          type: 'prose',
          heading: 'Strategia rozwiązywania Gapped Sentences',
          paragraphs: [
            'Zacznij od zdania o **najwęższym kontekście idiomatycznym lub gramatycznym** — na przykład takiego, w którym po luce stoi przyimek (np. `______ up`, `______ out of`, `take ______ in`) albo stała kolokacja (`______ a complaint`, `______ ends meet`, `______ a blind eye`). Takie zdanie natychmiast zawęża wybór do 1–2 kandydatów.',
            'Następnie przetestuj wybranego kandydata w pozostałych zdaniach, pilnując **zgodności części mowy i końcówki**. Jeśli w pierwszym zdaniu pasuje `running` (np. *running out of time*), ale w drugim wymagany jest bezokolicznik lub rzeczownik (*______ a business*), nie możesz zmienić końcówki — musisz wybrać dokładnie tę samą formę we wszystkich lukach (lub sprawdzić, czy pierwsze zdanie też przyjmuje np. `run`).',
          ],
        },
        {
          type: 'table',
          title: 'Klasyczne „kameleony” leksykalne CKE PR (jedno słowo — wiele znaczeń)',
          headers: ['Słowo', 'Znaczenie 1 (kolokacja)', 'Znaczenie 2 (kolokacja)', 'Znaczenie 3 (phrasal / idiom)'],
          rows: [
            ['`make`', '`make` ends meet (wiązać koniec z końcem)', '`make` up one’s mind (zdecydować się)', '`make` sense of sth (zrozumieć coś)'],
            ['`turn`', '`turn` a blind eye (przymknąć oko)', '`turn` out to be (okazać się)', 'take `turn`s (robić coś na zmianę)'],
            ['`run`', '`run` a company (prowadzić firmę)', '`run` out of patience (stracić cierpliwość)', 'in the long `run` (na dłuższą metę)'],
            ['`bear`', '`bear` in mind (mieć na uwadze)', '`bear` responsibility (ponosić odpowiedzialność)', 'cannot `bear` sth (nie znosić czegoś)'],
            ['`draw`', '`draw` a conclusion (wyciągnąć wniosek)', '`draw` attention to (zwrócić uwagę)', '`draw` to a close (zbliżać się ku końcowi)'],
            ['`set`', '`set` a precedent (stworzyć precedens)', '`set` off on a journey (wyruszyć)', '`set` one’s heart on sth (zapalić się do czegoś)'],
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'eaf3-1',
      front: 'Niewątpliwie / bez wątpienia (częsty wyraz ze słowotwórstwa od DOUBT)',
      back: '**undoubtedly** (albo *doubtless*)',
      hint: 'Pamiętaj o literze `b` i braku `e` w *undoubtedly*.',
      category: 'word formation',
      speak: 'undoubtedly',
    },
    {
      id: 'eaf3-2',
      front: 'Wysokość / głębokość / szerokość / długość (nieregularne rzeczowniki)',
      back: '**height, depth, breadth / width, length**',
      hint: 'Uwaga na `ei` w *height* oraz `dt` w *width/breadth*.',
      category: 'word formation',
      speak: 'height, depth, breadth, length',
    },
    {
      id: 'eaf3-3',
      front: 'Wiązać koniec z końcem (kolokacja z MAKE)',
      back: '**make ends meet**',
      hint: 'Częsta w Gapped Sentences i artykułach ekonomicznych.',
      category: 'kolokacje',
      speak: 'make ends meet',
    },
    {
      id: 'eaf3-4',
      front: 'Przymknąć na coś oko (kolokacja z TURN)',
      back: '**turn a blind eye to something**',
      hint: 'Wskazuje na ignorowanie błędu lub przewinienia.',
      category: 'kolokacje',
      speak: 'turn a blind eye to',
    },
    {
      id: 'eaf3-5',
      front: 'Gdyby nie… (tryb II i III — inwersja / transformacje CKE)',
      back: '**Were it not for…** (II) / **Had it not been for…** (III)',
      hint: 'Odpowiednik *But for…* / *If it weren’t for…*.',
      category: 'transformacje',
      speak: 'Had it not been for',
    },
    {
      id: 'eaf3-6',
      front: 'Uniemożliwić komuś zrobienie czegoś (rekcja CKE)',
      back: '**prevent somebody from doing something**',
      hint: 'Zawsze przyimek `from` + `-ing` (bez `to`!).',
      category: 'rekcja',
      speak: 'prevent somebody from doing',
    },
    {
      id: 'eaf3-7',
      front: 'Mieć na uwadze / pamiętać o czymś (kolokacja z BEAR)',
      back: '**bear something in mind**',
      hint: 'Równie popularne w transformacjach jak *keep in mind*.',
      category: 'kolokacje',
      speak: 'bear in mind',
    },
    {
      id: 'eaf3-8',
      front: 'Na próżno / bezskutecznie (wyrażenie przyimkowe do Open Cloze)',
      back: '**in vain** (np. *They waited in vain for a reply*)',
      hint: 'Częsta dwuwyrazowa fraza w zadaniach z lukami.',
      category: 'open cloze',
      speak: 'in vain',
    },
    {
      id: 'eaf3-9',
      front: 'Zbliżać się ku końcowi (kolokacja z DRAW)',
      back: '**draw to a close**',
      hint: 'Czasownik *draw* pojawia się też w *draw a conclusion* i *draw attention*.',
      category: 'kolokacje',
      speak: 'draw to a close',
    },
    {
      id: 'eaf3-10',
      front: 'Wolałbym, żebyś tego nie robił (konstrukcja z inną osobą)',
      back: '**I would rather you did not do that** (Past Simple dla teraźniejszości!)',
      hint: 'Dla przeszłości użyj Past Perfect: *I’d rather you hadn’t told him*.',
      category: 'transformacje',
      speak: 'I would rather you did not do that',
    },
    {
      id: 'eaf3-11',
      front: 'Nawet nie przypuszczał / nie zdawał sobie sprawy (inwersja C1)',
      back: '**Little did he realise / know…**',
      hint: 'Po *Little* na początku zdania zawsze stosuj szyk pytający (*did he*).',
      category: 'inwersja',
      speak: 'Little did he realise',
    },
    {
      id: 'eaf3-12',
      front: 'Pomimo tego, że… (bez przyimka *of* vs z *of*)',
      back: '**Despite + rzeczownik/-ing** vs **In spite of + rzeczownik/-ing** (ze zdaniem: *Despite the fact that…*)',
      hint: 'Nigdy nie pisz *Despite of*!',
      category: 'open cloze',
      speak: 'in spite of the fact that',
    },
  ],

  quiz: [
    {
      id: 'eaq3-1',
      q: 'Uzupełnij lukę odpowiednią formą wyrazu `RELY`: *„Because of repeated delays and lost parcels, the courier firm gained a reputation for being utterly ______.”*',
      options: ['reliable', 'reliably', 'unreliable', 'unreliability'],
      correct: 2,
      explanation: 'Kontekst (*repeated delays and lost parcels*) wymusza przeczenie `un-`, a czasownik `being` wymaga przymiotnika → `unreliable`.',
      whyWrong: {
        0: 'Brak przeczenia *un-* daje sens dokładnie odwrotny do kontekstu.',
        1: 'Po `being` w znaczeniu cechy podmiotu stoi przymiotnik, a nie przysłówek.',
        3: 'Rzeczownik `unreliability` nie łączy się składniowo z `utterly` w tej strukturze.',
      },
      examTip: 'Zawsze czytaj całe zdanie w Word Formation pod kątem negatywnego kontekstu (*delays, fail, lack, despite*).',
    },
    {
      id: 'eaq3-2',
      q: 'W transformacji ze słowem kluczem `PREVENT` należy przekształcić zdanie: *„Heavy fog meant the plane could not land on schedule.”* → *„Heavy fog ______ on schedule.”* Która odpowiedź jest w 100% poprawna?',
      options: [
        'prevented the plane to land',
        'prevented the plane from landing',
        'prevented that the plane landed',
        'was preventing the plane land',
      ],
      correct: 1,
      explanation: 'Czasownik *prevent* w języku angielskim wymaga schematu `prevent + obiekt + from + -ing`.',
      whyWrong: {
        0: '*Prevent* nie łączy się z bezokolicznikiem z `to`.',
        2: 'Struktura z `that` jest w tym znaczeniu niegramatyczna.',
        3: 'Brak przyimka `from` i formy `-ing`, a ponadto zmieniono aspekt na Continuous.',
      },
      examTip: 'Zapamiętaj identyczną rekcję dla grupy czasowników hamujących: *prevent / stop / discourage / prohibit + sb + from + -ing*.',
    },
    {
      id: 'eaq3-3',
      q: 'Które **jedno** słowo uzupełnia jednocześnie wszystkie trzy zdania w zadaniu Gapped Sentences?\n1. *We had to ______ the meeting off until Friday.*\n2. *Don’t ______ off until tomorrow what you can do today.*\n3. *She struggled to ______ her thoughts into words.*',
      options: ['take', 'set', 'put', 'make'],
      correct: 2,
      explanation: '`put off` = przełożyć/odkładać na później; `put thoughts into words` = ubrać myśli w słowa.',
      whyWrong: {
        0: '`take off` oznacza startować lub zdejmować, a nie przekładać termin.',
        1: '`set thoughts into words` nie jest poprawną kolokacją.',
        3: '`make off` oznacza uciec, a `make thoughts into words` jest błędne.',
      },
      examTip: 'Gdy zobaczysz w ostatnim zdaniu frazę typu `... into words`, od razu pomyśl o czasowniku `put`.',
    },
    {
      id: 'eaq3-4',
      q: 'W zadaniu Open Cloze wpisz brakujące słowo: *„Scarcely had the concert begun ______ the fire alarm went off.”*',
      options: ['than', 'when', 'as', 'that'],
      correct: 1,
      explanation: 'Pary inwersji czasowej w języku angielskim to: `Hardly / Scarcely ... when` oraz `No sooner ... than`.',
      whyWrong: {
        0: '`than` łączy się wyłącznie z `No sooner`, ponieważ *sooner* jest stopniem wyższym.',
        2: '`as` nie tworzy korelatu ze `Scarcely`.',
        3: '`that` nie występuje w tej parze korelatywnej.',
      },
      examTip: 'Zasada mnemotechniczna: `No soonER ... thAn` (oba mają stopień wyższy / porównanie), `Hardly / Scarcely ... when`.',
    },
    {
      id: 'eaq3-5',
      q: 'Które tłumaczenie fragmentu w nawiasie jest poprawne? *„(Gdyby nie pomoc Marka), we would have missed the last ferry.”*',
      options: [
        'If it weren’t for Mark’s help',
        'Had it not been for Mark’s help',
        'Without Mark didn’t help',
        'Unless Mark’s help',
      ],
      correct: 1,
      explanation: 'Skutek w zdaniu głównym jest w III trybie warunkowym (*would have missed*), więc warunek odnosi się do przeszłości: *Had it not been for…* (lub *If it hadn’t been for…*).',
      whyWrong: {
        0: '*If it weren’t for* opisuje teraźniejszość (II tryb), a skutek wyraźnie dotyczy przeszłości (chyba że intencją byłby tryb mieszany dla stałej cechy, tutaj jednak chodzi o konkretną pomoc w przeszłości).',
        2: '*Without* nie łączy się ze zdaniem podmiot–orzeczenie (*Without Mark’s help* byłoby poprawne, ale nie *Without Mark didn’t help*).',
        3: '*Unless* wymaga zdania z orzeczeniem, a nie samego rzeczownika.',
      },
      examTip: 'Zawsze sprawdzaj drugą część zdania (*would V1* vs *would have V3*), zanim wybierzesz czas warunku!',
    },
    {
      id: 'eaq3-6',
      q: 'Która forma jest poprawna w zadaniu z gramatykalizacji? *„It’s high time you (start / take) your revision seriously.”*',
      options: [
        'start to take',
        'started taking',
        'will start taking',
        'have started taking',
      ],
      correct: 1,
      explanation: 'Po wyrażeniach *It’s (high/about) time + podmiot* w języku angielskim stosuje się czas **Past Simple** (*started*), mimo odniesienia do teraźniejszości.',
      whyWrong: {
        0: 'Czas Present Simple po *It’s high time + podmiot* jest błędem gramatycznym na poziomie PR.',
        2: 'Po *It’s high time* nigdy nie używa się `will`.',
        3: 'Present Perfect nie zastępuje tu Past Simple (Unreal Past).',
      },
      examTip: 'Grupa „Unreal Past” na maturę PR: *It’s high time + Past Simple*, *I’d rather you + Past Simple*, *I wish + Past Simple / Past Perfect*.',
    },
    {
      id: 'eaq3-7',
      q: 'Jak brzmi poprawny zaimek w zadaniu Open Cloze: *„The applicant, ______ qualifications far exceeded our expectations, was hired on the spot.”*?',
      options: ['who', 'which', 'whose', 'whom'],
      correct: 2,
      explanation: 'Rzeczownik *qualifications* należy do *the applicant* („którego kwalifikacje”), więc jedynym poprawnym zaimkiem dzierżawczym jest `whose`.',
      whyWrong: {
        0: '`who` nie oznacza przynależności i nie może stać bezpośrednio przed rzeczownikiem *qualifications*.',
        1: '`which` nie wyraża relacji dzierżawczej w tej składni.',
        3: '`whom` pełni funkcję dopełnienia, a nie określnika dzierżawczego.',
      },
      examTip: 'Jeśli po luce stoi rzeczownik bez przedimka (np. `______ car`, `______ expertise`) odnoszący się do wcześniejszej osoby/rzeczy, w 99% przypadków brakuje `whose`.',
    },
    {
      id: 'eaq3-8',
      q: 'Przekształć zdanie na mowę zależną z zachowaniem słowa `ACCUSED`: *„‘You deliberately misled the investors,’ the journalist told the CEO.”* → *„The journalist ______ the investors.”*',
      options: [
        'accused the CEO to deliberately mislead',
        'accused the CEO of deliberately misleading',
        'accused the CEO for deliberately misleading',
        'accused that the CEO deliberately misled',
      ],
      correct: 1,
      explanation: 'Czasownik sprawozdawczy *accuse* łączy się z przyimkiem `of`: `accuse somebody of doing something`.',
      whyWrong: {
        0: '*Accuse* nie łączy się z bezokolicznikiem z `to`.',
        2: 'Przyimek `for` stosuje się po *blame* lub *apologise*, nie po *accuse*.',
        3: '*Accuse* nie wprowadza bezpośrednio zdania z `that`.',
      },
      examTip: 'Rozróżniaj przyimki czasowników sprawozdawczych: `accuse sb OF`, `blame sb FOR`, `insist ON`, `apologise FOR`, `congratulate sb ON`.',
    },
  ],

  examTasks: [
    {
      id: 'cke-enga-03-1',
      topicId: 'ean3-1',
      year: 2024,
      source: 'CKE PR • Formuła 2023 (Word Formation)',
      title: 'Słowotwórstwo w kontekście negacji i części mowy',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij lukę odpowiednią formą wyrazu podanego wielkimi literami:\n\n*„Despite extensive restoration efforts, the damage to the frescoes proved completely ______.”* **(REVERSE)**',
      inputLabel: 'Wpisz przekształcony wyraz:',
      placeholder: 'np. irreversible',
      expectedText: ['irreversible'],
      officialAnswer: 'irreversible',
      hint: 'Przeanalizuj 4 kroki z Rysunku 1: jaka część mowy stoi po *proved completely*, czy kontekst (*Despite extensive restoration*) wymaga przeczenia oraz jaki prefiks negatywny przyjmuje rdzeń na literę `r`?',
      solutionSteps: [
        'Po czasowniku łącznikowym *proved* i przysłówku *completely* potrzebujemy przymiotnika (*reversible*).',
        'Spójnik *Despite* wskazuje, że mimo wysiłków szkód nie udało się cofnąć — potrzebna jest forma przecząca („nieodwracalne”).',
        'Rdzeń zaczynający się na `r` przyjmuje przedrostek `ir-` → `irreversible` (uwaga na podwójne `r`).',
      ],
      ckeKey: [
        '1 pkt — wpisanie poprawnego ortograficznie wyrazu `irreversible`.',
        '0 pkt — brak prefiksu (`reversible`), błędny prefiks (`unreversible`) lub literówka.',
      ],
    },
    {
      id: 'cke-enga-03-2',
      topicId: 'ean3-2',
      year: 2025,
      source: 'CKE PR • Formuła 2023 (Key Word Transformation)',
      title: 'Transformacja ze słowem kluczem i inwersją',
      maxPoints: 1,
      difficulty: 'wysoki',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie, używając wyrazu podanego wielkimi literami (nie zmieniaj jego formy; maksymalnie **5 wyrazów**):\n\n*I had never witnessed such a breathtaking display of northern lights before.*\n**NEVER**\n*______ such a breathtaking display of northern lights before.*',
      inputLabel: 'Wpisz brakujący fragment (maks. 5 słów):',
      placeholder: 'Wpisz odpowiedź po angielsku...',
      expectedText: ['Never had I witnessed', 'Never have I witnessed'],
      officialAnswer: 'Never had I witnessed',
      hint: 'Przysłówek przeczący `Never` na początku zdania wymusza inwersję czasownika posiłkowego i podmiotu, przy zachowaniu czasu Past Perfect ze zdania wyjściowego.',
      solutionSteps: [
        'Zdanie wyjściowe używa czasu Past Perfect: *I had never witnessed*.',
        'Przesunięcie `Never` na początek zdania wymusza szyk inwersyjny: `Never + operator (had) + podmiot (I) + V3 (witnessed)`.',
        'Liczba wyrazów: 4 (`Never had I witnessed`) — mieści się w limicie 5 wyrazów i zachowuje słowo kluczowe bez zmiany.',
      ],
      ckeKey: [
        '1 pkt — `Never had I witnessed` (poprawna inwersja i czas Past Perfect).',
        '0 pkt — brak inwersji (`Never I had witnessed`) lub zmiana czasu bez uzasadnienia.',
      ],
    },
    {
      id: 'cke-enga-03-3',
      topicId: 'ean3-3',
      year: 2026,
      source: 'CKE PR • Formuła 2023 (Gapped Sentences)',
      title: 'Jedno słowo do 3 luk — polisemia i kolokacje',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Wpisz **jeden** wyraz, który poprawnie uzupełnia wszystkie trzy zdania w identycznej formie:\n1. *Could you ______ an eye on my luggage while I buy a ticket?*\n2. *It is vital to ______ pace with technological developments.*\n3. *Try to ______ your voice down; the baby has just fallen asleep.*',
      inputLabel: 'Wpisz jedno słowo:',
      placeholder: 'np. keep',
      expectedText: ['keep'],
      officialAnswer: 'keep',
      hint: 'Sprawdź stałe kolokacje: `______ an eye on`, `______ pace with`, `______ one’s voice down`.',
      solutionSteps: [
        'Zdanie 1: *keep an eye on* = przypilnować czegoś.',
        'Zdanie 2: *keep pace with* = dotrzymywać kroku.',
        'Zdanie 3: *keep one’s voice down* = mówić ciszej. W każdym zdaniu potrzebny jest bezokolicznik `keep`.',
      ],
      ckeKey: [
        '1 pkt — wpisanie słowa `keep`.',
        '0 pkt — inne słowo lub odmienna forma gramatyczna.',
      ],
    },
  ],

  exam: {
    title: 'SPRAWDZIAN DZIAŁU 3: Use of English PR (Wszystkie 6 typów)',
    tabLabel: 'Sprawdzian',
    badge: 'SPRAWDZIAN NA CZAS • 5 ZADAŃ / 15 MIN',
    description:
      'Przekrojowy sprawdzian ze środków językowych na poziomie B2+/C1: słowotwórstwo, open cloze, transformacja ze słowem kluczem, tłumaczenie fragmentu oraz gapped sentences.',
    headerHint: 'Czas: 15 minut • 5 zadań Use of English PR (cel: min. 4/5 pkt).',
    timeLimitMin: 15,
    tasks: [
      {
        id: 'ex-enga-03-1',
        title: 'Word Formation: rdzeń DEEP',
        maxPoints: 1,
        prompt:
          'Wpisz poprawną formę słowa `DEEP`: *„Scientists were astonished by the sheer ______ of the underwater canyon.”*',
        expectedText: ['depth'],
        officialAnswer: 'depth',
        shortExplanation:
          'Po przedimku `the` i przymiotniku `sheer` potrzebny jest rzeczownik nieregularny od `deep`, czyli `depth`.',
      },
      {
        id: 'ex-enga-03-2',
        title: 'Open Cloze: konstrukcja z zaimkiem',
        maxPoints: 1,
        prompt:
          'Wpisz **jeden** brakujący wyraz: *„______ having trained for months, she finished the marathon in pain.”*',
        expectedText: ['Despite'],
        officialAnswer: 'Despite',
        shortExplanation:
          'Ponieważ po luce stoi gerund (`having trained`) bez przyimka `of`, jedynym poprawnym spójnikiem kontrastu jest `Despite`.',
      },
      {
        id: 'ex-enga-03-3',
        title: 'Key Word Transformation: Impersonal Passive',
        maxPoints: 1,
        prompt:
          'Uzupełnij zdanie, używając słowa `SAID` (maks. 5 wyrazów): *„People believe that the medieval manuscript was hidden inside the wall.”* → *„The medieval manuscript ______ inside the wall.”*',
        expectedText: ['is said to have been hidden'],
        officialAnswer: 'is said to have been hidden',
        shortExplanation:
          'Wierzenia dotyczą teraźniejszości (`is said`), ale ukrycie nastąpiło w przeszłości, co w bezokoliczniku biernym daje `to have been hidden`.',
      },
      {
        id: 'ex-enga-03-4',
        title: 'Translation: tłumaczenie fragmentu',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie (bez użycia skrótów): *„It is high time the council (wzięła pod uwagę) local residents’ objections.”*',
        options: [
          'takes into account',
          'took into account',
          'would take into account',
          'has taken into account',
        ],
        correct: 1,
        officialAnswer: 'B — took into account',
        shortExplanation:
          'Po *It is high time + podmiot* używamy wyłącznie czasu Past Simple (*took into account*).',
      },
      {
        id: 'ex-enga-03-5',
        title: 'Gapped Sentences: jedno słowo do 3 luk',
        maxPoints: 1,
        prompt:
          'Wpisz jedno słowo pasujące do wszystkich trzech zdań:\n1. *We need to ______ to terms with the new regulations.*\n2. *How did you ______ across such a rare edition?*\n3. *The truth is bound to ______ to light sooner or later.*',
        expectedText: ['come'],
        officialAnswer: 'come',
        shortExplanation:
          '`come to terms with` (pogodzić się z), `come across` (natrafić na), `come to light` (wyjść na jaw).',
      },
    ],
  },
};
