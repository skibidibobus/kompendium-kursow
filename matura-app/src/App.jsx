import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, CheckCircle2, ClipboardCheck, Eye, Flame, Gamepad2, HelpCircle, Layers, Menu, Target, Timer, User } from 'lucide-react';
import { LEVELS } from './data/levels';
import { ORAL_LEVELS } from './data/oralLevels';
import { KURS_PODSTAWOWY_LEVELS } from './data/kursPodstawowyLevels';
import { FIZYKA_LEVELS } from './data/fizyka';
import { INFORMATYKA_LEVELS } from './data/informatyka';
import { RUBIK2_LEVELS, RUBIK3_LEVELS } from './data/rubik';
import { OWOW_LEVELS } from './data/owow';
import { OITT_PROG_LEVELS } from './data/oittii/prog';
import { ANG_VOCAB_LEVELS, ANG_GRAM_LEVELS, ANG_ARKUSZ_LEVELS } from './data/angielski';
import { ANG_DJ_VOCAB_LEVELS, ANG_DJ_GRAM_LEVELS, ANG_DJ_ARKUSZ_LEVELS } from './data/angielski-dj';
import { COURSE_HASH_PATHS, COURSE_LABELS_MAP, parseCourseHashRoute } from './data/coursesCatalog';
import { Sidebar } from './components/Sidebar';
import { BrandLogo } from './components/BrandLogo';
import { RubikBrandLogo } from './components/RubikBrandLogo';
import { RubikGuideView } from './components/RubikGuideView';
import { NotesView } from './components/NotesView';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizView } from './components/QuizView';
import { ExamTaskView } from './components/ExamTaskView';
import { DepartmentExamView } from './components/DepartmentExamView';
import { OwowTestBankView } from './components/OwowTestBankView';
import { OwowPresentationView } from './components/OwowPresentationView';
import { RubikPracticeView } from './components/RubikPracticeView';
import { AccountModal } from './components/AccountModal';
import { RankingView } from './components/RankingView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { WelcomePage } from './components/WelcomePage';
import { TrialBanner } from './features/workspace/TrialBanner';
import { LockedAccessView } from './features/workspace/LockedAccessView';
import { MotionProvider, StageTransition } from './motion/primitives';
import { getEffectiveAllowedCourses, resolveCourseAccess } from './utils/access';
import { apiClient } from './api/client';

const STORAGE_KEY = 'matura-polski-progress-v1';
const AUTH_STORAGE_KEY = 'matura-polski-auth-v1';

const VALID_COURSES = [
  'probna',
  'kurs',
  'ustna',
  'fizyka',
  'informatyka',
  'rubik2',
  'rubik3',
  'owow',
  'oittprog',
  'angvocab',
  'anggram',
  'angarkusz',
  'angdjvocab',
  'angdjgram',
  'angdjarkusz',
];

const DEFAULT_LEVEL_BY_COURSE = {
  probna: 1,
  ustna: 101,
  kurs: 'dept-01',
  fizyka: 'phys-01',
  informatyka: 'inf-01',
  rubik2: 'r2-01',
  rubik3: 'r3-01',
  owow: 'owow-01',
  oittprog: 'oitp-01',
  angvocab: 'engv-01',
  anggram: 'engg-01',
  angarkusz: 'enga-01',
  angdjvocab: 'djv-01',
  angdjgram: 'djg-01',
  angdjarkusz: 'dja-01',
};

const COURSE_LEVELS_MAP = {
  probna: LEVELS,
  ustna: ORAL_LEVELS,
  kurs: KURS_PODSTAWOWY_LEVELS,
  fizyka: FIZYKA_LEVELS,
  informatyka: INFORMATYKA_LEVELS,
  rubik2: RUBIK2_LEVELS,
  rubik3: RUBIK3_LEVELS,
  owow: OWOW_LEVELS,
  oittprog: OITT_PROG_LEVELS,
  angvocab: ANG_VOCAB_LEVELS,
  anggram: ANG_GRAM_LEVELS,
  angarkusz: ANG_ARKUSZ_LEVELS,
  angdjvocab: ANG_DJ_VOCAB_LEVELS,
  angdjgram: ANG_DJ_GRAM_LEVELS,
  angdjarkusz: ANG_DJ_ARKUSZ_LEVELS,
};

const COURSE_TITLES = {
  probna: 'Matura Polski',
  kurs: 'Matura Polski',
  ustna: 'Matura Polski',
  fizyka: 'Matura Fizyka',
  informatyka: 'Matura Informatyka',
  rubik2: 'Kostka 2×2',
  rubik3: 'Kostka 3×3',
  owow: 'Olimpiada OWoW',
  oittprog: 'Olimpiada OIT_TIF',
  angvocab: 'Matura Angielski PR',
  anggram: 'Matura Angielski PR',
  angarkusz: 'Matura Angielski PR',
  angdjvocab: 'Matura Angielski DJ',
  angdjgram: 'Matura Angielski DJ',
  angdjarkusz: 'Matura Angielski DJ',
};

const COURSE_DOCUMENT_TITLES = {
  probna: 'Matura z Polskiego — Sprint 7h • Kompendium Kursów',
  kurs: 'Matura z Polskiego — Kurs Główny • Kompendium Kursów',
  ustna: 'Matura Ustna z Polskiego • Kompendium Kursów',
  fizyka: 'Matura Fizyka (PR) — CKE • Kompendium Kursów',
  informatyka: 'Matura Informatyka (PR) — CKE • Kompendium Kursów',
  rubik2: 'Akademia Kostki Rubika 2×2 • Kompendium Kursów',
  rubik3: 'Akademia Kostki Rubika 3×3 • Kompendium Kursów',
  owow: 'Olimpiada OWoW — I Etap • Kompendium Kursów',
  oittprog: 'Olimpiada OIT_TIF • Blok Programistyczny (PZSWiR) • Kompendium Kursów',
  angvocab: 'Angielski PR — Słownictwo CKE • Kompendium Kursów',
  anggram: 'Angielski PR — Gramatyka CKE • Kompendium Kursów',
  angarkusz: 'Angielski PR — Arkusz i Pisanie CKE • Kompendium Kursów',
  angdjvocab: 'Angielski Dwujęzyczna (Maj 2027) — Słownictwo C1/C2 • Kompendium Kursów',
  angdjgram: 'Angielski Dwujęzyczna (Maj 2027) — Gramatyka C1/C2 • Kompendium Kursów',
  angdjarkusz: 'Angielski Dwujęzyczna (Maj 2027) — Arkusz i Pisanie • Kompendium Kursów',
};

