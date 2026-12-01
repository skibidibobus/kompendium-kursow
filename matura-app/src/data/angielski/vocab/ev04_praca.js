export const ev04Praca = {
  id: 'engv-04',
  displayNum: 4,
  code: 'DZIAŁ 4',
  title: 'Praca: rynek pracy, rekrutacja, warunki zatrudnienia i przedsiębiorczość',
  subtitle:
    'Słownictwo B2+/C1 niezbędne w rozprawkach o automatyzacji, pracy zdalnej i równowadze życiowej oraz w formalnych listach motywacyjnych (job application) na CKE PR.',
  duration: '3–4 h',
  xp: 220,

  notes: [
    {
      id: 'evn4-1',
      title: 'Słownictwo rdzeniowe B2+/C1: kariera, rekrutacja i rynek pracy',
      badge: 'Słownictwo C1',
      intro:
        'Dział **Praca** pojawia się na maturze rozszerzonej niemal co roku: w zadaniu pisemnym (list motywacyjny, rozprawka o pracy zdalnej, czterodniowym tygodniu pracy lub AI na rynku pracy) oraz w czytaniu tekstów biznesowo-społecznych.',
      blocks: [
        {
          type: 'prose',
          heading: 'Precyzja leksykalna w tematach zawodowych',
          paragraphs: [
            'Podstawową umiejętnością C1 jest rozróżnienie przyczyn utraty pracy: **be dismissed / sacked / fired** (zwolniony dyscyplinarnie lub za słabe wyniki) kontra **be made redundant** (zwolniony z powodu likwidacji etatu lub restrukturyzacji firmy — bardzo częste na CKE!).',
            'W tekstach o współczesnych trendach ekonomicznych warto znać takie pojęcia jak **gig economy** (gospodarka prac dorywczych/platformowych), **burnout** (wypalenie zawodowe), **work-life balance** oraz **glass ceiling** (niewidzialna bariera awansu).',
          ],
        },
        {
          type: 'table',
          title: 'Rdzeniowe słownictwo B2+/C1 — Praca i Przedsiębiorczość',
          headers: ['Słowo / Zwrot', 'Znaczenie', 'Przykład C1'],
          rows: [
            [
              '**redundancy**',
              'zwolnienie grupowe / likwidacja stanowiska (nie z winy pracownika)',
              'Hundreds of assembly-line workers face **redundancy** following the factory’s relocation.',
            ],
            [
              '**remuneration**',
              'wynagrodzenie (formalne słowo obejmujące pensję i dodatki)',
              'Candidates are offered a competitive **remuneration** package alongside private healthcare.',
            ],
            [
              '**perk / fringe benefit**',
              'dodatek pozapłacowy, benefit pracowniczy (np. auto służbowe, karnet)',
              'Flexible working hours are now valued above traditional **perks** like free gym memberships.',
            ],
            [
              '**burnout**',
              'wypalenie zawodowe wynikające z przewlekłego stresu',
              'Unrealistic KPI targets and constant availability on Slack accelerate **burnout**.',
            ],
            [
              '**apprenticeship**',
              'praktyka zawodowa, przyuczenie do zawodu pod okiem mistrza',
              'Completing an engineering **apprenticeship** often leads directly to a permanent contract.',
            ],
            [
              '**entrepreneurial**',
              'przedsiębiorczy, inicjatywny, skłonny do zakładania firm',
              'Universities increasingly nurture an **entrepreneurial** mindset through startup incubators.',
            ],
            [
              '**lucrative**',
              'dochodowy, bardzo zyskowny',
              'Data privacy consulting has become a **lucrative** niche for legal graduates.',
            ],
            [
              '**shortlisted**',
              'umieszczony na krótkiej liście wybranych kandydatów (do dalszego etapu)',
              'Out of four hundred applicants, only six were **shortlisted** for the final panel interview.',
            ],
            [
              '**probation (period)**',
              'okres próbny na nowym stanowisku',
              'New hires undergo a three-month **probation** period before receiving full benefits.',
            ],
            [
              '**precarious**',
              'niepewny, niestabilny (np. o zatrudnieniu na umowach śmieciowych)',
              'Critics argue that the gig economy traps couriers in **precarious** working conditions.',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Rekrutacja i list motywacyjny (Formal Letter)',
              desc: 'Słownictwo na 13/13 pkt w liście o pracę lub staż: enclose, referee, hands-on experience, asset.',
              details: {
                summary:
                  'List formalny aplikacyjny to stały format na maturze. Wymaga wysokiego rejestru bez skrótów i kolokwializmów.',
                bullets: [
                  '**I am writing to apply for the position of...** / **in response to your advertisement**',
                  '**hands-on experience** — praktyczne doświadczenie zdobyte w działaniu',
                  '**prospective employer** — potencjalny przyszły pracodawca',
                  '**I would be an asset to your team** — byłbym cennym nabytkiem dla Państwa zespołu',
                ],
                essayUse:
                  'W liście motywacyjnym: „My **hands-on experience** in coordinating student events, combined with fluency in Spanish, would make me a valuable **asset** to your agency.”',
              },
            },
            {
              term: 'Nowe modele pracy: zdalna, hybrydowa i automatyzacja',
              desc: 'Pojęcia C1 do rozprawki: telecommuting, upskilling, reskilling, deskilling, autonomy.',
              details: {
                summary:
                  'Tematy o wpływie AI na rynek pracy wymagają słownictwa opisującego zmianę kwalifikacji i elastyczność zatrudnienia.',
                bullets: [
                  '**telecommuting / remote work** — praca zdalna; **hybrid model** — model hybrydowy',
                  '**upskilling** (podnoszenie kwalifikacji) vs **reskilling** (przekwalifikowanie się do nowego zawodu)',
                  '**obsolete** — przestarzały, wychodzący z użycia (np. skills rendered obsolete by AI)',
                  '**micromanagement** — nadmierna, drobiazgowa kontrola pracowników przez przełożonego',
                ],
                essayUse:
                  '„Rather than eliminating human labour altogether, automation compels governments to invest heavily in **reskilling** programmes.”',
              },
            },
            {
              term: 'Płace, umowy i bezpieczeństwo socjalne',
              desc: 'Rozróżnienie typów wynagrodzeń: salary, wage, commission, severance pay, minimum wage.',
              details: {
                summary:
                  'CKE często sprawdza różnicę między pensją miesięczną a stawką godzinową lub tygodniową.',
                bullets: [
                  '**salary** — stała pensja (zwykle miesięczna/roczna, praca umysłowa)',
                  '**wages** — płaca godzinowa lub tygodniowa (zwykle praca fizyczna/usługowa)',
                  '**commission** (prowizja od sprzedaży), **bonus** (premia uznaniowa/roczna)',
                  '**severance pay** — odprawa wypłacana przy redukcji etatu',
                ],
                essayUse:
                  '„Raising the statutory **minimum wage** helps low-paid staff cope with inflation, yet small businesses warn of rising payroll costs.”',
              },
            },
            {
              term: 'Stres, mobbing i etyka w pracy',
              desc: 'Słownictwo krytyczne: gruelling, dead-end job, whistle-blower, nepotism, discrimination.',
              details: {
                summary:
                  'Przymiotniki oceniające jakość stanowiska i kulturę organizacyjną firmy.',
                bullets: [
                  '**gruelling** — wyczerpujący, morderczy (np. gruelling shifts / workload)',
                  '**dead-end job** — praca bez perspektyw awansu i rozwoju',
                  '**whistle-blower** — sygnalista ujawniający nieprawidłowości w firmie',
                  '**glass ceiling** — szklany sufit (ukryta bariera blokująca awans kobiet lub mniejszości)',
                ],
                essayUse:
                  '„Without transparent promotion criteria, talented employees hit a **glass ceiling** and eventually leave for competitors.”',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'evn4-2',
      title: 'Kolokacje, Phrasal Verbs i Idiomy tematyczne',
      badge: 'Kolokacje i Idiomy',
      intro:
        'Czasowniki frazowe z kręgu pracy i biznesu (**take on**, **lay off**, **step down**, **burn out**) są stałym elementem arkuszy rozszerzonych CKE zarówno w lukach sterowanych, jak i w rozumieniu ze słuchu.',
      blocks: [
        {
          type: 'prose',
          heading: 'Zatrudnianie, zwalnianie i przejmowanie obowiązków',
          paragraphs: [
            'W języku biznesowym czasownik **take** tworzy całą serię phrasal verbs o zupełnie różnych znaczeniach: **take on** (zatrudnić kogoś LUB podjąć się nowych obowiązków), **take over** (przejąć firmę lub stanowisko po kimś) oraz **take up** (objąć posadę, np. take up a post).',
            'W idiomach biznesowych unikaj mieszania rejestrów: w rozprawce użyj **climb the career ladder** lub **make ends meet**, a w artykule śmiało sięgnij po **think outside the box** czy **call it a day**.',
          ],
        },
        {
          type: 'table',
          title: 'Kolokacje, phrasal verbs i idiomy (Praca)',
          headers: ['Wyrażenie', 'Znaczenie po polsku', 'Przykład użycia C1'],
          rows: [
            [
              '**take on (staff / responsibilities)**',
              'zatrudnić (nowych ludzi) / wziąć na siebie (obowiązki)',
              'Due to surging orders, the logistics firm plans to **take on** fifty new drivers.',
            ],
            [
              '**lay off (workers)**',
              'zwolnić (z przyczyn ekonomicznych firmy)',
              'Several tech giants had to **lay off** staff after overhiring during the boom.',
            ],
            [
              '**step down (as / from)**',
              'ustąpić ze stanowiska, podać się do dymisji',
              'The CEO decided to **step down** following allegations of accounting irregularities.',
            ],
            [
              '**carry out duties / tasks**',
              'wykonywać obowiązki służbowe',
              'Interns are expected to **carry out** administrative duties accurately and promptly.',
            ],
            [
              '**meet a deadline**',
              'dotrzymać terminu (przeciwieństwo: miss a deadline)',
              'Effective time management enables teams to **meet** tight **deadlines** without panic.',
            ],
            [
              '**climb the career ladder**',
              'piąć się po szczeblach kariery',
              'Not everyone aspires to **climb the career ladder** at the expense of family time.',
            ],
            [
              '**make ends meet**',
              'wiązać koniec z końcem (finansowo)',
              'With rents climbing faster than wages, many part-time workers struggle to **make ends meet**.',
            ],
            [
              '**call it a day**',
              'zakończyć pracę na dziś, fajrant',
              'After debugging the code for ten hours, the developers agreed to **call it a day**.',
            ],
            [
              '**get the sack / get fired**',
              'wylecieć z pracy (potocznie, za przewinienie)',
              'He **got the sack** for repeatedly leaking confidential client data.',
            ],
            [
              '**pull one’s weight**',
              'wywiązywać się ze swojej części pracy w zespole',
              'Team morale collapses quickly if one member refuses to **pull their weight**.',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Pułapki z czasownikami: work, earn, run, apply',
              desc: 'Kolokacje przyimkowe do Open Cloze: apply for, apply to, in charge of, on behalf of.',
              details: {
                summary:
                  'Te cztery czasowniki regularnie gubią punkty przez błędnie dobrany przyimek po angielsku.',
                bullets: [
                  '**apply for** a job / position (ubiegać się o posadę) vs **apply to** a company (aplikować do firmy)',
                  '**in charge of** (odpowiedzialny za — np. in charge of marketing) vs **responsible for**',
                  '**work as** a consultant (pracować jako — z przedimkiem a/an!) vs **work for** a company',
                  '**run a business / company** — prowadzić firmę (NIE: lead a business w znaczeniu codziennego prowadzenia)',
                ],
                essayUse:
                  '„Graduates who **apply for** managerial roles should highlight projects where they were **in charge of** budgets.”',
              },
            },
            {
              term: 'Idiomy o pomysłowości i sukcesie zawodowym',
              desc: 'Do artykułów i tekstów na czytanie: think outside the box, learn the ropes, hit the ground running.',
              details: {
                summary:
                  'Wyrażenia opisujące szybkie wdrożenie i kreatywność w środowisku zawodowym.',
                bullets: [
                  '**hit the ground running** — ruszyć z kopyta, od razu osiągać wyniki na nowym stanowisku',
                  '**think outside the box** — myśleć nieszablonowo, kreatywnie',
                  '**go the extra mile** — dać z siebie więcej niż minimum, wykazać ponadprzeciętne zaangażowanie',
                  '**put one’s nose to the grindstone** — zabrać się ostro do żmudnej pracy',
                ],
                essayUse:
                  '„Startups value graduates who can **hit the ground running** and **think outside the box**.”',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'evn4-3',
      title: 'Słowotwórstwo, False Friends i Pułapki CKE',
      badge: 'Słowotwórstwo i Pułapki',
      intro:
        'W dziale Praca słowotwórstwo bardzo często sprawdza pary rzeczowników osobowych na **-er / -ee** (employer vs employee, interviewer vs interviewee) oraz zmianę znaczenia w wyrazach pochodnych od **employ** i **profession**.',
      blocks: [
        {
          type: 'table',
          title: 'Rodziny wyrazów CKE — Praca i Biznes',
          headers: ['Rdzeń (Base)', 'Rzeczownik', 'Przymiotnik / Przysłówek', 'Czasownik / Uwagi CKE'],
          rows: [
            [
              '**EMPLOY**',
              '**employer** (pracodawca), **employee** (pracownik), **employment / unemployment**',
              'employable / **unemployed**',
              'Pułapka **-er** (ten, kto daje pracę) vs **-ee** (ten, kto jest zatrudniany)!',
            ],
            [
              '**PRODUCE**',
              'product / **productivity**',
              '**productive** / **unproductive**',
              '„Wydajność pracy” to **productivity** (nie: production!).',
            ],
            [
              '**PROFESS**',
              '**profession**, **professionalism**',
              'professional / **unprofessional**',
              '„Zawód” = **profession** (wymagający kwalifikacji); przymiotnik „zawodowy” = **professional**.',
            ],
            [
              '**SUCCEED**',
              '**success**',
              '**successful** / **unsuccessful** / successfully',
              'Uwaga: czasownik **succeed** ma dwa „c” i dwa „e”, rzeczownik **success** ma jedno „e” i dwa „s”!',
            ],
            [
              '**QUALIFY**',
              '**qualifications**',
              'qualified / **unqualified**',
              '„Brak kwalifikacji” = **unqualified** (częsta negacja kontekstowa w CKE).',
            ],
            [
              '**REQUIRE**',
              '**requirement(s)**',
              'required',
              '„Spełniać wymagania” = **meet the requirements** (nie: fill the requirements).',
            ],
            [
              '**PROMOTE**',
              '**promotion**',
              'promotional',
              '**get promoted** / **earn a promotion** (dostać awans).',
            ],
            [
              '**FLEXIBLE**',
              '**flexibility** / **inflexibility**',
              'flexible / **inflexible**',
              'Przeczenie: **inflexible** (nie: unflexible).',
            ],
          ],
        },
        {
          type: 'table',
          title: 'False Friends — Praca i Kariera',
          headers: ['Słowo angielskie', 'Błędne skojarzenie', 'Prawdziwe znaczenie'],
          rows: [
            [
              '**chef**',
              'szef (przełożony w firmie)',
              '**szef kuchni / kucharz** („szef w biurze” to **boss / manager / supervisor**).',
            ],
            [
              '**dress** / **suit** vs **garnitur**',
              'dress = dres',
              '**dress** = sukienka; **suit** = garnitur; dres sportowy to **tracksuit**!',
            ],
            [
              '**pension**',
              'pensja (wynagrodzenie za pracę)',
              '**emerytura** („pensja” to **salary** lub **wages**!). Klasyczny pewniak False Friend.',
            ],
            [
              '**curriculum** vs **CV**',
              'curriculum = życiorys zawodowy',
              'Samo **curriculum** to program nauczania! Życiorys do pracy to **CV** (curriculum vitae) lub **résumé** (AmE).',
            ],
            [
              '**prospect**',
              'prospekt reklamowy',
              '**perspektywa (np. zawodowa), szansa** — np. **career prospects** = perspektywy kariery.',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapki CKE w dziale Praca',
          items: [
            '**Work vs Job**: **work** jest niepoliczalne („a lot of work”, „look for work” — NIGDY „a work” jako etat!), natomiast **job** jest policzalne („a well-paid job”, „apply for two jobs”). Jedyny wyjątek: „a work of art” (dzieło sztuki).',
            '**Pary -er / -ee**: zapamiętaj regułę ogólną: **employer / employee** (pracodawca / pracownik), **trainer / trainee** (trener / stażysta), **interviewer / interviewee** (prowadzący rozmowę / kandydat).',
            '**Pension vs Salary**: polskie „pensja” brzmi niemal identycznie jak angielskie **pension**, co prowadzi do absurdalnych błędów typu „receive a high pension at the age of 25”. Zawsze pisz **salary**!',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'evf4-1',
      front: 'be made redundant',
      back: '**zostać zwolnionym z powodu likwidacji stanowiska lub redukcji etatów** (nie z własnej winy)',
      hint: 'Rzeczownik: redundancy (np. redundancy package = odprawa).',
      category: 'rynek pracy',
      speak: 'Two hundred staff were made redundant when the plant closed.',
    },
    {
      id: 'evf4-2',
      front: 'remuneration',
      back: '**wynagrodzenie** (formalne określenie pensji wraz z benefitami)',
      hint: 'Słowo na poziomie C1 do tekstów o prawie pracy i rekrutacji.',
      category: 'finanse i praca',
      speak: 'The contract guarantees fair remuneration for overtime hours.',
    },
    {
      id: 'evf4-3',
      front: 'fringe benefit / perk',
      back: '**dodatek pozapłacowy, benefit pracowniczy** (np. opieka medyczna, auto służbowe)',
      hint: 'Kolokacja: offer generous perks.',
      category: 'warunki zatrudnienia',
      speak: 'Subsidised childcare is one of the best perks offered by this company.',
    },
    {
      id: 'evf4-4',
      front: 'precarious employment',
      back: '**niepewne, niestabilne zatrudnienie** (bez gwarancji stałego etatu i świadczeń)',
      hint: 'Często w kontekście umów krótkoterminowych i gig economy.',
      category: 'rynek pracy',
      speak: 'Young graduates increasingly face precarious employment in the gig economy.',
    },
    {
      id: 'evf4-5',
      front: 'lucrative',
      back: '**dochodowy, bardzo zyskowny, intratny**',
      hint: 'Kolokacje: a lucrative career / deal / market.',
      category: 'przedsiębiorczość',
      speak: 'Renewable energy engineering has become a lucrative career path.',
    },
    {
      id: 'evf4-6',
      front: 'take on (staff / tasks)',
      back: '**zatrudniać nowych pracowników** LUB **podejmować się dodatkowych zadań**',
      hint: 'Dwuznaczny phrasal verb często testowany w CKE.',
      category: 'phrasal verb',
      speak: 'Our department is too small to take on any additional projects right now.',
    },
    {
      id: 'evf4-7',
      front: 'lay off',
      back: '**zwolnić pracowników** (z przyczyn ekonomicznych firmy)',
      hint: 'Rzeczownik pisany łącznie lub z dywizem: layoff / lay-off.',
      category: 'phrasal verb',
      speak: 'The airline had to lay off ten percent of its workforce.',
    },
    {
      id: 'evf4-8',
      front: 'step down (from a post)',
      back: '**ustąpić ze stanowiska, złożyć rezygnację** (często o menedżerze lub polityku)',
      hint: 'Synonim formalny: resign.',
      category: 'phrasal verb',
      speak: 'The director announced she would step down at the end of the quarter.',
    },
    {
      id: 'evf4-9',
      front: 'make ends meet',
      back: '**wiązać koniec z końcem** (ledwo starczać pieniędzy na podstawowe wydatki)',
      hint: 'Idiom często pojawiający się w tekstach o kosztach życia i płacach.',
      category: 'idiom',
      speak: 'Even with two part-time jobs, it is hard to make ends meet in London.',
    },
    {
      id: 'evf4-10',
      front: 'hit the ground running',
      back: '**ruszyć z kopyta, od pierwszego dnia pracować na pełnych obrotach**',
      hint: 'Bardzo naturalny zwrot w kontekście wdrożenia nowego pracownika.',
      category: 'idiom',
      speak: 'Thanks to her internship, she was able to hit the ground running.',
    },
    {
      id: 'evf4-11',
      front: 'pension vs salary (False Friend!)',
      back: '**pension** = emerytura; **salary** = stała pensja miesięczna; **wages** = płaca godzinowa/tygodniowa',
      hint: 'Nigdy nie tłumacz „pensja” jako pension!',
      category: 'false friend',
      speak: 'He negotiates a higher starting salary rather than extra holiday days.',
    },
    {
      id: 'evf4-12',
      front: 'employer vs employee',
      back: '**employer** = pracodawca; **employee** = pracownik (zatrudniony)',
      hint: 'Końcówka -ee wskazuje osobę, wobec której wykonywana jest czynność.',
      category: 'słowotwórstwo',
      speak: 'Both the employer and every employee must sign the safety protocol.',
    },
  ],

  quiz: [
    {
      id: 'evq4-1',
      q: 'Które zdanie poprawnie oddaje znaczenie „zostać zwolnionym z powodu likwidacji stanowiska”?',
      options: [
        'Fifty engineers were made redundant after the merger.',
        'Fifty engineers were dismissed for disciplinary reasons.',
        'Fifty engineers stepped down voluntarily.',
        'Fifty engineers took on extra shifts.',
      ],
      correct: 0,
      explanation:
        '**Be made redundant** oznacza utratę pracy z przyczyn leżących po stronie pracodawcy (likwidacja etatu, restrukturyzacja), a nie z winy pracownika.',
      examTip:
        'W tekstach o gospodarce odróżniaj **made redundant** (redukcja etatu) od **fired/sacked** (zwolnienie dyscyplinarne).',
    },
    {
      id: 'evq4-2',
      q: 'Wskaż zdanie bez błędu gramatycznego lub leksykalnego:',
      options: [
        'I am currently looking for a well-paid work in logistics.',
        'She received a high pension at her first corporate job.',
        'He applied to the position of junior analyst yesterday.',
        'My sister applied for a traineeship at an architectural practice.',
      ],
      correct: 3,
      explanation:
        'Poprawnie: **apply for** a position/traineeship (ubiegać się o stanowisko), **apply to** a company (do firmy). „Work” jest niepoliczalne (bez „a”), a „pension” oznacza emeryturę, nie pensję.',
      examTip:
        'W listach motywacyjnych CKE zawsze sprawdzaj połączenie „apply **for** the position **of** ...”.',
    },
    {
      id: 'evq4-3',
      q: 'Uzupełnij lukę odpowiednią formą wyrazu **EMPLOY**: „A supportive ______ invests in staff wellbeing and clear career progression.”',
      options: ['employee', 'employer', 'employment', 'employable'],
      correct: 1,
      explanation:
        'Kto inwestuje w dobrostan załogi? Pracodawca — czyli **employer** (końcówka -er oznacza wykonawcę czynności zatrudniania).',
      examTip:
        'W Word Formation przy rdzeniu EMPLOY sprawdź z kontekstu, czy chodzi o firmę (**employer**), pracownika (**employee**), zatrudnienie (**employment**) czy bezrobocie (**unemployment**).',
    },
    {
      id: 'evq4-4',
      q: 'Co oznacza wyrażenie „a dead-end job”?',
      options: [
        'Praca wymagająca bardzo wysokich kwalifikacji technicznych',
        'Praca tymczasowa na okres wakacji',
        'Praca bez perspektyw awansu, rozwoju czy podwyżek',
        'Praca bardzo niebezpieczna fizycznie',
      ],
      correct: 2,
      explanation:
        '**Dead end** to ślepy zaułek, więc **a dead-end job** to zajęcie nierozwojowe, bez ścieżki awansu.',
      examTip:
        'Świetne przeciwstawienie dla **a lucrative career** lub **career prospects**.',
    },
    {
      id: 'evq4-5',
      q: 'Uzupełnij zdanie jednym przyimkiem: „Who will be ______ charge of the marketing campaign while Anna is on maternity leave?”',
      options: ['on', 'at', 'in', 'with'],
      correct: 2,
      explanation:
        'Stała kolokacja oznaczająca kierowanie czymś i ponoszenie odpowiedzialności to **in charge of**.',
      examTip:
        'W Open Cloze zwróć uwagę na parę: **in** charge of = responsible **for**.',
    },
    {
      id: 'evq4-6',
      q: 'Co znaczy idiom „pull one’s weight” w kontekście pracy zespołowej?',
      options: [
        'Wnosić sprawiedliwy wkład w pracę zespołu, nie obijać się',
        'Przejmować obowiązki szefa podczas jego nieobecności',
        'Domagać się podwyżki proporcjonalnej do stażu',
        'Zrezygnować z pracy z powodu przepracowania',
      ],
      correct: 0,
      explanation:
        '**Pull one’s weight** oznacza uczciwie wykonywać swoją część zadań, tak by inni nie musieli nadrabiać za nas.',
      examTip:
        'Często występuje w zdaniach z „fail to” lub „refuse to”: refuse to pull one’s weight.',
    },
    {
      id: 'evq4-7',
      q: 'Wybierz poprawną formę słowa **PRODUCE**: „Hybrid work can boost ______ provided employees have distraction-free workspaces at home.”',
      options: ['production', 'productivity', 'productiveness', 'producer'],
      correct: 1,
      explanation:
        'Efektywność / wydajność pracy to **productivity**. **Production** oznacza produkcję przemysłową lub filmową.',
      examTip:
        'Rozróżniaj **productivity** (wydajność pracownika/zespołu) od **production** (proces wytwarzania towarów).',
    },
    {
      id: 'evq4-8',
      q: 'Co oznacza przymiotnik „shortlisted” w opisie procesu rekrutacji?',
      options: [
        'Odrzucony na etapie selekcji CV',
        'Zatrudniony na skrócony wymiar godzin',
        'Zakwalifikowany na krótką listę finalistów zaproszonych na rozmowę',
        'Zwolniony w trybie natychmiastowym',
      ],
      correct: 2,
      explanation:
        '**Shortlist** to krótka lista najlepszych kandydatów wyłonionych spośród wszystkich zgłoszeń (np. do nagrody lub na rozmowę o pracę).',
      examTip:
        'Występuje zarówno w dziale Praca (shortlisted for a job), jak i Kultura (shortlisted for an award).',
    },
  ],

  examTasks: [
    {
      id: 'cke-engv-04-1',
      topicId: 'evn4-3',
      year: 2024,
      source: 'CKE PR • Trening maturalny',
      title: 'Word Formation — Kwalifikacje i zatrudnienie',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij lukę odpowiednią formą wyrazu w nawiasie:\n\n„Appointing an ______ (QUALIFY) candidate to manage complex hospital finances led to severe budget deficits.”',
      inputLabel: 'Wpisz brakujący wyraz:',
      placeholder: 'np. unqualified',
      expectedText: ['unqualified'],
      officialAnswer: 'unqualified',
      hint: 'Błędy w zarządzaniu budżetem („led to severe budget deficits”) wynikły z zatrudnienia osoby bez odpowiednich kwalifikacji.',
      solutionSteps: [
        'Krok 1: Przed rzeczownikiem „candidate” potrzebny jest przymiotnik.',
        'Krok 2: Skutek („severe budget deficits”) wskazuje na cechę negatywną — brak kwalifikacji.',
        'Krok 3: Od QUALIFY tworzymy przymiotnik **qualified**, a z przedrostkiem przeczącym un- → **unqualified**.',
      ],
      ckeKey: [
        '1 pkt — poprawna forma z przeczeniem: **unqualified**.',
        '0 pkt — forma twierdząca „qualified” lub błędny przedrostek (np. „inqualified”).',
      ],
    },
    {
      id: 'cke-engv-04-2',
      topicId: 'evn4-2',
      year: 2025,
      source: 'CKE PR • Trening maturalny',
      title: 'Open Cloze — Obowiązki i stanowisko',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Wpisz JEDEN brakujący wyraz:\n\n„Having worked in regional sales for six years, Marta was placed ______ charge of the entire Baltic market.”',
      inputLabel: 'Wpisz jeden wyraz:',
      placeholder: 'np. in',
      expectedText: ['in'],
      officialAnswer: 'in',
      hint: 'Wyrażenie oznaczające „zostać postawionym na czele / być odpowiedzialnym za coś” (... charge of).',
      solutionSteps: [
        'Stała fraza przyimkowa to **be / be placed in charge of sth**.',
        'Do luki przed „charge of” pasuje wyłącznie przyimek **in**.',
      ],
      ckeKey: [
        '1 pkt — poprawne słowo: **in**.',
        '0 pkt — błędny przyimek („on”, „under”, „at”).',
      ],
    },
    {
      id: 'cke-engv-04-3',
      topicId: 'evn4-1',
      year: 2026,
      source: 'CKE PR • Trening maturalny',
      title: 'Parafraza ze słowem kluczem — Redukcja etatów',
      maxPoints: 1,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie tak, aby oznaczało to samo co pierwsze, używając podanego słowa w niezmienionej formie (wpisz od 2 do 5 słów).\n\nZdanie wyjściowe: „The company had to dismiss forty accountants because their posts were abolished.”\nSłowo klucz: **REDUNDANT**\nZdanie do uzupełnienia: „Forty accountants ______________________ by the company.”',
      inputLabel: 'Wpisz brakujący fragment (2–5 słów):',
      placeholder: 'np. were made redundant',
      expectedText: ['were made redundant', 'had to be made redundant'],
      officialAnswer: 'were made redundant (lub had to be made redundant)',
      hint: 'Użyj strony biernej wyrażenia „make somebody redundant” w czasie Past Simple.',
      solutionSteps: [
        'Zdanie wyjściowe jest w czasie przeszłym („had to dismiss ... were abolished”).',
        'Wyrażenie z wyrazem REDUNDANT to **make somebody redundant**.',
        'W stronie biernej dla liczby mnogiej („Forty accountants”): **were made redundant** (3 słowa) lub **had to be made redundant** (5 słów).',
      ],
      ckeKey: [
        '1 pkt — poprawna strona bierna w czasie przeszłym: **were made redundant** lub **had to be made redundant**.',
        '0 pkt — błędna liczba czasownika („was made”) lub błędny czasownik („were done redundant”).',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Dział 4: Praca',
    timeLimitMin: 12,
    description:
      'Rozwiąż 5 zadań maturalnych (słowotwórstwo, luki, tłumaczenia i wybór wielokrotny) w 12 minut.',
    tasks: [
      {
        id: 'ex-engv-04-1',
        title: 'Word Formation — Wydajność zespołu',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę odpowiednią formą wyrazu w nawiasie:\n\n„Chronic sleep deprivation inevitably reduces workplace ______ (PRODUCE) and increases errors.”',
        roundingRule: 'Wpisz jeden wyraz po angielsku.',
        expectedText: ['productivity'],
        officialAnswer: 'productivity',
        shortExplanation:
          'Po przymiotniku „workplace” (użytym rzeczownikowo) potrzebujemy słowa oznaczającego wydajność pracy: **productivity**.',
      },
      {
        id: 'ex-engv-04-2',
        title: 'Wybór wielokrotny — Zakończenie pracy',
        maxPoints: 1,
        prompt:
          'Który phrasal verb oznacza dobrowolne ustąpienie ze stanowiska dyrektora?',
        options: ['lay off', 'step down', 'take on', 'burn out'],
        correct: 1,
        officialAnswer: 'step down',
        shortExplanation:
          '**Step down** to ustąpić z pełnionej funkcji; **lay off** oznacza zwalniać pracowników, a **take on** — zatrudniać lub przyjmować obowiązki.',
      },
      {
        id: 'ex-engv-04-3',
        title: 'Open Cloze — Aplikacja o stanowisko',
        maxPoints: 1,
        prompt:
          'Uzupełnij zdanie JEDNYM wyrazem:\n\n„I am writing to apply ______ the post of research assistant advertised on your website.”',
        roundingRule: 'Wpisz wyłącznie jeden wyraz.',
        expectedText: ['for'],
        officialAnswer: 'for',
        shortExplanation:
          'Ubiegać się o konkretne stanowisko to **apply for** a post/position.',
      },
      {
        id: 'ex-engv-04-4',
        title: 'Wybór wielokrotny — False Friend',
        maxPoints: 1,
        prompt:
          'Wybierz poprawne słowo do zdania: „Nowoczesny gabinet oferuje absolwentom bardzo atrakcyjną (pensję) początkową.”',
        options: ['pension', 'salary', 'tuition', 'fine'],
        correct: 1,
        officialAnswer: 'salary',
        shortExplanation:
          '**Salary** to stała pensja; **pension** oznacza emeryturę.',
      },
      {
        id: 'ex-engv-04-5',
        title: 'Tłumaczenie fragmentu — Przedsiębiorczość i finanse',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie na język angielski (użyj poznanego idiomu):\n\n„With childcare prices soaring, single parents often struggle to (wiązać koniec z końcem) ______.”',
        roundingRule: 'Wpisz 3 wyrazy po angielsku.',
        expectedText: ['make ends meet'],
        officialAnswer: 'make ends meet',
        shortExplanation:
          '„Wiązać koniec z końcem” to stały idiom **make ends meet**.',
      },
    ],
  },
};
