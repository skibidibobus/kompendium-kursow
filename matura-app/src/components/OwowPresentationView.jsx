import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Maximize2,
  Minimize2,
  Presentation,
  Printer,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  OWOW_PRESENTATION_LIVE_QUIZ,
  OWOW_PRESENTATION_META,
  OWOW_PRESENTATION_SLIDES,
} from '../data/owow/presentationData';
import { OwowPresentationDiagram } from './OwowPresentationDiagrams';

const LETTERS = ['A', 'B', 'C', 'D'];

function setsEqual(selectedArr, correctArr) {
  const a = [...new Set(selectedArr)].sort((x, y) => x - y);
  const b = [...new Set(correctArr)].sort((x, y) => x - y);
  return a.length === b.length && a.every((val, idx) => val === b[idx]);
}

function LiveWarmupQuiz({ onOpenTestBank }) {
  const [qIdx, setQIdx] = useState(0);
  const [selectedMap, setSelectedMap] = useState({});
  const [checkedMap, setCheckedMap] = useState({});

  const current = OWOW_PRESENTATION_LIVE_QUIZ[qIdx];
  const selected = selectedMap[current.id] || [];
  const isChecked = !!checkedMap[current.id];
  const isRight = isChecked && setsEqual(selected, current.correct);

  const solvedCount = OWOW_PRESENTATION_LIVE_QUIZ.filter((q) => checkedMap[q.id]).length;
  const correctCount = OWOW_PRESENTATION_LIVE_QUIZ.filter(
    (q) => checkedMap[q.id] && setsEqual(selectedMap[q.id] || [], q.correct)
  ).length;

  const toggleOption = (optIdx) => {
    if (isChecked) return;
    setSelectedMap((prev) => {
      const curr = prev[current.id] || [];
      const next = curr.includes(optIdx)
        ? curr.filter((i) => i !== optIdx)
        : [...curr, optIdx];
      return { ...prev, [current.id]: next };
    });
  };

  const handleCheck = () => {
    if (selected.length === 0) return;
    setCheckedMap((prev) => ({ ...prev, [current.id]: true }));
  };

  const handleReset = () => {
    setSelectedMap({});
    setCheckedMap({});
    setQIdx(0);
  };

  return (
    <div className="owow-pres-quiz">
      <div className="owow-pres-quiz-head">
        <div className="owow-pres-quiz-tabs" role="tablist" aria-label="Pytania rozgrzewkowe">
          {OWOW_PRESENTATION_LIVE_QUIZ.map((q, idx) => {
            const done = !!checkedMap[q.id];
            const ok = done && setsEqual(selectedMap[q.id] || [], q.correct);
            return (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={idx === qIdx}
                className={`owow-pres-quiz-tab ${idx === qIdx ? 'active' : ''} ${
                  done ? (ok ? 'is-ok' : 'is-bad') : ''
                }`}
                onClick={() => setQIdx(idx)}
              >
                Pyt. {idx + 1}
              </button>
            );
          })}
        </div>
        <div className="owow-pres-quiz-score">
          Wynik: <strong>{correctCount}/{OWOW_PRESENTATION_LIVE_QUIZ.length}</strong>
          {solvedCount > 0 && (
            <button
              type="button"
              className="owow-pres-mini-btn"
              onClick={handleReset}
              title="Wyczyść rozgrzewkę"
            >
              <RotateCcw size={13} />
            </button>
          )}
        </div>
      </div>

      <div className="owow-pres-quiz-tag">{current.tag} · Wielokrotny wybór (0/1 pkt)</div>
      <div className="owow-pres-quiz-q">{current.q}</div>

      <div className="owow-pres-quiz-opts">
        {current.options.map((opt, idx) => {
          const isSelected = selected.includes(idx);
          const isTrueOpt = current.correct.includes(idx);
          let stateClass = '';
          if (isChecked) {
            if (isTrueOpt && isSelected) stateClass = 'opt-hit';
            else if (isTrueOpt && !isSelected) stateClass = 'opt-missed';
            else if (!isTrueOpt && isSelected) stateClass = 'opt-wrong';
          } else if (isSelected) {
            stateClass = 'opt-selected';
          }

          return (
            <button
              key={idx}
              type="button"
              className={`owow-pres-quiz-opt ${stateClass}`}
              onClick={() => toggleOption(idx)}
              aria-pressed={isSelected}
              disabled={isChecked}
            >
              <span className="owow-pres-opt-box" aria-hidden="true">
                {isSelected ? '☑' : '☐'}
              </span>
              <span className="owow-pres-opt-letter">{LETTERS[idx]}.</span>
              <span className="owow-pres-opt-text">{opt}</span>
            </button>
          );
        })}
      </div>

      <div className="owow-pres-quiz-actions">
        {!isChecked ? (
          <button
            type="button"
            className="primary-btn"
            onClick={handleCheck}
            disabled={selected.length === 0}
          >
            Sprawdź odpowiedź (0/1 pkt)
          </button>
        ) : (
          <div className={`owow-pres-quiz-feedback ${isRight ? 'ok' : 'bad'}`}>
            <div className="owow-pres-quiz-feedback-head">
              {isRight ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              <strong>
                {isRight
                  ? '+1 pkt — bezbłędny komplet zaznaczeń.'
                  : `0 pkt — poprawne opcje to: ${current.correct.map((i) => LETTERS[i]).join(', ')}`}
              </strong>
            </div>
            <p>{current.explanation}</p>
          </div>
        )}

        <div className="owow-pres-quiz-nav">
          {qIdx < OWOW_PRESENTATION_LIVE_QUIZ.length - 1 ? (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setQIdx((i) => i + 1)}
            >
              Następne pytanie <ArrowRight size={14} />
            </button>
          ) : (
            onOpenTestBank && (
              <button
                type="button"
                className="primary-btn"
                onClick={onOpenTestBank}
              >
                <Trophy size={15} /> Otwórz Bank 50 Testów (1000 pytań)
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export function OwowPresentationView({
  onOpenTestBank = null,
  initialTab = 'slides',
}) {
  const [activeTab, setActiveTab] = useState(initialTab); // 'slides' | 'plan'
  const [slideIdx, setSlideIdx] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(false);
  const [projectorMode, setProjectorMode] = useState(false);
  const rootRef = useRef(null);

  const totalSlides = OWOW_PRESENTATION_SLIDES.length;
  const slide = OWOW_PRESENTATION_SLIDES[slideIdx] || OWOW_PRESENTATION_SLIDES[0];

  const elapsedEndMin = OWOW_PRESENTATION_SLIDES.slice(0, slideIdx + 1).reduce(
    (sum, s) => sum + s.timeMin,
    0
  );
  const progressPct = Math.round((elapsedEndMin / OWOW_PRESENTATION_META.totalMinutes) * 100);

  const goPrev = () => setSlideIdx((i) => Math.max(0, i - 1));
  const goNext = () => setSlideIdx((i) => Math.min(totalSlides - 1, i + 1));

  const enterProjectorMode = useCallback(async () => {
    setShowSpeakerNotes(false);
    setProjectorMode(true);
    try {
      const el = rootRef.current;
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (el && fsEl !== el) {
        if (el.requestFullscreen) {
          await el.requestFullscreen();
        } else if (el.webkitRequestFullscreen) {
          await el.webkitRequestFullscreen();
        }
      }
    } catch {
      // Fallback to CSS full-viewport projector mode if Fullscreen API is blocked
    }
  }, []);

  const exitProjectorMode = useCallback(async () => {
    setProjectorMode(false);
    try {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (fsEl) {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          await document.webkitExitFullscreen();
        }
      }
    } catch {
      // Ignore fullscreen exit errors
    }
  }, []);

  const toggleProjectorMode = useCallback(() => {
    if (projectorMode) {
      exitProjectorMode();
    } else {
      enterProjectorMode();
    }
  }, [projectorMode, enterProjectorMode, exitProjectorMode]);

  useEffect(() => {
    const onFullscreenChange = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      if (!fsEl) {
        setProjectorMode(false);
      } else if (rootRef.current && fsEl === rootRef.current) {
        setProjectorMode(true);
      }
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
    };
  }, []);

  useEffect(() => {
    if (activeTab !== 'slides') return undefined;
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
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        setSlideIdx((i) => Math.min(totalSlides - 1, i + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setSlideIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        setShowSpeakerNotes((v) => !v);
      } else if (e.key === 'p' || e.key === 'P' || e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleProjectorMode();
      } else if (e.key === 'Escape' && projectorMode) {
        e.preventDefault();
        exitProjectorMode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTab, totalSlides, projectorMode, toggleProjectorMode, exitProjectorMode]);

  const handleJumpToSlide = (idx) => {
    setSlideIdx(idx);
    setActiveTab('slides');
  };

  return (
    <div ref={rootRef} className={`owow-pres-root ${projectorMode ? 'is-projector' : ''}`}>
      {/* Minimalist unified header bar */}
      <div className="owow-pres-topbar">
        {!projectorMode ? (
          <div className="owow-pres-mode-tabs" role="tablist" aria-label="Widok prezentacji OWoW">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'slides'}
              className={`owow-pres-mode-tab ${activeTab === 'slides' ? 'active' : ''}`}
              onClick={() => setActiveTab('slides')}
            >
              <Presentation size={15} />
              <span>Slajdy na rzutnik ({totalSlides})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'plan'}
              className={`owow-pres-mode-tab ${activeTab === 'plan' ? 'active' : ''}`}
              onClick={() => setActiveTab('plan')}
            >
              <FileText size={15} />
              <span>Plan prowadzącego 45 min (w punktach)</span>
            </button>
          </div>
        ) : (
          <div className="owow-pres-quiet-meta tabular-nums">
            Slajd {slide.num} / {totalSlides} · {slide.module} · {slide.timeRange}
          </div>
        )}

        <div className="owow-pres-controls">
          {activeTab === 'slides' && (
            <>
              <button
                type="button"
                className={`owow-pres-ghost-btn ${showSpeakerNotes ? 'is-on' : ''}`}
                onClick={() => setShowSpeakerNotes((v) => !v)}
                title="Pokaż lub ukryj punkty dla prowadzącego (N)"
              >
                {showSpeakerNotes ? <EyeOff size={14} /> : <Eye size={14} />}
                <span>Notatki (N)</span>
              </button>
              <button
                type="button"
                className="owow-pres-ghost-btn is-strong"
                onClick={toggleProjectorMode}
                title="Prawdziwy pełny ekran prezentacji (klawisz F lub P · wyjście: Esc)"
              >
                {projectorMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                <span>{projectorMode ? 'Wyjdź z pełnego ekranu (Esc)' : 'Pełny ekran (F)'}</span>
              </button>
            </>
          )}
          {activeTab === 'plan' && !projectorMode && (
            <button
              type="button"
              className="owow-pres-ghost-btn is-strong"
              onClick={() => {
                if (typeof window !== 'undefined' && window.print) window.print();
              }}
            >
              <Printer size={14} />
              <span>Drukuj / Zapisz PDF</span>
            </button>
          )}
        </div>
      </div>

      {activeTab === 'slides' ? (
        <section className="owow-pres-deck-shell" aria-label="Prezentacja slajdowa OWoW">
          {/* Ultra-thin hairline 45-min progress bar */}
          <div className="owow-pres-hairline-progress" aria-hidden="true">
            <div className="owow-pres-hairline-fill" style={{ width: `${progressPct}%` }} />
          </div>

          {/* Editorial 16:9 Slide Stage */}
          <article className="owow-pres-stage">
            <header className="owow-pres-slide-header">
              <div className="owow-pres-slide-meta tabular-nums">
                <span className="owow-pres-slide-idx">
                  {String(slide.num).padStart(2, '0')} / {totalSlides}
                </span>
                <span className="owow-pres-meta-sep">·</span>
                <span>{slide.module}</span>
                <span className="owow-pres-meta-sep">·</span>
                <span>{slide.timeRange}</span>
                <span className="owow-pres-meta-sep">·</span>
                <span className="owow-pres-roi-text">{slide.roiTag}</span>
              </div>
              <h2 className="owow-pres-slide-title">{slide.title}</h2>
              <p className="owow-pres-slide-lead">{slide.lead}</p>
            </header>

            <div className="owow-pres-slide-body">
              <div className="owow-pres-slide-points">
                <ul className="owow-pres-bullets">
                  {slide.keyPoints.map((pt, idx) => (
                    <li key={idx}>
                      <span className="owow-pres-bullet-idx tabular-nums">0{idx + 1}</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="owow-pres-slide-visual">
                {slide.diagramId === 'live-quiz' ? (
                  <LiveWarmupQuiz onOpenTestBank={onOpenTestBank} />
                ) : (
                  <OwowPresentationDiagram diagramId={slide.diagramId} />
                )}
              </div>
            </div>

            <footer className="owow-pres-slide-footer">
              <button
                type="button"
                className="owow-pres-ghost-btn"
                onClick={goPrev}
                disabled={slideIdx === 0}
              >
                <ArrowLeft size={15} />
                <span>Poprzedni</span>
              </button>

              <div className="owow-pres-slide-dots" role="navigation" aria-label="Wybór slajdu">
                {OWOW_PRESENTATION_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`owow-pres-dot tabular-nums ${idx === slideIdx ? 'active' : ''}`}
                    onClick={() => setSlideIdx(idx)}
                    title={`Slajd ${s.num}: ${s.title} (${s.timeRange})`}
                    aria-label={`Slajd ${s.num}: ${s.title}`}
                    aria-current={idx === slideIdx ? 'step' : undefined}
                  >
                    {s.num}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="owow-pres-ghost-btn is-strong"
                onClick={goNext}
                disabled={slideIdx === totalSlides - 1}
              >
                <span>Następny</span>
                <ArrowRight size={15} />
              </button>
            </footer>
          </article>

          {/* Optional Presenter Notes Drawer (hidden by default so the slide stays clean) */}
          {showSpeakerNotes && (
            <aside className="owow-pres-speaker" aria-label="Notatki prowadzącego do slajdu">
              <div className="owow-pres-speaker-head">
                <strong>Co omówić na tym slajdzie</strong>
                <span className="owow-pres-speaker-time tabular-nums">
                  {slide.timeRange} ({slide.timeMin} min)
                </span>
              </div>
              <ul className="owow-pres-speaker-list">
                {slide.speakerBullets.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <div className="owow-pres-skip-note">
                <strong>Pomiń, aby zmieścić się w 45 min:</strong> {slide.skipNote}
              </div>
            </aside>
          )}
        </section>
      ) : (
        /* Clean Editorial 45-Minute Instructor Outline */
        <section className="owow-pres-plan" aria-label="Scenariusz prowadzącego 45 minut">
          <div className="owow-pres-plan-hero">
            <div>
              <div className="owow-pres-slide-meta">
                SCENARIUSZ 45 MINUT · PARETO 80/20 · CEL: {OWOW_PRESENTATION_META.targetScore}
              </div>
              <h2 className="owow-pres-plan-title">{OWOW_PRESENTATION_META.title}</h2>
              <p className="owow-pres-plan-sub">{OWOW_PRESENTATION_META.subtitle}</p>
            </div>
          </div>

          <div className="owow-pres-skipped-box">
            <div className="owow-pres-skipped-title">
              Co świadomie pomijamy w wariancie 45-minutowym (niskie ROI):
            </div>
            <ul>
              {OWOW_PRESENTATION_META.skippedLowRoi.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="owow-pres-plan-list">
            {OWOW_PRESENTATION_SLIDES.map((s, idx) => (
              <article key={s.id} className="owow-pres-plan-card">
                <div className="owow-pres-plan-card-head">
                  <div className="owow-pres-slide-meta tabular-nums">
                    <span className="owow-pres-slide-idx">Slajd {s.num}</span>
                    <span className="owow-pres-meta-sep">·</span>
                    <span>{s.timeRange} ({s.timeMin} min)</span>
                    <span className="owow-pres-meta-sep">·</span>
                    <span>{s.module}</span>
                    <span className="owow-pres-meta-sep">·</span>
                    <span className="owow-pres-roi-text">{s.roiTag}</span>
                  </div>
                  <button
                    type="button"
                    className="owow-pres-ghost-btn"
                    onClick={() => handleJumpToSlide(idx)}
                  >
                    Otwórz slajd {s.num} <ArrowRight size={13} />
                  </button>
                </div>

                <h3 className="owow-pres-plan-card-title">{s.title}</h3>

                <div className="owow-pres-plan-cols">
                  <div>
                    <div className="owow-d-eyebrow">CO OMÓWIĆ Z GRUPĄ</div>
                    <ul className="owow-pres-speaker-list">
                      {s.speakerBullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="owow-d-eyebrow">KLUCZOWE PUNKTY NA SLAJDZIE</div>
                    <ul className="owow-pres-plan-facts">
                      {s.keyPoints.map((kp, kIdx) => (
                        <li key={kIdx}>{kp}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="owow-pres-skip-note">
                  <strong>Pomiń na tym slajdzie:</strong> {s.skipNote}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
