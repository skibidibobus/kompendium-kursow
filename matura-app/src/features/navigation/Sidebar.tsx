import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Flame,
  Link2,
  Lock,
  Maximize2,
  Minimize2,
  Moon,
  Presentation,
  RotateCcw,
  Shield,
  Sun,
  Timer,
  Trophy,
  User,
  X,
} from 'lucide-react';
import { BrandLogo } from '../../components/BrandLogo';
import { RubikBrandLogo } from '../../components/RubikBrandLogo';
import { getRubikRank } from '../../data/rubik';
import {
  COURSE_HASH_PATHS,
  COURSE_SHORT_LABELS_MAP,
  getCourseShareUrl,
  getPillarForCourse,
} from '../../catalog/courses';
import { hasActiveFirstTopicTrial } from '../../utils/access';
import type { CourseId, UserAccount } from '../../types/platform';

const COURSE_BRAND_TITLES: Record<CourseId, string> = {
  probna: 'Matura Polski',
  kurs: 'Matura Polski',
  ustna: 'Matura Polski',
  fizyka: 'Matura Fizyka',
  informatyka: 'Matura Informatyka',
  rubik2: 'Kostka Rubika',
  rubik3: 'Kostka Rubika',
  owow: 'Olimpiada OWoW',
  oittprog: 'Olimpiada OIT_TIF',
  angvocab: 'Matura Angielski PR',
  anggram: 'Matura Angielski PR',
  angarkusz: 'Matura Angielski PR',
  angdjvocab: 'Matura Angielski DJ',
  angdjgram: 'Matura Angielski DJ',
  angdjarkusz: 'Matura Angielski DJ',
};

const COURSE_BRAND_SUBTITLES: Record<CourseId, string> = {
  ustna: 'Kurs 76 pytań jawnych • CKE 2026–2028',
  kurs: 'Kurs 10 Działów CKE • Formuła 2023',
  probna: 'Sprint 7h • Matura Próbna',
  fizyka: 'Matura Rozszerzona • 13 Działów CKE',
  informatyka: 'Matura Rozszerzona • 12 Działów CKE',
  rubik2: 'Ścieżka 2×2 • Od zera do Sub-10s',
  rubik3: 'Ścieżka 3×3 • Od zera do Sub-20s',
  owow: 'I Etap PZSWiR • 11 Działów (2026/27)',
  oittprog: 'Blok Programistyczny • Etap I–III PZSWiR',
  angvocab: 'Słownictwo B2+/C1 • 14 Działów CKE',
  anggram: 'Gramatyka PR • 10 Działów CKE',
  angarkusz: 'Arkusz i Pisanie PR • 8 Działów CKE',
  angdjvocab: 'Dwujęzyczna Maj 2027 • Słownictwo C1/C2',
  angdjgram: 'Dwujęzyczna Maj 2027 • Gramatyka C1/C2',
  angdjarkusz: 'Dwujęzyczna Maj 2027 • Arkusz i Pisanie',
};

interface NoteItem {
  id: string;
  title: string;
}

interface LevelItem {
  id: string | number;
  displayNum?: number;
  code: string;
  title: string;
  duration?: string;
  notes?: NoteItem[];
}

