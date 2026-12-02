# Kompendium Kursów — Platforma Edukacyjna (Matura CKE, Olimpiada OWoW & Kostka Rubika)

Ustrukturyzowana platforma edukacyjna ([GitHub Pages](https://skibidibobus.github.io/kompendium-kursow/)) łącząca przygotowanie do egzaminu maturalnego CKE (Formuła 2023), Olimpiady Wiedzy o Wynalazczości oraz Akademii Kostki Rubika. Projekt łączy nowoczesny frontend (**TypeScript + React 19 + Tailwind CSS v4 + Motion + SCSS + Vite 6**) z własnym backendem **Node.js ESM** (JWT, statystyki, Panel Admina i trwała synchronizacja postępów).

---

## Architektura i technologie

- **Frontend (`matura-app/`)**:
  - **TypeScript (`src/types/`, `src/catalog/`, `src/utils/`, `src/features/`, `src/motion/`)** — ścisłe typowanie katalogu kursów, reguł dostępu i komponentów UI.
  - **React 19 + Vite 6** (`vite.config.ts`) — szybki bundler z podglądem SSR wykorzystywanym również w testach E2E.
  - **Tailwind CSS v4 (`@tailwindcss/vite`) + SCSS (`src/styles/*.scss`)** — tokeny stylistyczne (`Pracownia Focus` / `Papier Akademicki`), siatki redakcyjne i responsywne reguły bez kolizji z istniejącymi widokami KaTeX.
  - **Motion (`motion/react`)** — spójne, szybkie animacje interakcji (`MotionConfig reducedMotion="user"`, przejścia etapów i zakładki z `layoutId`).
  - **KaTeX & SVG** — renderowanie wzorów matematycznych/fizycznych oraz wektorowych diagramów dydaktycznych.
- **Backend (`server/`)**:
  - **Node.js `>= 20` (ESM, zero zewnętrznych zależności produkcyjnych)** — autoryzacja JWT, izolowane profile postępów per konto, rankingi publiczne i prywatne, Panel Admina, kopie zapasowe JSON oraz zdalna synchronizacja z GitHub Gist.

---

## Organizacja kursów (3 filary)

### 1. Przedmioty Maturalne (CKE Formuła 2023)
1. **Język Polski (PP + Ustna)** — 3 ścieżki:
   - *Kurs Główny* (`#/polski`) — 10 działów od Antyku po Współczesność i wypracowanie problemowe.
   - *Matura Próbna / Sprint 7h* (`#/polski/probna`) — 7 bloków skondensowanego powtórzenia.
   - *Matura Ustna* (`#/polski/ustna`) — komplet 76 pytań jawnych CKE (2026–2028) ze schematem wypowiedzi.
2. **Język Angielski (PR • B2+/C1)** — 3 ścieżki (32 działy):
   - *Słownictwo* (`#/angielski`) — 14 działów tematycznych CKE z odsłuchem wymowy `en-GB`.
   - *Gramatyka* (`#/angielski/gramatyka`) — 10 działów ze schematami SVG i zadaniami transformacji.
   - *Arkusz i Pisanie* (`#/angielski/arkusz`) — 8 działów: *Use of English*, 4 formy wypracowań CKE i mini-arkusz.
3. **Fizyka (PR)** (`#/fizyka`) — 13 działów CKE z diagramami SVG, wzorami KaTeX, autentycznymi zadaniami CKE (2019–2026) i sprawdzianami na czas.
4. **Informatyka (PR)** (`#/informatyka`) — 12 działów CKE (C++, pseudokod, Excel, SQL, sieci IPv4) z plikami danych `.txt` z arkuszy CKE 2023–2026.

### 2. Olimpiady Przedmiotowe
- **Olimpiada Wiedzy o Wynalazczości (I Etap)** (`#/owow`) — 10 działów opartych na Regulaminie PZSWiR 2026/27, ustawie *Prawo własności przemysłowej* oraz historii wynalazków B. Orłowskiego, wraz z 240+ fiszkami i 3 symulatorami (20 pytań / 20 min).

### 3. Akademia Kostki Rubika *(otwarta bez logowania)*
- **Kostka 3×3** (`#/kostka-rubika/3x3`) — 8 poziomów (od LBL po F2L i 2-Look OLL/PLL, cel `< 20s`).
- **Kostka 2×2** (`#/kostka-rubika/2x2`) — 6 poziomów (pełna metoda Ortega, cel `< 10s`).
- Interaktywna kostka 3D, zadania scramble i wbudowany **Stoper WCA** (Ao5 / PB).

---

## Zasady 14-dniowego dostępu próbnego

- Każde nowe konto studenckie (zarówno założone przez formularz rejestracji próbnej `/api/auth/register-trial`, jak i wygenerowane w Panelu Admina) otrzymuje automatycznie **14 dni darmowego dostępu do pierwszego tematu wszystkich 11 kursów na platformie**.
- Kolejne działy kursów zamkniętych są odblokowywane przez administratora w Panelu Admina (`allowedCourses`).
- Wszystkie istniejące konta, logi aktywności oraz postępy użytkowników (`server/data/db.json` oraz klucze `localStorage`) są w pełni zachowane.

---

## Uruchomienie lokalne

### 1. Backend (`server/`)

```bash
cd server
npm start
```

Zmienne środowiskowe:
- `ADMIN_PASSWORD` — hasło konta administratora
- `JWT_SECRET` — klucz podpisu tokenów JWT
- `PORT` — port serwera (domyślnie `3001`)
- `GIST_ID`, `GIST_TOKEN`, `GIST_FILE` — opcjonalna trwała synchronizacja z GitHub Gist

### 2. Frontend (`matura-app/`)

```bash
cd matura-app
npm install
npm run dev
```

Aplikacja działa pod adresem `http://localhost:5173` z proxy `/api` do `http://localhost:3001`.

---

## Testy, sprawdzanie typów i build

```bash
# Backend (15 testów jednostkowych i integracyjnych)
cd server && npm test

# Frontend (TypeScript + E2E + produkcyjny build Vite)
cd matura-app
npm run typecheck
npm test
npm run build
```

## CI/CD i wdrożenie

- **GitHub Actions (`.github/workflows/deploy.yml`)**: przy każdym pushu na `main` uruchamia testy backendu (`server`), `npm run typecheck`, testy E2E (`matura-app`) oraz `npm run build`, a następnie publikuje paczkę `matura-app/dist` na **GitHub Pages**.
- **Backend**: automatyczny redeploy na **Render** (`render.yaml`, `rootDir: server`).
