# Szczegółowy plan kursu i wdrożenia — Informatyka (PR)

## 1. Mapa 12 działów i tematów (`inf-01` .. `inf-12`)

Każdy dział posiada unikalne prefiksy ID (`infn*`, `inff*`, `infq*`, `cke-inf-*`, `ex-inf-*`), aby w 100% odizolować statystyki i XP w `server/store.js`.

### Dział 1 (`inf-01`): Przypominajka C++ & STL + Technika Arkusza CKE
- `infn1-1` — Architektura matury CKE (50 pkt, limity, C++17/20, `ifstream`/`ofstream`)
- `infn1-2` — Przypominajka C++ i STL (`vector`, `string`, `sort`, `pair`, `map`, `set`, `long long`)
- `infn1-3` — Pseudokod CKE, tablice 1-indeksowane i analiza złożoności ($O(1), O(\log n), O(n), O(n\log n), O(n^2)$)
- `infn1-4` — Przetwarzanie plików `.txt` (`getline`, `stringstream`, `\r\n`, białe znaki)
- **Autentyczne zadania CKE:** CKE Maj 2024 Zad. 5 (teoria złożoności/algorytmiki), CKE Maj 2026 Zad. 5–6 (teoria), CKE Maj 2023 Zad. 4–5

### Dział 2 (`inf-02`): Systemy liczbowe, reprezentacja danych i kodowanie
- `infn2-1` — Konwersje $p \leftrightarrow 10$ i schemat Hornera (systemy $2, 8, 10, 16$ i dowolne $p$)
- `infn2-2` — Arytmetyka binarna, kod U2 i zakresy typów całkowitych
- `infn2-3` — Reprezentacja tekstu (ASCII, UTF-8), grafiki (rozdzielczość, głębia bitowa) i dźwięku
- `infn2-4` — Kompresja bezstratna: RLE oraz kodowanie Huffmana
- **Autentyczne zadania CKE:** CKE Maj 2023 Zad. 2 (Liczby binarne + `bin.txt`), CKE Maj 2024 Zad. 6 (Systemy pozycyjne), CKE Maj 2025 Zad. 2 (Zapis symboliczny + `symbole.txt`), CKE Maj 2026 Zad. 2 (Dodawanie)

### Dział 3 (`inf-03`): Logika matematyczna, bramki logiczne i algebra Boole'a
- `infn3-1` — Rachunek zdań, spójniki logiczne i tablice prawdy
- `infn3-2` — Prawa De Morgana, uproszczenia i pułapki warunków w C++ (`&&`, `||`, `!`)
- `infn3-3` — Bramki logiczne (`AND`, `OR`, `NOT`, `NAND`, `NOR`, `XOR`) i układy kombinacyjne
- `infn3-4` — Operacje bitowe w C++ (`&`, `|`, `^`, `~`, `<<`, `>>`) jako narzędzie maturalne
- **Autentyczne zadania CKE:** CKE Czerwiec 2023 Zad. 4–5, CKE Czerwiec 2024 Zad. 5–6, CKE Maj 2025 Zad. 4–5

### Dział 4 (`inf-04`): Algorytmy na liczbach całkowitych i teoria liczb
- `infn4-1` — Pierwszość $O(\sqrt{n})$, sito Eratostenesa i rozkład na czynniki pierwsze
- `infn4-2` — Algorytm Euklidesa (odejmowanie vs modulo), NWW i ułamki nieskracalne
- `infn4-3` — Szybkie potęgowanie binarne i arytmetyka modularna (`(a * b) % m`)
- `infn4-4` — Przetwarzanie cyfr liczby, liczby doskonałe i własności podzielności
- **Autentyczne zadania CKE:** CKE Maj 2024 Zad. 3 (Nieparzysty skrót + `skrot.txt`), CKE Maj 2024 Zad. 4 (Liczby + `liczby.txt`), CKE Maj 2025 Zad. 3 (Dron + `dron.txt`), CKE Czerwiec 2025 Zad. 2 (Liczby)

### Dział 5 (`inf-05`): Przeszukiwanie, sortowanie, sumy prefiksowe i dwa wskaźniki
- `infn5-1` — Wyszukiwanie binarne i wyszukiwanie po wyniku (*binary search on answer*)
- `infn5-2` — Algorytmy sortowania ($O(n^2)$ vs MergeSort / QuickSort / CountingSort) i komparatory `std::sort`
- `infn5-3` — Sumy prefiksowe 1D i 2D oraz szybkie zapytania o przedziały
- `infn5-4` — Technika dwóch wskaźników (gąsienica) i algorytm Kadane
- **Autentyczne zadania CKE:** CKE Maj 2023 Zad. 3 (Liczba Pi + `pi.txt`), CKE Maj 2026 Zad. 4 (Korporacja + `korpo.txt`)

