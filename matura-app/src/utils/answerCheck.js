/**
 * Shared answer checking utilities for CKE tasks and timed department exams.
 */

const ENGLISH_CONTRACTIONS = [
  [/\bwon't\b/g, 'will not'],
  [/\bcan't\b/g, 'cannot'],
  [/\bcan not\b/g, 'cannot'],
  [/\bshan't\b/g, 'shall not'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bhadn't\b/g, 'had not'],
  [/\bwouldn't\b/g, 'would not'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bshouldn't\b/g, 'should not'],
  [/\bmustn't\b/g, 'must not'],
  [/\bneedn't\b/g, 'need not'],
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bi've\b/g, 'i have'],
  [/\byou've\b/g, 'you have'],
  [/\bwe've\b/g, 'we have'],
  [/\bthey've\b/g, 'they have'],
  [/\bi'll\b/g, 'i will'],
  [/\byou'll\b/g, 'you will'],
  [/\bhe'll\b/g, 'he will'],
  [/\bshe'll\b/g, 'she will'],
  [/\bwe'll\b/g, 'we will'],
  [/\bthey'll\b/g, 'they will'],
  [/\bwould've\b/g, 'would have'],
  [/\bcould've\b/g, 'could have'],
  [/\bshould've\b/g, 'should have'],
  [/\bmust've\b/g, 'must have'],
  [/\bmight've\b/g, 'might have'],
];

const UK_TO_US_SPELLING = {
  colour: 'color',
  colours: 'colors',
  favour: 'favor',
  favourite: 'favorite',
  behaviour: 'behavior',
  neighbour: 'neighbor',
  neighbours: 'neighbors',
  humour: 'humor',
  labour: 'labor',
  organisation: 'organization',
  organisations: 'organizations',
  realise: 'realize',
  realised: 'realized',
  recognise: 'recognize',
  recognised: 'recognized',
  apologise: 'apologize',
  apologised: 'apologized',
  criticise: 'criticize',
  criticised: 'criticized',
  emphasise: 'emphasize',
  emphasised: 'emphasized',
  prioritise: 'prioritize',
  minimise: 'minimize',
  maximise: 'maximize',
  analyse: 'analyze',
  analysed: 'analyzed',
  specialise: 'specialize',
  organise: 'organize',
  organised: 'organized',
  summarise: 'summarize',
  utilise: 'utilize',
  centre: 'center',
  theatre: 'theater',
  travelling: 'traveling',
  travelled: 'traveled',
  cancelled: 'canceled',
  cancelling: 'canceling',
  defence: 'defense',
  offence: 'offense',
  licence: 'license',
  practise: 'practice',
  programme: 'program',
  grey: 'gray',
  fulfil: 'fulfill',
  enrol: 'enroll',
  skilful: 'skillful',
  ageing: 'aging',
  jewellery: 'jewelry',
  cheque: 'check',
  catalogue: 'catalog',
  dialogue: 'dialog',
  modelling: 'modeling',
  labelled: 'labeled',
};

export function normalizeEnglishAnswer(raw) {
  let s = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/g, '')
    .trim();

  for (const [pattern, replacement] of ENGLISH_CONTRACTIONS) {
    s = s.replace(pattern, replacement);
  }

  s = s.replace(/\b[a-z]+\b/g, (word) => UK_TO_US_SPELLING[word] || word);
  return s.replace(/\s+/g, ' ').trim();
}

export function checkNumericAnswer(rawVal, expectedValue, tolerance) {
  let cleaned = String(rawVal || '')
    .trim()
    .replace(/,/g, '.')
    .replace(/\s+/g, '');

  // Support scientific notation (e.g. 4.74*10^24, 4.74·10^-11, 10^(-5)) and pure fractions (e.g. 2/3)
  cleaned = cleaned
    .replace(/^([+-]?)10\^\(?\{?([+-]?\d+)\}?\)?$/i, '$11e$2')
    .replace(
      /^([+-]?(?:\d+(?:\.\d*)?|\.\d+))[*×·x]10\^\(?\{?([+-]?\d+)\}?\)?/i,
      '$1e$2'
    );

  let num;
  const fracMatch = cleaned.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const denom = Number.parseFloat(fracMatch[2]);
    num = denom !== 0 ? Number.parseFloat(fracMatch[1]) / denom : Number.NaN;
  } else {
    num = Number.parseFloat(cleaned);
  }

  if (!Number.isFinite(num) || expectedValue === undefined) {
    return { valid: false, ok: false };
  }
  const tol = tolerance ?? Math.max(0.05 * Math.abs(expectedValue || 1), 1e-9);
  return { valid: true, ok: Math.abs(num - expectedValue) <= tol };
}

export function checkTextAnswer(rawVal, expectedText, caseSensitive = false) {
  const normalizeBasic = (s) => {
    const trimmed = String(s || '').trim().replace(/\s+/g, ' ');
    return caseSensitive ? trimmed : trimmed.toLowerCase();
  };
  const cleaned = normalizeBasic(rawVal);
  if (!cleaned) return { valid: false, ok: false };

  const acceptedList = Array.isArray(expectedText) ? expectedText : [expectedText];
  if (acceptedList.some((ans) => normalizeBasic(ans) === cleaned)) {
    return { valid: true, ok: true };
  }

  if (!caseSensitive) {
    const normEn = normalizeEnglishAnswer(rawVal);
    if (normEn && acceptedList.some((ans) => normalizeEnglishAnswer(ans) === normEn)) {
      return { valid: true, ok: true };
    }
  }

  return { valid: true, ok: false };
}
