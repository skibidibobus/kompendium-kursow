import type {
  CourseCatalogItem,
  CourseId,
  CoursePillarId,
  PillarDefinition,
  SubjectGroup,
  SubjectGroupId,
} from '../types/platform';

/**
 * Single source of truth for course IDs, grouping into pillars/subjects,
 * labels, and dedicated subpage hash URLs.
 */
export const ALL_COURSES_CATALOG: readonly CourseCatalogItem[] = [
  {
    id: 'kurs',
    label: 'Kurs Główny',
    shortLabel: 'Kurs Główny',
    hashPath: '#/polski',
    pillar: 'matura',
    subjectId: 'polski',
    badge: '10 działów CKE',
    subtitle: 'Od Antyku po Współczesność i wypracowanie problemowe',
    chaptersCount: 10,
    highlightSummary: 'Wszystkie lektury z gwiazdką i matryca motywów',
  },
  {
    id: 'probna',
    label: 'Matura Próbna (7h)',
    shortLabel: 'Sprint 7h',
    hashPath: '#/polski/probna',
    pillar: 'matura',
    subjectId: 'polski',
    badge: '7 bloków • Sprint',
    subtitle: 'Technika arkusza, notatka syntetyzująca i szybka powtórka',
    chaptersCount: 7,
    highlightSummary: '15 przekrojowych notatek i 112 pytań CKE',
  },
  {
    id: 'ustna',
    label: 'Matura Ustna',
    shortLabel: 'Matura Ustna',
    hashPath: '#/polski/ustna',
    pillar: 'matura',
    subjectId: 'polski',
    badge: '8 poziomów • 76 pytań',
    subtitle: 'Komplet pytań jawnych CKE (2026–2028) ze schematem odpowiedzi',
    chaptersCount: 8,
    highlightSummary: '76 pytań jawnych: Teza → 3 Argumenty → Kontekst',
  },
  {
    id: 'angvocab',
    label: 'Angielski PR — Słownictwo',
    shortLabel: 'Ang. Słownictwo',
    hashPath: '#/angielski',
    pillar: 'matura',
    subjectId: 'angielski',
    badge: '14 działów • B2+/C1',
    subtitle: 'Wszystkie 14 działów podstawy CKE z wymową en-GB',
    chaptersCount: 14,
    highlightSummary: '168+ fiszek z odsłuchem, idiomy i Word Formation',
  },
  {
    id: 'anggram',
    label: 'Angielski PR — Gramatyka',
    shortLabel: 'Ang. Gramatyka',
    hashPath: '#/angielski/gramatyka',
    pillar: 'matura',
    subjectId: 'angielski',
    badge: '10 działów • B2+/C1',
    subtitle: 'Czasy, tryby warunkowe, inwersja i transformacje CKE',
    chaptersCount: 10,
    highlightSummary: 'Schematy SVG + smart sprawdzanie skrótów i UK/US',
  },
  {
    id: 'angarkusz',
    label: 'Angielski PR — Arkusz i Pisanie',
    shortLabel: 'Ang. Arkusz/Pisanie',
    hashPath: '#/angielski/arkusz',
    pillar: 'matura',
    subjectId: 'angielski',
    badge: '8 działów • Pisanie C1',
    subtitle: 'Use of English, rozprawka, artykuł, list formalny i mini-arkusz',
    chaptersCount: 8,
    highlightSummary: '4 formy wypowiedzi na 13/13 pkt i próbny arkusz',
  },
  {
    id: 'angdjvocab',
    label: 'Angielski DJ — Słownictwo C1/C2',
    shortLabel: 'DJ Słownictwo',
    hashPath: '#/angielski-dwujezyczny',
    pillar: 'matura',
    subjectId: 'angielskidj',
    badge: '10 działów • C1/C2',
    subtitle: 'Od B2 do C1/C2: rejestr formalny, kolokacje, polisemia i idiomy C2',
    chaptersCount: 10,
    highlightSummary: '512 fiszek ze wszystkimi zamianami B2→C2 + wymowa en-GB',
  },
  {
    id: 'angdjgram',
    label: 'Angielski DJ — Gramatyka C1/C2',
    shortLabel: 'DJ Gramatyka',
    hashPath: '#/angielski-dwujezyczny/gramatyka',
    pillar: 'matura',
    subjectId: 'angielskidj',
    badge: '8 działów • C1/C2',
    subtitle: 'Aspekt, hedging, distancing, nominalizacja, inwersja i subjunctive',
    chaptersCount: 8,
    highlightSummary: '272 fiszki z transformacjami B2→C2 i zadaniami CKE DJ',
  },
  {
    id: 'angdjarkusz',
    label: 'Angielski DJ — Arkusz i Pisanie',
    shortLabel: 'DJ Arkusz/Pisanie',
    hashPath: '#/angielski-dwujezyczny/arkusz',
    pillar: 'matura',
    subjectId: 'angielskidj',
    badge: '8 działów • Maj 2027',
    subtitle: 'Słuchanie/Czytanie C1/C2, Use of English i wypracowanie 300–350 słów',
    chaptersCount: 8,
    highlightSummary: '279 fiszek zwrotów C1/C2, wzorce 15/15 pkt i mini-arkusz',
  },
  {
    id: 'fizyka',
    label: 'Fizyka (PR)',
    shortLabel: 'Fizyka PR',
    hashPath: '#/fizyka',
    pillar: 'matura',
    subjectId: 'fizyka',
    badge: '13 działów • CKE',
    subtitle: 'Od fundamentów matematycznych po fizykę współczesną',
    chaptersCount: 13,
    highlightSummary: 'Wzory KaTeX, schematy SVG i zadania CKE 2019–2026',
  },
  {
    id: 'informatyka',
    label: 'Informatyka (PR)',
    shortLabel: 'Informatyka PR',
    hashPath: '#/informatyka',
    pillar: 'matura',
    subjectId: 'informatyka',
    badge: '12 działów • C++ / SQL / Excel',
    subtitle: 'Algorytmika C++, pseudokod, arkusz kalkulacyjny, SQL i sieci IPv4',
    chaptersCount: 12,
    highlightSummary: 'Prawdziwe zadania CKE 2023–2026 z plikami .txt',
  },
  {
    id: 'owow',
    label: 'Olimpiada OWoW (I etap)',
    shortLabel: 'OWoW',
    hashPath: '#/owow',
    pillar: 'olimpiady',
    subjectId: 'owow',
    badge: '11 działów • PZSWiR 2026/27',
    subtitle: 'Regulamin, Prawo własności przemysłowej i pełna historia wynalazków',
    chaptersCount: 11,
    highlightSummary: '330+ fiszek, Bank 50 testów (1000 pytań ABCD) i 3 symulatory I etapu',
  },
  {
    id: 'oittprog',
    label: 'Olimpiada OIT_TIF (Programistyczny)',
    shortLabel: 'OIT_TIF',
    hashPath: '#/oittii',
    pillar: 'olimpiady',
    subjectId: 'oittii',
    badge: '10 działów • Etap I–III',
    subtitle: 'C++, C#, Python, Web/PHP, SQL, algorytmy i bezpieczeństwo aplikacji',
    chaptersCount: 10,
    highlightSummary: 'Teoria, zadania praktyczne i pełne symulatory Etapu I, II oraz Finału',
  },
  {
    id: 'rubik3',
    label: 'Kostka Rubika 3×3',
    shortLabel: 'Kostka 3×3',
    hashPath: '#/kostka-rubika/3x3',
    pillar: 'speedcubing',
    subjectId: 'rubik',
    badge: '8 poziomów • Cel < 20s',
    subtitle: 'Notacja, LBL, F2L, 2-Look OLL/PLL i Stoper WCA',
    chaptersCount: 8,
    highlightSummary: 'Interaktywne scramble 3D i Stoper WCA',
    isPublicOpen: true,
  },
  {
    id: 'rubik2',
    label: 'Kostka Rubika 2×2',
    shortLabel: 'Kostka 2×2',
    hashPath: '#/kostka-rubika/2x2',
    pillar: 'speedcubing',
    subjectId: 'rubik',
    badge: '6 poziomów • Cel < 10s',
    subtitle: 'Notacja, metoda warstwowa i pełna Ortega (7 OLL + 5 PBL)',
    chaptersCount: 6,
    highlightSummary: 'Algorytmy weryfikowane silnikiem kostki',
    isPublicOpen: true,
  },
];

