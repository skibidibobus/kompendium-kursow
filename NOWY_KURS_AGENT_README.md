# Instrukcja dla Agenta AI: Dodawanie nowego kursu na platformie Kompendium Kursów

Ten dokument jest kompletnym przewodnikiem wdrożeniowym dla kolejnego agenta AI pracującego nad repozytorium **`skibidibobus/kompendium-kursow`**. Postępuj według poniższych kroków, aby dodać nowy kurs (maturalny, olimpijski lub specjalistyczny, np. Matematyka PP/PR, Angielski, Chemia, Biologia, Historia itd.) w sposób czysty, spójny z architekturą aplikacji, przetestowany, z własnym linkiem podstrony (`#/<courseId>`), w pełni zintegrowany z **panelem zarządzania dostępem kont** oraz poprawnie wdrożony przez **GitHub (GitHub Pages + Render)**.

---

## 1. Zanim zaczniesz — ustal z użytkownikiem 5 rzeczy (jeśli nie podał ich w prompcie)

1. **Przedmiot i poziom** (np. `Matematyka (PP)`, `Matematyka (PR)`, `Język Angielski`, `Biologia (PR)`).
2. **Identyfikator techniczny kursu (`<courseId>`)** — krótki, mały, bez polskich znaków (np. `matematyka`, `angielski`, `chemia`).
3. **Domyślna polityka dostępu**:
   - **Tylko dla administratora domyślnie (zalecane dla nowych/płatnych kursów, tak jak `fizyka`)**: goście i nowi uczniowie widzą kłódkę, a admin ręcznie odblokowuje kurs wybranym kontom w Panelu Admina.
   - **Publiczny / domyślny dla nowych uczniów** (tak jak `probna`, `kurs`, `ustna`): goście widzą podgląd 1. działu, a nowe konta dostają dostęp automatycznie.
4. **Zakres modułów w każdym dziale**:
   - **Wariant 3-etapowy** (jak Polski): `1. Notatki` → `2. Fiszki` → `3. Quiz`.
   - **Wariant 5-etapowy** (jak Fizyka): `1. Notatki` → `2. Fiszki` → `3. Quiz` → `4. Zadania CKE` → `5. Sprawdzian` (na czas, z regułami zaokrągleń CKE).
5. **Czy kurs wymaga wzorów LaTeX (KaTeX) i/lub wektorowych schematów SVG** (`MathText.jsx`, `DiagramRenderer.jsx`).

---

## 2. Architektura projektu i obecne kursy

### Stack technologiczny
- **Frontend (`matura-app/`)**: React 19 + Vite 6 + KaTeX (`katex`) + `lucide-react`. Nawigacja stanowa i routing podstron oparty o hash URL w `src/data/coursesCatalog.js` + `src/App.jsx` (każdy kurs ma własny link `https://skibidibobus.github.io/kompendium-kursow/#/<ścieżka>`).
- **Backend (`server/`)**: Czysty Node.js (`>= 20.0.0`, ESM, zero zewnętrznych zależności produkcyjnych), własny router HTTP (`server/index.js`), autoryzacja JWT (`server/auth.js`), baza JSON z automatyczną synchronizacją do prywatnego GitHub Gist (`server/store.js`) oraz moduł płatności/AI (`server/monetization.js`).
- **Deployment**:
  - **Frontend (GitHub Pages)**: `https://skibidibobus.github.io/kompendium-kursow/` — automatyczny build i publikacja przy każdym `git push origin main` przez `.github/workflows/deploy.yml` (`Deploy Kompendium Kursów to GitHub Pages`).
  - **Backend (Render)**: `https://matura-polski-backend.onrender.com` (konfiguracja `render.yaml`, `rootDir: server`, zmienna `VITE_API_URL` w GitHub Actions) — automatyczny redeploy z `main`.

### Mapa istniejących kursów (NIE powielaj ID ani prefiksów!)

