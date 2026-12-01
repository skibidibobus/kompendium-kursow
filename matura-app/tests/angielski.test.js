import test from 'node:test';
import assert from 'node:assert/strict';
import { loadComponent } from './helpers/component-loader.js';

const { ANG_VOCAB_LEVELS, ANG_GRAM_LEVELS, ANG_ARKUSZ_LEVELS } = await loadComponent(
  '/src/data/angielski/index.js'
);
const { ANGIELSKI_DIAGRAMS } = await loadComponent('/src/data/angielski/diagrams/index.jsx');
const { NotesView } = await loadComponent('/src/components/NotesView.jsx');
const { FlashcardsView } = await loadComponent('/src/components/FlashcardsView.jsx');
const { DepartmentExamView } = await loadComponent('/src/components/DepartmentExamView.jsx');
const { checkTextAnswer, normalizeEnglishAnswer } = await loadComponent('/src/utils/answerCheck.js');
const { parseCourseHashRoute, getCourseShareUrl } = await loadComponent('/src/data/coursesCatalog.js');
const { default: App } = await loadComponent('/src/App.jsx');
const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');

function validateAngTrack({ levels, expectedCount, idPrefix, notePrefix, cardPrefix, quizPrefix, taskPrefix, examTaskPrefix, minExamTasks = 5 }) {
  assert.equal(levels.length, expectedCount);

  const noteIds = new Set();
  const cardIds = new Set();
  const quizIds = new Set();
  const taskIds = new Set();
  const examItemIds = new Set();

  levels.forEach((dept, idx) => {
    assert.equal(dept.id, `${idPrefix}-${String(idx + 1).padStart(2, '0')}`);
    assert.equal(dept.displayNum, idx + 1);
    assert.ok(dept.title && dept.subtitle && dept.duration && dept.xp > 0);
    assert.ok(Array.isArray(dept.notes) && dept.notes.length >= 3, `${dept.id} should have >=3 note sections`);
    assert.ok(Array.isArray(dept.flashcards) && dept.flashcards.length >= 12, `${dept.id} should have >=12 flashcards`);
    assert.ok(Array.isArray(dept.quiz) && dept.quiz.length >= 8, `${dept.id} should have >=8 quiz questions`);
    assert.ok(Array.isArray(dept.examTasks) && dept.examTasks.length >= 3, `${dept.id} should have >=3 CKE tasks`);

    const deptNoteIds = new Set();
    for (const note of dept.notes) {
      assert.ok(note.id.startsWith(notePrefix), `Note id ${note.id} must start with ${notePrefix}`);
      assert.ok(!noteIds.has(note.id), `Duplicate note id: ${note.id}`);
      noteIds.add(note.id);
      deptNoteIds.add(note.id);
      for (const block of note.blocks || []) {
        if (block.type === 'diagram') {
          assert.ok(
            typeof ANGIELSKI_DIAGRAMS[block.svgId] === 'function',
            `Missing SVG diagram ${block.svgId} in ${dept.id}`
          );
        }
      }
    }

    for (const card of dept.flashcards) {
      assert.ok(card.id.startsWith(cardPrefix), `Card id ${card.id} must start with ${cardPrefix}`);
      assert.ok(!cardIds.has(card.id), `Duplicate card id: ${card.id}`);
      cardIds.add(card.id);
      assert.ok(card.front && card.back, `Card ${card.id} missing front/back`);
      assert.ok(card.speak && typeof card.speak === 'string', `Card ${card.id} missing speak field`);
    }

    for (const q of dept.quiz) {
      assert.ok(q.id.startsWith(quizPrefix), `Quiz id ${q.id} must start with ${quizPrefix}`);
      assert.ok(!quizIds.has(q.id), `Duplicate quiz id: ${q.id}`);
      quizIds.add(q.id);
      assert.equal(q.options.length, 4, `Quiz ${q.id} must have 4 options`);
      assert.ok(q.correct >= 0 && q.correct <= 3, `Quiz ${q.id} invalid correct index`);
      assert.ok(q.explanation, `Quiz ${q.id} missing explanation`);
    }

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
    }
  });
}

