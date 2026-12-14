import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadComponent } from './helpers/component-loader.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { OWOW_LEVELS } = await loadComponent('/src/data/owow/index.js');
const { OWOW_TEST_BANK } = await loadComponent('/src/data/owow/testBank.js');
const {
  OWOW_PRESENTATION_META,
  OWOW_PRESENTATION_SLIDES,
  OWOW_PRESENTATION_LIVE_QUIZ,
} = await loadComponent('/src/data/owow/presentationData.js');
const { NotesView } = await loadComponent('/src/components/NotesView.jsx');
const { FlashcardsView } = await loadComponent('/src/components/FlashcardsView.jsx');
const { QuizView } = await loadComponent('/src/components/QuizView.jsx');
const { DepartmentExamView } = await loadComponent('/src/components/DepartmentExamView.jsx');
const { OwowTestBankView } = await loadComponent('/src/components/OwowTestBankView.jsx');
const { OwowPresentationView } = await loadComponent('/src/components/OwowPresentationView.jsx');
const { OwowPresentationDiagram } = await loadComponent('/src/components/OwowPresentationDiagrams.jsx');
const { WelcomePage } = await loadComponent('/src/components/WelcomePage.jsx');
const { default: App } = await loadComponent('/src/App.jsx');
const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');

test('OWoW Course (OWOW_LEVELS): 11 departments, unique IDs, >=320 flashcards, >=170 quizzes, 3 timed simulators', () => {
  assert.equal(OWOW_LEVELS.length, 11);

  const noteIds = new Set();
  const cardIds = new Set();
  const quizIds = new Set();
  const examTaskIds = new Set();
  let totalNotes = 0;
  let totalCards = 0;
  let totalQuiz = 0;
  let simulatorCount = 0;

  OWOW_LEVELS.forEach((dept, idx) => {
    assert.equal(dept.id, `owow-${String(idx + 1).padStart(2, '0')}`);
    assert.equal(dept.displayNum, idx + 1);
    assert.ok(dept.title && dept.subtitle && dept.duration);
    assert.ok(Array.isArray(dept.notes) && dept.notes.length >= 3, `${dept.id} should have >=3 notes`);
    assert.ok(Array.isArray(dept.flashcards) && dept.flashcards.length >= 20, `${dept.id} should have >=20 flashcards`);
    assert.ok(Array.isArray(dept.quiz) && dept.quiz.length >= 15, `${dept.id} should have >=15 quiz questions`);

    for (const note of dept.notes) {
      assert.ok(note.id.startsWith('on'), `Note id ${note.id} must start with 'on'`);
      assert.ok(!noteIds.has(note.id), `Duplicate note id: ${note.id}`);
      noteIds.add(note.id);
      assert.ok(Array.isArray(note.blocks) && note.blocks.length >= 1, `Note ${note.id} must have blocks`);
      totalNotes += 1;
    }

    for (const card of dept.flashcards) {
      assert.ok(card.id.startsWith('of'), `Card id ${card.id} must start with 'of'`);
      assert.ok(!cardIds.has(card.id), `Duplicate card id: ${card.id}`);
      cardIds.add(card.id);
      assert.ok(card.front && card.back, `Card ${card.id} needs front and back`);
      totalCards += 1;
    }

    const quizDist = [0, 0, 0, 0];
    for (const q of dept.quiz) {
      assert.ok(q.id.startsWith('oq'), `Quiz id ${q.id} must start with 'oq'`);
      assert.ok(!quizIds.has(q.id), `Duplicate quiz id: ${q.id}`);
      quizIds.add(q.id);
      assert.equal(q.options.length, 4, `Quiz ${q.id} must have 4 options`);
      assert.ok(q.correct >= 0 && q.correct <= 3, `Quiz ${q.id} correct must be 0..3`);
      assert.ok(q.explanation, `Quiz ${q.id} must have explanation`);
      assert.ok(Array.isArray(q.whyWrong) && q.whyWrong.length === 4, `Quiz ${q.id} must have 4 whyWrong notes`);
      assert.ok(
        q.whyWrong[q.correct].startsWith('Poprawna'),
        `Quiz ${q.id} whyWrong[${q.correct}] must correspond to correct option`
      );
      quizDist[q.correct] += 1;
      totalQuiz += 1;
    }
    const minQuizOpt = Math.floor(dept.quiz.length / 4);
    const maxQuizOpt = Math.ceil(dept.quiz.length / 4);
    assert.ok(
      quizDist.every((c) => c >= minQuizOpt && c <= maxQuizOpt),
      `${dept.id} quiz correct positions must be balanced (${quizDist.join('/')})`
    );

    if (dept.exam) {
      simulatorCount += 1;
      assert.equal(dept.exam.timeLimitMin, 20, `${dept.id} simulator should have 20-minute limit`);
      assert.equal(dept.exam.sequential, true, `${dept.id} simulator should enforce sequential mode`);
      assert.equal(dept.exam.multiSelect, true, `${dept.id} simulator should enforce multi-select mode`);
      assert.equal(dept.exam.tasks.length, 20, `${dept.id} simulator should have 20 questions`);
      const cardDist = { 1: 0, 2: 0, 3: 0, 4: 0 };
      for (const t of dept.exam.tasks) {
        assert.ok(t.id.startsWith('ex-owow-'), `Simulator task ${t.id} must start with 'ex-owow-'`);
        assert.ok(!examTaskIds.has(t.id), `Duplicate simulator task id: ${t.id}`);
        examTaskIds.add(t.id);
        assert.equal(t.options.length, 4, `Task ${t.id} must have 4 options`);
        assert.ok(
          Array.isArray(t.correct) &&
            t.correct.length >= 1 &&
            t.correct.length <= 4 &&
            t.correct.every((c) => c >= 0 && c <= 3) &&
            new Set(t.correct).size === t.correct.length,
          `Task ${t.id} correct must be a unique non-empty array of 0..3`
        );
        assert.ok(t.officialAnswer && t.shortExplanation);
        cardDist[t.correct.length] += 1;
      }
      assert.deepEqual(
        cardDist,
        { 1: 8, 2: 7, 3: 4, 4: 1 },
        `${dept.id} simulator must have realistic multi-select mix (8x1, 7x2, 4x3, 1x4)`
      );
    }
  });

  assert.ok(totalNotes >= 40, `Expected >=40 notes, got ${totalNotes}`);
  assert.ok(totalCards >= 330, `Expected >=330 flashcards, got ${totalCards}`);
  assert.ok(totalQuiz >= 170, `Expected >=170 quiz questions, got ${totalQuiz}`);
  assert.equal(simulatorCount, 3, 'Expected 3 Stage 1 simulators (departments 5, 9, 10)');
  assert.ok(OWOW_LEVELS[10].flashcards.length >= 100, 'Dept 11 should contain >=100 flashcards from Orlowski');
  assert.ok(
    OWOW_LEVELS[10].flashcards.some((c) => c.category === 'plemiona i kraje'),
    'Dept 11 should contain tribe/civilization enumeration flashcards'
  );
});