export const COURSE_PILLARS: readonly PillarDefinition[] = [
  {
    id: 'matura',
    title: 'Przedmioty Maturalne',
    shortTitle: 'Matura',
    description:
      'Pięć niezależnych ścieżek maturalnych (w tym osobna Matura Dwujęzyczna z Angielskiego na Maj 2027). Każde konto otrzymuje 14 dni darmowego dostępu do 1. tematu we wszystkich ścieżkach.',
    subjectIds: ['polski', 'angielski', 'angielskidj', 'fizyka', 'informatyka'],
  },
  {
    id: 'olimpiady',
    title: 'Olimpiady Przedmiotowe (PZSWiR)',
    shortTitle: 'Olimpiady',
    description:
      'Specjalistyczne przygotowanie pod olimpiady PZSWiR: OWoW (I etap) oraz wszystkie trzy etapy Olimpiady Innowacji Technicznych w Telekomunikacji i Informatyce (Blok Programistyczny).',
    subjectIds: ['owow', 'oittii'],
  },
  {
    id: 'speedcubing',
    title: 'Akademia Kostki Rubika',
    shortTitle: 'Kostka',
    description:
      'Otwarte ścieżki speedcubingu 3×3 i 2×2 z interaktywną wizualizacją ruchów, zadaniami scramble oraz stoperem WCA z pomiarem Ao5.',
    subjectIds: ['rubik'],
  },
];

