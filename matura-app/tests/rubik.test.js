import test from 'node:test';
import assert from 'node:assert/strict';
import { loadComponent } from './helpers/component-loader.js';

const cubeEngine = await loadComponent('/src/data/rubik/cubeEngine.js');
const { RUBIK2_LEVELS, RUBIK3_LEVELS, getRubikRank } = await loadComponent('/src/data/rubik/index.js');
const { RUBIK_DIAGRAMS } = await loadComponent('/src/data/rubik/diagrams/index.jsx');
const { WelcomePage } = await loadComponent('/src/components/WelcomePage.jsx');
const { RubikPracticeView } = await loadComponent('/src/components/RubikPracticeView.jsx');
const { RubikGuideView } = await loadComponent('/src/components/RubikGuideView.jsx');
const { RubikSandbox } = await loadComponent('/src/components/RubikSandbox.jsx');
const { RubikText } = await loadComponent('/src/components/RubikText.jsx');
const { default: App } = await loadComponent('/src/App.jsx');
const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');

test('CubeEngine mathematical laws: R^4=I, Sexy×6=I, Sledge×6=I, T-Perm×2=I, H-Perm×2=I & invert', () => {
  for (const size of [2, 3]) {
    const solved = cubeEngine.createSolvedCube(size);
    assert.equal(cubeEngine.isCubeSolved(solved), true);

    assert.equal(cubeEngine.isCubeSolved(cubeEngine.applyAlgorithm(solved, 'R R R R')), true);
    assert.equal(
      cubeEngine.isCubeSolved(
        cubeEngine.applyAlgorithm(solved, "R U R' U' ".repeat(6))
      ),
      true
    );
    assert.equal(
      cubeEngine.isCubeSolved(
        cubeEngine.applyAlgorithm(solved, "R' F R F' ".repeat(6))
      ),
      true
    );
    const tPerm = "R U R' U' R' F R2 U' R' U' R U R' F'";
    assert.equal(
      cubeEngine.isCubeSolved(cubeEngine.applyAlgorithm(solved, `${tPerm} ${tPerm}`)),
      true
    );

    const scramble = cubeEngine.generateWcaScramble(size, 15);
    assert.equal(cubeEngine.parseMoves(scramble).length, 15);
    const scrambled = cubeEngine.applyAlgorithm(solved, scramble);
    const restored = cubeEngine.applyAlgorithm(scrambled, cubeEngine.invertAlgorithm(scramble));
    assert.equal(cubeEngine.isCubeSolved(restored), true);
  }

  const hPerm = 'M2 U M2 U2 M2 U M2';
  assert.equal(
    cubeEngine.isCubeSolved(cubeEngine.applyAlgorithm(cubeEngine.createSolvedCube(3), `${hPerm} ${hPerm}`)),
    true
  );
});

test('Rubik Courses (2x2: 6 levels, 3x3: 8 levels): unique IDs, valid quizzes, SVG diagrams & mathematical setup proofs', () => {
  assert.equal(RUBIK2_LEVELS.length, 6);
  assert.equal(RUBIK3_LEVELS.length, 8);

  const noteIds = new Set();
  const cardIds = new Set();
  const quizIds = new Set();
  const drillIds = new Set();

  const verifyCourse = (levels, prefix, expectedSize) => {
    levels.forEach((lvl, idx) => {
      assert.equal(lvl.id, `${prefix}-${String(idx + 1).padStart(2, '0')}`);
      assert.equal(lvl.displayNum, idx + 1);
      assert.ok(lvl.title && lvl.subtitle && lvl.duration);
      assert.ok(Array.isArray(lvl.notes) && lvl.notes.length >= 3);
      assert.ok(Array.isArray(lvl.flashcards) && lvl.flashcards.length >= 6);
      assert.ok(Array.isArray(lvl.quiz) && lvl.quiz.length >= 6);
      assert.ok(Array.isArray(lvl.drills) && lvl.drills.length >= 3);

      for (const note of lvl.notes) {
        assert.ok(note.id.startsWith(`${prefix.replace('-', '')}n`), `Unexpected note id ${note.id}`);
        assert.ok(!noteIds.has(note.id), `Duplicate note id: ${note.id}`);
        noteIds.add(note.id);

        for (const block of note.blocks || []) {
          if (block.type === 'diagram') {
            assert.equal(typeof RUBIK_DIAGRAMS[block.svgId], 'function', `Missing diagram ${block.svgId}`);
          }
          if (block.type === 'rubik-case') {
            assert.equal(block.size, expectedSize);
            const start = cubeEngine.applyAlgorithm(cubeEngine.createSolvedCube(block.size), block.setup);
            const end = cubeEngine.applyAlgorithm(start, block.alg);
            assert.ok(
              cubeEngine.isCubeSolved(end) || cubeEngine.isTopOriented(end),
              `Rubik case ${block.id} failed mathematical proof`
            );
          }
        }
      }

      for (const card of lvl.flashcards) {
        assert.ok(card.id.startsWith(`${prefix.replace('-', '')}f`), `Unexpected card id ${card.id}`);
        assert.ok(!cardIds.has(card.id), `Duplicate card id: ${card.id}`);
        cardIds.add(card.id);
        assert.ok(card.front && card.back);
      }

      for (const q of lvl.quiz) {
        assert.ok(q.id.startsWith(`${prefix.replace('-', '')}q`), `Unexpected quiz id ${q.id}`);
        assert.ok(!quizIds.has(q.id), `Duplicate quiz id: ${q.id}`);
        quizIds.add(q.id);
        assert.equal(q.options.length, 4);
        assert.ok(q.correct >= 0 && q.correct <= 3);
      }

      for (const d of lvl.drills) {
        assert.ok(d.id.startsWith(`${prefix.replace('-', '')}d`), `Unexpected drill id ${d.id}`);
        assert.ok(!drillIds.has(d.id), `Duplicate drill id: ${d.id}`);
        drillIds.add(d.id);
        assert.equal(d.size, expectedSize);
        const start = cubeEngine.applyAlgorithm(cubeEngine.createSolvedCube(d.size), d.setup);
        const end = cubeEngine.applyAlgorithm(start, d.alg);

        let ok = false;
        if (d.goalCheck === 'topOriented') ok = cubeEngine.isTopOriented(end);
        else if (d.goalCheck === 'cross') ok = cubeEngine.isCrossSolved(end);
        else if (d.goalCheck === 'firstLayer') ok = cubeEngine.isFirstLayerSolved(end);
        else if (d.goalCheck === 'f2l') ok = cubeEngine.isFirstTwoLayersSolved(end);
        else ok = cubeEngine.isCubeSolved(end);

        assert.ok(ok, `Drill ${d.id} failed goalCheck="${d.goalCheck || 'solved'}"`);
      }
    });
  };

  verifyCourse(RUBIK2_LEVELS, 'r2', 2);
  verifyCourse(RUBIK3_LEVELS, 'r3', 3);

  assert.equal(getRubikRank('rubik2', 5).title, 'Sub-10s Master');
  assert.equal(getRubikRank('rubik3', 7).title, 'Sub-20s Speedcuber');
});

