import test from 'node:test';
import assert from 'node:assert/strict';
import { loadComponent } from './helpers/component-loader.js';

const {
  ALL_COURSE_IDS,
  ALL_COURSES_CATALOG,
  COURSE_PILLARS,
  COURSE_SUBJECT_GROUPS,
  SUBJECT_GROUPS_BY_ID,
  getPillarForCourse,
  getSubjectForCourse,
} = await loadComponent('/src/data/coursesCatalog.js');
const { resolveCourseAccess } = await loadComponent('/src/utils/access.ts');
const { WelcomePage } = await loadComponent('/src/components/WelcomePage.jsx');
const { default: App } = await loadComponent('/src/App.jsx');
const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');

test('Course catalog groups all 15 courses cleanly into 3 pillars and 8 subject groups', () => {
  assert.equal(COURSE_PILLARS.length, 3);
  assert.deepEqual(
    COURSE_PILLARS.map((p) => p.id),
    ['matura', 'olimpiady', 'speedcubing']
  );

  assert.equal(COURSE_SUBJECT_GROUPS.length, 8);
  const groupedIds = COURSE_SUBJECT_GROUPS.flatMap((g) => g.courseIds);
  assert.equal(groupedIds.length, ALL_COURSE_IDS.length);
  assert.equal(new Set(groupedIds).size, ALL_COURSES_CATALOG.length);

  for (const cid of ALL_COURSE_IDS) {
    assert.ok(groupedIds.includes(cid), `Course ${cid} must belong to a subject group`);
    const pillar = getPillarForCourse(cid);
    const subject = getSubjectForCourse(cid);
    assert.ok(SUBJECT_GROUPS_BY_ID[subject], `Missing subject group ${subject}`);
    assert.equal(SUBJECT_GROUPS_BY_ID[subject].pillar, pillar);
  }

  // Olympiad subject descriptions must never leak matura/CKE terms
  const owowGroupText = JSON.stringify(SUBJECT_GROUPS_BY_ID.owow);
  assert.ok(!/\bCKE\b|matur[ayęeio]/i.test(owowGroupText), 'OWoW group metadata must stay free of matura/CKE');
  const oittiiGroupText = JSON.stringify(SUBJECT_GROUPS_BY_ID.oittii);
  assert.ok(!/\bCKE\b|matur[ayęeio]/i.test(oittiiGroupText), 'OIT_TIF group metadata must stay free of matura/CKE');
});

test('14-day first-topic trial unlocks level 0 across all courses, locks level 1+, and locks on expiration', () => {
  const trialUser = {
    id: 'usr-trial-1',
    username: 'nowy-1234',
    displayName: 'Nowy Uczeń',
    role: 'student',
    allowedCourses: [],
    firstTopicTrialActive: true,
    firstTopicTrialDaysRemaining: 14,
    firstTopicTrialExpiresAt: new Date(Date.now() + 14 * 86400_000).toISOString(),
  };

  for (const cid of [
    'probna',
    'kurs',
    'ustna',
    'fizyka',
    'informatyka',
    'owow',
    'oittprog',
    'angvocab',
    'anggram',
    'angarkusz',
    'angdjvocab',
    'angdjgram',
    'angdjarkusz',
  ]) {
    const level0 = resolveCourseAccess({
      user: trialUser,
      courseId: cid,
      levelIndex: 0,
      isBrowser: true,
      reviewMode: false,
    });
    assert.equal(level0.allowed, true, `${cid} level 0 should be unlocked during 14-day trial`);
    assert.equal(level0.mode, 'trial-first-topic');
    assert.equal(level0.isTrialFirstTopic, true);
    assert.equal(level0.trialDaysRemaining, 14);

    const level1 = resolveCourseAccess({
      user: trialUser,
      courseId: cid,
      levelIndex: 1,
      isBrowser: true,
      reviewMode: false,
    });
    assert.equal(level1.allowed, false, `${cid} level 1 should be locked during 14-day trial`);
    assert.equal(level1.mode, 'trial-locked-level');
  }

  const expiredUser = {
    ...trialUser,
    firstTopicTrialActive: false,
    firstTopicTrialDaysRemaining: 0,
    firstTopicTrialExpiresAt: new Date(Date.now() - 60_000).toISOString(),
  };
  const afterExpiry = resolveCourseAccess({
    user: expiredUser,
    courseId: 'fizyka',
    levelIndex: 0,
    isBrowser: true,
    reviewMode: false,
  });
  assert.equal(afterExpiry.allowed, false);
  assert.equal(afterExpiry.mode, 'locked-course');
});

test('App SSR renders 14-day trial banner on level 0 and trial lock on level 1 for new account across locked courses', () => {
  const trialUser = {
    id: 'usr-trial-ssr',
    username: 'kasia-9999',
    displayName: 'Kasia',
    role: 'student',
    allowedCourses: [],
    firstTopicTrialActive: true,
    firstTopicTrialDaysRemaining: 14,
    firstTopicTrialExpiresAt: new Date(Date.now() + 14 * 86400_000).toISOString(),
  };

  globalThis.localStorage.setItem(
    'matura-polski-auth-v1',
    JSON.stringify({ token: 'tok-trial', user: trialUser })
  );

  // Physics level 0 unlocked with TrialBanner
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:kasia-9999',
    JSON.stringify({
      activeCourse: 'fizyka',
      activeLevelByCourse: { fizyka: 'phys-01' },
    })
  );
  const physD1Html = renderToStaticMarkup(React.createElement(App));
  assert.ok(physD1Html.includes('Dostęp próbny (14 dni): 1. temat kursu Fizyka (PR)'));
  assert.ok(physD1Html.includes('Fundamenty Matematyczne'));

  // Physics level 1 locked with trial lock screen
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:kasia-9999',
    JSON.stringify({
      activeCourse: 'fizyka',
      activeLevelByCourse: { fizyka: 'phys-02' },
    })
  );
  const physD2Html = renderToStaticMarkup(React.createElement(App));
  assert.ok(physD2Html.includes('Dostęp próbny obejmuje pierwszy temat kursu'));

  // OWoW level 0 unlocked with TrialBanner
  globalThis.localStorage.setItem(
    'matura-polski-progress-v1:user:kasia-9999',
    JSON.stringify({
      activeCourse: 'owow',
      activeLevelByCourse: { owow: 'owow-01' },
    })
  );
  const owowD1Html = renderToStaticMarkup(React.createElement(App));
  assert.ok(owowD1Html.includes('Dostęp próbny (14 dni): 1. temat kursu Olimpiada OWoW'));
  assert.ok(owowD1Html.includes('Regulamin OWoW 2026/2027'));

  globalThis.localStorage.clear();
});

test('WelcomePage renders 3 structured pillars, 14-day first-topic trial messaging, and clean editorial copy', () => {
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
  assert.ok(html.includes('Przedmioty Maturalne'));
  assert.ok(html.includes('Olimpiada Wiedzy o Wynalazczości'));
  assert.ok(html.includes('Akademia Kostki Rubika'));
  assert.ok(html.includes('14 dni darmowego dostępu do 1. tematu każdego kursu'));
  assert.ok(!html.includes('bez chaosu i lania wody'), 'Old generic hero copy should be replaced');
});
