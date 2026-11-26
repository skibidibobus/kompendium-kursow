import { SvgDefs } from '../../fizyka/diagrams/svgPrimitives';
import {
  applyAlgorithm,
  createSolvedCube,
  getFaceGrid,
  invertAlgorithm,
} from '../cubeEngine';

function MiniTopOll({ size, alg, title, sub, x, y }) {
  const cube = applyAlgorithm(createSolvedCube(size), invertAlgorithm(alg));
  const u = getFaceGrid(cube, 'U');
  const b = [...getFaceGrid(cube, 'B')[0]].reverse();
  const f = getFaceGrid(cube, 'F')[0];
  const l = getFaceGrid(cube, 'L')[0];
  const r = [...getFaceGrid(cube, 'R')[0]].reverse();

  const cell = size === 2 ? 22 : 14;
  const gap = 2;
  const gSize = size * cell + (size - 1) * gap;
  const bar = 6;
  const ox = x + 16;
  const oy = y + 14;

  const col = (c) => (c === 'Y' ? '#facc15' : '#334155');

  return (
    <g>
      <rect x={x} y={y} width={104} height={116} rx="10" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1.2" />
      <rect x={ox - 4} y={oy - 4} width={gSize + 8} height={gSize + 8} rx="5" fill="#12161f" />

      {u.map((row, rIdx) =>
        row.map((c, cIdx) => (
          <rect
            key={`u-${rIdx}-${cIdx}`}
            x={ox + cIdx * (cell + gap) + (104 - 32 - gSize) / 2}
            y={oy + rIdx * (cell + gap)}
            width={cell}
            height={cell}
            rx="2.5"
            fill={col(c)}
          />
        ))
      )}
      {b.map((c, i) => (
        <rect
          key={`b-${i}`}
          x={ox + i * (cell + gap) + (104 - 32 - gSize) / 2}
          y={oy - bar - 5}
          width={cell}
          height={bar}
          rx="2"
          fill={col(c)}
        />
      ))}
      {f.map((c, i) => (
        <rect
          key={`f-${i}`}
          x={ox + i * (cell + gap) + (104 - 32 - gSize) / 2}
          y={oy + gSize + 5}
          width={cell}
          height={bar}
          rx="2"
          fill={col(c)}
        />
      ))}
      {l.map((c, i) => (
        <rect
          key={`l-${i}`}
          x={ox + (104 - 32 - gSize) / 2 - bar - 5}
          y={oy + i * (cell + gap)}
          width={bar}
          height={cell}
          rx="2"
          fill={col(c)}
        />
      ))}
      {r.map((c, i) => (
        <rect
          key={`r-${i}`}
          x={ox + (104 - 32 - gSize) / 2 + gSize + 5}
          y={oy + i * (cell + gap)}
          width={bar}
          height={cell}
          rx="2"
          fill={col(c)}
        />
      ))}

      <text x={x + 52} y={y + 84} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
        {title}
      </text>
      <text x={x + 52} y={y + 100} textAnchor="middle" fontSize="8.5" fontFamily="var(--font-mono)" fill="var(--accent)">
        {sub}
      </text>
    </g>
  );
}

