import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadComponent } from './helpers/component-loader.js';

const { INFORMATYKA_LEVELS } = await loadComponent('/src/data/informatyka/index.js');
const { INFORMATYKA_DIAGRAMS } = await loadComponent('/src/data/informatyka/diagrams/index.jsx');
const { NotesView } = await loadComponent('/src/components/NotesView.jsx');
const { ExamTaskView } = await loadComponent('/src/components/ExamTaskView.jsx');
const { DepartmentExamView } = await loadComponent('/src/components/DepartmentExamView.jsx');
const { checkNumericAnswer, checkTextAnswer } = await loadComponent('/src/utils/answerCheck.js');
const { default: App } = await loadComponent('/src/App.jsx');
const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');

test('Informatyka Course (INFORMATYKA_LEVELS): 12 departments, unique IDs, valid SVGs, authentic CKE tasks & data files on disk', () => {
  assert.equal(INFORMATYKA_LEVELS.length, 12);

  const noteIds = new Set();
  const cardIds = new Set();
  const quizIds = new Set();
  const taskIds = new Set();
  const publicDir = path.resolve(process.cwd(), 'public');

  INFORMATYKA_LEVELS.forEach((dept, idx) => {
    assert.equal(dept.id, `inf-${String(idx + 1).padStart(2, '0')}`);
    assert.equal(dept.displayNum, idx + 1);
    assert.ok(dept.title && dept.subtitle && dept.duration);
    assert.ok(Array.isArray(dept.notes) && dept.notes.length >= 2, `${dept.id} should have >=2 note sections`);
    assert.ok(Array.isArray(dept.flashcards) && dept.flashcards.length >= 4, `${dept.id} should have >=4 flashcards`);
    assert.ok(Array.isArray(dept.quiz) && dept.quiz.length >= 4, `${dept.id} should have >=4 quiz questions`);
    assert.ok(Array.isArray(dept.examTasks) && dept.examTasks.length >= 1, `${dept.id} should have >=1 CKE task`);

    const deptNoteIds = new Set();
    for (const note of dept.notes) {
      assert.ok(note.id.startsWith('infn'), `Note id ${note.id} must start with infn`);
      assert.ok(!noteIds.has(note.id), `Duplicate note id: ${note.id}`);
      noteIds.add(note.id);
      deptNoteIds.add(note.id);
      for (const block of note.blocks || []) {
        if (block.type === 'diagram') {
          assert.ok(
            typeof INFORMATYKA_DIAGRAMS[block.svgId] === 'function',
            `Missing SVG diagram ${block.svgId} in ${dept.id}`
          );
        }
      }
    }

    for (const card of dept.flashcards) {
      assert.ok(card.id.startsWith('inff'), `Card id ${card.id} must start with inff`);
      assert.ok(!cardIds.has(card.id), `Duplicate flashcard id: ${card.id}`);
      cardIds.add(card.id);
      assert.ok(card.front && card.back);
    }

    for (const q of dept.quiz) {
      assert.ok(q.id.startsWith('infq'), `Quiz id ${q.id} must start with infq`);
      assert.ok(!quizIds.has(q.id), `Duplicate quiz id: ${q.id}`);
      quizIds.add(q.id);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct <= 3);
    }

    for (const t of dept.examTasks) {
      assert.ok(!taskIds.has(t.id), `Duplicate task id: ${t.id}`);
      taskIds.add(t.id);
      assert.ok(t.topicId && deptNoteIds.has(t.topicId), `Task ${t.id} must map to a valid topicId in ${dept.id}`);
      assert.ok(t.year >= 2023 && t.year <= 2026, `Task ${t.id} should have authentic CKE year`);
      assert.ok(t.arkuszeUrl && t.arkuszeUrl.startsWith('https://arkusze.pl/'), `Expected arkusze.pl URL in ${t.id}`);
      assert.ok(t.examPdfUrl && t.examPdfUrl.startsWith('https://arkusze.pl/'), `Expected examPdfUrl in ${t.id}`);
      assert.ok(t.keyPdfUrl && t.keyPdfUrl.startsWith('https://arkusze.pl/'), `Expected keyPdfUrl in ${t.id}`);

      for (const df of t.dataFiles || []) {
        const rel = df.path.replace(/^\.\//, '');
        const diskPath = path.join(publicDir, rel);
        assert.ok(fs.existsSync(diskPath), `Missing CKE .txt file on disk: ${diskPath} (${t.id})`);
      }

      if (Array.isArray(t.subtasks) && t.subtasks.length > 0) {
        const sumPts = t.subtasks.reduce((acc, st) => acc + (st.maxPoints || 0), 0);
        assert.equal(sumPts, t.maxPoints, `Subtask maxPoints sum mismatch in ${t.id}`);
      }
    }

    assert.ok(dept.exam && dept.exam.timeLimitMin > 0, `${dept.id} should have timed exam`);
    assert.ok(Array.isArray(dept.exam.tasks) && dept.exam.tasks.length >= 3, `${dept.id} exam should have >=3 tasks`);
    for (const ex of dept.exam.tasks) {
      assert.ok(ex.officialAnswer && ex.shortExplanation);
      assert.ok(
        typeof ex.expectedValue === 'number' || ex.expectedText !== undefined,
        `Exam task ${ex.id} must have expectedValue or expectedText`
      );
    }
  });
});

