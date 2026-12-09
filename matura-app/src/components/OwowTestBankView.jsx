import { useEffect, useMemo, useRef, useState } from 'react';
import {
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

export function OwowTestBankView({
  tests: testsProp = null,
  examScores = {},
  onSaveExamScore,
  cardStatus = {},
  onSetCardStatus,
  favoriteCards = {},
  onToggleFavoriteCard,
}) {
  const [loadedTests, setLoadedTests] = useState(testsProp);
  const [loadError, setLoadError] = useState('');

  // Modes: 'list' | 'flashcards' | 'exam'
  const [mode, setMode] = useState('list');
  const [listFilter, setListFilter] = useState('all'); // 'all' | 'todo' | 'passed'
  const [activeTestId, setActiveTestId] = useState(null);
  const [drillScope, setDrillScope] = useState('test'); // 'test' | 'review' | 'favorites'
  const [drillTitle, setDrillTitle] = useState('');

  // Flashcards ABCD mode state
  const [deckIds, setDeckIds] = useState([]);
  const [cardIdx, setCardIdx] = useState(0);
  const [pickedOpt, setPickedOpt] = useState(null);
  const [swipeDir, setSwipeDir] = useState(null); // 'known' | 'review' | null
  const [entering, setEntering] = useState(false);
  const swipeTimerRef = useRef(null);
  const enterTimerRef = useRef(null);

  // Timed Exam mode state
  const [examStarted, setExamStarted] = useState(false);
  const [examAnswers, setExamAnswers] = useState({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_LIMIT_SEC);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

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
    setCardIdx(0);
    setPickedOpt(null);
    setSwipeDir(null);
    setMode('flashcards');
  };

  const openCustomDrill = (scope) => {
    clearTimeout(swipeTimerRef.current);
    const matching =
      scope === 'review'
        ? allQuestions.filter((q) => cardStatus[q.id] === 'review')
        : allQuestions.filter((q) => !!favoriteCards[q.id]);
    setActiveTestId(null);
    setDrillScope(scope);
    setDrillTitle(
      scope === 'review'
        ? `Powtórka błędnych i trudnych (${matching.length})`
        : `Powtórka ulubionych ★ (${matching.length})`
    );
    setDeckIds(matching.map((q) => q.id));
    setCardIdx(0);
    setPickedOpt(null);
    setSwipeDir(null);
    setMode('flashcards');
  };

  const openExamForTest = (testObj) => {
    clearTimeout(swipeTimerRef.current);
    setActiveTestId(testObj.id);
    setExamStarted(false);
    setExamAnswers({});
    setExamSubmitted(false);
    setSecondsLeft(EXAM_LIMIT_SEC);
    setElapsedSeconds(0);
    setMode('exam');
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

  const triggerEnter = () => {
    clearTimeout(enterTimerRef.current);
    setEntering(true);
    enterTimerRef.current = setTimeout(() => setEntering(false), 220);
  };

  const handlePickFlashcardOption = (optIdx) => {
    if (!currentQ || pickedOpt !== null || swipeDir) return;
    setPickedOpt(optIdx);
    const isRight = optIdx === currentQ.correct;
    if (onSetCardStatus) {
      onSetCardStatus(currentQ.id, isRight ? 'known' : 'review');
    }
  };

  const advanceWithSwipe = (dir) => {
    if (!currentQ || swipeDir) return;
    if (onSetCardStatus && (dir === 'known' || dir === 'review')) {
      onSetCardStatus(currentQ.id, dir);
    }
    setSwipeDir(dir);
    clearTimeout(swipeTimerRef.current);
    swipeTimerRef.current = setTimeout(() => {
      setSwipeDir(null);
      setPickedOpt(null);
      if (safeIdx < deckQuestions.length - 1) {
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
    setCardIdx(0);
    setPickedOpt(null);
    setSwipeDir(null);
    triggerEnter();
  };

  // Keyboard shortcuts in flashcards ABCD mode
  useEffect(() => {
    if (mode !== 'flashcards' || !currentQ) return undefined;
    const onKeyDown = (e) => {
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      if (pickedOpt === null) {
        if (key === 'a' || key === '1') handlePickFlashcardOption(0);
        else if (key === 'b' || key === '2') handlePickFlashcardOption(1);
        else if (key === 'c' || key === '3') handlePickFlashcardOption(2);
        else if (key === 'd' || key === '4') handlePickFlashcardOption(3);
      } else {
        if (e.code === 'Space' || e.key === 'Enter') {
          e.preventDefault();
          advanceWithSwipe(pickedOpt === currentQ.correct ? 'known' : 'review');
        } else if (key === '1') {
          advanceWithSwipe('review');
        } else if (key === '2') {
          advanceWithSwipe('known');
        }
      }
      if (e.key === 'ArrowRight' && safeIdx < deckQuestions.length - 1 && !swipeDir) {
        setCardIdx((i) => i + 1);
        setPickedOpt(null);
        triggerEnter();
      } else if (e.key === 'ArrowLeft' && safeIdx > 0 && !swipeDir) {
        setCardIdx((i) => i - 1);
        setPickedOpt(null);
        triggerEnter();
      } else if (key === 'g' && onToggleFavoriteCard) {
        onToggleFavoriteCard(currentQ.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const submitExam = () => {
    if (!activeTest || examSubmitted) return;
    let earned = 0;
    for (const q of activeTest.questions) {
      const picked = examAnswers[q.id];
      const ok = picked !== undefined && Number(picked) === q.correct;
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
          Ładowanie bazy 50 testów (1000 pytań ABCD)...
        </p>
      </div>
    );
  }

  // ==================== MODE 2: INTERACTIVE ABCD FLASHCARDS ====================
  if (mode === 'flashcards') {
    if (deckQuestions.length === 0) {
      return (
        <div className="note-section" style={{ textAlign: 'center', padding: '42px 24px' }}>
          <CheckCircle2 size={36} style={{ color: 'var(--success)', marginBottom: 10 }} />
          <h3 style={{ margin: '0 0 8px' }}>
            {drillScope === 'favorites'
              ? 'Brak ulubionych pytań w bazie 1000 pytań'
              : 'Brak pytań do powtórki!'}
          </h3>
          <p style={{ color: 'var(--text-muted)', margin: '0 0 18px' }}>
            {drillScope === 'favorites'
              ? 'Kliknij gwiazdkę ★ przy dowolnym pytaniu z 50 testów, aby dodać je do ulubionych.'
              : 'Wszystkie przerobione pytania są oznaczone jako opanowane.'}
          </p>
          <button type="button" className="primary-btn" onClick={backToList}>
            <ArrowLeft size={16} />
            Wróć do listy 50 testów
          </button>
        </div>
      );
    }

    const isFav = !!favoriteCards[currentQ.id];
    const currentStatus = cardStatus[currentQ.id];
    const answered = pickedOpt !== null;
    const isCorrect = answered && pickedOpt === currentQ.correct;
    const shellClass = [
      'fc-card-shell owow-bank-card-shell',
      swipeDir === 'known' ? 'swiping-known' : '',
      swipeDir === 'review' ? 'swiping-review' : '',
      entering ? 'entering' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className="owow-bank-drill">
        <div className="fc-toolbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="pill-btn" onClick={backToList}>
              <ArrowLeft size={14} />
              Lista 50 testów
            </button>
            <strong style={{ fontSize: '0.95rem' }}>{drillTitle}</strong>
            <span className="fc-counter">
              Pytanie {safeIdx + 1} / {deckQuestions.length}
            </span>
          </div>
          <div className="fc-filter-group">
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
                  {currentQ.category || 'OWoW I etap'} • {currentQ.id.toUpperCase()}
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
                    <span
                      className={`owow-status-pill ${currentStatus}`}
                    >
                      {currentStatus === 'known' ? 'Umiem' : 'Do powtórki'}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="owow-bank-q">
                <MathText text={currentQ.q} />
              </h3>

              <div className="owow-bank-options" role="radiogroup">
                {currentQ.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isThisPicked = pickedOpt === idx;
                  const isThisCorrect = answered && idx === currentQ.correct;
                  const isThisWrong = answered && isThisPicked && idx !== currentQ.correct;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      className={`quiz-option ${isThisCorrect ? 'correct' : ''} ${
                        isThisWrong ? 'wrong' : ''
                      } ${isThisPicked && !answered ? 'selected' : ''}`}
                      onClick={() => handlePickFlashcardOption(idx)}
                    >
                      <span className="opt-letter">{letter}</span>
                      <span style={{ flex: 1, textAlign: 'left' }}>
                        <MathText text={opt} />
                      </span>
                      {isThisCorrect && <CheckCircle2 size={17} />}
                      {isThisWrong && <XCircle size={17} />}
                    </button>
                  );
                })}
              </div>

              {answered ? (
                <div className={`quiz-explanation ${isCorrect ? 'ok' : 'bad'}`} style={{ marginTop: 16 }}>
                  <strong>
                    {isCorrect
                      ? '✓ Świetnie! Poprawna odpowiedź.'
                      : `✗ Błędna odpowiedź — poprawna to ${String.fromCharCode(65 + currentQ.correct)}.`}
                  </strong>
                  <p style={{ margin: '6px 0 0' }}>
                    <MathText text={currentQ.explanation} />
                  </p>
                </div>
              ) : (
                <div className="fc-hint" style={{ marginTop: 14, textAlign: 'center' }}>
                  Wybierz odpowiedź A, B, C lub D (skróty: A–D lub 1–4, [G] = Ulubiona)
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
              setPickedOpt(null);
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
              setPickedOpt(null);
              triggerEnter();
            }}
            aria-label="Następne pytanie"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  // ==================== MODE 3: TIMED 20-MINUTE EXAM ====================
  if (mode === 'exam' && activeTest) {
    const answeredCount = activeTest.questions.filter(
      (q) => examAnswers[q.id] !== undefined
    ).length;
    const savedBest = examScores[activeTest.id];
    const nextTest = tests.find((t) => t.number === activeTest.number + 1) || null;

    if (!examStarted) {
      return (
        <div className="exam-intro-card">
          <div style={{ marginBottom: 14 }}>
            <button type="button" className="pill-btn" onClick={backToList}>
              <ArrowLeft size={14} />
              Wróć do 50 testów
            </button>
          </div>
          <div className="exam-intro-badge">SYMULATOR I ETAPU OWoW • 20 PYTAŃ / 20 MIN</div>
          <h2>{activeTest.title}</h2>
          <p>
            Rozwiąż <strong>20 pomieszanych pytań ABCD</strong> obejmujących Regulamin OWoW,
            Ustawę Prawo własności przemysłowej oraz Historię wynalazków B. Orłowskiego.
            Błędne odpowiedzi automatycznie trafią do Twojej puli <strong>Do powtórki</strong>.
          </p>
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
              onClick={() => setExamStarted(true)}
            >
              <Play size={16} />
              Rozpocznij test (20 min)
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
      ? activeTest.questions.reduce(
          (acc, q) =>
            acc + (examAnswers[q.id] !== undefined && Number(examAnswers[q.id]) === q.correct ? 1 : 0),
          0
        )
      : 0;
    const wrongInThisTest = examSubmitted
      ? activeTest.questions.filter(
          (q) => examAnswers[q.id] === undefined || Number(examAnswers[q.id]) !== q.correct
        )
      : [];

    return (
      <div className="exam-tasks-stack">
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
              Zaznaczono {answeredCount}/20 • Przy remisie na I etapie OWoW decyduje krótszy czas.
            </div>
          </div>
          <div className={`exam-timer-pill ${secondsLeft < 180 && !examSubmitted ? 'urgent' : ''}`}>
            <Clock size={16} />
            <span>
              {examSubmitted ? `Czas: ${formatTimer(elapsedSeconds)}` : formatTimer(secondsLeft)}
            </span>
          </div>
        </div>

        {examSubmitted && (
          <div className="callout callout-emerald">
            <div className="callout-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Trophy size={16} />
              Wynik: {earned}/20 pkt ({Math.round((earned / 20) * 100)}%) • Czas:{' '}
              {formatTimer(elapsedSeconds)}
            </div>
            <p style={{ margin: '6px 0 12px' }}>
              {earned >= 17
                ? 'Poziom awansu na II etap! Świetna znajomość materiału.'
                : earned >= PASS_THRESHOLD
                  ? 'Test zaliczony (≥75%). Przejrzyj wyjaśnienia przy błędnych pytaniach.'
                  : 'Błędne pytania zostały dodane do puli „Do powtórki” — przerób je jako Fiszki ABCD!'}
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
                    setPickedOpt(null);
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
                onClick={() => openExamForTest(activeTest)}
              >
                <RotateCcw size={15} />
                Rozwiąż jeszcze raz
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

        {activeTest.questions.map((q, idx) => {
          const picked = examAnswers[q.id];
          const ok = examSubmitted && picked !== undefined && Number(picked) === q.correct;
          const isFav = !!favoriteCards[q.id];
          return (
            <article
              key={q.id}
              className={`exam-task-card ${examSubmitted ? (ok ? 'solved' : 'exam-wrong') : ''}`}
            >
              <div className="exam-task-head">
                <div className="exam-task-meta">
                  <span className="note-badge">Pytanie {idx + 1} / 20</span>
                  <span className="fc-category-badge">{q.category}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {onToggleFavoriteCard && (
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

              <div className="exam-mcq-options" role="radiogroup">
                {q.options.map((opt, optIdx) => {
                  const isSel = picked !== undefined && Number(picked) === optIdx;
                  const isOptCorrect = examSubmitted && optIdx === q.correct;
                  const isOptWrong = examSubmitted && isSel && optIdx !== q.correct;
                  const letter = String.fromCharCode(65 + optIdx);
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={examSubmitted}
                      className={`quiz-option ${isSel && !examSubmitted ? 'selected' : ''} ${
                        isOptCorrect ? 'correct' : ''
                      } ${isOptWrong ? 'wrong' : ''}`}
                      onClick={() =>
                        setExamAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                    >
                      <span className="opt-letter">{letter}</span>
                      <span style={{ flex: 1, textAlign: 'left' }}>
                        <MathText text={opt} />
                      </span>
                      {isOptCorrect && <CheckCircle2 size={16} />}
                      {isOptWrong && <XCircle size={16} />}
                    </button>
                  );
                })}
              </div>

              {examSubmitted && (
                <div className={`quiz-explanation ${ok ? 'ok' : 'bad'}`} style={{ marginTop: 12 }}>
                  <strong>
                    Poprawna odpowiedź: {String.fromCharCode(65 + q.correct)}
                  </strong>
                  <p style={{ margin: '5px 0 0' }}>
                    <MathText text={q.explanation} />
                  </p>
                </div>
              )}
            </article>
          );
        })}

        {!examSubmitted && (
          <div className="footer-actions">
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Zaznaczono {answeredCount} z 20 pytań.
            </span>
            <button type="button" className="primary-btn" onClick={submitExam}>
              Zakończ i sprawdź test ({answeredCount}/20)
            </button>
          </div>
        )}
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

      <div className="owow-bank-actions-bar">
        {nextUnfinished && (
          <button
            type="button"
            className="primary-btn"
            onClick={() => openFlashcardsForTest(nextUnfinished)}
          >
            <BookOpen size={16} />
            Kontynuuj: {nextUnfinished.title} (Fiszki ABCD)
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
          Każdy test: 20 unikalnych, pomieszanych pytań (PWP + Regulamin + Orłowski)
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
                <span>✓ {knownInTest}/20</span>
                {reviewInTest > 0 && (
                  <span style={{ color: 'var(--danger)' }}>↺ {reviewInTest}</span>
                )}
                <span>• 20 min</span>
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
