import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  RotateCcw,
  Shuffle,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import { MathText } from './MathText';

const EXAM_LIMIT_SEC = 20 * 60;
const PASS_THRESHOLD = 15;
const SWIPE_ANIM_MS = 250;

function formatTimer(sec) {
  const s = Math.max(0, sec);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function normalizeCorrect(correct) {
  if (Array.isArray(correct)) {
    return [...new Set(correct.map(Number))].sort((a, b) => a - b);
  }
  return typeof correct === 'number' ? [correct] : [];
}

function normalizeSelected(val) {
  if (Array.isArray(val)) {
    return [...new Set(val.map(Number))].sort((a, b) => a - b);
  }
  if (val !== undefined && val !== null && val !== '') {
    return [Number(val)];
  }
  return [];
}

function arraysEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function shuffledIndices(len) {
  const arr = Array.from({ length: len }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function OwowTestBankView({
  tests: testsProp = null,
  examScores = {},
  onSaveExamScore,
  cardStatus = {},
  onSetCardStatus,
  favoriteCards = {},
  onToggleFavoriteCard,
  initialMode = 'list',
  initialTestId = null,
  initialStarted = false,
  initialDrillScope = null,
}) {
  const [loadedTests, setLoadedTests] = useState(testsProp);
  const [loadError, setLoadError] = useState('');

  // Modes: 'list' | 'flashcards' | 'exam'
  const [mode, setMode] = useState(initialMode);
  const [listFilter, setListFilter] = useState('all'); // 'all' | 'todo' | 'passed'
  const [activeTestId, setActiveTestId] = useState(initialTestId);
  const [drillScope, setDrillScope] = useState(initialDrillScope || 'test'); // 'test' | 'continuous' | 'all' | 'review' | 'favorites'
  const [drillTitle, setDrillTitle] = useState(
    initialDrillScope === 'continuous'
      ? 'Tryb Egzaminator — Trening ciągły (nieopanowane)'
      : initialDrillScope === 'all'
        ? 'Tryb Egzaminator — Wszystkie 1000 pytań'
        : ''
  );

  // Flashcards ABCD (multi-select) mode state
  const [deckIds, setDeckIds] = useState(() => {
    if (!testsProp || !initialDrillScope) return [];
    const allQs = testsProp.flatMap((t) => t.questions || []);
    if (initialDrillScope === 'continuous') {
      const pending = allQs.filter((q) => cardStatus[q.id] !== 'known');
      return (pending.length > 0 ? pending : allQs).map((q) => q.id);
    }
    if (initialDrillScope === 'all') {
      return allQs.map((q) => q.id);
    }
    if (initialDrillScope === 'review') {
      return allQs.filter((q) => cardStatus[q.id] === 'review').map((q) => q.id);
    }
    if (initialDrillScope === 'favorites') {
      return allQs.filter((q) => !!favoriteCards[q.id]).map((q) => q.id);
    }
    return [];
  });
  const [cardIdx, setCardIdx] = useState(0);
  const [pickedOpts, setPickedOpts] = useState([]);
  const [fcChecked, setFcChecked] = useState(false);
  const [fcOptOrders, setFcOptOrders] = useState({}); // { [q.id]: permutation of 0..3 }
  const [sessionStats, setSessionStats] = useState({ right: 0, wrong: 0, requeued: 0 });
  const [lastRequeued, setLastRequeued] = useState(false);
  const [swipeDir, setSwipeDir] = useState(null); // 'known' | 'review' | null
  const [entering, setEntering] = useState(false);
  const swipeTimerRef = useRef(null);
  const enterTimerRef = useRef(null);

  // Timed Exam mode state (Stage 1 EGZAMINATOR: sequential, multi-select, shuffled, no backtracking)
  const [examStarted, setExamStarted] = useState(initialStarted);
  const [examSeqIdx, setExamSeqIdx] = useState(0);
  const [examAnswers, setExamAnswers] = useState({}); // { [q.id]: number[] (orig option indices) }
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_LIMIT_SEC);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [examQOrder, setExamQOrder] = useState([]); // permutation of 0..19
  const [examOptOrders, setExamOptOrders] = useState({}); // { [q.id]: permutation of 0..3 }
  const [tabLeaveCount, setTabLeaveCount] = useState(0);

  useEffect(() => {
    if (testsProp) {
      setLoadedTests(testsProp);
      return;
    }
    let cancelled = false;
    import('../data/owow/testBank')
      .then((mod) => {
        if (!cancelled) setLoadedTests(mod.OWOW_TEST_BANK || []);
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err?.message || 'Nie udało się załadować bazy 50 testów.');
      });
    return () => {
      cancelled = true;
    };
  }, [testsProp]);

  useEffect(() => {
    return () => {
      clearTimeout(swipeTimerRef.current);
      clearTimeout(enterTimerRef.current);
    };
  }, []);

  const tests = loadedTests || [];

  const allQuestions = useMemo(
    () => tests.flatMap((t) => t.questions || []),
    [tests]
  );

  const questionById = useMemo(() => {
    const map = new Map();
    for (const q of allQuestions) map.set(q.id, q);
    return map;
  }, [allQuestions]);

  const activeTest = useMemo(
    () => tests.find((t) => t.id === activeTestId) || null,
    [tests, activeTestId]
  );

  const orderedExamQuestions = useMemo(() => {
    if (!activeTest) return [];
    const qs = activeTest.questions || [];
    if (examQOrder.length === qs.length) {
      return examQOrder.map((origIdx) => qs[origIdx]).filter(Boolean);
    }
    return qs;
  }, [activeTest, examQOrder]);

  const getExamOptOrder = (q) => {
    const stored = examOptOrders[q.id];
    if (Array.isArray(stored) && stored.length === (q.options?.length || 0)) {
      return stored;
    }
    return (q.options || []).map((_, idx) => idx);
  };

  const stats = useMemo(() => {
    let passedTests = 0;
    let attemptedTests = 0;
    for (const t of tests) {
      const s = examScores[t.id];
      if (s !== undefined) {
        attemptedTests += 1;
        if (s >= PASS_THRESHOLD) passedTests += 1;
      }
    }
    let known = 0;
    let review = 0;
    let favorites = 0;
    for (const q of allQuestions) {
      if (cardStatus[q.id] === 'known') known += 1;
      else if (cardStatus[q.id] === 'review') review += 1;
      if (favoriteCards[q.id]) favorites += 1;
    }
    return {
      passedTests,
      attemptedTests,
      known,
      review,
      favorites,
      totalQuestions: allQuestions.length,
    };
  }, [tests, allQuestions, examScores, cardStatus, favoriteCards]);

  // Countdown timer for exam mode
  useEffect(() => {
    if (mode !== 'exam' || !examStarted || examSubmitted) return undefined;
    const timer = setInterval(() => {
      setElapsedSeconds((e) => e + 1);
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, examStarted, examSubmitted]);

  // Tab-switch monitor (§ 4 Regulaminu OWoW)
  useEffect(() => {
    if (mode !== 'exam' || !examStarted || examSubmitted || typeof document === 'undefined') {
      return undefined;
    }
    const onVisibility = () => {
      if (document.hidden) {
        setTabLeaveCount((c) => c + 1);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [mode, examStarted, examSubmitted]);

  // Auto-submit when time hits 0
  useEffect(() => {
    if (mode === 'exam' && examStarted && !examSubmitted && secondsLeft === 0 && activeTest) {
      submitExam();
    }
  }, [mode, examStarted, examSubmitted, secondsLeft, activeTest]);

  const openFlashcardsForTest = (testObj) => {
    clearTimeout(swipeTimerRef.current);
    setActiveTestId(testObj.id);
    setDrillScope('test');
    setDrillTitle(`${testObj.title} — Fiszki ABCD`);
    setDeckIds(testObj.questions.map((q) => q.id));
    setFcOptOrders({});
    setSessionStats({ right: 0, wrong: 0, requeued: 0 });
    setLastRequeued(false);
    setCardIdx(0);
    setPickedOpts([]);
    setFcChecked(false);
    setSwipeDir(null);
    setMode('flashcards');
  };

  const buildShuffledOptOrders = (questions) => {
    const map = {};
    for (const q of questions) {
      map[q.id] = shuffledIndices((q.options || []).length);
    }
    return map;
  };

  const openCustomDrill = (scope, { shuffle = true } = {}) => {
    clearTimeout(swipeTimerRef.current);
    let matching = [];
    let title = '';
    if (scope === 'continuous') {
      const reviewFirst = allQuestions.filter((q) => cardStatus[q.id] === 'review');
      const unseen = allQuestions.filter((q) => !cardStatus[q.id]);
      const shuffledReview = shuffle
        ? shuffledIndices(reviewFirst.length).map((i) => reviewFirst[i])
        : reviewFirst;
      const shuffledUnseen = shuffle
        ? shuffledIndices(unseen.length).map((i) => unseen[i])
        : unseen;
      matching = [...shuffledReview, ...shuffledUnseen];
      title = `Tryb Egzaminator — Nieopanowane (${matching.length}/${allQuestions.length})`;
    } else if (scope === 'all') {
      matching = shuffle
        ? shuffledIndices(allQuestions.length).map((i) => allQuestions[i])
        : [...allQuestions];
      title = `Tryb Egzaminator — Wszystkie pytania (${matching.length})`;
    } else if (scope === 'review') {
      const rev = allQuestions.filter((q) => cardStatus[q.id] === 'review');
      matching = shuffle ? shuffledIndices(rev.length).map((i) => rev[i]) : rev;
      title = `Powtórka błędnych i trudnych (${matching.length})`;
    } else {
      const fav = allQuestions.filter((q) => !!favoriteCards[q.id]);
      matching = shuffle ? shuffledIndices(fav.length).map((i) => fav[i]) : fav;
      title = `Powtórka ulubionych ★ (${matching.length})`;
    }
    setActiveTestId(null);
    setDrillScope(scope);
    setDrillTitle(title);
    setDeckIds(matching.map((q) => q.id));
    setFcOptOrders(scope === 'continuous' || scope === 'all' ? buildShuffledOptOrders(matching) : {});
    setSessionStats({ right: 0, wrong: 0, requeued: 0 });
    setLastRequeued(false);
    setCardIdx(0);
    setPickedOpts([]);
    setFcChecked(false);
    setSwipeDir(null);
    setMode('flashcards');
  };

  const prepareShuffledExam = (testObj) => {
    const qs = testObj?.questions || [];
    setExamQOrder(shuffledIndices(qs.length));
    const optMap = {};
    for (const q of qs) {
      optMap[q.id] = shuffledIndices((q.options || []).length);
    }
    setExamOptOrders(optMap);
  };

  const openExamForTest = (testObj, autoStart = false) => {
    clearTimeout(swipeTimerRef.current);
    setActiveTestId(testObj.id);
    setExamSeqIdx(0);
    setExamAnswers({});
    setExamSubmitted(false);
    setSecondsLeft(EXAM_LIMIT_SEC);
    setElapsedSeconds(0);
    setTabLeaveCount(0);
    if (autoStart) {
      prepareShuffledExam(testObj);
      setExamStarted(true);
    } else {
      setExamQOrder([]);
      setExamOptOrders({});
      setExamStarted(false);
    }
    setMode('exam');
  };

  const startActiveExam = () => {
    if (!activeTest) return;
    prepareShuffledExam(activeTest);
    setExamSeqIdx(0);
    setExamAnswers({});
    setExamSubmitted(false);
    setSecondsLeft(EXAM_LIMIT_SEC);
    setElapsedSeconds(0);
    setTabLeaveCount(0);
    setExamStarted(true);
  };

  const backToList = () => {
    clearTimeout(swipeTimerRef.current);
    setSwipeDir(null);
    setMode('list');
  };

  const deckQuestions = useMemo(
    () => deckIds.map((id) => questionById.get(id)).filter(Boolean),
    [deckIds, questionById]
  );

  const safeIdx = deckQuestions.length === 0 ? 0 : Math.min(cardIdx, deckQuestions.length - 1);
  const currentQ = deckQuestions[safeIdx] || null;

  const getFcOptOrder = (q) => {
    if (!q) return [];
    const stored = fcOptOrders[q.id];
    if (Array.isArray(stored) && stored.length === (q.options?.length || 0)) {
      return stored;
    }
    return (q.options || []).map((_, idx) => idx);
  };

  const isContinuousDrill =
    drillScope === 'continuous' || drillScope === 'all' || drillScope === 'review';

  const triggerEnter = () => {
    clearTimeout(enterTimerRef.current);
    setEntering(true);
    enterTimerRef.current = setTimeout(() => setEntering(false), 220);
  };

  const toggleFlashcardOption = (origOptIdx) => {
    if (!currentQ || fcChecked || swipeDir) return;
    setPickedOpts((prev) =>
      prev.includes(origOptIdx)
        ? prev.filter((x) => x !== origOptIdx)
        : [...prev, origOptIdx].sort((a, b) => a - b)
    );
  };

  const checkFlashcardAnswer = () => {
    if (!currentQ || fcChecked || swipeDir || pickedOpts.length === 0) return;
    setFcChecked(true);
    const corrArr = normalizeCorrect(currentQ.correct);
    const isRight = arraysEqual(normalizeSelected(pickedOpts), corrArr);
    if (onSetCardStatus) {
      onSetCardStatus(currentQ.id, isRight ? 'known' : 'review');
    }
    setSessionStats((prev) => ({
      ...prev,
      right: prev.right + (isRight ? 1 : 0),
      wrong: prev.wrong + (isRight ? 0 : 1),
    }));
    setLastRequeued(!isRight && isContinuousDrill);
  };

  const advanceWithSwipe = (dir) => {
    if (!currentQ || swipeDir) return;
    const activeId = currentQ.id;
    const activeOptsLen = (currentQ.options || []).length;
    if (onSetCardStatus && (dir === 'known' || dir === 'review')) {
      onSetCardStatus(activeId, dir);
    }
    const shouldRequeue = dir === 'review' && isContinuousDrill;
    setSwipeDir(dir);
    clearTimeout(swipeTimerRef.current);
    swipeTimerRef.current = setTimeout(() => {
      setSwipeDir(null);
      setPickedOpts([]);
      setFcChecked(false);
      setLastRequeued(false);
      if (shouldRequeue) {
        setDeckIds((prev) => {
          const insertAt = Math.min(prev.length, safeIdx + 6);
          const next = [...prev];
          next.splice(insertAt, 0, activeId);
          return next;
        });
        setFcOptOrders((prev) => ({
          ...prev,
          [activeId]: shuffledIndices(activeOptsLen),
        }));
        setSessionStats((prev) => ({ ...prev, requeued: prev.requeued + 1 }));
        setCardIdx((i) => i + 1);
      } else if (safeIdx < deckQuestions.length - 1) {
        setCardIdx((i) => Math.min(i + 1, deckQuestions.length - 1));
      }
      triggerEnter();
    }, SWIPE_ANIM_MS);
  };

  const shuffleDeck = () => {
    const next = [...deckIds];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setDeckIds(next);
    if (isContinuousDrill) {
      setFcOptOrders(buildShuffledOptOrders(allQuestions));
    }
    setCardIdx(0);
    setPickedOpts([]);
    setFcChecked(false);
    setLastRequeued(false);
    setSwipeDir(null);
    triggerEnter();
  };

  const toggleExamOption = (qId, origOptIdx) => {
    if (examSubmitted) return;
    setExamAnswers((prev) => {
      const cur = normalizeSelected(prev[qId]);
      const next = cur.includes(origOptIdx)
        ? cur.filter((x) => x !== origOptIdx)
        : [...cur, origOptIdx].sort((a, b) => a - b);
      return { ...prev, [qId]: next };
    });
  };

  // Keyboard shortcuts in flashcards ABCD multi-select mode
  useEffect(() => {
    if (mode !== 'flashcards' || !currentQ) return undefined;
    const optOrder = getFcOptOrder(currentQ);
    const onKeyDown = (e) => {
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      if (!fcChecked) {
        let dispIdx = -1;
        if (key === 'a' || key === '1') dispIdx = 0;
        else if (key === 'b' || key === '2') dispIdx = 1;
        else if (key === 'c' || key === '3') dispIdx = 2;
        else if (key === 'd' || key === '4') dispIdx = 3;
        if (dispIdx >= 0 && dispIdx < optOrder.length) {
          toggleFlashcardOption(optOrder[dispIdx]);
        } else if ((e.code === 'Space' || e.key === 'Enter') && pickedOpts.length > 0) {
          e.preventDefault();
          checkFlashcardAnswer();
        }
      } else {
        const isExact = arraysEqual(normalizeSelected(pickedOpts), normalizeCorrect(currentQ.correct));
        if (e.code === 'Space' || e.key === 'Enter') {
          e.preventDefault();
          advanceWithSwipe(isExact ? 'known' : 'review');
        } else if (key === '1') {
          advanceWithSwipe('review');
        } else if (key === '2') {
          advanceWithSwipe('known');
        }
      }
      if (e.key === 'ArrowRight' && safeIdx < deckQuestions.length - 1 && !swipeDir) {
        setCardIdx((i) => i + 1);
        setPickedOpts([]);
        setFcChecked(false);
        setLastRequeued(false);
        triggerEnter();
      } else if (e.key === 'ArrowLeft' && safeIdx > 0 && !swipeDir) {
        setCardIdx((i) => i - 1);
        setPickedOpts([]);
        setFcChecked(false);
        setLastRequeued(false);
        triggerEnter();
      } else if (key === 'g' && onToggleFavoriteCard) {
        onToggleFavoriteCard(currentQ.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // Keyboard shortcuts in sequential Exam mode (A-D / 1-4 toggles checkbox)
  useEffect(() => {
    if (mode !== 'exam' || !examStarted || examSubmitted || !activeTest) return undefined;
    const currentExamQ = orderedExamQuestions[examSeqIdx];
    if (!currentExamQ) return undefined;
    const optOrder = getExamOptOrder(currentExamQ);
    const onKeyDown = (e) => {
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      let dispIdx = -1;
      if (key === 'a' || key === '1') dispIdx = 0;
      else if (key === 'b' || key === '2') dispIdx = 1;
      else if (key === 'c' || key === '3') dispIdx = 2;
      else if (key === 'd' || key === '4') dispIdx = 3;
      if (dispIdx >= 0 && dispIdx < optOrder.length) {
        toggleExamOption(currentExamQ.id, optOrder[dispIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, examStarted, examSubmitted, activeTest, orderedExamQuestions, examSeqIdx, examOptOrders]);

  const isQuestionCorrect = (q) => {
    const pickedArr = normalizeSelected(examAnswers[q.id]);
    const corrArr = normalizeCorrect(q.correct);
    return pickedArr.length > 0 && arraysEqual(pickedArr, corrArr);
  };

  const submitExam = () => {
    if (!activeTest || examSubmitted) return;
    let earned = 0;
    for (const q of activeTest.questions) {
      const ok = isQuestionCorrect(q);
      if (ok) earned += 1;
      if (onSetCardStatus) {
        onSetCardStatus(q.id, ok ? 'known' : 'review');
      }
    }
    setExamSubmitted(true);
    if (onSaveExamScore) {
      onSaveExamScore(activeTest.id, earned);
    }
  };

  if (loadError) {
    return (
      <div className="note-section" style={{ textAlign: 'center', padding: 36 }}>
        <h3>Błąd ładowania bazy testów</h3>
        <p style={{ color: 'var(--text-muted)' }}>{loadError}</p>
      </div>
    );
  }

  if (!loadedTests) {
    return (
      <div className="note-section" style={{ textAlign: 'center', padding: 48 }}>
        <Layers size={30} style={{ color: 'var(--accent)', marginBottom: 10 }} />
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>
          Ładowanie bazy 50 testów (1000 pytań wielokrotnego wyboru)...
        </p>
      </div>
    );
  }

  // ==================== MODE 2: INTERACTIVE MULTI-SELECT FLASHCARDS / CONTINUOUS EGZAMINATOR ====================
  if (mode === 'flashcards') {
    const remainingUnmasteredCount = Math.max(0, stats.totalQuestions - stats.known);

    if (deckQuestions.length === 0) {
      return (
        <div className="note-section" style={{ textAlign: 'center', padding: '42px 24px' }}>
          <CheckCircle2 size={36} style={{ color: 'var(--success)', marginBottom: 10 }} />
          <h3 style={{ margin: '0 0 8px' }}>
            {drillScope === 'favorites'
              ? 'Brak ulubionych pytań w bazie 1000 pytań'
              : drillScope === 'continuous'
                ? 'Wszystkie 1000 pytań masz już opanowane!'
                : 'Brak pytań do powtórki!'}
          </h3>
          <p style={{ color: 'var(--text-muted)', margin: '0 0 18px' }}>
            {drillScope === 'favorites'
              ? 'Kliknij gwiazdkę ★ przy dowolnym pytaniu z 50 testów, aby dodać je do ulubionych.'
              : drillScope === 'continuous'
                ? 'Każde z 1000 pytań ma status „Umiem”. Możesz uruchomić losową powtórkę z całej puli 1000 pytań.'
                : 'Wszystkie przerobione pytania są oznaczone jako opanowane.'}
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            {drillScope !== 'all' && stats.totalQuestions > 0 && (
              <button
                type="button"
                className="primary-btn"
                onClick={() => openCustomDrill('all')}
              >
                <Play size={16} />
                Ćwicz wszystkie {stats.totalQuestions} pytań (losowo)
              </button>
            )}
            <button type="button" className="secondary-btn" onClick={backToList}>
              <ArrowLeft size={16} />
              Wróć do listy 50 testów
            </button>
          </div>
        </div>
      );
    }

    const isFav = !!favoriteCards[currentQ.id];
    const currentStatus = cardStatus[currentQ.id];
    const optOrder = getFcOptOrder(currentQ);
    const corrArr = normalizeCorrect(currentQ.correct);
    const pickedNorm = normalizeSelected(pickedOpts);
    const isCorrect = fcChecked && arraysEqual(pickedNorm, corrArr);
    const corrLetters = optOrder
      .map((origIdx, dispIdx) => (corrArr.includes(origIdx) ? String.fromCharCode(65 + dispIdx) : null))
      .filter(Boolean)
      .join(', ');
    const shellClass = [
      'fc-card-shell owow-bank-card-shell',
      swipeDir === 'known' ? 'swiping-known' : '',
      swipeDir === 'review' ? 'swiping-review' : '',
      entering ? 'entering' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const uniqueDeckIds = [...new Set(deckIds)];
    const uniqueDeckQs = uniqueDeckIds.map((id) => questionById.get(id)).filter(Boolean);
    const deckDoneCount = uniqueDeckQs.filter(
      (q) => cardStatus[q.id] === 'known' || cardStatus[q.id] === 'review'
    ).length;
    const deckKnownCount = uniqueDeckQs.filter((q) => cardStatus[q.id] === 'known').length;
    const deckReviewCount = uniqueDeckQs.filter((q) => cardStatus[q.id] === 'review').length;

    const windowSize = 30;
    const winStart =
      deckQuestions.length <= 60
        ? 0
        : Math.max(0, Math.min(safeIdx - 8, deckQuestions.length - windowSize));
    const winEnd =
      deckQuestions.length <= 60
        ? deckQuestions.length
        : Math.min(deckQuestions.length, winStart + windowSize);
    const visibleChips = deckQuestions.slice(winStart, winEnd);

    return (
      <div className="owow-exam-layout">
        <div className="owow-bank-drill owow-exam-main">
          <div className="fc-toolbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="pill-btn" onClick={backToList}>
                <ArrowLeft size={14} />
                Lista 50 testów
              </button>
              <strong style={{ fontSize: '0.95rem' }}>{drillTitle}</strong>
              <span className="fc-counter">
                Karta {safeIdx + 1} / {deckQuestions.length}
              </span>
            </div>
            <div className="fc-filter-group">
              {!activeTest && (
                <>
                  <button
                    type="button"
                    className={`pill-btn ${drillScope === 'continuous' ? 'active' : ''}`}
                    onClick={() => openCustomDrill('continuous')}
                  >
                    Nieopanowane ({remainingUnmasteredCount})
                  </button>
                  <button
                    type="button"
                    className={`pill-btn ${drillScope === 'review' ? 'active' : ''}`}
                    onClick={() => openCustomDrill('review')}
                  >
                    Do powtórki ({stats.review})
                  </button>
                  <button
                    type="button"
                    className={`pill-btn ${drillScope === 'all' ? 'active' : ''}`}
                    onClick={() => openCustomDrill('all')}
                  >
                    Wszystkie ({stats.totalQuestions})
                  </button>
                </>
              )}
              <button type="button" className="pill-btn" onClick={shuffleDeck}>
                <Shuffle size={14} />
                Wymieszaj
              </button>
              {activeTest && (
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => openExamForTest(activeTest)}
                >
                  <Clock size={14} />
                  Przełącz na Egzamin 20 min
                </button>
              )}
            </div>
          </div>

          <div className="owow-bank-stage">
            <div className={shellClass}>
              {swipeDir && (
                <div className={`fc-swipe-stamp ${swipeDir}`} aria-hidden="true">
                  {swipeDir === 'known' ? (
                    <>
                      <CheckCircle2 size={18} />
                      <span>UMIEM</span>
                    </>
                  ) : (
                    <>
                      <XCircle size={18} />
                      <span>DO POWTÓRKI</span>
                    </>
                  )}
                </div>
              )}

              <div className="owow-bank-card">
                <div className="fc-face-top" style={{ marginBottom: 14 }}>
                  <span className="fc-face-label">
                    {fcChecked
                      ? `${currentQ.category || 'OWoW I etap'} • ${currentQ.id.toUpperCase()}`
                      : isContinuousDrill
                        ? `TRYB EGZAMINATOR • ${currentQ.id.toUpperCase()}`
                        : `${currentQ.category || 'OWoW I etap'} • ${currentQ.id.toUpperCase()}`}
                  </span>
                  <div className="fc-face-top-right">
                    {onToggleFavoriteCard && (
                      <button
                        type="button"
                        className={`fc-fav-btn ${isFav ? 'is-favorite' : ''}`}
                        onClick={() => onToggleFavoriteCard(currentQ.id)}
                        aria-pressed={isFav}
                        title="Dodaj / usuń z ulubionych [G]"
                      >
                        <Star size={14} fill={isFav ? 'currentColor' : 'none'} />
                        <span>{isFav ? 'Ulubiona' : 'Do ulubionych'}</span>
                      </button>
                    )}
                    {currentStatus && (
                      <span className={`owow-status-pill ${currentStatus}`}>
                        {currentStatus === 'known' ? 'Umiem' : 'Do powtórki'}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="owow-bank-q">
                  <MathText text={currentQ.q} />
                </h3>

                <div
                  className="exam-mcq-options"
                  role="group"
                  aria-label="Odpowiedzi wielokrotnego wyboru"
                >
                  {optOrder.map((origIdx, dispIdx) => {
                    const opt = currentQ.options[origIdx];
                    const letter = String.fromCharCode(65 + dispIdx);
                    const isPicked = pickedNorm.includes(origIdx);
                    const isTrue = corrArr.includes(origIdx);
                    const isOptCorrect = fcChecked && isTrue && isPicked;
                    const isOptMissed = fcChecked && isTrue && !isPicked;
                    const isOptWrong = fcChecked && !isTrue && isPicked;
                    return (
                      <button
                        key={dispIdx}
                        type="button"
                        disabled={fcChecked}
                        aria-pressed={isPicked}
                        className={`exam-mcq-opt ${isPicked && !fcChecked ? 'selected' : ''} ${
                          isOptCorrect ? 'correct' : ''
                        } ${isOptMissed ? 'missed' : ''} ${isOptWrong ? 'wrong' : ''}`}
                        onClick={() => toggleFlashcardOption(origIdx)}
                      >
                        <span className="exam-mcq-check" aria-hidden="true">
                          {isPicked ? '✓' : isOptMissed ? '!' : ''}
                        </span>
                        <span className="exam-mcq-letter">{letter}</span>
                        <span style={{ flex: 1, textAlign: 'left' }}>
                          <MathText text={opt} />
                        </span>
                        {isOptCorrect && <span className="exam-mcq-tag ok">Poprawna ✓</span>}
                        {isOptMissed && <span className="exam-mcq-tag missed">Pominięta poprawna</span>}
                        {isOptWrong && <span className="exam-mcq-tag wrong">Błędna ✗</span>}
                      </button>
                    );
                  })}
                </div>

                {!fcChecked ? (
                  <div className="footer-actions" style={{ marginTop: 16 }}>
                    <span className="fc-hint" style={{ margin: 0 }}>
                      Wielokrotny wybór (1–4 poprawne) • Zaznaczono: {pickedNorm.length} (A–D / 1–4, Spacja = sprawdź)
                    </span>
                    <button
                      type="button"
                      className="primary-btn"
                      disabled={pickedNorm.length === 0}
                      style={pickedNorm.length === 0 ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
                      onClick={checkFlashcardAnswer}
                    >
                      Sprawdź odpowiedź
                    </button>
                  </div>
                ) : (
                  <div className={`quiz-explain ${isCorrect ? 'ok' : 'bad'}`} style={{ marginTop: 16 }}>
                    <strong>
                      {isCorrect
                        ? `✓ Świetnie! +1 pkt (dokładny komplet: ${corrLetters}) — oznaczone jako „Umiem”.`
                        : `✗ 0 pkt (brak punktacji częściowej) — ${corrArr.length > 1 ? 'poprawne odpowiedzi to' : 'poprawna odpowiedź to'} ${corrLetters}.`}
                    </strong>
                    {lastRequeued && (
                      <div style={{ marginTop: 5, fontSize: '0.84rem', fontWeight: 600 }}>
                        ↺ Dodano do powtórki — to pytanie wróci automatycznie za kilka kart (w nowej kolejności A–D).
                      </div>
                    )}
                    <p style={{ margin: '6px 0 0' }}>
                      <MathText text={currentQ.explanation} />
                    </p>
                    <div className="footer-actions" style={{ marginTop: 12 }}>
                      <span className="fc-hint" style={{ margin: 0 }}>
                        Spacja / Enter = następna karta • 1 = Do powtórki • 2 = Umiem
                      </span>
                      <button
                        type="button"
                        className="primary-btn"
                        disabled={!!swipeDir}
                        onClick={() => advanceWithSwipe(isCorrect ? 'known' : 'review')}
                      >
                        {isCorrect ? 'Umiem → Następne pytanie' : 'Do powtórki → Następne pytanie'}
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="fc-controls" style={{ margin: '0 auto' }}>
            <button
              type="button"
              className="nav-arrow-btn"
              disabled={safeIdx === 0 || !!swipeDir}
              onClick={() => {
                setCardIdx((i) => Math.max(0, i - 1));
                setPickedOpts([]);
                setFcChecked(false);
                setLastRequeued(false);
                triggerEnter();
              }}
              aria-label="Poprzednie pytanie"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              className={`rate-btn review ${currentStatus === 'review' ? 'selected' : ''}`}
              disabled={!!swipeDir}
              onClick={() => advanceWithSwipe('review')}
            >
              <XCircle size={17} />
              Do powtórki
            </button>

            <button
              type="button"
              className={`rate-btn known ${currentStatus === 'known' ? 'selected' : ''}`}
              disabled={!!swipeDir}
              onClick={() => advanceWithSwipe('known')}
            >
              <CheckCircle2 size={17} />
              Umiem {safeIdx < deckQuestions.length - 1 ? '→ Dalej' : ''}
            </button>

            <button
              type="button"
              className="nav-arrow-btn"
              disabled={safeIdx >= deckQuestions.length - 1 || !!swipeDir}
              onClick={() => {
                setCardIdx((i) => Math.min(deckQuestions.length - 1, i + 1));
                setPickedOpts([]);
                setFcChecked(false);
                setLastRequeued(false);
                triggerEnter();
              }}
              aria-label="Następne pytanie"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <aside className="owow-exam-sidebar" aria-label="Postęp fiszek ABCD">
          <div className="owow-sidebar-head">
            <span className="owow-sidebar-title">
              {isContinuousDrill ? 'Opanowano w banku' : 'Wypełniono'}
            </span>
            <span className="owow-sidebar-count">
              {isContinuousDrill
                ? `${stats.known} / ${stats.totalQuestions}`
                : `${deckDoneCount} / ${uniqueDeckQs.length}`}
            </span>
          </div>
          <div className="owow-sidebar-progress-track">
            <div
              className="owow-sidebar-progress-fill"
              style={{
                width: `${
                  isContinuousDrill
                    ? stats.totalQuestions
                      ? Math.round((stats.known / stats.totalQuestions) * 100)
                      : 0
                    : uniqueDeckQs.length
                      ? Math.round((deckDoneCount / uniqueDeckQs.length) * 100)
                      : 0
                }%`,
              }}
            />
          </div>
          <div className="owow-sidebar-stats">
            <span style={{ color: 'var(--success)' }}>
              ✓ Umiem: {isContinuousDrill ? stats.known : deckKnownCount}
            </span>
            <span style={{ color: 'var(--danger)' }}>
              ↺ Powtórka: {isContinuousDrill ? stats.review : deckReviewCount}
            </span>
          </div>
          {isContinuousDrill && (sessionStats.right > 0 || sessionStats.wrong > 0) && (
            <div className="owow-sidebar-session">
              <span>Ta sesja:</span>
              <strong style={{ color: 'var(--success)' }}>+{sessionStats.right}</strong>
              <span>/</span>
              <strong style={{ color: 'var(--danger)' }}>{sessionStats.wrong} bł.</strong>
              {sessionStats.requeued > 0 && (
                <span>• ↺ w kolejce: {sessionStats.requeued}</span>
              )}
            </div>
          )}
          <div className="owow-q-grid">
            {visibleChips.map((dq, relIdx) => {
              const idx = winStart + relIdx;
              const st = cardStatus[dq.id];
              const cls = [
                'owow-q-chip',
                idx === safeIdx ? 'current' : '',
                st === 'known' ? 'correct' : st === 'review' ? 'wrong' : '',
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <button
                  key={`${dq.id}-${idx}`}
                  type="button"
                  className={cls}
                  onClick={() => {
                    setCardIdx(idx);
                    setPickedOpts([]);
                    setFcChecked(false);
                    setLastRequeued(false);
                    triggerEnter();
                  }}
                  title={`Karta ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          {deckQuestions.length > 60 && (
            <div className="owow-sidebar-note">
              Okno kart {winStart + 1}–{winEnd} z {deckQuestions.length}. Błędne pytania wracają automatycznie po 5–6 kartach.
            </div>
          )}
        </aside>
      </div>
    );
  }

  // ==================== MODE 3: TIMED 20-MINUTE STAGE 1 EGZAMINATOR SIMULATION ====================
  if (mode === 'exam' && activeTest) {
    const totalQuestionsInTest = orderedExamQuestions.length;
    const answeredCount = orderedExamQuestions.filter(
      (q) => normalizeSelected(examAnswers[q.id]).length > 0
    ).length;
    const savedBest = examScores[activeTest.id];
    const nextTest = tests.find((t) => t.number === activeTest.number + 1) || null;
    const safeExamIdx = Math.min(examSeqIdx, Math.max(0, totalQuestionsInTest - 1));

    if (!examStarted) {
      return (
        <div className="exam-intro-card">
          <div style={{ marginBottom: 14 }}>
            <button type="button" className="pill-btn" onClick={backToList}>
              <ArrowLeft size={14} />
              Wróć do 50 testów
            </button>
          </div>
          <div className="exam-intro-badge">SYMULATOR I ETAPU OWoW • MODUŁ EGZAMINATOR • 20 MIN</div>
          <h2>{activeTest.title}</h2>
          <p>
            Pełna symulacja eliminacji szkolnych (I stopnia) OWoW 2026/2027 na platformie PZSWiR:
            <strong> 20 losowo ułożonych pytań wielokrotnego wyboru</strong> (Regulamin, PWP i B. Orłowski).
          </p>
          <div className="callout callout-cobalt" style={{ marginBottom: 16, textAlign: 'left' }}>
            <div className="callout-title">Zasady realnego I etapu OWoW (§ 4 ust. 1 Regulaminu)</div>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.88rem', lineHeight: 1.5 }}>
              <li><strong>Wielokrotny wybór (checkboxy ☐):</strong> w każdym pytaniu prawdziwa może być <strong>1, 2, 3 lub wszystkie 4 odpowiedzi</strong> — bez podpowiadania liczby.</li>
              <li><strong>Punktacja 0 lub 1 pkt (bez punktacji częściowej):</strong> punkt otrzymujesz wyłącznie za dokładny komplet poprawnych opcji.</li>
              <li><strong>Jedno pytanie naraz, brak możliwości cofania się:</strong> po zatwierdzeniu i przejściu dalej nie wrócisz do wcześniejszego pytania.</li>
              <li><strong>Brak podpowiedzi i losowanie kolejności:</strong> w trakcie testu ukryte są nazwy działów; pytania i odpowiedzi A–D losują się przy każdym podejściu.</li>
              <li><strong>Limit 20:00 i czas jako dogrywka (§ 4 ust. 1.6):</strong> przy równej liczbie punktów o awansie decyduje krótszy czas wypełnienia.</li>
            </ul>
          </div>
          {savedBest !== undefined && (
            <div className="callout callout-emerald" style={{ marginBottom: 16 }}>
              <div className="callout-title">Twój najlepszy wynik w tym teście</div>
              <p style={{ margin: 0 }}>
                <strong>{savedBest}/20 pkt</strong> ({Math.round((savedBest / 20) * 100)}%)
              </p>
            </div>
          )}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="primary-btn"
              onClick={startActiveExam}
            >
              <Play size={16} />
              Rozpocznij symulację I etapu (20 min)
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => openFlashcardsForTest(activeTest)}
            >
              <Layers size={16} />
              Zamiast tego: Fiszki ABCD
            </button>
          </div>
        </div>
      );
    }

    const earned = examSubmitted
      ? orderedExamQuestions.reduce((acc, q) => acc + (isQuestionCorrect(q) ? 1 : 0), 0)
      : 0;
    const wrongInThisTest = examSubmitted
      ? orderedExamQuestions.filter((q) => !isQuestionCorrect(q))
      : [];

    const visibleQuestions = examSubmitted
      ? orderedExamQuestions.map((q, idx) => ({ q, idx }))
      : [{ q: orderedExamQuestions[safeExamIdx], idx: safeExamIdx }].filter((item) => item.q);

    return (
      <div className="owow-exam-layout">
        <div className="exam-tasks-stack owow-exam-main">
          <div className="exam-timer-bar">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <button type="button" className="pill-btn" onClick={backToList}>
                  <ArrowLeft size={13} />
                  50 testów
                </button>
                <strong>{activeTest.title}</strong>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {examSubmitted
                  ? `Zakończono • Wypełniono ${answeredCount}/${totalQuestionsInTest} • Wynik: ${earned}/${totalQuestionsInTest} pkt`
                  : `Pytanie ${safeExamIdx + 1} z ${totalQuestionsInTest} • Wielokrotny wybór (☐), brak cofania`}
              </div>
            </div>
            <div className={`exam-timer-pill ${secondsLeft < 180 && !examSubmitted ? 'urgent' : ''}`}>
              <Clock size={16} />
              <span>
                {examSubmitted ? `Czas: ${formatTimer(elapsedSeconds)}` : formatTimer(secondsLeft)}
              </span>
            </div>
          </div>

          {!examSubmitted && tabLeaveCount > 0 && (
            <div className="owow-tab-warning" role="status">
              <AlertTriangle size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
              <strong>Wykryto opuszczenie karty testu ({tabLeaveCount}×).</strong> Na I etapie OWoW
              (§ 4 Regulaminu) obowiązuje bezwzględny zakaz korzystania z materiałów pomocowych i innych kart.
            </div>
          )}

          {!examSubmitted && (
            <div className="callout callout-cobalt">
              <div className="callout-title">
                Pytanie {safeExamIdx + 1} z {totalQuestionsInTest} • Wielokrotny wybór (1 lub więcej poprawnych) • Brak powrotu
              </div>
              <p style={{ margin: 0 }}>
                Zaznacz wszystkie poprawne odpowiedzi (0/1 pkt — brak punktacji częściowej). Po
                kliknięciu przejścia dalej nie wrócisz do poprzedniego pytania.
              </p>
            </div>
          )}

          {examSubmitted && (
            <div className="callout callout-emerald">
              <div className="callout-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Trophy size={16} />
                Wynik: {earned}/20 pkt ({Math.round((earned / 20) * 100)}%) • Czas:{' '}
                {formatTimer(elapsedSeconds)} ({Math.round(elapsedSeconds / Math.max(1, totalQuestionsInTest))} s/pyt.)
              </div>
              <p style={{ margin: '6px 0 12px' }}>
                {earned >= 17
                  ? 'Poziom awansu na II etap! Świetna precyzja w pytaniach wielokrotnego wyboru.'
                  : earned >= PASS_THRESHOLD
                    ? 'Test zaliczony (≥75%). Przejrzyj poniżej pominięte lub błędnie zaznaczone odpowiedzi.'
                    : 'Błędne pytania zostały dodane do puli „Do powtórki” — przerób je jako Fiszki ABCD!'}
                {tabLeaveCount > 0 && ` (Opuszczenia okna testu: ${tabLeaveCount}×).`}
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {wrongInThisTest.length > 0 && (
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => {
                      setDrillScope('test');
                      setDrillTitle(`${activeTest.title} — Błędne (${wrongInThisTest.length})`);
                      setDeckIds(wrongInThisTest.map((q) => q.id));
                      setCardIdx(0);
                      setPickedOpts([]);
                      setFcChecked(false);
                      setMode('flashcards');
                    }}
                  >
                    <RotateCcw size={15} />
                    Przerób błędne z tego testu ({wrongInThisTest.length})
                  </button>
                )}
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => openExamForTest(activeTest, true)}
                >
                  <RotateCcw size={15} />
                  Rozwiąż jeszcze raz (nowe losowanie)
                </button>
                {nextTest && (
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => openExamForTest(nextTest)}
                  >
                    Następny: {nextTest.title}
                    <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </div>
          )}

          {visibleQuestions.map(({ q, idx }) => {
            const optOrder = getExamOptOrder(q);
            const pickedOrig = normalizeSelected(examAnswers[q.id]);
            const corrOrig = normalizeCorrect(q.correct);
            const ok = examSubmitted && pickedOrig.length > 0 && arraysEqual(pickedOrig, corrOrig);
            const isFav = !!favoriteCards[q.id];
            const isLast = idx === totalQuestionsInTest - 1;
            const correctDispLetters = optOrder
              .map((origIdx, dispIdx) => (corrOrig.includes(origIdx) ? String.fromCharCode(65 + dispIdx) : null))
              .filter(Boolean);
            const selectedDispLetters = optOrder
              .map((origIdx, dispIdx) => (pickedOrig.includes(origIdx) ? String.fromCharCode(65 + dispIdx) : null))
              .filter(Boolean);

            return (
              <article
                key={q.id}
                id={`owow-ex-q-${idx}`}
                className={`exam-task-card ${examSubmitted ? (ok ? 'solved' : 'exam-wrong') : ''}`}
              >
                <div className="exam-task-head">
                  <div className="exam-task-meta">
                    <span className="note-badge">Pytanie {idx + 1} / 20</span>
                    {examSubmitted && <span className="fc-category-badge">{q.category}</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {examSubmitted && onToggleFavoriteCard && (
                      <button
                        type="button"
                        className={`fc-fav-btn ${isFav ? 'is-favorite' : ''}`}
                        onClick={() => onToggleFavoriteCard(q.id)}
                        aria-pressed={isFav}
                      >
                        <Star size={13} fill={isFav ? 'currentColor' : 'none'} />
                        <span>{isFav ? 'Ulubiona' : 'Gwiazdka'}</span>
                      </button>
                    )}
                    {examSubmitted && (
                      <span className={`task-feedback ${ok ? 'ok' : 'wrong'}`} style={{ marginTop: 0 }}>
                        {ok ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                        {ok ? '+1 pkt' : '0 pkt'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="exam-task-body" style={{ fontWeight: 600, marginBottom: 12 }}>
                  <MathText text={q.q} />
                </div>

                <div
                  className="exam-mcq-options"
                  role="group"
                  aria-label={`Odpowiedzi wielokrotnego wyboru do pytania ${idx + 1}`}
                >
                  {optOrder.map((origIdx, dispIdx) => {
                    const opt = q.options[origIdx];
                    const isSel = pickedOrig.includes(origIdx);
                    const isTrue = corrOrig.includes(origIdx);
                    const isOptCorrect = examSubmitted && isTrue && isSel;
                    const isOptMissed = examSubmitted && isTrue && !isSel;
                    const isOptWrong = examSubmitted && !isTrue && isSel;
                    const letter = String.fromCharCode(65 + dispIdx);
                    return (
                      <button
                        key={dispIdx}
                        type="button"
                        disabled={examSubmitted}
                        aria-pressed={isSel}
                        className={`exam-mcq-opt ${isSel && !examSubmitted ? 'selected' : ''} ${
                          isOptCorrect ? 'correct' : ''
                        } ${isOptMissed ? 'missed' : ''} ${isOptWrong ? 'wrong' : ''}`}
                        onClick={() => toggleExamOption(q.id, origIdx)}
                      >
                        <span className="exam-mcq-check" aria-hidden="true">
                          {isSel ? '✓' : isOptMissed ? '!' : ''}
                        </span>
                        <span className="exam-mcq-letter">{letter}</span>
                        <span style={{ flex: 1, textAlign: 'left' }}>
                          <MathText text={opt} />
                        </span>
                        {isOptCorrect && <span className="exam-mcq-tag ok">Poprawna ✓</span>}
                        {isOptMissed && <span className="exam-mcq-tag missed">Pominięta poprawna</span>}
                        {isOptWrong && <span className="exam-mcq-tag wrong">Błędna ✗</span>}
                      </button>
                    );
                  })}
                </div>

                {!examSubmitted && (
                  <div className="footer-actions" style={{ marginTop: 18 }}>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      {selectedDispLetters.length > 0
                        ? `Zaznaczono: ${selectedDispLetters.join(', ')} • Skróty A–D lub 1–4`
                        : 'Zaznacz jedną lub więcej odpowiedzi (A–D / 1–4)'}
                    </span>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {!isLast ? (
                        <>
                          {pickedOrig.length === 0 && (
                            <button
                              type="button"
                              className="secondary-btn"
                              onClick={() =>
                                setExamSeqIdx((prev) => Math.min(totalQuestionsInTest - 1, prev + 1))
                              }
                            >
                              Pomiń pytanie
                              <ArrowRight size={15} />
                            </button>
                          )}
                          <button
                            type="button"
                            className="primary-btn"
                            disabled={pickedOrig.length === 0}
                            style={pickedOrig.length === 0 ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
                            onClick={() =>
                              setExamSeqIdx((prev) => Math.min(totalQuestionsInTest - 1, prev + 1))
                            }
                          >
                            Zatwierdź i następne pytanie
                            <ArrowRight size={15} />
                          </button>
                        </>
                      ) : (
                        <button type="button" className="primary-btn" onClick={submitExam}>
                          Zakończ i sprawdź test ({answeredCount}/20)
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {examSubmitted && (
                  <div className={`quiz-explain ${ok ? 'ok' : 'bad'}`} style={{ marginTop: 12 }}>
                    <strong>
                      {correctDispLetters.length > 1 ? 'Poprawne odpowiedzi:' : 'Poprawna odpowiedź:'}{' '}
                      {correctDispLetters.join(', ')}
                    </strong>
                    <p style={{ margin: '5px 0 0' }}>
                      <MathText text={q.explanation} />
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <aside className="owow-exam-sidebar" aria-label="Postęp wypełnienia testu">
          <div className="owow-sidebar-head">
            <span className="owow-sidebar-title">
              {examSubmitted ? 'Wynik testu' : 'Wypełniono'}
            </span>
            <span className="owow-sidebar-count">
              {examSubmitted
                ? `${earned} / ${totalQuestionsInTest} pkt`
                : `${answeredCount} / ${totalQuestionsInTest}`}
            </span>
          </div>

          <div className="owow-sidebar-progress-track">
            <div
              className="owow-sidebar-progress-fill"
              style={{
                width: `${Math.round(
                  ((examSubmitted ? earned : answeredCount) / Math.max(1, totalQuestionsInTest)) * 100
                )}%`,
              }}
            />
          </div>

          <div className="owow-sidebar-stats">
            <span>
              Wypełniono: {answeredCount}/{totalQuestionsInTest}
            </span>
            {!examSubmitted ? (
              <span>Pozostało: {Math.max(0, totalQuestionsInTest - safeExamIdx - 1)}</span>
            ) : (
              <span style={{ color: 'var(--success)' }}>
                {Math.round((earned / Math.max(1, totalQuestionsInTest)) * 100)}%
              </span>
            )}
          </div>

          <div className="owow-q-grid">
            {orderedExamQuestions.map((qItem, idx) => {
              const hasAns = normalizeSelected(examAnswers[qItem.id]).length > 0;
              const isPast = idx < safeExamIdx;
              const isCur = !examSubmitted && idx === safeExamIdx;
              if (examSubmitted) {
                const qOk = isQuestionCorrect(qItem);
                return (
                  <button
                    key={qItem.id}
                    type="button"
                    className={`owow-q-chip ${qOk ? 'correct' : 'wrong'}`}
                    onClick={() => {
                      document
                        .getElementById(`owow-ex-q-${idx}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    title={`Przejdź do pytania ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                );
              }
              const chipCls = [
                'owow-q-chip',
                isCur ? 'current' : '',
                hasAns ? 'answered' : isPast ? 'skipped' : '',
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <span
                  key={qItem.id}
                  className={chipCls}
                  title={
                    isCur
                      ? `Pytanie ${idx + 1} (aktualne)`
                      : isPast
                        ? hasAns
                          ? `Pytanie ${idx + 1}: wypełnione (zablokowane)`
                          : `Pytanie ${idx + 1}: pominięte (zablokowane)`
                        : `Pytanie ${idx + 1}: oczekuje`
                  }
                >
                  {idx + 1}
                </span>
              );
            })}
          </div>

          <div className="owow-sidebar-note">
            {examSubmitted
              ? 'Kliknij numer pytania, aby przejść bezpośrednio do jego wyjaśnienia.'
              : 'Wielokrotny wybór (☐), 0/1 pkt, brak powrotu — symulacja EGZAMINATORA I etapu OWoW.'}
          </div>
        </aside>
      </div>
    );
  }

  // ==================== MODE 1: 50-TEST GRID DASHBOARD ====================
  const filteredTests = tests.filter((t) => {
    const score = examScores[t.id];
    const passed = score !== undefined && score >= PASS_THRESHOLD;
    if (listFilter === 'passed') return passed;
    if (listFilter === 'todo') return !passed;
    return true;
  });

  const nextUnfinished =
    tests.find((t) => (examScores[t.id] ?? -1) < PASS_THRESHOLD) || tests[0];

  return (
    <div className="owow-bank-dashboard">
      <div className="owow-bank-stats-grid">
        <div className="owow-bank-stat-box">
          <span className="owow-bank-stat-label">Zaliczone testy (≥15/20)</span>
          <strong className="owow-bank-stat-value">
            {stats.passedTests} / {tests.length}
          </strong>
        </div>
        <div className="owow-bank-stat-box">
          <span className="owow-bank-stat-label">Opanowane pytania</span>
          <strong className="owow-bank-stat-value" style={{ color: 'var(--success)' }}>
            {stats.known} / {stats.totalQuestions}
          </strong>
        </div>
        <div className="owow-bank-stat-box">
          <span className="owow-bank-stat-label">Do powtórki (błędne)</span>
          <strong className="owow-bank-stat-value" style={{ color: 'var(--danger)' }}>
            {stats.review}
          </strong>
        </div>
        <div className="owow-bank-stat-box">
          <span className="owow-bank-stat-label">Ulubione ★</span>
          <strong className="owow-bank-stat-value" style={{ color: 'var(--accent)' }}>
            {stats.favorites}
          </strong>
        </div>
      </div>

      <section className="owow-continuous-banner" aria-label="Tryb Egzaminator — trening ciągły 1000 pytań">
        <div className="owow-continuous-copy">
          <div className="owow-continuous-eyebrow">TRYB EGZAMINATOR • FISZKI ABCD BEZ PODZIAŁU NA TESTY</div>
          <h3 className="owow-continuous-title">
            Przerabiaj wszystkie {stats.totalQuestions} pytań jednym ciągiem
          </h3>
          <p className="owow-continuous-desc">
            Zaznaczasz odpowiedzi jak na I etapie (wielokrotny wybór 0/1 pkt). Poprawna odpowiedź trafia do „Umiem”, a błędna automatycznie idzie do „Do powtórki” i wraca za kilka kart z przetasowanymi opcjami — nie musisz przechodzić między 50 testami.
          </p>
        </div>
        <div className="owow-continuous-actions">
          <button
            type="button"
            className="primary-btn"
            onClick={() =>
              openCustomDrill(stats.known < stats.totalQuestions ? 'continuous' : 'all')
            }
          >
            <Layers size={16} />
            {stats.known < stats.totalQuestions
              ? `Start: Nieopanowane (${stats.totalQuestions - stats.known} / ${stats.totalQuestions})`
              : `Ćwicz wszystkie ${stats.totalQuestions} pytań (losowo)`}
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => openCustomDrill('all')}
          >
            <Shuffle size={15} />
            Wszystkie {stats.totalQuestions} (losowo)
          </button>
        </div>
      </section>

      <div className="owow-bank-actions-bar">
        {nextUnfinished && (
          <button
            type="button"
            className="secondary-btn"
            onClick={() => openExamForTest(nextUnfinished)}
          >
            <Clock size={16} />
            Symulacja I etapu: {nextUnfinished.title} (20 min)
          </button>
        )}
        <button
          type="button"
          className="secondary-btn"
          onClick={() => openCustomDrill('review')}
        >
          <RotateCcw size={15} />
          Powtórka błędnych ({stats.review})
        </button>
        <button
          type="button"
          className="secondary-btn"
          onClick={() => openCustomDrill('favorites')}
        >
          <Star size={15} />
          Powtórka ulubionych ★ ({stats.favorites})
        </button>
      </div>

      <div className="fc-toolbar" style={{ marginTop: 4 }}>
        <div className="fc-filter-group">
          <button
            type="button"
            className={`pill-btn ${listFilter === 'all' ? 'active' : ''}`}
            onClick={() => setListFilter('all')}
          >
            Wszystkie ({tests.length})
          </button>
          <button
            type="button"
            className={`pill-btn ${listFilter === 'todo' ? 'active' : ''}`}
            onClick={() => setListFilter('todo')}
          >
            Do zaliczenia ({tests.length - stats.passedTests})
          </button>
          <button
            type="button"
            className={`pill-btn ${listFilter === 'passed' ? 'active' : ''}`}
            onClick={() => setListFilter('passed')}
          >
            Zaliczone ({stats.passedTests})
          </button>
        </div>
        <span className="fc-counter">
          Każdy test: 20 pytań wielokrotnego wyboru (☐ 0/1 pkt, 1 pytanie naraz, 20 min)
        </span>
      </div>

      <div className="owow-bank-grid">
        {filteredTests.map((t) => {
          const score = examScores[t.id];
          const passed = score !== undefined && score >= PASS_THRESHOLD;
          const knownInTest = t.questions.filter((q) => cardStatus[q.id] === 'known').length;
          const reviewInTest = t.questions.filter((q) => cardStatus[q.id] === 'review').length;
          return (
            <article
              key={t.id}
              className={`owow-bank-test-card ${passed ? 'passed' : ''}`}
            >
              <div className="owow-bank-test-head">
                <strong>{t.title}</strong>
                {score !== undefined ? (
                  <span className={`owow-score-pill ${passed ? 'ok' : 'warn'}`}>
                    {score}/20 pkt
                  </span>
                ) : (
                  <span className="owow-score-pill">20 pytań</span>
                )}
              </div>
              <div className="owow-bank-test-meta">
                <span>Wypełniono {knownInTest + reviewInTest}/20</span>
                <span>✓ {knownInTest}</span>
                {reviewInTest > 0 && (
                  <span style={{ color: 'var(--danger)' }}>↺ {reviewInTest}</span>
                )}
              </div>
              <div className="owow-bank-test-btns">
                <button
                  type="button"
                  className="pill-btn"
                  onClick={() => openFlashcardsForTest(t)}
                >
                  <Layers size={13} />
                  Fiszki ABCD
                </button>
                <button
                  type="button"
                  className="pill-btn owow-exam-btn"
                  onClick={() => openExamForTest(t)}
                >
                  <Clock size={13} />
                  Test 20 min
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
