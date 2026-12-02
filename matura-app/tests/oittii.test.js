import test from 'node:test';
import assert from 'node:assert/strict';
import { loadComponent } from './helpers/component-loader.js';

const { OITT_PROG_LEVELS } = await loadComponent('/src/data/oittii/prog/index.js');
const { OITTII_DIAGRAMS } = await loadComponent('/src/data/oittii/diagrams/index.jsx');
const { ALL_COURSE_IDS, parseCourseHashRoute } = await loadComponent('/src/data/coursesCatalog.js');
const { resolveCourseAccess } = await loadComponent('/src/utils/access.ts');
const { MathText } = await loadComponent('/src/components/MathText.jsx');
const { NotesView } = await loadComponent('/src/components/NotesView.jsx');
const { QuizView } = await loadComponent('/src/components/QuizView.jsx');
const { ExamTaskView } = await loadComponent('/src/components/ExamTaskView.jsx');
const { CkeTaskCard } = await loadComponent('/src/components/CkeTaskCard.jsx');
const { DepartmentExamView } = await loadComponent('/src/components/DepartmentExamView.jsx');
const { WelcomePage } = await loadComponent('/src/components/WelcomePage.jsx');
const { Sidebar } = await loadComponent('/src/components/Sidebar.jsx');
const { default: App } = await loadComponent('/src/App.jsx');
const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');

test('OIT_TIF Diagrams: all 6 Blok Programistyczny SVGs are exported in OITTII_DIAGRAMS', () => {
  const expectedIds = [
    'svg-oitp-etapy',
    'svg-oitp-uml-testy',
    'svg-oitp-web-eventloop',
    'svg-oitp-sql-joins',
    'svg-oitp-algorytmy-graf',
    'svg-oitp-owasp-auth',
  ];
  assert.equal(Object.keys(OITTII_DIAGRAMS).length, 6);
  for (const id of expectedIds) {
    assert.ok(OITTII_DIAGRAMS[id], `Missing SVG diagram ${id}`);
  }
});