test('Angielski PR: validates all 32 departments (14 Vocab + 10 Grammar + 8 Arkusz/Writing), prefixes, SVGs & audio speak fields', () => {
  validateAngTrack({
    levels: ANG_VOCAB_LEVELS,
    expectedCount: 14,
    idPrefix: 'engv',
    notePrefix: 'evn',
    cardPrefix: 'evf',
    quizPrefix: 'evq',
    taskPrefix: 'cke-engv-',
    examTaskPrefix: 'ex-engv-',
  });

  validateAngTrack({
    levels: ANG_GRAM_LEVELS,
    expectedCount: 10,
    idPrefix: 'engg',
    notePrefix: 'egn',
    cardPrefix: 'egf',
    quizPrefix: 'egq',
    taskPrefix: 'cke-engg-',
    examTaskPrefix: 'ex-engg-',
  });

  validateAngTrack({
    levels: ANG_ARKUSZ_LEVELS,
    expectedCount: 8,
    idPrefix: 'enga',
    notePrefix: 'ean',
    cardPrefix: 'eaf',
    quizPrefix: 'eaq',
    taskPrefix: 'cke-enga-',
    examTaskPrefix: 'ex-enga-',
  });

  assert.equal(ANG_ARKUSZ_LEVELS[7].exam.tasks.length, 10);
  assert.equal(Object.keys(ANGIELSKI_DIAGRAMS).length, 8);
});

test('answerCheck: smart English normalization handles contractions, typographic apostrophes, punctuation & UK/US spelling', () => {
  assert.equal(checkTextAnswer("didn't go there.", 'did not go there').ok, true);
  assert.equal(checkTextAnswer('didn’t go there', "didn't go there").ok, true);
  assert.equal(checkTextAnswer("can't", 'cannot').ok, true);
  assert.equal(checkTextAnswer("won't", 'will not').ok, true);
  assert.equal(checkTextAnswer('colour', 'color').ok, true);
  assert.equal(checkTextAnswer('realise', 'realize').ok, true);
  assert.equal(checkTextAnswer('travelling', 'traveling').ok, true);
  assert.equal(normalizeEnglishAnswer("I'm sure she'll come!"), 'i am sure she will come');
  assert.equal(checkTextAnswer('wrong answer', 'cannot').ok, false);
});

