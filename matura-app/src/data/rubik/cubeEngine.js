/**
 * Mathematical 3D Rubik's Cube Engine (2x2 and 3x3).
 *
 * Coordinate system (right-handed):
 *   +x = R (Orange), -x = L (Red)
 *   +y = U (Yellow), -y = D (White)
 *   +z = F (Green),  -z = B (Blue)
 *
 * Standard WCA orientation for solving & scrambles: Yellow on Top (U), Green in Front (F).
 */

export const WCA_COLORS = {
  Y: '#facc15', // Up - Yellow
  W: '#f8fafc', // Down - White
  G: '#22c55e', // Front - Green
  B: '#2563eb', // Back - Blue
  O: '#f97316', // Right - Orange
  R: '#ef4444', // Left - Red
  X: '#334155', // Masked / neutral sticker (used in OLL diagrams)
};

export const WCA_COLOR_NAMES_PL = {
  Y: 'Żółty',
  W: 'Biały',
  G: 'Zielony',
  B: 'Niebieski',
  O: 'Pomarańczowy',
  R: 'Czerwony',
};

const FACE_DEFS = [
  { face: 'U', normal: [0, 1, 0], color: 'Y' },
  { face: 'D', normal: [0, -1, 0], color: 'W' },
  { face: 'F', normal: [0, 0, 1], color: 'G' },
  { face: 'B', normal: [0, 0, -1], color: 'B' },
  { face: 'R', normal: [1, 0, 0], color: 'O' },
  { face: 'L', normal: [-1, 0, 0], color: 'R' },
];

export function createSolvedCube(size = 3) {
  const coords = size === 2 ? [-1, 1] : [-1, 0, 1];
  const stickers = [];

  for (const { normal: [nx, ny, nz], color } of FACE_DEFS) {
    for (const a of coords) {
      for (const b of coords) {
        if (nx !== 0) {
          stickers.push({ x: nx, y: a, z: b, nx, ny, nz, color });
        } else if (ny !== 0) {
          stickers.push({ x: a, y: ny, z: b, nx, ny, nz, color });
        } else {
          stickers.push({ x: a, y: b, z: nz, nx, ny, nz, color });
        }
      }
    }
  }

  return { size, stickers };
}

export function cloneCube(cube) {
  return {
    size: cube.size,
    stickers: cube.stickers.map((s) => ({ ...s })),
  };
}

const ROT_CW = {
  R: ([x, y, z]) => [x, z, -y],
  L: ([x, y, z]) => [x, -z, y],
  U: ([x, y, z]) => [-z, y, x],
  D: ([x, y, z]) => [z, y, -x],
  F: ([x, y, z]) => [y, -x, z],
  B: ([x, y, z]) => [-y, x, z],
};

const MOVE_SPECS = {
  R: { filter: (s) => s.x === 1, rot: ROT_CW.R },
  L: { filter: (s) => s.x === -1, rot: ROT_CW.L },
  U: { filter: (s) => s.y === 1, rot: ROT_CW.U },
  D: { filter: (s) => s.y === -1, rot: ROT_CW.D },
  F: { filter: (s) => s.z === 1, rot: ROT_CW.F },
  B: { filter: (s) => s.z === -1, rot: ROT_CW.B },
  // Slices (3x3)
  M: { filter: (s) => s.x === 0, rot: ROT_CW.L },
  E: { filter: (s) => s.y === 0, rot: ROT_CW.D },
  S: { filter: (s) => s.z === 0, rot: ROT_CW.F },
  // Wide moves (double-layer)
  r: { filter: (s) => s.x >= 0, rot: ROT_CW.R },
  l: { filter: (s) => s.x <= 0, rot: ROT_CW.L },
  u: { filter: (s) => s.y >= 0, rot: ROT_CW.U },
  d: { filter: (s) => s.y <= 0, rot: ROT_CW.D },
  f: { filter: (s) => s.z >= 0, rot: ROT_CW.F },
  b: { filter: (s) => s.z <= 0, rot: ROT_CW.B },
  // Whole-cube rotations
  x: { filter: () => true, rot: ROT_CW.R },
  y: { filter: () => true, rot: ROT_CW.U },
  z: { filter: () => true, rot: ROT_CW.F },
};

