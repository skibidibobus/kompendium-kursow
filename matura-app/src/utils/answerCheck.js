/**
 * Shared answer checking utilities for CKE tasks and timed department exams.
 */

export function checkNumericAnswer(rawVal, expectedValue, tolerance) {
  const cleaned = String(rawVal || '').trim().replace(',', '.').replace(/\s+/g, '');
  const num = Number.parseFloat(cleaned);
  if (!Number.isFinite(num) || expectedValue === undefined) {
    return { valid: false, ok: false };
  }
  const tol = tolerance ?? Math.max(0.05 * Math.abs(expectedValue || 1), 1e-9);
  return { valid: true, ok: Math.abs(num - expectedValue) <= tol };
}

export function checkTextAnswer(rawVal, expectedText, caseSensitive = false) {
  const normalize = (s) => {
    const trimmed = String(s || '').trim().replace(/\s+/g, ' ');
    return caseSensitive ? trimmed : trimmed.toLowerCase();
  };
  const cleaned = normalize(rawVal);
  if (!cleaned) return { valid: false, ok: false };

  const acceptedList = Array.isArray(expectedText) ? expectedText : [expectedText];
  const ok = acceptedList.some((ans) => normalize(ans) === cleaned);
  return { valid: true, ok };
}
