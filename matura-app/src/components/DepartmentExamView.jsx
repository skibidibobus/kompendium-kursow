import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Play,
  RotateCcw,
  Send,
  Trophy,
  XCircle,
} from 'lucide-react';
import { MathText } from './MathText';
import { CodeBlock } from './CodeBlock';
import { checkNumericAnswer, checkTextAnswer } from '../utils/answerCheck';

function formatTimer(seconds) {
  const s = Math.max(0, seconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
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

export function DepartmentExamView({
  level,
  savedExamScore,
  onSaveExamScore,
  hasNextLevel = false,
  onNextLevel,
}) {
  const exam = level?.exam;
  const rawTasks = exam?.tasks || [];
  const totalSeconds = (exam?.timeLimitMin || 20) * 60;
  const levelIdStr = String(level?.id || '');
  const isOwowLevel = levelIdStr.startsWith('owow-');
  const isOittiiLevel = levelIdStr.startsWith('oitp-');
  const isSequential = Boolean(exam?.sequential || isOwowLevel);
  const isMultiSelectExam = Boolean(
    exam?.multiSelect || rawTasks.some((t) => Array.isArray(t.correct))
  );

  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [answers, setAnswers] = useState({});
  const [seqIdx, setSeqIdx] = useState(0);
  const [taskOrder, setTaskOrder] = useState([]);
  const [optionOrders, setOptionOrders] = useState({});
  const [tabLeaveCount, setTabLeaveCount] = useState(0);

  useEffect(() => {
    setStarted(false);
    setSubmitted(false);
    setSecondsLeft(totalSeconds);
    setElapsedSeconds(0);
    setAnswers({});
    setSeqIdx(0);
    setTaskOrder([]);
    setOptionOrders({});
    setTabLeaveCount(0);
  }, [level?.id, totalSeconds]);

  // Countdown timer
  useEffect(() => {
    if (!started || submitted) return undefined;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [started, submitted]);

  // Stage 1 OWoW exam discipline monitor (tab switching warning)
  useEffect(() => {
    if (!isOwowLevel || !started || submitted || typeof document === 'undefined') return undefined;
    const onVisibility = () => {
      if (document.hidden) {
        setTabLeaveCount((c) => c + 1);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [isOwowLevel, started, submitted]);

  const orderedTasks =
    taskOrder.length === rawTasks.length
      ? taskOrder.map((origIdx) => rawTasks[origIdx]).filter(Boolean)
      : rawTasks;

  const getOptOrder = (task) => {
    const stored = optionOrders[task.id];
    if (Array.isArray(stored) && stored.length === (task.options?.length || 0)) {
      return stored;
    }
    return (task.options || []).map((_, idx) => idx);
  };

  const toggleOption = (task, origOptIdx) => {
    if (submitted) return;
    const multi = isMultiSelectExam || Array.isArray(task.correct);
    if (!multi) {
      setAnswers((prev) => ({ ...prev, [task.id]: origOptIdx }));
      return;
    }
    setAnswers((prev) => {
      const cur = normalizeSelected(prev[task.id]);
      const next = cur.includes(origOptIdx)
        ? cur.filter((x) => x !== origOptIdx)
        : [...cur, origOptIdx].sort((a, b) => a - b);
      return { ...prev, [task.id]: next };
    });
  };

  // Keyboard shortcuts A-D / 1-4 in sequential MCQ mode
  useEffect(() => {
    if (!started || submitted || !isSequential) return undefined;
    const curTask = orderedTasks[seqIdx];
    if (!curTask || !Array.isArray(curTask.options)) return undefined;
    const order = getOptOrder(curTask);
    const onKeyDown = (e) => {
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return;
      const key = e.key.toLowerCase();
      let dispIdx = -1;
      if (key === 'a' || key === '1') dispIdx = 0;
      else if (key === 'b' || key === '2') dispIdx = 1;
      else if (key === 'c' || key === '3') dispIdx = 2;
      else if (key === 'd' || key === '4') dispIdx = 3;
      if (dispIdx >= 0 && dispIdx < order.length) {
        toggleOption(curTask, order[dispIdx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const gradeTasks = () => {
    let earned = 0;
    let maxPts = 0;
    const results = {};
    for (const t of orderedTasks) {
      maxPts += t.maxPoints || 1;
      let ok = false;
      if (Array.isArray(t.options)) {
        const multi = isMultiSelectExam || Array.isArray(t.correct);
        if (multi) {
          const pickedArr = normalizeSelected(answers[t.id]);
          const corrArr = normalizeCorrect(t.correct);
          ok = pickedArr.length > 0 && arraysEqual(pickedArr, corrArr);
        } else {
          ok = answers[t.id] !== undefined && Number(answers[t.id]) === t.correct;
        }
      } else if (t.expectedText !== undefined) {
        ok = checkTextAnswer(answers[t.id], t.expectedText, t.caseSensitive).ok;
      } else {
        ok = checkNumericAnswer(answers[t.id], t.expectedValue, t.tolerance).ok;
      }
      results[t.id] = ok;
      if (ok) earned += t.maxPoints || 1;
    }
    return { earned, maxPts, results };
  };

  useEffect(() => {
    if (started && !submitted && secondsLeft === 0) {
      setElapsedSeconds(totalSeconds);
      setSubmitted(true);
      const { earned } = gradeTasks();
      onSaveExamScore?.(level.id, earned);
    }
  }, [secondsLeft, started, submitted]);

  if (!exam || rawTasks.length === 0) {
    return (
      <div className="empty-state-card">
        <h3>Sprawdzian dla tego działu jest w przygotowaniu</h3>
      </div>
    );
  }

  const maxPtsTotal = rawTasks.reduce((acc, t) => acc + (t.maxPoints || 1), 0);
  const isMcqExam = rawTasks.some((t) => Array.isArray(t.options));
  const isTaskAnswered = (t) => {
    if (Array.isArray(t.options)) {
      return normalizeSelected(answers[t.id]).length > 0;
    }
    return Boolean(String(answers[t.id] || '').trim());
  };
  const answeredMcqCount = isMcqExam ? orderedTasks.filter(isTaskAnswered).length : 0;

  const initAttemptOrder = () => {
    if (isOwowLevel || exam?.shuffleQuestions) {
      setTaskOrder(shuffledIndices(rawTasks.length));
      const nextOptOrders = {};
      for (const t of rawTasks) {
        if (Array.isArray(t.options)) {
          nextOptOrders[t.id] = shuffledIndices(t.options.length);
        }
      }
      setOptionOrders(nextOptOrders);
    } else {
      setTaskOrder([]);
      setOptionOrders({});
    }
  };

  const handleStart = () => {
    initAttemptOrder();
    setAnswers({});
    setSecondsLeft(totalSeconds);
    setElapsedSeconds(0);
    setSubmitted(false);
    setSeqIdx(0);
    setTabLeaveCount(0);
    setStarted(true);
  };

  const handleSubmit = () => {
    setElapsedSeconds(Math.max(0, totalSeconds - secondsLeft));
    setSubmitted(true);
    const { earned } = gradeTasks();
    onSaveExamScore?.(level.id, earned);
  };

  const handleRestart = () => {
    handleStart();
  };

  if (!started) {
    return (
      <div className="exam-intro-card">
        <div className="exam-intro-badge">
          {exam.badge || (isOittiiLevel ? 'TRYB SPRAWDZIANU NA CZAS • OIT_TIF' : 'TRYB SPRAWDZIANU NA CZAS • CKE')}
        </div>
        <h2>{exam.title}</h2>
        <p>
          {exam.description ? (
            <MathText text={exam.description} />
          ) : (
            <>
              Rozwiąż <strong>{rawTasks.length} zadania</strong> w czasie <strong>{exam.timeLimitMin} minut</strong>.
              Wpisujesz wyłącznie odpowiedzi końcowe — bez podpowiedzi i rozwiązań w trakcie pisania.
              {!isOittiiLevel && !isOwowLevel && ' Każde zadanie zawiera dokładną informację o sposobie zaokrąglenia wyniku (jak na maturze CKE).'}
            </>
          )}
        </p>
        {isOwowLevel && (
          <div className="callout callout-cobalt" style={{ marginBottom: 16, textAlign: 'left' }}>
            <div className="callout-title">Warunki realnej symulacji I etapu OWoW (EGZAMINATOR)</div>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.88rem', lineHeight: 1.5 }}>
              <li><strong>Test wielokrotnego wyboru (checkboxy ☐):</strong> w każdym pytaniu poprawna może być <strong>1, 2, 3 lub wszystkie 4 odpowiedzi</strong> — bez podpowiedzi liczby.</li>
              <li><strong>Punktacja 0 lub 1 pkt (bez punktacji częściowej):</strong> 1 punkt tylko za zaznaczenie dokładnego kompletu poprawnych odpowiedzi.</li>
              <li><strong>Jedno pytanie naraz, bez cofania:</strong> po przejściu dalej nie wrócisz do poprzedniego pytania; pytania i opcje A–D są losowane przy każdym podejściu.</li>
              <li><strong>Limit 20 minut i pomiar czasu co do sekundy:</strong> przy remisie punktowym decyduje krótszy czas (§ 4 ust. 1.6 Regulaminu).</li>
            </ul>
          </div>
        )}
        {savedExamScore !== undefined && (
          <div className="callout callout-emerald" style={{ marginBottom: 16 }}>
            <div className="callout-title">Twój najlepszy wynik ze sprawdzianu</div>
            <p style={{ margin: 0 }}>
              <strong>{savedExamScore}/{maxPtsTotal} pkt</strong> ({Math.round((savedExamScore / maxPtsTotal) * 100)}%)
            </p>
          </div>
        )}
        <button type="button" className="primary-btn" onClick={handleStart}>
          <Play size={16} />
          Rozpocznij sprawdzian ({exam.timeLimitMin} min)
        </button>
      </div>
    );
  }

  const graded = submitted ? gradeTasks() : null;
  const safeSeqIdx = Math.min(seqIdx, Math.max(0, orderedTasks.length - 1));
  const visibleTasks =
    isSequential && !submitted
      ? orderedTasks.slice(safeSeqIdx, safeSeqIdx + 1).map((t) => ({ task: t, origIdx: safeSeqIdx }))
      : orderedTasks.map((t, idx) => ({ task: t, origIdx: idx }));

  const mainContent = (
    <div className={`exam-tasks-stack ${isSequential ? 'owow-exam-main' : ''}`}>
      <div className="exam-timer-bar">
        <div>
          <strong>{exam.title}</strong>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {isSequential && !submitted
              ? isOwowLevel
                ? `Symulacja I etapu OWoW — pytanie ${safeSeqIdx + 1} z ${orderedTasks.length} (wielokrotny wybór, brak powrotu)`
                : `Tryb sekwencyjny III etapu — pytanie ${safeSeqIdx + 1} z ${orderedTasks.length} (brak powrotu do poprzednich pytań)`
              : exam.headerHint
                ? exam.headerHint
                : isMcqExam
                  ? isOittiiLevel
                    ? `Zaznacz odpowiedzi (${answeredMcqCount}/${orderedTasks.length}).`
                    : `Zaznacz odpowiedzi (${answeredMcqCount}/${orderedTasks.length}). Przy remisie w OWoW decyduje czas.`
                  : 'Wpisz same odpowiedzi liczbowe zgodnie z zasadą zaokrąglania w zadaniu.'}
          </div>
        </div>
        <div className={`exam-timer-pill ${secondsLeft < 180 && !submitted ? 'urgent' : ''}`}>
          <Clock size={16} />
          <span>{submitted ? `Czas: ${formatTimer(elapsedSeconds)}` : formatTimer(secondsLeft)}</span>
        </div>
      </div>

      {isOwowLevel && !submitted && tabLeaveCount > 0 && (
        <div className="owow-tab-warning" role="status">
          <AlertTriangle size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
          <strong>Wykryto opuszczenie karty testu ({tabLeaveCount}×).</strong> Na I etapie OWoW
          (§ 4 Regulaminu) obowiązuje bezwzględny zakaz korzystania z materiałów pomocowych i innych kart.
        </div>
      )}

      {isSequential && !submitted && (
        <div className="callout callout-cobalt">
          <div className="callout-title">
            {isOwowLevel
              ? `Pytanie ${safeSeqIdx + 1} z ${orderedTasks.length} • Wielokrotny wybór (1 lub więcej poprawnych) • Brak powrotu`
              : `Pytanie ${safeSeqIdx + 1} z ${orderedTasks.length} • Tryb sekwencyjny (§ 4 ust. 3.3.1 — bez powrotu)`}
          </div>
          <p style={{ margin: 0 }}>
            {isOwowLevel
              ? 'Zaznacz wszystkie poprawne odpowiedzi (0/1 pkt — brak punktacji częściowej). Po przejściu dalej nie można wrócić do tego pytania.'
              : 'Po przejściu dalej nie możesz wrócić do wcześniejszego pytania ani zmienić zaznaczonej odpowiedzi.'}
          </p>
        </div>
      )}

      {submitted && graded && (
        <div className="callout callout-emerald">
          <div className="callout-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy size={16} />
            Wynik sprawdzianu: {graded.earned}/{graded.maxPts} pkt ({Math.round((graded.earned / graded.maxPts) * 100)}%) • Czas: {formatTimer(elapsedSeconds)}
            {isOwowLevel && orderedTasks.length > 0 && (
              <span> ({Math.round(elapsedSeconds / orderedTasks.length)} s/pyt.)</span>
            )}
          </div>
          <p style={{ margin: '6px 0 0' }}>
            {secondsLeft === 0
              ? 'Czas upłynął — sprawdzian został automatycznie oceniony.'
              : isOwowLevel
                ? `Zasada I etapu (§ 4 ust. 1.6): przy remisie decyduje czas.${tabLeaveCount > 0 ? ` Opuszczenia okna testu: ${tabLeaveCount}.` : ''} Sprawdź poniżej klucz odpowiedzi i wyjaśnienia.`
                : 'Sprawdź poniżej klucz odpowiedzi i krótkie wyjaśnienia.'}
          </p>
        </div>
      )}

      {visibleTasks.map(({ task, origIdx: idx }) => {
        const isCorrect = graded ? graded.results[task.id] : null;
        const optOrder = Array.isArray(task.options) ? getOptOrder(task) : [];
        const multi = isMultiSelectExam || Array.isArray(task.correct);
        const selectedOrig = normalizeSelected(answers[task.id]);
        const correctOrig = normalizeCorrect(task.correct);
        const correctDispLetters = optOrder
          .map((origIdx, dispIdx) => (correctOrig.includes(origIdx) ? String.fromCharCode(65 + dispIdx) : null))
          .filter(Boolean);
        const hideTitleNow = isOwowLevel && !submitted;

        return (
          <article
            key={task.id}
            id={`dept-ex-q-${idx}`}
            className={`exam-task-card ${submitted ? (isCorrect ? 'solved' : 'exam-wrong') : ''}`}
          >
            <div className="exam-task-head">
              <div className="exam-task-meta">
                <span className="note-badge">
                  {isOwowLevel ? `Pytanie ${idx + 1} / ${orderedTasks.length}` : `Zadanie ${idx + 1}`}
                </span>
                <span className="task-pts-badge">{task.maxPoints} pkt</span>
              </div>
              {submitted && (
                <span className={`task-feedback ${isCorrect ? 'ok' : 'wrong'}`} style={{ marginTop: 0 }}>
                  {isCorrect ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                  {isCorrect ? `+${task.maxPoints} pkt` : '0 pkt'}
                </span>
              )}
            </div>

            {!hideTitleNow && task.title && (
              <h3 className="exam-task-title">
                <MathText text={task.title} />
              </h3>
            )}
            <div className="exam-task-body" style={hideTitleNow ? { fontWeight: 600, marginBottom: 12 } : undefined}>
              <MathText text={task.prompt} />
            </div>

            {task.codeSnippet && (
              <CodeBlock
                code={task.codeSnippet.code}
                lang={task.codeSnippet.lang || 'C++'}
                title={task.codeSnippet.title || ''}
              />
            )}

            {task.roundingRule && (
              <div className="exam-rounding-note">
                <strong>{exam.formatLabel || (isOittiiLevel ? 'Format odpowiedzi:' : 'Format / CKE:')}</strong>{' '}
                <MathText text={task.roundingRule} />
              </div>
            )}

            {Array.isArray(task.options) ? (
              <div
                className="exam-mcq-options"
                role={multi ? 'group' : 'radiogroup'}
                aria-label={`Odpowiedzi do zadania ${idx + 1}`}
              >
                {optOrder.map((origIdx, dispIdx) => {
                  const opt = task.options[origIdx];
                  const isSelected = selectedOrig.includes(origIdx);
                  const isTrueOpt = correctOrig.includes(origIdx);
                  const isOptCorrect = submitted && isTrueOpt && isSelected;
                  const isOptMissed = submitted && isTrueOpt && !isSelected;
                  const isOptWrong = submitted && !isTrueOpt && isSelected;
                  const letter = String.fromCharCode(65 + dispIdx);
                  return (
                    <button
                      key={dispIdx}
                      type="button"
                      disabled={submitted}
                      aria-pressed={isSelected}
                      className={`exam-mcq-opt ${isSelected && !submitted ? 'selected' : ''} ${
                        isOptCorrect || (!multi && submitted && isTrueOpt) ? 'correct' : ''
                      } ${multi && isOptMissed ? 'missed' : ''} ${isOptWrong ? 'wrong' : ''}`}
                      onClick={() => toggleOption(task, origIdx)}
                    >
                      {multi && (
                        <span className="exam-mcq-check" aria-hidden="true">
                          {isSelected ? '✓' : isOptMissed ? '!' : ''}
                        </span>
                      )}
                      <span className="exam-mcq-letter">{letter}</span>
                      <span style={{ flex: 1, textAlign: 'left' }}>
                        <MathText text={opt} />
                      </span>
                      {submitted && isOptCorrect && <span className="exam-mcq-tag ok">Poprawna ✓</span>}
                      {submitted && multi && isOptMissed && <span className="exam-mcq-tag missed">Pominięta poprawna</span>}
                      {submitted && isOptWrong && <span className="exam-mcq-tag wrong">Błędna ✗</span>}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="task-answer-row">
                <label className="task-answer-label" htmlFor={`ex-${task.id}`}>
                  Odpowiedź{task.unit ? ` (${task.unit})` : ''}:
                </label>
                <input
                  id={`ex-${task.id}`}
                  type="text"
                  className="task-answer-input"
                  disabled={submitted}
                  placeholder={task.expectedText !== undefined ? 'Wpisz odpowiedź...' : 'Wpisz liczbę...'}
                  value={answers[task.id] || ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [task.id]: e.target.value }))}
                />
              </div>
            )}

            {submitted && (
              <div className="task-solution-box">
                <div>
                  <strong>
                    {correctDispLetters.length > 1 ? 'Poprawne odpowiedzi:' : 'Poprawna odpowiedź:'}
                  </strong>{' '}
                  {Array.isArray(task.options) && correctDispLetters.length > 0
                    ? `${correctDispLetters.join(', ')}${task.officialAnswer ? ` — ${task.officialAnswer.replace(/^[A-D]\s*[—–-]\s*/, '')}` : ''}`
                    : task.officialAnswer}
                </div>
                <div style={{ marginTop: 4, color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <MathText text={task.shortExplanation} />
                </div>
              </div>
            )}
          </article>
        );
      })}

      <div className="footer-actions">
        {!submitted ? (
          isSequential && safeSeqIdx < orderedTasks.length - 1 ? (
            <>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                {isOwowLevel
                  ? `Zaznaczono opcji: ${normalizeSelected(answers[orderedTasks[safeSeqIdx]?.id]).length} • Skróty: A–D lub 1–4`
                  : `Pytanie ${safeSeqIdx + 1} / ${orderedTasks.length}`}
              </span>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {isOwowLevel && normalizeSelected(answers[orderedTasks[safeSeqIdx]?.id]).length === 0 && (
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => setSeqIdx((i) => Math.min(orderedTasks.length - 1, i + 1))}
                  >
                    Pomiń pytanie
                    <ArrowRight size={15} />
                  </button>
                )}
                <button
                  type="button"
                  className="primary-btn"
                  disabled={isOwowLevel && normalizeSelected(answers[orderedTasks[safeSeqIdx]?.id]).length === 0}
                  style={
                    isOwowLevel && normalizeSelected(answers[orderedTasks[safeSeqIdx]?.id]).length === 0
                      ? { opacity: 0.45, cursor: 'not-allowed' }
                      : undefined
                  }
                  onClick={() => setSeqIdx((i) => Math.min(orderedTasks.length - 1, i + 1))}
                >
                  Zatwierdź i następne pytanie →
                </button>
              </div>
            </>
          ) : (
            <button type="button" className="primary-btn" onClick={handleSubmit}>
              <Send size={15} />
              Zakończ i sprawdź sprawdzian ({answeredMcqCount}/{orderedTasks.length})
            </button>
          )
        ) : (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="secondary-btn" onClick={handleRestart}>
              <RotateCcw size={15} />
              Rozwiąż sprawdzian ponownie
            </button>
            {hasNextLevel && onNextLevel && (
              <button type="button" className="primary-btn" onClick={onNextLevel}>
                Przejdź do następnego działu →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );

  if (!isSequential) {
    return mainContent;
  }

  return (
    <div className="owow-exam-layout">
      {mainContent}
      <aside className="owow-exam-sidebar" aria-label="Postęp sprawdzianu">
        <div className="owow-sidebar-head">
          <span className="owow-sidebar-title">{submitted ? 'Wynik' : 'Wypełniono'}</span>
          <span className="owow-sidebar-count">
            {submitted && graded
              ? `${graded.earned} / ${graded.maxPts} pkt`
              : `${answeredMcqCount} / ${orderedTasks.length}`}
          </span>
        </div>

        <div className="owow-sidebar-progress-track">
          <div
            className="owow-sidebar-progress-fill"
            style={{
              width: `${Math.round(
                ((submitted && graded ? graded.earned : answeredMcqCount) /
                  Math.max(1, orderedTasks.length)) *
                  100
              )}%`,
            }}
          />
        </div>

        <div className="owow-sidebar-stats">
          <span>
            Wypełniono: {answeredMcqCount}/{orderedTasks.length}
          </span>
          {!submitted ? (
            <span>Pozostało: {Math.max(0, orderedTasks.length - safeSeqIdx - 1)}</span>
          ) : (
            <span style={{ color: 'var(--success)' }}>
              {graded ? Math.round((graded.earned / Math.max(1, graded.maxPts)) * 100) : 0}%
            </span>
          )}
        </div>

        <div className="owow-q-grid">
          {orderedTasks.map((tItem, idx) => {
            const hasAns = isTaskAnswered(tItem);
            const isPast = idx < safeSeqIdx;
            const isCur = !submitted && idx === safeSeqIdx;
            if (submitted && graded) {
              const qOk = Boolean(graded.results[tItem.id]);
              return (
                <button
                  key={tItem.id}
                  type="button"
                  className={`owow-q-chip ${qOk ? 'correct' : 'wrong'}`}
                  onClick={() => {
                    document
                      .getElementById(`dept-ex-q-${idx}`)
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
                key={tItem.id}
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
          {submitted
            ? 'Kliknij numer pytania, aby przejść bezpośrednio do jego wyjaśnienia.'
            : isOwowLevel
              ? 'Wielokrotny wybór (☐), 0/1 pkt, brak cofania — realny tryb I etapu OWoW.'
              : 'Brak powrotu do wcześniejszych pytań.'}
        </div>
      </aside>
    </div>
  );
}