export const RUBIK_DIAGRAMS = {
  'svg-rubik-anatomy-3x3': () => (
    <svg viewBox="0 0 560 250" className="physics-svg" style={{ maxWidth: 560 }}>
      <SvgDefs idPrefix="r-anat" />
      <rect x="0" y="0" width="560" height="250" rx="12" fill="url(#r-anat-grid)" />

      {/* Left: 3 types of pieces */}
      <g transform="translate(24, 24)">
        <rect x="0" y="0" width="155" height="202" rx="10" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="77" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">1. CENTRUM (6 szt.)</text>
        <rect x="57" y="40" width="40" height="40" rx="6" fill="#22c55e" stroke="#0b0e14" strokeWidth="2" />
        <circle cx="77" cy="60" r="6" fill="#0b0e14" fillOpacity="0.25" />
        <text x="77" y="102" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">1 kolor • na osi obrotu</text>
        <text x="77" y="118" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">NIGDY nie zmienia</text>
        <text x="77" y="133" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">pozycji wzgl. innych!</text>
        <text x="77" y="160" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Wyznacza kolor ściany.</text>
        <text x="77" y="176" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Biały ↔ Żółty</text>
        <text x="77" y="190" textAnchor="middle" fontSize="10" fill="var(--text-muted)">Zielony ↔ Niebieski</text>
      </g>

      {/* Middle: Edge */}
      <g transform="translate(198, 24)">
        <rect x="0" y="0" width="164" height="202" rx="10" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="82" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">2. KRAWĘDŹ (12 szt.)</text>
        <polygon points="82,38 112,55 82,72 52,55" fill="#f8fafc" stroke="#0b0e14" strokeWidth="1.8" />
        <polygon points="52,55 82,72 82,102 52,85" fill="#22c55e" stroke="#0b0e14" strokeWidth="1.8" />
        <text x="82" y="124" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">2 kolory • między</text>
        <text x="82" y="140" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">dwoma centrami</text>
        <text x="82" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--success)">Tworzy Krzyż i</text>
        <text x="82" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--success)">środkową warstwę F2L</text>
      </g>

      {/* Right: Corner */}
      <g transform="translate(380, 24)">
        <rect x="0" y="0" width="156" height="202" rx="10" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="78" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text)">3. NAROŻNIK (8 szt.)</text>
        <polygon points="78,36 106,52 78,68 50,52" fill="#facc15" stroke="#0b0e14" strokeWidth="1.8" />
        <polygon points="50,52 78,68 78,100 50,84" fill="#22c55e" stroke="#0b0e14" strokeWidth="1.8" />
        <polygon points="78,68 106,52 106,84 78,100" fill="#f97316" stroke="#0b0e14" strokeWidth="1.8" />
        <text x="78" y="124" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">3 kolory • w rogach</text>
        <text x="78" y="140" textAnchor="middle" fontSize="10.5" fill="var(--text-muted)">kostki</text>
        <text x="78" y="164" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#38bdf8">Kostka 2×2 ma</text>
        <text x="78" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#38bdf8">TYLKO 8 narożników!</text>
      </g>
    </svg>
  ),

  'svg-rubik-notation': () => (
    <svg viewBox="0 0 560 270" className="physics-svg" style={{ maxWidth: 560 }}>
      <SvgDefs idPrefix="r-not" />
      <rect x="0" y="0" width="560" height="270" rx="12" fill="url(#r-not-grid)" />
      <text x="280" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Notacja WCA: Litera = 90° zgodnie ze wskazówkami zegara (patrząc NA tę ścianę)
      </text>

      {[
        { code: 'R / R\'', title: 'Right (Prawa)', desc: 'R = od siebie w górę', desc2: 'R\' = do siebie w dół', color: '#ef4444', arrow: '↑ R   ↓ R\'' },
        { code: 'L / L\'', title: 'Left (Lewa)', desc: 'L = do siebie w dół', desc2: 'L\' = od siebie w górę', color: '#f97316', arrow: '↓ L   ↑ L\'' },
        { code: 'U / U\'', title: 'Up (Góra)', desc: 'U = w lewo (wskaz. zeg.)', desc2: 'U\' = w prawo (lewy palec)', color: '#facc15', arrow: '← U   → U\'' },
        { code: 'D / D\'', title: 'Down (Dół)', desc: 'D = w prawo (od lewej)', desc2: 'D\' = w lewo (od prawej)', color: '#94a3b8', arrow: '→ D   ← D\'' },
        { code: 'F / F\'', title: 'Front (Przód)', desc: 'F = w prawo (z zegarem)', desc2: 'F\' = w lewo (pod zegar)', color: '#22c55e', arrow: '↻ F   ↺ F\'' },
        { code: '2 / M / x,y', title: 'Modyfikatory', desc: 'R2 / U2 = pół obrotu (180°)', desc2: 'M\' = środek do góry • y = obrót kostki', color: '#38bdf8', arrow: '180° • Slice' },
      ].map((item, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const x = 18 + col * 178;
        const y = 40 + row * 110;
        return (
          <g key={item.code} transform={`translate(${x}, ${y})`}>
            <rect x="0" y="0" width="166" height="98" rx="10" fill="var(--bg-card)" stroke="var(--border)" />
            <rect x="0" y="0" width="166" height="5" rx="3" fill={item.color} />
            <text x="12" y="25" fontSize="14" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--text)">
              {item.code}
            </text>
            <text x="154" y="24" textAnchor="end" fontSize="10" fontWeight="700" fill={item.color}>
              {item.title}
            </text>
            <text x="12" y="45" fontSize="10.5" fill="var(--text-muted)">{item.desc}</text>
            <text x="12" y="61" fontSize="10.5" fill="var(--text-muted)">{item.desc2}</text>
            <rect x="10" y="70" width="146" height="20" rx="6" fill="var(--bg-elevated)" />
            <text x="83" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--text)">
              {item.arrow}
            </text>
          </g>
        );
      })}
    </svg>
  ),

  'svg-rubik-fingertricks': () => (
    <svg viewBox="0 0 560 220" className="physics-svg" style={{ maxWidth: 560 }}>
      <SvgDefs idPrefix="r-fg" />
      <rect x="0" y="0" width="560" height="220" rx="12" fill="url(#r-fg-grid)" />
      <text x="280" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Home Grip — Chwyt bazowy (kciuki z przodu, nigdy nie puszczaj kostki)
      </text>

      {/* Center cube schematic */}
      <g transform="translate(215, 48)">
        <rect x="0" y="0" width="130" height="130" rx="12" fill="#141923" stroke="var(--border)" strokeWidth="2" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={10 + c * 38}
              y={10 + r * 38}
              width="34"
              height="34"
              rx="5"
              fill={c === 1 && r === 1 ? '#22c55e' : '#1e293b'}
              stroke="#0b0e14"
            />
          ))
        )}
        {/* Thumbs on F-L and F-R */}
        <circle cx="27" cy="65" r="11" fill="#38bdf8" fillOpacity="0.85" />
        <text x="27" y="69" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0b0e14">L</text>
        <circle cx="103" cy="65" r="11" fill="#f59e0b" fillOpacity="0.85" />
        <text x="103" y="69" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0b0e14">P</text>
      </g>

      {/* Left hand callouts */}
      <g transform="translate(18, 50)">
        <rect x="0" y="0" width="180" height="128" rx="10" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="12" y="22" fontSize="11.5" fontWeight="700" fill="#38bdf8">Lewa ręka (stabilizacja)</text>
        <text x="12" y="44" fontSize="10.5" fill="var(--text-muted)">• Kciuk na lewym środku (F)</text>
        <text x="12" y="62" fontSize="10.5" fill="var(--text-muted)">• Wskazujący robi U\' (pchając)</text>
        <text x="12" y="80" fontSize="10.5" fill="var(--text-muted)">• Środkowy podtrzymuje B</text>
        <text x="12" y="98" fontSize="10.5" fill="var(--text-muted)">• Serdeczny robi D (od tyłu)</text>
        <text x="12" y="116" fontSize="10" fontWeight="700" fill="var(--success)">Lewa ręka trzyma oś Y/Z!</text>
      </g>

      {/* Right hand callouts */}
      <g transform="translate(362, 50)">
        <rect x="0" y="0" width="180" height="128" rx="10" fill="var(--bg-card)" stroke="var(--border)" />
        <text x="12" y="22" fontSize="11.5" fontWeight="700" fill="#f59e0b">Prawa ręka (silnik R/U)</text>
        <text x="12" y="44" fontSize="10.5" fill="var(--text-muted)">• Kciuk z przodu, 3 palce z tyłu</text>
        <text x="12" y="62" fontSize="10.5" fill="var(--text-muted)">• Obrót nadgarstka = R i R\'</text>
        <text x="12" y="80" fontSize="10.5" fill="var(--text-muted)">• Wskazujący robi U i F\'</text>
        <text x="12" y="98" fontSize="10.5" fill="var(--text-muted)">• Wskazujący+środkowy = U2</text>
        <text x="12" y="116" fontSize="10" fontWeight="700" fill="var(--success)">Zero odrywania dłoni (regrip)!</text>
      </g>
    </svg>
  ),

  'svg-rubik-2x2-roadmap': () => (
    <svg viewBox="0 0 560 185" className="physics-svg" style={{ maxWidth: 560 }}>
      <SvgDefs idPrefix="r-2rm" />
      <rect x="0" y="0" width="560" height="185" rx="12" fill="url(#r-2rm-grid)" />
      <text x="280" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Ścieżka 2×2: Od pierwszego ułożenia do stabilnego Sub-10s
      </text>

      {[
        { x: 20, lvl: 'POZIOM 1–2', name: 'LBL (Start)', time: '45s – 60s', desc: '1. warstwa + Sexy Move', color: '#94a3b8' },
        { x: 155, lvl: 'POZIOM 3', name: 'Ortega OLL', time: '18s – 25s', desc: 'Ścianka bez boków + 7 OLL', color: '#38bdf8' },
        { x: 290, lvl: 'POZIOM 4–5', name: 'Ortega PBL', time: '10s – 14s', desc: '5 algów PBL + inspekcja 15s', color: '#f59e0b' },
        { x: 425, lvl: 'POZIOM 6', name: 'Sub-10s Boss', time: '5s – 9.5s', desc: '1-look face + AUF + CLL', color: '#10b981' },
      ].map((step, i) => (
        <g key={step.lvl}>
          <g transform={`translate(${step.x}, 44)`}>
            <rect x="0" y="0" width="115" height="118" rx="10" fill="var(--bg-card)" stroke={step.color} strokeWidth="1.6" />
            <text x="57" y="20" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={step.color}>{step.lvl}</text>
            <text x="57" y="40" textAnchor="middle" fontSize="12" fontWeight="800" fill="var(--text)">{step.name}</text>
            <rect x="14" y="50" width="87" height="22" rx="6" fill="var(--bg-elevated)" />
            <text x="57" y="65" textAnchor="middle" fontSize="11" fontWeight="800" fontFamily="var(--font-mono)" fill={step.color}>
              {step.time}
            </text>
            <text x="57" y="92" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">{step.desc.split('+')[0]}</text>
            {step.desc.includes('+') && (
              <text x="57" y="106" textAnchor="middle" fontSize="9.5" fill="var(--text-muted)">+{step.desc.split('+')[1]}</text>
            )}
          </g>
          {i < 3 && (
            <line
              x1={step.x + 117}
              y1="103"
              x2={step.x + 133}
              y2="103"
              stroke="var(--text-muted)"
              strokeWidth="2"
              markerEnd="url(#r-2rm-arr-m)"
            />
          )}
        </g>
      ))}
    </svg>
  ),

  'svg-rubik-3x3-cfop-splits': () => (
    <svg viewBox="0 0 560 190" className="physics-svg" style={{ maxWidth: 560 }}>
      <SvgDefs idPrefix="r-3sp" />
      <rect x="0" y="0" width="560" height="190" rx="12" fill="url(#r-3sp-grid)" />
      <text x="280" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">
        Rozkład czasowy Sub-20s w metodzie CFOP (Twój budżet: 19.5 sekundy)
      </text>

      {/* Stacked horizontal bar */}
      <g transform="translate(24, 48)">
        <rect x="0" y="0" width="66" height="36" rx="6" fill="#22c55e" />
        <text x="33" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0b0e14">2.5s</text>

        <rect x="70" y="0" width="256" height="36" rx="6" fill="#3b82f6" />
        <text x="198" y="22" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">F2L: 9.5 – 10.0s (50% ułożenia!)</text>

        <rect x="330" y="0" width="84" height="36" rx="6" fill="#facc15" />
        <text x="372" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0b0e14">3.0s</text>

        <rect x="418" y="0" width="94" height="36" rx="6" fill="#f97316" />
        <text x="465" y="22" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0b0e14">4.0s</text>
      </g>

      {[
        { x: 24, w: 120, title: 'C — Cross', detail: '≤ 8 ruchów, na dole', pct: '13% czasu', col: '#22c55e' },
        { x: 154, w: 132, title: 'F — F2L (4 pary)', detail: 'Lookahead bez pauz', pct: '51% czasu', col: '#3b82f6' },
        { x: 296, w: 116, title: 'O — 2-Look OLL', detail: 'Krzyż + 7 OCLL', pct: '16% czasu', col: '#facc15' },
        { x: 422, w: 114, title: 'P — PLL + AUF', detail: '2-Look + Jb/T/Y', pct: '20% czasu', col: '#f97316' },
      ].map((b) => (
        <g key={b.title} transform={`translate(${b.x}, 102)`}>
          <rect x="0" y="0" width={b.w} height="68" rx="9" fill="var(--bg-card)" stroke="var(--border)" />
          <rect x="0" y="0" width={b.w} height="4" rx="2" fill={b.col} />
          <text x="10" y="22" fontSize="11" fontWeight="800" fill="var(--text)">{b.title}</text>
          <text x="10" y="39" fontSize="9.5" fill="var(--text-muted)">{b.detail}</text>
          <text x="10" y="56" fontSize="10" fontWeight="700" fill={b.col}>{b.pct}</text>
        </g>
      ))}
    </svg>
  ),

  'svg-rubik-2x2-oll-chart': () => {
    const cases = [
      { title: '1. Sune', sub: 'R U R\' U R U2 R\'', alg: "R U R' U R U2 R'" },
      { title: '2. Antisune', sub: 'R U2 R\' U\' R U\' R\'', alg: "R U2 R' U' R U' R'" },
      { title: '3. H', sub: 'R2 U2 R U2 R2', alg: 'R2 U2 R U2 R2' },
      { title: '4. Pi', sub: 'F (Sexy)×2 F\'', alg: "F R U R' U' R U R' U' F'" },
      { title: '5. U', sub: 'F R U R\' U\' F\'', alg: "F R U R' U' F'" },
      { title: '6. T', sub: 'R U R\' U\' R\' F R F\'', alg: "R U R' U' R' F R F'" },
      { title: '7. L', sub: 'F R\' F\' R U R U\' R\'', alg: "F R' F' R U R U' R'" },
    ];
    return (
      <svg viewBox="0 0 460 270" className="physics-svg" style={{ maxWidth: 500 }}>
        <SvgDefs idPrefix="r-2oll" />
        <rect x="0" y="0" width="460" height="270" rx="12" fill="url(#r-2oll-grid)" />
        {cases.map((c, idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          return (
            <MiniTopOll
              key={c.title}
              size={2}
              alg={c.alg}
              title={c.title}
              sub={c.sub}
              x={12 + col * 110 + (row === 1 ? 55 : 0)}
              y={14 + row * 126}
            />
          );
        })}
      </svg>
    );
  },

  'svg-rubik-3x3-ocll-chart': () => {
    const cases = [
      { title: '1. Sune', sub: 'R U R\' U R U2 R\'', alg: "R U R' U R U2 R'" },
      { title: '2. Antisune', sub: 'R U2 R\' U\' R U\' R\'', alg: "R U2 R' U' R U' R'" },
      { title: '3. H (Cross)', sub: 'R U R\' U R U\' R\'...', alg: "R U R' U R U' R' U R U2 R'" },
      { title: '4. Pi (Bruno)', sub: 'R U2 R2 U\' R2...', alg: "R U2 R2 U' R2 U' R2 U2 R" },
      { title: '5. T (Chameleon)', sub: 'r U R\' U\' r\' F R F\'', alg: "r U R' U' r' F R F'" },
      { title: '6. U (Headlights)', sub: 'R2 D R\' U2 R D\'...', alg: "R2 D R' U2 R D' R' U2 R'" },
      { title: '7. L (Bowtie)', sub: 'F\' r U R\' U\' r\' F R', alg: "F' r U R' U' r' F R" },
    ];
    return (
      <svg viewBox="0 0 460 270" className="physics-svg" style={{ maxWidth: 500 }}>
        <SvgDefs idPrefix="r-3oll" />
        <rect x="0" y="0" width="460" height="270" rx="12" fill="url(#r-3oll-grid)" />
        {cases.map((c, idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          return (
            <MiniTopOll
              key={c.title}
              size={3}
              alg={c.alg}
              title={c.title}
              sub={c.sub}
              x={12 + col * 110 + (row === 1 ? 55 : 0)}
              y={14 + row * 126}
            />
          );
        })}
      </svg>
    );
  },
};
