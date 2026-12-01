export const ev01Czlowiek = {
  id: 'engv-01',
  displayNum: 1,
  code: 'DZIAŁ 1',
  title: 'Człowiek: osobowość, wygląd, emocje, wartości i etapy życia',
  subtitle:
    'Precyzyjne słownictwo B2+/C1 do opisu charakteru, stanów psychicznych, dylematów moralnych, tożsamości i przemian pokoleniowych w zadaniach maturalnych CKE PR.',
  duration: '3–4 h',
  xp: 220,

  notes: [
    {
      id: 'evn1-1',
      title: 'Słownictwo rdzeniowe B2+/C1: osobowość, emocje i wartości',
      badge: 'Słownictwo C1',
      intro:
        'Na poziomie rozszerzonym zwykłe przymiotniki typu **nice**, **angry** czy **sad** nie gwarantują wysokiego wyniku w kryterium zakresu środków językowych (0–3 pkt w rozprawce i artykule). Poniżej znajdziesz zniuansowaną leksykę psychologiczną i aksjologiczną oraz precyzyjne określenia wyglądu i etapów życia.',
      blocks: [
        {
          type: 'prose',
          heading: 'Od ogólników B1 do precyzji C1 w opisie człowieka',
          paragraphs: [
            'W zadaniach CKE (zarówno w czytaniu ze zrozumieniem, jak i w wypowiedzi pisemnej) kluczowe jest odróżnianie cech powierzchownych od głębokich postaw moralnych oraz emocji chwilowych od długotrwałych dyspozycji. Zamiast **shy** warto użyć **diffident** lub **self-conscious**, a zamiast **stubborn** — **obstinate** (pejoratywnie) albo **tenacious** (pozytywnie: nieustępliwy w dążeniu do celu).',
            'Wartości i etyka osobista często pojawiają się w rozprawkach o wzorcach młodzieży, autorytetach czy presji rówieśniczej. Czasowniki takie jak **uphold** (podtrzymywać zasady), **emulate** (naśladować godny wzór) czy **compromise one’s integrity** (iść na kompromis z własnymi zasadami) natychmiast podnoszą rejestr tekstu.',
          ],
        },
        {
          type: 'table',
          title: 'Rdzeniowe słownictwo B2+/C1 — Człowiek',
          headers: ['Słowo / Zwrot', 'Znaczenie', 'Przykład C1'],
          rows: [
            [
              '**conscientious**',
              'sumienny, skrupulatny, rzetelny',
              'She is a **conscientious** student who verifies every primary source before submitting an essay.',
            ],
            [
              '**aloof**',
              'zdystansowany, chłodny emocjonalnie, trzymający się na uboczu',
              'Though initially perceived as **aloof**, he turned out to be deeply empathetic once we got to know him.',
            ],
            [
              '**resilient**',
              'odporny psychicznie, szybko podnoszący się po kryzysie',
              'Young people raised in supportive communities tend to be remarkably **resilient** in the face of setbacks.',
            ],
            [
              '**self-conscious**',
              'skrępowany, nadmiernie świadomy tego, jak oceniają go inni',
              'Adolescents often feel **self-conscious** about their appearance due to curated social media feeds.',
            ],
            [
              '**dishevelled**',
              'rozczochrany, zaniedbany, w nieładzie (o wyglądzie)',
              'He arrived at the lecture hall looking **dishevelled** after pulling an all-nighter.',
            ],
            [
              '**gaunt**',
              'wychudzony, zmizerowany, o zapadniętych rysach',
              'Months of chronic stress had left the protagonist looking **gaunt** and exhausted.',
            ],
            [
              '**benevolent**',
              'życzliwy, dobrotliwy, wielkoduszny',
              'The foundation relies on **benevolent** donors who fund scholarships anonymously.',
            ],
            [
              '**apprehensive**',
              'pełen obaw, niespokojny o przyszłość',
              'Many school leavers feel **apprehensive** about entering an unpredictable labour market.',
            ],
            [
              '**elated**',
              'uszczęśliwiony, w stanie euforii',
              'She was **elated** to discover that her research paper had been shortlisted for the prize.',
            ],
            [
              '**integrity**',
              'prawość, nieskazitelność moralna, spójność zasad',
              'A leader of genuine **integrity** refuses to bend the rules even when nobody is watching.',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Natura a wychowanie i etapy życia',
              desc: 'Leksyka dotycząca dojrzewania, młodości i starości (adolescence, coming of age, middle-aged, senile).',
              details: {
                summary:
                  'Tematy pokoleniowe wymagają precyzyjnych nazw grup wiekowych i procesów rozwojowych, bez kolokwialnych skrótów.',
                bullets: [
                  '**adolescence** — okres dojrzewania; **adolescent** — nastolatek (bardziej formalne niż teenager)',
                  '**infancy** — okres niemowlęcy (również przenośnie: in its infancy = w powijakach)',
                  '**impressionable** — podatny na wpływy (especially impressionable youth)',
                  '**midlife crisis** / **silver-haired** / **centenarian** — kryzys wieku średniego, siwowłosy, stulatek',
                ],
                essayUse:
                  'W rozprawce o wpływie mediów: „Because **adolescents** are still at an **impressionable** stage of development, relentless exposure to idealised lifestyles can erode their self-esteem.”',
              },
            },
            {
              term: 'Niuanse charakteru: zalety i wady',
              desc: 'Pary o podobnym rdzeniu znaczeniowym, lecz odmiennym ładunku emocjonalnym (tenacious vs obstinate, frugal vs stingy).',
              details: {
                summary:
                  'Egzaminatorzy CKE wysoko cenią dobór słownictwa oddający dokładną ocenę autora (konotację pozytywną lub negatywną).',
                bullets: [
                  '**tenacious / resolute** (wytrwały, zdeterminowany +) vs **obstinate / pig-headed** (uparty, zacietrzewiony -)',
                  '**assertive** (pewny siebie z szacunkiem +) vs **overbearing / arrogant** (apodyktyczny, wyniosły -)',
                  '**thrifty / frugal** (oszczędny, gospodarny +) vs **stingy / tight-fisted** (skąpy -)',
                  '**gregarious** (towarzyski, lgnący do ludzi) vs **reclusive** (stroniący od ludzi, pustelniczy)',
                ],
                essayUse:
                  'W charakterystyce lub artykule: „What his critics dismiss as **obstinate** refusal to compromise, his supporters admire as **tenacious** defence of core principles.”',
              },
            },
            {
              term: 'Wygląd zewnętrzny i mowa ciała',
              desc: 'Precyzyjne określenia sylwetki, rysów twarzy, ubioru i sygnałów niewerbalnych (poise, scowl, fidget).',
              details: {
                summary:
                  'Zamiast ogólnikowego „looks nervous” lub „is nicely dressed” używaj czasowników i rzeczowników opisujących postawę oraz ekspresję.',
                bullets: [
                  '**impeccably dressed** / **immaculate** — nienagannie ubrany, nieskazitelny',
                  '**poise** / **self-assured bearing** — opanowanie, gracja i pewność siebie w postawie',
                  '**fidget** (wiercić się nerwowo), **blush** (rumienić się), **frown / scowl** (marszczyć brwi / patrzeć spode łba)',
                  '**distinctive features** / **piercing gaze** / **weathered face** — wyraziste rysy, przenikliwe spojrzenie, ogorzała twarz',
                ],
                essayUse:
                  'W opisie sytuacji lub liście motywacyjnym: „Maintaining calm **poise** during a stressful interview conveys professionalism far better than rehearsed slogans.”',
              },
            },
            {
              term: 'Emocje i stany psychiczne C1',
              desc: 'Gradacja uczuć od lekkiego rozdrażnienia po głęboką rozpacz lub zachwyt (exasperated, despondent, ambivalent).',
              details: {
                summary:
                  'W zadaniach na rozumienie tekstu czytanego pytania o ton wypowiedzi autora bardzo często zawierają przymiotniki C1 opisujące emocje.',
                bullets: [
                  '**ambivalent** — mający mieszane, sprzeczne uczucia (częsty klucz w pytaniach o stosunek autora!)',
                  '**exasperated** — poirytowany do granic wytrzymałości, bezsilnie zirytowany',
                  '**despondent** — przygnębiony, zniechęcony, bliski rezygnacji',
                  '**indifferent / apathetic** — obojętny, pozbawiony zapału',
                ],
                essayUse:
                  'W analizie postaw społecznych: „Many citizens remain **ambivalent** about biometric surveillance, weighing convenience against the loss of privacy.”',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'evn1-2',
      title: 'Kolokacje, Phrasal Verbs i Idiomy tematyczne',
      badge: 'Kolokacje i Idiomy',
      intro:
        'W części **Znajomość środków językowych** (luki sterowane, open cloze, transformacje) CKE najczęściej testuje naturalną łączliwość słów oraz czasowniki frazowe opisujące relacje międzyludzkie i rozwój osobowości.',
      blocks: [
        {
          type: 'prose',
          heading: 'Dlaczego kolokacje decydują o punktach w Open Cloze i Parafrazach',
          paragraphs: [
            'Pojedyncze słowo często ma narzucony przyimek lub czasownik towarzyszący: mówimy **bear a resemblance to** (nie: carry a similarity), **harbour a grudge against** (żywić urazę do) oraz **exude confidence** (emanować pewnością siebie). W zadaniach typu Open Cloze brakujący przyimek lub czasownik posiłkowy wynika wprost z tej kolokacji.',
            'Idiomy w dziale Człowiek świetnie sprawdzają się w artykule publicystycznym (rejestr półformalny), natomiast w rozprawce lepiej stosować stonowane kolokacje formalne.',
          ],
        },
        {
          type: 'table',
          title: 'Kluczowe kolokacje, phrasal verbs i idiomy (Człowiek)',
          headers: ['Wyrażenie', 'Znaczenie po polsku', 'Przykład użycia C1'],
          rows: [
            [
              '**bear a striking resemblance to sb**',
              'być uderzająco podobnym do kogoś',
              'She **bears a striking resemblance to** her maternal grandmother, especially in her mannerisms.',
            ],
            [
              '**take after sb**',
              'wdać się w kogoś (z wyglądu lub charakteru)',
              'In terms of temperament, Leo clearly **takes after** his father.',
            ],
            [
              '**grow out of sth**',
              'wyrosnąć z czegoś (z nawyku, lęku, ubrania)',
              'Most children eventually **grow out of** their fear of public speaking with gentle encouragement.',
            ],
            [
              '**look down on sb**',
              'patrzeć na kogoś z góry, pogardzać kimś',
              'True maturity means refusing to **look down on** people from different socio-economic backgrounds.',
            ],
            [
              '**wear one’s heart on one’s sleeve**',
              'okazywać uczucia otwarcie, nie kryć emocji',
              'Unlike his reserved brother, Mark **wears his heart on his sleeve**.',
            ],
            [
              '**keep oneself to oneself**',
              'trzymać się na uboczu, żyć samotniczo',
              'Our new neighbour **keeps himself to himself**, though he always greets us politely.',
            ],
            [
              '**bottle up one’s emotions**',
              'tłumić emocje w sobie',
              'Psychologists warn that **bottling up** anger often leads to burnout.',
            ],
            [
              '**come across as + adj**',
              'sprawiać wrażenie jakiegoś',
              'If you interrupt too often, you may **come across as** impatient.',
            ],
            [
              '**prone to + noun / -ing**',
              'skłonny do czegoś (zwykle niepożądanego)',
              'Sleep-deprived teenagers are far more **prone to** sudden mood swings.',
            ],
            [
              '**a leopard cannot change its spots**',
              'natura człowieka nie zmienia się łatwo',
              'He promised to be punctual, yet he was late again — **a leopard cannot change its spots**.',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Czasowniki z przyimkami (Prepositional Verbs)',
              desc: 'Pułapki przyimkowe w Open Cloze: confide in, refrain from, cope with, attribute to.',
              details: {
                summary:
                  'W lukach bez podanych opcji CKE regularnie wycina przyimek po przymiotniku lub czasowniku psychologicznym.',
                bullets: [
                  '**confide in sb** — zwierzyć się komuś (NIE: confide to sb w znaczeniu zwierzać się)',
                  '**sympathise with sb** — współczuć komuś / popierać kogoś',
                  '**be envious of** / **be indifferent to** / **be obsessed with**',
                  '**attribute sth to sth** — przypisywać coś czemuś (np. success to perseverance)',
                ],
                essayUse:
                  '„Many psychologists **attribute** rising anxiety levels **to** constant social comparison online.”',
              },
            },
            {
              term: 'Idiomy o charakterze i odwadze',
              desc: 'Plastyczne zwroty do artykułu i transformacji: down-to-earth, thick-skinned, two-faced, at odds with.',
              details: {
                summary:
                  'Idiomy te często pojawiają się w zadaniach na rozumienie ze słuchu (wywiady, opinie o osobach) oraz w parach definicja–idiom.',
                bullets: [
                  '**down-to-earth** — twardo stąpający po ziemi, rozsądny i skromny',
                  '**thick-skinned** — gruboskórny, odporny na krytykę',
                  '**go out of one’s way to do sth** — stawać na głowie, bardzo się starać, by komuś pomóc',
                  '**bend over backwards** — wychodzić ze skóry, robić wszystko, by kogoś zadowolić',
                ],
                essayUse:
                  'W artykule o idolach: „What makes her stand out among celebrities is how genuinely **down-to-earth** she remains.”',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'evn1-3',
      title: 'Słowotwórstwo, False Friends i Pułapki CKE',
      badge: 'Słowotwórstwo i Pułapki',
      intro:
        'Zadanie ze słowotwórstwa (Word Formation) na maturze rozszerzonej wymaga nie tylko znajomości przyrostków, ale też bezbłędnej analizy składniowej i wyczucia przedrostków przeczących.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-eng-word-formation',
          title: 'Rysunek 1. Algorytm Słowotwórstwa CKE (Word Formation)',
          caption: 'Cztery kroki analizy luki słowotwórczej na maturze rozszerzonej.',
        },
        {
          type: 'table',
          title: 'Rodziny wyrazów CKE — Człowiek (Word Formation)',
          headers: ['Rdzeń (Base)', 'Rzeczownik', 'Przymiotnik / Przysłówek', 'Czasownik / Uwagi CKE'],
          rows: [
            [
              '**ANXIOUS**',
              'anxiety',
              'anxious / **anxiously**',
              'Uwaga na pisownię rzeczownika: **anxiety** (nie: anxiousness).',
            ],
            [
              '**COURAGE**',
              'courage, **encouragement**',
              'courageous / courageously',
              '**encourage** (zachęcać) / **discourage** (zniechęcać).',
            ],
            [
              '**MATURE**',
              'maturity / **immaturity**',
              'mature / **immature**',
              'Przedrostek przeczący dla m-: **im-** (immature).',
            ],
            [
              '**RELY**',
              'reliance / **reliability**',
              'reliable / **unreliable** / reliably',
              'Częsta pułapka kontekstowa w CKE: zmiana na negację (**unreliable**).',
            ],
            [
              '**SELF**',
              'selfishness / **selflessness**',
              'selfish / **selfless** / selflessly',
              'Kontrast znaczeń: **selfish** (samolubny) vs **selfless** (bezinteresowny).',
            ],
            [
              '**PERCEIVE**',
              '**perception**',
              'perceptive / imperceptible',
              'NiREG: **perceive** -> **perception** (zmiana -ei- na -ep-!).',
            ],
            [
              '**EMPATHY**',
              'empathy',
              '**empathetic** / empathic',
              '**empathise** (współodczuwać z kimś).',
            ],
            [
              '**HONEST**',
              'honesty / **dishonesty**',
              'honest / **dishonest** / honestly',
              'Negacja przez **dis-**, nie un- czy in-!',
            ],
          ],
        },
        {
          type: 'table',
          title: 'Fałszywi przyjaciele (False Friends) w opisie człowieka',
          headers: ['Słowo angielskie', 'Błędne skojarzenie', 'Prawdziwe znaczenie i pułapka'],
          rows: [
            [
              '**sympathetic**',
              'sympatyczny',
              '**współczujący, wyrozumiały** („sympatyczny” to **likeable** lub **pleasant**).',
            ],
            [
              '**sensible** vs **sensitive**',
              'sensowny vs wrażliwy (mylone!)',
              '**sensible** = rozsądny, praktyczny; **sensitive** = wrażliwy, delikatny.',
            ],
            [
              '**confident** vs **confidant**',
              'konfident (donosiciel)',
              '**confident** = pewny siebie; **confidant** = zaufany powiernik.',
            ],
            [
              '**pathetic**',
              'patetyczny (podniosły)',
              '**żałosny, godny politowania** („patetyczny” to **solemn / grandiose**).',
            ],
            [
              '**genial**',
              'genialny',
              '**serdeczny, pogodny, przyjazny** („genialny” to **brilliant / ingenious**).',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapki CKE w dziale Człowiek',
          items: [
            '**Zdradliwe przeczenia przymiotników**: w zadaniach Word Formation aż ok. 30–40% luk wymaga dodania przedrostka przeczącego. Pamiętaj o parach: **disloyal**, **irresponsible**, **immature**, **inconsiderate**, **untrustworthy**.',
            '**Liczba mnoga lub zmiana osoby**: jeśli przed luką stoi wyraz określający grupę lub brakuje przedimka (np. „... often struggle with...”), rozważ rzeczownik osobowy w liczbie mnogiej, np. **adolescents**, **perfectionists**, **psychologists**.',
            '**Personality vs Character**: „charakter pisma” to **handwriting**, a „mieć silny charakter” to **have a strong character / strong willpower** (nie: heavy character).',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'evf1-1',
      front: 'conscientious',
      back: '**sumienny, skrupulatny, rzetelny** (np. o pracowniku lub uczniu wykonującym obowiązki z wielką starannością)',
      hint: 'Uwaga na pisownię: con-sci-en-tious (rdzeń jak w science).',
      category: 'cechy charakteru',
      speak: 'She is a conscientious student who always meets every deadline.',
    },
    {
      id: 'evf1-2',
      front: 'resilient',
      back: '**odporny psychicznie, potrafiący podnieść się po trudnościach** (rzeczownik: resilience)',
      hint: 'Częste słowo w tekstach CKE o radzeniu sobie ze stresem i porażką.',
      category: 'emocje i psychika',
      speak: 'Children are often more resilient than adults give them credit for.',
    },
    {
      id: 'evf1-3',
      front: 'aloof',
      back: '**zdystansowany, chłodny, trzymający się na uboczu**',
      hint: 'Zazwyczaj łączymy z czasownikiem remain / stay / seem aloof.',
      category: 'cechy charakteru',
      speak: 'He remained aloof throughout the entire discussion.',
    },
    {
      id: 'evf1-4',
      front: 'apprehensive (about)',
      back: '**pełen obaw, niespokojny o coś**, co ma nastąpić',
      hint: 'Łączy się z przyimkiem about (rzeczownik: apprehension).',
      category: 'emocje',
      speak: 'Many graduates feel apprehensive about entering the job market.',
    },
    {
      id: 'evf1-5',
      front: 'ambivalent (about)',
      back: '**mający mieszane / sprzeczne uczucia** wobec czegoś',
      hint: 'Jeden z najczęstszych przymiotników w pytaniach o postawę autora w Reading!',
      category: 'emocje i postawy',
      speak: 'The author seems ambivalent about the benefits of remote schooling.',
    },
    {
      id: 'evf1-6',
      front: 'dishevelled',
      back: '**rozczochrany, w nieładzie, wymięty** (o włosach, ubraniu, wyglądzie)',
      hint: 'Przeciwieństwo: immaculate / impeccably dressed.',
      category: 'wygląd',
      speak: 'He arrived looking dishevelled after a sleepless night.',
    },
    {
      id: 'evf1-7',
      front: 'bear a striking resemblance to',
      back: '**być uderzająco podobnym do kogoś**',
      hint: 'W Open Cloze często wycinają słowo bear lub przyimek to.',
      category: 'kolokacja',
      speak: 'She bears a striking resemblance to her older sister.',
    },
    {
      id: 'evf1-8',
      front: 'take after someone',
      back: '**wdać się w kogoś** (odziedziczyć cechy wyglądu lub charakteru po starszym krewnym)',
      hint: 'Nie używaj w formie pasywnej!',
      category: 'phrasal verb',
      speak: 'Everyone says I take after my grandfather in temperament.',
    },
    {
      id: 'evf1-9',
      front: 'bottle up one’s emotions',
      back: '**tłumić emocje w sobie**, nie dawać im ujścia',
      hint: 'Dosłownie: „zakorkować w butelce”.',
      category: 'idiom',
      speak: 'It is unhealthy to bottle up your emotions for too long.',
    },
    {
      id: 'evf1-10',
      front: 'wear one’s heart on one’s sleeve',
      back: '**otwarcie okazywać swoje uczucia**, nie ukrywać emocji',
      hint: 'Przeciwieństwo osoby o kamiennej twarzy (poker-faced).',
      category: 'idiom',
      speak: 'She wears her heart on her sleeve, so you always know how she feels.',
    },
    {
      id: 'evf1-11',
      front: 'sympathetic (False Friend!)',
      back: '**współczujący, okazujący zrozumienie** (NIE: sympatyczny! Sympatyczny = likeable / pleasant)',
      hint: 'Wyraz pokrewny: sympathise with somebody.',
      category: 'false friend',
      speak: 'The teacher was very sympathetic when she heard about my illness.',
    },
    {
      id: 'evf1-12',
      front: 'perceive → perception',
      back: '**postrzegać → postrzeganie, percepcja** (uwaga na zmianę rdzenia: -ei- → -ep-)',
      hint: 'Klasyczna pułapka ortograficzna w Word Formation.',
      category: 'słowotwórstwo',
      speak: 'Public perception of the issue has shifted dramatically.',
    },
  ],

  quiz: [
    {
      id: 'evq1-1',
      q: 'Które zdanie najprecyzyjniej opisuje osobę wytrwałą w dążeniu do celu w pozytywnym sensie (C1)?',
      options: [
        'She is far too obstinate to listen to reason.',
        'She is a tenacious researcher who never gives up on difficult problems.',
        'She is notoriously aloof towards her colleagues.',
        'She is rather gullible when it comes to online advertisements.',
      ],
      correct: 1,
      explanation:
        '**Tenacious** oznacza osobę wytrwałą, nieustępliwą w pozytywnym znaczeniu. **Obstinate** ma wydźwięk negatywny (uparta), **aloof** znaczy zdystansowana, a **gullible** — łatwowierna.',
      examTip:
        'W zadaniach na rozumienie tekstu CKE często testuje, czy odróżniasz przymiotniki o ładunku pozytywnym od negatywnych.',
    },
    {
      id: 'evq1-2',
      q: 'Uzupełnij zdanie poprawną kolokacją: „Despite having never met his cousin before, David ______ a striking resemblance to him.”',
      options: ['carries', 'holds', 'bears', 'keeps'],
      correct: 2,
      explanation:
        'Stała kolokacja w języku angielskim to **bear a (striking) resemblance to somebody** — być do kogoś (uderzająco) podobnym.',
      examTip:
        'Czasownik „bear” pojawia się w wielu kolokacjach C1: bear a resemblance to, bear in mind, bear responsibility.',
    },
    {
      id: 'evq1-3',
      q: 'Co oznacza zdanie: „The reviewer’s attitude towards the biography is largely ambivalent”?',
      options: [
        'Recenzent jest całkowicie zachwycony biografią.',
        'Recenzent ma mieszane, sprzeczne odczucia wobec tej książki.',
        'Recenzent jest całkowicie obojętny i nie ma zdania.',
        'Recenzent ostro potępia autora biografii.',
      ],
      correct: 1,
      explanation:
        '**Ambivalent** oznacza posiadanie sprzecznych, mieszanych uczuć (jednocześnie dostrzega się plusy i minusy). Nie należy go mylić z **indifferent** (obojętny).',
      examTip:
        'W arkuszach CKE PR „ambivalent” bardzo często pojawia się w pytaniach wielokrotnego wyboru pod tekstem literackim lub publicystycznym.',
    },
    {
      id: 'evq1-4',
      q: 'Która forma słowotwórcza od słowa **MATURE** poprawnie uzupełnia zdanie: „Such ______ behaviour has no place in a professional environment”?',
      options: ['unmature', 'inmature', 'immature', 'dismature'],
      correct: 2,
      explanation:
        'Przedrostek przeczący dla wyrazów zaczynających się od liter **m** oraz **p** to niemal zawsze **im-** (stąd: **immature**, impatient, impolite).',
      examTip:
        'W Word Formation zawsze sprawdzaj pierwszą literę rdzenia, zanim wybierzesz między in-, im-, il-, ir-.',
    },
    {
      id: 'evq1-5',
      q: 'Wybierz zdanie bez błędu typu False Friend:',
      options: [
        'My new flatmate is really sympathetic — everyone likes hanging out with him.',
        'You need to be sensible with your criticism because Mark gets hurt very easily.',
        'Although the coach looked stern, he was very sympathetic towards injured athletes.',
        'His speech was overly pathetic, filled with grand historical metaphors.',
      ],
      correct: 2,
      explanation:
        '**Sympathetic** oznacza współczujący, wyrozumiały — i dokładnie tak działa w opcji C. W opcji A chodziło o **likeable**, w B o **sensitive** (wrażliwy, a nie sensible = rozsądny), a w D o **solemn/grandiose** (bo pathetic = żałosny).',
      examTip:
        'W tłumaczeniu fragmentów zdań z polskiego na angielski para „rozsądny/wrażliwy” (sensible/sensitive) to klasyczna pułapka CKE.',
    },
    {
      id: 'evq1-6',
      q: 'Uzupełnij lukę właściwym przyimkiem: „It takes years of mutual trust before teenagers truly confide ______ their mentors.”',
      options: ['to', 'in', 'with', 'about'],
      correct: 1,
      explanation:
        'Czasownik **confide in somebody** znaczy „zwierzać się komuś”. Konstrukcja „confide sth to sb” jest możliwa tylko wtedy, gdy po confide występuje rzecz (np. confide a secret to a friend).',
      examTip:
        'W Open Cloze sprawdź, czy zaraz po czasowniku jest osoba (confide in sb) czy obiekt (confide sth to sb).',
    },
    {
      id: 'evq1-7',
      q: 'Co znaczy idiom „to wear one’s heart on one’s sleeve”?',
      options: [
        'Zbyt łatwo ufać obcym ludziom',
        'Otwarcie okazywać swoje uczucia i emocje',
        'Być nadmiernie dumnym ze swoich osiągnięć',
        'Ukrywać prawdziwe intencje pod maską uprzejmości',
      ],
      correct: 1,
      explanation:
        '**Wear one’s heart on one’s sleeve** oznacza szczere i widoczne dla otoczenia okazywanie emocji.',
      examTip:
        'Idiomy związane z częściami ciała i ubraniem (sleeve, heart, skin) regularnie pojawiają się w zadaniach leksykalnych na poziomie rozszerzonym.',
    },
    {
      id: 'evq1-8',
      q: 'Poprawny rzeczownik od czasownika **PERCEIVE** to:',
      options: ['perceivement', 'perceiveness', 'perception', 'perceptance'],
      correct: 2,
      explanation:
        'Czasownik **perceive** tworzy rzeczownik **perception** (podobnie jak receive → reception, deceive → deception).',
      examTip:
        'Zapamiętaj grupę czasowników na -ceive: wszystkie w rzeczowniku zmieniają rdzeń na -cept + -ion.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engv-01-1',
      topicId: 'evn1-3',
      year: 2024,
      source: 'CKE PR • Trening maturalny',
      title: 'Word Formation — Odporność i postrzeganie siebie',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij lukę odpowiednią formą wyrazu podanego w nawiasie, aby otrzymać logiczne i poprawne gramatycznie zdanie:\n\n„Even the most confident teenagers may experience moments of deep ______ (SECURE) when comparing their everyday lives with filtered images online.”',
      inputLabel: 'Wpisz brakujące słowo (1 wyraz):',
      placeholder: 'np. insecurity',
      expectedText: ['insecurity', 'insecurities'],
      officialAnswer: 'insecurity (lub insecurities)',
      hint: 'Po przymiotniku „deep” potrzebujesz rzeczownika o znaczeniu negatywnym (poczucie niepewności / brak pewności siebie). Jaki przedrostek przeczący łączy się z „security”?',
      solutionSteps: [
        'Krok 1 (część mowy): Po przyimku „of” i przymiotniku „deep” musi stać rzeczownik.',
        'Krok 2 (sens zdania): Porównywanie się z wyretuszowanymi zdjęciami budzi niepewność i kompleksy, więc potrzebujemy znaczenia przeciwnego do pewności siebie.',
        'Krok 3 (słowotwórstwo): SECURE → rzeczownik security → z przedrostkiem przeczącym in- daje **insecurity** (dopuszczalna też liczba mnoga **insecurities**).',
      ],
      ckeKey: [
        '1 pkt — poprawna forma słowotwórcza i ortograficzna: **insecurity** lub **insecurities**.',
        '0 pkt — brak przedrostka przeczącego (security) lub błąd w pisowni.',
      ],
    },
    {
      id: 'cke-engv-01-2',
      topicId: 'evn1-2',
      year: 2025,
      source: 'CKE PR • Trening maturalny',
      title: 'Open Cloze — Wyrażanie emocji i relacje',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij zdanie JEDNYM wyrazem tak, aby było spójne i poprawne gramatycznie:\n\n„Rather than bottling ______ your frustration until it explodes, try discussing your boundaries calmly with your flatmate.”',
      inputLabel: 'Wpisz jeden brakujący wyraz:',
      placeholder: 'np. up',
      expectedText: ['up'],
      officialAnswer: 'up',
      hint: 'Przypomnij sobie czasownik frazowy oznaczający „tłumić emocje w sobie” (bottle ... emotions/frustration).',
      solutionSteps: [
        'Analiza kontekstu: „Zamiast tłumić frustrację w sobie, aż wybuchnie...”.',
        'Czasownik „bottle” w znaczeniu tłumienia uczuć tworzy obowiązkowy phrasal verb **bottle up**.',
      ],
      ckeKey: [
        '1 pkt — wpisanie dokładnie jednego poprawnego wyrazu: **up**.',
        '0 pkt — wpisanie więcej niż jednego wyrazu lub innego przyimka (np. in, down).',
      ],
    },
    {
      id: 'cke-engv-01-3',
      topicId: 'evn1-1',
      year: 2025,
      source: 'CKE PR • Trening maturalny',
      title: 'Transformacja ze słowem kluczem — Wygląd i charakter',
      maxPoints: 1,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby znaczyło to samo co pierwsze, używając podanego wyrazu (nie zmieniaj jego formy). Wpisz wyłącznie brakujący fragment (od 2 do 5 słów).\n\nZdanie wyjściowe: „Everyone notices how much Clara resembles her late aunt.”\nSłowo klucz: **BEARS**\nZdanie do uzupełnienia: „Everyone notices that Clara ______________________ her late aunt.”',
      inputLabel: 'Wpisz brakujący fragment zdania:',
      placeholder: 'np. bears a resemblance to',
      expectedText: [
        'bears a resemblance to',
        'bears a strong resemblance to',
        'bears a striking resemblance to',
        'bears resemblance to',
      ],
      officialAnswer: 'bears a resemblance to',
      hint: 'Zastąp czasownik „resembles” formalną kolokacją z rzeczownikiem „resemblance” i czasownikiem „bear”. Nie zapomnij o końcowym przyimku!',
      solutionSteps: [
        'Kolokacja odpowiadająca „resemble somebody” to **bear a resemblance to somebody**.',
        'Podmiot „Clara” jest w 3. osobie liczby pojedynczej w czasie Present Simple, więc używamy dokładnie formy **bears**.',
        'Sprawdzamy limit słów (2–5 słów): „bears a resemblance to” ma 4 słowa i łączy się z „her late aunt”.',
      ],
      ckeKey: [
        '1 pkt — poprawna struktura gramatyczno-leksykalna: **bears a resemblance to** (akceptowane także **bears a strong/striking resemblance to**).',
        '0 pkt — pominięcie przyimka „to” lub błędny przyimek („with”).',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Dział 1: Człowiek',
    timeLimitMin: 12,
    description:
      'Rozwiąż 5 zadań maturalnych (słowotwórstwo, luki, tłumaczenia i wybór wielokrotny) w 12 minut.',
    tasks: [
      {
        id: 'ex-engv-01-1',
        title: 'Word Formation — Postrzeganie i ocena',
        maxPoints: 1,
        prompt:
          'Uzupełnij zdanie poprawną formą wyrazu w nawiasie:\n\n„First impressions can distort our ______ (PERCEIVE) of a person’s true character.”',
        roundingRule: 'Wpisz dokładnie jeden wyraz po angielsku.',
        expectedText: ['perception', 'perceptions'],
        officialAnswer: 'perception',
        shortExplanation:
          'Po zaimku dzierżawczym „our” wymagany jest rzeczownik: PERCEIVE → **perception** (uwaga na zmianę -ei- w -ep-).',
      },
      {
        id: 'ex-engv-01-2',
        title: 'Wybór wielokrotny — Niuanse emocjonalne',
        maxPoints: 1,
        prompt:
          'Wybierz wyraz, który najlepiej pasuje do kontekstu zdania:\n\n„Having worked for twelve hours straight without a break, the surgeon looked visibly ______ and pale.”',
        options: ['gregarious', 'gaunt', 'benevolent', 'boisterous'],
        correct: 1,
        officialAnswer: 'gaunt',
        shortExplanation:
          '**Gaunt** oznacza wychudzony, zmizerowany i wyczerpany z wyglądu; pozostałe słowa opisują usposobienie (towarzyski, życzliwy, hałaśliwy).',
      },
      {
        id: 'ex-engv-01-3',
        title: 'Open Cloze — Zwierzenia i relacje',
        maxPoints: 1,
        prompt:
          'Wpisz JEDNO brakujące słowo:\n\n„Even after twenty years of friendship, she still finds it hard to confide ______ anyone about her deepest fears.”',
        roundingRule: 'Wpisz wyłącznie jeden wyraz.',
        expectedText: ['in'],
        officialAnswer: 'in',
        shortExplanation:
          'Zwierzyć się komuś to po angielsku **confide in somebody**.',
      },
      {
        id: 'ex-engv-01-4',
        title: 'Wybór wielokrotny — False Friends',
        maxPoints: 1,
        prompt:
          'Które słowo poprawnie zastępuje fragment w nawiasie?\n\n„Investing all your savings in an unverified scheme does not seem like a very (rozsądna) decision.”',
        options: ['sensitive', 'sympathetic', 'sensible', 'sentimental'],
        correct: 2,
        officialAnswer: 'sensible',
        shortExplanation:
          '**Sensible** znaczy rozsądny, trzeźwo myślący; **sensitive** to wrażliwy, a **sympathetic** — współczujący.',
      },
      {
        id: 'ex-engv-01-5',
        title: 'Tłumaczenie fragmentu zdania',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie na język angielski (użyj poznanego phrasal verba):\n\n„People who say Tom (wdał się w) his father usually mean his calm temperament.”',
        roundingRule: 'Wpisz 2–3 wyrazy po angielsku.',
        expectedText: ['takes after', 'has taken after', 'took after'],
        officialAnswer: 'takes after',
        shortExplanation:
          '„Wdać się w kogoś” (odziedziczyć cechy po rodzicu) to **take after**; w zdaniu ogólnym naturalny jest czas Present Simple (**takes after**).',
      },
    ],
  },
};
