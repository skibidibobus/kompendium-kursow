import { useState } from 'react';
import { CheckCircle2, Gamepad2, RotateCcw, Shuffle, Undo2 } from 'lucide-react';
import {
  applyMove,
  createSolvedCube,
  generateWcaScramble,
  isCubeSolved,
} from '../data/rubik/cubeEngine';
import { RubikCubeSvg } from './RubikCubeSvg';

const MOVES_2X2 = ['R', "R'", 'U', "U'", 'F', "F'", 'L', "L'", 'D', "D'"];
const MOVES_3X3 = ['R', "R'", 'U', "U'", 'F', "F'", 'L', "L'", 'D', "D'", 'B', "B'", "M'", 'M2'];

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

export function RubikSandbox({ size = 3, compact = false }) {
  const [cube, setCube] = useState(() => createSolvedCube(size));
  const [history, setHistory] = useState([]);
  const [viewMode, setViewMode] = useState('iso');

  const buttons = size === 2 ? MOVES_2X2 : MOVES_3X3;
  const solved = isCubeSolved(cube);

  const handleMove = (mv) => {
    setCube((prev) => applyMove(prev, mv));
    setHistory((prev) => [...prev.slice(-23), mv]);
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    const base = last[0];
    const mod = last.slice(1);
    const inv = mod === '2' ? last : mod === "'" ? base : `${base}'`;
    setCube((prev) => applyMove(prev, inv));
    setHistory((prev) => prev.slice(0, -1));
  };

  const handleScramble = () => {
    const scr = generateWcaScramble(size, size === 2 ? 9 : 16);
    let next = createSolvedCube(size);
    for (const m of scr.split(' ')) {
      next = applyMove(next, m);
    }
    setCube(next);
    setHistory([]);
  };

  const handleReset = () => {
    setCube(createSolvedCube(size));
    setHistory([]);
  };

  return (
    <section className={`rubik-sandbox-card ${compact ? 'compact' : ''}`}>
      <div className="rubik-sandbox-head">
        <div className="rubik-sandbox-title">
          <Gamepad2 size={18} style={{ color: 'var(--accent)' }} />
          <div>
            <h3>Interaktywna Kostka {size}×{size} — Przetestuj ruchy na żywo</h3>
            <p>Klikaj przyciski ruchów (np. R → U → R&apos; → U&apos;) i patrz, jak reaguje kostka!</p>
          </div>
        </div>

        <div className="rubik-sandbox-actions">
          <button type="button" className="rubik-copy-btn" onClick={handleUndo} disabled={history.length === 0}>
            <Undo2 size={13} />
            Cofnij
          </button>
          <button type="button" className="rubik-copy-btn" onClick={handleScramble}>
            <Shuffle size={13} />
            Pomieszaj
          </button>
          <button type="button" className="rubik-copy-btn" onClick={handleReset}>
            <RotateCcw size={13} />
            Ułożona
          </button>
        </div>
      </div>

      <div className="rubik-sandbox-body">
        <div className="rubik-sandbox-stage">
          <div className="rubik-view-pills" style={{ marginBottom: 6 }}>
            {[
              { id: 'iso', label: '3D' },
              { id: 'top', label: 'Góra' },
              { id: 'net', label: '6 ścian' },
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
            cube={cube}
            view={viewMode}
            activeMove={history[history.length - 1] || ''}
            sizePx={compact ? 165 : 195}
          />
          {solved && history.length > 0 && (
            <div className="rubik-solved-pill">
              <CheckCircle2 size={14} />
              Kostka ułożona!
            </div>
          )}
        </div>

        <div className="rubik-sandbox-controls">
          <div className="rubik-sandbox-pad-label">Kliknij ruch, żeby obrócić ścianę:</div>
          <div className="rubik-sandbox-btns">
            {buttons.map((mv) => (
              <button
                key={mv}
                type="button"
                className={`rubik-move-chip ${getMoveColorClass(mv)}`}
                onClick={() => handleMove(mv)}
              >
                {mv}
              </button>
            ))}
          </div>

          <div className="rubik-sandbox-presets">
            <span>Szybkie combo:</span>
            <button
              type="button"
              className="rubik-copy-btn"
              onClick={() => ["R", "U", "R'", "U'"].forEach(handleMove)}
            >
              + Sexy Move
            </button>
            <button
              type="button"
              className="rubik-copy-btn"
              onClick={() => ["R'", "F", "R", "F'"].forEach(handleMove)}
            >
              + Sledgehammer
            </button>
          </div>

          <div className="rubik-history-strip">
            <span className="rubik-history-label">Twoje ruchy:</span>
            {history.length === 0 ? (
              <span className="rubik-history-empty">Kliknij dowolny ruch powyżej...</span>
            ) : (
              <code>{history.join(' ')}</code>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