test('WelcomePage SSR renders Home Hub with Akademia Kostki Rubika and Przedmioty Maturalne', () => {
  const html = renderToStaticMarkup(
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
  assert.ok(html.includes('Akademia Kostki Rubika'), 'Home hub should show Rubik world');
  assert.ok(html.includes('Przedmioty Maturalne'), 'Home hub should show Matura world');
  assert.ok(html.includes('Start Kostka 3×3'), 'Should have 3x3 CTA');
  assert.ok(html.includes('Start Kostka 2×2'), 'Should have 2x2 CTA');
});

test('App SSR unlocks Rubik 2x2 & 3x3 subpages for guests with data-world="rubik" and renders CaseLab & Drills tab', () => {
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1',
    JSON.stringify({
      activeCourse: 'rubik3',
      activeLevelByCourse: { rubik3: 'r3-06' },
    })
  );
  const html3 = renderToStaticMarkup(React.createElement(App));
  assert.ok(html3.includes('data-world="rubik"'), 'App shell should activate Rubik theme');
  assert.ok(!html3.includes('Ten kurs jest obecnie zablokowany'), 'Rubik course should be accessible to guests');
  assert.ok(html3.includes('1. Poradnik i Przykłady'), 'Should render Speedcuber guide tab');
  assert.ok(html3.includes('2. Scramble i Algi'), 'Should render Scramble & Alg tab');
  assert.ok(html3.includes('3. Stoper WCA'), 'Should render WCA Timer tab');
  assert.ok(html3.includes('5. Test (+80 XP)'), 'Should render Test tab');
  assert.ok(html3.includes('2-Look OLL'), 'Should render active 3x3 level');
  assert.ok(html3.includes('Przygotuj na ułożonej kostce'), 'Should render interactive RubikCaseLab');

  const guideHtml = renderToStaticMarkup(
    React.createElement(RubikGuideView, {
      level: RUBIK3_LEVELS[0],
      courseId: 'rubik3',
      checkedNotes: {},
      onToggleNote: () => {},
      onGoToDrills: () => {},
      onGoToTimer: () => {},
    })
  );
  assert.ok(guideHtml.includes('Interaktywna Kostka 3×3'), 'Level 1 guide should render live RubikSandbox');
  assert.ok(guideHtml.includes('MISJA 1'), 'Guide should render Mission stepper');

  const moveChipHtml = renderToStaticMarkup(
    React.createElement(RubikText, { text: "Zrób `R U R' U'` i gotowe!" })
  );
  assert.ok(moveChipHtml.includes('rubik-inline-chip mv-r'), 'RubikText should color-code move chips');

  const sandboxHtml = renderToStaticMarkup(React.createElement(RubikSandbox, { size: 2 }));
  assert.ok(sandboxHtml.includes('Interaktywna Kostka 2×2'), 'Sandbox should render 2x2 controls');

  globalThis.localStorage.setItem(
    'matura-polski-progress-v1',
    JSON.stringify({
      activeCourse: 'rubik2',
      activeLevelByCourse: { rubik2: 'r2-04' },
    })
  );
  const html2 = renderToStaticMarkup(React.createElement(App));
  assert.ok(html2.includes('Ortega PBL'), 'Should render 2x2 Ortega PBL level');

  const practiceHtml = renderToStaticMarkup(
    React.createElement(RubikPracticeView, {
      level: RUBIK2_LEVELS[3],
      courseId: 'rubik2',
      completedTasks: {},
      onToggleTask: () => {},
    })
  );
  assert.ok(practiceHtml.includes('Stoper WCA'), 'Practice view should include WCA timer tab');
  assert.ok(practiceHtml.includes('Ćwiczenia i Scramble'), 'Practice view should include drills tab');

  globalThis.localStorage.clear();
});
