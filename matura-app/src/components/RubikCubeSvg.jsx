import { getFaceGrid, WCA_COLORS } from '../data/rubik/cubeEngine';

function colorHex(code, mask = null, topColor = 'Y') {
  if (mask === 'oll' && code !== topColor) {
    return WCA_COLORS.X;
  }
  return WCA_COLORS[code] || WCA_COLORS.X;
}

function pts(coords) {
  return coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

function IsoCube({ cube, mask, activeMove, sizePx }) {
  const n = cube.size;
  const uGrid = getFaceGrid(cube, 'U');
  const fGrid = getFaceGrid(cube, 'F');
  const rGrid = getFaceGrid(cube, 'R');
  const topColor = n === 3 ? uGrid[1][1] : 'Y';

  const S = 86;
  const dx = S * 0.866;
  const dy = S * 0.5;
  const cx = 110;
  const cy = 112;

  const pU = (u, v) => [cx + (u - v) * dx, cy - 2 * dy + (u + v) * dy];
  const pF = (u, v) => [cx - dx + u * dx, cy - dy + u * dy + v * S];
  const pR = (u, v) => [cx + u * dx, cy - u * dy + v * S];

  const renderCells = (grid, proj, faceKey) => {
    const pad = 0.09;
    const cells = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const u0 = (c + pad) / n;
        const u1 = (c + 1 - pad) / n;
        const v0 = (r + pad) / n;
        const v1 = (r + 1 - pad) / n;
        const poly = [proj(u0, v0), proj(u1, v0), proj(u1, v1), proj(u0, v1)];
        const fill = colorHex(grid[r][c], mask, topColor);
        cells.push(
          <polygon
            key={`${faceKey}-${r}-${c}`}
            points={pts(poly)}
            fill={fill}
            stroke="#0b0e14"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        );
      }
    }
    return cells;
  };

  const baseMove = activeMove ? activeMove[0] : '';

  return (
    <svg
      width={sizePx}
      height={sizePx}
      viewBox="0 0 220 220"
      className="rubik-svg-cube"
      role="img"
      aria-label={`Wizualizacja kostki ${n}x${n} w 3D`}
    >
      {/* Cube plastic housing */}
      <polygon
        points={pts([pU(0, 0), pU(1, 0), pR(1, 1), pR(0, 1), pF(0, 1), pF(0, 0)])}
        fill="#12161f"
        stroke="var(--border)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Subtle face shading */}
      <polygon points={pts([pU(0, 0), pU(1, 0), pU(1, 1), pU(0, 1)])} fill="#181d28" />
      <polygon points={pts([pF(0, 0), pF(1, 0), pF(1, 1), pF(0, 1)])} fill="#12161f" />
      <polygon points={pts([pR(0, 0), pR(1, 0), pR(1, 1), pR(0, 1)])} fill="#0e121a" />

      {renderCells(uGrid, pU, 'U')}
      {renderCells(fGrid, pF, 'F')}
      {renderCells(rGrid, pR, 'R')}

      {/* Subtle face labels at corners */}
      <text x={cx} y={cy - 2 * dy - 6} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        GÓRA (U)
      </text>
      <text x={cx - dx * 0.55} y={cy + S + 11} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        PRZÓD (F)
      </text>
      <text x={cx + dx * 0.55} y={cy + S + 11} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-muted)">
        PRAWA (R)
      </text>

      {activeMove && (
        <g transform="translate(174, 24)">
          <rect x="-24" y="-14" width="48" height="24" rx="8" fill="var(--accent)" />
          <text
            x="0"
            y="2"
            textAnchor="middle"
            fontSize="12"
            fontWeight="800"
            fontFamily="var(--font-mono)"
            fill="#111317"
          >
            {activeMove}
          </text>
          {baseMove && (
            <title>Aktualny ruch: {activeMove}</title>
          )}
        </g>
      )}
    </svg>
  );
}