export const COURSE_SUBJECT_GROUPS: readonly SubjectGroup[] = [
  {
    id: 'polski',
    pillar: 'matura',
    title: 'Język Polski (PP + Ustna)',
    badge: '3 ścieżki • 25 działów',
    description:
      'Kurs główny od Antyku po Współczesność, szybki Sprint 7h przed próbnym arkuszem oraz pełna baza 76 pytań jawnych na część ustną.',
    highlights: [
      'Wszystkie lektury z gwiazdką i matryca motywów',
      'Notatka syntetyzująca i rozprawka na 35/35 pkt',
      '76 pytań jawnych ze schematem Teza → Argumenty',
    ],
    courseIds: ['kurs', 'probna', 'ustna'],
    defaultCourseId: 'kurs',
    accentTone: 'ochre',
  },
  {
    id: 'angielski',
    pillar: 'matura',
    title: 'Język Angielski (PR)',
    badge: '3 ścieżki • 32 działy',
    description:
      'Kompletny poziom B2+/C1 rozbity na trzy konkretne etapy pracy: 14 działów słownictwa z wymową, 10 działów gramatyki oraz 8 działów arkusza i pisania.',
    highlights: [
      '168+ fiszek z odsłuchem wymowy en-GB',
      'Transformacje ze słowem kluczem i schematy SVG',
      'Wzorce rozprawki, artykułu i listu formalnego',
    ],
    courseIds: ['angvocab', 'anggram', 'angarkusz'],
    defaultCourseId: 'angvocab',
    accentTone: 'cobalt',
  },
  {
    id: 'angielskidj',
    pillar: 'matura',
    title: 'Język Angielski (Dwujęzyczna — Maj 2027)',
    badge: '3 ścieżki • 26 działów • C1/C2',
    description:
      'Osobny, samowystarczalny kurs od poziomu „w miarę ogarniam angielski” (B1+/B2) do pełnego C1/C2: wszystko wytłumaczone krok po kroku po polsku pod arkusz dwujęzyczny Maj 2027.',
    highlights: [
      '1063 fiszek z zamianami B2→C1/C2, polisemią i wymową en-GB',
      'Gramatyka C2 od zera: distancing, nominalisation, inwersja',
      'Wypracowania 300–350 słów (15/15 pkt) + próbny arkusz 2027',
    ],
    courseIds: ['angdjvocab', 'angdjgram', 'angdjarkusz'],
    defaultCourseId: 'angdjvocab',
    accentTone: 'emerald',
  },
  {
    id: 'fizyka',
    pillar: 'matura',
    title: 'Fizyka (PR)',
    badge: '13 działów • Arkusze CKE',
    description:
      'Od fundamentów matematycznych, kinematyki i dynamiki po termodynamikę, elektromagnetyzm, optykę i fizykę współczesną.',
    highlights: [
      'Wzory KaTeX i czytelne diagramy SVG',
      'Prawdziwe zadania CKE (2019–2026) pod tematami',
      'Sprawdziany działowe na czas z kluczem',
    ],
    courseIds: ['fizyka'],
    defaultCourseId: 'fizyka',
    accentTone: 'emerald',
  },
  {
    id: 'informatyka',
    pillar: 'matura',
    title: 'Informatyka (PR)',
    badge: '12 działów • C++ / SQL / Excel',
    description:
      'Część teoretyczna i praktyczna arkusza: przypominajka C++ i pseudokodu, algorytmy, arkusz kalkulacyjny, relacyjne bazy SQL oraz sieci IPv4.',
    highlights: [
      'Bloki kodu C++ i SQL z kopiowaniem jednym kliknięciem',
      'Oryginalne zadania CKE 2023–2026 z plikami .txt',
      'Automatyczne sprawdzanie wyników liczbowych i binarnych',
    ],
    courseIds: ['informatyka'],
    defaultCourseId: 'informatyka',
    accentTone: 'slate',
  },
  {
    id: 'owow',
    pillar: 'olimpiady',
    title: 'Olimpiada Wiedzy o Wynalazczości',
    badge: 'I Etap • PZSWiR 2026/2027',
    description:
      'Kompletny materiał pod I etap online (20 pytań w 20 minut): Regulamin OWoW, Ustawa Prawo własności przemysłowej oraz historia wynalazków B. Orłowskiego.',
    highlights: [
      '11 działów (PWP + pełna historia wynalazczości)',
      'Bank 50 pomieszanych testów (1000 unikalnych pytań ABCD z wyjaśnieniami)',
      '330+ fiszek z artykułami, wynalazcami, plemionami i datami',
    ],
    courseIds: ['owow'],
    defaultCourseId: 'owow',
    accentTone: 'ochre',
  },
  {
    id: 'oittii',
    pillar: 'olimpiady',
    title: 'Olimpiada Innowacji Technicznych (OIT_TIF)',
    badge: 'Blok Programistyczny • Etap I–III • PZSWiR 2026/27',
    description:
      'Kompletne przygotowanie teoretyczne i praktyczne do Bloku Programistycznego (Etap I–III): inżynieria oprogramowania i testy, C++, C#, Python, (Visual) Basic, HTML5, JavaScript, PHP 8, SQL/MySQL/PostgreSQL, algorytmika oraz bezpieczeństwo aplikacji.',
    highlights: [
      '10 działów + 6 schematów SVG i 30 zadań praktycznych',
      'Pełne symulatory Etapu I (20/20), Etapu II (40 pkt) i Finału (0/5 pkt)',
      'Finałowy test 30 pytań w trybie sekwencyjnym (§ 4 ust. 3.3.1)',
    ],
    courseIds: ['oittprog'],
    defaultCourseId: 'oittprog',
    accentTone: 'cobalt',
  },
  {
    id: 'rubik',
    pillar: 'speedcubing',
    title: 'Akademia Kostki Rubika',
    badge: 'Bez logowania • 2×2 i 3×3',
    description:
      'Od pierwszej ułożonej ścianki po Sub-10s na kostce 2×2 (Ortega) i Sub-20s na kostce 3×3 (F2L, 2-Look OLL/PLL) z interaktywną kostką i stoperem WCA.',
    highlights: [
      '14 poziomów (8 dla 3×3 + 6 dla 2×2)',
      'Wbudowany Stoper WCA z automatycznym Ao5 i PB',
      'Interaktywna kostka 3D i trening scramble',
    ],
    courseIds: ['rubik3', 'rubik2'],
    defaultCourseId: 'rubik3',
    accentTone: 'rubik',
  },
];