test('OIT_TIF Blok Programistyczny (OITT_PROG_LEVELS): 10 chapters, unique IDs, valid simulators, balanced MCQs & zero KaTeX/code leaks', () => {
  assert.equal(OITT_PROG_LEVELS.length, 10);

  const noteIds = new Set();
  const cardIds = new Set();
  const quizIds = new Set();
  const examTaskIds = new Set();
  const simulatorTaskIds = new Set();

  const checkMathTextClean = (where, text) => {
    if (typeof text !== 'string') return;
    const html = renderToStaticMarkup(React.createElement(MathText, { text }));
    assert.ok(!html.includes('katex-error'), `KaTeX render error in ${where}: ${text.slice(0, 120)}`);
    assert.ok(!text.includes('```') || html.includes('class="math-code-block"'), `Fenced code block must render as <pre class="math-code-block"> in ${where}`);
    assert.ok(!html.includes('```'), `Raw triple backticks leaked in rendered HTML for ${where}`);
    // Ensure PHP variables inside backticks are rendered inside <code>, never parsed as KaTeX
    if (/`[^`]*\$[a-zA-Z_][^`]*`/.test(text) && !/\$(?!`[^`]*\$)[^`\n]*\$/.test(text.replace(/`[^`]*`/g, ''))) {
      assert.ok(!html.includes('class="katex"'), `Inline PHP/code variable accidentally parsed as KaTeX in ${where}: ${text}`);
    }
  };

  OITT_PROG_LEVELS.forEach((dept, idx) => {
    assert.equal(dept.id, `oitp-${String(idx + 1).padStart(2, '0')}`);
    assert.equal(dept.displayNum, idx + 1);
    assert.ok(dept.title && dept.subtitle && dept.duration);
    assert.ok(Array.isArray(dept.notes) && dept.notes.length >= 2);
    assert.ok(Array.isArray(dept.flashcards) && dept.flashcards.length >= 16);
    assert.ok(Array.isArray(dept.quiz) && dept.quiz.length >= 12);
    assert.ok(Array.isArray(dept.examTasks) && dept.examTasks.length >= 3);

    const localNoteIds = new Set();
    const deptMcqDist = [0, 0, 0, 0];

    for (const note of dept.notes) {
      assert.ok(note.id.startsWith('opn'));
      assert.ok(!noteIds.has(note.id), `Duplicate note id ${note.id}`);
      noteIds.add(note.id);
      localNoteIds.add(note.id);
      assert.ok(Array.isArray(note.blocks) && note.blocks.length >= 1);
      checkMathTextClean(note.id, note.title);
      for (const [bIdx, block] of note.blocks.entries()) {
        if (block.svgId) {
          assert.ok(
            Object.prototype.hasOwnProperty.call(OITTII_DIAGRAMS, block.svgId),
            `Missing diagram ${block.svgId} in ${note.id}`
          );
        }
        checkMathTextClean(`${note.id}.b${bIdx}`, block.text);
        checkMathTextClean(`${note.id}.b${bIdx}.title`, block.title);
        block.items?.forEach((it, iIdx) => {
          if (typeof it === 'string') checkMathTextClean(`${note.id}.b${bIdx}.i${iIdx}`, it);
          else {
            checkMathTextClean(`${note.id}.b${bIdx}.i${iIdx}.t`, it.title);
            checkMathTextClean(`${note.id}.b${bIdx}.i${iIdx}.s`, it.summary);
            it.details?.bullets?.forEach((b, k) => checkMathTextClean(`${note.id}.b${bIdx}.bl${k}`, b));
            checkMathTextClean(`${note.id}.b${bIdx}.essay`, it.details?.essayUse);
          }
        });
        block.headers?.forEach((h, hIdx) => checkMathTextClean(`${note.id}.h${hIdx}`, h));
        block.rows?.forEach((r, rIdx) => r.forEach((c, cIdx) => checkMathTextClean(`${note.id}.r${rIdx}c${cIdx}`, c)));
      }
    }

    for (const card of dept.flashcards) {
      assert.ok(card.id.startsWith('opf'));
      assert.ok(!cardIds.has(card.id), `Duplicate card id ${card.id}`);
      cardIds.add(card.id);
      assert.ok(card.front && card.back);
      checkMathTextClean(`${card.id}.front`, card.front);
      checkMathTextClean(`${card.id}.back`, card.back);
      checkMathTextClean(`${card.id}.hint`, card.hint);
    }

    for (const q of dept.quiz) {
      assert.ok(q.id.startsWith('opq'));
      assert.ok(!quizIds.has(q.id), `Duplicate quiz id ${q.id}`);
      quizIds.add(q.id);
      assert.equal(q.options.length, 4);
      assert.ok(q.correct >= 0 && q.correct <= 3);
      assert.ok(q.explanation);
      assert.ok(Array.isArray(q.whyWrong) && q.whyWrong.length === 4);
      deptMcqDist[q.correct] += 1;
      checkMathTextClean(`${q.id}.q`, q.q);
      q.options.forEach((o, oIdx) => checkMathTextClean(`${q.id}.o${oIdx}`, o));
      checkMathTextClean(`${q.id}.exp`, q.explanation);
      q.whyWrong.forEach((w, wIdx) => checkMathTextClean(`${q.id}.w${wIdx}`, w));
      checkMathTextClean(`${q.id}.tip`, q.examTip);
    }

    for (const task of dept.examTasks) {
      assert.ok(task.id.startsWith('oitp-task-'));
      assert.ok(!examTaskIds.has(task.id), `Duplicate task id ${task.id}`);
      examTaskIds.add(task.id);
      assert.ok(localNoteIds.has(task.topicId), `Task ${task.id} missing topicId ${task.topicId}`);
      checkMathTextClean(`${task.id}.prompt`, task.prompt);
      checkMathTextClean(`${task.id}.hint`, task.hint);
      for (const st of task.subtasks || []) {
        checkMathTextClean(`${task.id}.${st.num}.prompt`, st.prompt);
        if (st.placeholder && typeof st.expectedText === 'string') {
          assert.notEqual(
            st.placeholder.replace(/^np\.\s*/i, '').trim(),
            st.expectedText.trim(),
            `Placeholder spoiler detected in ${task.id}.${st.num}`
          );
        }
        st.options?.forEach((o, oIdx) => checkMathTextClean(`${task.id}.${st.num}.o${oIdx}`, o));
        st.statements?.forEach((s, sIdx) => checkMathTextClean(`${task.id}.${st.num}.tf${sIdx}`, s.text));
        st.solutionSteps?.forEach((s, sIdx) => checkMathTextClean(`${task.id}.${st.num}.step${sIdx}`, s));
      }
    }

    assert.ok(dept.exam && Array.isArray(dept.exam.tasks) && dept.exam.tasks.length >= 1);
    for (const ex of dept.exam.tasks) {
      assert.ok(ex.id.startsWith('ex-oitp-'));
      assert.ok(!simulatorTaskIds.has(ex.id), `Duplicate exam task id ${ex.id}`);
      simulatorTaskIds.add(ex.id);
      checkMathTextClean(`${ex.id}.title`, ex.title);
      checkMathTextClean(`${ex.id}.prompt`, ex.prompt);
      checkMathTextClean(`${ex.id}.exp`, ex.shortExplanation);
      if (Array.isArray(ex.options)) {
        assert.ok(ex.correct >= 0 && ex.correct < ex.options.length);
        deptMcqDist[ex.correct] += 1;
        ex.options.forEach((o, oIdx) => checkMathTextClean(`${ex.id}.o${oIdx}`, o));
      }
    }

    // Balance guard: every chapter must distribute MCQ answers across all 4 positions (max <= 40%)
    const totalMcqsInDept = deptMcqDist.reduce((a, b) => a + b, 0);
    for (let k = 0; k < 4; k++) {
      assert.ok(
        deptMcqDist[k] >= 2 && deptMcqDist[k] / totalMcqsInDept <= 0.4,
        `${dept.id} MCQ option distribution imbalanced: ${JSON.stringify(deptMcqDist)}`
      );
    }
  });

  // Official Stage I, II, and III simulators (Chapters 5, 8, 9, 10)
  const ch5 = OITT_PROG_LEVELS[4];
  assert.equal(ch5.exam.timeLimitMin, 20);
  assert.equal(ch5.exam.tasks.length, 20);

  const ch8 = OITT_PROG_LEVELS[7];
  assert.equal(ch8.exam.timeLimitMin, 60);
  assert.equal(ch8.exam.tasks.length, 24);
  assert.equal(ch8.exam.tasks.reduce((sum, t) => sum + (t.maxPoints || 1), 0), 40);

  const ch9 = OITT_PROG_LEVELS[8];
  assert.equal(ch9.exam.timeLimitMin, 60);
  assert.equal(ch9.exam.tasks.length, 3);
  assert.equal(ch9.exam.tasks.reduce((sum, t) => sum + (t.maxPoints || 1), 0), 15);

  const ch10 = OITT_PROG_LEVELS[9];
  assert.equal(ch10.exam.timeLimitMin, 30);
  assert.equal(ch10.exam.tasks.length, 30);
  assert.equal(ch10.exam.tasks.reduce((sum, t) => sum + (t.maxPoints || 1), 0), 30);
  assert.equal(ch10.exam.sequential, true);
});