| `courseId` | Nazwa w UI | Podstrona (`hashPath`) | Plik główny danych | Format ID działu | Prefiksy (notatki / fiszki / quiz) | Domyślny dostęp |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `probna` | Matura Próbna (7h) | `#/polski/probna` | `matura-app/src/data/levels.js` | `1` .. `7` (liczby < 100) | `n*` / `f*` / `q*` | Publiczny (gość: dział 1) + uczniowie |
| `kurs` | Kurs Główny (Polski) | `#/polski` | `matura-app/src/data/kursPodstawowyLevels.js` | `dept-01` .. `dept-10` | `kn*` / `kf*` / `kq*` | Publiczny (gość: dział 1) + uczniowie |
| `ustna` | Matura Ustna | `#/polski/ustna` | `matura-app/src/data/oralLevels.js` | `101` .. `108` (liczby >= 100) | `u*` / `uf*` / `uq*` | Publiczny (gość: dział 1) + uczniowie |
| `fizyka` | Fizyka (PR) | `#/fizyka` | `matura-app/src/data/fizyka/index.js` | `phys-01` .. `phys-13` | `pn*` / `pf*` / `pq*` | **Tylko admin** (uczniowie przez Panel Admina) |
| `informatyka` | Informatyka (PR) | `#/informatyka` | `matura-app/src/data/informatyka/index.js` | `inf-01` .. `inf-12` | `infn*` / `inff*` / `infq*` | Gość: dział 1; uczniowie: przez Panel Admina |
| `rubik2` | Kostka 2×2 | `#/kostka-rubika/2x2` | `matura-app/src/data/rubik/index.js` | `r2-01` .. `r2-06` | `r2n*` / `r2f*` / `r2q*` | Publiczny otwarty |
| `rubik3` | Kostka 3×3 | `#/kostka-rubika/3x3` | `matura-app/src/data/rubik/index.js` | `r3-01` .. `r3-08` | `r3n*` / `r3f*` / `r3q*` | Publiczny otwarty |
| `owow` | Olimpiada OWoW (I etap) | `#/owow` | `matura-app/src/data/owow/index.js` | `owow-01` .. `owow-10` | `on*` / `of*` / `oq*` | **Tylko admin** (uczniowie przez Panel Admina) |
| `angvocab` | Angielski PR — Słownictwo | `#/angielski` | `matura-app/src/data/angielski/index.js` | `engv-01` .. `engv-14` | `evn*` / `evf*` / `evq*` | Gość: dział 1; uczniowie: przez Panel Admina |
| `anggram` | Angielski PR — Gramatyka | `#/angielski/gramatyka` | `matura-app/src/data/angielski/index.js` | `engg-01` .. `engg-10` | `egn*` / `egf*` / `egq*` | Gość: dział 1; uczniowie: przez Panel Admina |
| `angarkusz` | Angielski PR — Arkusz i Pisanie | `#/angielski/arkusz` | `matura-app/src/data/angielski/index.js` | `enga-01` .. `enga-08` | `ean*` / `eaf*` / `eaq*` | Gość: dział 1; uczniowie: przez Panel Admina |
| `angdjvocab` | Angielski DJ — Słownictwo C1/C2 | `#/angielski-dwujezyczny` | `matura-app/src/data/angielski-dj/index.js` | `djv-01` .. `djv-10` | `djvn*` / `djvf*` / `djvq*` | Gość: dział 1; uczniowie: przez Panel Admina (14d trial) |
| `angdjgram` | Angielski DJ — Gramatyka C1/C2 | `#/angielski-dwujezyczny/gramatyka` | `matura-app/src/data/angielski-dj/index.js` | `djg-01` .. `djg-08` | `djgn*` / `djgf*` / `djgq*` | Gość: dział 1; uczniowie: przez Panel Admina (14d trial) |
| `angdjarkusz` | Angielski DJ — Arkusz i Pisanie | `#/angielski-dwujezyczny/arkusz` | `matura-app/src/data/angielski-dj/index.js` | `dja-01` .. `dja-08` | `djan*` / `djaf*` / `djaq*` | Gość: dział 1; uczniowie: przez Panel Admina (14d trial) |