### Dział 6 (`inf-06`): Algorytmy na napisach i przetwarzanie tekstu
- `infn6-1` — `std::string`, palindromy, anagramy i zliczanie częstości liter (`int cnt[256]`)
- `infn6-2` — Szyfry klasyczne (Cezar, Vigenère, płotkowy, przestawieniowy)
- `infn6-3` — Wyszukiwanie wzorca, sufiksy, prefiksy i porównywanie leksykograficzne
- `infn6-4` — Podciągi i podnapisy (najdłuższy spójny podnapis, LCS)
- **Autentyczne zadania CKE:** CKE Czerwiec 2023 Zad. 2 (Sufiksy) & Zad. 3 (Anagram binarny), CKE Czerwiec 2024 Zad. 3 (Słowa), CKE Maj 2026 Zad. 3 (Pary słów + `pary.txt`)

### Dział 7 (`inf-07`): Rekurencja, dziel i zwyciężaj oraz programowanie dynamiczne
- `infn7-1` — Drzewo wywołań rekurencyjnych i śledzenie śladu krok po kroku (pewniak Arkusza 1)
- `infn7-2` — Paradygmat „dziel i zwyciężaj” (Hanoi, MergeSort, szybkie potęgowanie)
- `infn7-3` — Programowanie dynamiczne 1D (wydawanie reszty, LIS, schody)
- `infn7-4` — Programowanie dynamiczne 2D (problem plecakowy 0/1, najlepsza ścieżka w siatce)
- **Autentyczne zadania CKE:** CKE Maj 2025 Zad. 1 (Funkcja rekurencyjna), CKE Maj 2026 Zad. 1 (Rekurencja), CKE Czerwiec 2024 Zad. 2, CKE Czerwiec 2025 Zad. 1

### Dział 8 (`inf-08`): Struktury danych, grafy i algorytmy zachłanne
- `infn8-1` — Stos (`stack`), kolejka (`queue`), kolejka priorytetowa (`priority_queue`) i ONP
- `infn8-2` — Drzewa binarne i BST (Pre-order, In-order, Post-order, wysokość drzewa)
- `infn8-3` — Grafy (macierz i lista sąsiedztwa), DFS, BFS, spójne składowe i najkrótsze ścieżki
- `infn8-4` — Algorytmy zachłanne i problem wyboru aktywności
- **Autentyczne zadania CKE:** CKE Maj 2023 Zad. 1 (Biblioteczka Adama), CKE Maj 2024 Zad. 1 (Plansza), CKE Maj 2024 Zad. 2 (Cyfry)

### Dział 9 (`inf-09`): Geometria obliczeniowa i symulacje dyskretne w C++
- `infn9-1` — Odległość w $O(1)$ bez `sqrt`, punkty kratowe i okręgi
- `infn9-2` — Iloczyn wektorowy, współliniowość, pole wielokąta i położenie punktu
- `infn9-3` — Symulacje dyskretne (roboty/łaziki, gry planszowe, buforowanie pakietów)
- **Autentyczne zadania CKE:** CKE Czerwiec 2024 Zad. 4 (Komputery i pakiety), CKE Czerwiec 2025 Zad. 3 (Ukryte numery)

### Dział 10 (`inf-10`): Arkusz kalkulacyjny (Excel / LibreOffice Calc)
- `infn10-1` — Adresowanie względne, bezwzględne (`$A$1`) i mieszane oraz funkcje warunkowe
- `infn10-2` — Agregacje warunkowe (`LICZ.JEŻELI`, `LICZ.WARUNKI`, `SUMA.WARUNKI`) i wyszukiwanie (`WYSZUKAJ.PIONOWO` / `INDEKS+PODAJ.POZYCJĘ`)
- `infn10-3` — Symulacje iteracyjne w arkuszu i tabele przestawne
- `infn10-4` — Wykresy maturalne i najczęstsze pułapki CKE w Excelu
- **Autentyczne zadania CKE:** CKE Maj 2023 Zad. 6 (Konfitury owocowe + `owoce.txt`), CKE Maj 2024 Zad. 7 (Hurtownia + `jablka.txt`), CKE Maj 2025 Zad. 6 (Martianeum + `martianeum.txt`), CKE Maj 2026 Zad. 7 (Staw + `staw.txt`)

### Dział 11 (`inf-11`): Relacyjne bazy danych i SQL
- `infn11-1` — Model relacyjny, klucze `PK`/`FK`, relacje `1:N` i `N:M`, normalizacja 1NF–3NF
- `infn11-2` — `SELECT`, `WHERE`, `ORDER BY`, `DISTINCT`, `LIKE`, funkcje dat i napisów
- `infn11-3` — Złączenia wielotabelowe (`INNER JOIN`, `LEFT JOIN`) i wykrywanie braków (`IS NULL`)
- `infn11-4` — Grupowanie (`GROUP BY`, `HAVING`), agregacje i podzapytania (`IN`, `NOT IN`)
- **Autentyczne zadania CKE:** CKE Maj 2023 Zad. 7 (Gry planszowe + `gry.txt`/`gracze.txt`/`oceny.txt`), CKE Maj 2024 Zad. 8 (Rejestr wykroczeń + `kierowcy.txt`/`rejestr.txt`/`taryfikator.txt`), CKE Maj 2025 Zad. 7 (Poszukiwanie wody na Marsie), CKE Maj 2026 Zad. 8 (Sieć sklepów)

