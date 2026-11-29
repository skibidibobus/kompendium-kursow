export const inf11SqlBazy = {
  id: 'inf-11',
  displayNum: 11,
  code: 'DZIAŁ 11',
  title: 'Relacyjne bazy danych i SQL (Access / SQLite / CKE)',
  subtitle: 'Klucze PK/FK, relacje 1:N i N:M, INNER/LEFT JOIN, GROUP BY + HAVING, podzapytania IN/NOT IN oraz kwerendy CKE.',
  duration: '8–10 h (Tydzień 20–21)',
  xp: 260,

  notes: [
    {
      id: 'infn11-1',
      title: 'Model relacyjny, klucze PK/FK i normalizacja',
      badge: 'Podstawa baz danych',
      intro:
        'Zadanie z baz danych (9–11 pkt na maturze) zawsze opiera się na 3–4 powiązanych tabelach w plikach `.txt` (np. *Gry planszowe* 2023, *Rejestr wykroczeń* 2024, *Poszukiwanie wody na Marsie* 2025, *Sieć sklepów* 2026).',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-inf-11-erd',
          title: 'Rysunek 1. Relacja wiele-do-wielu (N:M) zrealizowana przez tabelę łączącą',
          caption: 'Każda ocena łączy jedną grę (FK id_gry) z jednym graczem (FK id_gracza).',
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Klucz główny (PK) i klucz obcy (FK)',
              desc: 'PK jednoznacznie identyfikuje wiersz; FK wskazuje na PK w innej tabeli.',
              details: {
                summary: 'W relacji `1:N` klucz obcy znajduje się zawsze po stronie **wiele (`N`)**!',
                bullets: [
                  'Klucz główny nie może przyjmować wartości `NULL` ani się powtarzać.',
                  'Więzy integralności referencyjnej zabraniają wstawienia w `FK` wartości nieistniejącej w tabeli nadrzędnej.',
                ],
              },
            },
            {
              term: 'Postacie normalne (1NF, 2NF, 3NF)',
              desc: 'Zasady projektowania tabel bez redundancji i anomalii.',
              details: {
                summary: '1NF: wartości atomowe w komórkach. 2NF: brak częściowej zależności od części klucza złożonego. 3NF: brak zależności przechodnich (atrybuty niekluczowe zależą wyłącznie od całego klucza!).',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'infn11-2',
      title: 'Kolejność klauzul SQL, JOIN oraz WHERE vs HAVING',
      badge: 'Pewniak CKE',
      intro:
        'Większość pytań SQL na maturze sprowadza się do złączenia 2–3 tabel (`JOIN`), odfiltrowania wierszy (`WHERE`), zgrupowania (`GROUP BY`), filtrowania grup (`HAVING`) oraz sortowania z limitem (`ORDER BY ... LIMIT` / `TOP`).',
      blocks: [
        {
          type: 'code',
          lang: 'SQL',
          title: 'Wzorce zapytań maturalnych (CKE 2023–2026)',
          code: `-- 1. Średnia ocen dla każdej gry z kategorii 'imprezowa' (CKE Maj 2023 Zad. 7.2)
SELECT Gry.nazwa, ROUND(AVG(Oceny.ocena), 2) AS Srednia
FROM Gry
INNER JOIN Oceny ON Gry.id_gry = Oceny.id_gry
WHERE Gry.kategoria = 'imprezowa'
GROUP BY Gry.id_gry, Gry.nazwa;

-- 2. Kierowca z największą sumą mandatów (CKE Maj 2024 Zad. 8.1)
SELECT k.imie, k.nazwisko, SUM(t.mandat) AS SumaMandatow
FROM Kierowcy AS k
INNER JOIN Rejestr AS r ON k.id_kierowcy = r.id_kierowcy
INNER JOIN Taryfikator AS t ON r.id_wykroczenia = t.id_wykroczenia
GROUP BY k.id_kierowcy, k.imie, k.nazwisko
ORDER BY SumaMandatow DESC
LIMIT 1; -- w MS Access: SELECT TOP 1 ...`,
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Kluczowa różnica: WHERE vs HAVING!',
          items: [
            '**`WHERE`** filtruje pojedyncze wiersze **przed** grupowaniem (`GROUP BY`) — nie wolno w nim używać `SUM()`, `COUNT()`, `AVG()`!',
            '**`HAVING`** filtruje całe grupy **po** `GROUP BY` — np. `HAVING COUNT(*) >= 5` lub `HAVING SUM(kwota) > 1000`.',
            'W `SELECT` po `GROUP BY` mogą stać wyłącznie kolumny z `GROUP BY` albo funkcje agregujące!',
          ],
        },
      ],
    },
    {
      id: 'infn11-3',
      title: 'Wykrywanie braków: LEFT JOIN ... IS NULL oraz NOT IN',
      badge: 'Zadanie 7.3 & 8.3 CKE',
      intro:
        'Klasyk CKE za 2–3 pkt: *„Podaj właścicieli, którzy NIE figurują w rejestrze wykroczeń”* (2024) lub *„Podaj graczy, którzy NIE mają żadnej gry ze stanem posiada”* (2023).',
      blocks: [
        {
          type: 'code',
          lang: 'SQL',
          title: 'Dwa pewne sposoby na szukanie braku relacji (Anti-Join)',
          code: `-- Sposób 1: LEFT JOIN + IS NULL (najbezpieczniejszy, szybki, nie psuje się na NULL-ach!)
SELECT k.NrRejestracyjny, k.Imie, k.Nazwisko
FROM Kierowcy AS k
LEFT JOIN Rejestr AS r ON k.id_kierowcy = r.id_kierowcy
WHERE r.id_kierowcy IS NULL
ORDER BY k.NrRejestracyjny ASC;

-- Sposób 2: Podzapytanie NOT IN (np. gracze, którzy oceniali, ale nie mają stanu 'posiada')
SELECT COUNT(DISTINCT id_gracza)
FROM Oceny
WHERE id_gracza NOT IN (
    SELECT id_gracza FROM Oceny WHERE stan = 'posiada'
);`,
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Uwaga na `COUNT(*)` vs `COUNT(kolumna)` i `DISTINCT`!',
          items: [
            '`COUNT(*)` liczy wszystkie wiersze w grupie (także z `NULL`). `COUNT(kolumna)` pomija wartości `NULL`!',
            'Jeśli łączysz tabele `1:N` (np. Klienci → Transakcje) i chcesz policzyć unikalnych klientów lub unikalnych producentów, użyj **`COUNT(DISTINCT id_klienta)`** (albo `SELECT DISTINCT` przed zliczeniem w Accessie).',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff11-1',
      front: 'Jaka jest dokładna kolejność pisania klauzul w zapytaniu `SELECT` w SQL?',
      back: '`SELECT` → `FROM` → `JOIN ... ON` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → (`LIMIT`)',
      category: 'SQL składnia',
    },
    {
      id: 'inff11-2',
      front: 'Czym różni się `WHERE` od `HAVING` w SQL?',
      back: '`WHERE` filtruje **pojedyncze wiersze przed** grupowaniem (`GROUP BY`). `HAVING` filtruje **gotowe grupy po** grupowaniu (można w nim używać `COUNT`, `SUM`, `AVG`).',
      category: 'SQL agregacja',
    },
    {
      id: 'inff11-3',
      front: 'Jak znaleźć w SQL rekordy z tabeli `A`, które nie mają żadnego powiązanego rekordu w tabeli `B`?',
      back: '`SELECT A.* FROM A LEFT JOIN B ON A.id = B.a_id WHERE B.a_id IS NULL;`',
      category: 'SQL JOIN',
    },
    {
      id: 'inff11-4',
      front: 'W której tabeli umieszczamy klucz obcy (`FK`) w relacji `1:N` (jeden do wielu)?',
      back: 'Zawsze w tabeli po stronie **wiele (`N`)** — np. `id_kierowcy` w tabeli `Rejestr` wykroczeń.',
      category: 'projektowanie baz',
    },
    {
      id: 'inff11-5',
      front: 'Co zwraca `INNER JOIN`, a co `LEFT JOIN`?',
      back: '`INNER JOIN` zwraca tylko dopasowane pary z obu tabel. `LEFT JOIN` zwraca **wszystkie** wiersze z lewej tabeli (uzupełniając brakujące kolumny prawej wartością `NULL`).',
      category: 'SQL JOIN',
    },
  ],

  quiz: [
    {
      id: 'infq11-1',
      q: 'Które zapytanie SQL jest **błędne składniowo/logicznie** w standardowym SQL?',
      options: [
        '`SELECT kategoria, COUNT(*) FROM Gry GROUP BY kategoria HAVING COUNT(*) > 5;`',
        '`SELECT kategoria, COUNT(*) FROM Gry WHERE COUNT(*) > 5 GROUP BY kategoria;`',
        '`SELECT kategoria, AVG(cena) FROM Gry WHERE promocja = 1 GROUP BY kategoria;`',
        '`SELECT DISTINCT kategoria FROM Gry ORDER BY kategoria;`',
      ],
      correct: 1,
      explanation: 'Funkcji agregujących (`COUNT(*)`) nie wolno umieszczać w klauzuli `WHERE` — do filtrowania wyników agregacji po `GROUP BY` służy `HAVING`.',
    },
    {
      id: 'infq11-2',
      q: 'Chcesz wypisać listę wszystkich gier z tabeli `Gry`, które **nigdy nie zostały ocenione** w tabeli `Oceny`. Jakiego złączenia użyjesz?',
      options: [
        '`INNER JOIN Oceny` i warunek `Oceny.id_gry IS NULL`',
        '`LEFT JOIN Oceny ON Gry.id_gry = Oceny.id_gry WHERE Oceny.id_gry IS NULL`',
        '`RIGHT JOIN Oceny` bez `WHERE`',
        '`CROSS JOIN Oceny`',
      ],
      correct: 1,
      explanation: '`INNER JOIN` odrzuciłby nieocenione gry już na etapie łączenia. `LEFT JOIN` zachowuje wszystkie gry z lewej tabeli i pozwala wyłapać brak oceny przez `WHERE Oceny.id_gry IS NULL`.',
    },
    {
      id: 'infq11-3',
      q: 'W bazie są tabele `Studenci` i `Kursy`. Jeden student może zapisać się na wiele kursów, a jeden kurs ma wielu studentów. Jak zrealizować tę relację w relacyjnej bazie danych?',
      options: [
        'Wpisać listę ID kursów po przecinku w jednej kolumnie tabeli `Studenci`',
        'Utworzyć trzecią tabelę pośrednią (np. `Zapisy`) z kluczami obcymi `id_studenta` i `id_kursu`',
        'Połączyć klucze główne obu tabel bezpośrednio `1:1`',
        'Dodać kolumny `kurs1, kurs2, kurs3` w `Studenci`',
      ],
      correct: 1,
      explanation: 'Relację wiele-do-wielu (`N:M`) zawsze rozbija się na dwie relacje `1:N` za pomocą dodatkowej tabeli łączącej.',
    },
    {
      id: 'infq11-4',
      q: 'W tabeli `Zamowienia(id, id_klienta, kwota)` znajduje się 5 wierszy dla klienta nr 7 (`kwota = 100` w każdym). Co zwróci `SELECT COUNT(DISTINCT id_klienta), SUM(kwota) FROM Zamowienia WHERE id_klienta = 7;`?',
      options: ['`5` i `500`', '`1` i `500`', '`1` i `100`', '`5` i `100`'],
      correct: 1,
      explanation: '`COUNT(DISTINCT id_klienta)` zlicza unikalne wartości `id_klienta` (1), natomiast `SUM(kwota)` sumuje wszystkie 5 wierszy (500).',
    },
  ],
};