> **KRYTYCZNA ZASADA PREFIKSÓW!**
> Funkcje `classifyNoteCourse`, `classifyCardCourse` i `classifyQuizCourse` w `server/store.js` klasyfikują postęp i XP ucznia na podstawie prefiksów ID. Nowy kurs **MUSI** mieć całkowicie unikalne, niekolidujące prefiksy (np. dla matematyki: dział `math-01`, notatki `mn1-1`, fiszki `mf1-1`, quiz `mq1-1`, zadania CKE `cke-math-01-1`, sprawdzian `ex-math-01-1`). **Uwaga:** sprawdź, aby prefiks nie zaczynał się od `u`, `kn`, `kf`, `pn`, `pf`, `infn`, `inff`, `r2`, `r3`, `on`, `of`, `evn`, `evf`, `egn`, `egf`, `ean`, `eaf`, `djvn`, `djvf`, `djgn`, `djgf`, `djan`, `djaf`, `dept-`, `phys-`, `inf-`, `owow-`, `engv-`, `engg-`, `enga-`, `djv-`, `djg-`, `dja-`!

---

## 3. Wzorzec danych nowego kursu

Jako najlepszy, najnowocześniejszy wzorzec referencyjny traktuj kurs fizyki:
- Materiały źródłowe Markdown: `docs/fizyka/` (`00_PLAN_NAUKI_FIZYKA.md`, `01_SZCZEGOLOWY_PLAN_KURSU_FIZYKA.md`)
- Dane frontendowe: `matura-app/src/data/fizyka/` (`index.js`, `phys01_fundamenty.js` …, `tasks/`, `exams/`, `diagrams/`)

Dla nowego kursu utwórz:
1. `docs/<courseId>/00_PLAN_NAUKI_<COURSE>.md` oraz `docs/<courseId>/01_SZCZEGOLOWY_PLAN_KURSU_<COURSE>.md` (plan nauki i sylabus CKE).
2. `matura-app/src/data/<courseId>/`:
   - `index.js` — eksportujący np. `export const <COURSE>_LEVELS = [...]`
   - osobny plik na każdy dział (np. `math01_liczby.js`, `math02_funkcje.js`, …)
   - opcjonalnie: `tasks/` (zadania CKE), `exams/` (sprawdziany na czas), `diagrams/` (komponenty SVG w `index.jsx`).

### Struktura obiektu działu (`level`)