interface SidebarProps {
  activeCourse: CourseId;
  onSelectCourse: (courseId: CourseId) => void;
  levels?: LevelItem[];
  activeLevelId?: string | number;
  onSelectLevel: (levelId: string | number) => void;
  reviewMode?: boolean;
  onToggleReviewMode: () => void;
  testBankMode?: boolean;
  onToggleTestBankMode?: () => void;
  presentationMode?: boolean;
  onTogglePresentationMode?: () => void;
  owowBankPassedCount?: number;
  reviewCount?: number;
  favoriteCount?: number;
  completedLevelsCount: number;
  masteredCardsCount: number;
  totalCardsCount: number;
  xp: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  authUser?: UserAccount | null;
  onOpenAccount?: () => void;
  isLevelCompleted: (lvl: LevelItem) => boolean;
  checkedNotes?: Record<string, boolean>;
  onToggleNote?: (noteId: string) => void;
  activeNoteId?: string | null;
  onSelectNote?: (levelId: string | number, noteId: string) => void;
  onToggleLevelNotes?: (lvl: LevelItem) => void;
  rankingMode?: boolean;
  onToggleRankingMode?: () => void;
  adminMode?: boolean;
  onToggleAdminMode?: (() => void) | null;
  onOpenWelcome?: () => void;
  onOpenRubikTimer?: (() => void) | null;
  allowedCourses?: CourseId[];
  isGuestPreviewLimited?: boolean;
  mobileOpen?: boolean;
  onCloseMobile?: (() => void) | null;
}

