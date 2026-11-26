import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
} from 'lucide-react';
import {
  applyAlgorithm,
  createSolvedCube,
  parseMoves,
} from '../data/rubik/cubeEngine';
import { RubikCubeSvg } from './RubikCubeSvg';
import { MathText } from './MathText';

function getMoveColorClass(token) {
  const base = token?.[0] || '';
  if (base === 'R' || base === 'r') return 'mv-r';
  if (base === 'U' || base === 'u') return 'mv-u';
  if (base === 'F' || base === 'f') return 'mv-f';
  if (base === 'L' || base === 'l') return 'mv-l';
  if (base === 'B' || base === 'b') return 'mv-b';
  if (base === 'D' || base === 'd') return 'mv-d';
  return 'mv-m';
}

export function RubikCaseLab({
  item,
  isCompleted = false,
  onToggleComplete = null,
  compact = false,
}) {
  const size = item?.size === 2 ? 2 : 3;
  const algMoves = useMemo(() => parseMoves(item?.alg || ''), [item?.alg]);
  const startCube = useMemo(
    () => applyAlgorithm(createSolvedCube(size), item?.setup || ''),
    [size, item?.setup]
  );

  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [viewMode, setViewMode] = useState(item?.view || 'iso');
  const [showAlg, setShowAlg] = useState(true);
  const [copiedSetup, setCopiedSetup] = useState(false);

  // Reset step when item changes
  useEffect(() => {
    setStepIndex(0);
    setPlaying(false);
    setViewMode(item?.view || 'iso');
  }, [item?.id, item?.view]);

  // Auto-playback stepper
  useEffect(() => {
    if (!playing) return undefined;
    if (stepIndex >= algMoves.length) {
      setPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => {
      setStepIndex((prev) => {
        if (prev + 1 >= algMoves.length) {
          setPlaying(false);
          return algMoves.length;
        }
        return prev + 1;
      });
    }, 650);
    return () => clearTimeout(timer);
  }, [playing, stepIndex, algMoves.length]);

  const currentCube = useMemo(() => {
    if (stepIndex <= 0) return startCube;
    return applyAlgorithm(startCube, algMoves.slice(0, stepIndex));
  }, [startCube, algMoves, stepIndex]);

  const activeMove = stepIndex > 0 ? algMoves[stepIndex - 1] : '';
  const activeMask =
    viewMode === 'top' && item?.mask === 'oll' && stepIndex === 0 ? 'oll' : null;

  const handleCopySetup = () => {
    const text = item?.setup || '';
    if (!text) return;
    navigator?.clipboard?.writeText(text);
    setCopiedSetup(true);
    setTimeout(() => setCopiedSetup(false), 1800);
  };

  const handlePlayToggle = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (stepIndex >= algMoves.length) {
      setStepIndex(0);
    }
    setPlaying(true);
  };

  return (
    <article className={`rubik-case-lab ${compact ? 'compact' : ''} ${isCompleted ? 'completed' : ''}`}>
      <div className="rubik-case-head">
        <div>
          <div className="rubik-case-badges">
            <span className="note-badge">{item.badge || `${size}×${size}`}</span>
            {item.targetTime && (
              <span className="rubik-target-pill">
                <Timer size={12} />
                Cel: {item.targetTime}
              </span>
            )}
          </div>
          <h3 className="rubik-case-title">{item.title}</h3>
          {item.recognition && (
            <p className="rubik-case-recog">
              <strong>Rozpoznanie:</strong> <MathText text={item.recognition} />
            </p>
          )}
        </div>

        {onToggleComplete && (
          <button
            type="button"
            className={`check-note-btn ${isCompleted ? 'checked' : ''}`}
            onClick={onToggleComplete}
          >
            <Check size={14} />
            {isCompleted ? 'Umiem (+XP)' : 'Oznacz jako opanowane'}
          </button>
        )}
      </div>

      {item.setup && (
        <div className="rubik-scramble-box">
          <div className="rubik-scramble-label">
            <span>Przygotuj na ułożonej kostce (żółty GÓRA, zielony PRZÓD):</span>
            <button
              type="button"
              className="rubik-copy-btn"
              onClick={handleCopySetup}
              title="Kopiuj scramble"
            >
              {copiedSetup ? <Check size={12} /> : <Copy size={12} />}
              {copiedSetup ? 'Skopiowano' : 'Kopiuj'}
            </button>
          </div>
          <code className="rubik-scramble-code">{item.setup}</code>
        </div>
      )}

      <div className="rubik-case-body">
        <div className="rubik-visual-col">
          <div className="rubik-view-pills" role="group" aria-label="Widok kostki">
            {[
              { id: 'iso', label: '3D' },
              { id: 'top', label: 'Góra' },
              { id: 'net', label: 'Siatka 6 ścian' },
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                className={`rubik-view-pill ${viewMode === v.id ? 'active' : ''}`}
                onClick={() => setViewMode(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>

          <RubikCubeSvg
            cube={currentCube}
            view={viewMode}
            mask={activeMask}
            activeMove={activeMove}
            sizePx={compact ? 175 : 200}
          />

          <div className="rubik-step-status">
            {stepIndex === 0
              ? 'Stan początkowy (po scramble)'
              : stepIndex === algMoves.length
                ? `Gotowe! (${algMoves.length}/${algMoves.length})`
                : `Krok ${stepIndex}/${algMoves.length}: ruch ${activeMove}`}
          </div>

          <div className="rubik-playback-bar">
            <button
              type="button"
              className="rubik-ctrl-btn"
              onClick={() => {
                setPlaying(false);
                setStepIndex(0);
              }}
              title="Resetuj do początku"
              aria-label="Resetuj"
            >
              <RotateCcw size={14} />
            </button>
            <button
              type="button"
              className="rubik-ctrl-btn"
              onClick={() => {
                setPlaying(false);
                setStepIndex((s) => Math.max(0, s - 1));
              }}
              disabled={stepIndex === 0}
              title="Poprzedni ruch"
              aria-label="Poprzedni ruch"
            >
              <ChevronLeft size={15} />
            </button>
            <button
              type="button"
              className="rubik-ctrl-btn primary"
              onClick={handlePlayToggle}
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
              <span>{playing ? 'Pauza' : 'Odtwórz'}</span>
            </button>
            <button
              type="button"
              className="rubik-ctrl-btn"
              onClick={() => {
                setPlaying(false);
                setStepIndex((s) => Math.min(algMoves.length, s + 1));
              }}
              disabled={stepIndex >= algMoves.length}
              title="Następny ruch"
              aria-label="Następny ruch"
            >
              <ChevronRight size={15} />
            </button>
            <button
              type="button"
              className="rubik-ctrl-btn"
              onClick={() => {
                setPlaying(false);
                setStepIndex(algMoves.length);
              }}
              disabled={stepIndex >= algMoves.length}
              title="Pokaż efekt końcowy"
            >
              Koniec
            </button>
          </div>
        </div>

        <div className="rubik-alg-col">
          <div className="rubik-alg-header">
            <span className="rubik-alg-label">Algorytm ({algMoves.length} ruchów):</span>
            <button
              type="button"
              className="rubik-copy-btn"
              onClick={() => setShowAlg((v) => !v)}
            >
              {showAlg ? <EyeOff size={12} /> : <Eye size={12} />}
              {showAlg ? 'Ukryj do testu' : 'Pokaż algorytm'}
            </button>
          </div>

          {showAlg ? (
            <div className="rubik-move-chips">
              {algMoves.map((mv, idx) => {
                const isDone = idx < stepIndex;
                const isCurr = idx === stepIndex - 1;
                return (
                  <button
                    key={`${mv}-${idx}`}
                    type="button"
                    className={`rubik-move-chip ${getMoveColorClass(mv)} ${isDone ? 'done' : ''} ${isCurr ? 'current' : ''}`}
                    onClick={() => {
                      setPlaying(false);
                      setStepIndex(idx + 1);
                    }}
                    title={`Skocz do kroku ${idx + 1}: ${mv}`}
                  >
                    {mv}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rubik-alg-hidden-box">
              Algorytm ukryty — wykonaj go z pamięci na swojej kostce i sprawdź w 3D przyciskiem „Koniec”.
            </div>
          )}

          {item.fingertrick && (
            <div className="rubik-tip-box">
              <strong>Fingertrick & rytm:</strong> <MathText text={item.fingertrick} />
            </div>
          )}

          {item.memoryHook && (
            <div className="rubik-hook-box">
              <Sparkles size={14} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Haczyk pamięciowy:</strong> <MathText text={item.memoryHook} />
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