test('OWoW App SSR: locked by default for guests, unlocked for admin and authorized student', () => {
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1',
    JSON.stringify({
      activeCourse: 'owow',
      activeLevelByCourse: { owow: 'owow-01' },
    })
  );
  const guestHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(guestHtml.includes('Ten kurs jest obecnie zablokowany'), 'Guest should see locked OWoW course');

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
      activeCourse: 'owow',
      activeLevelByCourse: { owow: 'owow-10' },
    })
  );
  const adminHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(adminHtml.includes('Olimpiada OWoW'), 'Admin should render Olimpiada OWoW brand');
  assert.ok(adminHtml.includes('4. Symulator I etapu'), 'Admin on owow-10 should see 4. Symulator I etapu tab');
  assert.ok(adminHtml.includes('Wielka Powtórka'), 'Admin should render Dział 10 content');

  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({
      token: 'test-student-token',
      user: {
        id: 'stu-owow',
        username: 'oliwia-1234',
        displayName: 'Oliwia',
        role: 'student',
        allowedCourses: ['probna', 'kurs', 'ustna', 'owow'],
      },
    })
  );
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:oliwia-1234',
    JSON.stringify({
      activeCourse: 'owow',
      activeLevelByCourse: { owow: 'owow-01' },
    })
  );
  const studentHtml = renderToStaticMarkup(React.createElement(App));
  assert.ok(studentHtml.includes('Regulamin OWoW 2026/2027'), 'Authorized student should see OWoW notes');
  globalThis.localStorage.clear();
});