function TopViewCube({ cube, mask, sizePx }) {
  const n = cube.size;
  const uGrid = getFaceGrid(cube, 'U');
  const bGrid = getFaceGrid(cube, 'B');
  const fGrid = getFaceGrid(cube, 'F');
  const lGrid = getFaceGrid(cube, 'L');
  const rGrid = getFaceGrid(cube, 'R');
  const topColor = n === 3 ? uGrid[1][1] : 'Y';

  const cell = n === 2 ? 48 : 34;
  const gap = 4;
  const gridSize = n * cell + (n - 1) * gap;
  const barThick = 12;
  const offset = 36;
  const total = offset * 2 + gridSize;

  // Side bars around U:
  // Top bar (B top row, reversed left->right because looking at B from back flips x!)
  const bTopRow = [...bGrid[0]].reverse();
  const fTopRow = fGrid[0];
  const lTopRow = lGrid[0];
  const rTopRow = [...rGrid[0]].reverse();

  return (
    <svg
      width={sizePx}
      height={sizePx}
      viewBox={`0 0 ${total} ${total}`}
      className="rubik-svg-cube"
      role="img"
      aria-label={`Widok z góry ${n}x${n} (OLL/PLL)`}
    >
      <rect
        x={offset - 8}
        y={offset - 8}
        width={gridSize + 16}
        height={gridSize + 16}
        rx="12"
        fill="#12161f"
        stroke="var(--border)"
        strokeWidth="2"
      />

      {/* U grid */}
      {uGrid.map((row, r) =>
        row.map((c, col) => (
          <rect
            key={`u-${r}-${col}`}
            x={offset + col * (cell + gap)}
            y={offset + r * (cell + gap)}
            width={cell}
            height={cell}
            rx="5"
            fill={colorHex(c, mask, topColor)}
            stroke="#0b0e14"
            strokeWidth="1.2"
          />
        ))
      )}

      {/* B top bar (above) */}
      {bTopRow.map((c, idx) => (
        <rect
          key={`b-${idx}`}
          x={offset + idx * (cell + gap)}
          y={offset - barThick - 12}
          width={cell}
          height={barThick}
          rx="4"
          fill={colorHex(c, mask, topColor)}
          stroke="#0b0e14"
          strokeWidth="1"
        />
      ))}

      {/* F top bar (below - front side facing user) */}
      {fTopRow.map((c, idx) => (
        <rect
          key={`f-${idx}`}
          x={offset + idx * (cell + gap)}
          y={offset + gridSize + 12}
          width={cell}
          height={barThick}
          rx="4"
          fill={colorHex(c, mask, topColor)}
          stroke="#0b0e14"
          strokeWidth="1"
        />
      ))}

      {/* L top bar (left) */}
      {lTopRow.map((c, idx) => (
        <rect
          key={`l-${idx}`}
          x={offset - barThick - 12}
          y={offset + idx * (cell + gap)}
          width={barThick}
          height={cell}
          rx="4"
          fill={colorHex(c, mask, topColor)}
          stroke="#0b0e14"
          strokeWidth="1"
        />
      ))}

      {/* R top bar (right) */}
      {rTopRow.map((c, idx) => (
        <rect
          key={`r-${idx}`}
          x={offset + gridSize + 12}
          y={offset + idx * (cell + gap)}
          width={barThick}
          height={cell}
          rx="4"
          fill={colorHex(c, mask, topColor)}
          stroke="#0b0e14"
          strokeWidth="1"
        />
      ))}

      <text
        x={total / 2}
        y={total - 4}
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="var(--text-muted)"
      >
        PRZÓD (F)
      </text>
    </svg>
  );
}

function NetViewCube({ cube, sizePx }) {
  const n = cube.size;
  const cell = n === 2 ? 18 : 13;
  const gap = 2;
  const facePx = n * cell + (n - 1) * gap;
  const faceGap = 8;
  const pad = 12;
  const w = pad * 2 + facePx * 4 + faceGap * 3;
  const h = pad * 2 + facePx * 3 + faceGap * 2;

  const faces = [
    { key: 'U', col: 1, row: 0 },
    { key: 'L', col: 0, row: 1 },
    { key: 'F', col: 1, row: 1 },
    { key: 'R', col: 2, row: 1 },
    { key: 'B', col: 3, row: 1 },
    { key: 'D', col: 1, row: 2 },
  ];

  return (
    <svg
      width={Math.round(sizePx * 1.28)}
      height={sizePx}
      viewBox={`0 0 ${w} ${h}`}
      className="rubik-svg-cube"
      role="img"
      aria-label={`Siatka 6 ścian kostki ${n}x${n}`}
    >
      {faces.map(({ key, col, row }) => {
        const fx = pad + col * (facePx + faceGap);
        const fy = pad + row * (facePx + faceGap);
        const grid = getFaceGrid(cube, key);
        return (
          <g key={key}>
            <rect
              x={fx - 3}
              y={fy - 3}
              width={facePx + 6}
              height={facePx + 6}
              rx="4"
              fill="#12161f"
              stroke="var(--border)"
              strokeWidth="1"
            />
            {grid.map((rArr, r) =>
              rArr.map((c, cIdx) => (
                <rect
                  key={`${key}-${r}-${cIdx}`}
                  x={fx + cIdx * (cell + gap)}
                  y={fy + r * (cell + gap)}
                  width={cell}
                  height={cell}
                  rx="2.5"
                  fill={WCA_COLORS[c] || WCA_COLORS.X}
                  stroke="#0b0e14"
                  strokeWidth="0.7"
                />
              ))
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function RubikCubeSvg({
  cube,
  view = 'iso',
  mask = null,
  activeMove = '',
  sizePx = 200,
  className = '',
}) {
  if (!cube) return null;
  return (
    <div className={`rubik-svg-wrap ${className}`}>
      {view === 'top' ? (
        <TopViewCube cube={cube} mask={mask} sizePx={sizePx} />
      ) : view === 'net' ? (
        <NetViewCube cube={cube} sizePx={sizePx} />
      ) : (
        <IsoCube cube={cube} mask={mask} activeMove={activeMove} sizePx={sizePx} />
      )}
    </div>
  );
}
