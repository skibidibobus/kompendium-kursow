# Kompendium Kursów — Platforma Edukacyjna (Matura CKE, OWoW & Kostka Rubika)

Kompleksowe kompendium kursów edukacyjnych (https://skibidibobus.github.io/kompendium-kursow/) łączące przygotowanie do matury CKE (Formuła 2023), Olimpiady OWoW oraz Akademii Kostki Rubika w ustrukturyzowanej aplikacji webowej (React 19 + Vite) z własnym backendem Node.js (JWT, statystyki, Panel Admina i synchronizacja postępów).

## Dostępne kursy na platformie

1. **Język Polski (Poziom Podstawowy + Matura Ustna)**
   - **Matura Próbna (Sprint 7h)** — 7 bloków skondensowanego przygotowania do matury pisemnej.
   - **Kurs Główny (10 Działów CKE)** — pełne kompendium od Antyku po Współczesność, lektury obowiązkowe i rozprawka.
   - **Matura Ustna** — komplet 76 pytań jawnych CKE (2026–2028) ze schematami wypowiedzi.
2. **Fizyka (Poziom Rozszerzony — CKE)**
   - **13 Działów CKE** (`phys-01` .. `phys-13`) od fundamentów matematycznych po fizykę współczesną, z diagramami SVG, wzorami KaTeX, autentycznymi zadaniami CKE i sprawdzianami na czas.
3. **Informatyka (Poziom Rozszerzony — CKE)**
   - **12 Działów CKE** (`inf-01` .. `inf-12`) od przypominajki C++ & STL i pseudokodu CKE, przez systemy liczbowe, logikę, algorytmikę, struktury danych i geometrię, po Excela, SQL oraz sieci IPv4 i bezpieczeństwo IT.
   - Zawiera bloki kodu C++/SQL/Excel, tabele śladów/prawdy, prawdziwe zadania z arkuszy CKE (2023–2026) wraz z plikami danych `.txt` oraz sprawdziany na czas.
4. **Język Angielski (Poziom Rozszerzony — CKE Formuła 2023)**
   - **32 Działy CKE** podzielone na 3 podkursy: **Słownictwo B2+/C1** (14 działów tematycznych CKE z odsłuchem wymowy `en-GB`), **Gramatyka PR** (10 działów ze schematami SVG i zadaniami transformacji) oraz **Arkusz i Pisanie PR** (8 działów: strategie słuchania/czytania, *Use of English*, 4 formy wypracowań CKE i próbny mini-arkusz).
5. **Akademia Kostki Rubika (2×2 i 3×3)**
   - 14 poziomów od zera do Sub-10s (2×2) i Sub-20s (3×3), interaktywny podgląd 3D i Stoper WCA.

---

## Struktura repozytorium

- `00_PLAN_NAUKI.md` – `08_SZCZEGOLOWY_PLAN_KURSU_MATURALNEGO.md` — materiały powtórkowe do języka polskiego.
- `pytania ustne/` — zestawy pytań jawnych i opracowań do matury ustnej.
- `docs/fizyka/` oraz `docs/informatyka/` — plany nauki i szczegółowe sylabusy CKE dla przedmiotów rozszerzonych.
- `matura-app/` — aplikacja frontendowa (React 19 + Vite 6 + KaTeX) hostowana na **GitHub Pages**.
- `server/` — serwer backendowy (Node.js `>= 20.0.0`, ESM, zero zależności produkcyjnych) z autoryzacją JWT, Panelem Admina i synchronizacją do GitHub Gist, hostowany na **Render**.
- `NOWY_KURS_AGENT_README.md` — przewodnik wdrożeniowy dodawania kolejnych przedmiotów na platformę.

---

## Uruchomienie lokalne

### 1. Backend (`server/`)

```bash
cd server
npm start
```

Zmienne środowiskowe wykorzystywane przez serwer:
- `ADMIN_PASSWORD` — hasło dostępu administratora
- `JWT_SECRET` — klucz podpisu tokenów JWT
- `PORT` — port nasłuchu serwera (opcjonalnie, domyślnie `3001`)

### 2. Frontend (`matura-app/`)

```bash
cd matura-app
npm install
npm run dev
```

Aplikacja uruchomi się w trybie deweloperskim pod adresem `http://localhost:5173`.

Budowanie wersji produkcyjnej:

```bash
cd matura-app
npm run build
npm run preview
```

---

## Testy

Testy backendu (`node --test`):

```bash
cd server
npm test
```

Testy aplikacji frontendowej (E2E + wszystkie kursy):

```bash
cd matura-app
npm test
```

## Wdrożenie

- **Frontend**: automatyczny deploy na **GitHub Pages** przez `.github/workflows/deploy.yml` po każdym pushu na `main`.
- **Backend**: automatyczny redeploy na **Render** (`render.yaml`, `rootDir: server`).