function parseHashRoute() {
  if (typeof window === 'undefined' || !window.location?.protocol?.startsWith('http')) return null;
  return parseCourseHashRoute(window.location.hash, window.location.search);
}

function syncHashRoute(showWelcome, course) {
  if (typeof window === 'undefined' || !window.location?.protocol?.startsWith('http')) return;
  let targetHash = '#/';
  if (!showWelcome) {
    targetHash = COURSE_HASH_PATHS[course] || '#/polski';
  }
  if (window.location.hash !== targetHash && window.history?.replaceState) {
    window.history.replaceState(null, '', targetHash);
  }
}

function getUserStorageKey(username) {
  return username ? `${STORAGE_KEY}:user:${String(username).toLowerCase()}` : STORAGE_KEY;
}

function loadState(storageKey = STORAGE_KEY) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function saveState(storageKey, payload) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(payload));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function hasAnyProgress(raw) {
  if (!raw || typeof raw !== 'object') return false;
  return (
    Object.values(raw.checkedNotes || {}).some(Boolean) ||
    Object.keys(raw.cardStatus || {}).length > 0 ||
    Object.values(raw.favoriteCards || {}).some(Boolean) ||
    Object.keys(raw.quizScores || {}).length > 0
  );
}

function loadAuthSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.token && parsed.user ? parsed : null;
  } catch {
    return null;
  }
}

function normalizeActiveLevels(raw) {
  const saved =
    raw?.activeLevelByCourse && typeof raw.activeLevelByCourse === 'object'
      ? raw.activeLevelByCourse
      : null;
  return {
    probna: (saved && saved.probna) || raw?.activeLevelId || DEFAULT_LEVEL_BY_COURSE.probna,
    ustna: (saved && saved.ustna) || DEFAULT_LEVEL_BY_COURSE.ustna,
    kurs: (saved && saved.kurs) || DEFAULT_LEVEL_BY_COURSE.kurs,
    fizyka: (saved && saved.fizyka) || DEFAULT_LEVEL_BY_COURSE.fizyka,
    informatyka: (saved && saved.informatyka) || DEFAULT_LEVEL_BY_COURSE.informatyka,
    rubik2: (saved && saved.rubik2) || DEFAULT_LEVEL_BY_COURSE.rubik2,
    rubik3: (saved && saved.rubik3) || DEFAULT_LEVEL_BY_COURSE.rubik3,
    owow: (saved && saved.owow) || DEFAULT_LEVEL_BY_COURSE.owow,
    oittprog: (saved && saved.oittprog) || DEFAULT_LEVEL_BY_COURSE.oittprog,
    angvocab: (saved && saved.angvocab) || DEFAULT_LEVEL_BY_COURSE.angvocab,
    anggram: (saved && saved.anggram) || DEFAULT_LEVEL_BY_COURSE.anggram,
    angarkusz: (saved && saved.angarkusz) || DEFAULT_LEVEL_BY_COURSE.angarkusz,
    angdjvocab: (saved && saved.angdjvocab) || DEFAULT_LEVEL_BY_COURSE.angdjvocab,
    angdjgram: (saved && saved.angdjgram) || DEFAULT_LEVEL_BY_COURSE.angdjgram,
    angdjarkusz: (saved && saved.angdjarkusz) || DEFAULT_LEVEL_BY_COURSE.angdjarkusz,
  };
}

