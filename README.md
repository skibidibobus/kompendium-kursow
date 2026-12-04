# Kompendium Kursów — Platforma Edukacyjna (Multi-Repo)

Ustrukturyzowana platforma edukacyjna ([GitHub Pages](https://skibidibobus.github.io/kompendium-kursow/)) łącząca przygotowanie do **Matury CKE (Formuła 2023)**, **Olimpiad Przedmiotowych PZSWiR (OWoW i OIT_TIF)** oraz **Akademii Kostki Rubika**.

Repozytorium `kompendium-kursow` pełni rolę **centralnego huba** — łączy frontend (**TypeScript + React 19 + Tailwind CSS v4 + Motion + SCSS + Vite 6**), backend (**Node.js ESM**) oraz **6 niezależnych, szczegółowo opisanych prywatnych repozytoriów kursowych** podłączonych jako **Git Submodules** w katalogu `courses/`.

---

## Architektura Multi-Repo i Automatyczna Synchronizacja

Każdy obszar tematyczny posiada własne, samowystarczalne repozytorium z pełnym sylabusem, walidacją (`npm run validate`), dokumentacją i automatycznym powiadamianiem Kompendium:

| Repozytorium kursu | Ścieżka submodułu | Zakres i ścieżki | Działy / Poziomy | Bezpośredni link na stronie |
| :--- | :--- | :--- | :---: | :--- |
| [`skibidibobus/kurs-polski-matura`](https://github.com/skibidibobus/kurs-polski-matura) *(private)* | `courses/kurs-polski-matura` | Kurs Główny (10), Sprint 7h (7), Matura Ustna — 76 pytań (8) | **25** | [`#/polski`](https://skibidibobus.github.io/kompendium-kursow/#/polski) |
| [`skibidibobus/kurs-angielski-pr`](https://github.com/skibidibobus/kurs-angielski-pr) *(private)* | `courses/kurs-angielski-pr` | PR: Słownictwo (14), Gramatyka (10), Arkusz/Pisanie (8) • **DJ Maj 2027 (osobny kurs C1/C2)**: Słownictwo (10), Gramatyka (8), Arkusz/Pisanie 300–350 słów (8) | **58** | [`#/angielski`](https://skibidibobus.github.io/kompendium-kursow/#/angielski) · [`#/angielski-dwujezyczny`](https://skibidibobus.github.io/kompendium-kursow/#/angielski-dwujezyczny) |
| [`skibidibobus/kurs-fizyka-pr`](https://github.com/skibidibobus/kurs-fizyka-pr) *(private)* | `courses/kurs-fizyka-pr` | Fizyka PR CKE + wzory KaTeX + ryciny CKE PNG | **13** | [`#/fizyka`](https://skibidibobus.github.io/kompendium-kursow/#/fizyka) |
| [`skibidibobus/kurs-informatyka-pr`](https://github.com/skibidibobus/kurs-informatyka-pr) *(private)* | `courses/kurs-informatyka-pr` | Informatyka PR CKE (C++, SQL, Excel, sieci) + pliki `.txt` | **12** | [`#/informatyka`](https://skibidibobus.github.io/kompendium-kursow/#/informatyka) |
| [`skibidibobus/kurs-olimpiady`](https://github.com/skibidibobus/kurs-olimpiady) *(private)* | `courses/kurs-olimpiady` | Olimpiada OWoW (10) + Olimpiada OIT_TIF Programistyczny (10) | **20** | [`#/owow`](https://skibidibobus.github.io/kompendium-kursow/#/owow) · [`#/oittii`](https://skibidibobus.github.io/kompendium-kursow/#/oittii) |
| [`skibidibobus/kurs-kostka-rubika`](https://github.com/skibidibobus/kurs-kostka-rubika) *(private)* | `courses/kurs-kostka-rubika` | Kostka 3×3 Sub-20s (8), Kostka 2×2 Ortega Sub-10s (6), silnik 3D | **14** | [`#/kostka-rubika/3x3`](https://skibidibobus.github.io/kompendium-kursow/#/kostka-rubika/3x3) |

### Jak działają aktualizacje na żywo (CI/CD)?

```mermaid
flowchart LR
  A["Push do repo kursu (np. kurs-fizyka-pr)"] --> B["notify-kompendium.yml (repository_dispatch)"]
  B --> C["kompendium-kursow / deploy.yml"]
  C --> D["git submodule update --remote --merge"]
  D --> E["Testy backend + typecheck + E2E + Vite build"]
  E --> F["Publikacja na GitHub Pages"]
```

1. Wprowadzasz zmianę i robisz `git push` w **dowolnym** z 6 repozytoriów kursowych.
2. Workflow `.github/workflows/notify-kompendium.yml` w tym repozytorium wysyła natychmiast zdarzenie `repository_dispatch` (`course-updated`) do `kompendium-kursow` (autoryzowane sekretem `KOMPENDIUM_SYNC_TOKEN`).
3. Workflow `.github/workflows/deploy.yml` w `kompendium-kursow` pobiera najnowsze commity ze wszystkich submodułów, aktualizuje wskaźniki w `main`, synchronizuje zasoby statyczne (`cke/*.png`, `dane/inf/*.txt`), uruchamia pełne testy i publikuje nową wersję strony na **GitHub Pages**.
4. Dodatkowo harmonogram (`cron: "0 */2 * * *"`) co 2 godziny weryfikuje i synchronizuje ewentualne nieodebrane aktualizacje.

---

## Uruchomienie lokalne

### Klonowanie wraz z submodułami kursowymi

```bash
git clone --recurse-submodules https://github.com/skibidibobus/kompendium-kursow.git
cd kompendium-kursow
```

Aby pobrać najnowsze zmiany ze wszystkich 6 repozytoriów kursowych lokalnie:

```bash
git submodule update --remote --merge
```

### 1. Backend (`server/`)

```bash
cd server
npm start
```

### 2. Frontend (`matura-app/`)

```bash
cd matura-app
npm install
npm run dev
```

Skrypt `predev` / `prebuild` / `pretest` automatycznie uruchamia `npm run sync-assets`, który kopiuje rysunki CKE (`public/cke/`) oraz pliki danych informatycznych (`public/dane/inf/`) bezpośrednio z submodułów.

---

## Testy, sprawdzanie typów i build

```bash
# Backend
cd server && npm test

# Frontend (sync zasobów + TypeScript + E2E + produkcyjny build Vite)
cd matura-app
npm run typecheck
npm test
npm run build
```