```js
export const math01Liczby = {
  id: 'math-01',              // unikalny prefiks kursu + dwucyfrowy numer
  displayNum: 1,              // numer wyświetlany na liście w Sidebarze
  code: 'DZIAŁ 1',
  title: 'Liczby rzeczywiste i logarytmy',
  subtitle: 'Krótki opis działu pod nagłówkiem',
  duration: '4–6 h (Tydzień 1)',
  xp: 220,

  // 1. NOTATKI (NotesView.jsx)
  notes: [
    {
      id: 'mn1-1',            // unikalny prefiks notatek kursu!
      title: 'Tytuł sekcji notatki',
      badge: 'Podstawa CKE',
      intro: 'Wprowadzenie z obsługą LaTeX ($a^2 + b^2 = c^2$) i **pogrubienia**.',
      blocks: [
        {
          type: 'prose',
          heading: 'Podtytuł akapitu',
          paragraphs: [
            'Tekst z wzorem inline $x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$ oraz **ważnym pojęciem**.',
            'Wzór blokowy: $$\\log_a(b \\cdot c) = \\log_a b + \\log_a c$$',
          ],
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Nazwa pojęcia / wzoru',
              desc: 'Krótki opis widoczny na karcie',
              details: {
                summary: 'Rozwinięcie po kliknięciu karty',
                bullets: ['Punkt 1', 'Punkt 2'],
                essayUse: 'Wskazówka egzaminacyjna CKE',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'amber',   // 'amber' | 'emerald' | 'blue'
          title: 'Pułapka CKE',
          items: ['Punkt 1', 'Punkt 2'],
        },
        {
          type: 'quote',
          label: 'Wzorzec / Twierdzenie',
          text: 'Treść wyróżnionego cytatu lub twierdzenia.',
        },
        // Opcjonalnie — wymaga rejestracji w DiagramRenderer.jsx:
        {
          type: 'diagram',
          svgId: 'svg-math-01-przyklad',
          title: 'Rysunek 1. Opis schematu',
          caption: 'Podpis pod schematem',
        },
      ],
    },
  ],

  // 2. FISZKI (FlashcardsView.jsx)
  flashcards: [
    {
      id: 'mf1-1',            // unikalny prefiks fiszek kursu!
      front: 'Pytanie na przodzie fiszki (obsługuje LaTeX i **bold**)',
      back: 'Odpowiedź na odwrocie fiszki',
      hint: 'Opcjonalna podpowiedź',
      category: 'pojecie',    // dowolna etykieta kategorii
    },
  ],

  // 3. QUIZ (QuizView.jsx) — ZAWSZE dokładnie 4 opcje, correct: 0..3
  quiz: [
    {
      id: 'mq1-1',
      q: 'Treść pytania testowego?',
      options: ['Odpowiedź A', 'Odpowiedź B', 'Odpowiedź C', 'Odpowiedź D'],
      correct: 1,
      explanation: 'Wyjaśnienie poprawnej odpowiedzi.',
      examTip: 'Opcjonalna wskazówka pod klucz CKE.',
    },
  ],

  // 4. ZADANIA CKE (opcjonalnie — ExamTaskView.jsx)
  examTasks: [
    {
      id: 'cke-math-01-1',
      source: 'CKE Maj 2024 • Formuła 2023',
      title: 'Tytuł zadania',
      maxPoints: 2,
      difficulty: 'standard', // 'podstawa' | 'standard' | 'wyzwanie'
      arkuszeUrl: 'https://arkusze.pl/matematyka-matura-poziom-podstawowy/',
      // svgId: 'svg-math-01-przyklad', // opcjonalnie
      prompt: 'Treść zadania z danymi...',
      expectedValue: 12.5,    // liczba do automatycznego sprawdzania
      tolerance: 0.1,
      unit: 'cm',
      hint: 'Wskazówka krok 1',
      solutionSteps: ['Krok 1...', 'Krok 2...'],
      ckeKey: ['1 pkt — ...', '1 pkt — ...'],
    },
  ],

  // 5. SPRAWDZIAN NA CZAS (opcjonalnie — DepartmentExamView.jsx)
  exam: {
    title: 'Sprawdzian końcowy — Dział 1',
    timeLimitMin: 20,
    tasks: [
      {
        id: 'ex-math-01-1',
        title: 'Krótki tytuł zadania',
        maxPoints: 2,
        prompt: 'Treść zadania...',
        roundingRule: 'Wynik podaj z dokładnością do 0,1.',
        expectedValue: 4.5,
        tolerance: 0.05,
        unit: '',
        officialAnswer: '4,5',
        shortExplanation: 'Krótkie uzasadnienie rozwiązania.',
      },
    ],
  },
};
```

### Zasady formatowania tekstu (`MathText.jsx`)
- W plikach `.js` **zawsze podwajaj ukośniki w LaTeX**: `'\\frac{a}{b}'`, `'\\sqrt{2}'`, `'\\text{cm}'`, `'\\cdot'`, `'\\vec{v}'`. Pojedynczy `\t` lub `\f` w stringu JS zostanie zinterpretowany jako tabulator/form-feed i zepsuje wzór!
- Używaj `$...$` dla wzorów inline, `$$...$$` dla wzorów blokowych, oraz `**tekst**` dla pogrubień.
- Polskie przecinki dziesiętne w LaTeX zapisuj jako `{,}` (np. `$3{,}14$`), aby KaTeX nie dodawał spacji po przecinku.
- Wszystkie diagramy SVG muszą używać zmiennych CSS motywu (`var(--text)`, `var(--accent)`, `var(--border)`, `var(--bg-card)` itp. — zobacz `matura-app/src/data/fizyka/diagrams/svgPrimitives.jsx`), aby dobrze wyglądały zarówno w trybie ciemnym (`Focus`), jak i jasnym (`Papier`).

---

## 4. Checklista implementacji (wszystkie pliki do aktualizacji)

Przejdź po kolei przez **każdy** punkt poniżej — pominięcie któregokolwiek pliku spowoduje brak kursu w uprawnieniach, brak zapisu postępu albo błąd w UI.

### Etap A — Backend i kontrola dostępu (`server/`)