test('DepartmentExamView and WelcomePage render OWoW simulator and hub card cleanly', () => {
  const dept10 = OWOW_LEVELS[9];
  const simHtml = renderToStaticMarkup(
    React.createElement(DepartmentExamView, {
      level: dept10,
      savedExamScore: 19,
      onSaveExamScore: () => {},
    })
  );
  assert.ok(simHtml.includes('PEŁNY SYMULATOR I ETAPU OWoW'), 'Should render full OWoW simulator title');
  assert.ok(simHtml.includes('19/20 pkt'), 'Should display saved score out of 20');

  const welcomeHtml = renderToStaticMarkup(
    React.createElement(WelcomePage, {
      theme: 'dark',
      onToggleTheme: () => {},
      onLoginSuccess: () => {},
      onReturnToCourse: () => {},
      onLogout: () => {},
      onEnterGuest: () => {},
      onOpenRanking: () => {},
    })
  );
  assert.ok(welcomeHtml.includes('Olimpiada Wiedzy o Wynalazczości'), 'WelcomePage should include OWoW card');
  assert.ok(welcomeHtml.includes('Otwórz Kurs OWoW'), 'WelcomePage should include OWoW CTA');
});

test('OWoW views and content never leak matura/CKE labels and stay aligned with official PZSWiR sources', () => {
  const dept1 = OWOW_LEVELS[0];
  const notesHtml = renderToStaticMarkup(
    React.createElement(NotesView, {
      level: dept1,
      checkedNotes: {},
      onToggleNote: () => {},
      onGoNext: () => {},
    })
  );
  assert.ok(!/Zastosowanie na maturze|Wskazówka CKE|\bCKE\b/i.test(notesHtml), 'OWoW NotesView must not render matura/CKE labels');

  const quizHtml = renderToStaticMarkup(
    React.createElement(QuizView, {
      level: dept1,
      bestScore: 0,
      onCompleteQuiz: () => {},
      onNextLevel: () => {},
    })
  );
  assert.ok(!/Wskazówka CKE|Zastosowanie na maturze|\bCKE\b/i.test(quizHtml), 'OWoW QuizView must not render matura/CKE labels');

  const notesSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/NotesView.jsx'), 'utf8');
  const quizSrc = fs.readFileSync(path.resolve(__dirname, '../src/components/QuizView.jsx'), 'utf8');
  assert.ok(notesSrc.includes('Wskazówka na I etap OWoW:'), 'NotesView should label OWoW tips specifically for OWoW');
  assert.ok(quizSrc.includes('💡 Wskazówka na OWoW:'), 'QuizView should label OWoW tips specifically for OWoW');

  const serializedOwow = JSON.stringify(OWOW_LEVELS);
  assert.ok(!/\bCKE\b|matur[ayęeio]/i.test(serializedOwow), 'OWoW course data must not mention matura or CKE');
  assert.ok(!/Art\. 55\b|Art\. 213\b|Art\. 25 ust\. 4\b|Art\. 103 ust\. 3 pkt 1\b/.test(serializedOwow), 'OWoW data must not contain outdated/wrong PWP article citations');
  assert.ok(!/Caj Lun|John Harrison|Leibniz|Witruwiusz/.test(serializedOwow), 'OWoW history data must not cite authors absent from Orlowski (1993)');
  assert.ok(serializedOwow.includes('Art. 30'), 'OWoW data should cite Art. 30 for patent dodatkowy');
  assert.ok(serializedOwow.includes('Art. 197 ust. 3'), 'OWoW data should cite Art. 197 ust. 3 for topography 2-year window');
  assert.ok(serializedOwow.includes('Art. 236 ust. 1'), 'OWoW data should cite Art. 236 ust. 1/1¹ for UPRP representation');
});