export function parseMoves(algStr) {
  if (!algStr || typeof algStr !== 'string') return [];
  const cleaned = algStr.replace(/[()[\],]/g, ' ').trim();
  if (!cleaned) return [];
  return cleaned
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => /^[RLUDFBEMSrludfbxyz]['2]?$/.test(t));
}

export function applyMove(cube, moveToken) {
  const token = String(moveToken || '').trim();
  if (!token) return cloneCube(cube);
  const base = token[0];
  const mod = token.slice(1);
  const spec = MOVE_SPECS[base];
  if (!spec) {
    throw new Error(`Unknown cube move token: "${token}"`);
  }

  const turns = mod === '2' ? 2 : mod === "'" ? 3 : 1;
  const next = cloneCube(cube);

  for (const s of next.stickers) {
    if (!spec.filter(s)) continue;
    let pos = [s.x, s.y, s.z];
    let norm = [s.nx, s.ny, s.nz];
    for (let t = 0; t < turns; t++) {
      pos = spec.rot(pos);
      norm = spec.rot(norm);
    }
    [s.x, s.y, s.z] = pos;
    [s.nx, s.ny, s.nz] = norm;
  }

  return next;
}

export function applyAlgorithm(cube, algStr) {
  const moves = Array.isArray(algStr) ? algStr : parseMoves(algStr);
  let state = cloneCube(cube);
  for (const m of moves) {
    state = applyMove(state, m);
  }
  return state;
}

export function invertMove(moveToken) {
  const token = String(moveToken || '').trim();
  if (!token) return '';
  const base = token[0];
  const mod = token.slice(1);
  if (mod === '2') return `${base}2`;
  if (mod === "'") return base;
  return `${base}'`;
}

export function invertAlgorithm(algStr) {
  const moves = parseMoves(algStr);
  return moves.reverse().map(invertMove).join(' ');
}

/**
 * Returns a size x size 2D grid of sticker colors for a given face
 * in natural viewer reading order (top-to-bottom, left-to-right when looking at that face).
 */
export function getFaceGrid(cube, face) {
  const coords = cube.size === 2 ? [-1, 1] : [-1, 0, 1];
  const revCoords = [...coords].reverse(); // [1, 0, -1] or [1, -1]
  const lookup = new Map();

  for (const s of cube.stickers) {
    lookup.set(`${s.nx},${s.ny},${s.nz}|${s.x},${s.y},${s.z}`, s.color);
  }

  const grid = [];

  if (face === 'U') {
    // Looking down from +y: top row is Back (z=-1), bottom row is Front (z=+1); left->right is x=-1..+1
    for (const z of coords) {
      const row = [];
      for (const x of coords) {
        row.push(lookup.get(`0,1,0|${x},1,${z}`));
      }
      grid.push(row);
    }
  } else if (face === 'D') {
    // Looking up from -y: top row is Front (z=+1), bottom row is Back (z=-1); left->right is x=-1..+1
    for (const z of revCoords) {
      const row = [];
      for (const x of coords) {
        row.push(lookup.get(`0,-1,0|${x},-1,${z}`));
      }
      grid.push(row);
    }
  } else if (face === 'F') {
    // Looking from +z: top->bottom is y=+1..-1; left->right is x=-1..+1
    for (const y of revCoords) {
      const row = [];
      for (const x of coords) {
        row.push(lookup.get(`0,0,1|${x},${y},1`));
      }
      grid.push(row);
    }
  } else if (face === 'B') {
    // Looking from -z: top->bottom is y=+1..-1; left->right is x=+1..-1
    for (const y of revCoords) {
      const row = [];
      for (const x of revCoords) {
        row.push(lookup.get(`0,0,-1|${x},${y},-1`));
      }
      grid.push(row);
    }
  } else if (face === 'R') {
    // Looking from +x: top->bottom is y=+1..-1; left->right is z=+1..-1
    for (const y of revCoords) {
      const row = [];
      for (const z of revCoords) {
        row.push(lookup.get(`1,0,0|1,${y},${z}`));
      }
      grid.push(row);
    }
  } else if (face === 'L') {
    // Looking from -x: top->bottom is y=+1..-1; left->right is z=-1..+1
    for (const y of revCoords) {
      const row = [];
      for (const z of coords) {
        row.push(lookup.get(`-1,0,0|-1,${y},${z}`));
      }
      grid.push(row);
    }
  }

  return grid;
}

export function isFaceUniform(cube, face) {
  const grid = getFaceGrid(cube, face);
  const target = grid[0]?.[0];
  return grid.every((row) => row.every((c) => c === target));
}

export function isCubeSolved(cube) {
  return ['U', 'D', 'F', 'B', 'R', 'L'].every((f) => isFaceUniform(cube, f));
}

export function isTopOriented(cube) {
  return isFaceUniform(cube, 'U') && isFaceUniform(cube, 'D');
}

export function isFirstLayerSolved(cube) {
  if (!isFaceUniform(cube, 'D')) return false;
  return ['F', 'R', 'B', 'L'].every((f) => {
    const grid = getFaceGrid(cube, f);
    const bottomRow = grid[grid.length - 1];
    return bottomRow.every((c) => c === bottomRow[0]);
  });
}

export function isCrossSolved(cube) {
  if (cube.size !== 3) return false;
  const dGrid = getFaceGrid(cube, 'D');
  const dCenter = dGrid[1][1];
  if (
    dGrid[0][1] !== dCenter ||
    dGrid[1][0] !== dCenter ||
    dGrid[1][2] !== dCenter ||
    dGrid[2][1] !== dCenter
  ) {
    return false;
  }
  return ['F', 'R', 'B', 'L'].every((f) => {
    const g = getFaceGrid(cube, f);
    return g[2][1] === g[1][1];
  });
}

export function isFirstTwoLayersSolved(cube) {
  if (cube.size !== 3) return isFirstLayerSolved(cube);
  if (!isFaceUniform(cube, 'D')) return false;
  return ['F', 'R', 'B', 'L'].every((f) => {
    const g = getFaceGrid(cube, f);
    const center = g[1][1];
    return g[1].every((c) => c === center) && g[2].every((c) => c === center);
  });
}

const OPPOSITE_FACE = {
  R: 'L',
  L: 'R',
  U: 'D',
  D: 'U',
  F: 'B',
  B: 'F',
};

/**
 * Generates a WCA-style non-redundant scramble for 2x2 (11 moves) or 3x3 (20 moves).
 */
export function generateWcaScramble(size = 3, length = size === 2 ? 11 : 20) {
  const faces = size === 2 ? ['R', 'U', 'F'] : ['R', 'L', 'U', 'D', 'F', 'B'];
  const mods = ['', "'", '2'];
  const moves = [];
  let lastFace = null;
  let secondLastFace = null;

  while (moves.length < length) {
    const face = faces[Math.floor(Math.random() * faces.length)];
    if (face === lastFace) continue;
    if (secondLastFace && face === secondLastFace && OPPOSITE_FACE[face] === lastFace) {
      continue;
    }
    const mod = mods[Math.floor(Math.random() * mods.length)];
    moves.push(`${face}${mod}`);
    secondLastFace = lastFace;
    lastFace = face;
  }

  return moves.join(' ');
}