1. **`server/store.js`** (KLUCZOWY PLIK UPRAWNIEŃ I POSTĘPU):
   - Dodaj `'<courseId>'` do `ALL_COURSES` (linia ~6). Dzięki temu:
     - Konto `admin` **automatycznie** dostaje pełny dostęp do nowego kursu (`normalizeUserCourses`, `getEffectiveAccess`).
     - Endpoint `POST /api/admin/users/:id/courses` zaakceptuje nowy kurs w `sanitizeAllowedCourses()`.
   - Zdecyduj o `DEFAULT_STUDENT_COURSES` (linia ~7):
     - Jeśli kurs ma być domyślnie **zablokowany dla uczniów** (tylko admin + ręczne odblokowanie w Panelu Admina) — **NIE** dodawaj go do `DEFAULT_STUDENT_COURSES`.
     - Jeśli ma być odblokowany od razu dla nowych kont — dodaj go do `DEFAULT_STUDENT_COURSES`.
   - Zaktualizuj `DEFAULT_PROGRESS.activeLevelByCourse` (linia ~119) — dodaj `<courseId>: '<pierwszy-level-id>'`.
   - Zaktualizuj `sanitizeProgress()` (linia ~137):
     - Dodaj `'<courseId>'` do `validCourses` (najlepiej użyć `ALL_COURSES`!).
     - Dodaj `<courseId>: savedLevels.<courseId> ?? '<pierwszy-level-id>'` do `activeLevelByCourse`.
   - Zaktualizuj klasyfikatory postępu (linie ~183–206):
     - `classifyNoteCourse(noteId)` — dodaj `if (id.startsWith('<prefiksNotatki>')) return '<courseId>';` **przed** fallbackiem `return 'probna'`.
     - `classifyCardCourse(cardId)` — dodaj `if (id.startsWith('<prefiksFiszki>')) return '<courseId>';`.
     - `classifyQuizCourse(quizKey)` — dodaj `if (key.startsWith('<prefiksDzialu>')) return '<courseId>';`.
   - Zaktualizuj `computeProgressStats()` (linie ~208–268):
     - Dodaj wpis `<courseId>` do obiektu `byCourse` (lub zbuduj go dynamicznie z `ALL_COURSES`), dodaj do pętli XP i do sum łącznych (`notesCount`, `knownCards`, `reviewCards`, `quizzesTaken`, `quizAttempts`).
   - Zaktualizuj `getPublicLeaderboard(course)` (linia ~529), jeśli nowy kurs ma mieć osobny ranking publiczny.
2. **`server/index.js`**:
   - Sprawdź, czy `POST /api/admin/users` poprawnie przyjmuje `allowedCourses` z body (obecnie przyjmuje: `Array.isArray(body.allowedCourses) ? body.allowedCourses : [...DEFAULT_STUDENT_COURSES]`).
   - Endpoint `POST /api/admin/users/:id/courses` działa już w pełni dynamicznie dla wszystkich ID z `ALL_COURSES` i loguje zmiany (`courses_updated`).
3. **`server/monetization.js`** (opcjonalnie):
   - Jeśli użytkownik korzysta z płatności Stripe (`PLANS`) lub Asystenta AI (`loadCourseContext`), rozważ aktualizację `PLANS` oraz ścieżki kontekstu kursowego.

---

### Etap B — Katalog kursów, Panel Admina i edycja dostępu kont (BARDZO WAŻNE!)

1. **`matura-app/src/data/coursesCatalog.js`** (CENTRALNY KATALOG KURSÓW I PODSTRON):
   - Dodaj nowy kurs do `ALL_COURSES_CATALOG`:
     ```js
     { id: '<courseId>', label: '<Pełna nazwa kursu>', shortLabel: '<Krótka etykieta>', hashPath: '#/<courseId>' },
     ```
   - Jeśli kurs ma być domyślnie przyznawany nowym uczniom we frontendowych formularzach, dodaj jego ID do `DEFAULT_STUDENT_COURSE_IDS` (musi być spójne z `DEFAULT_STUDENT_COURSES` w `server/store.js`).
   - Dodaj regułę parsowania nowej podstrony w `parseCourseHashRoute()` (np. `if (h.startsWith('#/<courseId>')) return { showWelcome: false, course: '<courseId>' };`), dzięki czemu bezpośredni link `https://skibidibobus.github.io/kompendium-kursow/#/<courseId>` od razu otworzy nowy kurs i nie zostanie nadpisany przez `probna` ani zapisany postęp z serwera.