export const ALL_COURSE_IDS: CourseId[] = ALL_COURSES_CATALOG.map((c) => c.id);

export const DEFAULT_STUDENT_COURSE_IDS: CourseId[] = ['probna', 'kurs', 'ustna', 'rubik2', 'rubik3'];

export const COURSE_CATALOG_BY_ID: Record<CourseId, CourseCatalogItem> = Object.fromEntries(
  ALL_COURSES_CATALOG.map((c) => [c.id, c])
) as Record<CourseId, CourseCatalogItem>;

export const SUBJECT_GROUPS_BY_ID: Record<SubjectGroupId, SubjectGroup> = Object.fromEntries(
  COURSE_SUBJECT_GROUPS.map((g) => [g.id, g])
) as Record<SubjectGroupId, SubjectGroup>;

export const COURSE_LABELS_MAP: Record<CourseId, string> = Object.fromEntries(
  ALL_COURSES_CATALOG.map((c) => [c.id, c.label])
) as Record<CourseId, string>;

export const COURSE_SHORT_LABELS_MAP: Record<CourseId, string> = Object.fromEntries(
  ALL_COURSES_CATALOG.map((c) => [c.id, c.shortLabel])
) as Record<CourseId, string>;

export const COURSE_HASH_PATHS: Record<CourseId, string> = Object.fromEntries(
  ALL_COURSES_CATALOG.map((c) => [c.id, c.hashPath])
) as Record<CourseId, string>;