test('NotesView renders C++ code blocks, tables, and inline CKE tasks for Informatyka', () => {
  const dept1 = INFORMATYKA_LEVELS[0];
  const html = renderToStaticMarkup(
    React.createElement(NotesView, {
      level: dept1,
      checkedNotes: {},
      onToggleNote: () => {},
      onGoToFlashcards: () => {},
      activeNoteId: 'infn1-3',
      onSelectNoteId: () => {},
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(html.includes('notes-table'), 'Should render pseudocode dictionary table');
  assert.ok(html.includes('Zadania maturalne CKE do tego tematu'), 'Should render inline CKE tasks under topic');
  assert.ok(html.includes('code-block-card'), 'Should render code block in task/note');
});

test('ExamTaskView renders downloadable CKE .txt files and DepartmentExamView renders timed exam', () => {
  const dept2 = INFORMATYKA_LEVELS[1];
  const tasksHtml = renderToStaticMarkup(
    React.createElement(ExamTaskView, {
      level: dept2,
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(tasksHtml.includes('bin.txt'), 'Should render downloadable bin.txt button');
  assert.ok(tasksHtml.includes('./dane/inf/2023-maj/bin.txt'), 'Should use relative Vite base path for .txt');

  const examHtml = renderToStaticMarkup(
    React.createElement(DepartmentExamView, {
      level: dept2,
      savedExamScore: undefined,
      onSaveExamScore: () => {},
    })
  );
  assert.ok(examHtml.includes('Rozpocznij sprawdzian'), 'Should render timed exam start screen');
});

test('answerCheck validates numeric and text/binary answers accurately', () => {
  assert.equal(checkNumericAnswer('12,5', 12.5, 0.01).ok, true);
  assert.equal(checkNumericAnswer('10', 11, 0).ok, false);
  assert.equal(checkTextAnswer(' 1110100011100011100 ', '1110100011100011100').ok, true);
  assert.equal(checkTextAnswer('form', 'FORM', false).ok, true);
  assert.equal(checkTextAnswer('form', 'FORM', true).ok, false);
});

test('App SSR: guests preview Dział 1 of Informatyka, Dział 2 is locked for guests, locked for unauthorized students, unlocked for admin & authorized student', () => {
  // 1. Guest on Dział 1 -> visible preview
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1',
    JSON.stringify({
      activeCourse: 'informatyka',
      activeLevelByCourse: { informatyka: 'inf-01' },
    })
  );
  const guestD1Html = renderToStaticMarkup(React.createElement(App));
  assert.ok(guestD1Html.includes('Matura Informatyka'), 'Guest should see Matura Informatyka brand');
  assert.ok(guestD1Html.includes('Przypominajka C++'), 'Guest should preview Dział 1');
  assert.ok(guestD1Html.includes('4. Zadania CKE'), 'Guest should see 4. Zadania CKE tab');
  assert.ok(guestD1Html.includes('5. Sprawdzian'), 'Guest should see 5. Sprawdzian tab');

  // 2. Guest on Dział 2 in browser (https:) -> locked
  const prevLoc = globalThis.window.location;
  const prevSession = globalThis.window.sessionStorage;
  globalThis.window.location = { protocol: 'https:', hash: '' };
  globalThis.window.sessionStorage = { getItem: () => '1', setItem: () => {} };
  try {
    globalThis.localStorage.setItem(
      'matura-polski-progress-v1',
      JSON.stringify({
        activeCourse: 'informatyka',
        activeLevelByCourse: { informatyka: 'inf-02' },
      })
    );
    const guestD2Html = renderToStaticMarkup(React.createElement(App));
    assert.ok(guestD2Html.includes('Podgląd ograniczony dla gościa'), 'Guest should see lock on Dział 2');
  } finally {
    globalThis.window.location = prevLoc;
    globalThis.window.sessionStorage = prevSession;
  }

  // 3. Logged-in student without informatyka permission -> locked
  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({
      token: 'test-student-token',
      user: { id: 'stu1', username: 'jan', displayName: 'Jan', role: 'student', allowedCourses: ['probna', 'kurs', 'ustna'] },
    })
  );
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:jan',
    JSON.stringify({
      activeCourse: 'informatyka',
      activeLevelByCourse: { informatyka: 'inf-01' },
    })
  );
  const lockedStudentHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(lockedStudentHtml.includes('Ten kurs jest obecnie zablokowany'), 'Student without informatyka access sees lock screen');

  // 4. Logged-in student WITH informatyka permission -> unlocked
  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({
      token: 'test-student-token',
      user: { id: 'stu1', username: 'jan', displayName: 'Jan', role: 'student', allowedCourses: ['probna', 'kurs', 'ustna', 'informatyka'] },
    })
  );
  const unlockedStudentHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(unlockedStudentHtml.includes('Przypominajka C++'), 'Authorized student sees Dział 1 unlocked');

  globalThis.localStorage.clear();
});

test('coursesCatalog covers all 15 courses and AdminDashboardView/AccountModal load cleanly', async () => {
  const { ALL_COURSE_IDS, ALL_COURSES_CATALOG } = await loadComponent('/src/data/coursesCatalog.js');
  const { AdminDashboardView } = await loadComponent('/src/components/AdminDashboardView.jsx');
  const { AccountModal } = await loadComponent('/src/components/AccountModal.jsx');

  assert.equal(ALL_COURSES_CATALOG.length, 15);
  assert.ok(ALL_COURSE_IDS.includes('informatyka'));
  assert.ok(ALL_COURSE_IDS.includes('owow'));
  assert.ok(ALL_COURSE_IDS.includes('angvocab'));
  assert.ok(ALL_COURSE_IDS.includes('anggram'));
  assert.ok(ALL_COURSE_IDS.includes('angarkusz'));
  assert.ok(ALL_COURSE_IDS.includes('angdjvocab'));
  assert.ok(ALL_COURSE_IDS.includes('angdjgram'));
  assert.ok(ALL_COURSE_IDS.includes('angdjarkusz'));

  const adminHtml = renderToStaticMarkup(
    React.createElement(AdminDashboardView, {
      token: 'test-token',
      currentUser: { id: 'admin', role: 'admin', username: 'admin', displayName: 'Admin' },
      onImpersonateUser: () => {},
    })
  );
  assert.ok(adminHtml.includes('Panel Zarządzania Kursem'), 'AdminDashboardView renders cleanly');
  assert.ok(adminHtml.includes('Informatyka (PR)'), 'AdminDashboardView includes Informatyka (PR)');
  assert.ok(adminHtml.includes('Olimpiada OWoW'), 'AdminDashboardView includes OWoW');

  const modalHtml = renderToStaticMarkup(
    React.createElement(AccountModal, {
      isOpen: true,
      onClose: () => {},
      authSession: {
        token: 'test-token',
        user: { id: 'admin', role: 'admin', username: 'admin', displayName: 'Admin' },
      },
      syncStatus: 'Zsynchronizowano',
      onLoginSuccess: () => {},
      onLogout: () => {},
    })
  );
  assert.ok(modalHtml.includes('+ Wszystkie kursy (15)'), 'AccountModal generator shows all-courses quick button');
  assert.ok(modalHtml.includes('OWoW'), 'AccountModal includes OWoW course pill');
  assert.ok(modalHtml.includes('Informatyka PR'), 'AccountModal includes Informatyka PR course pill');
});

test('Dedicated subpage hash routes resolve each course individually and override default probna', async () => {
  const { COURSE_HASH_PATHS, parseCourseHashRoute, getCourseShareUrl } = await loadComponent(
    '/src/data/coursesCatalog.js'
  );

  // Every course has a distinct hash path
  const uniquePaths = new Set(Object.values(COURSE_HASH_PATHS));
  assert.equal(uniquePaths.size, Object.keys(COURSE_HASH_PATHS).length);

  assert.deepEqual(parseCourseHashRoute('#/informatyka'), { showWelcome: false, course: 'informatyka' });
  assert.deepEqual(parseCourseHashRoute('#/fizyka'), { showWelcome: false, course: 'fizyka' });
  assert.deepEqual(parseCourseHashRoute('#/polski'), { showWelcome: false, course: 'kurs' });
  assert.deepEqual(parseCourseHashRoute('#/polski/probna'), { showWelcome: false, course: 'probna' });
  assert.deepEqual(parseCourseHashRoute('#/polski/ustna'), { showWelcome: false, course: 'ustna' });
  assert.deepEqual(parseCourseHashRoute('#/owow'), { showWelcome: false, course: 'owow' });
  assert.deepEqual(parseCourseHashRoute('#/kostka-rubika/2x2'), { showWelcome: false, course: 'rubik2' });
  assert.deepEqual(parseCourseHashRoute('#/kostka-rubika/3x3'), { showWelcome: false, course: 'rubik3' });
  assert.deepEqual(parseCourseHashRoute('', '?kurs=informatyka'), { showWelcome: false, course: 'informatyka' });

  // Direct link to #/informatyka opens Informatyka directly even if localStorage had probna
  const prevLoc = globalThis.window.location;
  globalThis.window.location = {
    protocol: 'https:',
    origin: 'https://skibidibobus.github.io',
    pathname: '/kompendium-kursow/',
    hash: '#/informatyka',
    search: '',
  };
  try {
    assert.equal(
      getCourseShareUrl('informatyka'),
      'https://skibidibobus.github.io/kompendium-kursow/#/informatyka'
    );
    globalThis.localStorage.setItem(
      'matura-polski-progress-v1',
      JSON.stringify({ activeCourse: 'probna' })
    );
    const html = renderToStaticMarkup(React.createElement(App));
    assert.ok(html.includes('Matura Informatyka'), 'Direct #/informatyka link should open Informatyka, not Polski');
    assert.ok(html.includes('Przypominajka C++'), 'Direct #/informatyka link should render Dział 1 of Informatyka');
    assert.ok(html.includes('#/informatyka'), 'Sidebar share pill should show #/informatyka');
  } finally {
    globalThis.window.location = prevLoc;
    globalThis.localStorage.clear();
  }
});
