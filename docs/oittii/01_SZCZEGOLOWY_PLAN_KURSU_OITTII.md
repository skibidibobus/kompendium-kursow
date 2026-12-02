# Szczegółowy Plan Kursu: OIT_TIF (PZSWiR 2026/2027) — 10 Działów + 6 Schematów SVG

Kurs w aplikacji obejmuje kompletny program **Bloku Programistycznego** (10 działów) w zakładce **Olimpiady** (`pillar: 'olimpiady'`, `subjectId: 'oittii'`) obok **OWoW**:
- **`oittprog`** (`#/oittii`) — **OIT_TIF • Blok Programistyczny** (`oitp-01` .. `oitp-10`)

Każdy dział posiada **5 zintegrowanych modułów**:
1. **Notatki** — teoria, tabele porównawcze, bloki kodu (`C++`, `C#`, `Python`, `PHP`, `JS`, `VB`, `SQL`), schematy SVG oraz zadania powiązane pod każdym tematem.
2. **Fiszki** — 16–18 fiszek na dział (łącznie **162 fiszki**).
3. **Quiz** — 12 pytań zamkniętych na dział z pełnym uzasadnieniem błędnych opcji (`whyWrong`) i wskazówką olimpijską (`examTip`).
4. **Zadania praktyczne OIT_TIF** — 3 wielopodpunktowe zadania praktyczne na dział z automatycznym sprawdzaniem liczb i napisów, krokami rozwiązania i kryteriami oceny (0–5 pkt dla II etapu i 0/5 pkt dla III etapu).
5. **Sprawdziany i Symulatory Regulaminowe** — w każdym dziale sprawdzian działowy, a w kluczowych działach wierne symulatory I, II i III stopnia (łącznie z trybem **sekwencyjnym bez powrotu** na finał!).

---

## Struktura kursu: Blok Programistyczny (`oittprog` — `oitp-01`..`oitp-10`)

| Dział | ID | Tytuł | Kluczowe tematy i laboratoria | Sprawdzian / Symulator |
| :---: | :--- | :--- | :--- | :--- |
| **1** | `oitp-01` | Regulamin OIT_TIF, Analiza Przedwdrożeniowa i Testy | Regulamin 2026/27 (3 etapy, 0–5 vs 0/5 pkt), SDLC/Agile, UML, testy jednostkowe/integracyjne/E2E, TDD, SOLID, wzorce projektowe (`svg-oitp-etapy`, `svg-oitp-uml-testy`) | Sprawdzian Działu 1 (15 min) |
| **2** | `oitp-02` | Języki Kompilowane: C++ i C# (.NET) | Wskaźniki, referencje, RAII, STL (`vector`, `map`, `priority_queue`), typy wartościowe vs referencyjne C#, LINQ, `async`/`await`, OOP i analiza błędów | Sprawdzian Działu 2 (20 min) |
| **3** | `oitp-03` | Python i (Visual) Basic (VB.NET / VBA) | Mutowalność, domyślne argumenty, comprehensions, generatory `yield`, dekoratory, `@dataclass`; składnia VB (`Sub`/`Function`, `ByVal`/`ByRef`, `\`, `Mod`, `&`, `AndAlso`) | Sprawdzian Działu 3 (20 min) |
| **4** | `oitp-04` | Technologie Web: HTML5, JavaScript i PHP 8 | Semantyczny HTML5, DOM/Events, JS hoisting/closures/`this`/Event Loop/Promise, PHP 8 superglobale/OOP/PDO (`svg-oitp-web-eventloop`) | Sprawdzian Działu 4 (20 min) |
| **5** | `oitp-05` | Bazy Danych: SQL, MySQL i PostgreSQL | Normalizacja 1NF–BCNF, `JOIN`, `GROUP BY/HAVING`, CTE `WITH`, funkcje okna, ACID, indeksy, różnice MySQL vs PostgreSQL (`svg-oitp-sql-joins`) | **SYMULATOR I ETAPU (20 pytań / 20 min)** |
| **6** | `oitp-06` | Algorytmika i Struktury Danych | Złożoność $O/\Theta/\Omega$, sortowania, binary search po wyniku, kopiec/BST/Hash, DP (plecak/LCS), grafy BFS/DFS/Dijkstra/MST, KMP (`svg-oitp-algorytmy-graf`) | Sprawdzian Działu 6 (25 min) |
| **7** | `oitp-07` | Bezpieczeństwo Aplikacji, Kryptografia i Sieci Web | OWASP Top 10 (SQLi, XSS, CSRF, IDOR, SSRF), Argon2/bcrypt, AES/RSA/HMAC, HTTP/1.1–3, REST, CORS, cookies, JWT/OAuth2 (`svg-oitp-owasp-auth`) | Sprawdzian Działu 7 (20 min) |
| **8** | `oitp-08` | Warsztat Praktyczny — Etap II (Okręgowy) | Debugowanie wielojęzyczne, optymalizacja zapytań SQL, uzupełnianie kodu, projekt testów (BVA/EP) pod ocenę 0–5 pkt | **SYMULATOR II ETAPU (20 pytań + 4 zadania = 40 pkt / 60 min)** |
| **9** | `oitp-09` | Warsztat Praktyczny — Etap III (Finał 0 lub 5 pkt) | Edge-case'y (overflow, NULL, złożoność, precyzja), modyfikacja kodu produkcyjnego, zaawansowany PostgreSQL i projekt architektury | **SYMULATOR FINAŁU — ZADANIA (3 zadania × 5 pkt / 60 min)** |
| **10** | `oitp-10` | Wielka Powtórka, Ściąga 7 Języków i Finał | Matryca porównawcza 7 języków + SQL, pułapki testowe PZSWiR, taktyka startowa w Jarosławiu | **SYMULATOR FINAŁU — TEST SEKWENCYJNY (30 pytań / 30 min, bez powrotu)** |
