export const ea06Artykul = {
  id: 'enga-06',
  displayNum: 6,
  code: 'DZIAŁ 6',
  title: 'Artykuł Publicystyczny (Article CKE PR)',
  subtitle:
    'Chwytliwy tytuł, angażujący lead, pytania retoryczne, styl półformalny lub barwny dziennikarski, puenta na koniec, pełny wzorzec C1 oraz porównanie z listem formalnym.',
  duration: '4–5 h',
  xp: 250,

  notes: [
    {
      id: 'ean6-1',
      title: 'Kompozycja i rejestr Artykułu Publicystycznego vs List Formalny',
      badge: 'Gatunek i Styl',
      intro:
        'Artykuł publicystyczny (*Article*) to jedna z najwdzięczniejszych, ale i najczęstszych form maturalnych w Formule 2023. Wymaga **obowiązkowego tytułu**, żywego otwarcia (*lead*) oraz zwracania się do czytelnika, bez urzędowej sztywności listu formalnego.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-eng-article-letter-structure',
          title: 'Rysunek 1. Artykuł vs List Formalny CKE PR',
          caption: 'Porównanie kompozycji i rejestru obu form wypowiedzi pisemnej.',
        },
        {
          type: 'table',
          title: 'Elementy obowiązkowe artykułu CKE PR (200–250 słów)',
          headers: ['Część artykułu', 'Zadanie retoryczne', 'Co punktuje egzaminator?'],
          rows: [
            [
              'Tytuł (Title)',
              'Przyciąga uwagę, zapowiada temat bez zdradzania całej puenty.',
              'Brak tytułu obniża ocenę za formę! Stosuj grę słów, aliterację lub dwukropek (np. *Digital Detox: Luxury or Necessity?*).',
            ],
            [
              'Wstęp / Lead',
              'Wciąga czytelnika od pierwszego zdania (*hook*).',
              'Pytanie retoryczne, krótka scenka, kontrast lub zaskakująca obserwacja + zarys głównego tematu.',
            ],
            [
              'Rozwinięcie (2 akapity)',
              'Realizuje oba elementy polecenia (np. opis zjawiska + ocena / propozycja rozwiązań).',
              'Barwne przymiotniki, idiomy, przykłady z życia, zwroty do odbiorcy (*Imagine…*, *Let us face it*).',
            ],
            [
              'Zakończenie / Puenta',
              'Zostawia czytelnika z myślą do refleksji lub wezwaniem do działania.',
              'Klamra kompozycyjna nawiązująca do tytułu/leadu — **nigdy** nie kończ artykułu jak listu (*Yours faithfully*)!',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: Artykuł napisany jak sucha rozprawka',
          items: [
            'Jeśli w artykule zaczniesz od *„In recent years, smartphones have become popular. On the one hand… On the other hand… In conclusion…”*, stracisz punkty za **odpowiedni rejestr i styl gatunku**!',
            'W artykule styl jest **półformalny lub żywy dziennikarski** (na poziomie B2+/C1): dopuszczalne są pojedyncze naturalne idiomy, pytania retoryczne oraz bezpośrednie zwracanie się do czytelnika (*you / we*), pod warunkiem unikania wulgaryzmów i slangu typu *gonna / wanna*.',
          ],
        },
      ],
    },
    {
      id: 'ean6-2',
      title: 'Pełny wzorzec Artykułu Publicystycznego na poziomie C1',
      badge: 'Wzorzec C1 (241 słów)',
      intro:
        'Przeanalizuj wzorcowy artykuł do anglojęzycznego magazynu młodzieżowego na temat CKE: *Napisz artykuł o modzie na „slow travel” (powolne podróżowanie bez pośpiechu), w którym opiszesz, na czym polega ten trend, oraz wyjaśnisz, dlaczego zyskuje on przewagę nad masową turystyką „zaliczania zabytków”.*',
      blocks: [
        {
          type: 'quote',
          label: 'Model C1 Article (241 słów • 13/13 pkt)',
          text: `Ditch the Checklist: Why Slow Travel Is Winning Hearts

Have you ever returned from a whirlwind city break feeling even more exhausted than when you left? For decades, modern tourism resembled a frantic race against the clock: snap a selfie by a monument, tick off a museum, and sprint to the next departure gate. Yet a quiet revolution is underway, inviting travellers to trade quantity for genuine connection.

At its core, slow travel rejects the tyranny of packed itineraries in favour of lingering in a single destination. Rather than skimming the surface of five capitals in seven days, enthusiasts rent a modest apartment in one neighbourhood, shop at local markets, and learn the rhythm of daily life. By moving at a human pace—often by train or bicycle—visitors transform from passive spectators into temporary residents who savour café conversations and stumble upon hidden corners no guidebook mentions.

Why is this unhurried approach gaining such momentum? First, travellers are increasingly disillusioned with overcrowded hotspots where authentic culture has been drowned out by souvenir stalls. Second, staying longer in one place shrinks one’s carbon footprint while supporting small, family-run businesses instead of global chains. Equally vital is the mental relief: without pressure to perform on social media, holidays finally restore our curiosity and calm.

So next time you plan a getaway, ask yourself: do you truly want another blurred album of famous landmarks, or a place that lingers in your memory long after unpacking?`,
          analysis:
            'Analiza klucza CKE: (1) Mocny, dwudzielny tytuł (*Ditch the Checklist: Why Slow Travel Is Winning Hearts*). (2) Lead z pytaniem retorycznym (*Have you ever returned...?*) i plastycznym opisem pośpiechu. (3) Pełna realizacja obu elementów: definicja i praktyka *slow travel* (akapit 2) oraz przyczyny przewagi nad masową turystyką — ekologia, autentyczność, odpoczynek psychiczny (akapit 3). (4) Zakończenie w formie puenty z pytaniem do czytelnika (*ask yourself…*), tworzące klamrę z tytułem (*checklist* vs *lingers in your memory*). Język C1: *whirlwind city break*, *skimming the surface*, *gaining momentum*, *disillusioned with*. Objętość: 241 słów.',
        },
      ],
    },
    {
      id: 'ean6-3',
      title: 'Warsztat dziennikarski C1: Tytuły, Leady i Puenty',
      badge: 'Techniki pisarskie',
      intro:
        'Nawet świetne słownictwo nie zapewni 13/13 pkt w artykule, jeśli tekst nie ma „pazura” publicystycznego. Poniżej masz sprawdzone maturalne techniki przyciągania uwagi odbiorcy na poziomie C1.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: '3 formuły chwytliwego tytułu',
              desc: 'Krótko (4–9 słów), rytmicznie i z wielką literą w głównych wyrazach (Title Case).',
              details: {
                summary: 'Nigdy nie pisz w tytule *„Article about travelling”* — tytuł musi sprzedać pomysł.',
                bullets: [
                  '**Dwukropek kontrastu**: *Screen Time: Tool or Trap?*',
                  '**Imperatyw / Wezwanie**: *Turn Off the Noise and Listen*',
                  '**Pytanie prowokacyjne**: *Are We Forgetting How to Be Bored?*',
                ],
                essayUse: 'Wliczaj słowa z tytułu do ogólnego limitu słów wypracowania (200–250 słów).',
              },
            },
            {
              term: '4 techniki otwarcia (Lead)',
              desc: 'Pierwsze 2–3 zdania decydują o wrażeniu spójności i dopasowania do gatunku.',
              details: {
                summary: 'Wybierz jedno z poniższych otwarć zamiast suchej definicji encyklopedycznej.',
                bullets: [
                  '**Pytanie do doświadczeń czytelnika**: *Have you ever caught yourself scrolling for an hour without remembering why?*',
                  '**Krótka scenka / obraz**: *Picture a Sunday morning where nobody reaches for a charger.*',
                  '**Zderzenie stereotypu z faktem**: *We tend to assume X, yet reality paints a strikingly different picture.*',
                ],
                essayUse: 'Lead powinien płynnie prowadzić do pytania lub tezy zamykającej pierwszy akapit.',
              },
            },
            {
              term: 'Barwne słownictwo i kolokacje opisowe',
              desc: 'Zastępowanie płaskich przymiotników wyrazistymi obrazami C1.',
              details: {
                summary: 'W artykule zamiast *very busy* pisz *frantic*, a zamiast *interesting* — *thought-provoking* lub *captivating*.',
                bullets: [
                  '*gain momentum* (nabierać rozpędu), *reap the rewards* (zbierać owoce).',
                  '*stumble upon* (natknąć się przypadkiem), *skim the surface* (musnąć powierzchnię).',
                  '*disillusioned with* (rozczarowany czymś), *drown out* (zagłuszyć).',
                ],
                essayUse: 'Uważaj, aby nie przesadzić z liczbą idiomów — 2–3 dobrze wplecione idiomy w całym artykule brzmią naturalnie i elegancko.',
              },
            },
            {
              term: 'Puenta i klamra kompozycyjna',
              desc: 'Mocny akord na wyjście zamiast urwanego *„That is why I like it”*.',
              details: {
                summary: 'Ostatnie zdanie powinno wracać do motywu z początku albo dawać czytelnikowi jasne wyzwanie.',
                bullets: [
                  '**Klamra z pytaniem**: *So next time you face X, which path will you choose?*',
                  '**Zgrabna maksyma**: *After all, progress is measured not by speed, but by meaning.*',
                  '**Wezwanie do działania**: *Perhaps it is time we traded speed for depth—starting this weekend.*',
                ],
                essayUse: 'W artykule nie używaj suchego łącznika *In conclusion* — brzmi on jak rozprawka szkolna.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Checklista stylu artykułu przed oddaniem arkusza',
          items: [
            'Czy praca ma wyraźnie wyodrębniony **tytuł** u góry strony?',
            'Czy we wstępie angażuję czytelnika (pytanie retoryczne, obraz, kontrast), zamiast zaczynać od *„Nowadays…”*?',
            'Czy uniknąłem sztywnych rozprawkowych klisz (*On the one hand… In conclusion…*) oraz zwrotów listowych (*Dear Readers, Yours sincerely*)?',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'eaf6-1',
      front: 'Nabrać rozpędu / zyskiwać popularność (do artykułów o trendach)',
      back: '**gain momentum**',
      hint: 'Świetny zamiennik dla *become more popular*.',
      category: 'artykuł C1',
      speak: 'gain momentum',
    },
    {
      id: 'eaf6-2',
      front: 'Ślizgać się po powierzchni / traktować powierzchownie',
      back: '**skim the surface (of something)**',
      hint: 'Obrazowy idiom pasujący do tematu edukacji, mediów i turystyki.',
      category: 'idiom C1',
      speak: 'skim the surface',
    },
    {
      id: 'eaf6-3',
      front: 'Gorączkowy / szaleńczy (np. tempo życia, wyścig)',
      back: '**frantic** (np. *a frantic race against the clock*)',
      hint: 'Barwniejszy przymiotnik niż *very fast/busy*.',
      category: 'leksyka C1',
      speak: 'a frantic race against the clock',
    },
    {
      id: 'eaf6-4',
      front: 'Natknąć się przypadkiem / trafić na coś nieoczekiwanie',
      back: '**stumble upon something**',
      hint: 'Bardzo naturalny czasownik frazowy do opisów i narracji w artykule.',
      category: 'artykuł C1',
      speak: 'stumble upon hidden corners',
    },
    {
      id: 'eaf6-5',
      front: 'Rozczarowany / pozbawiony złudzeń wobec czegoś',
      back: '**disillusioned with something**',
      hint: 'Łączy się z przyimkiem `with` (nie `of`).',
      category: 'leksyka C1',
      speak: 'disillusioned with',
    },
    {
      id: 'eaf6-6',
      front: 'Zmuszający do myślenia / dający do myślenia',
      back: '**thought-provoking**',
      hint: 'Znakomity przymiotnik do recenzji lub artykułu o kulturze i społeczeństwie.',
      category: 'leksyka C1',
      speak: 'thought-provoking',
    },
    {
      id: 'eaf6-7',
      front: 'Zbierać owoce / czerpać korzyści z wysiłku',
      back: '**reap the rewards / benefits of…**',
      hint: 'Dziennikarska kolokacja wyższego rejestru.',
      category: 'idiom C1',
      speak: 'reap the rewards',
    },
    {
      id: 'eaf6-8',
      front: 'Pozostać w pamięci na długo (np. wspomnienie, wrażenie)',
      back: '**linger in one’s memory**',
      hint: 'Czasownik *linger* = pozostawać dłużej, nie chcieć odejść.',
      category: 'leksyka C1',
      speak: 'linger in your memory',
    },
    {
      id: 'eaf6-9',
      front: 'Porzucić listę kontrolną / odrzucić schemat (np. w tytule)',
      back: '**ditch the checklist**',
      hint: '*Ditch* to żywy, dziennikarski czasownik idealny do tytułów i leadów.',
      category: 'artykuł C1',
      speak: 'ditch the checklist',
    },
    {
      id: 'eaf6-10',
      front: 'Błyskawiczny / intensywny i krótki (np. wyjazd, wizyta)',
      back: '**whirlwind** (np. *a whirlwind city break*)',
      hint: 'Dosłownie „trąba powietrzna” — w kolokacji oznacza zawrotne tempo.',
      category: 'leksyka C1',
      speak: 'a whirlwind city break',
    },
    {
      id: 'eaf6-11',
      front: 'Spójrzmy prawdzie w oczy / nie ukrywajmy (zwrot do czytelnika)',
      back: '**Let us face it / Let’s be honest**',
      hint: 'Buduje bezpośredni kontakt w artykule półformalnym.',
      category: 'zwrot do czytelnika',
      speak: 'Let us face it',
    },
    {
      id: 'eaf6-12',
      front: 'Wyobraź sobie… (otwarcie leada scenką)',
      back: '**Picture… / Imagine waking up to…**',
      hint: 'Natychmiast przenosi czytelnika w konkretną sytuację.',
      category: 'lead',
      speak: 'Picture a quiet Sunday morning',
    },
  ],

  quiz: [
    {
      id: 'eaq6-1',
      q: 'Który z poniższych elementów jest **bezwzględnie obowiązkowy** w artykule publicystycznym na maturze rozszerzonej CKE, a nie występuje w rozprawce?',
      options: [
        'Zwrot grzecznościowy *Dear Sir or Madam*',
        'Tytuł (nagłówek) artykułu',
        'Podpis imieniem i nazwiskiem na dole strony',
        'Sformułowanie *In conclusion* w ostatnim akapicie',
      ],
      correct: 1,
      explanation: 'Artykuł musi zaczynać się od tytułu. Brak tytułu powoduje obniżenie punktacji w kryterium Zgodności z poleceniem (elementy formy).',
      whyWrong: {
        0: 'To element listu formalnego, nie artykułu.',
        2: 'Podpis należy do listu/e-maila, w artykule CKE nie podpisujesz się jak w liście.',
        3: 'Suche *In conclusion* należy do konwencji rozprawki i w artykule brzmi nienaturalnie.',
      },
      examTip: 'Napisz tytuł na samym początku na środku lub od lewej i zostaw pod nim jedną pustą linijkę przed leadem.',
    },
    {
      id: 'eaq6-2',
      q: 'Które otwarcie (lead) najlepiej pasuje do artykułu o uzależnieniu od powiadomień w telefonie?',
      options: [
        'In this essay, I will discuss the advantages and disadvantages of smartphones.',
        'I am writing to complain about the excessive use of mobile phones among teenagers.',
        'How many times have you unlocked your phone today—only to stare blankly at the screen without knowing why?',
        'Nowadays, technology is developing very fast and people use phones a lot.',
      ],
      correct: 2,
      explanation: 'Pytanie retoryczne odwołujące się bezpośrednio do nawyku czytelnika natychmiast buduje napięcie i styl publicystyczny.',
      whyWrong: {
        0: 'To mechaniczny wstęp z rozprawki, niszczący rejestr artykułu.',
        1: 'To otwarcie listu ze skargą (*letter of complaint*).',
        3: 'Ogólnik na poziomie A2/B1 bez wyrazistego haczyka (*hook*).',
      },
      examTip: 'Unikaj zdań typu *„In this article I am going to write about…”* — pokaż temat przez scenkę lub pytanie zamiast go zapowiadać jak konspekt.',
    },
    {
      id: 'eaq6-3',
      q: 'Jakiego rejestru językowego oczekuje CKE w artykule skierowanym do magazynu młodzieżowego lub lokalnej gazety?',
      options: [
        'Wyłącznie sztywnego języka prawniczego bez żadnych pytań do czytelnika',
        'Stylu półformalnego/dziennikarskiego — żywego, bogatego w kolokacje C1, z pytaniami retorycznymi, ale bez wulgaryzmów i skrajnego slangu',
        'Mowy potocznej pełnej skrótów SMS-owych (`u`, `btw`, `omg`)',
        'Wiersza rymowanego',
      ],
      correct: 1,
      explanation: 'Artykuł łączy dojrzałą leksykę B2+/C1 z przystępną, angażującą formą dziennikarską.',
      whyWrong: {
        0: 'Zbyt sztywny styl urzędowy zabija charakter artykułu i obniża ocenę za zgodność z formą.',
        2: 'Slang internetowy i skrótowce są niedopuszczalne na maturze.',
        3: 'Gatunek wymaga prozy publicystycznej.',
      },
      examTip: 'W artykule wolno używać umiarkowanie skrótów typu *it’s* lub *don’t*, ale na maturze PR najbezpieczniej pisać naturalnie w stylu półformalnym (spójnie w całym tekście!).',
    },
    {
      id: 'eaq6-4',
      q: 'Który tytuł najlepiej spełnia wymagania artykułu CKE o nauce języków obcych przez seriale i gry?',
      options: [
        'Article About Learning English With Films and Games',
        'Subtitles and Soundtracks: Can Entertainment Become Your Best Tutor?',
        'The Advantages and Disadvantages of Watching TV Series',
        'Dear Editor: Why Students Should Watch More Films',
      ],
      correct: 1,
      explanation: 'Tytuł B używa aliteracji, dwukropka oraz intrygującego pytania, bez zdradzania gatunku „rozprawki” czy „listu”.',
      whyWrong: {
        0: 'Brzmi jak etykieta folderu, brak inwencji językowej.',
        2: 'To tytuł rozprawki „za i przeciw”, a nie artykułu.',
        3: 'Miesza artykuł z listem do redakcji.',
      },
      examTip: 'Dwukropek (`Temat: Pytanie lub Puenta`) to najprostszy sposób na profesjonalny tytuł w 20 sekund.',
    },
    {
      id: 'eaq6-5',
      q: 'Co oznacza zwrot **skim the surface** w zdaniu: *„Fast-paced tours merely skim the surface of local culture”*?',
      options: [
        'Dogłębnie badają lokalną historię',
        'Dotykają lokalnej kultury jedynie powierzchownie',
        'Zanieczyszczają lokalne wody powierzchniowe',
        'Zastępują lokalnych przewodników',
      ],
      correct: 1,
      explanation: '*Skim the surface* oznacza powierzchowne zetknięcie się z tematem bez wejścia w głąb.',
      whyWrong: {
        0: 'To znaczenie dokładnie odwrotne.',
        2: 'Dosłowne skojarzenie z powierzchnią wody w tym kontekście jest błędne.',
        3: 'Brak związku ze słowem *guides*.',
      },
      examTip: 'Zestawienie par przeciwieństw (*skim the surface* vs *delve deeper*) świetnie podnosi ocenę za zakres słownictwa.',
    },
    {
      id: 'eaq6-6',
      q: 'Które zakończenie jest **błędne gatunkowo** w artykule publicystycznym?',
      options: [
        'So before booking your next trip, ask yourself what kind of memories you truly wish to bring home.',
        'Perhaps it is time we swapped frantic schedules for unhurried curiosity.',
        'I look forward to your prompt reply. Yours sincerely, XYZ.',
        'After all, the richest journeys are measured in moments rather than miles.',
      ],
      correct: 2,
      explanation: 'Formuły *I look forward to your prompt reply* oraz *Yours sincerely* są wyłączną własnością listu formalnego i w artykule stanowią poważny błąd konwencji.',
      whyWrong: {
        0: 'Dobra puenta z pytaniem do odbiorcy.',
        1: 'Naturalna propozycja refleksji końcowej.',
        3: 'Zgrabna maksyma zamykająca artykuł.',
      },
      examTip: 'Nigdy nie mieszaj zakończenia listu (*Yours faithfully / sincerely*) z artykułem ani z rozprawką!',
    },
    {
      id: 'eaq6-7',
      q: 'Jak brzmi poprawny przyimek po przymiotniku **disillusioned** w znaczeniu „rozczarowany czymś”?',
      options: ['disillusioned from', 'disillusioned with', 'disillusioned at', 'disillusioned over to'],
      correct: 1,
      explanation: 'Poprawna kolokacja to `be disillusioned with something / somebody` (rzadziej `by`).',
      whyWrong: {
        0: '`from` nie łączy się z *disillusioned*.',
        2: '`at` jest niepoprawne w tym połączeniu.',
        3: 'Błędne złożenie przyimkowe.',
      },
      examTip: 'Warto zapamiętać trójkę przyimków emocji: *disillusioned WITH*, *obsessed WITH*, *fed up WITH*.',
    },
    {
      id: 'eaq6-8',
      q: 'W jaki sposób najlepiej wpleść w artykuł wymagany w poleceniu element „oceny / opinii autora”?',
      options: [
        'Napisać sucho *„In my opinion, as I said before…”* w każdym zdaniu',
        'Poprzez precyzyjne słownictwo oceniające (*vital, misguided, overdue*), przykłady oraz klamrę z pytaniem lub rekomendacją w ostatnim akapicie',
        'Dodać tabelkę z punktami na końcu artykułu',
        'Zostawić temat bez żadnej oceny autora',
      ],
      correct: 1,
      explanation: 'Dobry publicysta wyraża opinię poprzez dobór języka wartościującego, celne porównania i mocną puentę, zachowując spójną prozę.',
      whyWrong: {
        0: 'Powtarzanie *In my opinion* brzmi mechanicznie.',
        2: 'Tabelki i punkty nie są formą artykułu publicystycznego.',
        3: 'Pominięcie oceny łamie treść polecenia.',
      },
      examTip: 'Zamiast pisać „Uważam, że to ważne”, napisz *„Equally vital is…”* lub *„What makes this shift truly remarkable is…”*.',
    },
  ],

  examTasks: [
    {
      id: 'cke-enga-06-1',
      topicId: 'ean6-1',
      year: 2024,
      source: 'CKE PR • Formuła 2023 (Artykuł — kompozycja i gatunek)',
      title: 'Identyfikacja błędnego elementu gatunkowego w artykule',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uczeń napisał artykuł do szkolnego czasopisma. Poniżej znajdują się 4 elementy jego pracy:\n1. Tytuł: *Silent Classrooms: Why Noise Matters*\n2. Lead: *Have you ever wondered why absolute silence makes some students freeze?*\n3. Rozwinięcie: opis wpływu pracy w parach na pewność siebie.\n4. Zakończenie: *I am looking forward to hearing from you soon. Yours faithfully, Alex.*\n\nWpisz numer elementu (`1`, `2`, `3` lub `4`), który **łamie konwencję artykułu** i powinien zostać zastąpiony puentą.',
      inputLabel: 'Wpisz numer (1–4):',
      placeholder: 'np. 4',
      expectedText: ['4'],
      officialAnswer: '4',
      hint: 'Sprawdź, który fragment pochodzi bezpośrednio z szablonu listu formalnego.',
      solutionSteps: [
        'Elementy 1, 2 i 3 są wzorcowe dla artykułu (tytuł, lead z pytaniem retorycznym, rozwinięcie tematu).',
        'Element `4` zawiera zwroty zamykające list formalny (*looking forward to hearing from you*, *Yours faithfully*), co jest błędem gatunkowym w artykule.',
      ],
      ckeKey: [
        '1 pkt — wskazanie numeru `4`.',
        '0 pkt — wskazanie dowolnego innego numeru.',
      ],
    },
    {
      id: 'cke-enga-06-2',
      topicId: 'ean6-2',
      year: 2025,
      source: 'CKE PR • Formuła 2023 (Artykuł C1 — leksyka i kolokacje)',
      title: 'Uzupełnienie kolokacji dziennikarskiej C1 w leadzie',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij lukę **jednym** słowem w zdaniu z artykułu (kolokacja oznaczająca „nabierać rozpędu / zyskiwać popularność”):\n*„Across Europe, neighbourhood repair cafés have been gaining ______ as citizens rebel against throwaway culture.”*',
      inputLabel: 'Wpisz jedno słowo:',
      placeholder: 'np. momentum',
      expectedText: ['momentum', 'popularity', 'ground', 'traction'],
      officialAnswer: 'momentum',
      hint: 'Szukasz rzeczownika zaczynającego się na `m` w stałej kolokacji `gain ______`.',
      solutionSteps: [
        'Czasownik `gain` tworzy na poziomie C1 wyrazistą kolokację `gain momentum` (nabierać rozpędu/siły).',
        'Akceptowane synonimy w tym kontekście to także `traction`, `ground` lub `popularity`.',
      ],
      ckeKey: [
        '1 pkt — wpisanie `momentum` (lub `traction` / `ground` / `popularity`).',
        '0 pkt — słowo nielicujące z kolokacją.',
      ],
    },
    {
      id: 'cke-enga-06-3',
      topicId: 'ean6-3',
      year: 2026,
      source: 'CKE PR • Formuła 2023 (Artykuł — rekcja przymiotnika)',
      title: 'Poprawny przyimek w leksyce publicystycznej',
      maxPoints: 1,
      difficulty: 'wysoki',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Wpisz brakujący **przyimek** (1 słowo) w zdaniu z artykułu:\n*„Many young readers have grown disillusioned ______ sensationalist headlines that promise breakthroughs yet deliver clickbait.”*',
      inputLabel: 'Wpisz jeden przyimek:',
      placeholder: 'np. with',
      expectedText: ['with', 'by'],
      officialAnswer: 'with',
      hint: 'Zastanów się, jaki przyimek stoi po przymiotnikach stanu rozczarowania (*disappointed / fed up / disillusioned ______*).',
      solutionSteps: [
        'Przymiotnik *disillusioned* wymaga standardowo przyimka `with` (rzadziej `by` w znaczeniu sprawcy).',
        'Wpisujemy `with`.',
      ],
      ckeKey: [
        '1 pkt — wpisanie `with` (lub `by`).',
        '0 pkt — wpisanie `of`, `from` lub `at`.',
      ],
    },
  ],

  exam: {
    title: 'SPRAWDZIAN DZIAŁU 6: Artykuł Publicystyczny CKE PR',
    tabLabel: 'Sprawdzian',
    badge: 'SPRAWDZIAN NA CZAS • 5 ZADAŃ / 15 MIN',
    description:
      'Sprawdź znajomość zasad tworzenia tytułów, angażujących leadów, rejestru półformalnego/dziennikarskiego oraz puent w artykule maturalnym PR.',
    headerHint: 'Czas: 15 minut • 5 zadań CKE PR (cel: min. 4/5 pkt).',
    timeLimitMin: 15,
    tasks: [
      {
        id: 'ex-enga-06-1',
        title: 'Obowiązkowa struktura artykułu',
        maxPoints: 1,
        prompt:
          'Co odróżnia kompozycję artykułu publicystycznego od rozprawki już na pierwszy rzut oka na stronie arkusza?',
        options: [
          'Artykuł musi zawierać chwytliwy tytuł u góry tekstu.',
          'Artykuł musi być napisany w jednym bloku bez akapitów.',
          'Artykuł musi zaczynać się od daty i adresu nadawcy.',
          'Artykuł nie może mieć więcej niż 100 słów.',
        ],
        correct: 0,
        officialAnswer: 'A — Obowiązkowy tytuł u góry tekstu',
        shortExplanation:
          'W artykule CKE tytuł jest obligatoryjnym elementem formy i jego brak skutkuje utratą punktów.',
      },
      {
        id: 'ex-enga-06-2',
        title: 'Wybór najlepszego leada',
        maxPoints: 1,
        prompt:
          'Który początek artykułu o pracy wolontariuszy w schroniskach dla zwierząt najskuteczniej wciąga czytelnika?',
        options: [
          'In this article, I will explain what volunteers do in animal shelters.',
          'Picture fifty wagging tails greeting you at seven in the morning—before you have even had your coffee.',
          'First of all, volunteering has both advantages and disadvantages.',
          'To whom it may concern, animal shelters need help.',
        ],
        correct: 1,
        officialAnswer: 'B — Obrazowa scenka wciągająca czytelnika (*Picture fifty wagging tails...*)',
        shortExplanation:
          'Lead obrazowy buduje klimat i oddziałuje na wyobraźnię czytelnika już w pierwszym zdaniu.',
      },
      {
        id: 'ex-enga-06-3',
        title: 'Rozróżnianie rejestru artykułu i listu',
        maxPoints: 1,
        prompt:
          'Który zwrot pasuje do artykułu, a NIE powinien znaleźć się w liście urzędowym z żądaniem zwrotu kosztów?',
        options: [
          'I am writing to request a full refund.',
          'Let us face it—most of us have fallen for a shiny bargain at least once.',
          'Should the matter remain unresolved, I will contact the Ombudsman.',
          'I look forward to your prompt response.',
        ],
        correct: 1,
        officialAnswer: 'B — Let us face it—most of us have fallen for a shiny bargain...',
        shortExplanation:
          'Zwrot *Let us face it* i pierwsza osoba liczby mnogiej (*most of us*) budują relację wspólnoty typową dla artykułu.',
      },
      {
        id: 'ex-enga-06-4',
        title: 'Idiom dziennikarski C1',
        maxPoints: 1,
        prompt:
          'Uzupełnij brakujące słowo w idiomie oznaczającym „natknąć się przypadkiem” (*______ upon a quiet café*):',
        expectedText: ['stumble', 'come', 'chanced', 'chance'],
        officialAnswer: 'stumble',
        shortExplanation:
          'Czasownik *stumble upon* (natknąć się przypadkiem) jest niezwykle naturalnym i barwnym środkiem C1 w opisach i artykułach.',
      },
      {
        id: 'ex-enga-06-5',
        title: 'Zakończenie artykułu (Puenta)',
        maxPoints: 1,
        prompt:
          'Które zdanie najlepiej zamyka artykuł o cyfrowym detoksie w weekendy?',
        options: [
          'In conclusion, smartphones have more pros than cons.',
          'Yours sincerely, Jan Kowalski.',
          'So this Saturday, why not leave the charger in the drawer and rediscover what boredom actually feels like?',
          'To sum up, I have written two paragraphs about phones.',
        ],
        correct: 2,
        officialAnswer: 'C — Zaproszenie do działania i refleksji w formie pytania retorycznego',
        shortExplanation:
          'Puenta C domyka temat lekkim wezwaniem do czytelnika, zachowując spójny ton publicystyczny.',
      },
    ],
  },
};