export function getPillarForCourse(courseId: CourseId): CoursePillarId {
  return COURSE_CATALOG_BY_ID[courseId]?.pillar || 'matura';
}

export function getSubjectForCourse(courseId: CourseId): SubjectGroupId {
  return COURSE_CATALOG_BY_ID[courseId]?.subjectId || 'polski';
}

export function getCourseShareUrl(courseId: CourseId): string {
  const hash = COURSE_HASH_PATHS[courseId] || '#/polski';
  if (typeof window !== 'undefined' && window.location?.protocol?.startsWith('http')) {
    return `${window.location.origin}${window.location.pathname}${hash}`;
  }
  return hash;
}

export function parseCourseHashRoute(
  hashRaw: string,
  searchRaw = ''
): { showWelcome: boolean; course: CourseId | null } | null {
  const h = String(hashRaw || '').trim().toLowerCase();
  const s = String(searchRaw || '').trim();

  if (s) {
    try {
      const params = new URLSearchParams(s);
      const qCourse = (params.get('kurs') || params.get('course') || '').trim().toLowerCase() as CourseId;
      if (ALL_COURSE_IDS.includes(qCourse)) {
        return { showWelcome: false, course: qCourse };
      }
    } catch {
      // Ignore malformed query strings
    }
  }

  if (h.startsWith('#/kostka-rubika/2x2')) return { showWelcome: false, course: 'rubik2' };
  if (h.startsWith('#/kostka-rubika')) return { showWelcome: false, course: 'rubik3' };
  if (h.startsWith('#/owow')) return { showWelcome: false, course: 'owow' };
  if (h.startsWith('#/oittii') || h.startsWith('#/oittprog')) {
    return { showWelcome: false, course: 'oittprog' };
  }
  if (
    h.startsWith('#/angielski-dwujezyczny/gramatyka') ||
    h.startsWith('#/angielski-dj/gramatyka') ||
    h.startsWith('#/dwujezyczna/gramatyka')
  ) {
    return { showWelcome: false, course: 'angdjgram' };
  }
  if (
    h.startsWith('#/angielski-dwujezyczny/arkusz') ||
    h.startsWith('#/angielski-dwujezyczny/pisanie') ||
    h.startsWith('#/angielski-dj/arkusz') ||
    h.startsWith('#/angielski-dj/pisanie') ||
    h.startsWith('#/dwujezyczna/arkusz')
  ) {
    return { showWelcome: false, course: 'angdjarkusz' };
  }
  if (
    h.startsWith('#/angielski-dwujezyczny') ||
    h.startsWith('#/angielski-dj') ||
    h.startsWith('#/dwujezyczna')
  ) {
    return { showWelcome: false, course: 'angdjvocab' };
  }
  if (h.startsWith('#/angielski/gramatyka') || h.startsWith('#/matura/angielski/gramatyka')) {
    return { showWelcome: false, course: 'anggram' };
  }
  if (
    h.startsWith('#/angielski/arkusz') ||
    h.startsWith('#/angielski/pisanie') ||
    h.startsWith('#/matura/angielski/arkusz')
  ) {
    return { showWelcome: false, course: 'angarkusz' };
  }
  if (
    h.startsWith('#/angielski/slownictwo') ||
    h.startsWith('#/angielski') ||
    h.startsWith('#/matura/angielski')
  ) {
    return { showWelcome: false, course: 'angvocab' };
  }
  if (h.startsWith('#/informatyka') || h.startsWith('#/matura/informatyka')) {
    return { showWelcome: false, course: 'informatyka' };
  }
  if (h.startsWith('#/fizyka') || h.startsWith('#/matura/fizyka')) {
    return { showWelcome: false, course: 'fizyka' };
  }
  if (h.startsWith('#/polski/probna') || h.startsWith('#/matura/probna')) {
    return { showWelcome: false, course: 'probna' };
  }
  if (h.startsWith('#/polski/ustna') || h.startsWith('#/matura/ustna')) {
    return { showWelcome: false, course: 'ustna' };
  }
  if (h.startsWith('#/polski') || h.startsWith('#/matura/polski')) {
    return { showWelcome: false, course: 'kurs' };
  }
  if (h.startsWith('#/matura')) return { showWelcome: false, course: null };
  return null;
}
