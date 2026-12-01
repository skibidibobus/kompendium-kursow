# Szczegółowy Sylabus Kursu — Angielski Poziom Rozszerzony (CKE Formuła 2023)

Dokument opisuje pełną mapę 32 działów kursu **Angielski (PR)** w aplikacji `Kompendium Kursów`, konwencję unikalnych identyfikatorów (bez kolizji z innymi przedmiotami w `server/store.js`) oraz przypisanie schematów wektorowych SVG.

---

## 1. Mapa podkursów i prefiksów ID

| Podkurs (`courseId`) | URL (`hashPath`) | Liczba działów | ID działu | Prefiks notatek | Prefiks fiszek | Prefiks quizów | Zadania CKE | Sprawdzian |
| :--- | :--- | :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| `angvocab` | `#/angielski` | 14 | `engv-01` .. `engv-14` | `evn*` | `evf*` | `evq*` | `cke-engv-*` | `ex-engv-*` |
| `anggram` | `#/angielski/gramatyka` | 10 | `engg-01` .. `engg-10` | `egn*` | `egf*` | `egq*` | `cke-engg-*` | `ex-engg-*` |
| `angarkusz` | `#/angielski/arkusz` | 8 | `enga-01` .. `enga-08` | `ean*` | `eaf*` | `eaq*` | `cke-enga-*` | `ex-enga-*` |

**Polityka dostępu:**
- Goście: podgląd Działu 1 w każdym podkursie (`engv-01`, `engg-01`, `enga-01`).
- Zalogowani uczniowie: dostęp odblokowywany ręcznie przez administratora w Panelu Admina (`AdminDashboardView` / `AccountModal`).
- Konto `admin`: pełny dostęp od razu.

---

## 2. Wykaz 32 działów

### Podkurs 1: Słownictwo B2+/C1 (`angvocab` — 14 działów CKE)
1. `engv-01` — **Człowiek**: osobowość, wygląd, emocje, wartości, okresy życia *(zawiera `svg-eng-word-formation`)*
2. `engv-02` — **Miejsce zamieszkania**: dom, wynajem, urbanizacja, architektura
3. `engv-03` — **Edukacja**: szkoła, studia, systemy kształcenia, *lifelong learning*
4. `engv-04` — **Praca**: rynek pracy, rekrutacja, warunki zatrudnienia, przedsiębiorczość
5. `engv-05` — **Życie prywatne**: rodzina, relacje, konflikty, styl życia, tradycje
6. `engv-06` — **Żywienie**: dieta, gotowanie, gastronomia, przemysł spożywczy
7. `engv-07` — **Zakupy i usługi**: konsumpcjonizm, reklamacje, finanse, bankowość, reklama
8. `engv-08` — **Podróżowanie i turystyka**: transport, zakwaterowanie, zwiedzanie, ekoturystyka
9. `engv-09` — **Kultura**: film, literatura, muzyka, sztuki wizualne, media
10. `engv-10` — **Sport**: dyscypliny, rywalizacja, *fair play*, doping, sport wyczynowy
11. `engv-11` — **Zdrowie**: choroby, leczenie, opieka medyczna, uzależnienia, zdrowie psychiczne
12. `engv-12` — **Nauka i technika**: wynalazki, AI, cyberbezpieczeństwo, media społecznościowe, badania
13. `engv-13` — **Świat przyrody**: klimat, ekologia, klęski żywiołowe, bioróżnorodność
14. `engv-14` — **Państwo i społeczeństwo**: polityka, prawo, przestępczość, problemy społeczne, kultura krajów anglojęzycznych

### Podkurs 2: Gramatyka PR (`anggram` — 10 działów)
1. `engg-01` — **Czasy teraźniejsze i wyrażanie przyszłości** *(zawiera `svg-eng-tenses-timeline`)*
2. `engg-02` — **Czasy przeszłe i nawyki** (`used to / would / be used to / get used to`)
3. `engg-03` — **Czasowniki modalne teraźniejsze i przeszłe** (`must/can't/might have done`, `needn't have`)
4. `engg-04` — **Strona bierna, konstrukcje bezosobowe i Causative** *(zawiera `svg-eng-passive-causative`)*
5. `engg-05` — **Mowa zależna i czasowniki raportujące** *(zawiera `svg-eng-reported-backshift`)*
6. `engg-06` — **Tryby warunkowe (0–III, Mixed), inwersja warunkowa i wish/if only** *(zawiera `svg-eng-conditionals-map`)*
7. `engg-07` — **Gerund, Bezokolicznik i Participle Clauses**
8. `engg-08` — **Zdania przydawkowe (Relative) i okolicznikowe (spójniki kontrastu, celu, skutku)**
9. `engg-09` — **Inwersja stylistyczna, Cleft Sentences, Subjunctive i emfazja** *(zawiera `svg-eng-inversion-cleft`)*
10. `engg-10` — **Przedimki, policzalność, określniki, stopniowanie, przyimki i Question Tags**

### Podkurs 3: Arkusz i Pisanie PR (`angarkusz` — 8 działów)
1. `enga-01` — **Anatomia arkusza CKE PR i strategie Rozumienia ze słuchu**
2. `enga-02` — **Strategie Rozumienia tekstów pisanych**
3. `enga-03` — **Znajomość środków językowych (Use of English) — 6 typów zadań** *(zawiera `svg-eng-word-formation`)*
4. `enga-04` — **Rozprawka „za i przeciw” (For and Against Essay)** *(zawiera `svg-eng-essay-structure`)*
5. `enga-05` — **Rozprawka wyrażająca opinię (Opinion Essay)**
6. `enga-06` — **Artykuł publicystyczny (Article)** *(zawiera `svg-eng-article-letter-structure`)*
7. `enga-07` — **List formalny (Formal Letter / Email)**
8. `enga-08` — **Próbny Mini-Arkusz Finałowy PR (10 zadań / 25 min)**

---

## 3. Wykaz schematów SVG (`matura-app/src/data/angielski/diagrams/index.jsx`)

- `svg-eng-tenses-timeline` — Oś 12 czasów angielskich
- `svg-eng-conditionals-map` — Mapa trybów warunkowych i inwersji
- `svg-eng-passive-causative` — Strona bierna bezosobowa i *Causative*
- `svg-eng-reported-backshift` — Cofanie czasów w mowie zależnej
- `svg-eng-inversion-cleft` — Szyk w inwersji stylistycznej i *Cleft Sentences*
- `svg-eng-word-formation` — Algorytm słowotwórstwa CKE
- `svg-eng-essay-structure` — Architektura i punktacja rozprawki (5+2+3+3 = 13 pkt)
- `svg-eng-article-letter-structure` — Porównanie artykułu i listu formalnego
