export const ev02MiejsceZamieszkania = {
  id: 'engv-02',
  displayNum: 2,
  code: 'DZIAŁ 2',
  title: 'Miejsce zamieszkania: dom, wynajem, urbanizacja i architektura',
  subtitle:
    'Słownictwo B2+/C1 opisujące standard mieszkań, rynek najmu, gentryfikację, planowanie przestrzenne, kryzys mieszkaniowy i życie na wsi oraz w metropolii.',
  duration: '3–4 h',
  xp: 220,

  notes: [
    {
      id: 'evn2-1',
      title: 'Słownictwo rdzeniowe B2+/C1: architektura, najem i urbanizacja',
      badge: 'Słownictwo C1',
      intro:
        'W zadaniach maturalnych CKE PR temat mieszkania rzadko ogranicza się do nazw mebli. Obejmuje on **politykę mieszkaniową, przystępność cenową, rewitalizację dzielnic, suburbanizację** oraz jakość przestrzeni publicznej.',
      blocks: [
        {
          type: 'prose',
          heading: 'Od opisu pokoju do analizy miejskich wyzwań',
          paragraphs: [
            'W tekstach publicystycznych i rozprawkach maturalnych często pojawiają się zjawiska takie jak **urban sprawl** (niekontrolowane rozlewanie się przedmieść), **gentrification** (wypieranie uboższych mieszkańców przez zamożniejszych po rewitalizacji dzielnicy) oraz **affordable housing** (mieszkania w przystępnej cenie).',
            'Opisując stan techniczny budynku lub standard wnętrza, warto zastępować proste przymiotniki (old, big, broken) wyrażeniami C1: **dilapidated** (zniszczony, chylący się ku upadkowi), **spacious** (przestronny), **cramped** (ciasny) czy **mod cons** (współczesne udogodnienia).',
          ],
        },
        {
          type: 'table',
          title: 'Rdzeniowe słownictwo B2+/C1 — Miejsce zamieszkania',
          headers: ['Słowo / Zwrot', 'Znaczenie', 'Przykład C1'],
          rows: [
            [
              '**dilapidated**',
              'zniszczony, podupadły, wymagający pilnego remontu',
              'The council allocated funds to restore several **dilapidated** nineteenth-century tenements.',
            ],
            [
              '**cramped**',
              'ciasny, zatłoczony, dający mało swobody',
              'Many young professionals endure **cramped** studio flats in order to live close to the city centre.',
            ],
            [
              '**spacious**',
              'przestronny, obszerny',
              'The loft features a **spacious** open-plan kitchen flooded with natural light.',
            ],
            [
              '**tenancy / lease**',
              'najem / umowa najmu (określająca czas i warunki)',
              'Before signing a twelve-month **lease**, inspect the inventory list carefully.',
            ],
            [
              '**security deposit**',
              'kaucja zwrotna za wynajem mieszkania',
              'The landlord refused to return the **security deposit**, citing minor scratches on the parquet.',
            ],
            [
              '**eviction**',
              'eksmisja (przymusowe usunięcie lokatora)',
              'Stricter tenant protection laws have significantly reduced unjust **evictions**.',
            ],
            [
              '**urban sprawl**',
              'chaotyczne rozlewanie się zabudowy miejskiej na przedmieścia',
              'Unchecked **urban sprawl** destroys surrounding farmland and forces residents into long commutes.',
            ],
            [
              '**gentrification**',
              'gentryfikacja (podnoszenie statusu dzielnicy kosztem dawnych mieszkańców)',
              'While **gentrification** brings trendy cafés and lower crime, it also drives rents beyond locals’ reach.',
            ],
            [
              '**amenities**',
              'udogodnienia i infrastruktura w okolicy (sklepy, parki, przychodnie)',
              'Families prioritise neighbourhoods with reliable public transport and local **amenities**.',
            ],
            [
              '**outskirts**',
              'obrzeża, peryferia miasta (zawsze w liczbie mnogiej!)',
              'New logistics parks are typically located on the **outskirts** of major conurbations.',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Rynek najmu i własność nieruchomości',
              desc: 'Kluczowe role i pojęcia prawno-finansowe: landlord, tenant, mortgage, utilities, eviction.',
              details: {
                summary:
                  'Temat wynajmu mieszkania przez studentów lub młodych dorosłych pojawia się regularnie w listach formalnych (reklamacje, spory z właścicielem) i słuchaniu.',
                bullets: [
                  '**landlord / landlady** — właściciel wynajmowanego lokalu; **tenant** — najemca, lokator',
                  '**mortgage** — kredyt hipoteczny (wymowa z niemym t!); **instalment** — rata',
                  '**utility bills / utilities** — opłaty za media (prąd, wodę, ogrzewanie)',
                  '**furnished / unfurnished** — umeblowane / nieumeblowane',
                ],
                essayUse:
                  'W rozprawce lub liście: „Skyrocketing rents make it virtually impossible for young **tenants** to save enough for a **mortgage** deposit.”',
              },
            },
            {
              term: 'Typy zabudowy i style architektury',
              desc: 'Od domków jednorodzinnych po zabytkowe kamienice: detached, semi-detached, terraced, high-rise, listed building.',
              details: {
                summary:
                  'Precyzyjne nazwy typów budynków pozwalają uniknąć nadużywania słowa „house” lub „block”.',
                bullets: [
                  '**detached house** (wolnostojący) vs **semi-detached house** (bliźniak) vs **terraced house** (szeregowiec)',
                  '**high-rise block** / **tower block** — wieżowiec mieszkalny',
                  '**listed building** — budynek wpisany do rejestru zabytków (chroniony prawnie)',
                  '**eyesore** — szkaradzieństwo architektoniczne szpecące okolicę',
                ],
                essayUse:
                  'W artykule o architekturze: „Converting **listed** industrial warehouses into cultural hubs preserves heritage while avoiding urban **eyesores**.”',
              },
            },
            {
              term: 'Miasto kontra przedmieścia i wieś',
              desc: 'Kontrasty społeczne i przestrzenne: vibrant, bustling, commuter belt, rural depopulation.',
              details: {
                summary:
                  'Jeden z najczęstszych tematów rozprawek za i przeciw na maturze rozszerzonej.',
                bullets: [
                  '**bustling / vibrant** — tętniący życiem (o dzielnicy lub centrum)',
                  '**commuter belt / dormitory town** — sypialnia podmiejska, skąd większość dojeżdża do pracy',
                  '**rural depopulation** — wyludnianie się obszarów wiejskich',
                  '**pedestrianised zone** / **green spaces** — strefa wyłączona z ruchu kołowego, tereny zielone',
                ],
                essayUse:
                  '„Although **commuter belts** offer tranquillity and larger gardens, reliance on private cars worsens congestion and air quality.”',
              },
            },
            {
              term: 'Stan techniczny i remonty',
              desc: 'Słownictwo przydatne w listach zażaleń i opisach wnętrz: damp, draughty, soundproofing, refurbish.',
              details: {
                summary:
                  'Gdy piszesz formalny list z reklamacją wynajętego mieszkania lub akademika, te słowa budują naturalny rejestr C1.',
                bullets: [
                  '**damp** (wilgotny, zagrzybiony), **draughty** (przewiewny, z nieszczelnymi oknami)',
                  '**in a state of disrepair** — w stanie ruiny / poważnego zaniedbania',
                  '**renovate / refurbish** — odnawiać, modernizować wnętrze',
                  '**adequate soundproofing / insulation** — odpowiednia izolacja akustyczna / termiczna',
                ],
                essayUse:
                  'W liście formalnym: „The flat was advertised as newly **refurbished**, yet the windows remain **draughty** and the bathroom walls show signs of **damp**.”',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'evn2-2',
      title: 'Kolokacje, Phrasal Verbs i Idiomy tematyczne',
      badge: 'Kolokacje i Idiomy',
      intro:
        'W kontekście domu i miasta angielski obfituje w czasowniki frazowe dotyczące przeprowadzki, remontu i urządzania przestrzeni oraz w idiomy wyrażające poczucie bezpieczeństwa lub przytłoczenia.',
      blocks: [
        {
          type: 'prose',
          heading: 'Kolokacje z czasownikami ruchu i zamieszkania',
          paragraphs: [
            'W zadaniach na poprawność środków językowych maturzyści często mylą **reside in** (zamieszkiwać formalnie) z **inhabit** (zamieszkiwać bez przyimka in!) oraz **move in** (wprowadzić się) z **settle into** (zadomowić się w nowym miejscu).',
            'Zwróć też uwagę na przyimek przy **outskirts**: zawsze mówimy **on the outskirts of** (na obrzeżach), nigdy „in the outskirts”.',
          ],
        },
        {
          type: 'table',
          title: 'Kolokacje, phrasal verbs i idiomy (Miejsce zamieszkania)',
          headers: ['Wyrażenie', 'Znaczenie po polsku', 'Przykład użycia C1'],
          rows: [
            [
              '**do up a flat / property**',
              'wyremontować, odnowić mieszkanie lub dom',
              'They bought a cheap cottage in need of repair and spent two years **doing it up**.',
            ],
            [
              '**move in / move out**',
              'wprowadzić się / wyprowadzić się',
              'The outgoing tenants must **move out** before Friday so the cleaners can prepare the flat.',
            ],
            [
              '**settle into a new neighbourhood**',
              'zadomowić się, przywyknąć do nowej okolicy',
              'Community gardens help newcomers **settle into** unfamiliar neighbourhoods.',
            ],
            [
              '**put someone up**',
              'przenocować kogoś, udzielić komuś gościny',
              'Could you **put me up** for a couple of nights while my flat is being repainted?',
            ],
            [
              '**fall into disrepair**',
              'popaść w ruinę, zostać zaniedbanym',
              'Without regular maintenance, historic villas quickly **fall into disrepair**.',
            ],
            [
              '**make oneself at home**',
              'rozgościć się, poczuć się jak u siebie',
              'Please take off your coat and **make yourself at home** while I make some tea.',
            ],
            [
              '**on one’s doorstep**',
              'tuż pod nosem, bardzo blisko miejsca zamieszkania',
              'Living near a park means having fresh air and jogging paths right **on your doorstep**.',
            ],
            [
              '**a home from home**',
              'miejsce, w którym czujemy się tak dobrze jak we własnym domu',
              'The small family-run guesthouse felt like **a home from home**.',
            ],
            [
              '**close-knit community**',
              'zżyta, solidarna społeczność lokalna',
              'Growing up in a **close-knit** village gives children a strong sense of belonging.',
            ],
            [
              '**within walking distance of**',
              'w zasięgu krótkiego spaceru od czegoś',
              'The apartment is **within walking distance of** the underground station.',
            ],
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Pułapki przyimkowe w opisach lokalizacji',
              desc: 'Poprawne przyimki: on the outskirts, in the suburbs, on the third floor, at the heart of.',
              details: {
                summary:
                  'Błędny przyimek przy opisie położenia budynku to jeden z najczęstszych powodów utraty punktu w Open Cloze.',
                bullets: [
                  '**on the outskirts of** the city (ale: **in the suburbs** / **in a residential area**)',
                  '**on the ground / first floor** (na parterze / pierwszym piętrze — zawsze „on”)',
                  '**overlook a park / courtyard** (wychodzić oknem na park — BEZ przyimka! Nie: overlook on)',
                  '**situated in the heart of** / **tucked away in a quiet alley**',
                ],
                essayUse:
                  'W opisie i liście: „My balcony **overlooks** a tranquil courtyard rather than a noisy arterial road.”',
              },
            },
            {
              term: 'Dom jako przestrzeń emocjonalna i społeczna',
              desc: 'Idiomy przydatne w rozprawce i artykule: hit close to home, safe haven, hustle and bustle.',
              details: {
                summary:
                  'Zamiast powtarzać „the city is noisy and stressful”, użyj idiomów oddających tempo metropolii i azyl domowy.',
                bullets: [
                  '**the hustle and bustle** of city life — zgiełk i pośpiech wielkiego miasta',
                  '**a safe haven** / **sanctuary** — bezpieczna przystań, azyl',
                  '**hit close to home** — zaboleć, dotknąć osobiście (bo dotyczy bliskich spraw)',
                  '**get on like a house on fire** (o sąsiadach/współlokatorach) — świetnie się dogadywać od pierwszego spotkania',
                ],
                essayUse:
                  '„For many remote workers, home has ceased to be **a sanctuary** from **the hustle and bustle** of professional life.”',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'evn2-3',
      title: 'Słowotwórstwo, False Friends i Pułapki CKE',
      badge: 'Słowotwórstwo i Pułapki',
      intro:
        'W tym dziale słowotwórstwo CKE często sprawdza nieregularne zmiany samogłosek (np. **high → height**, **wide → width**) oraz nazwy mieszkańców i procesów urbanistycznych.',
      blocks: [
        {
          type: 'table',
          title: 'Rodziny wyrazów CKE — Dom, Miasto, Przestrzeń',
          headers: ['Rdzeń (Base)', 'Rzeczownik', 'Przymiotnik / Przysłówek', 'Czasownik / Uwagi CKE'],
          rows: [
            [
              '**INHABIT**',
              '**inhabitant** (mieszkaniec)',
              'inhabited / **uninhabitable**',
              'Uwaga na różnicę: **uninhabited** (niezamieszkany) vs **uninhabitable** (nienadający się do zamieszkania)!',
            ],
            [
              '**RESIDE**',
              '**residence**, **resident**',
              '**residential**',
              '„Dzielnica mieszkaniowa” = **residential area** (nie: resident area).',
            ],
            [
              '**SPACIOUS**',
              'space / **spaciousness**',
              'spacious / **spaciously**',
              'Uwaga: **space** nie ma „i”, ale przymiotnik **spacious** już ma!',
            ],
            [
              '**HIGH / WIDE**',
              '**height** / **width**',
              'high / wide',
              '**heighten** (podnosić, potęgować) / **widen** (poszerzać). Częsty pewniak CKE!',
            ],
            [
              '**MAINTAIN**',
              '**maintenance**',
              'maintainable',
              'Pułapka ortograficzna: **maintain** (-ai-), ale **maintenance** (-e-, bez „i” w środku!).',
            ],
            [
              '**AFFORD**',
              '**affordability**',
              '**affordable** / unaffordable',
              'Kluczowa kolokacja maturalna: **affordable housing**.',
            ],
            [
              '**CROWD**',
              'crowd',
              'crowded / **overcrowded**',
              '„Przeludniony” w zadaniach o miastach to **overcrowded** (z przedrostkiem over-).',
            ],
            [
              '**DECORATE**',
              'decoration / **redecoration**',
              'decorative',
              '**redecorate** (odnowić mieszkanie, pomalować ściany — NIE: renovate, jeśli chodzi tylko o wystrój).',
            ],
          ],
        },
        {
          type: 'table',
          title: 'False Friends — Dom, Wynajem i Miasto',
          headers: ['Słowo angielskie', 'Błędne skojarzenie', 'Prawdziwe znaczenie'],
          rows: [
            [
              '**pension**',
              'pensjonat',
              '**emerytura / renta** („pensjonat” to **guesthouse / B&B**).',
            ],
            [
              '**block** (o mieszkaniu)',
              'blok mieszkalny (samo słowo)',
              'Samo **block** często znaczy kwartał ulic; na blok mieszkalny mówimy **block of flats** lub **apartment building**.',
            ],
            [
              '**rent** vs **hire**',
              'używane zamiennie',
              '**rent** = wynająć długoterminowo (mieszkanie, pokój); **hire** = wypożyczyć krótkoterminowo (auto w UK, sprzęt, albo zatrudnić osobę).',
            ],
            [
              '**lokal / premises**',
              'local (lokalny/pub)',
              'Lokal użytkowy lub teren firmy to **premises** (liczba mnoga!). **A local** oznacza miejscowego mieszkańca lub okoliczny pub.',
            ],
            [
              '**carpet** vs **rug**',
              'karnet / dywanik',
              '**carpet** = wykładzina dywanowa na całą podłogę; **rug** = dywan lub chodnik leżący na części podłogi.',
            ],
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Pułapki CKE w dziale Miejsce zamieszkania',
          items: [
            '**Accommodation jest ZAWSZE niepoliczalne**: nigdy nie pisz „accommodations” (w Brytyjskim CKE jest to błąd gramatyczny) ani „an accommodation”.',
            '**House vs Home**: **house** to fizyczny budynek („buy a house”), natomiast **home** to miejsce zamieszkania / ognisko domowe („feel at home”, „work from home”, „go home” — bez przyimka to!).',
            '**Uninhabited vs Uninhabitable**: pierwsze oznacza miejsce aktualnie puste (bezludna wyspa = uninhabited island), drugie miejsce tak zniszczone lub toksyczne, że nie da się w nim żyć (**uninhabitable**).',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'evf2-1',
      front: 'dilapidated',
      back: '**zniszczony, podupadły, w opłakanym stanie** (o budynku lub meblach)',
      hint: 'Synonim na poziomie B2: run-down.',
      category: 'architektura',
      speak: 'They are renovating a dilapidated warehouse near the river.',
    },
    {
      id: 'evf2-2',
      front: 'cramped',
      back: '**ciasny, zatłoczony, dający za mało przestrzeni**',
      hint: 'Przeciwieństwo: spacious.',
      category: 'wnętrze',
      speak: 'Living in a cramped flat with four people quickly tested their patience.',
    },
    {
      id: 'evf2-3',
      front: 'gentrification',
      back: '**gentryfikacja** — przemiana zaniedbanej dzielnicy w modną, skutkująca wzrostem czynszów i odpływem dawnych mieszkańców',
      hint: 'Bardzo częste pojęcie w tekstach socjologicznych CKE PR.',
      category: 'urbanizacja',
      speak: 'Rapid gentrification has priced many lifelong residents out of the district.',
    },
    {
      id: 'evf2-4',
      front: 'urban sprawl',
      back: '**niekontrolowane rozlewanie się miasta na tereny podmiejskie**',
      hint: 'Zjawisko generujące długie dojazdy i niszczenie zieleni.',
      category: 'urbanizacja',
      speak: 'Planners are trying to curb urban sprawl by promoting compact neighbourhoods.',
    },
    {
      id: 'evf2-5',
      front: 'security deposit',
      back: '**kaucja zwrotna** wpłacana właścicielowi przy wynajmie mieszkania',
      hint: 'Zwracana po zakończeniu umowy najmu (lease/tenancy), jeśli nie ma szkód.',
      category: 'wynajem',
      speak: 'The landlord deducted repair costs from our security deposit.',
    },
    {
      id: 'evf2-6',
      front: 'on the outskirts of',
      back: '**na obrzeżach, na peryferiach** (np. miasta)',
      hint: 'Uwaga na przyimek „on” oraz obowiązkową liczbę mnogą „outskirts”!',
      category: 'lokalizacja',
      speak: 'A new retail park has opened on the outskirts of the city.',
    },
    {
      id: 'evf2-7',
      front: 'do up (a flat / house)',
      back: '**wyremontować, odnowić, odświeżyć** nieruchomość',
      hint: 'Phrasal verb rozdzielny: do it up.',
      category: 'phrasal verb',
      speak: 'It took six months to do up the attic before we could move in.',
    },
    {
      id: 'evf2-8',
      front: 'put someone up',
      back: '**przenocować kogoś, użyczyć komuś noclegu**',
      hint: 'Nie mylić z put up with someone (znosić kogoś)!',
      category: 'phrasal verb',
      speak: 'My cousin offered to put me up for the weekend.',
    },
    {
      id: 'evf2-9',
      front: 'fall into disrepair',
      back: '**popaść w ruinę, ulec zaniedbaniu** (o budynku, infrastrukturze)',
      hint: 'Formalne wyrażenie idealne do listu do władz miasta.',
      category: 'kolokacja',
      speak: 'Several historic bridges have fallen into disrepair due to budget cuts.',
    },
    {
      id: 'evf2-10',
      front: 'within walking distance of',
      back: '**w zasięgu spaceru od** jakiegoś miejsca',
      hint: 'W Open Cloze często brakuje wyrazu within lub przyimka of.',
      category: 'kolokacja',
      speak: 'Everything we need is within walking distance of our flat.',
    },
    {
      id: 'evf2-11',
      front: 'uninhabited vs uninhabitable',
      back: '**uninhabited** = niezamieszkany (pusty); **uninhabitable** = nienadający się do zamieszkania',
      hint: 'Pułapka Word Formation: -ed (stan obecny) vs -able (możliwość).',
      category: 'słowotwórstwo',
      speak: 'After the flood, the ground-floor apartments were declared uninhabitable.',
    },
    {
      id: 'evf2-12',
      front: 'maintain → maintenance',
      back: '**utrzymywać, konserwować → utrzymanie, konserwacja** (uwaga: w rzeczowniku -ten-, nie -tain-!)',
      hint: 'Jeden z najczęściej błędnie zapisywanych wyrazów na maturze.',
      category: 'słowotwórstwo',
      speak: 'Regular maintenance keeps older buildings energy-efficient.',
    },
  ],

  quiz: [
    {
      id: 'evq2-1',
      q: 'Które zdanie poprawnie używa przyimków w opisie lokalizacji mieszkania?',
      options: [
        'We used to live in the outskirts of Kraków.',
        'Our flat is situated on the suburbs, overlooking on a park.',
        'They moved to a flat on the outskirts of Bristol, within walking distance of the station.',
        'She rents a studio in the third floor of a terraced house.',
      ],
      correct: 2,
      explanation:
        'Poprawne formy to: **on the outskirts of** (na obrzeżach), **in the suburbs** (na przedmieściach), **on the third floor** (na trzecim piętrze) oraz **overlook sth** bez przyimka.',
      examTip:
        'Zapamiętaj kontrast: **on** the outskirts, ale **in** the suburbs.',
    },
    {
      id: 'evq2-2',
      q: 'Który wyraz oznacza zjawisko wypierania mniej zamożnych mieszkańców przez napływ bogatszych lokatorów i wzrost cen najmu?',
      options: ['urban sprawl', 'gentrification', 'rural depopulation', 'commuting'],
      correct: 1,
      explanation:
        '**Gentrification** to gentryfikacja — proces modernizacji dzielnicy prowadzący do wzrostu czynszów i zmiany struktury społecznej. **Urban sprawl** to rozlewanie się miasta na zewnątrz.',
      examTip:
        'W rozprawkach o polityce miejskiej warto używać obu terminów jako argumentów w analizie rozwoju miast.',
    },
    {
      id: 'evq2-3',
      q: 'Uzupełnij lukę właściwą formą wyrazu **MAINTAIN**: „Due to inadequate ______, the roof began to leak during autumn storms.”',
      options: ['maintainance', 'maintanence', 'maintenance', 'maintainence'],
      correct: 2,
      explanation:
        'Rzeczownik od czasownika **maintain** to **maintenance** (pisownia przez **e** zamiast **ai** w drugiej sylabie).',
      examTip:
        'CKE regularnie testuje zmianę samogłosek w rdzeniu: maintain → maintenance, explain → explanation, pronounce → pronunciation.',
    },
    {
      id: 'evq2-4',
      q: 'Jaka jest różnica między „uninhabited” a „uninhabitable”?',
      options: [
        'Są to dokładne synonimy oznaczające opuszczony dom.',
        'Uninhabited znaczy niezamieszkany, a uninhabitable — nienadający się do życia.',
        'Uninhabited dotyczy tylko ludzi, a uninhabitable tylko zwierząt.',
        'Uninhabitable oznacza miejsce zamieszkane nielegalnie.',
      ],
      correct: 1,
      explanation:
        'Przyrostek **-able** mówi o możliwości lub jej braku (**uninhabitable** = nie da się tam mieszkać), a **-ed** o stanie faktycznym (**uninhabited** = nikt tam nie mieszka).',
      examTip:
        'Zawsze czytaj całe zdanie w Word Formation, zanim dopiszesz końcówkę do rdzenia INHABIT.',
    },
    {
      id: 'evq2-5',
      q: 'Co oznacza phrasal verb „put somebody up” w kontekście mieszkaniowym?',
      options: [
        'Znosić hałaśliwych sąsiadów',
        'Podnieść komuś czynsz',
        'Przenocować kogoś w swoim domu',
        'Pomóc komuś spakować się przed przeprowadzką',
      ],
      correct: 2,
      explanation:
        '**Put someone up** znaczy udzielić komuś noclegu. Natomiast „znosić kogoś/coś” to **put up with**.',
      examTip:
        'Uważaj na liczbę partykuł: put sb up (przenocować) vs put up with sb (tolerować).',
    },
    {
      id: 'evq2-6',
      q: 'Które zdanie jest całkowicie poprawne gramatycznie (bez błędu z rzeczownikiem niepoliczalnym)?',
      options: [
        'Finding affordable accommodations in London takes months.',
        'The agency offered us a cheap accommodation near the campus.',
        'Students often struggle to find affordable accommodation near campus.',
        'How many accommodations did you inspect yesterday?',
      ],
      correct: 2,
      explanation:
        'W brytyjskim standardzie egzaminacyjnym CKE rzeczownik **accommodation** jest **niepoliczalny** — nie ma liczby mnogiej i nie łączy się z przedimkiem „a/an”.',
      examTip:
        'Lista niepoliczalnych pewniaków CKE: accommodation, furniture, equipment, advice, information, luggage.',
    },
    {
      id: 'evq2-7',
      q: 'Uzupełnij lukę: „The abandoned railway station had fallen ______ disrepair long before the city bought the land.”',
      options: ['in', 'into', 'under', 'to'],
      correct: 1,
      explanation:
        'Poprawna kolokacja opisująca stopniowe niszczenie budynku to **fall into disrepair** (dosłownie: wpaść w stan zaniedbania).',
      examTip:
        'Zapamiętaj parę stanową: **be in a state of disrepair**, ale **fall into disrepair**.',
    },
    {
      id: 'evq2-8',
      q: 'Który przymiotnik najlepiej opisuje mieszkanie z nieszczelnymi oknami, przez które ciągle wieje zimne powietrze?',
      options: ['spacious', 'draughty', 'cosy', 'picturesque'],
      correct: 1,
      explanation:
        '**Draughty** pochodzi od rzeczownika **draught** (przeciąg) i opisuje chłodne, przewiewne pomieszczenie.',
      examTip:
        'W pisaniu listu formalnego z reklamacją pokoju **draughty** i **damp** (wilgotny) to bardzo punktowane słowa.',
    },
  ],

  examTasks: [
    {
      id: 'cke-engv-02-1',
      topicId: 'evn2-3',
      year: 2024,
      source: 'CKE PR • Trening maturalny',
      title: 'Word Formation — Przestrzeń i budownictwo',
      maxPoints: 1,
      difficulty: 'standard',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Uzupełnij zdanie właściwą formą wyrazu w nawiasie:\n\n„Following the toxic chemical spill, experts declared the entire residential block ______ (INHABIT) for at least five years.”',
      inputLabel: 'Wpisz poprawną formę:',
      placeholder: 'np. uninhabitable',
      expectedText: ['uninhabitable'],
      officialAnswer: 'uninhabitable',
      hint: 'Skażenie chemiczne sprawia, że w bloku nie da się mieszkać (zdolność/możliwość + przeczenie).',
      solutionSteps: [
        'Krok 1: Konstrukcja „declare sth + adjective” wymaga przymiotnika opisującego stan budynku.',
        'Krok 2: Kontekst („toxic chemical spill”) wskazuje na brak możliwości zamieszkania — czyli przeczenie od „inhabitable”.',
        'Krok 3: Dodajemy przedrostek un- i przyrostek -able: **uninhabitable**.',
      ],
      ckeKey: [
        '1 pkt — poprawna forma: **uninhabitable**.',
        '0 pkt — **uninhabited** (oznacza jedynie, że nikt tam aktualnie nie mieszka) lub błąd pisowni.',
      ],
    },
    {
      id: 'cke-engv-02-2',
      topicId: 'evn2-2',
      year: 2025,
      source: 'CKE PR • Trening maturalny',
      title: 'Open Cloze — Wyrażenia lokalizacyjne',
      maxPoints: 1,
      difficulty: 'podstawa',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Wpisz JEDEN wyraz uzupełniający zdanie:\n\n„We chose this flat mainly because it is situated ______ walking distance of both a primary school and a tram stop.”',
      inputLabel: 'Wpisz brakujący wyraz:',
      placeholder: 'np. within',
      expectedText: ['within'],
      officialAnswer: 'within',
      hint: 'Stałe wyrażenie oznaczające „w zasięgu krótkiego spaceru od czegoś”.',
      solutionSteps: [
        'Zwrot lokalizacyjny w języku angielskim to **within walking distance of** (w zasięgu spaceru od).',
        'Sprawdzamy pojedynczość: dokładnie jedno słowo — **within**.',
      ],
      ckeKey: [
        '1 pkt — poprawne słowo: **within**.',
        '0 pkt — błędne przyimki (np. in, inside, near).',
      ],
    },
    {
      id: 'cke-engv-02-3',
      topicId: 'evn2-1',
      year: 2026,
      source: 'CKE PR • Trening maturalny',
      title: 'Tłumaczenie fragmentu — Remont i wynajem',
      maxPoints: 1,
      difficulty: 'wyzwanie',
      arkuszeUrl: 'https://arkusze.pl/jezyk-angielski-matura-poziom-rozszerzony/',
      prompt:
        'Przetłumacz fragment w nawiasie na język angielski (użyj poprawnej konstrukcji gramatyczno-leksykalnej):\n\n„Before moving in, they decided to (wyremontować strych) ______ themselves.”',
      inputLabel: 'Wpisz brakujący fragment:',
      placeholder: 'np. do up the attic',
      expectedText: [
        'do up the attic',
        'do the attic up',
        'renovate the attic',
        'refurbish the attic',
      ],
      officialAnswer: 'do up the attic (lub renovate / refurbish the attic)',
      hint: 'Po „decided to” użyj bezokolicznika: phrasal verb „do up” lub formalny czasownik „renovate / refurbish” + „the attic”.',
      solutionSteps: [
        '„Strych / poddasze” to po angielsku **the attic** (lub the loft).',
        '„Wyremontować / odnowić” po „decided to” to **do up** (rozdzielny phrasal verb: do up the attic / do the attic up) albo **renovate / refurbish**.',
      ],
      ckeKey: [
        '1 pkt — poprawny zwrot bezokolicznikowy: **do up the attic**, **do the attic up**, **renovate the attic** lub **refurbish the attic**.',
        '0 pkt — brak przedimka „the” lub błędny czasownik (np. repair w znaczeniu generalnego remontu).',
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian końcowy — Dział 2: Miejsce zamieszkania',
    timeLimitMin: 12,
    description:
      'Rozwiąż 5 zadań maturalnych (słowotwórstwo, luki, tłumaczenia i wybór wielokrotny) w 12 minut.',
    tasks: [
      {
        id: 'ex-engv-02-1',
        title: 'Word Formation — Konserwacja budynku',
        maxPoints: 1,
        prompt:
          'Uzupełnij zdanie odpowiednią formą wyrazu w nawiasie:\n\n„Regular ______ (MAINTAIN) of historical facades prevents water damage during winter.”',
        roundingRule: 'Wpisz jeden wyraz z poprawną pisownią.',
        expectedText: ['maintenance'],
        officialAnswer: 'maintenance',
        shortExplanation:
          'Rzeczownik od „maintain” to **maintenance** (uwaga na „e” po „t”: main-ten-ance).',
      },
      {
        id: 'ex-engv-02-2',
        title: 'Wybór wielokrotny — Rynek nieruchomości',
        maxPoints: 1,
        prompt:
          'Wybierz słowo najlepiej pasujące do luki:\n\n„Most first-time buyers have to take out a twenty-five-year ______ to purchase an apartment.”',
        options: ['lease', 'deposit', 'mortgage', 'eviction'],
        correct: 2,
        officialAnswer: 'mortgage',
        shortExplanation:
          '**Mortgage** to kredyt hipoteczny na zakup nieruchomości; **lease** oznacza umowę najmu.',
      },
      {
        id: 'ex-engv-02-3',
        title: 'Open Cloze — Lokalizacja na obrzeżach',
        maxPoints: 1,
        prompt:
          'Uzupełnij zdanie JEDNYM słowem:\n\n„The warehouse was built ______ the outskirts of Gdańsk, close to the ring road.”',
        roundingRule: 'Wpisz wyłącznie jeden wyraz.',
        expectedText: ['on'],
        officialAnswer: 'on',
        shortExplanation:
          'Wyrażenie stałe: **on the outskirts of** (na obrzeżach miasta).',
      },
      {
        id: 'ex-engv-02-4',
        title: 'Wybór wielokrotny — False Friend',
        maxPoints: 1,
        prompt:
          'Wybierz poprawne angielskie tłumaczenie zdania: „Zatrzymaliśmy się w przytulnym pensjonacie w górach.”',
        options: [
          'We stayed in a cosy pension in the mountains.',
          'We stayed in a cosy guesthouse in the mountains.',
          'We stayed in a cosy premises in the mountains.',
          'We stayed in a cosy accommodation in the mountains.',
        ],
        correct: 1,
        officialAnswer: 'We stayed in a cosy guesthouse in the mountains.',
        shortExplanation:
          '**Pension** oznacza emeryturę, **premises** to lokal firmowy, a **accommodation** jest niepoliczalne (bez „a”). Poprawne słowo to **guesthouse**.',
      },
      {
        id: 'ex-engv-02-5',
        title: 'Tłumaczenie fragmentu — Gościna',
        maxPoints: 1,
        prompt:
          'Uzupełnij tłumaczenie, używając czasownika frazowego „put”:\n\n„Since all nearby hotels were fully booked, my friend offered to (przenocować mnie) ______ on her sofa.”',
        roundingRule: 'Wpisz 3 słowa po angielsku.',
        expectedText: ['put me up'],
        officialAnswer: 'put me up',
        shortExplanation:
          'Zaimek osobowy **me** musi wejść w środek rozdzielnego phrasal verba **put sb up** → **put me up**.',
      },
    ],
  },
};
