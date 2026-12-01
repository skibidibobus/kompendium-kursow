export const ev03Edukacja = {
  id: 'engv-03',
  displayNum: 3,
  code: 'DZIAŁ 3',
  title: 'Edukacja: szkoła, studia, systemy kształcenia i uczenie się przez całe życie',
  subtitle:
    'Akademickie i szkolne słownictwo B2+/C1: programy nauczania, kształcenie ustawiczne, presja egzaminacyjna, plagiat, stypendia oraz reforma edukacji w zadaniach CKE PR.',
  duration: '3–4 h',
  xp: 220,

  notes: [
    {
      id: 'evn3-1',
      title: 'Słownictwo rdzeniowe B2+/C1: systemy kształcenia i akademia',
      badge: 'Słownictwo C1',
      intro:
        'W rozprawkach maturalnych edukacja to jeden z absolutnych pewniaków CKE: dyskusje o kształceniu zawodowym kontra akademickim, nauce zdalnej, ocenianiu bez stopni oraz **lifelong learning** wymagają dojrzałego słownictwa instytucjonalnego.',
      blocks: [
        {
          type: 'prose',
          heading: 'Poza słowo „learn”: precyzyjna terminologia edukacyjna',
          paragraphs: [
            'Na poziomie C1 zamiast ciągłego powtarzania „learn” czy „study” warto różnicować procesy: **acquire knowledge / skills** (nabywać wiedzę/umiejętności), **internalise concepts** (przyswajać pojęcia), **foster critical thinking** (rozwijać krytyczne myślenie) oraz **hone one’s analytical skills** (szlifować umiejętności analityczne).',
            'W opisach szkół wyższych i programów nauczania kluczowe są rozróżnienia między zajęciami obowiązkowymi (**compulsory / mandatory**) a fakultatywnymi (**optional / elective**), a także między pamięcią mechaniczną (**rote learning**) a nauczaniem przez praktykę i dociekanie (**inquiry-based learning**).',
          ],
        },
        {
          type: 'table',
          title: 'Rdzeniowe słownictwo B2+/C1 — Edukacja',
          headers: ['Słowo / Zwrot', 'Znaczenie', 'Przykład C1'],
          rows: [
            [
              '**curriculum** (lm. curricula)',
              'program nauczania (całościowy dla szkoły/kierunku)',
              'Coding and media literacy should be integrated into the national **curriculum**.',
            ],
            [
              '**syllabus**',
              'sylabus, szczegółowy program konkretnego przedmiotu',
              'The lecturer distributed the **syllabus** outlining assessment criteria and reading lists.',
            ],
            [
              '**rote learning**',
              'wkuwanie na pamięć bez głębszego zrozumienia',
              'Overemphasis on **rote learning** leaves students ill-prepared for open-ended problem solving.',
            ],
            [
              '**truancy**',
              'wagarowanie, nieusprawiedliwione opuszczanie zajęć',
              'Mentoring programmes have proved effective in tackling chronic **truancy**.',
            ],
            [
              '**vocational training**',
              'kształcenie zawodowe / branżowe',
              'High-quality **vocational training** offers a viable alternative to overcrowded university degrees.',
            ],
            [
              '**tuition fees**',
              'czesne (opłata za studia)',
              'Rising **tuition fees** deter candidates from low-income backgrounds from applying abroad.',
            ],
            [
              '**scholarship / grant**',
              'stypendium (za wyniki) / dotacja lub stypendium celowe',
              'She secured a full **scholarship** to pursue postgraduate research in Edinburgh.',
            ],
            [
              '**plagiarism**',
              'plagiat, przywłaszczenie cudzej pracy intelektualnej',
              'Universities deploy detection software to penalise **plagiarism** and AI-generated submissions.',
            ],
            [
              '**lifelong learning**',
              'uczenie się przez całe życie, kształcenie ustawiczne',
              'Rapid automation has turned **lifelong learning** from an ideal into an economic necessity.',
            ],
            [
              '**extracurricular activities**',
              'zajęcia pozalekcyjne / dodatkowe',
              'Participating in **extracurricular activities** fosters teamwork and leadership beyond the classroom.',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Egzaminy, oceny i ścieżka akademicka',
              desc: 'Słownictwo opisujące etapy studiów i formy zaliczeń: undergraduate, dissertation, continuous assessment, resit.',
              details: {
                summary:
                  'W zadaniach maturalnych trzeba umieć odróżnić studenta studiów licencjackich od magisterskich oraz różne formy oceniania.',
                bullets: [
                  '**undergraduate** (student I stopnia) vs **postgraduate** (student II/III stopnia)',
                  '**dissertation / thesis** — praca dyplomowa (licencjacka, magisterska lub doktorska)',
                  '**continuous assessment** — ocenianie ciągłe w trakcie semestru (zamiast jednego egzaminu końcowego)',
                  '**resit / retake an exam** — przystąpić do egzaminu poprawkowego',
                ],
                essayUse:
                  'W rozprawce o testach: „Replacing high-stakes final exams with **continuous assessment** could alleviate student burnout.”',
              },
            },
            {
              term: 'Nierówności edukacyjne i wsparcie ucznia',
              desc: 'Pojęcia społeczne: attainment gap, inclusive education, literacy rate, drop out.',
              details: {
                summary:
                  'CKE bardzo chętnie sięga po artykuły o dostępie do edukacji, analfabetyzmie funkcjonalnym i pomocy psychologiczno-pedagogicznej.',
                bullets: [
                  '**attainment gap** — luka w osiągnięciach edukacyjnych (np. między uczniami z różnych środowisk)',
                  '**literacy / numeracy** — umiejętność czytania i pisania / podstawowe umiejętności matematyczne',
                  '**dyslexia / learning difficulties** — dysleksja / trudności w uczeniu się',
                  '**dropout rate** — odsetek osób przerywających naukę przed jej ukończeniem',
                ],
                essayUse:
                  '„Targeted tutoring grants can narrow the **attainment gap** between urban and rural schools.”',
              },
            },
            {
              term: 'Nowoczesna dydaktyka i technologie w szkole',
              desc: 'Wyrażenia o metodach nauczania: blended learning, peer tutoring, interactive engagement, cognitive overload.',
              details: {
                summary:
                  'Temat cyfryzacji szkoły i roli AI w edukacji dominuje w arkuszach z lat 2023–2026.',
                bullets: [
                  '**blended learning** — nauczanie hybrydowe (łączenie zajęć stacjonarnych i online)',
                  '**cognitive overload** — przeciążenie poznawcze (zbyt dużo bodźców lub informacji naraz)',
                  '**critical thinking / digital literacy** — myślenie krytyczne / kompetencje cyfrowe',
                  '**tailored / personalised instruction** — nauczanie dopasowane do indywidualnego tempa',
                ],
                essayUse:
                  '„While **blended learning** increases flexibility, unguided screen time often causes **cognitive overload**.”',
              },
            },
            {
              term: 'Dyscyplina i postawy wobec nauki',
              desc: 'Różnice postaw uczniowskich: diligent, conscientious, complacent, expelled, suspended.',
              details: {
                summary:
                  'Precyzyjne określenia konsekwencji dyscyplinarnych oraz motywacji wewnętrznej ucznia.',
                bullets: [
                  '**diligent / studious** — pilny, pracowity',
                  '**complacent** — zadowolony z siebie, spoczywający na laurach',
                  '**be suspended** (zawieszony czasowo) vs **be expelled** (wydalony ze szkoły na stałe)',
                  '**intrinsic motivation** — motywacja wewnętrzna (z ciekawości, a nie dla oceny)',
                ],
                essayUse:
                  '„Grades alone rarely nurture **intrinsic motivation**; curious learners thrive when given meaningful autonomy.”',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'evn3-2',
      title: 'Kolokacje, Phrasal Verbs i Idiomy tematyczne',
      badge: 'Kolokacje i Idiomy',
      intro:
        'W języku angielskim czasowniki dotyczące szkoły i egzaminów tworzą ścisłe pary kolokacyjne. W Open Cloze i tłumaczeniu fragmentów najwięcej błędów wynika z dosłownego kalkowania polskich zwrotów („zdać na studia”, „zdobyć wykształcenie”, „zrobić notatki”).',
      blocks: [
        {
          type: 'prose',
          heading: 'Kalki z języka polskiego, które psują punkty na maturze',
          paragraphs: [
            'Po polsku „uczęszczamy na wykłady” (attend lectures — BEZ „on” czy „at”!), „robimy notatki” (take/make notes — nie: do notes!), „zdajemy egzamin” (pass an exam — wynik pozytywny; jeśli dopiero do niego podchodzimy: **sit / take an exam**).',
            'Równie ważny jest czasownik **graduate**: mówimy **graduate from university** (ukończyć uczelnię), a **graduate in Law** (ukończyć prawo jako kierunek).',
          ],
        },
        {
          type: 'table',
          title: 'Kolokacje, phrasal verbs i idiomy (Edukacja)',
          headers: ['Wyrażenie', 'Znaczenie po polsku', 'Przykład użycia C1'],
          rows: [
            [
              '**fall behind (with schoolwork)**',
              'mieć zaległości w nauce, zostawać w tyle',
              'After missing three weeks due to flu, she had to work hard not to **fall behind**.',
            ],
            [
              '**catch up on / with sth**',
              'nadrobić zaległości w czymś',
              'Recorded lectures allow absent students to **catch up on** missed material.',
            ],
            [
              '**drop out (of school/university)**',
              'rzucić szkołę / studia przed ukończeniem',
              'Financial hardship forces a worrying number of undergraduates to **drop out**.',
            ],
            [
              '**sail through an exam**',
              'zdać egzamin śpiewająco, bez wysiłku',
              'Having revised systematically all year, he **sailed through** his final oral exam.',
            ],
            [
              '**scrape through an exam**',
              'ledwo zdać, prześlizgnąć się przez egzamin o włos',
              'She barely revised and only managed to **scrape through** statistics with 51%.',
            ],
            [
              '**hand in / submit an assignment**',
              'oddać / złożyć pracę pisemną',
              'All term papers must be **handed in** by 5 p.m. on Friday.',
            ],
            [
              '**burn the midnight oil**',
              'świecić nocną lampkę, uczyć się lub pracować do późna w nocy',
              'Before finals, the library is packed with students **burning the midnight oil**.',
            ],
            [
              '**learn the ropes**',
              'poznać podstawy i zasady działania (np. na nowym kierunku lub stażu)',
              'First-year lab assistants need a few weeks to **learn the ropes**.',
            ],
            [
              '**with flying colours**',
              'śpiewająco, celująco, z najwyższym wyróżnieniem',
              'After months of mock tests, the entire class passed **with flying colours**.',
            ],
            [
              '**broaden one’s horizons**',
              'poszerzać horyzonty myślowe',
              'Student exchange schemes like Erasmus **broaden** young people’s cultural **horizons**.',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Zdać, oblać, przystąpić — rodzina czasowników egzaminacyjnych',
              desc: 'Precyzyjne użycie sit/take, pass, fail, resit, cram for w zależności od kontekstu.',
              details: {
                summary:
                  'Polskie „zdawać egzamin” znaczy jednocześnie „brać udział” i „uzyskać wynik pozytywny” — po angielsku to dwa różne słowa!',
                bullets: [
                  '**sit / take an exam** — przystępować do egzaminu (nie wiadomo jeszcze, z jakim skutkiem)',
                  '**pass an exam** — zdać egzamin (pozytywny wynik); **fail an exam** — oblać',
                  '**cram for an exam** — wkuwać na ostatnią chwilę tuż przed egzaminem',
                  '**revise for** (BrE) / **review for** (AmE) — powtarzać materiał do egzaminu',
                ],
                essayUse:
                  '„Students who **cram** the night before **sitting** an exam rarely retain information long-term.”',
              },
            },
            {
              term: 'Czasowniki formalne do wypracowań o edukacji',
              desc: 'Słownictwo na 3/3 pkt w zakresie środków: enrol in, major in, pursue a degree, conduct research.',
              details: {
                summary:
                  'Zamiast „go to university to learn biology”, używaj akademickich kolokacji czasownikowych.',
                bullets: [
                  '**enrol in / on a course** — zapisać się na kurs (BrE często enrol on, AmE enroll in)',
                  '**pursue a degree in** / **major in** — studiować dany kierunek / mieć główną specjalizację z',
                  '**conduct / carry out research** — prowadzić badania naukowe (NIE: make research!)',
                  '**acquire proficiency in** — osiągnąć biegłość w jakiejś dziedzinie',
                ],
                essayUse:
                  '„More young adults **enrol on** online micro-credentials while **pursuing** full-time careers.”',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'evn3-3',
      title: 'Słowotwórstwo, False Friends i Pułapki CKE',
      badge: 'Słowotwórstwo i Pułapki',
      intro:
        'W zadaniach Word Formation z obszaru edukacji CKE bardzo często sprawdza pisownię nazw przedmiotów i ról akademickich oraz różnicę między wyrazami o wspólnym rdzeniu, lecz zupełnie innym zakresie znaczeniowym.',
      blocks: [
        {
          type: 'table',
          title: 'Rodziny wyrazów CKE — Edukacja i Nauka',
          headers: ['Rdzeń (Base)', 'Rzeczownik', 'Przymiotnik / Przysłówek', 'Czasownik / Uwagi CKE'],
          rows: [
            [
              '**EDUCATE**',
              'education / **educator**',
              'educational / **uneducated**',
              '**educate** (kształcić). „System edukacji” = **educational system** lub **education system**.',
            ],
            [
              '**LITERATE**',
              '**literacy** / **illiteracy**',
              'literate / **illiterate**',
              'Przedrostek przeczący dla l-: **il-** (**illiterate** = niepiśmienny, analfabeta).',
            ],
            [
              '**QUALIFY**',
              '**qualification(s)**',
              'qualified / **unqualified**',
              '**qualify** (uzyskać kwalifikacje). Uwaga na pisownię: -li-fi-ca-tion.',
            ],
            [
              '**COMPETE**',
              'competition / **competence**',
              'competitive / **competent**',
              'Uwaga na dwie gałęzie: **competition** (rywalizacja) vs **competence** (kompetencja)!',
            ],
            [
              '**KNOW**',
              '**knowledge**',
              '**knowledgeable** / unknown',
              'Uwaga: **knowledge** jest niepoliczalne! Przymiotnik = **knowledgeable** (mający dużą wiedzę).',
            ],
            [
              '**SCHOLAR**',
              '**scholarship**',
              '**scholarly**',
              'Uwaga: **scholar** to uczony/badacz (lub stypendysta), a nie zwykły uczeń szkoły podstawowej!',
            ],
            [
              '**ATTEND**',
              '**attendance** / **attention**',
              'attentive / **inattentive**',
              '**attendance** = frekwencja na zajęciach; **attention** = skupienie uwagi.',
            ],
            [
              '**EXCEL**',
              '**excellence**',
              '**excellent** / excellently',
              '**excel (at/in)** — celować w czymś. Podwójne „l” w excellence / excellent!',
            ],
          ],
        },
        {
          type: 'table',
          title: 'False Friends — Szkoła i Uczelnia',
          headers: ['Słowo angielskie', 'Błędne skojarzenie', 'Prawdziwe znaczenie'],
          rows: [
            [
              '**lecture**',
              'lektura szkolna',
              '**wykład** na uczelni („lektura obowiązkowa” to **set book / compulsory reading**).',
            ],
            [
              '**pupil** vs **student**',
              'student tylko na studiach / każdy uczeń to student',
              'W BrE **pupil** = uczeń szkoły podstawowej (czasem średniej); **student** = uczeń szkoły średniej lub student uczelni.',
            ],
            [
              '**schooling** / **education** vs **edukacja**',
              '„wychowanie” = education',
              '**education** = kształcenie formalne; **upbringing** = wychowanie domowe i kształtowanie wartości!',
            ],
            [
              '**note** vs **grade / mark**',
              'nota / ocena w dzienniku',
              'Ocena szkolna w BrE to **mark**, w AmE **grade** (nie: note!). **Notes** to notatki z lekcji.',
            ],
            [
              '**faculty**',
              'fakultet (zajęcia dodatkowe)',
              '**wydział na uczelni** lub kadra akademicka („przedmiot fakultatywny” to **elective / optional subject**).',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapki CKE w dziale Edukacja',
          items: [
            '**Research i Knowledge są niepoliczalne**: nigdy nie mów „a research”, „researches” ani „knowledges”. Zamiast tego użyj **a piece of research** / **a study** oraz **a wealth of knowledge**.',
            '**Learn vs Teach vs Study**: nauczyciel **teaches** (uczy kogoś), uczeń **learns** (nabywa umiejętność, np. learn Spanish) lub **studies** (studiuje / uczy się przedmiotu lub do egzaminu).',
            '**Public school w Wielkiej Brytanii**: uwaga kulturowa CKE! W UK tradycyjna „public school” to w rzeczywistości elitarna, płatna szkoła prywatna (jak Eton), natomiast bezpłatna szkoła państwowa to **state school** (w USA odwrotnie: public school = szkoła państwowa).',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'evf3-1',
      front: 'rote learning',
      back: '**wkuwanie na pamięć** (mechaniczne zapamiętywanie bez zrozumienia)',
      hint: 'Często krytykowane w rozprawkach o reformie systemu edukacji.',
      category: 'metody nauczania',
      speak: 'Modern classrooms are moving away from rote learning towards critical inquiry.',
    },
    {
      id: 'evf3-2',
      front: 'curriculum vs syllabus',
      back: '**curriculum** = ogólny program nauczania całej szkoły; **syllabus** = szczegółowy program pojedynczego przedmiotu',
      hint: 'Liczba mnoga od curriculum to curricula.',
      category: 'system edukacji',
      speak: 'Environmental studies should be embedded in the national curriculum.',
    },
    {
      id: 'evf3-3',
      front: 'truancy',
      back: '**wagarowanie, nieusprawiedliwiona absencja w szkole** (osoba: truant)',
      hint: 'Kolokacja: tackle truancy / play truant.',
      category: 'szkoła',
      speak: 'The school introduced mentoring to reduce chronic truancy.',
    },
    {
      id: 'evf3-4',
      front: 'vocational training',
      back: '**kształcenie zawodowe / branżowe**',
      hint: 'Kontrastowane z wykształceniem ogólnym (academic education).',
      category: 'ścieżki kształcenia',
      speak: 'Germany is widely praised for its dual system of vocational training.',
    },
    {
      id: 'evf3-5',
      front: 'attainment gap',
      back: '**luka w osiągnięciach edukacyjnych** (różnica wyników między grupami uczniów)',
      hint: 'Często w kontekście wyrównywania szans edukacyjnych.',
      category: 'polityka edukacyjna',
      speak: 'After-school tutoring can help close the attainment gap.',
    },
    {
      id: 'evf3-6',
      front: 'tuition fees',
      back: '**czesne** (opłata za naukę na uczelni lub w szkole prywatnej)',
      hint: 'Zawsze w liczbie mnogiej: fees.',
      category: 'studia',
      speak: 'Many undergraduates take out loans to cover rising tuition fees.',
    },
    {
      id: 'evf3-7',
      front: 'fall behind (with schoolwork)',
      back: '**mieć zaległości w nauce, zostawać w tyle za grupą**',
      hint: 'Przeciwieństwo: catch up with / on.',
      category: 'phrasal verb',
      speak: 'If you miss two weeks of lectures, it is easy to fall behind.',
    },
    {
      id: 'evf3-8',
      front: 'sail through vs scrape through',
      back: '**sail through** = zdać śpiewająco; **scrape through** = ledwo zdać o włos',
      hint: 'Świetna para kontrastowa do opisu wyników egzaminów.',
      category: 'idiomy egzaminacyjne',
      speak: 'While Maya sailed through the chemistry exam, Leo barely scraped through.',
    },
    {
      id: 'evf3-9',
      front: 'burn the midnight oil',
      back: '**uczyć się lub pracować do późna w nocy**',
      hint: 'Nawiązuje do dawnych lamp oliwnych.',
      category: 'idiom',
      speak: 'Students are burning the midnight oil ahead of their final exams.',
    },
    {
      id: 'evf3-10',
      front: 'lecture (False Friend!)',
      back: '**wykład akademicki** (NIE: lektura szkolna! Lektura = set book / assigned reading)',
      hint: 'Kolokacja: attend a lecture (bez przyimka!).',
      category: 'false friend',
      speak: 'Attendance at the morning lecture is compulsory for first-year students.',
    },
    {
      id: 'evf3-11',
      front: 'literate → illiteracy',
      back: '**piśmienny → analfabetyzm** (przymiotnik przeczący: illiterate)',
      hint: 'Rdzeń na literę l- przyjmuje przedrostek il-.',
      category: 'słowotwórstwo',
      speak: 'Adult literacy programmes have sharply reduced illiteracy in the region.',
    },
    {
      id: 'evf3-12',
      front: 'knowledgeable',
      back: '**mający rozległą wiedzę, dobrze zorientowany, oczytany**',
      hint: 'Uwaga na pisownię: knowledge + able (nie pomijaj „e” po „g”!).',
      category: 'słowotwórstwo',
      speak: 'Our history tutor is remarkably knowledgeable about nineteenth-century Europe.',
    },
  ],

  quiz: [
    {
      id: 'evq3-1',
      q: 'Które zdanie jest całkowicie poprawne pod względem kolokacji i gramatyki CKE?',
      options: [
        'Professors at our university make a lot of research on AI.',
        'I must attend on two lectures before handing in my essay.',
        'She conducted extensive research before submitting her dissertation.',
        'He gained many knowledges during his gap year abroad.',
      ],
      correct: 2,
      explanation:
        'Poprawne kolokacje to **conduct / carry out research** (nie: make research), **attend lectures** (bez przyimka „on”) oraz niepoliczalne **knowledge** (bez liczby mnogiej).',
      examTip:
        'W rozprawkach o nauce i edukacji zamieniaj „do/make research” na **conduct research**.',
    },
    {
      id: 'evq3-2',
      q: 'Co oznacza wyrażenie „to scrape through an exam”?',
      options: [
        'Oblać egzamin z powodu braku przygotowania',
        'Zdać egzamin z najwyższym wyróżnieniem',
        'Zdać egzamin ledwo, o włos, na najniższą ocenę pozytywną',
        'Zostać przyłapanym na ściąganiu podczas egzaminu',
      ],
      correct: 2,
      explanation:
        '**Scrape through** oznacza ledwo się prześlizgnąć i uzyskać minimalny próg zaliczenia. Przeciwieństwem jest **sail through** (zdać gładko i bez trudu).',
      examTip:
        'W zadaniach na słuchanie rozmówcy często opisują wyniki testów idiomami zamiast podawać konkretny procent.',
    },
    {
      id: 'evq3-3',
      q: 'Uzupełnij zdanie poprawną formą słowa **LITERATE**: „Despite free primary schooling, functional ______ remains a serious barrier to employment.”',
      options: ['unliteracy', 'inliteracy', 'illiteracy', 'disliteracy'],
      correct: 2,
      explanation:
        'Wyrazy zaczynające się na **l-** tworzą przeczenie przedrostkiem **il-**: **illiterate** (niepiśmienny) i **illiteracy** (analfabetyzm).',
      examTip:
        'Zapamiętaj zestaw z przedrostkiem il-: illegal, illogical, illegible, illiterate, illiteracy.',
    },
    {
      id: 'evq3-4',
      q: 'Który angielski wyraz odpowiada polskiemu słowu „wychowanie” (np. w domu rodzinnym)?',
      options: ['education', 'upbringing', 'schooling', 'curriculum'],
      correct: 1,
      explanation:
        '**Upbringing** oznacza wychowanie w rodzinie i wpajanie norm moralnych, podczas gdy **education** odnosi się głównie do kształcenia i edukacji formalnej.',
      examTip:
        'To bardzo częsta pułapka przy tłumaczeniu tematów o roli rodziców i szkoły w rozprawce.',
    },
    {
      id: 'evq3-5',
      q: 'Uzupełnij lukę odpowiednim przyimkiem: „Having been hospitalised for a month, Oliver had to work twice as hard to catch up ______ his classmates.”',
      options: ['to', 'on', 'with', 'for'],
      correct: 2,
      explanation:
        'Z osobami (np. his classmates, the rest of the group) łączymy **catch up with somebody** (dogonić kogoś). Z materiałem lub pracą możemy użyć **catch up on** (nadrobić zaległości w czymś).',
      examTip:
        'W Open Cloze odróżniaj: catch up **with** a person vs catch up **on** missed work/sleep.',
    },
    {
      id: 'evq3-6',
      q: 'Jak po angielsku nazywa się „wkuwanie na pamięć” krytykowane we współczesnej pedagogice?',
      options: ['blended learning', 'rote learning', 'lifelong learning', 'peer tutoring'],
      correct: 1,
      explanation:
        '**Rote learning** to mechaniczne powtarzanie i zapamiętywanie faktów bez rozumienia zależności między nimi.',
      examTip:
        'Rote learning świetnie sprawdza się jako kontrast dla **critical thinking** i **hands-on experience**.',
    },
    {
      id: 'evq3-7',
      q: 'Który wyraz oznacza „wydalenie ucznia ze szkoły na stałe” (w odróżnieniu od czasowego zawieszenia)?',
      options: ['suspended', 'excluded temporarily', 'expelled', 'enrolled'],
      correct: 2,
      explanation:
        '**Expel** (forma bierna: be expelled from school) to trwałe usunięcie ze szkoły. Czasowe zawieszenie w prawach ucznia to **suspend**.',
      examTip:
        'Zwróć uwagę na podwojenie „l” w formach przeszłych: expel → **expelled**, enrol → **enrolled** (BrE).',
    },
    {
      id: 'evq3-8',
      q: 'Wskaż poprawny przymiotnik od słowa **KNOWLEDGE**: „Students praised Dr Green for being approachable and deeply ______.”',
      options: ['knowledgable', 'knowledgeable', 'knowledgeful', 'knowable'],
      correct: 1,
      explanation:
        'Poprawna pisownia to **knowledgeable** — litera **e** po „g” zostaje zachowana przed przyrostkiem **-able**, aby zachować miękkie brzmienie spółgłoski.',
      examTip:
        'Podobnie w innych wyrazach CKE: **manageable**, **noticeable**, **changeable**.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engv-03-1',
      topicId: 'evn3-3',
      year: 2024,
      source: 'CKE PR • Trening maturalny',
      title: 'Word Formation — Kompetencje i uczestnictwo',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij lukę odpowiednią formą wyrazu w nawiasie:\n\n„Consistent class ______ (ATTEND) is strongly correlated with higher scores in continuous assessment.”',
      inputLabel: 'Wpisz brakujące słowo:',
      placeholder: 'np. attendance',
      expectedText: ['attendance'],
      officialAnswer: 'attendance',
      hint: 'Chodzi o obecność / frekwencję na zajęciach (nie o uwagę „attention”). Jaki przyrostek rzeczownikowy pasuje do czasownika ATTEND?',
      solutionSteps: [
        'Krok 1: Po przymiotniku „Consistent” i rzeczowniku „class” jako podmiot zdania musi wystąpić rzeczownik.',
        'Krok 2: Od czasownika ATTEND pochodzą dwa rzeczowniki: attention (uwaga) oraz **attendance** (obecność, frekwencja).',
        'Krok 3: W kontekście „class ...” i oceniania ciągłego jedynym logicznym wyborem jest **attendance** (z końcówką -ance, nie -ence!).',
      ],
      ckeKey: [
        '1 pkt — poprawna forma i pisownia: **attendance**.',
        '0 pkt — **attention** (błąd semantyczny) lub błędny zapis „attendence”.',
      ],
    },
    {
      id: 'cke-engv-03-2',
      topicId: 'evn3-2',
      year: 2025,
      source: 'CKE PR • Trening maturalny',
      title: 'Open Cloze — Studia i ukończenie kierunku',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij lukę JEDNYM wyrazem:\n\n„After graduating ______ Oxford University with a degree in biochemistry, she moved to Basel to join a research institute.”',
      inputLabel: 'Wpisz brakujący wyraz:',
      placeholder: 'np. from',
      expectedText: ['from'],
      officialAnswer: 'from',
      hint: 'Po „graduating” stoi nazwa uczelni („Oxford University”). Jaki przyimek łączy się z nazwą ukończonej szkoły lub uczelni?',
      solutionSteps: [
        'Czasownik „graduate” wymaga różnych przyimków zależnie od tego, co stoi dalej:',
        '• nazwa uczelni / szkoły → **graduate from** Oxford University,',
        '• nazwa kierunku → graduate in biochemistry.',
        'Tutaj bezpośrednio po luce widnieje nazwa uczelni, więc poprawna odpowiedź to **from**.',
      ],
      ckeKey: [
        '1 pkt — wpisanie wyrazu **from**.',
        '0 pkt — wpisanie „of”, „at” lub „in”.',
      ],
    },
    {
      id: 'cke-engv-03-3',
      topicId: 'evn3-2',
      year: 2026,
      source: 'CKE PR • Trening maturalny',
      title: 'Parafraza ze słowem kluczem — Zaległości w nauce',
      maxPoints: 1,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij drugie zdanie, używając podanego słowa w niezmienionej formie (wpisz od 2 do 5 słów).\n\nZdanie wyjściowe: „If you skip too many seminars, you will not keep pace with the rest of the group.”\nSłowo klucz: **BEHIND**\nZdanie do uzupełnienia: „If you skip too many seminars, you ______________________ the rest of the group.”',
      inputLabel: 'Wpisz brakujący fragment (2–5 słów):',
      placeholder: 'np. will fall behind',
      expectedText: ['will fall behind', 'will fall behind with'],
      officialAnswer: 'will fall behind (lub will fall behind with)',
      hint: 'Zastąp „will not keep pace with” odpowiednim czasownikiem frazowym z wyrazem BEHIND, zachowując czas przyszły (I tryb warunkowy).',
      solutionSteps: [
        'Zdanie jest w I trybie warunkowym („If you skip..., you will...”).',
        'Znaczenie „nie nadążać za grupą / zostać w tyle” oddaje phrasal verb **fall behind** (lub fall behind with).',
        'Łącząc z operatorem przyszłości otrzymujemy **will fall behind** (3 słowa — mieści się w limicie 2–5 słów).',
      ],
      ckeKey: [
        '1 pkt — poprawna forma z zachowaniem czasu przyszłego: **will fall behind** (akceptowane także **will fall behind with**).',
        '0 pkt — pominięcie „will” lub błędny czasownik (np. „will stay behind”).',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Dział 3: Edukacja',
    timeLimitMin: 12,
    description:
      'Rozwiąż 5 zadań maturalnych (słowotwórstwo, luki, tłumaczenia i wybór wielokrotny) w 12 minut.',
    tasks: [
      {
        id: 'ex-engv-03-1',
        title: 'Word Formation — Analfabetyzm i dostęp do nauki',
        maxPoints: 1,
        prompt:
          'Uzupełnij lukę właściwą formą słowa w nawiasie:\n\n„Expanding access to community libraries helped halve adult ______ (LITERATE) within a decade.”',
        roundingRule: 'Wpisz jeden wyraz po angielsku.',
        expectedText: ['illiteracy'],
        officialAnswer: 'illiteracy',
        shortExplanation:
          'Kontekst zmniejszania zjawiska o połowę („halve adult...”) wskazuje na rzeczownik przeczący: LITERATE → **illiteracy**.',
      },
      {
        id: 'ex-engv-03-2',
        title: 'Wybór wielokrotny — Kolokacje badawcze',
        maxPoints: 1,
        prompt:
          'Wybierz czasownik poprawnie uzupełniający zdanie:\n\n„Undergraduates are encouraged to ______ independent research in their final year.”',
        options: ['make', 'conduct', 'invent', 'produce'],
        correct: 1,
        officialAnswer: 'conduct',
        shortExplanation:
          'Naturalna kolokacja akademicka to **conduct research** (lub carry out research) — nigdy „make research”.',
      },
      {
        id: 'ex-engv-03-3',
        title: 'Open Cloze — Wypisanie się ze studiów',
        maxPoints: 1,
        prompt:
          'Wpisz JEDEN brakujący wyraz:\n\n„Nearly a quarter of engineering freshmen drop ______ before completing their second semester.”',
        roundingRule: 'Wpisz wyłącznie jeden wyraz.',
        expectedText: ['out'],
        officialAnswer: 'out',
        shortExplanation:
          'Rzucić studia lub szkołę przed końcem to **drop out** (rzeczownik: dropout).',
      },
      {
        id: 'ex-engv-03-4',
        title: 'Wybór wielokrotny — Idiomy egzaminacyjne',
        maxPoints: 1,
        prompt:
          'Które zdanie oznacza, że kandydat zdał egzamin śpiewająco i bez większego wysiłku?',
        options: [
          'He barely scraped through the entrance test.',
          'He fell behind with the entrance test.',
          'He sailed through the entrance test.',
          'He crammed for the entrance test.',
        ],
        correct: 2,
        officialAnswer: 'He sailed through the entrance test.',
        shortExplanation:
          '**Sail through** znaczy zdać gładko i z doskonałym wynikiem; **scrape through** znaczy ledwo zdać.',
      },
      {
        id: 'ex-engv-03-5',
        title: 'Tłumaczenie fragmentu — Ocenianie i wykłady',
        maxPoints: 1,
        prompt:
          'Przetłumacz fragment w nawiasie (użyj poznanego słownictwa B2+/C1):\n\n„Instead of relying solely on (wkuwaniu na pamięć) ______, teachers should promote inquiry-based projects.”',
        roundingRule: 'Wpisz 2 wyrazy po angielsku.',
        expectedText: ['rote learning', 'memorising things'],
        officialAnswer: 'rote learning',
        shortExplanation:
          '„Wkuwanie na pamięć” to stały termin pedagogiczny **rote learning**.',
      },
    ],
  },
};
