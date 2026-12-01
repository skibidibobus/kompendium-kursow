import { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Check, CheckCircle2, ChevronDown, ChevronRight, Flame, Link2, Lock, Maximize2, Minimize2, Moon, RotateCcw, Shield, Sun, Timer, Trophy, User, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { RubikBrandLogo } from './RubikBrandLogo';
import { getRubikRank } from '../data/rubik';
import { COURSE_HASH_PATHS, COURSE_SHORT_LABELS_MAP, getCourseShareUrl } from '../data/coursesCatalog';

const COURSE_BRAND_TITLES = {
  probna: 'Matura Polski',
  kurs: 'Matura Polski',
  ustna: 'Matura Polski',
  fizyka: 'Matura Fizyka',
  informatyka: 'Matura Informatyka',
  rubik2: 'Kostka Rubika',
  rubik3: 'Kostka Rubika',
  owow: 'Olimpiada OWoW',
  angvocab: 'Matura Angielski PR',
  anggram: 'Matura Angielski PR',
  angarkusz: 'Matura Angielski PR',
};

const COURSE_BRAND_SUBTITLES = {
  ustna: 'Kurs 76 pytań jawnych • CKE 2026–2028',
  kurs: 'Kurs 10 Działów CKE • Formuła 2023',
  probna: 'Sprint 7h • Matura Próbna',
  fizyka: 'Matura Rozszerzona • 13 Działów CKE',
  informatyka: 'Matura Rozszerzona • 12 Działów CKE',
  rubik2: 'Ścieżka 2×2 • Od zera do Sub-10s',
  rubik3: 'Ścieżka 3×3 • Od zera do Sub-20s',
  owow: 'I Etap PZSWiR • 10 Działów (2026/27)',
  angvocab: 'Słownictwo B2+/C1 • 14 Działów CKE',
  anggram: 'Gramatyka PR • 10 Działów CKE',
  angarkusz: 'Arkusz i Pisanie PR • 8 Działów CKE',
};

export function Sidebar({
  activeCourse,
  onSelectCourse,
  levels = [],
  activeLevelId,
  onSelectLevel,
  reviewMode,
  onToggleReviewMode,
  reviewCount,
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
}) {
  const [expandedLevels, setExpandedLevels] = useState(() =>
    activeLevelId ? { [activeLevelId]: true } : {}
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
    if (activeLevelId) {
      setExpandedLevels((prev) => (prev[activeLevelId] ? prev : { ...prev, [activeLevelId]: true }));
    }
  }, [activeLevelId]);

  const totalLevels = levels?.length || 0;
  const progressPct = totalLevels > 0 ? Math.round((completedLevelsCount / totalLevels) * 100) : 0;
  const isRubikCourse = activeCourse === 'rubik2' || activeCourse === 'rubik3';
  const isPolskiCourse = activeCourse === 'probna' || activeCourse === 'kurs' || activeCourse === 'ustna';
  const isAngielskiCourse =
    activeCourse === 'angvocab' || activeCourse === 'anggram' || activeCourse === 'angarkusz';
  const hasAnyAngielskiAccess =
    allowedCourses.includes('angvocab') ||
    allowedCourses.includes('anggram') ||
    allowedCourses.includes('angarkusz');
  const rubikRank = isRubikCourse ? getRubikRank(activeCourse, completedLevelsCount) : null;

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
          <span className="account-bar-tag">
            {authUser
              ? authUser.isExpired
                ? 'Wygasł'
                : !authUser.isPermanent && typeof authUser.daysRemaining === 'number'
                  ? `${authUser.daysRemaining} dni`
                  : 'Konto'
              : 'Zaloguj'}
          </span>
        </button>
      )}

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
                <span>Ranga: <strong style={{ color: rubikRank.color }}>{rubikRank.title}</strong></span>
                <span className="rubik-rank-target">{rubikRank.target}</span>
              </div>
              {rubikRank.nextRank && (
                <div className="rubik-rank-next">
                  Następna ranga: {rubikRank.nextRank}
                </div>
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
                !hasAnyAngielskiAccess ? 'locked' : ''
              }`}
              onClick={() => {
                if (!isAngielskiCourse) onSelectCourse('angvocab');
              }}
            >
              {!hasAnyAngielskiAccess && <Lock size={11} style={{ marginRight: 4 }} />}
              Angielski (PR)
            </button>
            <button
              type="button"
              className={`subject-tab ${activeCourse === 'fizyka' ? 'active' : ''} ${
                !allowedCourses.includes('fizyka') ? 'locked' : ''
              }`}
              onClick={() => onSelectCourse('fizyka')}
            >
              {!allowedCourses.includes('fizyka') && <Lock size={11} style={{ marginRight: 4 }} />}
              Fizyka (PR)
            </button>
            <button
              type="button"
              className={`subject-tab ${activeCourse === 'informatyka' ? 'active' : ''} ${
                !allowedCourses.includes('informatyka') ? 'locked' : ''
              }`}
              onClick={() => onSelectCourse('informatyka')}
            >
              {!allowedCourses.includes('informatyka') && <Lock size={11} style={{ marginRight: 4 }} />}
              Informatyka (PR)
            </button>
            <button
              type="button"
              className={`subject-tab ${activeCourse === 'owow' ? 'active' : ''} ${
                !allowedCourses.includes('owow') ? 'locked' : ''
              }`}
              onClick={() => onSelectCourse('owow')}
            >
              {!allowedCourses.includes('owow') && <Lock size={11} style={{ marginRight: 4 }} />}
              Olimpiada OWoW
            </button>
            <button
              type="button"
              className="subject-tab"
              onClick={() => onSelectCourse('rubik3')}
            >
              Kostka Rubika
            </button>
          </div>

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
          ) : isAngielskiCourse ? (
            <div className="course-switcher" role="tablist" aria-label="Wybór podkursu Angielski PR">
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'angvocab'}
                className={`course-tab ${activeCourse === 'angvocab' ? 'active' : ''} ${
                  !allowedCourses.includes('angvocab') ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('angvocab')}
              >
                {!allowedCourses.includes('angvocab') && <Lock size={11} style={{ marginRight: 3 }} />}
                Słownictwo
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'anggram'}
                className={`course-tab ${activeCourse === 'anggram' ? 'active' : ''} ${
                  !allowedCourses.includes('anggram') ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('anggram')}
              >
                {!allowedCourses.includes('anggram') && <Lock size={11} style={{ marginRight: 3 }} />}
                Gramatyka
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'angarkusz'}
                className={`course-tab ${activeCourse === 'angarkusz' ? 'active' : ''} ${
                  !allowedCourses.includes('angarkusz') ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('angarkusz')}
              >
                {!allowedCourses.includes('angarkusz') && <Lock size={11} style={{ marginRight: 3 }} />}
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
                  !allowedCourses.includes('probna') ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('probna')}
              >
                {!allowedCourses.includes('probna') && <Lock size={11} style={{ marginRight: 3 }} />}
                Matura Próbna
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'kurs'}
                className={`course-tab ${activeCourse === 'kurs' ? 'active' : ''} ${
                  !allowedCourses.includes('kurs') ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('kurs')}
              >
                {!allowedCourses.includes('kurs') && <Lock size={11} style={{ marginRight: 3 }} />}
                Kurs Główny
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeCourse === 'ustna'}
                className={`course-tab ${activeCourse === 'ustna' ? 'active' : ''} ${
                  !allowedCourses.includes('ustna') ? 'locked' : ''
                }`}
                onClick={() => onSelectCourse('ustna')}
              >
                {!allowedCourses.includes('ustna') && <Lock size={11} style={{ marginRight: 3 }} />}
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
          <strong>{progressPct}%</strong>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <div className="stats-mini">
          <div className="stat-pill">
            <span>Poziomy</span>
            <strong>
              {completedLevelsCount}/{totalLevels}
            </strong>
          </div>
          <div className="stat-pill">
            <span>{isRubikCourse ? 'Algi' : 'Fiszki'}</span>
            <strong>
              {masteredCardsCount}/{totalCardsCount}
            </strong>
          </div>
          <div className="stat-pill">
            <span>XP</span>
            <strong>{xp}</strong>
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
          const isLockedForGuest = isGuestPreviewLimited && idx > 0;
          const done = !isLockedForGuest && isLevelCompleted(lvl);
          const active = !reviewMode && activeLevelId === lvl.id;
          const levelNotes = lvl.notes || [];
          const checkedCount = levelNotes.filter((n) => checkedNotes[n.id]).length;
          const allNotesDone = levelNotes.length > 0 && checkedCount === levelNotes.length;
          const isExpanded = !isLockedForGuest && !!expandedLevels[lvl.id];

          return (
            <div key={lvl.id} className="level-group">
              <div className="level-row">
                <button
                  type="button"
                  className={`level-item ${active ? 'active' : ''} ${done ? 'completed' : ''} ${isLockedForGuest ? 'locked' : ''}`}
                  onClick={() => {
                    if (isLockedForGuest) {
                      onSelectLevel(lvl.id);
                      onCloseMobile?.();
                      return;
                    }
                    if (active) {
                      setExpandedLevels((prev) => ({ ...prev, [lvl.id]: !prev[lvl.id] }));
                    } else {
                      setExpandedLevels((prev) => ({ ...prev, [lvl.id]: true }));
                      onSelectLevel(lvl.id);
                      onCloseMobile?.();
                    }
                  }}
                >
                  <span className="level-num">
                    {isLockedForGuest ? <Lock size={14} /> : done ? <CheckCircle2 size={15} /> : (lvl.displayNum ?? lvl.id)}
                  </span>
                  <span className="level-meta">
                    <div className="level-name">{lvl.title}</div>
                    <div className="level-sub">
                      {isLockedForGuest
                        ? `${lvl.code} • Tylko po zalogowaniu`
                        : (
                          <>
                            {lvl.code} •{' '}
                            {levelNotes.length > 0
                              ? `${checkedCount}/${levelNotes.length} ${isRubikCourse ? 'misji' : 'tematów'}`
                              : lvl.duration}
                            {allNotesDone && !done ? (isRubikCourse ? ' • test do zrobienia' : ' • quiz do zrobienia') : ''}
                          </>
                        )}
                    </div>
                  </span>
                  {!isLockedForGuest && levelNotes.length > 0 && (
                    <span className="level-chevron" aria-hidden="true">
                      {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </span>
                  )}
                </button>
                {!isLockedForGuest && levelNotes.length > 0 && onToggleLevelNotes && (
                  <button
                    type="button"
                    className={`level-block-check ${allNotesDone ? 'checked' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLevelNotes(lvl);
                    }}
                    title={allNotesDone ? 'Odznacz wszystkie tematy w bloku' : 'Oznacz cały blok jako zrobiony'}
                    aria-label={allNotesDone ? 'Odznacz cały blok' : 'Oznacz cały blok jako zrobiony'}
                  >
                    <Check size={13} />
                  </button>
                )}
              </div>

              {isExpanded && levelNotes.length > 0 && (
                <div className="level-sublist">
                  {levelNotes.map((note, idx) => {
                    const noteChecked = !!checkedNotes[note.id];
                    const noteActive = active && activeNoteId === note.id;
                    return (
                      <div key={note.id} className={`subtopic-row ${noteActive ? 'active' : ''} ${noteChecked ? 'done' : ''}`}>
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
                          <span className="subtopic-idx">{idx + 1}.</span>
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
              {totalCardsCount} {isRubikCourse ? 'algów/pojęć' : 'fiszek'} • {reviewCount > 0 ? `${reviewCount} do powtórki` : 'wszystkie poziomy'}
            </div>
          </span>
          {reviewCount > 0 && <span className="badge-count">{reviewCount}</span>}
        </button>
      </nav>

      <div style={{ marginTop: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', gap: 6, alignItems: 'center' }}>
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
