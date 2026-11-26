import { RUBIK2_LEVELS } from './rubik2/index.js';
import { RUBIK3_LEVELS } from './rubik3/index.js';

export { RUBIK2_LEVELS, RUBIK3_LEVELS };

const RANK_TIERS_2X2 = [
  { title: 'Rookie (Start)', target: 'Cel: < 45s', color: '#94a3b8' },
  { title: 'LBL Solver', target: 'Cel: < 30s', color: '#38bdf8' },
  { title: 'Ortega Adepts', target: 'Cel: < 18s', color: '#facc15' },
  { title: 'PBL Sprinter', target: 'Cel: < 12s', color: '#f97316' },
  { title: 'Inspection Pro', target: 'Cel: < 10s', color: '#ef4444' },
  { title: 'Sub-10s Master', target: 'Rekord: Sub-10s!', color: '#10b981' },
];

const RANK_TIERS_3X3 = [
  { title: 'Rookie (Start)', target: 'Cel: 1. ułożenie', color: '#94a3b8' },
  { title: 'LBL Apprentice', target: 'Cel: < 90s', color: '#38bdf8' },
  { title: 'Full LBL Solver', target: 'Cel: < 55s', color: '#22c55e' },
  { title: 'Cross Speedcuber', target: 'Cel: < 40s', color: '#facc15' },
  { title: 'F2L Hunter', target: 'Cel: < 28s', color: '#f97316' },
  { title: 'OLL Specialist', target: 'Cel: < 24s', color: '#f59e0b' },
  { title: 'PLL Finisher', target: 'Cel: < 21s', color: '#ef4444' },
  { title: 'Sub-20s Speedcuber', target: 'Rekord: Sub-20s!', color: '#10b981' },
];

export function getRubikRank(courseId, completedLevelsCount = 0) {
  const tiers = courseId === 'rubik2' ? RANK_TIERS_2X2 : RANK_TIERS_3X3;
  const idx = Math.max(0, Math.min(tiers.length - 1, completedLevelsCount));
  const current = tiers[idx];
  const nextRank = idx < tiers.length - 1 ? tiers[idx + 1].title : null;
  return {
    ...current,
    tierIndex: idx + 1,
    totalTiers: tiers.length,
    nextRank,
  };
}