test('Angielski PR SSR views: FlashcardsView renders Wymowa button, NotesView renders SVG & inline CKE tasks, DepartmentExamView renders timed exam', () => {
  const fcHtml = renderToStaticMarkup(
    React.createElement(FlashcardsView, {
      cards: ANG_VOCAB_LEVELS[0].flashcards,
      cardStatus: {},
      onSetCardStatus: () => {},
      onResetCards: () => {},
    })
  );
  assert.ok(fcHtml.includes('fc-speak-btn'), 'FlashcardsView should render speak button for English card');
  assert.ok(fcHtml.includes('Wymowa'), 'FlashcardsView speak button should have Wymowa label');

  const gram1Html = renderToStaticMarkup(
    React.createElement(NotesView, {
      level: ANG_GRAM_LEVELS[0],
      checkedNotes: {},
      onToggleNote: () => {},
      onGoToFlashcards: () => {},
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(gram1Html.includes('svg-diagram'), 'Grammar Dział 1 should render SVG timeline diagram');
  assert.ok(gram1Html.includes('Zadania maturalne CKE do tego tematu'), 'NotesView should render inline CKE tasks');

  const examHtml = renderToStaticMarkup(
    React.createElement(DepartmentExamView, {
      level: ANG_ARKUSZ_LEVELS[7],
      savedExamScore: undefined,
      onSaveExamScore: () => {},
    })
  );
  assert.ok(examHtml.includes('Rozpocznij sprawdzian (25 min)'), 'Final mini-arkusz exam should show 25 min timer');
});

test('Angielski PR App SSR & Hash Routing: guest Dział 1 preview, Dział 2 lock, student lock/unlock, admin access & subcourse links', () => {
  assert.deepEqual(parseCourseHashRoute('#/angielski'), { showWelcome: false, course: 'angvocab' });
  assert.deepEqual(parseCourseHashRoute('#/angielski/gramatyka'), { showWelcome: false, course: 'anggram' });
  assert.deepEqual(parseCourseHashRoute('#/angielski/arkusz'), { showWelcome: false, course: 'angarkusz' });

  const prevLoc = globalThis.window.location;
  globalThis.window.location = {
    protocol: 'https:',
    origin: 'https://skibidibobus.github.io',
    pathname: '/kompendium-kursow/',
    hash: '#/angielski/gramatyka',
    search: '',
  };
  try {
    assert.equal(
      getCourseShareUrl('anggram'),
      'https://skibidibobus.github.io/kompendium-kursow/#/angielski/gramatyka'
    );
    globalThis.localStorage.setItem('matura-polski-progress-v1', JSON.stringify({ activeCourse: 'probna' }));
    globalThis.localStorage.removeItem('matura-polski-auth-v1');
    const directGramHtml = renderToStaticMarkup(React.createElement(App));
    assert.ok(directGramHtml.includes('Matura Angielski PR'), 'Direct #/angielski/gramatyka link opens Angielski PR');
    assert.ok(directGramHtml.includes('#/angielski/gramatyka'), 'Sidebar share pill shows #/angielski/gramatyka');
  } finally {
    globalThis.window.location = prevLoc;
  }

  // 1. Guest preview on Dział 1 of angvocab -> unlocked
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1',
    JSON.stringify({
      activeCourse: 'angvocab',
      activeLevelByCourse: { angvocab: 'engv-01' },
    })
  );
  globalThis.localStorage.removeItem('matura-polski-auth-v1');
  const guestVocab1 = renderToStaticMarkup(React.createElement(App));
  assert.ok(guestVocab1.includes('Angielski (PR)'), 'Sidebar should show Angielski (PR) subject switcher');
  assert.ok(guestVocab1.includes('Człowiek'), 'Guest sees Dział 1 of Słownictwo');
  assert.ok(guestVocab1.includes('4. Zadania CKE'), 'English course shows 4. Zadania CKE tab');
  assert.ok(guestVocab1.includes('5. Sprawdzian'), 'English course shows 5. Sprawdzian tab');

  // 2. Guest on Dział 2 of anggram in browser (https:) -> locked
  const prevLoc2 = globalThis.window.location;
  const prevSession2 = globalThis.window.sessionStorage;
  globalThis.window.location = { protocol: 'https:', hash: '' };
  globalThis.window.sessionStorage = { getItem: () => '1', setItem: () => {} };
  try {
    globalThis.localStorage.setItem(
      'matura-polski-progress-v1',
      JSON.stringify({
        activeCourse: 'anggram',
        activeLevelByCourse: { anggram: 'engg-02' },
      })
    );
    const guestGram2 = renderToStaticMarkup(React.createElement(App));
    assert.ok(guestGram2.includes('Podgląd ograniczony dla gościa'), 'Guest on Dział 2 sees preview lock');
  } finally {
    globalThis.window.location = prevLoc2;
    globalThis.window.sessionStorage = prevSession2;
  }

  // 3. Logged-in student without permission -> locked
  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({
      token: 'tok-stu',
      user: { id: 'stu1', username: 'ania', displayName: 'Ania', role: 'student', allowedCourses: ['probna', 'kurs', 'ustna'] },
    })
  );
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:ania',
    JSON.stringify({
      activeCourse: 'angarkusz',
      activeLevelByCourse: { angarkusz: 'enga-01' },
    })
  );
  const lockedStudent = renderToStaticMarkup(React.createElement(App));
  assert.ok(lockedStudent.includes('Ten kurs jest obecnie zablokowany'), 'Student without angarkusz permission sees lock');

  // 4. Logged-in student WITH angarkusz permission -> unlocked
  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({
      token: 'tok-stu-ok',
      user: { id: 'stu2', username: 'marek', displayName: 'Marek', role: 'student', allowedCourses: ['probna', 'angarkusz'] },
    })
  );
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:marek',
    JSON.stringify({
      activeCourse: 'angarkusz',
      activeLevelByCourse: { angarkusz: 'enga-04' },
    })
  );
  const unlockedStudent = renderToStaticMarkup(React.createElement(App));
  assert.ok(unlockedStudent.includes('Rozprawka'), 'Student with angarkusz permission sees Dział 4');

  // 5. Admin -> unlocked across all 3 subcourses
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
      activeCourse: 'anggram',
      activeLevelByCourse: { anggram: 'engg-09' },
    })
  );
  const adminHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(adminHtml.includes('Inwersja'), 'Admin sees Dział 9 of Gramatyka');

  globalThis.localStorage.clear();
});