test('FlashcardsView supports favorites filter, star toggle, and Quizlet/Notebook green/red swipe CSS', () => {
  const dept11Cards = OWOW_LEVELS[10].flashcards.slice(0, 3);
  const fcHtml = renderToStaticMarkup(
    React.createElement(FlashcardsView, {
      cards: dept11Cards,
      cardStatus: {},
      onSetCardStatus: () => {},
      favoriteCards: { [dept11Cards[0].id]: true },
      onToggleFavoriteCard: () => {},
    })
  );
  assert.ok(fcHtml.includes('Ulubione (1)'), 'Should display favorites filter pill with count');
  assert.ok(fcHtml.includes('fc-fav-btn is-favorite'), 'Should mark favorited card with active star button');

  const cssSrc = fs.readFileSync(path.resolve(__dirname, '../src/index.css'), 'utf8');
  assert.ok(cssSrc.includes('fcSwipeRightKnown') && cssSrc.includes('fcSwipeLeftReview'), 'Should define green right and red left swipe keyframes');
  assert.ok(cssSrc.includes('.fc-card-shell.swiping-known') && cssSrc.includes('.fc-card-shell.swiping-review'), 'Should define swipe animation classes');
});

test('OWoW 50-Test Bank (1000 unique mixed ABCD questions) & OwowTestBankView SSR', () => {
  assert.equal(OWOW_TEST_BANK.length, 50, 'Must have exactly 50 Stage 1 tests');

  const seenIds = new Set();
  const seenQuestions = new Set();
  let totalQuestions = 0;

  OWOW_TEST_BANK.forEach((t, idx) => {
    assert.equal(t.id, `owow-bank-${String(idx + 1).padStart(2, '0')}`);
    assert.equal(t.number, idx + 1);
    assert.equal(t.timeLimitMin, 20);
    assert.equal(t.questions.length, 20, `${t.id} must have exactly 20 questions`);

    const categoriesInTest = new Set();
    const cardDist = { 1: 0, 2: 0, 3: 0, 4: 0 };
    for (const q of t.questions) {
      assert.ok(q.id.startsWith('ofb-'), `Question id ${q.id} must start with 'ofb-'`);
      assert.ok(!seenIds.has(q.id), `Duplicate bank question id: ${q.id}`);
      seenIds.add(q.id);

      const normQ = q.q.toLowerCase().trim();
      assert.ok(!seenQuestions.has(normQ), `Duplicate bank question stem: ${q.q}`);
      seenQuestions.add(normQ);

      assert.equal(q.options.length, 4, `${q.id} must have 4 options`);
      assert.ok(
        Array.isArray(q.correct) &&
          q.correct.length >= 1 &&
          q.correct.length <= 4 &&
          q.correct.every((c) => c >= 0 && c <= 3) &&
          new Set(q.correct).size === q.correct.length,
        `${q.id} correct must be a unique non-empty array of 0..3`
      );
      assert.ok(q.explanation && q.explanation.length > 10, `${q.id} must have explanation`);
      assert.ok(q.category, `${q.id} must have category`);
      categoriesInTest.add(q.category);
      cardDist[q.correct.length] += 1;
      totalQuestions += 1;
    }

    assert.deepEqual(
      cardDist,
      { 1: 8, 2: 7, 3: 4, 4: 1 },
      `${t.id} must have realistic multi-select mix (8x1, 7x2, 4x3, 1x4)`
    );

    assert.ok(
      categoriesInTest.size >= 8,
      `${t.id} must mix questions across topics/eras (got ${categoriesInTest.size} categories)`
    );
  });

  assert.equal(totalQuestions, 1000, 'Must have exactly 1000 unique questions');

  const bankHtml = renderToStaticMarkup(
    React.createElement(OwowTestBankView, {
      tests: OWOW_TEST_BANK,
      examScores: { 'owow-bank-01': 18 },
      cardStatus: { 'ofb-0001': 'known', 'ofb-0002': 'review' },
      favoriteCards: { 'ofb-0001': true },
      onSaveExamScore: () => {},
      onSetCardStatus: () => {},
      onToggleFavoriteCard: () => {},
    })
  );
  assert.ok(bankHtml.includes('Test 1') && bankHtml.includes('Test 50'), 'Should render all 50 test cards');
  assert.ok(bankHtml.includes('18/20 pkt'), 'Should show saved best score');
  assert.ok(bankHtml.includes('Przerabiaj wszystkie 1000 pytań jednym ciągiem'), 'Should display continuous 1000-question Egzaminator banner');
  assert.ok(bankHtml.includes('Start: Nieopanowane (999 / 1000)'), 'Should show remaining unmastered count in continuous CTA');
  assert.ok(bankHtml.includes('Powtórka błędnych'), 'Should show mistakes review CTA');
  assert.ok(bankHtml.includes('Powtórka ulubionych'), 'Should show favorites review CTA');

  const continuousHtml = renderToStaticMarkup(
    React.createElement(OwowTestBankView, {
      tests: OWOW_TEST_BANK,
      examScores: {},
      cardStatus: { 'ofb-0001': 'known', 'ofb-0002': 'review' },
      favoriteCards: {},
      onSaveExamScore: () => {},
      onSetCardStatus: () => {},
      onToggleFavoriteCard: () => {},
      initialMode: 'flashcards',
      initialDrillScope: 'continuous',
    })
  );
  assert.ok(continuousHtml.includes('Tryb Egzaminator — Trening ciągły'), 'Should render continuous Egzaminator title');
  assert.ok(continuousHtml.includes('Nieopanowane (999)'), 'Should expose pool switcher inside continuous mode');
  assert.ok(continuousHtml.includes('Do powtórki (1)'), 'Should show live review pool count inside continuous mode');
  assert.ok(continuousHtml.includes('Opanowano w banku'), 'Sidebar should track global 1000-question mastery');
  assert.ok(continuousHtml.includes('Błędne pytania wracają automatycznie'), 'Sidebar should explain auto-requeue on wrong answers');

  const seqExamHtml = renderToStaticMarkup(
    React.createElement(OwowTestBankView, {
      tests: OWOW_TEST_BANK,
      examScores: {},
      cardStatus: {},
      favoriteCards: {},
      onSaveExamScore: () => {},
      onSetCardStatus: () => {},
      onToggleFavoriteCard: () => {},
      initialMode: 'exam',
      initialTestId: 'owow-bank-01',
      initialStarted: true,
    })
  );
  assert.ok(seqExamHtml.includes('owow-exam-sidebar'), 'Sequential exam must render side progress panel');
  assert.ok(seqExamHtml.includes('Wypełniono'), 'Sidebar must display filled progress count');
  assert.ok(seqExamHtml.includes('exam-mcq-opt') && !seqExamHtml.includes('quiz-option'), 'Must use styled exam-mcq-opt buttons');
  assert.ok(seqExamHtml.includes('exam-mcq-check'), 'Multi-select exam must render checkboxes');
  assert.ok(!seqExamHtml.includes('fc-category-badge'), 'Active Stage 1 exam must hide category spoilers until submitted');
  assert.ok(seqExamHtml.includes('Pytanie 1 / 20') && !seqExamHtml.includes('Pytanie 2 / 20'), 'Must render strictly one question at a time');
  assert.ok(!seqExamHtml.includes('Poprzednie pytanie'), 'Sequential Stage 1 mode must not expose a back button');
});