### Dział 12 (`inf-12`): Sieci komputerowe, bezpieczeństwo IT i Próbny Egzamin Finałowy
- `infn12-1` — Adresacja IPv4, maska CIDR, adres sieci, rozgłoszeniowy i liczba hostów
- `infn12-2` — Protokoły sieciowe (TCP/UDP, DNS, HTTP/HTTPS, DHCP, NAT)
- `infn12-3` — Kryptografia symetryczna/asymetryczna (RSA), funkcje skrótu i bezpieczeństwo
- `infn12-4` — Checklista ostatniej prostej przed maturą majową (C++ + Excel + SQL)
- **Autentyczne zadania CKE:** Zadania testowe CKE z teorii sieci i kryptografii (2023–2026) + Próbny Egzamin Finałowy.

---

## 2. Architektura wdrożenia w aplikacji i na GitHubie

### A. Backend (`server/store.js` & `server/tests/server.test.js`)
1. Dodanie `'informatyka'` do `ALL_COURSES` (bez dodawania do `DEFAULT_STUDENT_COURSES`, dzięki czemu konta uczniów domyślnie nie mają kursu i admin włącza go jednym kliknięciem w Panelu Admina).
2. Aktualizacja `DEFAULT_PROGRESS.activeLevelByCourse` i `sanitizeProgress` o `informatyka: 'inf-01'`.
3. Dodanie klasyfikatorów w `store.js`:
   - `classifyNoteCourse`: `id.startsWith('infn') -> 'informatyka'`
   - `classifyCardCourse`: `id.startsWith('inff') -> 'informatyka'`
   - `classifyQuizCourse`: `key.startsWith('inf-') -> 'informatyka'`
4. Testy backendowe w `server/tests/server.test.js` weryfikujące `POST /api/admin/users/:id/courses` i izolację statystyk dla `informatyka`.

### B. Panel Admina i Konto (`AdminDashboardView.jsx`, `AccountModal.jsx`)
1. `AdminDashboardView.jsx`: rejestracja `INFORMATYKA_LEVELS` w `COURSES_META` (pigułki dostępu `course-access-pill`, statystyki kursu, podgląd postępu).
2. `AccountModal.jsx`: dodanie `informatyka`, `fizyka`, `rubik2`, `rubik3` do `ALL_COURSES_LIST` i `COURSE_LABELS`.

### C. Rozszerzenia UI pod Informatykę (`NotesView.jsx`, `CkeTaskCard.jsx`, `DepartmentExamView.jsx`, `DiagramRenderer.jsx`, `index.css`)
1. `NotesView.jsx`: obsługa bloków `type: 'code'` (kod C++ / Pseudokod CKE / SQL / Excel z kopiowaniem) oraz `type: 'table'` (tabele prawdy, tabele śladu, schematy SQL).
2. `CkeTaskCard.jsx`: obsługa podzadań `type: 'text'` (np. wyniki binarne `101101`, hex, napisy), przycisków pobierania prawdziwych plików `.txt` z `/dane/inf/...` oraz wbudowanego podglądu pierwszych linii danych i bloków kodu rozwiązania.
3. `DepartmentExamView.jsx`: obsługa zarówno odpowiedzi liczbowych (`expectedValue`), jak i tekstowych (`expectedText`) na sprawdzianie na czas.
4. `DiagramRenderer.jsx`: dołączenie `INFORMATYKA_DIAGRAMS`.

### D. Nawigacja, Strona Powitalna i Ranking (`App.jsx`, `Sidebar.jsx`, `WelcomePage.jsx`, `RankingView.jsx`)
1. `App.jsx`: dodanie `'informatyka'` do `VALID_COURSES` i `DEFAULT_PUBLIC_COURSES` (gość widzi podgląd 1. działu `inf-01`, kolejne działy wymagają logowania + uprawnienia admina).
2. `Sidebar.jsx`: przycisk `Informatyka (PR)` w `.subject-switcher` z ikoną kłódki przy braku uprawnień + baner informacyjny.
3. `WelcomePage.jsx` i `RankingView.jsx`: prezentacja platformy wieloprzedmiotowej (Polski + Fizyka + Informatyka) oraz zakładka rankingu `Informatyka (PR)`.

### E. Procedura testów i publikacji na GitHubie
1. `cd server && npm test`
2. `cd matura-app && npm test && npm run build`
3. Weryfikacja `git status` i `git diff --stat` (zero sekretów `.env` ani `server/data/`).
4. `git add ... && git commit -m "feat(informatyka): add Matura Rozszerzona z Informatyki course, UI blocks, CKE tasks and tests"`
5. `git push origin main` oraz aktualizacja opisu repozytorium przez `gh repo edit`.
6. Weryfikacja workflow GitHub Pages (`gh run list`) i `/api/health` na Renderze.
