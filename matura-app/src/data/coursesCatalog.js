/**
 * Single source of truth for course IDs, labels, and dedicated subpage hash URLs.
 */
export const ALL_COURSES_CATALOG = [
  { id: 'probna', label: 'Matura Próbna (7h)', shortLabel: 'Sprint 7h', hashPath: '#/polski/probna' },
  { id: 'kurs', label: 'Kurs Główny', shortLabel: 'Kurs Główny', hashPath: '#/polski' },
  { id: 'ustna', label: 'Matura Ustna', shortLabel: 'Matura Ustna', hashPath: '#/polski/ustna' },
  { id: 'fizyka', label: 'Fizyka (PR)', shortLabel: 'Fizyka PR', hashPath: '#/fizyka' },
  { id: 'informatyka', label: 'Informatyka (PR)', shortLabel: 'Informatyka PR', hashPath: '#/informatyka' },
  { id: 'rubik2', label: 'Kostka Rubika 2×2', shortLabel: 'Kostka 2×2', hashPath: '#/kostka-rubika/2x2' },
  { id: 'rubik3', label: 'Kostka Rubika 3×3', shortLabel: 'Kostka 3×3', hashPath: '#/kostka-rubika/3x3' },
  { id: 'owow', label: 'Olimpiada OWoW (I etap)', shortLabel: 'OWoW', hashPath: '#/owow' },
  { id: 'angvocab', label: 'Angielski PR — Słownictwo', shortLabel: 'Ang. Słownictwo', hashPath: '#/angielski' },
  { id: 'anggram', label: 'Angielski PR — Gramatyka', shortLabel: 'Ang. Gramatyka', hashPath: '#/angielski/gramatyka' },
  { id: 'angarkusz', label: 'Angielski PR — Arkusz i Pisanie', shortLabel: 'Ang. Arkusz/Pisanie', hashPath: '#/angielski/arkusz' },
];

export const ALL_COURSE_IDS = ALL_COURSES_CATALOG.map((c) => c.id);

export const DEFAULT_STUDENT_COURSE_IDS = ['probna', 'kurs', 'ustna', 'rubik2', 'rubik3'];

export const COURSE_LABELS_MAP = Object.fromEntries(
  ALL_COURSES_CATALOG.map((c) => [c.id, c.label])
);

export const COURSE_SHORT_LABELS_MAP = Object.fromEntries(
  ALL_COURSES_CATALOG.map((c) => [c.id, c.shortLabel])
);

export const COURSE_HASH_PATHS = Object.fromEntries(
  ALL_COURSES_CATALOG.map((c) => [c.id, c.hashPath])
);

export function getCourseShareUrl(courseId) {
  const hash = COURSE_HASH_PATHS[courseId] || '#/polski';
  if (typeof window !== 'undefined' && window.location?.protocol?.startsWith('http')) {
    return `${window.location.origin}${window.location.pathname}${hash}`;
  }
  return hash;
}

export function parseCourseHashRoute(hashRaw, searchRaw = '') {
  const h = String(hashRaw || '').trim().toLowerCase();
  const s = String(searchRaw || '').trim();

  if (s) {
    try {
      const params = new URLSearchParams(s);
      const qCourse = (params.get('kurs') || params.get('course') || '').trim().toLowerCase();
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
