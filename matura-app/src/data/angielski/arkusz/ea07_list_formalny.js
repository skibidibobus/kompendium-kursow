export const ea07ListFormalny = {
  id: 'enga-07',
  displayNum: 7,
  code: 'DZIAŁ 7',
  title: 'List Formalny (Formal Letter / Email CKE PR)',
  subtitle:
    'List do redakcji, skarga, podanie lub propozycja: reguły zwrotów początkowych i końcowych, absolutny zakaz skrótów, rejestr C1 oraz pełny wzorzec listu.',
  duration: '4–5 h',
  xp: 250,

  notes: [
    {
      id: 'ean7-1',
      title: 'Konwencja Listu Formalnego: Zwroty, Układ i Zakaz Skrótów',
      badge: 'Konwencja CKE',
      intro:
        'List formalny (*Formal Letter / Email*) pojawia się na maturze rozszerzonej jako list do redakcji (*letter to the editor*), list z opinią/propozycją do władz, zażalenie (*letter of complaint*) lub list motywacyjny (*letter of application*). W każdym z nich obowiązuje **ściśle formalny rejestr C1** i żelazne reguły etykiety korespondencji.',
      blocks: [
        {
          type: 'table',
          title: 'Złota tabela zwrotów grzecznościowych (Salutation → Sign-off)',
          headers: ['Typ odbiorcy', 'Zwrot początkowy', 'Obowiązkowe zakończenie', 'Kiedy stosować?'],
          rows: [
            [
              'Nieznany odbiorca (bez nazwiska)',
              '`Dear Sir or Madam,`',
              '`Yours faithfully,`',
              'Skarga do firmy, zapytanie do instytucji, podanie bez podanego nazwiska rekrutera.',
            ],
            [
              'Znane nazwisko odbiorcy',
              '`Dear Mr Brown,` / `Dear Ms Novak,`',
              '`Yours sincerely,`',
              'Gdy w poleceniu podano imię i nazwisko adresata (np. dyrektor, koordynator).',
            ],
            [
              'Redakcja gazety / portalu',
              '`Dear Editor,` (lub `Dear Sir or Madam,`)',
              '`Yours faithfully,` (albo `Yours sincerely,`)',
              'List do redakcji w odpowiedzi na artykuł lub debatę społeczną.',
            ],
          ],
        },
        {
          type: 'prose',
          heading: '4 żelazne zasady stylu formalnego C1 w liście CKE PR',
          paragraphs: [
            '1. **ZERO skrótów (*contractions*)**: w liście formalnym nigdy nie pisz *don’t, isn’t, I’m, won’t, can’t* — rozwijaj każdą formę do *do not, is not, I am, will not, cannot*. Jedno zapomniane *I’m* nie przekreśli pracy, ale systematyczne skróty obniżają punktację za zgodność z formą i rejestrem.',
            '2. **Cel listu w pierwszym zdaniu**: pierwsze zdanie akapitu otwierającego musi wprost informować, po co piszesz (*I am writing to express my strong concern regarding…*, *I am writing in response to your article entitled…*, *I am writing to apply for the position of…*).',
            '3. **Grzeczna stanowczość zamiast agresji**: nawet w ostrym zażaleniu (*letter of complaint*) nie używaj wykrzykników (`!`), wielkich liter ani obelg! Emocje zastępujesz językiem formalnym: *deeply dissatisfied*, *fell short of expectations*, *unacceptable standard*, *request prompt rectification*.',
            '4. **Oczekiwanie reakcji przed podpisem**: w akapicie zamykającym wyraź oczekiwanie na odpowiedź lub działanie (*I trust this matter will be given urgent attention*, *I look forward to receiving your prompt response*) i zamknij parą `Yours faithfully / sincerely` + podpis (w zadaniu maturalnym nie wpisuj prawdziwych danych — użyj neutralnego *XYZ* lub imienia i nazwiska fikcyjnego, jeśli polecenie prosi o podpis).',
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: Podwójne `Yours` i mylenie `faithfully` z `sincerely`',
          items: [
            'Najprostsza zasada pamięciowa na świecie: **Sir/Madam** (nieznane nazwisko) → **faithfully**; **Nazwisko** (`Mr Smith`) → **sincerely**. W jednej parze literka **S** występuje zawsze tylko raz (**S**ir → faith**f**ully; **M**r Smith → **s**incerely)!',
            'Po wyrażeniu `I look forward to` czasownik ZAWSZE przyjmuje formę `-ing` (*I look forward to hearing from you / receiving your reply*), **nigdy** *to hear*!',
          ],
        },
      ],
    },
    {
      id: 'ean7-2',
      title: 'Pełny wzorzec Listu Formalnego (Do Redakcji / Propozycja) na poziomie C1',
      badge: 'Wzorzec C1 (219 słów)',
      intro:
        'Przeanalizuj wzorcowy list do redakcji na typowy temat CKE: *W lokalnej gazecie ukazał się artykuł postulujący zamknięcie małej miejskiej biblioteki w celu oszczędności budżetowych. Napisz list do redakcji, w którym wyrazisz swój sprzeciw wobec tego pomysłu (podając argumenty społeczne) oraz zaproponujesz alternatywne rozwiązanie finansowe.*',
      blocks: [
        {
          type: 'quote',
          label: 'Model C1 Formal Letter to the Editor (219 słów • 13/13 pkt)',
          text: `Dear Editor,

I am writing in response to the article published in last week’s issue proposing the closure of our municipal library as a cost-cutting measure. While I appreciate the need for fiscal prudence, I feel compelled to voice my strong opposition to a decision that would severely impoverish local community life.

Far from being an outdated relic, the library serves as an indispensable social hub for residents of all generations. For elderly citizens living alone, it provides a welcoming space for social interaction and digital literacy workshops, while for students from overcrowded households, it guarantees a quiet environment conducive to studying. Should the council proceed with the closure, the resulting social isolation and diminished educational support would far outweigh any modest budgetary savings.

Rather than shutting the facility entirely, I would urge local authorities to explore sustainable revenue alternatives. Part of the ground floor could be leased to an independent café, generating steady rental income while attracting new visitors. Additionally, extending evening hours twice a week for paid language courses or author talks could offset maintenance costs without depriving citizens of free access to books.

I trust that the city council will reconsider this short-sighted proposal and consult residents before taking irreversible action. I look forward to seeing this vital debate continued in your publication.

Yours faithfully,
XYZ`,
          analysis:
            'Analiza klucza CKE: (1) Poprawny nagłówek `Dear Editor,` i spójne zamknięcie `Yours faithfully, XYZ`. (2) Cel listu podany w pierwszym zdaniu (*I am writing in response to...*). (3) Realizacja obu wymagań polecenia: sprzeciw z argumentacją społeczną (akapit 2: seniorzy + młodzież ucząca się) oraz konkretne propozycje finansowe (akapit 3: wynajem części parteru na kawiarnię + płatne kursy/spotkania wieczorami). (4) Struktury C1: inwersja warunkowa II trybu (`Should the council proceed...`), `Far from being...`, `conducive to studying`, zero skrótów, 219 słów.',
        },
      ],
    },
    {
      id: 'ean7-3',
      title: 'Bank zwrotów C1 dla 4 odmian listu formalnego',
      badge: 'Bank C1 • Korespondencja',
      intro:
        'Każda z czterech odmian listu formalnego (do redakcji, skarga, podanie, propozycja) ma własny zestaw precyzyjnych zwrotów otwierających i zamykających, które natychmiast sygnalizują egzaminatorowi pełną kontrolę nad gatunkiem.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'List do redakcji (Letter to the Editor)',
              desc: 'Wyrażenie poparcia lub sprzeciwu wobec opublikowanego artykułu/debaty.',
              details: {
                summary: 'Odwołaj się do konkretnego tytułu lub daty publikacji i zajmij jasne stanowisko.',
                bullets: [
                  '*I am writing with reference to the article entitled „…”, published on…*',
                  '*I feel compelled to voice my strong support for / opposition to…*',
                  '*I hope my perspective will contribute to this timely debate.*',
                ],
                essayUse: 'W liście do redakcji możesz zgrabnie łączyć argumentację z propozycją zmian.',
              },
            },
            {
              term: 'Skarga / Zażalenie (Letter of Complaint)',
              desc: 'Zasygnalizowanie problemu, opis uchybień i stanowcze żądanie rekompensaty.',
              details: {
                summary: 'Zachowaj chłód i precyzję faktów — im bardziej opanowany ton, tym wyższy rejestr C1.',
                bullets: [
                  '*I am writing to express my profound dissatisfaction with…*',
                  '*To make matters worse, the service fell far short of the standards advertised.*',
                  '*I therefore expect a full refund / prompt rectification within fourteen days.*',
                ],
                essayUse: 'Na końcu dodaj stanowcze ostrzeżenie formalne: *Should this issue remain unresolved, I will be forced to escalate the matter.*',
              },
            },
            {
              term: 'Podanie / List motywacyjny (Application)',
              desc: 'Aplikacja na kurs, staż, stypendium lub stanowisko.',
              details: {
                summary: 'Łącz kwalifikacje z konkretną korzyścią dla pracodawcy/uczelni.',
                bullets: [
                  '*I am writing to apply for the position of…, as advertised on…*',
                  '*Having completed a three-month internship at…, I have honed my skills in…*',
                  '*I would welcome the opportunity to discuss my application in greater detail.*',
                ],
                essayUse: 'Uważaj na czasowniki: *I enclose / attach my CV*, a nie *I send you my CV*.',
              },
            },
            {
              term: 'Propozycja / Petycja (Proposal / Request)',
              desc: 'Przedstawienie projektu lub wniosku do dyrekcji, urzędu bądź organizatora.',
              details: {
                summary: 'Używaj uprzejmych trybów przypuszczających i struktur sugerujących (*I would urge…*, *It would be advisable…*).',
                bullets: [
                  '*I am writing to put forward a proposal regarding…*',
                  '*A viable solution would be to… / Were this initiative implemented, it would…*',
                  '*I trust my suggestions will receive due consideration.*',
                ],
                essayUse: 'Inwersja w II trybie warunkowym (*Were this implemented…*) świetnie brzmi w listach z propozycjami.',
              },
            },
          ],
        },
        {
          type: 'table',
          title: 'Upgrade rejestru: zamiana wyrażeń potocznych na formalne w liście',
          headers: ['Forma zbyt potoczna', 'Wersja formalna C1', 'Kontekst użycia'],
          rows: [
            ['`I want to tell you about…`', '`I am writing to bring to your attention…`', 'Zgłoszenie problemu / skarga'],
            ['`It was really bad.`', '`It fell far short of expectations.`', 'Ocena produktu lub usługi'],
            ['`Please answer quickly.`', '`I look forward to your prompt response.`', 'Zakończenie listu'],
            ['`I think you should change…`', '`I would urge the board to reconsider…`', 'List do redakcji / propozycja'],
            ['`Thanks for reading.`', '`Thank you in advance for your time and consideration.`', 'Podanie / prośba'],
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'eaf7-1',
      front: 'Zakończenie listu rozpoczętego od `Dear Sir or Madam,`',
      back: '**Yours faithfully,**',
      hint: 'Nieznane nazwisko → *faithfully* (brak litery `s` z nazwiska).',
      category: 'etykieta listu',
      speak: 'Yours faithfully',
    },
    {
      id: 'eaf7-2',
      front: 'Zakończenie listu rozpoczętego od `Dear Mr Adams,`',
      back: '**Yours sincerely,**',
      hint: 'Znane nazwisko → *sincerely*.',
      category: 'etykieta listu',
      speak: 'Yours sincerely',
    },
    {
      id: 'eaf7-3',
      front: 'Czuję się zobowiązany zabrać głos / wyrazić sprzeciw wobec…',
      back: '**I feel compelled to voice my strong opposition to…**',
      hint: 'Wyrazisty, formalny zwrot do listu do redakcji.',
      category: 'list do redakcji',
      speak: 'I feel compelled to voice my strong opposition to',
    },
    {
      id: 'eaf7-4',
      front: 'Znacznie nie spełniać oczekiwań (w liście ze skargą)',
      back: '**fall far short of expectations**',
      hint: 'Formalna alternatywa dla *was very disappointing*.',
      category: 'skarga C1',
      speak: 'fall far short of expectations',
    },
    {
      id: 'eaf7-5',
      front: 'Zwrócić czyjąś uwagę na coś (formalne otwarcie listu)',
      back: '**bring something to somebody’s attention**',
      hint: 'Np. *I am writing to bring to your attention a serious oversight.*',
      category: 'list formalny',
      speak: 'bring to your attention',
    },
    {
      id: 'eaf7-6',
      front: 'Sprzyjający czemuś (np. środowisko sprzyjające nauce)',
      back: '**conducive to + rzeczownik/-ing**',
      hint: 'Uwaga: przyimek `to` + `-ing` (*conducive to studying*)!',
      category: 'leksyka C1',
      speak: 'conducive to studying',
    },
    {
      id: 'eaf7-7',
      front: 'Wydoskonalić swoje umiejętności w… (do listu motywacyjnego)',
      back: '**hone one’s skills in…**',
      hint: 'Lepsze i precyzyjniejsze niż *make my skills better*.',
      category: 'podanie C1',
      speak: 'hone my skills in',
    },
    {
      id: 'eaf7-8',
      front: 'Złożyć propozycję / przedstawić pomysł (np. władzom)',
      back: '**put forward a proposal**',
      hint: 'W połączeniu z *regarding* lub *concerning*.',
      category: 'propozycja C1',
      speak: 'put forward a proposal',
    },
    {
      id: 'eaf7-9',
      front: 'Gdyby rada zdecydowała się… (inwersja I/II trybu do listu)',
      back: '**Should the council proceed with…**',
      hint: 'Uprzejma i zaawansowana składniowo forma warunku bez `if`.',
      category: 'składnia C1',
      speak: 'Should the council proceed with',
    },
    {
      id: 'eaf7-10',
      front: 'Zrekompensować / zrównoważyć koszty',
      back: '**offset costs** (np. *offset maintenance costs*)',
      hint: 'Bardzo użyteczny czasownik C1 w propozycjach budżetowych.',
      category: 'leksyka C1',
      speak: 'offset maintenance costs',
    },
    {
      id: 'eaf7-11',
      front: 'Z niecierpliwością czekam na Państwa szybką odpowiedź',
      back: '**I look forward to receiving your prompt response.**',
      hint: 'Zawsze forma `-ing` po `look forward to`!',
      category: 'zakończenie listu',
      speak: 'I look forward to receiving your prompt response',
    },
    {
      id: 'eaf7-12',
      front: 'Wierzę, że sprawa zostanie należycie rozpatrzona',
      back: '**I trust this matter will receive due consideration.**',
      hint: 'Eleganckie zamknięcie petycji, propozycji i zażalenia.',
      category: 'zakończenie listu',
      speak: 'receive due consideration',
    },
  ],

  quiz: [
    {
      id: 'eaq7-1',
      q: 'Rozpoczynasz list formalny zwrotem **Dear Ms Jenkins,**. Jakie zakończenie musisz umieścić przed podpisem?',
      options: [
        'Yours faithfully,',
        'Yours sincerely,',
        'Best regards, buddy,',
        'Love,',
      ],
      correct: 1,
      explanation: 'Gdy znasz nazwisko adresata (`Dear Ms Jenkins`), jedynym standardowym zakończeniem formalnym jest `Yours sincerely,`.',
      whyWrong: {
        0: '`Yours faithfully` stosuje się wyłącznie wtedy, gdy nie znasz nazwiska odbiorcy (`Dear Sir or Madam`).',
        2: 'Słowo *buddy* jest skrajnie potoczne i niszczy rejestr listu.',
        3: '*Love* to zwrot do rodziny lub bliskich przyjaciół.',
      },
      examTip: 'Sprawdź tę parę jako pierwszą rzecz podczas korekty listu: `Sir/Madam ↔ faithfully`, `Mr/Ms Nazwisko ↔ sincerely`.',
    },
    {
      id: 'eaq7-2',
      q: 'Które zdanie na zakończenie listu formalnego jest **poprawne gramatycznie**?',
      options: [
        'I look forward to hear from you soon.',
        'I am looking forward to receive your reply.',
        'I look forward to hearing from you at your earliest convenience.',
        'I look forward for your answer.',
      ],
      correct: 2,
      explanation: 'W konstrukcji `look forward to` słowo `to` jest przyimkiem, dlatego po nim występuje rzeczownik lub czasownik z końcówką `-ing` (*hearing*).',
      whyWrong: {
        0: 'Błędny bezokolicznik *hear* po przyimku `to`.',
        1: 'Błędny bezokolicznik *receive* po przyimku `to`.',
        3: 'Błędny przyimek `for` zamiast `to`.',
      },
      examTip: 'To jeden z najczęściej sprawdzanych detali gramatycznych na maturze — i w Use of English, i w liście.',
    },
    {
      id: 'eaq7-3',
      q: 'Dlaczego w liście ze skargą (*letter of complaint*) na uszkodzony sprzęt nie należy używać zdań takich jak *„Your company is terrible and you cheated me!”*?',
      options: [
        'Ponieważ list formalny wymaga rzeczowego, opanowanego i uprzejmie stanowczego rejestru (np. *profoundly dissatisfied*, *fell short of expectations*)',
        'Ponieważ słowo *company* nie istnieje w brytyjskim angielskim',
        'Ponieważ skarga może mieć tylko jeden akapit',
        'Ponieważ w liście formalnym nie wolno prosić o zwrot pieniędzy',
      ],
      correct: 0,
      explanation: 'Agresywny ton łamie normy korespondencji oficjalnej i obniża punkty za formę oraz rejestr.',
      whyWrong: {
        1: 'Słowo *company* jest poprawne.',
        2: 'Skarga powinna mieć wyraźny podział na 4 akapity (cel, opis problemu, konsekwencje/oczekiwania, zakończenie).',
        3: 'Wysłanie roszczenia (*request a full refund*) jest wręcz celem skargi — chodzi wyłącznie o formalną formę językową.',
      },
      examTip: 'Zamiast wykrzykników używaj mocnych, lecz eleganckich przysłówków i przymiotników: *utterly unacceptable*, *deeply disappointing*, *prompt rectification*.',
    },
    {
      id: 'eaq7-4',
      q: 'W liście formalnym uczeń zapisał: *„I’m writing because I’d like to apply for the scholarship, and I don’t want to miss the deadline.”* Ile skrótów musi rozwinąć, aby uzyskać czysty rejestr formalny?',
      options: ['0', '1', '2', '3'],
      correct: 3,
      explanation: 'W zdaniu występują dokładnie 3 skróty (`I’m` → `I am`, `I’d` → `I would`, `don’t` → `do not`), które w rejestrze formalnym należy zapisać w pełnej formie.',
      whyWrong: {
        0: 'Wszystkie trzy formy ze znakami apostrofu to skróty.',
        1: 'Pominięto dwa pozostałe skróty.',
        2: 'Pominięto jeden ze skrótów.',
      },
      examTip: 'Zwracaj uwagę na *cannot* — pełna forma zapisywana jest **łącznie** jako jedno słowo (`cannot`, nie `can not`).',
    },
    {
      id: 'eaq7-5',
      q: 'Jak najlepiej zacząć pierwszy akapit listu motywacyjnego (*letter of application*)?',
      options: [
        'Hi! How are you? I need a summer job.',
        'I am writing to apply for the position of Junior Research Assistant, as advertised on your university portal.',
        'In this essay, I would like to discuss my advantages and disadvantages.',
        'To whom it may concern, I think I am super smart.',
      ],
      correct: 1,
      explanation: 'Podaje od razu cel listu, dokładną nazwę stanowiska oraz źródło ogłoszenia w nienagannym stylu formalnym.',
      whyWrong: {
        0: 'Styl nieformalny do kolegi.',
        2: 'Mylenie listu motywacyjnego z rozprawką.',
        3: 'Kolokwialne *super smart* i brak wskazania stanowiska.',
      },
      examTip: 'Pierwsze zdanie listu formalnego ma odpowiadać wprost na pytanie: *„Po co piszę?”*.',
    },
    {
      id: 'eaq7-6',
      q: 'W zdaniu z listu: *„Should the municipality decide to close the clinic, elderly residents will suffer most.”* jaką strukturę zastosowano na początku zdania?',
      options: [
        'Błędne pytanie w środku zdania',
        'Formalną inwersję I trybu warunkowego (zastępującą *If the municipality decides…*)',
        'Czas Past Simple',
        'Mowę zależną',
      ],
      correct: 1,
      explanation: '`Should + podmiot + bezokolicznik` to elegancka, formalna alternatywa dla `If` w I trybie warunkowym.',
      whyWrong: {
        0: 'To zdanie warunkowe, nie pytanie.',
        2: 'Występuje bezokolicznik `decide`, nie forma przeszła.',
        3: 'Zdanie nie relacjonuje cudzej wypowiedzi.',
      },
      examTip: 'Użyj `Should + S + V1` w swoim liście formalnym — to szybki i bezpieczny sposób na punkt za zaawansowaną składnię C1.',
    },
    {
      id: 'eaq7-7',
      q: 'Który przyimek uzupełnia wyrażenie formalne **conducive ______** („sprzyjający czemuś”)?',
      options: ['for', 'to', 'with', 'about'],
      correct: 1,
      explanation: 'Przymiotnik *conducive* zawsze łączy się z przyimkiem `to` (np. *an atmosphere conducive to learning*).',
      whyWrong: {
        0: '`for` jest błędną kalką z polskiego („sprzyjający dla”).',
        2: '`with` nie występuje po *conducive*.',
        3: '`about` nie łączy się z *conducive*.',
      },
      examTip: 'Po `conducive to` wstawiasz rzeczownik lub `-ing` (*conducive to concentration / studying*).',
    },
    {
      id: 'eaq7-8',
      q: 'Jak należy podpisać list formalny na maturze CKE, jeśli polecenie nie narzuca konkretnego imienia?',
      options: [
        'Podać własne prawdziwe imię, nazwisko, PESEL i adres domowy',
        'Zastosować neutralny podpis `XYZ` (lub fikcyjne imię i nazwisko, zgodnie z poleceniem w arkuszu)',
        'Zostawić tylko znak zapytania',
        'Nie pisać ani zwrotu końcowego, ani podpisu',
      ],
      correct: 1,
      explanation: 'Arkusze maturalne są kodowane — na końcu listu wpisuje się neutralne `XYZ` (lub imię wskazane w treści zadania), bez własnych danych osobowych.',
      whyWrong: {
        0: 'Ujawnianie danych osobowych w arkuszu maturalnym jest zabronione.',
        2: 'Znak zapytania jest niestosowny.',
        3: 'Brak zamknięcia i podpisu w liście powoduje utratę punktów za elementy formy.',
      },
      examTip: 'Zawsze zostaw pod `Yours faithfully,` jedną linijkę na wyraźne `XYZ`.',
    },
  ],

  examTasks: [
    {
      id: 'cke-enga-07-1',
      topicId: 'ean7-1',
      year: 2024,
      source: 'CKE PR • Formuła 2023 (List formalny — etykieta)',
      title: 'Dobór zakończenia listu do nagłówka Dear Sir or Madam',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'List formalny z zażaleniem do linii lotniczych rozpoczyna się od zwrotu `Dear Sir or Madam,`. Wpisz poprawną dwuwyrazową formułę grzecznościową bezpośrednio przed podpisem `XYZ` (z wielką literą na początku):',
      inputLabel: 'Wpisz 2 słowa:',
      placeholder: 'np. Yours faithfully',
      expectedText: ['Yours faithfully', 'Yours faithfully,'],
      officialAnswer: 'Yours faithfully',
      hint: 'Kiedy nie znasz nazwiska odbiorcy (`Dear Sir or Madam`), używasz formy z literą `f`.',
      solutionSteps: [
        'Zwrot `Dear Sir or Madam` oznacza brak znajomości nazwiska adresata.',
        'Zgodnie z konwencją korespondencji brytyjskiej i kluczem CKE paruje się z nim wyłącznie `Yours faithfully`.',
      ],
      ckeKey: [
        '1 pkt — wpisanie `Yours faithfully`.',
        '0 pkt — wpisanie `Yours sincerely` (błąd parowania) lub zwrotów nieformalnych (`Best wishes`).',
      ],
    },
    {
      id: 'cke-enga-07-2',
      topicId: 'ean7-2',
      year: 2025,
      source: 'CKE PR • Formuła 2023 (List formalny — inwersja warunkowa)',
      title: 'Zastosowanie inwersji warunkowej Should w liście ze skargą',
      maxPoints: 1,
      difficulty: 'wysoki',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przekształć początek zdania na formalną inwersję I trybu warunkowego (wpisz **1 słowo**):\n*„If I do not receive a refund within two weeks, I will contact the consumer watchdog.”*\n→ *„______ I not receive a refund within two weeks, I will contact the consumer watchdog.”*',
      inputLabel: 'Wpisz jedno słowo:',
      placeholder: 'np. Should',
      expectedText: ['Should'],
      officialAnswer: 'Should',
      hint: 'Zwróć uwagę na bezokolicznik `receive` oraz położenie przeczenia `not` za podmiotem `I` — jaka konstrukcja bez `if` zastępuje warunek formalny?',
      solutionSteps: [
        'W formalnej korespondencji warunek przyszły typu `If I do not receive…` zastępujemy inwersją `Should + podmiot + (not) + bezokolicznik`.',
        'Otrzymujemy `Should I not receive…` — wpisujemy `Should`.',
      ],
      ckeKey: [
        '1 pkt — wpisanie `Should`.',
        '0 pkt — wpisanie `If` (niegramatyczne w tym szyku) lub `Were` (wymagałoby `to receive`).',
      ],
    },
    {
      id: 'cke-enga-07-3',
      topicId: 'ean7-3',
      year: 2026,
      source: 'CKE PR • Formuła 2023 (List motywacyjny — składnia C1)',
      title: 'Poprawna forma po zwrocie końcowym look forward to',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij lukę właściwą formą czasownika `ATTEND`: *„I look forward to ______ an interview at your earliest convenience.”*',
      inputLabel: 'Wpisz formę czasownika:',
      placeholder: 'np. attending',
      expectedText: ['attending'],
      officialAnswer: 'attending',
      hint: 'Po przyimku `to` w wyrażeniu `look forward to` nie stawiamy gołego bezokolicznika.',
      solutionSteps: [
        'Wyrażenie `look forward to` wymaga rzeczownika lub formy gerund (`-ing`).',
        'Poprawna odpowiedź to `attending`.',
      ],
      ckeKey: [
        '1 pkt — wpisanie `attending`.',
        '0 pkt — wpisanie `attend`.',
      ],
    },
  ],

  exam: {
    title: 'SPRAWDZIAN DZIAŁU 7: List Formalny CKE PR',
    tabLabel: 'Sprawdzian',
    badge: 'SPRAWDZIAN NA CZAS • 5 ZADAŃ / 15 MIN',
    description:
      'Sprawdź znajomość zasad korespondencji formalnej CKE PR: dopasowania nagłówków i zakończeń, rejestru bez skrótów, słownictwa C1 i inwersji warunkowej.',
    headerHint: 'Czas: 15 minut • 5 zadań CKE PR (cel: min. 4/5 pkt).',
    timeLimitMin: 15,
    tasks: [
      {
        id: 'ex-enga-07-1',
        title: 'Zgodność nagłówka i zakończenia listu',
        maxPoints: 1,
        prompt:
          'Która para zwrotów początkowego i końcowego jest w 100% poprawna w liście formalnym?',
        options: [
          'Dear Sir or Madam, ... Yours sincerely,',
          'Dear Mr Kowalski, ... Yours faithfully,',
          'Dear Ms Patel, ... Yours sincerely,',
          'Hello Editor, ... Yours faithfully,',
        ],
        correct: 2,
        officialAnswer: 'C — Dear Ms Patel, ... Yours sincerely,',
        shortExplanation:
          'Znane nazwisko (`Dear Ms Patel`) zawsze wymaga `Yours sincerely`, a `Dear Sir or Madam` wymaga `Yours faithfully`.',
      },
      {
        id: 'ex-enga-07-2',
        title: 'Poprawny zapis przeczenia bez skrótu',
        maxPoints: 1,
        prompt:
          'Jak należy zapisać pełną formę skrótu `can’t` w liście formalnym (1 wyraz)?',
        expectedText: ['cannot'],
        officialAnswer: 'cannot',
        shortExplanation:
          'W języku angielskim formalna, standardowa pełna forma od `can’t` to jedno słowo `cannot`.',
      },
      {
        id: 'ex-enga-07-3',
        title: 'Składnia przymiotnika conducive',
        maxPoints: 1,
        prompt:
          'Uzupełnij brakujący przyimek i formę czasownika `WORK`: *„Open-plan offices are rarely conducive ______ efficiently.”*',
        options: ['for work', 'to working', 'at working', 'with work'],
        correct: 1,
        officialAnswer: 'B — to working',
        shortExplanation:
          '*Conducive* łączy się z przyimkiem `to`, po którym czasownik przyjmuje formę `-ing` (`to working`).',
      },
      {
        id: 'ex-enga-07-4',
        title: 'Ton w liście ze skargą',
        maxPoints: 1,
        prompt:
          'Które zdanie najlepiej wyraża niezadowolenie w formalnym liście z reklamacją do hotelu?',
        options: [
          'Your hotel was a total disaster and I am super angry!',
          'I am writing to express my profound dissatisfaction with the standard of accommodation provided during my stay.',
          'Why did you give me such a dirty room?! Fix it now!',
          'The room wasn’t nice at all, honestly.',
        ],
        correct: 1,
        officialAnswer: 'B — I am writing to express my profound dissatisfaction...',
        shortExplanation:
          'Zdanie B ma czysty rejestr C1, brak skrótów i rzeczowe wskazanie przedmiotu reklamacji.',
      },
      {
        id: 'ex-enga-07-5',
        title: 'Czasownik w liście motywacyjnym',
        maxPoints: 1,
        prompt:
          'Wpisz angielski czasownik (bezokolicznik na `o`), który w propozycji budżetowej oznacza „zrekompensować / zrównoważyć koszty” (*______ maintenance costs*):',
        expectedText: ['offset'],
        officialAnswer: 'offset',
        shortExplanation:
          '`offset costs` to bardzo precyzyjna kolokacja formalna na poziomie C1.',
      },
    ],
  },
};
