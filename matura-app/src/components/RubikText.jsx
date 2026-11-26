import { MathText } from './MathText';
import { parseMoves } from '../data/rubik/cubeEngine';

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

/**
 * Renders text for the Rubik Academy, turning backticked move sequences like `R U R' U'`
 * into color-coded speedcuber move chips while supporting **bold** and $math$.
 */
export function RubikText({ text, className = '' }) {
  if (text === null || text === undefined) return null;
  const str = String(text);
  if (!str.includes('`')) {
    return <MathText text={str} className={className} />;
  }

  const parts = str.split(/(`[^`]+`)/g);
  const nodes = parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      const inner = part.slice(1, -1).trim();
      const moves = parseMoves(inner);
      // Only style as move chips if all space-separated tokens are valid cube moves
      const rawTokens = inner.replace(/[()[\],]/g, ' ').trim().split(/\s+/).filter(Boolean);
      if (moves.length > 0 && moves.length === rawTokens.length) {
        return (
          <span key={`mvg-${idx}`} className="rubik-inline-moves">
            {moves.map((mv, mIdx) => (
              <span key={`mv-${idx}-${mIdx}`} className={`rubik-inline-chip ${getMoveColorClass(mv)}`}>
                {mv}
              </span>
            ))}
          </span>
        );
      }
      return (
        <code key={`cd-${idx}`} className="rubik-inline-code">
          {inner}
        </code>
      );
    }
    return <MathText key={`tx-${idx}`} text={part} />;
  });

  return className ? <span className={className}>{nodes}</span> : <>{nodes}</>;
}
