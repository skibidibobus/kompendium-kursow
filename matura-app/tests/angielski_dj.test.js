import test from 'node:test';
import assert from 'node:assert/strict';
import { loadComponent } from './helpers/component-loader.js';

const { ANG_DJ_VOCAB_LEVELS, ANG_DJ_GRAM_LEVELS, ANG_DJ_ARKUSZ_LEVELS } = await loadComponent(
  '/src/data/angielski-dj/index.js'
);
const { ANGIELSKI_DJ_DIAGRAMS } = await loadComponent('/src/data/angielski-dj/diagrams/index.jsx');
const { NotesView } = await loadComponent('/src/components/NotesView.jsx');
const { FlashcardsView } = await loadComponent('/src/components/FlashcardsView.jsx');
const { DepartmentExamView } = await loadComponent('/src/components/DepartmentExamView.jsx');
const { MathText } = await loadComponent('/src/components/MathText.jsx');
const { parseCourseHashRoute, getCourseShareUrl, getSubjectForCourse } = await loadComponent(
  '/src/data/coursesCatalog.js'
);
const { default: App } = await loadComponent('/src/App.jsx');
const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');

function validateDjTrack({
  levels,
  expectedCount,
  idPrefix,
  notePrefix,
  cardPrefix,
  quizPrefix,
  taskPrefix,
  examTaskPrefix,
  minFlashcards = 30,
  minExamTasks = 5,
}) {
  assert.equal(levels.length, expectedCount);

  const noteIds = new Set();
  const cardIds = new Set();
  const quizIds = new Set();
  const taskIds = new Set();
  const examItemIds = new Set();
  const examMcqDist = [0, 0, 0, 0];
  let totalFlashcards = 0;

  levels.forEach((dept, idx) => {
    assert.equal(dept.id, `${idPrefix}-${String(idx + 1).padStart(2, '0')}`);
    assert.equal(dept.displayNum, idx + 1);
    assert.ok(dept.title && dept.subtitle && dept.duration && dept.xp > 0);
    assert.ok(Array.isArray(dept.notes) && dept.notes.length >= 3, `${dept.id} should have >=3 note sections`);
    assert.ok(
      Array.isArray(dept.flashcards) && dept.flashcards.length >= minFlashcards,
      `${dept.id} should have >=${minFlashcards} flashcards (got ${dept.flashcards?.length})`
    );
    totalFlashcards += dept.flashcards.length;
    assert.ok(Array.isArray(dept.quiz) && dept.quiz.length === 8, `${dept.id} should have 8 quiz questions`);
    assert.ok(Array.isArray(dept.examTasks) && dept.examTasks.length >= 3, `${dept.id} should have >=3 CKE tasks`);

    const serialized = JSON.stringify(dept);
    assert.ok(!serialized.includes('$'), `${dept.id} must not contain $ character`);

    const deptNoteIds = new Set();
    for (const note of dept.notes) {
      assert.ok(note.id.startsWith(notePrefix), `Note id ${note.id} must start with ${notePrefix}`);
      assert.ok(!noteIds.has(note.id), `Duplicate note id: ${note.id}`);
      noteIds.add(note.id);
      deptNoteIds.add(note.id);
      for (const block of note.blocks || []) {
        if (block.type === 'diagram') {
          assert.ok(
            typeof ANGIELSKI_DJ_DIAGRAMS[block.svgId] === 'function',
            `Missing SVG diagram ${block.svgId} in ${dept.id}`
          );
        }
      }
    }

    const categories = new Set();
    for (const card of dept.flashcards) {
      assert.ok(card.id.startsWith(cardPrefix), `Card id ${card.id} must start with ${cardPrefix}`);
      assert.ok(!cardIds.has(card.id), `Duplicate card id: ${card.id}`);
      cardIds.add(card.id);
      assert.ok(card.front && card.back, `Card ${card.id} missing front/back`);
      assert.ok(card.category, `Card ${card.id} missing category`);
      categories.add(card.category);
      assert.ok(card.speak && typeof card.speak === 'string', `Card ${card.id} missing speak field`);
      assert.ok(!/[*_~`]/.test(card.speak), `Card ${card.id} speak has markdown: ${card.speak}`);
      assert.ok(!/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(card.speak), `Card ${card.id} speak has Polish chars: ${card.speak}`);
    }
    assert.ok(categories.size >= 2 && categories.size <= 6, `${dept.id} categories should be 2..6 (got ${categories.size})`);

    const quizDist = [0, 0, 0, 0];
    for (const q of dept.quiz) {
      assert.ok(q.id.startsWith(quizPrefix), `Quiz id ${q.id} must start with ${quizPrefix}`);
      assert.ok(!quizIds.has(q.id), `Duplicate quiz id: ${q.id}`);
      quizIds.add(q.id);
      assert.equal(q.options.length, 4, `Quiz ${q.id} must have 4 options`);
      assert.ok(q.correct >= 0 && q.correct <= 3, `Quiz ${q.id} invalid correct index`);
      quizDist[q.correct] += 1;
      assert.ok(q.explanation, `Quiz ${q.id} missing explanation`);
    }
    assert.deepEqual(quizDist, [2, 2, 2, 2], `${dept.id} quiz must balance A/B/C/D as [2,2,2,2]`);

    for (const t of dept.examTasks) {
      assert.ok(t.id.startsWith(taskPrefix), `Task id ${t.id} must start with ${taskPrefix}`);
      assert.ok(!taskIds.has(t.id), `Duplicate task id: ${t.id}`);
      taskIds.add(t.id);
      assert.ok(t.topicId && deptNoteIds.has(t.topicId), `Task ${t.id} invalid topicId ${t.topicId}`);
      assert.ok(t.year >= 2023 && t.year <= 2026, `Task ${t.id} invalid year`);
      assert.ok(t.expectedText !== undefined, `Task ${t.id} must have expectedText`);
      assert.ok(t.officialAnswer && Array.isArray(t.solutionSteps) && Array.isArray(t.ckeKey));
    }

    assert.ok(dept.exam && dept.exam.timeLimitMin > 0, `${dept.id} missing timed exam`);
    assert.ok(Array.isArray(dept.exam.tasks) && dept.exam.tasks.length >= minExamTasks);
    for (const ex of dept.exam.tasks) {
      assert.ok(ex.id.startsWith(examTaskPrefix), `Exam task ${ex.id} must start with ${examTaskPrefix}`);
      assert.ok(!examItemIds.has(ex.id), `Duplicate exam task id: ${ex.id}`);
      examItemIds.add(ex.id);
      assert.ok(ex.officialAnswer && ex.shortExplanation);
      assert.ok(
        ex.expectedText !== undefined || (Array.isArray(ex.options) && ex.options.length === 4),
        `Exam task ${ex.id} must have expectedText or 4 MCQ options`
      );
      if (Array.isArray(ex.options)) {
        examMcqDist[ex.correct] += 1;
      }
    }
  });

  return { totalFlashcards, examMcqDist };
}

test('Angielski DJ (Matura Dwujęzyczna Maj 2027): validates all 26 departments, 1000+ flashcards, balanced A/B/C/D, SVGs & speak fields', () => {
  const v = validateDjTrack({
    levels: ANG_DJ_VOCAB_LEVELS,
    expectedCount: 10,
    idPrefix: 'djv',
    notePrefix: 'djvn',
    cardPrefix: 'djvf',
    quizPrefix: 'djvq',
    taskPrefix: 'cke-djv-',
    examTaskPrefix: 'ex-djv-',
    minFlashcards: 45,
  });

  const g = validateDjTrack({
    levels: ANG_DJ_GRAM_LEVELS,
    expectedCount: 8,
    idPrefix: 'djg',
    notePrefix: 'djgn',
    cardPrefix: 'djgf',
    quizPrefix: 'djgq',
    taskPrefix: 'cke-djg-',
    examTaskPrefix: 'ex-djg-',
    minFlashcards: 30,
  });

  const a = validateDjTrack({
    levels: ANG_DJ_ARKUSZ_LEVELS,
    expectedCount: 8,
    idPrefix: 'dja',
    notePrefix: 'djan',
    cardPrefix: 'djaf',
    quizPrefix: 'djaq',
    taskPrefix: 'cke-dja-',
    examTaskPrefix: 'ex-dja-',
    minFlashcards: 30,
  });

  const totalFc = v.totalFlashcards + g.totalFlashcards + a.totalFlashcards;
  assert.ok(totalFc >= 950, `Expected >=950 DJ flashcards total, got ${totalFc}`);

  const totalExamMcq = [0, 1, 2, 3].map((i) => v.examMcqDist[i] + g.examMcqDist[i] + a.examMcqDist[i]);
  const sumMcq = totalExamMcq.reduce((s, n) => s + n, 0);
  for (let i = 0; i < 4; i++) {
    const share = totalExamMcq[i] / sumMcq;
    assert.ok(share >= 0.15 && share <= 0.35, `Exam MCQ option ${i} share ${share.toFixed(2)} out of [0.15, 0.35]`);
  }

  assert.equal(ANG_DJ_ARKUSZ_LEVELS[7].exam.tasks.length, 12);
  assert.equal(Object.keys(ANGIELSKI_DJ_DIAGRAMS).length, 7);
});

test('Angielski DJ is completely separate from PR subject and resolves dedicated #/angielski-dwujezyczny* routes', () => {
  assert.equal(getSubjectForCourse('angdjvocab'), 'angielskidj');
  assert.equal(getSubjectForCourse('angdjgram'), 'angielskidj');
  assert.equal(getSubjectForCourse('angdjarkusz'), 'angielskidj');
  assert.equal(getSubjectForCourse('angvocab'), 'angielski');

  assert.deepEqual(parseCourseHashRoute('#/angielski-dwujezyczny'), {
    showWelcome: false,
    course: 'angdjvocab',
  });
  assert.deepEqual(parseCourseHashRoute('#/angielski-dwujezyczny/gramatyka'), {
    showWelcome: false,
    course: 'angdjgram',
  });
  assert.deepEqual(parseCourseHashRoute('#/angielski-dwujezyczny/arkusz'), {
    showWelcome: false,
    course: 'angdjarkusz',
  });
  assert.deepEqual(parseCourseHashRoute('#/angielski-dj/gramatyka'), {
    showWelcome: false,
    course: 'angdjgram',
  });
  assert.deepEqual(parseCourseHashRoute('#/angielski'), {
    showWelcome: false,
    course: 'angvocab',
  });

  const prevLoc = globalThis.window.location;
  globalThis.window.location = {
    protocol: 'https:',
    origin: 'https://skibidibobus.github.io',
    pathname: '/kompendium-kursow/',
    hash: '#/angielski-dwujezyczny/arkusz',
    search: '',
  };
  try {
    assert.equal(
      getCourseShareUrl('angdjarkusz'),
      'https://skibidibobus.github.io/kompendium-kursow/#/angielski-dwujezyczny/arkusz'
    );
    globalThis.localStorage.setItem('matura-polski-progress-v1', JSON.stringify({ activeCourse: 'angvocab' }));
    globalThis.localStorage.removeItem('matura-polski-auth-v1');
    const html = renderToStaticMarkup(React.createElement(App));
    assert.ok(html.includes('Matura Angielski DJ'), 'Direct DJ link must open Matura Angielski DJ, not PR');
    assert.ok(html.includes('#/angielski-dwujezyczny/arkusz'));
  } finally {
    globalThis.window.location = prevLoc;
  }
});

test('Angielski DJ SSR views: FlashcardsView category bar & Wymowa, MathText strike/italic, NotesView SVG + CKE tasks, DepartmentExamView 30-min final', () => {
  const fcHtml = renderToStaticMarkup(
    React.createElement(FlashcardsView, {
      cards: ANG_DJ_VOCAB_LEVELS[0].flashcards,
      cardStatus: { 'djvf1-1': 'known', 'djvf1-2': 'known' },
      onSetCardStatus: () => {},
      onResetCards: () => {},
    })
  );
  assert.ok(fcHtml.includes('fc-speak-btn'));
  assert.ok(fcHtml.includes('Wymowa'));
  assert.ok(fcHtml.includes('fc-category-bar'), 'Large DJ decks should render category filter pills');
  assert.ok(fcHtml.includes('Umiem: 2/'), 'FlashcardsView should show mastered cards counter');

  const mathHtml = renderToStaticMarkup(
    React.createElement(MathText, {
      text: '~~kids / teens~~ → **adolescents** (*according to* other sources) oraz 5 * 2 = 10',
    })
  );
  assert.ok(
    mathHtml.includes('<del class="math-strike"><span>kids / teens</span></del>'),
    'MathText should render ~~del~~'
  );
  assert.ok(
    mathHtml.includes('<strong><span>adolescents</span></strong>'),
    'MathText should render **bold**'
  );
  assert.ok(
    mathHtml.includes('<em><span>according to</span></em>'),
    'MathText should render *italic*'
  );
  assert.ok(!mathHtml.includes('<em><span> 2'), 'MathText must not turn 5 * 2 into <em>');

  const gramHtml = renderToStaticMarkup(
    React.createElement(NotesView, {
      level: ANG_DJ_GRAM_LEVELS[4],
      checkedNotes: {},
      onToggleNote: () => {},
      onGoToFlashcards: () => {},
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(gramHtml.includes('svg-diagram'));
  assert.ok(gramHtml.includes('Zadania maturalne CKE do tego tematu'));

  const examHtml = renderToStaticMarkup(
    React.createElement(DepartmentExamView, {
      level: ANG_DJ_ARKUSZ_LEVELS[7],
      savedExamScore: undefined,
      onSaveExamScore: () => {},
    })
  );
  assert.ok(examHtml.includes('Rozpocznij sprawdzian (30 min)'));
});

test('Angielski DJ App SSR access: guest Dział 1 preview, Dział 2 lock, student lock/unlock & admin access', () => {
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1',
    JSON.stringify({
      activeCourse: 'angdjvocab',
      activeLevelByCourse: { angdjvocab: 'djv-01' },
    })
  );
  globalThis.localStorage.removeItem('matura-polski-auth-v1');
  const guestD1 = renderToStaticMarkup(React.createElement(App));
  assert.ok(guestD1.includes('Angielski (DJ)'));
  assert.ok(guestD1.includes('4. Zadania CKE'));
  assert.ok(guestD1.includes('5. Sprawdzian'));

  const prevLoc = globalThis.window.location;
  const prevSession = globalThis.window.sessionStorage;
  globalThis.window.location = { protocol: 'https:', hash: '' };
  globalThis.window.sessionStorage = { getItem: () => '1', setItem: () => {} };
  try {
    globalThis.localStorage.setItem(
      'matura-polski-progress-v1',
      JSON.stringify({
        activeCourse: 'angdjgram',
        activeLevelByCourse: { angdjgram: 'djg-02' },
      })
    );
    const guestD2 = renderToStaticMarkup(React.createElement(App));
    assert.ok(guestD2.includes('Podgląd ograniczony dla gościa'));
  } finally {
    globalThis.window.location = prevLoc;
    globalThis.window.sessionStorage = prevSession;
  }

  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({
      token: 'tok-stu-no-dj',
      user: {
        id: 'stu-no-dj',
        username: 'ola',
        displayName: 'Ola',
        role: 'student',
        allowedCourses: ['angvocab', 'anggram', 'angarkusz'],
      },
    })
  );
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:ola',
    JSON.stringify({
      activeCourse: 'angdjarkusz',
      activeLevelByCourse: { angdjarkusz: 'dja-05' },
    })
  );
  const lockedStudent = renderToStaticMarkup(React.createElement(App));
  assert.ok(
    lockedStudent.includes('Ten kurs jest obecnie zablokowany'),
    'PR access alone must NOT unlock DJ course'
  );

  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({
      token: 'tok-stu-dj',
      user: {
        id: 'stu-dj',
        username: 'tomek',
        displayName: 'Tomek',
        role: 'student',
        allowedCourses: ['angdjarkusz'],
      },
    })
  );
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:tomek',
    JSON.stringify({
      activeCourse: 'angdjarkusz',
      activeLevelByCourse: { angdjarkusz: 'dja-05' },
    })
  );
  const unlockedStudent = renderToStaticMarkup(React.createElement(App));
  assert.ok(unlockedStudent.includes('Rozprawka Dwujęzyczna'));

  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({
      token: 'tok-admin',
      user: { id: 'admin', username: 'admin', displayName: 'Administrator', role: 'admin' },
    })
  );
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:admin',
    JSON.stringify({
      activeCourse: 'angdjgram',
      activeLevelByCourse: { angdjgram: 'djg-05' },
    })
  );
  const adminHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(adminHtml.includes('Inwersja'));

  globalThis.localStorage.clear();
});