2. **`matura-app/src/components/AdminDashboardView.jsx`** (główny Panel Admina):
   - Zaimportuj tablicę poziomów nowego kursu (`import { <COURSE>_LEVELS } from '../data/<courseId>';`) i dopisz ją do słownika `COURSE_LEVELS_BY_ID`.
   - Reszta UI (`COURSES_META`, przyciski-pigułki `course-access-pill` w zakładce `Konta i Dostępy`, formularz tworzenia konta `newAllowedCourses`, karty statystyk oraz chipy postępu) pobiera listę kursów **automatycznie z `ALL_COURSES_CATALOG`**.

3. **`matura-app/src/components/AccountModal.jsx`** (szybki podgląd konta / modal):
   - `ALL_COURSES_LIST` i `COURSE_LABELS` zasilają się **automatycznie z `coursesCatalog.js`** — po zaktualizowaniu katalogu sprawdź tylko, czy modal poprawnie renderuje nowy kurs w uprawnieniach i rankingu.

---

### Etap C — Integracja z Frontendem (`matura-app/src/`)

1. **`matura-app/src/App.jsx`**:
   - Zaimportuj `<COURSE>_LEVELS` z `./data/<courseId>`.
   - Dodaj `'<courseId>'` do `VALID_COURSES`, `DEFAULT_LEVEL_BY_COURSE`, `COURSE_LEVELS_MAP`, `COURSE_TITLES`, `COURSE_LABELS` oraz `COURSE_DOCUMENT_TITLES` (tytuł karty w przeglądarce: np. `'<Nazwa Kursu> • Kompendium Kursów'`).
   - Jeśli kurs ma być dostępny dla gości (podgląd 1. działu), dodaj go do `DEFAULT_PUBLIC_COURSES`. Jeśli ma być domyślnie zablokowany (tylko admin + uprawnieni uczniowie), **NIE** dodawaj go do `DEFAULT_PUBLIC_COURSES`.
   - Zakładki `4. Zadania CKE` i `5. Sprawdzian` działają już dynamicznie na podstawie `activeLevel?.examTasks` oraz `activeLevel?.exam` (sprawdź jedynie ewentualne etykiety kursów niematuralnych).

2. **`matura-app/src/components/Sidebar.jsx`**:
   - Dodaj tytuł w `COURSE_BRAND_TITLES` oraz podtytuł w `COURSE_BRAND_SUBTITLES`.
   - Dodaj przycisk nowego przedmiotu w `.subject-switcher` z ikoną `<Lock size={11} />`, gdy `!allowedCourses.includes('<courseId>')`, oraz dopasowany baner pod przełącznikiem (pigułka „Kopiuj link” korzysta automatycznie z `COURSE_HASH_PATHS`).

3. **`matura-app/src/index.css`**:
   - Upewnij się, że `.subject-switcher` układa wszystkie przyciski przedmiotów czysto na desktopie i na telefonie (`mobile-open`).

4. **`matura-app/src/components/DiagramRenderer.jsx`** (jeśli kurs ma schematy SVG):
   - Zaimportuj słownik diagramów nowego kursu i połącz go w `ALL_DIAGRAMS`:
     ```js
     const ALL_DIAGRAMS = { ...PHYSICS_DIAGRAMS, ...NEW_COURSE_DIAGRAMS };
     ```

5. **`matura-app/src/components/RankingView.jsx`** i **`WelcomePage.jsx`** (opcjonalnie):
   - Dodaj zakładkę nowego kursu w `RankingView.jsx`, jeśli ma mieć publiczny ranking.
   - Dodaj kartę kursu (z przyciskami `Otwórz kurs` i `Kopiuj link`) w `WelcomePage.jsx`, jeśli ma być widoczny na stronie startowej.

---

## 5. Testy i weryfikacja przed commitem (OBOWIĄZKOWE)