test('OWoW 45-Minute Presentation: 14 slides summing to 45 min, all 13 SVG diagrams, 4-Q multi-select warmup & SSR', () => {
  assert.equal(OWOW_PRESENTATION_META.totalMinutes, 45, 'Presentation budget must be 45 minutes');
  assert.equal(OWOW_PRESENTATION_SLIDES.length, 14, 'Must have 14 structured slides');

  const totalMin = OWOW_PRESENTATION_SLIDES.reduce((sum, s) => sum + s.timeMin, 0);
  assert.equal(totalMin, 45, `Slides timeMin must sum to exactly 45 (got ${totalMin})`);

  const serializedPres = JSON.stringify({
    OWOW_PRESENTATION_META,
    OWOW_PRESENTATION_SLIDES,
    OWOW_PRESENTATION_LIVE_QUIZ,
  });
  assert.ok(!/\bCKE\b|matur[ayęeio]/i.test(serializedPres), 'Presentation content must not leak matura/CKE');

  OWOW_PRESENTATION_SLIDES.forEach((s, idx) => {
    assert.equal(s.num, idx + 1);
    assert.ok(Array.isArray(s.keyPoints) && s.keyPoints.length >= 3, `${s.id} must have >=3 key points`);
    assert.ok(Array.isArray(s.speakerBullets) && s.speakerBullets.length >= 3, `${s.id} must have >=3 speaker bullets`);
    assert.ok(s.skipNote && s.skipNote.length > 10, `${s.id} must define what to skip`);

    if (s.diagramId !== 'live-quiz') {
      const svgHtml = renderToStaticMarkup(
        React.createElement(OwowPresentationDiagram, { diagramId: s.diagramId })
      );
      assert.ok(svgHtml.includes('<svg') && svgHtml.includes('<title>'), `${s.id} diagram (${s.diagramId}) must render an accessible inline SVG`);
    }
  });

  assert.equal(OWOW_PRESENTATION_LIVE_QUIZ.length, 4, 'Must have 4 live warmup questions');
  const cardinalities = OWOW_PRESENTATION_LIVE_QUIZ.map((q) => q.correct.length).sort((a, b) => a - b);
  assert.deepEqual(cardinalities, [1, 2, 3, 4], 'Warmup quiz must showcase 1, 2, 3 and 4 correct options');

  const slidesHtml = renderToStaticMarkup(
    React.createElement(OwowPresentationView, { onOpenTestBank: () => {}, initialTab: 'slides' })
  );
  assert.ok(slidesHtml.includes('Slajdy na rzutnik (14)'), 'Should render Slides tab');
  assert.ok(slidesHtml.includes('Plan prowadzącego 45 min (w punktach)'), 'Should render Lesson Plan tab');
  assert.ok(slidesHtml.includes('Jak działa I etap OWoW'), 'Should render Slide 1 title');
  assert.ok(slidesHtml.includes('<svg'), 'Slide 1 must render inline SVG infographic');
  assert.ok(slidesHtml.includes('Notatki (N)') && slidesHtml.includes('Pełny ekran (F)'), 'Should expose discreet Notes and Fullscreen toggles');

  const planHtml = renderToStaticMarkup(
    React.createElement(OwowPresentationView, { onOpenTestBank: () => {}, initialTab: 'plan' })
  );
  assert.ok(planHtml.includes('Drukuj / Zapisz PDF'), 'Plan tab should offer Print/PDF button');
  assert.ok(planHtml.includes('Co świadomie pomijamy'), 'Plan tab should list skipped low-ROI topics');
  assert.ok(planHtml.includes('CO OMÓWIĆ Z GRUPĄ'), 'Plan tab should render presenter talking points');
  assert.ok(planHtml.includes('Slajd 1') && planHtml.includes('Slajd 14'), 'Plan tab should list all 14 slides');
});