export function Sidebar({
  activeCourse,
  onSelectCourse,
  levels = [],
  activeLevelId,
  onSelectLevel,
  reviewMode = false,
  onToggleReviewMode,
  testBankMode = false,
  onToggleTestBankMode,
  presentationMode = false,
  onTogglePresentationMode,
  owowBankPassedCount = 0,
  reviewCount = 0,
  favoriteCount = 0,
  completedLevelsCount,
  masteredCardsCount,
  totalCardsCount,
  xp,
  theme,
  onToggleTheme,
  isFullscreen = false,
  onToggleFullscreen,
  authUser = null,
  onOpenAccount,
  isLevelCompleted,
  checkedNotes = {},
  onToggleNote,
  activeNoteId = null,
  onSelectNote,
  onToggleLevelNotes,
  rankingMode = false,
  onToggleRankingMode,
  adminMode = false,
  onToggleAdminMode = null,
  onOpenWelcome,
  onOpenRubikTimer = null,
  allowedCourses = ['probna', 'kurs', 'ustna'],
  isGuestPreviewLimited = false,
  mobileOpen = false,
  onCloseMobile = null,
}: SidebarProps) {
  const [expandedLevels, setExpandedLevels] = useState<Record<string, boolean>>(() =>
    activeLevelId ? { [String(activeLevelId)]: true } : {}
  );
  const [copiedCourseLink, setCopiedCourseLink] = useState(false);

  const handleCopyCourseLink = async () => {
    try {
      const url = getCourseShareUrl(activeCourse);
      await navigator?.clipboard?.writeText(url);
      setCopiedCourseLink(true);
      setTimeout(() => setCopiedCourseLink(false), 1800);
    } catch {
      // Ignore clipboard errors in SSR/restricted contexts
    }
  };

  useEffect(() => {
    if (activeLevelId !== undefined && activeLevelId !== null) {
      const key = String(activeLevelId);
      setExpandedLevels((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
    }
  }, [activeLevelId]);

  const totalLevels = levels?.length || 0;
  const progressPct = totalLevels > 0 ? Math.round((completedLevelsCount / totalLevels) * 100) : 0;
  const currentPillar = getPillarForCourse(activeCourse);
  const isRubikCourse = activeCourse === 'rubik2' || activeCourse === 'rubik3';
  const isPolskiCourse =
    activeCourse === 'probna' || activeCourse === 'kurs' || activeCourse === 'ustna';
  const isAngielskiCourse =
    activeCourse === 'angvocab' || activeCourse === 'anggram' || activeCourse === 'angarkusz';
  const isAngielskiDjCourse =
    activeCourse === 'angdjvocab' || activeCourse === 'angdjgram' || activeCourse === 'angdjarkusz';

  const isAdmin = authUser?.role === 'admin';
  const isTrialActive = hasActiveFirstTopicTrial(authUser);

  const hasCourseFullAccess = (cid: CourseId) =>
    isAdmin || allowedCourses.includes(cid);

  const isCourseTrialOnly =
    Boolean(authUser) &&
    !isAdmin &&
    !isRubikCourse &&
    !allowedCourses.includes(activeCourse) &&
    isTrialActive;

  const hasAnyAngielskiAccess =
    hasCourseFullAccess('angvocab') ||
    hasCourseFullAccess('anggram') ||
    hasCourseFullAccess('angarkusz');
  const hasAnyAngielskiDjAccess =
    hasCourseFullAccess('angdjvocab') ||
    hasCourseFullAccess('angdjgram') ||
    hasCourseFullAccess('angdjarkusz');
  const hasAnyOlimpiadyAccess =
    hasCourseFullAccess('owow') || hasCourseFullAccess('oittprog');

  const rubikRank = isRubikCourse ? getRubikRank(activeCourse, completedLevelsCount) : null;

  const accountStatusTag = (() => {
    if (!authUser) return 'Zaloguj';
    if (authUser.isPermanent || authUser.role === 'admin') return 'Konto';
    if (!authUser.isExpired && typeof authUser.daysRemaining === 'number') {
      return `${authUser.daysRemaining} dni`;
    }
    if (isTrialActive && typeof authUser.firstTopicTrialDaysRemaining === 'number') {
      return `Trial ${authUser.firstTopicTrialDaysRemaining}d`;
    }
    if (authUser.isExpired) return 'Wygasł';
    return 'Konto';
  })();

  return (
    <aside className={mobileOpen ? 'sidebar mobile-open' : 'sidebar'}>
      <div className="brand">
        <button
          type="button"
          className="brand-home-btn"
          onClick={() => {
            onCloseMobile?.();
            onOpenWelcome?.();
          }}
          title="Przejdź do strony głównej"
        >
          {isRubikCourse ? <RubikBrandLogo size={34} /> : <BrandLogo size={34} />}
          <div>
            <div className="brand-title">
              {COURSE_BRAND_TITLES[activeCourse] || 'Kompendium Kursów'}
            </div>
            <div className="brand-sub">
              {COURSE_BRAND_SUBTITLES[activeCourse] || COURSE_BRAND_SUBTITLES.probna}
            </div>
          </div>
        </button>
        <div className="brand-actions">
          {onToggleFullscreen && (
            <button
              type="button"
              className="theme-btn desktop-only-btn"
              onClick={onToggleFullscreen}
              title={isFullscreen ? 'Wyjdź z trybu pełnoekranowego (F)' : 'Tryb pełnoekranowy (F)'}
              aria-label="Tryb pełnoekranowy"
              aria-pressed={isFullscreen}
            >
              {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
            </button>
          )}
          <button
            type="button"
            className="theme-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Przełącz na tryb Papier (jasny)' : 'Przełącz na tryb Focus (ciemny)'}
            aria-label="Zmień motyw"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          {onCloseMobile && (
            <button
              type="button"
              className="theme-btn mobile-sidebar-close"
              onClick={onCloseMobile}
              aria-label="Zamknij menu"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {onOpenAccount && (
        <button
          type="button"
          className={`account-bar ${authUser ? 'logged-in' : ''}`}
          onClick={() => {
            onCloseMobile?.();
            onOpenAccount();
          }}
        >
          <span className="account-bar-left">
            <User size={15} />
            <span className="account-bar-name">
              {authUser ? authUser.displayName : 'Tryb lokalny (Gość)'}
            </span>
          </span>
          <span className="account-bar-tag">{accountStatusTag}</span>
        </button>
      )}

      {/* Top Pillar Switcher: Matura / OWoW / Kostka */}
      <div className="pillar-switcher" role="navigation" aria-label="Główne działy platformy">
        <button
          type="button"
          className={`pillar-switch-btn ${currentPillar === 'matura' ? 'active' : ''}`}
          onClick={() => {
            if (currentPillar !== 'matura') onSelectCourse('kurs');
          }}
        >
          Matura
        </button>
        <button
          type="button"
          className={`pillar-switch-btn ${currentPillar === 'olimpiady' ? 'active' : ''}`}
          onClick={() => {
            if (currentPillar !== 'olimpiady') onSelectCourse('owow');
          }}
        >
          {!hasAnyOlimpiadyAccess && !isTrialActive && (
            <Lock size={10} style={{ marginRight: 3, verticalAlign: '-1px' }} />
          )}
          Olimpiady
        </button>
        <button
          type="button"
          className={`pillar-switch-btn ${currentPillar === 'speedcubing' ? 'active' : ''}`}
          onClick={() => {
            if (!isRubikCourse) onSelectCourse('rubik3');
          }}
        >
          Kostka
        </button>
      </div>

      {isRubikCourse ? (
        <>
          {onOpenWelcome && (
            <button
              type="button"
              className="rubik-back-home-btn"
              onClick={() => {
                onCloseMobile?.();
                onOpenWelcome();
              }}
            >
              <ArrowLeft size={14} />
              <span>Strona główna / Przedmioty Maturalne</span>
            </button>
          )}

          <div className="rubik-category-switcher" role="tablist" aria-label="Wybór kategorii kostki">
            <button
              type="button"
              role="tab"
              aria-selected={activeCourse === 'rubik2'}
              className={`rubik-cat-tab ${activeCourse === 'rubik2' ? 'active' : ''}`}
              onClick={() => onSelectCourse('rubik2')}
            >
              <span>Kostka 2×2</span>
              <small>Cel: &lt; 10s</small>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCourse === 'rubik3'}
              className={`rubik-cat-tab ${activeCourse === 'rubik3' ? 'active' : ''}`}
              onClick={() => onSelectCourse('rubik3')}
            >
              <span>Kostka 3×3</span>
              <small>Cel: &lt; 20s</small>
            </button>
          </div>

          {rubikRank && (
            <div className="rubik-rank-banner">
              <div className="rubik-wca-stripe" aria-hidden="true" />
              <div className="rubik-rank-row">
                <span>
                  Ranga: <strong style={{ color: rubikRank.color }}>{rubikRank.title}</strong>
                </span>
                <span className="rubik-rank-target">{rubikRank.target}</span>
              </div>
              {rubikRank.nextRank && (
                <div className="rubik-rank-next">Następna ranga: {rubikRank.nextRank}</div>
              )}
            </div>
          )}

          {onOpenRubikTimer && (
            <button
              type="button"
              className="rubik-quick-timer-btn"
              onClick={() => {
                onCloseMobile?.();
                onOpenRubikTimer();
              }}
            >
              <Timer size={15} />
              <span>Otwórz Stoper WCA + Scramble</span>
            </button>
          )}
        </>
      ) : (
        <>
          {currentPillar === 'matura' && (
            <div className="subject-switcher" role="navigation" aria-label="Wybór przedmiotu">
              <button
                type="button"
                className={`subject-tab ${isPolskiCourse ? 'active' : ''}`}
                onClick={() => {
                  if (!isPolskiCourse) onSelectCourse('kurs');
                }}
              >
                Język Polski
              </button>
              <button
                type="button"
                className={`subject-tab ${isAngielskiCourse ? 'active' : ''} ${
                  !hasAnyAngielskiAccess && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => {
                  if (!isAngielskiCourse) onSelectCourse('angvocab');
                }}
              >
                {!hasAnyAngielskiAccess && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 4 }} />
                )}
                Angielski (PR)
              </button>
              <button
                type="button"
                className={`subject-tab ${isAngielskiDjCourse ? 'active' : ''} ${
                  !hasAnyAngielskiDjAccess && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => {
                  if (!isAngielskiDjCourse) onSelectCourse('angdjvocab');
                }}
              >
                {!hasAnyAngielskiDjAccess && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 4 }} />
                )}
                Angielski (DJ)
              </button>
              <button
                type="button"
                className={`subject-tab ${activeCourse === 'fizyka' ? 'active' : ''} ${
                  !hasCourseFullAccess('fizyka') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('fizyka')}
              >
                {!hasCourseFullAccess('fizyka') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 4 }} />
                )}
                Fizyka (PR)
              </button>
              <button
                type="button"
                className={`subject-tab ${activeCourse === 'informatyka' ? 'active' : ''} ${
                  !hasCourseFullAccess('informatyka') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('informatyka')}
              >
                {!hasCourseFullAccess('informatyka') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 4 }} />
                )}
                Informatyka (PR)
              </button>
            </div>
          )}

          {currentPillar === 'olimpiady' && (
            <div className="subject-switcher" role="navigation" aria-label="Wybór olimpiady">
              <button
                type="button"
                className={`subject-tab ${activeCourse === 'owow' ? 'active' : ''} ${
                  !hasCourseFullAccess('owow') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('owow')}
              >
                {!hasCourseFullAccess('owow') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 4 }} />
                )}
                OWoW
              </button>
              <button
                type="button"
                className={`subject-tab ${activeCourse === 'oittprog' ? 'active' : ''} ${
                  !hasCourseFullAccess('oittprog') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('oittprog')}
              >
                {!hasCourseFullAccess('oittprog') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 4 }} />
                )}
                OIT_TIF
              </button>
            </div>
          )}

          {activeCourse === 'fizyka' ? (
            <div className="physics-course-banner">
              <span>Od 0 do 100% • Maj 2027</span>
              <span>Zadania: arkusze.pl</span>
            </div>
          ) : activeCourse === 'informatyka' ? (
            <div className="physics-course-banner">
              <span>Od 0 do 100% • Maj 2027</span>
              <span>C++ • SQL • Excel • CKE</span>
            </div>
          ) : activeCourse === 'owow' ? (
            <div className="physics-course-banner">
              <span>I Etap • 20 pytań / 20 min</span>
              <span>PZSWiR 2026/27</span>
            </div>
          ) : activeCourse === 'oittprog' ? (
            <div className="physics-course-banner">
              <span>Blok Programistyczny • Etap I–III</span>
              <span>PZSWiR 2026/27</span>
            </div>
          ) : isAngielskiCourse ? (
            <div className="course-switcher" role="tablist" aria-label="Wybór podkursu Angielski PR">
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'angvocab'}
                className={`course-tab ${activeCourse === 'angvocab' ? 'active' : ''} ${
                  !hasCourseFullAccess('angvocab') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('angvocab')}
              >
                {!hasCourseFullAccess('angvocab') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 3 }} />
                )}
                Słownictwo
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'anggram'}
                className={`course-tab ${activeCourse === 'anggram' ? 'active' : ''} ${
                  !hasCourseFullAccess('anggram') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('anggram')}
              >
                {!hasCourseFullAccess('anggram') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 3 }} />
                )}
                Gramatyka
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'angarkusz'}
                className={`course-tab ${activeCourse === 'angarkusz' ? 'active' : ''} ${
                  !hasCourseFullAccess('angarkusz') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('angarkusz')}
              >
                {!hasCourseFullAccess('angarkusz') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 3 }} />
                )}
                Arkusz i Pisanie
              </button>
            </div>
          ) : isAngielskiDjCourse ? (
            <div className="course-switcher" role="tablist" aria-label="Wybór podkursu Angielski Dwujęzyczny">
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'angdjvocab'}
                className={`course-tab ${activeCourse === 'angdjvocab' ? 'active' : ''} ${
                  !hasCourseFullAccess('angdjvocab') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('angdjvocab')}
              >
                {!hasCourseFullAccess('angdjvocab') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 3 }} />
                )}
                Słownictwo C1/C2
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'angdjgram'}
                className={`course-tab ${activeCourse === 'angdjgram' ? 'active' : ''} ${
                  !hasCourseFullAccess('angdjgram') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('angdjgram')}
              >
                {!hasCourseFullAccess('angdjgram') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 3 }} />
                )}
                Gramatyka C1/C2
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'angdjarkusz'}
                className={`course-tab ${activeCourse === 'angdjarkusz' ? 'active' : ''} ${
                  !hasCourseFullAccess('angdjarkusz') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('angdjarkusz')}
              >
                {!hasCourseFullAccess('angdjarkusz') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 3 }} />
                )}
                Arkusz i Pisanie
              </button>
            </div>
          ) : (
            <div className="course-switcher" role="tablist" aria-label="Wybór kursu">
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'probna'}
                className={`course-tab ${activeCourse === 'probna' ? 'active' : ''} ${
                  !hasCourseFullAccess('probna') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('probna')}
              >
                {!hasCourseFullAccess('probna') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 3 }} />
                )}
                Matura Próbna
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'kurs'}
                className={`course-tab ${activeCourse === 'kurs' ? 'active' : ''} ${
                  !hasCourseFullAccess('kurs') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('kurs')}
              >
                {!hasCourseFullAccess('kurs') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 3 }} />
                )}
                Kurs Główny
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'ustna'}
                className={`course-tab ${activeCourse === 'ustna' ? 'active' : ''} ${
                  !hasCourseFullAccess('ustna') && !isTrialActive ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('ustna')}
              >
                {!hasCourseFullAccess('ustna') && !isTrialActive && (
                  <Lock size={11} style={{ marginRight: 3 }} />
                )}
                Matura Ustna
              </button>
            </div>
          )}

          <button
            type="button"
            className={`sidebar-share-btn ${copiedCourseLink ? 'copied' : ''}`}
            onClick={handleCopyCourseLink}
            title={`Skopiuj bezpośredni link do podstrony: ${COURSE_HASH_PATHS[activeCourse] || '#/polski'}`}
          >
            {copiedCourseLink ? <Check size={13} /> : <Link2 size={13} />}
            <span>
              {copiedCourseLink
                ? 'Skopiowano link!'
                : `Kopiuj link (${COURSE_SHORT_LABELS_MAP[activeCourse] || activeCourse})`}
            </span>
            <code>{COURSE_HASH_PATHS[activeCourse] || '#/polski'}</code>
          </button>
        </>
      )}

      {onToggleRankingMode && (
        <button
          type="button"
          className={`ranking-nav-btn ${rankingMode ? 'active' : ''}`}
          onClick={() => {
            onCloseMobile?.();
            onToggleRankingMode();
          }}
        >
          <Trophy size={15} />
          <span>Rankingi</span>
        </button>
      )}

      {authUser?.role === 'admin' && onToggleAdminMode && (
        <button
          type="button"
          className={`ranking-nav-btn admin-nav-btn ${adminMode ? 'active' : ''}`}
          onClick={() => {
            onCloseMobile?.();
            onToggleAdminMode();
          }}
        >
          <Shield size={15} />
          <span>Panel Admina</span>
        </button>
      )}

      <div className="progress-card">
        <div className="progress-row">
          <span>{isRubikCourse ? 'Postęp Speedcubera' : 'Postęp kursowy'}</span>
          <strong className="tabular-nums">{progressPct}%</strong>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="stats-mini">
          <div className="stat-pill">
            <span>Poziomy</span>
            <strong className="tabular-nums">
              {completedLevelsCount}/{totalLevels}
            </strong>
          </div>
          <div className="stat-pill">
            <span>{isRubikCourse ? 'Algi' : 'Fiszki'}</span>
            <strong className="tabular-nums">
              {masteredCardsCount}/{totalCardsCount}
            </strong>
          </div>
          <div className="stat-pill">
            <span>XP</span>
            <strong className="tabular-nums">{xp}</strong>
          </div>
          <div className="stat-pill">
            <span>Cel</span>
            <strong>
              <Trophy size={13} style={{ verticalAlign: '-2px', color: 'var(--accent)' }} />{' '}
              {isRubikCourse ? (activeCourse === 'rubik2' ? '<10s' : '<20s') : '100%'}
            </strong>
          </div>
        </div>
      </div>

      <nav className="level-list" aria-label="Poziomy nauki">
        {(levels || []).map((lvl, idx) => {
          const isLockedForGuest = !isRubikCourse && isGuestPreviewLimited && idx > 0;
          const isLockedForTrial = isCourseTrialOnly && idx > 0;
          const isLocked = isLockedForGuest || isLockedForTrial;
          const done = !isLocked && isLevelCompleted(lvl);
          const active = !reviewMode && !testBankMode && !presentationMode && activeLevelId === lvl.id;
          const levelNotes = lvl.notes || [];
          const checkedCount = levelNotes.filter((n) => checkedNotes[n.id]).length;
          const allNotesDone = levelNotes.length > 0 && checkedCount === levelNotes.length;
          const isExpanded = !isLocked && !!expandedLevels[String(lvl.id)];

          return (
            <div key={lvl.id} className="level-group">
              <div className="level-row">
                <button
                  type="button"
                  className={`level-item ${active ? 'active' : ''} ${done ? 'completed' : ''} ${
                    isLocked ? 'locked' : ''
                  }`}
                  onClick={() => {
                    if (isLocked) {
                      onSelectLevel(lvl.id);
                      onCloseMobile?.();
                      return;
                    }
                    if (active) {
                      setExpandedLevels((prev) => ({
                        ...prev,
                        [String(lvl.id)]: !prev[String(lvl.id)],
                      }));
                    } else {
                      setExpandedLevels((prev) => ({ ...prev, [String(lvl.id)]: true }));
                      onSelectLevel(lvl.id);
                      onCloseMobile?.();
                    }
                  }}
                >
                  <span className="level-num">
                    {isLocked ? (
                      <Lock size={14} />
                    ) : done ? (
                      <CheckCircle2 size={15} />
                    ) : (
                      (lvl.displayNum ?? lvl.id)
                    )}
                  </span>
                  <span className="level-meta">
                    <div className="level-name">
                      {lvl.title}
                      {isCourseTrialOnly && idx === 0 && (
                        <span className="trial-level-pill">14d</span>
                      )}
                    </div>
                    <div className="level-sub">
                      {isLockedForGuest ? (
                        `${lvl.code} • Tylko po zalogowaniu`
                      ) : isLockedForTrial ? (
                        `${lvl.code} • Wymaga pełnego dostępu`
                      ) : (
                        <>
                          {lvl.code} •{' '}
                          {levelNotes.length > 0
                            ? `${checkedCount}/${levelNotes.length} ${isRubikCourse ? 'misji' : 'tematów'}`
                            : lvl.duration}
                          {allNotesDone && !done
                            ? isRubikCourse
                              ? ' • test do zrobienia'
                              : ' • quiz do zrobienia'
                            : ''}
                        </>
                      )}
                    </div>
                  </span>
                  {!isLocked && levelNotes.length > 0 && (
                    <span className="level-chevron" aria-hidden="true">
                      {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </span>
                  )}
                </button>
                {!isLocked && levelNotes.length > 0 && onToggleLevelNotes && (
                  <button
                    type="button"
                    className={`level-block-check ${allNotesDone ? 'checked' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLevelNotes(lvl);
                    }}
                    title={
                      allNotesDone
                        ? 'Odznacz wszystkie tematy w bloku'
                        : 'Oznacz cały blok jako zrobiony'
                    }
                    aria-label={allNotesDone ? 'Odznacz cały blok' : 'Oznacz cały blok jako zrobiony'}
                  >
                    <Check size={13} />
                  </button>
                )}
              </div>

              {isExpanded && levelNotes.length > 0 && (
                <div className="level-sublist">
                  {levelNotes.map((note, noteIdx) => {
                    const noteChecked = !!checkedNotes[note.id];
                    const noteActive = active && activeNoteId === note.id;
                    return (
                      <div
                        key={note.id}
                        className={`subtopic-row ${noteActive ? 'active' : ''} ${
                          noteChecked ? 'done' : ''
                        }`}
                      >
                        <button
                          type="button"
                          className="subtopic-link"
                          onClick={() => {
                            if (onSelectNote) {
                              onSelectNote(lvl.id, note.id);
                            } else {
                              onSelectLevel(lvl.id);
                            }
                            onCloseMobile?.();
                          }}
                        >
                          <span className="subtopic-idx">{noteIdx + 1}.</span>
                          <span className="subtopic-title">{note.title}</span>
                        </button>
                        {onToggleNote && (
                          <button
                            type="button"
                            className={`subtopic-check ${noteChecked ? 'checked' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleNote(note.id);
                            }}
                            title={noteChecked ? 'Odznacz temat' : 'Oznacz temat jako zrobiony'}
                            aria-label={`Oznacz temat: ${note.title}`}
                          >
                            <Check size={12} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}

        {activeCourse === 'owow' && onTogglePresentationMode && (
          <button
            type="button"
            className={`level-item review-pool-item ${presentationMode ? 'active' : ''}`}
            onClick={() => {
              onCloseMobile?.();
              onTogglePresentationMode();
            }}
          >
            <span className="level-num">
              <Presentation size={15} />
            </span>
            <span className="level-meta">
              <div className="level-name">Prezentacja 45 min (Od zera)</div>
              <div className="level-sub">
                14 slajdów z grafikami + plan • cel: 12+ pkt
              </div>
            </span>
            <span className="badge-count">45m</span>
          </button>
        )}

        {activeCourse === 'owow' && onToggleTestBankMode && (
          <button
            type="button"
            className={`level-item review-pool-item ${testBankMode ? 'active' : ''}`}
            onClick={() => {
              onCloseMobile?.();
              onToggleTestBankMode();
            }}
          >
            <span className="level-num">
              <Trophy size={15} />
            </span>
            <span className="level-meta">
              <div className="level-name">Bank 50 Testów / Tryb Egzaminator</div>
              <div className="level-sub">
                1000 pytań (ciągły + 50 testów) • {owowBankPassedCount}/50
              </div>
            </span>
            <span className="badge-count">50</span>
          </button>
        )}

        <button
          type="button"
          className={`level-item review-pool-item ${reviewMode ? 'active' : ''}`}
          onClick={() => {
            onCloseMobile?.();
            onToggleReviewMode();
          }}
        >
          <span className="level-num">
            <RotateCcw size={15} />
          </span>
          <span className="level-meta">
            <div className="level-name">{isRubikCourse ? 'Powtórka algów' : 'Powtórka fiszek'}</div>
            <div className="level-sub">
              {totalCardsCount} {isRubikCourse ? 'algów/pojęć' : 'fiszek'} •{' '}
              {reviewCount > 0 ? `${reviewCount} do powtórki` : 'wszystkie poziomy'}
              {favoriteCount > 0 ? ` • ★ ${favoriteCount}` : ''}
            </div>
          </span>
          {reviewCount > 0 && <span className="badge-count">{reviewCount}</span>}
        </button>
      </nav>

      <div
        style={{
          marginTop: 'auto',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          display: 'flex',
          gap: 6,
          alignItems: 'center',
        }}
      >
        {isRubikCourse ? <Flame size={14} style={{ color: 'var(--accent)' }} /> : <BookOpen size={14} />}
        <span>
          {isRubikCourse
            ? 'Spacja = Stoper WCA / obrót karty • F = Pełny ekran'
            : 'Skróty: Spacja (obrót), ←/→ (nawigacja), F (pełny ekran)'}
        </span>
      </div>
    </aside>
  );
}