Nie pushuj zmian bez przejścia pełnej weryfikacji!

### 1. Dodaj testy nowego kursu
- Utwórz `matura-app/tests/<courseId>.test.js` na wzór `matura-app/tests/fizyka.test.js`:
  - Sprawdź liczbę działów, poprawność i unikalność ID (`notes`, `flashcards`, `quiz`, `examTasks`, `exam`).
  - Sprawdź, że każde pytanie quizu ma 4 opcje i `correct` w przedziale `0..3`.
  - Sprawdź, że każdy `svgId` istnieje w rejestrze diagramów (`DiagramRenderer`).
  - Sprawdź renderowanie SSR (`renderToStaticMarkup(React.createElement(App))`): blokada dla gościa/ucznia bez uprawnień, odblokowanie dla admina oraz ucznia z przyznanym dostępem.
- Zarejestruj nowy plik testowy w `matura-app/tests/e2e-runner.js` (`await import('./<courseId>.test.js');`).
- W `server/tests/server.test.js` upewnij się, że istniejące testy przechodzą i dopisz test sprawdzający:
  - nadawanie i odbieranie nowego kursu uczniowi przez `POST /api/admin/users/:id/courses`,
  - zapisywanie i klasyfikację postępu (XP, notatki, fiszki, quizy) nowego kursu w `store.js`.

### 2. Uruchom pełny zestaw testów i build produkcyjny

```bash
# Testy backendu
cd server && npm test

# Testy frontendu (E2E + wszystkie kursy)
cd ../matura-app && npm test

# Build produkcyjny (weryfikuje importy, JSX, KaTeX, Vite)
npm run build
```

Opcjonalnie uruchom aplikację lokalnie i sprawdź ją w przeglądarce:
```bash
# Terminal 1 (backend na porcie 3001)
cd server && npm start

# Terminal 2 (frontend na porcie 5173 z proxy /api -> 3001)
cd matura-app && npm run dev
```
Domyślne dane admina lokalnie: login `admin`, hasło z `ADMIN_PASSWORD` (domyślnie `MaturaAdmin2026!`).

---

## 6. Jak korzystać z GitHuba i wdrożyć zmiany

### Konfiguracja repozytorium
- **Repozytorium GitHub**: `skibidibobus/kompendium-kursow`
- **Remote `origin`**: `https://github.com/skibidibobus/kompendium-kursow.git`
- **Adres produkcji (GitHub Pages)**: `https://skibidibobus.github.io/kompendium-kursow/` (bezpośredni link do kursu: `https://skibidibobus.github.io/kompendium-kursow/#/<courseId>`)
- **Gałąź produkcyjna**: `main`
- **GitHub CLI (`gh`)**: zainstalowane i zalogowane na konto `skibidibobus` (protokół HTTPS, uprawnienia: `repo`, `workflow`, `gist`). Jeśli `gh` nie jest w domyślnym `PATH`, znajduje się w `/Users/hubertlichorobiec/.local/bin/gh`.

### Bezpieczeństwo — czego NIGDY nie commitować!
Plik `.gitignore` chroni poniższe ścieżki, ale **zawsze sprawdzaj `git status` i `git diff --cached`** przed commitem:
- ❌ `.env`, `.env.local` (hasła, klucze API, `JWT_SECRET`, `GIST_TOKEN`)
- ❌ `server/data/` (lokalna baza użytkowników `db.json`)
- ❌ `node_modules/`, `matura-app/dist/`
- ❌ `.agents/` (wewnętrzne pliki robocze agentów)

### Procedura publikacji krok po kroku

```bash
# 1. Sprawdź stan repozytorium i upewnij się, że jesteś na aktualnym main
git status -sb
git pull --rebase origin main

# 2. Sprawdź zmienione pliki — upewnij się, że nie ma śmieci ani sekretów
git status
git diff --stat

# 3. Dodaj pliki i utwórz czytelny commit (Conventional Commits)
git add <pliki>
git commit -m "feat(<courseId>): add <Nazwa Kursu> course, admin access toggles, and tests"

# 4. Wypchnij na GitHub (to automatycznie uruchamia deploy!)
git push origin main
```

