/**
 * Single source of truth for course IDs and labels across Admin panels & AccountModal.
 */
export const ALL_COURSES_CATALOG = [
  { id: 'probna', label: 'Matura Próbna (7h)', shortLabel: 'Sprint 7h' },
  { id: 'kurs', label: 'Kurs Główny', shortLabel: 'Kurs Główny' },
  { id: 'ustna', label: 'Matura Ustna', shortLabel: 'Matura Ustna' },
  { id: 'fizyka', label: 'Fizyka (PR)', shortLabel: 'Fizyka PR' },
  { id: 'informatyka', label: 'Informatyka (PR)', shortLabel: 'Informatyka PR' },
  { id: 'rubik2', label: 'Kostka Rubika 2×2', shortLabel: 'Kostka 2×2' },
  { id: 'rubik3', label: 'Kostka Rubika 3×3', shortLabel: 'Kostka 3×3' },
  { id: 'owow', label: 'Olimpiada OWoW (I etap)', shortLabel: 'OWoW' },
];

export const ALL_COURSE_IDS = ALL_COURSES_CATALOG.map((c) => c.id);

export const DEFAULT_STUDENT_COURSE_IDS = ['probna', 'kurs', 'ustna', 'rubik2', 'rubik3'];

export const COURSE_LABELS_MAP = Object.fromEntries(
  ALL_COURSES_CATALOG.map((c) => [c.id, c.label])
);

export const COURSE_SHORT_LABELS_MAP = Object.fromEntries(
  ALL_COURSES_CATALOG.map((c) => [c.id, c.shortLabel])
);
