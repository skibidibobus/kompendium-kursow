import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  RefreshCw,
  RotateCcw,
  Target,
  Timer,
  Trash2,
  Trophy,
} from 'lucide-react';
import {
  applyAlgorithm,
  createSolvedCube,
  generateWcaScramble,
} from '../data/rubik/cubeEngine';
import { RubikCubeSvg } from './RubikCubeSvg';
import { RubikCaseLab } from './RubikCaseLab';
import { RubikSandbox } from './RubikSandbox';

function formatSolveTime(ms) {
  if (!Number.isFinite(ms) || ms < 0) return '0.00';
  return (ms / 1000).toFixed(2);
}

function computeWcaAverage(solves, n) {
  if (!Array.isArray(solves) || solves.length < n) return null;
  const slice = solves.slice(0, n).map((s) => s.ms);
  const sorted = [...slice].sort((a, b) => a - b);
  // Drop best and worst
  const trimmed = sorted.slice(1, -1);
  if (trimmed.length === 0) return null;
  return trimmed.reduce((acc, v) => acc + v, 0) / trimmed.length;
}

function loadTimerSolves(courseId) {
  try {
    const raw = localStorage.getItem(`rubik-timer-solves-v1:${courseId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function RubikPracticeView({
  level,
  courseId,
  initialTab = null,
  completedTasks = {},
  onToggleTask,
  hasNextLevel = false,
  onNextLevel,
}) {
  const size = courseId === 'rubik2' ? 2 : 3;
  const targetMs = size === 2 ? 10000 : 20000;
  const drills = level?.drills || [];

  const [subTab, setSubTab] = useState(
    initialTab || (drills.length > 0 ? 'drills' : 'timer')
  );
  const [scramble, setScramble] = useState(() => generateWcaScramble(size));
  const [scrambleView, setScrambleView] = useState('iso');
  const [copiedScramble, setCopiedScramble] = useState(false);

  useEffect(() => {
    if (initialTab) setSubTab(initialTab);
  }, [initialTab]);

  // WCA Timer state: 'idle' | 'holding' | 'ready' | 'running'
  const [timerPhase, setTimerPhase] = useState('idle');
  const [elapsedMs, setElapsedMs] = useState(0);
  const [solves, setSolves] = useState(() => loadTimerSolves(courseId));

  const timerPhaseRef = useRef('idle');
  const holdTimerRef = useRef(null);
  const startTimeRef = useRef(0);
  const rafRef = useRef(null);
  const scrambleRef = useRef(scramble);

  useEffect(() => {
    scrambleRef.current = scramble;
  }, [scramble]);

  useEffect(() => {
    timerPhaseRef.current = timerPhase;
  }, [timerPhase]);

  useEffect(() => {
    setSolves(loadTimerSolves(courseId));
    setScramble(generateWcaScramble(size));
    setElapsedMs(0);
    setTimerPhase('idle');
  }, [courseId, size]);

  useEffect(() => {
    try {
      localStorage.setItem(`rubik-timer-solves-v1:${courseId}`, JSON.stringify(solves.slice(0, 50)));
    } catch {
      // Ignore storage errors
    }
  }, [courseId, solves]);

  const scrambledCube = useMemo(
    () => applyAlgorithm(createSolvedCube(size), scramble),
    [size, scramble]
  );

  const stopTimer = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const finalMs = Math.max(10, Math.round(performance.now() - startTimeRef.current));
    setElapsedMs(finalMs);
    setTimerPhase('idle');
    timerPhaseRef.current = 'idle';

    setSolves((prev) => [
      {
        id: `s-${Date.now()}`,
        ms: finalMs,
        scramble: scrambleRef.current,
        at: new Date().toISOString(),
      },
      ...prev.slice(0, 49),
    ]);
    setScramble(generateWcaScramble(size));
  };

  const beginHold = () => {
    if (timerPhaseRef.current === 'running') {
      stopTimer();
      return;
    }
    if (timerPhaseRef.current !== 'idle') return;
    setTimerPhase('holding');
    timerPhaseRef.current = 'holding';
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    holdTimerRef.current = setTimeout(() => {
      if (timerPhaseRef.current === 'holding') {
        setTimerPhase('ready');
        timerPhaseRef.current = 'ready';
      }
    }, 220);
  };

  const releaseHold = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (timerPhaseRef.current === 'ready') {
      startTimeRef.current = performance.now();
      setTimerPhase('running');
      timerPhaseRef.current = 'running';
      const tick = () => {
        if (timerPhaseRef.current !== 'running') return;
        setElapsedMs(performance.now() - startTimeRef.current);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } else if (timerPhaseRef.current === 'holding') {
      setTimerPhase('idle');
      timerPhaseRef.current = 'idle';
    }
  };

  // Spacebar support when timer tab is active
  useEffect(() => {
    if (subTab !== 'timer') return undefined;

    const onKeyDown = (e) => {
      if (e.code !== 'Space') return;
      if (
        e.target?.tagName === 'INPUT' ||
        e.target?.tagName === 'TEXTAREA' ||
        e.target?.tagName === 'BUTTON'
      ) {
        return;
      }
      e.preventDefault();
      if (e.repeat) return;
      beginHold();
    };

    const onKeyUp = (e) => {
      if (e.code !== 'Space') return;
      if (
        e.target?.tagName === 'INPUT' ||
        e.target?.tagName === 'TEXTAREA' ||
        e.target?.tagName === 'BUTTON'
      ) {
        return;
      }
      e.preventDefault();
      releaseHold();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [subTab, size]);

  const doneCount = drills.filter((d) => completedTasks[d.id]).length;
  const pbMs = solves.length > 0 ? Math.min(...solves.map((s) => s.ms)) : null;
  const ao5Ms = computeWcaAverage(solves, 5);
  const ao12Ms = computeWcaAverage(solves, 12);

  return (
    <div className="rubik-practice-wrap">
      <div className="rubik-practice-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'drills'}
          className={`rubik-practice-tab ${subTab === 'drills' ? 'active' : ''}`}
          onClick={() => setSubTab('drills')}
        >
          <Target size={15} />
          <span>Ćwiczenia i Scramble ({doneCount}/{drills.length})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'timer'}
          className={`rubik-practice-tab ${subTab === 'timer' ? 'active' : ''}`}
          onClick={() => setSubTab('timer')}
        >
          <Timer size={15} />
          <span>Stoper WCA + Generator Scramble&apos;ów</span>
        </button>
      </div>

      {subTab === 'drills' ? (
        <div className="rubik-drills-list">
          <div className="rubik-drills-banner">
            <div>
              <strong>Gotowe sytuacje ze scramblami do poziomu: {level?.title}</strong>
              <p>
                Weź kostkę (żółty na GÓRZE, zielony z PRZODU), wykonaj podany setup scramble i ćwicz algorytm do czasu docelowego.
              </p>
            </div>
            <span className="rubik-drills-progress-pill">
              {doneCount}/{drills.length} opanowanych
            </span>
          </div>

          {drills.map((drill) => (
            <RubikCaseLab
              key={drill.id}
              item={drill}
              isCompleted={!!completedTasks[drill.id]}
              onToggleComplete={onToggleTask ? () => onToggleTask(drill.id) : null}
            />
          ))}

          {hasNextLevel && onNextLevel && (
            <div className="footer-actions">
              <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Opanowałeś ten zestaw ruchów? Wskakuj na kolejny poziom!
              </span>
              <button type="button" className="primary-btn" onClick={onNextLevel}>
                Następny poziom
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="rubik-timer-card">
          <div className="rubik-timer-top">
            <div className="rubik-timer-scramble-pane">
              <div className="rubik-scramble-label">
                <span>Scramble WCA ({size}×{size}) — wykonaj na ułożonej kostce:</span>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    className="rubik-copy-btn"
                    onClick={() => {
                      navigator?.clipboard?.writeText(scramble);
                      setCopiedScramble(true);
                      setTimeout(() => setCopiedScramble(false), 1600);
                    }}
                  >
                    {copiedScramble ? <Check size={12} /> : <Copy size={12} />}
                    {copiedScramble ? 'Skopiowano' : 'Kopiuj'}
                  </button>
                  <button
                    type="button"
                    className="rubik-copy-btn"
                    onClick={() => setScramble(generateWcaScramble(size))}
                  >
                    <RefreshCw size={12} />
                    Nowy scramble
                  </button>
                </div>
              </div>
              <div className="rubik-wca-scramble">{scramble}</div>
              <div className="rubik-timer-target-row">
                <span className="rubik-target-pill">
                  <Trophy size={12} />
                  Cel kursu: {size === 2 ? 'Sub-10.00s' : 'Sub-20.00s'}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Wskazówka: przytrzymaj <strong>Spację</strong> (lub pole stopera poniżej), aż zapali się na zielono, i puść, żeby wystartować!
                </span>
              </div>
            </div>

            <div className="rubik-timer-preview">
              <div className="rubik-view-pills" style={{ marginBottom: 6 }}>
                <button
                  type="button"
                  className={`rubik-view-pill ${scrambleView === 'iso' ? 'active' : ''}`}
                  onClick={() => setScrambleView('iso')}
                >
                  3D
                </button>
                <button
                  type="button"
                  className={`rubik-view-pill ${scrambleView === 'net' ? 'active' : ''}`}
                  onClick={() => setScrambleView('net')}
                >
                  Siatka 6 ścian
                </button>
              </div>
              <RubikCubeSvg cube={scrambledCube} view={scrambleView} sizePx={155} />
            </div>
          </div>

          <div
            className={`rubik-timer-pad phase-${timerPhase}`}
            role="button"
            tabIndex={0}
            aria-label="Stoper WCA — przytrzymaj i puść, aby wystartować"
            onPointerDown={(e) => {
              e.preventDefault();
              beginHold();
            }}
            onPointerUp={(e) => {
              e.preventDefault();
              releaseHold();
            }}
            onPointerCancel={releaseHold}
          >
            <div className="rubik-timer-display">{formatSolveTime(elapsedMs)}s</div>
            {timerPhase === 'idle' && elapsedMs > 0 && elapsedMs < targetMs && (
              <div className="rubik-sub-goal-banner">
                <Trophy size={14} />
                <span>OGIEŃ! Wynik poniżej {size === 2 ? '10.00s' : '20.00s'}!</span>
              </div>
            )}
            <div className="rubik-timer-hint">
              {timerPhase === 'idle' && 'Przytrzymaj Spację lub dotknij tutaj (0.2s), aby przygotować stoper'}
              {timerPhase === 'holding' && 'Trzymaj jeszcze chwilę...'}
              {timerPhase === 'ready' && 'GOTOWY! Puść, aby zacząć ułożenie!'}
              {timerPhase === 'running' && 'Ułożenie trwa — naciśnij dowolny klawisz / kliknij, aby zatrzymać!'}
            </div>
          </div>

          <div className="rubik-timer-stats-row">
            <div className="rubik-stat-box">
              <span>PB (Rekord)</span>
              <strong className={pbMs !== null && pbMs < targetMs ? 'is-sub' : ''}>
                {pbMs !== null ? `${formatSolveTime(pbMs)}s` : '—'}
              </strong>
            </div>
            <div className="rubik-stat-box">
              <span>Ao5 (Średnia 5)</span>
              <strong className={ao5Ms !== null && ao5Ms < targetMs ? 'is-sub' : ''}>
                {ao5Ms !== null ? `${formatSolveTime(ao5Ms)}s` : '—'}
              </strong>
            </div>
            <div className="rubik-stat-box">
              <span>Ao12 (Średnia 12)</span>
              <strong className={ao12Ms !== null && ao12Ms < targetMs ? 'is-sub' : ''}>
                {ao12Ms !== null ? `${formatSolveTime(ao12Ms)}s` : '—'}
              </strong>
            </div>
            <div className="rubik-stat-box">
              <span>Ułożenia w sesji</span>
              <strong>{solves.length}</strong>
            </div>
          </div>

          {solves.length > 0 && (
            <div className="rubik-solves-history">
              <div className="rubik-solves-head">
                <strong>Historia sesji ({size}×{size})</strong>
                <button
                  type="button"
                  className="check-note-btn danger"
                  onClick={() => setSolves([])}
                >
                  <RotateCcw size={12} />
                  Wyczyść sesję
                </button>
              </div>
              <div className="rubik-solves-chips">
                {solves.slice(0, 15).map((s, idx) => (
                  <div
                    key={s.id}
                    className={`rubik-solve-chip ${s.ms < targetMs ? 'sub-goal' : ''}`}
                    title={`Scramble: ${s.scramble}`}
                  >
                    <span className="solve-idx">#{solves.length - idx}</span>
                    <strong>{formatSolveTime(s.ms)}s</strong>
                    <button
                      type="button"
                      className="solve-del-btn"
                      onClick={() => setSolves((prev) => prev.filter((item) => item.id !== s.id))}
                      aria-label="Usuń wynik"
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <RubikSandbox key={`timer-sb-${size}`} size={size} compact />
        </div>
      )}
    </div>
  );
}