### Weryfikacja wdrożenia po `git push`

1. **Frontend (GitHub Pages)** — sprawdź status workflow `.github/workflows/deploy.yml` i żywą stronę `https://skibidibobus.github.io/kompendium-kursow/`:
   ```bash
   gh run list --limit 5
   # Opcjonalnie poczekaj na zakończenie najnowszego runa:
   gh run watch
   gh api repos/skibidibobus/kompendium-kursow/pages --jq '{status, html_url}'
   ```
2. **Backend (Render)** — po ok. 1–3 minutach od pusha sprawdź, czy serwer wstał z nową wersją:
   ```bash
   curl -s https://matura-polski-backend.onrender.com/api/health
   ```
   > **Ważne o bazie produkcyjnej na Renderze:**
   > Backend trzyma bazę użytkowników w prywatnym GitHub Gist (`persistence.mode: "github-gist"`). Po restarcie z nowym `ALL_COURSES`:
   > - Konto **admina** od razu widzi nowy kurs w pełni odblokowany.
   > - Istniejące konta uczniów zachowują swoje dotychczasowe uprawnienia i postępy bez żadnej utraty danych.
   > - W Panelu Admina → **Konta i Dostępy** pojawia się nowa pigułka kursu — kliknięcie natychmiast zapisuje uprawnienie na serwerze i synchronizuje do Gist!

---

## 7. Definicja ukończenia (Checklist przed oddaniem zadania użytkownikowi)

Zanim napiszesz podsumowanie użytkownikowi, potwierdź że:
- [ ] Dane nowego kursu są w `matura-app/src/data/<courseId>/` z unikalnymi, niekolidującymi prefiksami ID.
- [ ] Katalog kursów (`matura-app/src/data/coursesCatalog.js`) ma wpis w `ALL_COURSES_CATALOG` oraz obsługę podstrony `#/<courseId>` w `parseCourseHashRoute()`.
- [ ] Backend (`server/store.js`) obsługuje nowy kurs w `ALL_COURSES`, `DEFAULT_PROGRESS`, `sanitizeProgress`, klasyfikatorach (`classify*Course`) oraz `computeProgressStats`.
- [ ] **Panel Admina** (`AdminDashboardView.jsx` — `COURSE_LEVELS_BY_ID`) oraz **AccountModal** (`AccountModal.jsx`) pozwalają jednym kliknięciem włączać/wyłączać dostęp do nowego kursu dla każdego ucznia i wyświetlają statystyki tego kursu.
- [ ] Nawigacja (`Sidebar.jsx`, `App.jsx`, `index.css`) poprawnie przełącza kursy na desktopie i mobile, pokazuje kłódkę bez uprawnień i obsługuje zakładki (3 lub 5 w zależności od kursu).
- [ ] Wszystkie wzory LaTeX i `**bold**` renderują się czysto przez `MathText`, a ewentualne diagramy SVG działają w trybie ciemnym i jasnym.
- [ ] Przeszły wszystkie testy (`cd server && npm test`, `cd matura-app && npm test`) oraz `cd matura-app && npm run build`.
- [ ] Zmiany zostały elegancko scommitowane, wypchnięte na `origin main`, a workflow GitHub Pages (`gh run list`) zakończył się statusem `completed / success`.

---

## 8. Gotowy prompt startowy dla użytkownika (do wklejenia kolejnemu agentowi)

> **Przykład, jak rozpocząć kolejną sesję:**
> „Przeczytaj dokładnie plik `NOWY_KURS_AGENT_README.md` w tym repozytorium. Chcę dodać nowy kurs: **[np. Matematyka Poziom Podstawowy / Angielski / Chemia PR]**. Ma być domyślnie **[tylko dla admina z możliwością ręcznego włączania uczniom / dostępny dla wszystkich]** i zawierać **[3 etapy: Notatki, Fiszki, Quiz / 5 etapów z Zadaniami CKE i Sprawdzianem]**. Zaproponuj najpierw krótki plan działów, a po mojej akceptacji zaimplementuj całość wraz z edycją dostępu w Panelu Admina, testami oraz wdrożeniem na GitHuba.”
