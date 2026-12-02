import { Lock } from 'lucide-react';
import { COURSE_LABELS_MAP } from '../../catalog/courses';
import type { CourseAccessResolution, CourseId, UserAccount } from '../../types/platform';

interface LockedAccessViewProps {
  resolution: CourseAccessResolution;
  user: UserAccount | null;
  allowedCourses: CourseId[];
  firstLevelId: string | number;
  onSelectCourse: (courseId: CourseId) => void;
  onSelectLevel: (levelId: string | number) => void;
  onOpenRanking: () => void;
  onOpenAccount: () => void;
}

export function LockedAccessView({
  resolution,
  user,
  allowedCourses,
  firstLevelId,
  onSelectCourse,
  onSelectLevel,
  onOpenRanking,
  onOpenAccount,
}: LockedAccessViewProps) {
  if (resolution.mode === 'trial-locked-level') {
    const days = resolution.trialDaysRemaining ?? 14;
    return (
      <div className="locked-course-card">
        <div className="locked-course-icon">
          <Lock size={28} />
        </div>
        <h2>Dostęp próbny obejmuje pierwszy temat kursu</h2>
        <p>
          Twoje konto ma aktywny 14-dniowy podgląd 1. tematu wszystkich kursów (pozostało {days}{' '}
          {days === 1 ? 'dzień' : 'dni'}). Działy 2 i kolejne odblokujesz po przyznaniu pełnego dostępu przez administratora.
        </p>
        <div className="locked-course-actions">
          <button
            type="button"
            className="primary-btn"
            onClick={() => onSelectLevel(firstLevelId)}
          >
            Wróć do 1. tematu
          </button>
          <button type="button" className="secondary-btn" onClick={onOpenAccount}>
            Sprawdź status konta
          </button>
        </div>
      </div>
    );
  }

  if (resolution.mode === 'guest-locked-level') {
    return (
      <div className="locked-course-card">
        <div className="locked-course-icon">
          <Lock size={28} />
        </div>
        <h2>Podgląd ograniczony dla gościa</h2>
        <p>
          Jako gość masz dostęp wyłącznie do pierwszego tematu z tego kursu. Załóż darmowe konto (14 dni dostępu do 1. tematu we wszystkich kursach) lub zaloguj się na swoje konto.
        </p>
        <div className="locked-course-actions">
          <button type="button" className="primary-btn" onClick={onOpenAccount}>
            Zaloguj się
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => onSelectLevel(firstLevelId)}
          >
            Wróć do 1. tematu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="locked-course-card">
      <div className="locked-course-icon">
        <Lock size={28} />
      </div>
      <h2>
        {user?.isExpired
          ? 'Czas dostępu do kursu wygasł'
          : 'Ten kurs jest obecnie zablokowany'}
      </h2>
      <p>
        {user?.isExpired
          ? 'Twój okres próbny dobiegł końca. Skontaktuj się z administratorem, aby przedłużyć dostęp do kursów.'
          : 'Twoje konto nie ma jeszcze przyznanego dostępu do tego kursu. Poproś administratora o odblokowanie w panelu admina.'}
      </p>
      <div className="locked-course-actions">
        {allowedCourses.map((c) => (
          <button
            key={c}
            type="button"
            className="primary-btn"
            onClick={() => onSelectCourse(c)}
          >
            Przejdź do: {COURSE_LABELS_MAP[c] || c}
          </button>
        ))}
        <button type="button" className="secondary-btn" onClick={onOpenRanking}>
          Zobacz Rankingi
        </button>
      </div>
    </div>
  );
}
