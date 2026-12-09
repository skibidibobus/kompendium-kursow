import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadComponent } from './helpers/component-loader.js';

const { FIZYKA_LEVELS } = await loadComponent('/src/data/fizyka/index.js');
const { PHYSICS_DIAGRAMS } = await loadComponent('/src/data/fizyka/diagrams/index.jsx');
const { MathText } = await loadComponent('/src/components/MathText.jsx');
const { NotesView } = await loadComponent('/src/components/NotesView.jsx');
const { ExamTaskView } = await loadComponent('/src/components/ExamTaskView.jsx');
const { checkNumericAnswer } = await loadComponent('/src/utils/answerCheck.js');
const { default: App } = await loadComponent('/src/App.jsx');
const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');

test('Physics Course (FIZYKA_LEVELS): 13 departments, unique IDs, valid SVG diagrams, authentic CKE tasks & 100% topic coverage', () => {
  assert.equal(FIZYKA_LEVELS.length, 13);

  const noteIds = new Set();
  const cardIds = new Set();
  const quizIds = new Set();
  const taskIds = new Set();
  const publicDir = path.resolve(process.cwd(), 'public');

  FIZYKA_LEVELS.forEach((dept, idx) => {
    assert.equal(dept.id, `phys-${String(idx + 1).padStart(2, '0')}`);
    assert.equal(dept.displayNum, idx + 1);
    assert.ok(dept.title && dept.subtitle && dept.duration);
    assert.ok(Array.isArray(dept.notes) && dept.notes.length >= 3, `${dept.id} should have >=3 note sections`);
    assert.ok(Array.isArray(dept.flashcards) && dept.flashcards.length >= 4, `${dept.id} should have >=4 flashcards`);
    assert.ok(Array.isArray(dept.quiz) && dept.quiz.length >= 2, `${dept.id} should have >=2 quiz questions`);
    assert.ok(Array.isArray(dept.examTasks) && dept.examTasks.length >= 10, `${dept.id} should have >=10 CKE tasks (got ${dept.examTasks?.length})`);

    const deptNoteIds = new Set();
    const tasksPerTopic = {};

    for (const note of dept.notes) {
      assert.ok(!noteIds.has(note.id), `Duplicate note id: ${note.id}`);
      noteIds.add(note.id);
      deptNoteIds.add(note.id);
      tasksPerTopic[note.id] = 0;
      for (const block of note.blocks || []) {
        if (block.type === 'diagram') {
          assert.ok(
            typeof PHYSICS_DIAGRAMS[block.svgId] === 'function',
            `Missing SVG diagram ${block.svgId} in ${dept.id}`
          );
        }
      }
    }

    for (const card of dept.flashcards) {
      assert.ok(!cardIds.has(card.id), `Duplicate flashcard id: ${card.id}`);
      cardIds.add(card.id);
      assert.ok(card.front && card.back);
    }

    for (const q of dept.quiz) {
      assert.ok(!quizIds.has(q.id), `Duplicate quiz id: ${q.id}`);
      quizIds.add(q.id);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct <= 3);
    }

    for (const t of dept.examTasks) {
      assert.ok(!taskIds.has(t.id), `Duplicate task id: ${t.id}`);
      taskIds.add(t.id);
      assert.ok(t.topicId && deptNoteIds.has(t.topicId), `Task ${t.id} must map to a valid topicId in ${dept.id}`);
      tasksPerTopic[t.topicId] += 1;
      assert.ok(t.year >= 2015 && t.year <= 2026, `Task ${t.id} should have authentic CKE year`);
      assert.ok(t.arkuszeUrl && t.arkuszeUrl.startsWith('https://arkusze.pl/'), `Expected arkusze.pl URL in ${t.id}`);
      assert.ok(t.examPdfUrl && t.examPdfUrl.startsWith('https://arkusze.pl/'), `Expected examPdfUrl in ${t.id}`);
      assert.ok(t.keyPdfUrl && t.keyPdfUrl.startsWith('https://arkusze.pl/'), `Expected keyPdfUrl in ${t.id}`);

      if (t.svgId) {
        assert.ok(
          typeof PHYSICS_DIAGRAMS[t.svgId] === 'function',
          `Missing task SVG diagram ${t.svgId} in ${t.id}`
        );
      }
      if (t.figureImage) {
        assert.ok(
          t.figureImage.startsWith('./cke/') || t.figureImage.startsWith('/cke/'),
          `Expected ./cke/ or /cke/ figureImage in ${t.id} (got ${t.figureImage})`
        );
        const imgPath = path.join(publicDir, t.figureImage.replace(/^\.?\//, ''));
        assert.ok(fs.existsSync(imgPath), `Missing CKE figure image on disk: ${t.figureImage} (${t.id})`);
      }
      if (Array.isArray(t.subtasks) && t.subtasks.length > 0) {
        const sumPts = t.subtasks.reduce((acc, st) => acc + (st.maxPoints || 0), 0);
        assert.equal(sumPts, t.maxPoints, `Subtask maxPoints sum mismatch in ${t.id}`);
      }
    }

    // Every single topic in every physics department must have at least 1 authentic CKE task right below it
    for (const [topicId, cnt] of Object.entries(tasksPerTopic)) {
      assert.ok(cnt >= 1, `Topic ${topicId} in ${dept.id} has 0 assigned CKE tasks`);
    }

    assert.ok(dept.exam && dept.exam.timeLimitMin > 0, `${dept.id} should have timed exam`);
    assert.ok(Array.isArray(dept.exam.tasks) && dept.exam.tasks.length >= 3, `${dept.id} exam should have >=3 tasks`);
    for (const ex of dept.exam.tasks) {
      assert.ok(ex.roundingRule && ex.officialAnswer && ex.shortExplanation);
      assert.equal(typeof ex.expectedValue, 'number');
    }
  });
});

test('NotesView renders inline CKE tasks right under each Physics topic', () => {
  const dept2 = FIZYKA_LEVELS[1]; // Kinematyka
  // All-topics mode shows topic CKE summary bar & preview chips
  const allHtml = renderToStaticMarkup(
    React.createElement(NotesView, {
      level: dept2,
      checkedNotes: {},
      onToggleNote: () => {},
      onGoToFlashcards: () => {},
      activeNoteId: null,
      onSelectNoteId: () => {},
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(allHtml.includes('Zadania maturalne CKE do tego tematu'), 'Should render topic CKE practice header');
  assert.ok(allHtml.includes('CKE'), 'Should render CKE count badge on topic pills');

  // Single-topic mode expands authentic CKE task cards directly under the topic
  const singleHtml = renderToStaticMarkup(
    React.createElement(NotesView, {
      level: dept2,
      checkedNotes: {},
      onToggleNote: () => {},
      onGoToFlashcards: () => {},
      activeNoteId: 'pn2-3',
      onSelectNoteId: () => {},
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(singleHtml.includes('Arkusz PDF'), 'Single-topic view should render expanded CkeTaskCard with Arkusz PDF link');
  assert.ok(singleHtml.includes('Klucz PDF'), 'Single-topic view should render Klucz PDF link');
  assert.ok(singleHtml.includes('Maj 2026'), 'Single-topic view for pn2-3 should render real CKE Maj 2026 task');
});

test('ExamTaskView renders topic/year/difficulty filters and authentic CKE cards', () => {
  const dept7 = FIZYKA_LEVELS[6]; // Termodynamika
  const html = renderToStaticMarkup(
    React.createElement(ExamTaskView, {
      level: dept7,
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(html.includes('Wszystkie tematy'), 'Should render topic filter');
  assert.ok(html.includes('Rocznik:'), 'Should render year filter');
  assert.ok(html.includes('Arkusz PDF'), 'Should render direct arkusze.pl PDF link');
  assert.ok(html.includes('src="./cke/2026-maj-z6.png"') || html.includes('src="/cke/2026-maj-z6.png"'), 'Should render cropped CKE figure image with valid base path');
});

test('App SSR: locks Physics course by default for guests and unlocks for admin', () => {
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1',
    JSON.stringify({
      activeCourse: 'fizyka',
      activeLevelByCourse: { fizyka: 'phys-01' },
    })
  );
  const guestHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(guestHtml.includes('Ten kurs jest obecnie zablokowany'), 'Guest should see locked Physics course');

  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({
      token: 'test-admin-token',
      user: { id: 'admin', username: 'admin', displayName: 'Admin', role: 'admin' },
    })
  );
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:admin',
    JSON.stringify({
      activeCourse: 'fizyka',
      activeLevelByCourse: { fizyka: 'phys-01' },
    })
  );
  const adminHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(adminHtml.includes('Matura Fizyka'), 'Admin should render Matura Fizyka brand');
  assert.ok(adminHtml.includes('4. Zadania CKE'), 'Admin should render 4. Zadania CKE tab');
  assert.ok(adminHtml.includes('5. Sprawdzian'), 'Admin should render 5. Sprawdzian tab');
  assert.ok(adminHtml.includes('Fundamenty Matematyczne'), 'Admin should render Dział 1');
  assert.ok(adminHtml.includes('Zadania maturalne CKE do tego tematu'), 'Admin should see inline CKE tasks right under topics');
  globalThis.localStorage.clear();
});

test('MathText renders **bold** as <strong> and $math$ via KaTeX', () => {
  const html = renderToStaticMarkup(
    React.createElement(MathText, { text: 'W toczeniu **siła tarcia $T_s$** nie wykonuje pracy.' })
  );
  assert.ok(html.includes('<strong>'), 'Should render <strong> for **bold**');
  assert.ok(!html.includes('**'), 'Should not leave literal ** in rendered output');
  assert.ok(html.includes('katex'), 'Should render KaTeX for $T_s$');
});

test('checkNumericAnswer parses Polish scientific notation, units and fractions', () => {
  assert.equal(checkNumericAnswer('4,74 * 10^24', 4.74e24).ok, true);
  assert.equal(checkNumericAnswer('4,74·10^(-11)', 4.74e-11).ok, true);
  assert.equal(checkNumericAnswer('10^-5', 1e-5, 1e-7).ok, true);
  assert.equal(checkNumericAnswer('2/3', 0.67, 0.02).ok, true);
  assert.equal(checkNumericAnswer('1,5 m/s', 1.5, 0.01).ok, true);
  assert.equal(checkNumericAnswer('abc', 10).valid, false);
});