export function App() {
  const initialHashRoute = useMemo(() => parseHashRoute(), []);
  const explicitUrlCourseRef = useRef(initialHashRoute?.course || null);
  const [authSession, setAuthSession] = useState(() => loadAuthSession());
  const initial = useMemo(() => {
    const sess = loadAuthSession();
    if (sess?.user?.username) {
      const userCached = loadState(getUserStorageKey(sess.user.username));
      if (Object.keys(userCached).length > 0) return userCached;
    }
    return loadState(STORAGE_KEY);
  }, []);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [syncStatus, setSyncStatus] = useState('');
  const skipNextRemoteSave = useRef(false);
  const hydratedTokenRef = useRef(null);
  const pendingRemoteSaveRef = useRef(null);

  const [theme, setTheme] = useState(initial.theme || 'dark');
  const [activeCourse, setActiveCourse] = useState(() => {
    if (initialHashRoute?.course) return initialHashRoute.course;
    return VALID_COURSES.includes(initial.activeCourse) ? initial.activeCourse : 'probna';
  });
  const [activeLevelByCourse, setActiveLevelByCourse] = useState(() =>
    normalizeActiveLevels(initial)
  );
  const [stage, setStage] = useState('notes'); // 'notes' | 'flashcards' | 'quiz' | 'drills' | 'tasks' | 'exam'
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [reviewMode, setReviewMode] = useState(false);
  const [testBankMode, setTestBankMode] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);
  const [rankingMode, setRankingMode] = useState(false);
  const [adminMode, setAdminMode] = useState(false);
  const [previewUser, setPreviewUser] = useState(null);
  const adminSavedProgressRef = useRef(null);
  const [showWelcome, setShowWelcome] = useState(() => {
    if (typeof window === 'undefined' || !window.location?.protocol?.startsWith('http')) return false;
    if (initialHashRoute) return initialHashRoute.showWelcome;
    if (loadAuthSession()?.token) return false;
    try {
      return !window.sessionStorage?.getItem('matura-polski-welcome-dismissed');
    } catch {
      return true;
    }
  });
  const [checkedNotes, setCheckedNotes] = useState(initial.checkedNotes || {});
  const [completedTasks, setCompletedTasks] = useState(initial.completedTasks || {});
  const [examScores, setExamScores] = useState(initial.examScores || {});
  const [cardStatus, setCardStatus] = useState(initial.cardStatus || {});
  const [favoriteCards, setFavoriteCards] = useState(initial.favoriteCards || {});
  const [quizScores, setQuizScores] = useState(initial.quizScores || {});
  const [quizAttempts, setQuizAttempts] = useState(initial.quizAttempts || {});
  const [isFullscreen, setIsFullscreen] = useState(false);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        const el = document.documentElement;
        if (el.requestFullscreen) await el.requestFullscreen();
        else if (el.webkitRequestFullscreen) await el.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      }
    } catch {
      // Ignore fullscreen errors in restricted environments
    }
  };

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!(document.fullscreenElement || document.webkitFullscreenElement));
    };
    const onKeyDown = (e) => {
      if (
        e.target?.tagName === 'INPUT' ||
        e.target?.tagName === 'TEXTAREA' ||
        e.target?.tagName === 'SELECT' ||
        e.target?.isContentEditable
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    syncHashRoute(showWelcome, activeCourse);
    if (typeof document !== 'undefined' && typeof window !== 'undefined' && window.location?.protocol?.startsWith('http')) {
      if (showWelcome) {
        document.title = 'Kompendium Kursów — Matura CKE, OWoW & Kostka Rubika';
      } else {
        document.title = COURSE_DOCUMENT_TITLES[activeCourse] || 'Kompendium Kursów';
      }
    }
  }, [showWelcome, activeCourse]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.location?.protocol?.startsWith('http')) return undefined;
    const onHashChange = () => {
      const route = parseHashRoute();
      if (!route) return;
      setShowWelcome(route.showWelcome);
      if (route.course) {
        explicitUrlCourseRef.current = route.course;
        setActiveCourse(route.course);
        setStage('notes');
        setActiveNoteId(null);
        setReviewMode(false);
        setTestBankMode(false);
        setRankingMode(false);
        setAdminMode(false);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (!mobileNavOpen || typeof document === 'undefined') return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileNavOpen]);

  const applyProgressState = (progressObj, { preserveUrlCourse = false } = {}) => {
    const src = progressObj && typeof progressObj === 'object' ? progressObj : {};
    const urlCourse = preserveUrlCourse ? explicitUrlCourseRef.current : null;
    skipNextRemoteSave.current = true;
    setTheme(src.theme === 'light' ? 'light' : 'dark');
    if (urlCourse && VALID_COURSES.includes(urlCourse)) {
      setActiveCourse(urlCourse);
    } else {
      setActiveCourse(VALID_COURSES.includes(src.activeCourse) ? src.activeCourse : 'probna');
    }
    setActiveLevelByCourse(normalizeActiveLevels(src));
    setCheckedNotes(src.checkedNotes || {});
    setCompletedTasks(src.completedTasks || {});
    setExamScores(src.examScores || {});
    setCardStatus(src.cardStatus || {});
    setFavoriteCards(src.favoriteCards || {});
    setQuizScores(src.quizScores || {});
    setQuizAttempts(src.quizAttempts || {});
    setReviewMode(false);
    setTestBankMode(false);
    setStage('notes');
  };

  // Hydrate account progress from backend on startup if logged in
  useEffect(() => {
    const token = authSession?.token;
    const username = authSession?.user?.username;
    if (!token) {
      hydratedTokenRef.current = null;
      return;
    }

    let cancelled = false;
    hydratedTokenRef.current = null;

    Promise.all([apiClient.getProgress(token), apiClient.getMe(token).catch(() => null)])
      .then(([data, meData]) => {
        if (cancelled) return;
        if (meData?.user) {
          setAuthSession((prev) => {
            if (!prev) return prev;
            const next = { ...prev, user: meData.user };
            try {
              localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(next));
            } catch {
              // Ignore storage errors
            }
            return next;
          });
        }
        const remote = data?.progress;
        const localUserCache = loadState(getUserStorageKey(username));
        // If server returned a clean default (no updatedAt & empty) while local account cache has progress,
        // preserve local progress and sync it back to server instead of wiping user work.
        if (remote && !remote.updatedAt && !hasAnyProgress(remote) && hasAnyProgress(localUserCache)) {
          hydratedTokenRef.current = token;
          applyProgressState(localUserCache, { preserveUrlCourse: true });
          skipNextRemoteSave.current = false;
          apiClient
            .saveProgress(token, localUserCache)
            .then(() => {
              if (!cancelled) setSyncStatus('Zsynchronizowano z serwerem');
            })
            .catch(() => {
              if (!cancelled) setSyncStatus('Tryb offline konta');
            });
          return;
        }

        if (remote) {
          hydratedTokenRef.current = token;
          applyProgressState(remote, { preserveUrlCourse: true });
          saveState(getUserStorageKey(username), remote);
          setSyncStatus('Zsynchronizowano z serwerem');
        }
      })
      .catch(() => {
        if (!cancelled) setSyncStatus('Tryb offline konta');
      });
    return () => {
      cancelled = true;
    };
  }, [authSession?.token, authSession?.user?.username]);

  // Flush pending remote save on page hide / tab close / refresh
  useEffect(() => {
    const flushPending = () => {
      const pending = pendingRemoteSaveRef.current;
      if (!pending) return;
      pendingRemoteSaveRef.current = null;
      apiClient.saveProgress(pending.token, pending.payload).catch(() => {});
    };
    window.addEventListener('pagehide', flushPending);
    return () => window.removeEventListener('pagehide', flushPending);
  }, []);

  // Persist progress: localStorage when guest, per-user cache + backend API when logged in
  useEffect(() => {
    if (previewUser) return;

    const payload = {
      theme,
      activeCourse,
      activeLevelByCourse,
      checkedNotes,
      completedTasks,
      examScores,
      cardStatus,
      favoriteCards,
      quizScores,
      quizAttempts,
    };

    if (!authSession?.token) {
      saveState(STORAGE_KEY, payload);
      return;
    }

    // Always mirror logged-in user's progress in a per-user localStorage cache
    saveState(getUserStorageKey(authSession.user?.username), payload);

    // Never overwrite server progress before initial getProgress hydration completes
    if (hydratedTokenRef.current !== authSession.token) {
      return;
    }

    if (skipNextRemoteSave.current) {
      skipNextRemoteSave.current = false;
      return;
    }

    setSyncStatus('Zapisywanie...');
    pendingRemoteSaveRef.current = { token: authSession.token, payload };
    const timer = setTimeout(() => {
      pendingRemoteSaveRef.current = null;
      apiClient
        .saveProgress(authSession.token, payload)
        .then(() => setSyncStatus('Zsynchronizowano z serwerem'))
        .catch(() => setSyncStatus('Błąd synchronizacji'));
    }, 150);

    return () => clearTimeout(timer);
  }, [theme, activeCourse, activeLevelByCourse, checkedNotes, completedTasks, examScores, cardStatus, favoriteCards, quizScores, quizAttempts, authSession?.token, authSession?.user?.username, previewUser]);

  const handleLoginSuccess = (loginData) => {
    const session = { token: loginData.token, user: loginData.user };
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore storage errors
    }
    hydratedTokenRef.current = loginData.token;
    setPreviewUser(null);
    adminSavedProgressRef.current = null;
    setAdminMode(loginData.user?.role === 'admin');
    setShowWelcome(false);
    const remote = loginData.progress;
    const localUserCache = loadState(getUserStorageKey(loginData.user?.username));
    if (remote && !remote.updatedAt && !hasAnyProgress(remote) && hasAnyProgress(localUserCache)) {
      setAuthSession(session);
      applyProgressState(localUserCache);
      skipNextRemoteSave.current = false;
      apiClient.saveProgress(loginData.token, localUserCache).catch(() => {});
      setSyncStatus('Zsynchronizowano z serwerem');
      return;
    }
    saveState(getUserStorageKey(loginData.user?.username), remote || {});
    setAuthSession(session);
    applyProgressState(remote);
    setSyncStatus('Zsynchronizowano z serwerem');
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      window.sessionStorage?.removeItem('matura-polski-welcome-dismissed');
    } catch {
      // Ignore storage errors
    }
    hydratedTokenRef.current = null;
    pendingRemoteSaveRef.current = null;
    adminSavedProgressRef.current = null;
    setPreviewUser(null);
    setAdminMode(false);
    setAuthSession(null);
    setSyncStatus('');
    setShowWelcome(true);
    applyProgressState(loadState(STORAGE_KEY));
  };

  const handleStartPreview = (user, userProgress) => {
    if (!user) return;
    adminSavedProgressRef.current = {
      theme,
      activeCourse,
      activeLevelByCourse,
      checkedNotes,
      completedTasks,
      examScores,
      cardStatus,
      favoriteCards,
      quizScores,
      quizAttempts,
    };
    setPreviewUser(user);
    setAdminMode(false);
    setRankingMode(false);
    setReviewMode(false);
    setShowWelcome(false);

    const nextProgress = userProgress && typeof userProgress === 'object' ? { ...userProgress } : {};
    const userCourses = Array.isArray(user.allowedCourses) ? user.allowedCourses : [];
    if (userCourses.length > 0 && !userCourses.includes(nextProgress.activeCourse)) {
      nextProgress.activeCourse = userCourses[0];
    }
    applyProgressState(nextProgress);
  };

  const handleExitPreview = () => {
    const saved = adminSavedProgressRef.current;
    adminSavedProgressRef.current = null;
    setPreviewUser(null);
    if (saved) {
      applyProgressState(saved);
    }
    setRankingMode(false);
    setReviewMode(false);
    setTestBankMode(false);
    setPresentationMode(false);
    setAdminMode(true);
  };

  const currentLevels = COURSE_LEVELS_MAP[activeCourse] || LEVELS;
  const isRubikCourse = activeCourse === 'rubik2' || activeCourse === 'rubik3';

  const activeLevelId =
    activeLevelByCourse[activeCourse] ||
    currentLevels[0]?.id ||
    DEFAULT_LEVEL_BY_COURSE[activeCourse] ||
    'dept-01';
  const activeLevel = currentLevels.find((l) => l.id === activeLevelId) || currentLevels[0];
  const activeIndex = currentLevels.findIndex((l) => l.id === activeLevel?.id);

  const allCourseNotes = useMemo(() => currentLevels.flatMap((l) => l.notes || []), [currentLevels]);
  const allFlashcards = useMemo(() => currentLevels.flatMap((l) => l.flashcards || []), [currentLevels]);
  const reviewCards = useMemo(
    () => allFlashcards.filter((c) => cardStatus[c.id] === 'review'),
    [allFlashcards, cardStatus]
  );
  const favoriteCourseCards = useMemo(
    () => allFlashcards.filter((c) => !!favoriteCards[c.id]),
    [allFlashcards, favoriteCards]
  );

  const isLevelCompleted = (lvl) => {
    if (!lvl || !lvl.quiz) return false;
    const score = quizScores[lvl.id];
    const passThreshold = Math.ceil(lvl.quiz.length * 0.75);
    return score !== undefined && score >= passThreshold;
  };

  const completedLevelsCount = currentLevels.filter(isLevelCompleted).length;
  const masteredCardsCount = allFlashcards.filter((c) => cardStatus[c.id] === 'known').length;
  const masteredNotesCount = allCourseNotes.filter((n) => checkedNotes[n.id]).length;

  const xp =
    masteredNotesCount * 15 +
    masteredCardsCount * 10 +
    completedLevelsCount * 80;

  const handleToggleNote = (noteId) => {
    setCheckedNotes((prev) => ({ ...prev, [noteId]: !prev[noteId] }));
  };

  const handleToggleTask = (taskId) => {
    setCompletedTasks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const handleSaveExamScore = (levelId, score) => {
    setExamScores((prev) => ({
      ...prev,
      [levelId]: Math.max(prev[levelId] || 0, score),
    }));
  };

  const handleSetCardStatus = (cardId, status) => {
    setCardStatus((prev) => ({ ...prev, [cardId]: status }));
  };

  const handleToggleFavoriteCard = (cardId) => {
    setFavoriteCards((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const handleResetCards = (cardIds) => {
    setCardStatus((prev) => {
      const next = { ...prev };
      for (const id of cardIds) delete next[id];
      return next;
    });
  };

  const handleSaveQuizScore = (levelId, score) => {
    setQuizScores((prev) => ({
      ...prev,
      [levelId]: Math.max(prev[levelId] || 0, score),
    }));
    setQuizAttempts((prev) => {
      const base = prev[levelId] ?? (quizScores[levelId] !== undefined ? 1 : 0);
      return { ...prev, [levelId]: base + 1 };
    });
  };

  const handleSelectCourse = (course) => {
    explicitUrlCourseRef.current = null;
    setActiveCourse(course);
    setReviewMode(false);
    setTestBankMode(false);
    setPresentationMode(false);
    setRankingMode(false);
    setAdminMode(false);
    setStage('notes');
    setActiveNoteId(null);
  };

  const handleSelectLevel = (id) => {
    setReviewMode(false);
    setTestBankMode(false);
    setPresentationMode(false);
    setRankingMode(false);
    setAdminMode(false);
    setActiveLevelByCourse((prev) => ({ ...prev, [activeCourse]: id }));
    setStage('notes');
    setActiveNoteId(null);
  };

  const handleSelectNote = (levelId, noteId) => {
    setReviewMode(false);
    setTestBankMode(false);
    setPresentationMode(false);
    setRankingMode(false);
    setAdminMode(false);
    setActiveLevelByCourse((prev) => ({ ...prev, [activeCourse]: levelId }));
    setStage('notes');
    setActiveNoteId(noteId);
  };

  const handleToggleLevelNotes = (lvl) => {
    const notes = lvl?.notes || [];
    if (notes.length === 0) return;
    setCheckedNotes((prev) => {
      const allDone = notes.every((n) => !!prev[n.id]);
      const next = { ...prev };
      for (const n of notes) {
        next[n.id] = !allDone;
      }
      return next;
    });
  };

  const isBrowser =
    typeof window !== 'undefined' && Boolean(window.location?.protocol?.startsWith('http'));
  const effectiveUser = previewUser || authSession?.user || null;
  const isGuestPreviewLimited = isBrowser && !effectiveUser;

  const allowedCourses = useMemo(
    () => getEffectiveAllowedCourses(effectiveUser, VALID_COURSES),
    [effectiveUser]
  );

  const accessResolution = useMemo(
    () =>
      resolveCourseAccess({
        user: effectiveUser,
        courseId: activeCourse,
        levelIndex: activeIndex >= 0 ? activeIndex : 0,
        isBrowser,
        reviewMode: reviewMode || testBankMode || presentationMode,
      }),
    [effectiveUser, activeCourse, activeIndex, isBrowser, reviewMode, testBankMode, presentationMode]
  );

  const owowBankPassedCount = useMemo(
    () =>
      Object.entries(examScores || {}).filter(
        ([k, v]) => k.startsWith('owow-bank-') && Number(v) >= 15
      ).length,
    [examScores]
  );

  const notesDoneCount = activeLevel?.notes?.filter((n) => checkedNotes[n.id]).length || 0;
  const cardsDoneCount = activeLevel?.flashcards?.filter((c) => cardStatus[c.id] === 'known').length || 0;
  const quizBest = quizScores[activeLevel?.id];

  const dismissWelcome = (openRanking = false, targetCourse = null) => {
    try {
      window.sessionStorage?.setItem('matura-polski-welcome-dismissed', '1');
    } catch {
      // Ignore storage errors
    }
    if (targetCourse && VALID_COURSES.includes(targetCourse)) {
      setActiveCourse(targetCourse);
      setStage('notes');
      setActiveNoteId(null);
    } else if (isRubikCourse && !openRanking) {
      setActiveCourse('kurs');
    }
    setRankingMode(openRanking);
    setReviewMode(false);
    setTestBankMode(false);
    setPresentationMode(false);
    setAdminMode(false);
    setShowWelcome(false);
  };

  if (showWelcome) {
    return (
      <MotionProvider>
        <WelcomePage
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          authUser={authSession?.user || null}
          onLoginSuccess={handleLoginSuccess}
          onReturnToCourse={() => setShowWelcome(false)}
          onLogout={handleLogout}
          onEnterGuest={() => dismissWelcome(false)}
          onOpenRanking={() => dismissWelcome(true)}
          onEnterRubik={(rubikCourse) => dismissWelcome(false, rubikCourse || 'rubik3')}
          onEnterOwow={() => dismissWelcome(false, 'owow')}
          onEnterCourse={(target) => dismissWelcome(false, target)}
          onEnterMatura={() =>
            dismissWelcome(
              false,
              isRubikCourse ||
                activeCourse === 'owow' ||
                activeCourse === 'oittprog'
                ? 'kurs'
                : null
            )
          }
        />
      </MotionProvider>
    );
  }

  return (
    <MotionProvider>
      <div className="app-shell" data-world={isRubikCourse ? 'rubik' : 'matura'}>
      <header className="mobile-topbar">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Otwórz menu"
          aria-expanded={mobileNavOpen}
        >
          <Menu size={20} />
        </button>
        <button
          type="button"
          className="mobile-topbar-brand"
          onClick={() => setShowWelcome(true)}
          title="Przejdź do strony głównej"
        >
          {isRubikCourse ? <RubikBrandLogo size={26} /> : <BrandLogo size={26} />}
          <span className="mobile-topbar-text">
            <strong>{COURSE_TITLES[activeCourse] || 'Kompendium Kursów'}</strong>
            <span>
              {adminMode
                ? 'Panel Admina'
                : rankingMode
                  ? 'Rankingi'
                  : presentationMode
                    ? 'Prezentacja 45 min (Od zera)'
                    : testBankMode
                      ? 'Bank 50 Testów (1000 pytań)'
                      : reviewMode
                        ? 'Powtórka fiszek'
                        : activeLevel?.title || 'Kurs'}
            </span>
          </span>
        </button>
        <button
          type="button"
          className={`mobile-account-btn ${effectiveUser ? 'logged-in' : ''}`}
          onClick={() => setAccountModalOpen(true)}
          aria-label="Konto"
        >
          <User size={16} />
          <span>{effectiveUser?.displayName || 'Zaloguj'}</span>
        </button>
      </header>

      {mobileNavOpen && (
        <div
          className="mobile-sidebar-backdrop"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        activeCourse={activeCourse}
        onSelectCourse={handleSelectCourse}
        levels={currentLevels}
        activeLevelId={activeLevel?.id}
        onSelectLevel={handleSelectLevel}
        reviewMode={reviewMode}
        onToggleReviewMode={() => {
          setRankingMode(false);
          setAdminMode(false);
          setTestBankMode(false);
          setPresentationMode(false);
          setReviewMode((v) => !v);
        }}
        testBankMode={testBankMode}
        onToggleTestBankMode={() => {
          setRankingMode(false);
          setAdminMode(false);
          setReviewMode(false);
          setPresentationMode(false);
          setTestBankMode((v) => !v);
        }}
        presentationMode={presentationMode}
        onTogglePresentationMode={() => {
          setRankingMode(false);
          setAdminMode(false);
          setReviewMode(false);
          setTestBankMode(false);
          setPresentationMode((v) => !v);
        }}
        owowBankPassedCount={owowBankPassedCount}
        rankingMode={rankingMode}
        onToggleRankingMode={() => {
          setReviewMode(false);
          setTestBankMode(false);
          setPresentationMode(false);
          setAdminMode(false);
          setRankingMode((v) => !v);
        }}
        adminMode={adminMode}
        onToggleAdminMode={() => {
          setReviewMode(false);
          setTestBankMode(false);
          setPresentationMode(false);
          setRankingMode(false);
          setAdminMode((v) => !v);
        }}
        onOpenWelcome={() => setShowWelcome(true)}
        onOpenRubikTimer={() => {
          setReviewMode(false);
          setRankingMode(false);
          setAdminMode(false);
          setStage('timer');
        }}
        allowedCourses={allowedCourses}
        isGuestPreviewLimited={isGuestPreviewLimited}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        reviewCount={reviewCards.length}
        favoriteCount={favoriteCourseCards.length}
        completedLevelsCount={completedLevelsCount}
        masteredCardsCount={masteredCardsCount}
        totalCardsCount={allFlashcards.length}
        xp={xp}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        authUser={effectiveUser}
        onOpenAccount={() => setAccountModalOpen(true)}
        isLevelCompleted={isLevelCompleted}
        checkedNotes={checkedNotes}
        onToggleNote={handleToggleNote}
        activeNoteId={activeNoteId}
        onSelectNote={handleSelectNote}
        onToggleLevelNotes={handleToggleLevelNotes}
      />

      <AccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        authSession={authSession}
        syncStatus={syncStatus}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
      />

      <main className="main">
        {previewUser && (
          <div className="preview-banner">
            <div className="preview-banner-info">
              <Eye size={16} />
              <span>
                Podgląd chwilowy konta: <strong>{previewUser.displayName}</strong> (@{previewUser.username}) •{' '}
                <em>Tryb tylko do odczytu (zmiany nie są zapisywane)</em>
              </span>
            </div>
            <button
              type="button"
              className="primary-btn preview-exit-btn"
              onClick={handleExitPreview}
            >
              Wróć do panelu admina
            </button>
          </div>
        )}

        {adminMode && authSession?.user?.role === 'admin' && !previewUser ? (
          <AdminDashboardView
            token={authSession.token}
            currentUser={authSession.user}
            onImpersonateUser={handleStartPreview}
          />
        ) : rankingMode ? (
          <>
            <header className="level-header">
              <div>
                <div className="level-kicker">PUBLICZNA TABELA WYNIKÓW</div>
                <h1 className="level-h1">Rankingi</h1>
                <p className="level-desc">
                  Top 10 uczniów osobno dla Matury Próbnej (7h), Matury Głównej i Matury Ustnej oraz ranking łączny.
                </p>
              </div>
            </header>
            <RankingView
              currentUserId={effectiveUser?.id || null}
            />
          </>
        ) : !accessResolution.allowed ? (
          <LockedAccessView
            resolution={accessResolution}
            user={effectiveUser}
            allowedCourses={allowedCourses}
            firstLevelId={currentLevels[0].id}
            onSelectCourse={handleSelectCourse}
            onSelectLevel={handleSelectLevel}
            onOpenRanking={() => {
              setReviewMode(false);
              setRankingMode(true);
            }}
            onOpenAccount={() => setAccountModalOpen(true)}
          />
        ) : presentationMode && activeCourse === 'owow' ? (
          <>
            <header className="level-header owow-pres-page-header">
              <div>
                <div className="level-kicker">WARSZTAT 45 MIN • PARETO 80/20 • CEL: 12+/20 PKT</div>
                <h1 className="level-h1">Prezentacja 45 min: OWoW I etap od zera</h1>
                <p className="level-desc">
                  14 slajdów z infografikami pokazującymi krok po kroku jak i dlaczego działają kluczowe mechanizmy PWP i historii wynalazków — plus gotowy scenariusz prowadzącego w punktach oraz rozgrzewka wielokrotnego wyboru na żywo.
                </p>
              </div>
            </header>
            <OwowPresentationView
              onOpenTestBank={() => {
                setPresentationMode(false);
                setTestBankMode(true);
              }}
            />
          </>
        ) : testBankMode && activeCourse === 'owow' ? (
          <>
            <header className="level-header">
              <div>
                <div className="level-kicker">BAZA I ETAPU OWoW • 50 TESTÓW × 20 PYTAŃ</div>
                <h1 className="level-h1">Bank 50 Testów (1000 pytań ABCD)</h1>
                <p className="level-desc">
                  1000 niepowtarzających się pytań wielokrotnego wyboru z pełnymi wyjaśnieniami, rozłożonych równomiernie na 50 pomieszanych testów I etapu (Regulamin + PWP + B. Orłowski). Ćwicz jako Fiszki ABCD albo jako egzamin 20 min!
                </p>
              </div>
            </header>
            <OwowTestBankView
              examScores={examScores}
              onSaveExamScore={handleSaveExamScore}
              cardStatus={cardStatus}
              onSetCardStatus={handleSetCardStatus}
              favoriteCards={favoriteCards}
              onToggleFavoriteCard={handleToggleFavoriteCard}
            />
          </>
        ) : reviewMode ? (
          <>
            <header className="level-header">
              <div>
                <div className="level-kicker">POWTÓRKA ZE WSZYSTKICH BLOKÓW</div>
                <h1 className="level-h1">Powtórka fiszek</h1>
                <p className="level-desc">
                  Wszystkie fiszki ze wszystkich bloków tego kursu ({allFlashcards.length}). Możesz włączyć filtr „Tylko do powtórki” ({reviewCards.length}) lub „Ulubione” ({favoriteCourseCards.length}), aby skupić się na wybranych kartach.
                </p>
              </div>
            </header>
            <FlashcardsView
              key={`review-all-${activeCourse}`}
              cards={allFlashcards}
              cardStatus={cardStatus}
              onSetCardStatus={handleSetCardStatus}
              onResetCards={handleResetCards}
              favoriteCards={favoriteCards}
              onToggleFavoriteCard={handleToggleFavoriteCard}
            />
          </>
        ) : (
          <>
            {accessResolution.isTrialFirstTopic && (
              <TrialBanner
                daysRemaining={accessResolution.trialDaysRemaining}
                courseLabel={COURSE_LABELS_MAP[activeCourse] || activeCourse}
                onOpenAccount={() => setAccountModalOpen(true)}
              />
            )}
            {isRubikCourse ? (
              <header className="rubik-quest-header">
                <div className="rubik-wca-stripe" aria-hidden="true" />
                <div className="rubik-quest-header-main">
                  <div>
                    <div className="rubik-quest-kicker">
                      <span className="rubik-quest-badge">
                        <Flame size={13} />
                        {activeLevel.code}
                      </span>
                      {activeLevel.targetTime && (
                        <span className="rubik-target-pill">
                          <Timer size={12} />
                          {activeLevel.targetTime}
                        </span>
                      )}
                      <span className="rubik-xp-chip">+{activeLevel.xp} XP</span>
                    </div>
                    <h1 className="level-h1 rubik-quest-h1">{activeLevel.title}</h1>
                    <p className="level-desc">{activeLevel.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    className="primary-btn rubik-cta-btn rubik-header-timer-btn"
                    onClick={() => setStage(stage === 'timer' ? 'drills' : 'timer')}
                  >
                    <Timer size={16} />
                    <span>{stage === 'timer' ? 'Pokaż Scramble' : 'Odpal Stoper WCA'}</span>
                  </button>
                </div>
              </header>
            ) : (
              <header className="level-header">
                <div>
                  <div className="level-kicker">
                    {activeLevel.code} • {activeLevel.duration} • +{activeLevel.xp} XP
                  </div>
                  <h1 className="level-h1">{activeLevel.title}</h1>
                  <p className="level-desc">{activeLevel.subtitle}</p>
                </div>
              </header>
            )}

            <div className="stage-tabs" role="tablist">
              {isRubikCourse ? (
                <>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={stage === 'notes'}
                    className={`stage-tab ${stage === 'notes' ? 'active' : ''} ${
                      notesDoneCount === (activeLevel?.notes?.length || 0) && (activeLevel?.notes?.length || 0) > 0 ? 'done' : ''
                    }`}
                    onClick={() => setStage('notes')}
                  >
                    <span className="stage-left">
                      <Gamepad2 size={17} />
                      1. Poradnik i Przykłady
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {notesDoneCount}/{activeLevel?.notes?.length || 0}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={stage === 'drills'}
                    className={`stage-tab ${stage === 'drills' ? 'active' : ''} ${
                      (activeLevel?.drills?.length || 0) > 0 &&
                      activeLevel.drills.every((d) => completedTasks[d.id])
                        ? 'done'
                        : ''
                    }`}
                    onClick={() => setStage('drills')}
                  >
                    <span className="stage-left">
                      <Target size={17} />
                      2. Scramble i Algi
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {(activeLevel?.drills || []).filter((d) => completedTasks[d.id]).length}/
                      {activeLevel?.drills?.length || 0}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={stage === 'timer'}
                    className={`stage-tab ${stage === 'timer' ? 'active' : ''}`}
                    onClick={() => setStage('timer')}
                  >
                    <span className="stage-left">
                      <Timer size={17} />
                      3. Stoper WCA
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {activeCourse === 'rubik2' ? '<10s' : '<20s'}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={stage === 'flashcards'}
                    className={`stage-tab ${stage === 'flashcards' ? 'active' : ''} ${
                      cardsDoneCount === (activeLevel?.flashcards?.length || 0) && (activeLevel?.flashcards?.length || 0) > 0 ? 'done' : ''
                    }`}
                    onClick={() => setStage('flashcards')}
                  >
                    <span className="stage-left">
                      <Layers size={17} />
                      4. Fiszki algów
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {cardsDoneCount}/{activeLevel?.flashcards?.length || 0}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={stage === 'quiz'}
                    className={`stage-tab ${stage === 'quiz' ? 'active' : ''} ${
                      quizBest !== undefined && quizBest >= Math.ceil((activeLevel?.quiz?.length || 0) * 0.75) ? 'done' : ''
                    }`}
                    onClick={() => setStage('quiz')}
                  >
                    <span className="stage-left">
                      <Flame size={17} />
                      5. Test (+80 XP)
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {quizBest !== undefined ? `${quizBest}/${activeLevel?.quiz?.length || 0}` : `0/${activeLevel?.quiz?.length || 0}`}
                    </span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={stage === 'notes'}
                    className={`stage-tab ${stage === 'notes' ? 'active' : ''} ${
                      notesDoneCount === (activeLevel?.notes?.length || 0) && (activeLevel?.notes?.length || 0) > 0 ? 'done' : ''
                    }`}
                    onClick={() => setStage('notes')}
                  >
                    <span className="stage-left">
                      <BookOpen size={17} />
                      1. Notatki
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {notesDoneCount}/{activeLevel?.notes?.length || 0}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={stage === 'flashcards'}
                    className={`stage-tab ${stage === 'flashcards' ? 'active' : ''} ${
                      cardsDoneCount === (activeLevel?.flashcards?.length || 0) && (activeLevel?.flashcards?.length || 0) > 0 ? 'done' : ''
                    }`}
                    onClick={() => setStage('flashcards')}
                  >
                    <span className="stage-left">
                      <Layers size={17} />
                      2. Fiszki
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {cardsDoneCount}/{activeLevel?.flashcards?.length || 0}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={stage === 'quiz'}
                    className={`stage-tab ${stage === 'quiz' ? 'active' : ''} ${
                      quizBest !== undefined && quizBest >= Math.ceil((activeLevel?.quiz?.length || 0) * 0.75) ? 'done' : ''
                    }`}
                    onClick={() => setStage('quiz')}
                  >
                    <span className="stage-left">
                      <HelpCircle size={17} />
                      3. Quiz
                    </span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {quizBest !== undefined ? (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          {quizBest >= Math.ceil((activeLevel?.quiz?.length || 0) * 0.75) && (
                            <CheckCircle2 size={13} style={{ color: 'var(--success)' }} />
                          )}
                          {quizBest}/{activeLevel?.quiz?.length || 0}
                        </span>
                      ) : (
                        `0/${activeLevel?.quiz?.length || 0}`
                      )}
                    </span>
                  </button>

                  {(activeLevel?.examTasks?.length || 0) > 0 && (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={stage === 'tasks'}
                      className={`stage-tab ${stage === 'tasks' ? 'active' : ''} ${
                        activeLevel.examTasks.every((t) => completedTasks[t.id]) ? 'done' : ''
                      }`}
                      onClick={() => setStage('tasks')}
                    >
                      <span className="stage-left">
                        <Target size={17} />
                        {activeCourse === 'oittprog'
                          ? '4. Zadania praktyczne'
                          : '4. Zadania CKE'}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {(activeLevel?.examTasks || []).filter((t) => completedTasks[t.id]).length}/
                        {activeLevel?.examTasks?.length || 0}
                      </span>
                    </button>
                  )}

                  {Boolean(activeLevel?.exam) && (
                    <button
                      type="button"
                      role="tab"
                      aria-selected={stage === 'exam'}
                      className={`stage-tab ${stage === 'exam' ? 'active' : ''} ${
                        examScores[activeLevel?.id] !== undefined ? 'done' : ''
                      }`}
                      onClick={() => setStage('exam')}
                    >
                      <span className="stage-left">
                        <ClipboardCheck size={17} />
                        {(activeLevel?.examTasks?.length || 0) > 0
                          ? `5. ${activeLevel.exam.tabLabel || 'Sprawdzian'}`
                          : `4. ${activeLevel.exam.tabLabel || 'Sprawdzian'}`}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        {examScores[activeLevel?.id] !== undefined
                          ? `${examScores[activeLevel.id]} pkt`
                          : `${activeLevel?.exam?.timeLimitMin || 20} min`}
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>

            <StageTransition stageKey={`${activeCourse}-${activeLevel?.id}-${stage}`}>
            {stage === 'notes' &&
              (isRubikCourse ? (
                <RubikGuideView
                  level={activeLevel}
                  courseId={activeCourse}
                  checkedNotes={checkedNotes}
                  onToggleNote={handleToggleNote}
                  onGoToDrills={() => setStage('drills')}
                  onGoToTimer={() => setStage('timer')}
                  activeNoteId={activeNoteId}
                  onSelectNoteId={setActiveNoteId}
                  completedTasks={completedTasks}
                  onToggleTask={handleToggleTask}
                />
              ) : (
                <NotesView
                  level={activeLevel}
                  checkedNotes={checkedNotes}
                  onToggleNote={handleToggleNote}
                  onGoToFlashcards={() => setStage('flashcards')}
                  activeNoteId={activeNoteId}
                  onSelectNoteId={setActiveNoteId}
                  completedTasks={completedTasks}
                  onToggleTask={handleToggleTask}
                />
              ))}

            {stage === 'flashcards' && (
              <FlashcardsView
                key={`fc-${activeCourse}-${activeLevel.id}`}
                cards={activeLevel.flashcards}
                cardStatus={cardStatus}
                onSetCardStatus={handleSetCardStatus}
                onResetCards={handleResetCards}
                onGoToQuiz={() => setStage('quiz')}
                favoriteCards={favoriteCards}
                onToggleFavoriteCard={handleToggleFavoriteCard}
              />
            )}

            {stage === 'quiz' && (
              <QuizView
                key={activeLevel.id}
                level={activeLevel}
                savedScore={quizBest}
                onSaveScore={handleSaveQuizScore}
                hasNextLevel={activeIndex >= 0 && activeIndex < currentLevels.length - 1}
                onNextLevel={() => handleSelectLevel(currentLevels[activeIndex + 1].id)}
              />
            )}

            {(stage === 'drills' || stage === 'timer') && isRubikCourse && (
              <RubikPracticeView
                key={`drills-${activeCourse}-${activeLevel.id}`}
                level={activeLevel}
                courseId={activeCourse}
                initialTab={stage === 'timer' ? 'timer' : 'drills'}
                completedTasks={completedTasks}
                onToggleTask={handleToggleTask}
                hasNextLevel={activeIndex >= 0 && activeIndex < currentLevels.length - 1}
                onNextLevel={() => handleSelectLevel(currentLevels[activeIndex + 1].id)}
              />
            )}

            {stage === 'tasks' && (activeLevel?.examTasks?.length || 0) > 0 && (
              <ExamTaskView
                key={`tasks-${activeLevel.id}`}
                level={activeLevel}
                completedTasks={completedTasks}
                onToggleTask={handleToggleTask}
                hasNextLevel={activeIndex >= 0 && activeIndex < currentLevels.length - 1}
                onNextLevel={() => handleSelectLevel(currentLevels[activeIndex + 1].id)}
              />
            )}

            {stage === 'exam' && Boolean(activeLevel?.exam) && (
              <DepartmentExamView
                key={`exam-${activeLevel.id}`}
                level={activeLevel}
                savedExamScore={examScores[activeLevel.id]}
                onSaveExamScore={handleSaveExamScore}
                hasNextLevel={activeIndex >= 0 && activeIndex < currentLevels.length - 1}
                onNextLevel={() => handleSelectLevel(currentLevels[activeIndex + 1].id)}
              />
            )}
            </StageTransition>
          </>
        )}
      </main>
    </div>
    </MotionProvider>
  );
}
export default App;