test('OIT_TIF catalog, Olimpiady tab (OWoW + OIT_TIF), 14-day trial & SSR views without CKE/teletechnika leaks', () => {
  assert.ok(ALL_COURSE_IDS.includes('oittprog'));
  assert.ok(!ALL_COURSE_IDS.includes('oitttele'), 'oitttele must be removed from course catalog');

  assert.deepEqual(parseCourseHashRoute('#/oittii', ''), { showWelcome: false, course: 'oittprog' });
  assert.deepEqual(parseCourseHashRoute('#/oittprog', ''), { showWelcome: false, course: 'oittprog' });

  const trialUser = {
    id: 'usr-oittii-trial',
    username: 'olimp-2026',
    displayName: 'Olimpijczyk',
    role: 'student',
    allowedCourses: [],
    firstTopicTrialActive: true,
    firstTopicTrialDaysRemaining: 14,
    firstTopicTrialExpiresAt: new Date(Date.now() + 14 * 86400_000).toISOString(),
  };

  const lvl0 = resolveCourseAccess({ user: trialUser, courseId: 'oittprog', levelIndex: 0, isBrowser: true });
  const lvl1 = resolveCourseAccess({ user: trialUser, courseId: 'oittprog', levelIndex: 1, isBrowser: true });
  assert.equal(lvl0.allowed, true);
  assert.equal(lvl0.mode, 'trial-first-topic');
  assert.equal(lvl1.allowed, false);
  assert.equal(lvl1.mode, 'trial-locked-level');

  const stripTags = (html) => String(html || '').replace(/<[^>]+>/g, ' ');
  const ch1 = OITT_PROG_LEVELS[0];
  const ch4 = OITT_PROG_LEVELS[3];
  const ch10 = OITT_PROG_LEVELS[9];

  const notesHtml = renderToStaticMarkup(
    React.createElement(NotesView, {
      level: ch4,
      checkedNotes: {},
      onToggleNote: () => {},
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(!/\bCKE\b|arkusze\.pl|maturaln/i.test(stripTags(notesHtml)));
  assert.ok(!notesHtml.includes('katex-error'), 'PHP notes must render cleanly without KaTeX errors');
  assert.ok(notesHtml.includes('OIT_TIF'));

  const quizHtml = renderToStaticMarkup(
    React.createElement(QuizView, {
      level: OITT_PROG_LEVELS[2],
      onSaveScore: () => {},
    })
  );
  assert.ok(!/\bCKE\b|arkusze\.pl/i.test(stripTags(quizHtml)));
  assert.ok(!quizHtml.includes('```'), 'Fenced code snippets in quizzes must render inside <pre> without raw ```');

  const tasksHtml = renderToStaticMarkup(
    React.createElement(ExamTaskView, {
      level: ch1,
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(!/\bCKE\b|arkusze\.pl|maturaln/i.test(stripTags(tasksHtml)));

  const cardHtml = renderToStaticMarkup(
    React.createElement(CkeTaskCard, {
      task: ch1.examTasks[0],
      index: 0,
      isSolved: false,
      onToggleTask: () => {},
    })
  );
  assert.ok(!/\bCKE\b|arkusze\.pl|maturaln|Karta Wzorów/i.test(stripTags(cardHtml)));

  const exam10Html = renderToStaticMarkup(
    React.createElement(DepartmentExamView, {
      level: ch10,
      onSaveExamScore: () => {},
    })
  );
  assert.ok(!/\bCKE\b|arkusze\.pl/i.test(stripTags(exam10Html)));
  assert.ok(exam10Html.includes('Rozpocznij sprawdzian (30 min)'));

  const welcomeHtml = renderToStaticMarkup(
    React.createElement(WelcomePage, {
      theme: 'dark',
      onToggleTheme: () => {},
      authUser: null,
      onLoginSuccess: () => {},
      onReturnToCourse: () => {},
      onLogout: () => {},
      onEnterGuest: () => {},
      onOpenRanking: () => {},
      onEnterRubik: () => {},
      onEnterOwow: () => {},
      onEnterCourse: () => {},
      onEnterMatura: () => {},
    })
  );
  assert.ok(welcomeHtml.includes('Olimpiady'));
  assert.ok(welcomeHtml.includes('Olimpiada Wiedzy o Wynalazczości'));
  assert.ok(welcomeHtml.includes('Olimpiada Innowacji Technicznych (OIT_TIF)'));
  assert.ok(welcomeHtml.includes('Otwórz Kurs OIT_TIF'));
  assert.ok(!welcomeHtml.includes('Blok Teletechniczny'));

  const sidebarHtml = renderToStaticMarkup(
    React.createElement(Sidebar, {
      theme: 'dark',
      onToggleTheme: () => {},
      activeCourse: 'oittprog',
      onSelectCourse: () => {},
      levels: OITT_PROG_LEVELS,
      activeLevelId: 'oitp-01',
      onSelectLevel: () => {},
      isLevelCompleted: () => false,
      completedLevelsCount: 0,
      allowedCourses: ['oittprog', 'owow'],
      authUser: { ...trialUser, allowedCourses: ['oittprog', 'owow'] },
    })
  );
  assert.ok(sidebarHtml.includes('Olimpiady'));
  assert.ok(sidebarHtml.includes('OWoW'));
  assert.ok(sidebarHtml.includes('OIT_TIF'));
  assert.ok(!sidebarHtml.includes('Teletechniczny'));

  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({ token: 'tok-oittii', user: { ...trialUser, allowedCourses: ['oittprog'] } })
  );
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:olimp-2026',
    JSON.stringify({ activeCourse: 'oittprog', activeLevelByCourse: { oittprog: 'oitp-01' } })
  );
  const appProgHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(appProgHtml.includes('Olimpiada OIT_TIF'));
  assert.ok(appProgHtml.includes('4. Zadania praktyczne'));
  assert.ok(!appProgHtml.includes('4. Zadania CKE'));
  globalThis.localStorage.clear();
});
