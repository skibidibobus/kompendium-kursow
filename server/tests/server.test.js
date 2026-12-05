import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createAppServer } from '../index.js';
import { ALL_COURSES } from '../store.js';

describe('Backend Auth, Account Generator & Progress Isolation', () => {
  let server;
  let appStore;
  let baseUrl;
  let tmpDir;
  let adminToken;
  let student1;
  let student2;

  before(async () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'matura-backend-test-'));
    const dbPath = path.join(tmpDir, 'db.json');
    const app = createAppServer({ dbPath, adminPassword: 'TestAdminPassword123' });
    server = app.server;
    appStore = app.store;
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const addr = server.address();
    baseUrl = `http://127.0.0.1:${addr.port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('1. Health endpoint returns ok', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.usersCount, 1);
  });

  it('2. Admin login succeeds and rejects invalid password', async () => {
    const badRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'wrong' }),
    });
    assert.equal(badRes.status, 401);

    const okRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin', password: 'TestAdminPassword123' }),
    });
    assert.equal(okRes.status, 200);
    const data = await okRes.json();
    assert.ok(data.token);
    assert.equal(data.user.role, 'admin');
    adminToken = data.token;
  });

  it('3. Admin generates two student accounts with auto-generated credentials', async () => {
    const res1 = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'Kasia Nowak' }),
    });
    assert.equal(res1.status, 201);
    student1 = await res1.json();
    assert.match(student1.user.username, /^kasianowak-\d{4}$/);
    assert.equal(student1.plainPassword.length, 10);
    assert.equal(student1.user.role, 'student');

    const res2 = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'Marek Kowalski' }),
    });
    assert.equal(res2.status, 201);
    student2 = await res2.json();
    assert.notEqual(student1.user.id, student2.user.id);
  });

  it('4. Student logs in with generated credentials and progress is isolated per account', async () => {
    const login1 = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: student1.user.username, password: student1.plainPassword }),
    });
    assert.equal(login1.status, 200);
    const s1Data = await login1.json();

    // Student cannot access admin endpoints
    const forbiddenRes = await fetch(`${baseUrl}/api/admin/users`, {
      headers: { Authorization: `Bearer ${s1Data.token}` },
    });
    assert.equal(forbiddenRes.status, 403);

    // Save progress for student 1
    const putRes = await fetch(`${baseUrl}/api/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${s1Data.token}`,
      },
      body: JSON.stringify({
        theme: 'light',
        activeCourse: 'kurs',
        activeLevelByCourse: { probna: 1, ustna: 101, kurs: 'dept-04' },
        checkedNotes: { 'kn4-1': true },
        cardStatus: { 'kf4-1': 'known' },
        quizScores: { 'dept-04': 11 },
      }),
    });
    assert.equal(putRes.status, 200);

    // Student 2 logs in and has clean default progress (zero leakage)
    const login2 = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: student2.user.username, password: student2.plainPassword }),
    });
    assert.equal(login2.status, 200);
    const s2Data = await login2.json();
    assert.deepEqual(s2Data.progress.checkedNotes, {});
    assert.deepEqual(s2Data.progress.quizScores, {});

    // Re-fetch student 1 progress
    const getS1 = await fetch(`${baseUrl}/api/progress`, {
      headers: { Authorization: `Bearer ${s1Data.token}` },
    });
    const getS1Data = await getS1.json();
    assert.equal(getS1Data.progress.checkedNotes['kn4-1'], true);
    assert.equal(getS1Data.progress.quizScores['dept-04'], 11);
  });

  it('5. Admin can reset password and delete student account', async () => {
    const resetRes = await fetch(`${baseUrl}/api/admin/users/${student1.user.id}/reset-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({}),
    });
    assert.equal(resetRes.status, 200);
    const { plainPassword: newPass } = await resetRes.json();
    assert.notEqual(newPass, student1.plainPassword);

    const newLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: student1.user.username, password: newPass }),
    });
    assert.equal(newLogin.status, 200);

    const delRes = await fetch(`${baseUrl}/api/admin/users/${student2.user.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(delRes.status, 200);
  });

  it('6. Leaderboard excludes admin and ranks students by XP; admin can reset progress and inspect/clear logs', async () => {
    const lbRes = await fetch(`${baseUrl}/api/leaderboard`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(lbRes.status, 200);
    const lbData = await lbRes.json();
    assert.equal(lbData.leaderboard.length, 1);
    assert.equal(lbData.leaderboard[0].username, student1.user.username);
    assert.equal(lbData.leaderboard[0].rank, 1);
    assert.ok(lbData.leaderboard[0].stats.xp > 0);

    // Admin logs contain login, user_created, progress_sync, password_reset, user_deleted
    const logsRes = await fetch(`${baseUrl}/api/admin/logs`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(logsRes.status, 200);
    const logsData = await logsRes.json();
    assert.ok(logsData.logs.length >= 4);
    assert.ok(logsData.logs.some((l) => l.type === 'progress_sync'));

    // Admin resets student1 progress
    const resetProgRes = await fetch(`${baseUrl}/api/admin/users/${student1.user.id}/reset-progress`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({}),
    });
    assert.equal(resetProgRes.status, 200);

    const lbAfterReset = await fetch(`${baseUrl}/api/leaderboard`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const lbAfterData = await lbAfterReset.json();
    assert.equal(lbAfterData.leaderboard[0].stats.xp, 0);

    // Clear logs
    const clearRes = await fetch(`${baseUrl}/api/admin/logs`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(clearRes.status, 200);
  });

  it('7. Admin can export backup and import/merge backup without deleting existing accounts', async () => {
    const exportRes = await fetch(`${baseUrl}/api/admin/backup`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(exportRes.status, 200);
    const exportData = await exportRes.json();
    assert.ok(Array.isArray(exportData.backup.users));
    assert.equal(exportData.persistence.mode, 'local-json');

    // Import a backup containing an additional student while keeping existing student1
    const importRes = await fetch(`${baseUrl}/api/admin/backup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        backup: {
          users: [
            {
              id: 'usr-restored-1',
              username: 'hubert-restored',
              displayName: 'Hubert',
              role: 'student',
              passwordHash: student1.user ? 'salt:hash' : 'salt:hash',
            },
          ],
          progressByUserId: {
            'usr-restored-1': {
              theme: 'dark',
              activeCourse: 'kurs',
              activeLevelByCourse: { probna: 1, ustna: 101, kurs: 'dept-02' },
              checkedNotes: { 'kn1-1': true },
              cardStatus: { 'kf1-1': 'known' },
              quizScores: { 'dept-01': 12 },
            },
          },
          logs: [],
        },
      }),
    });
    assert.equal(importRes.status, 200);
    const importSummary = await importRes.json();
    assert.equal(importSummary.importedUsers, 1);

    const lbRes = await fetch(`${baseUrl}/api/leaderboard`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const lbData = await lbRes.json();
    assert.equal(lbData.leaderboard.length, 2);
    assert.equal(lbData.leaderboard[0].username, 'hubert-restored');
    assert.equal(lbData.leaderboard[0].stats.notesCount, 1);

    // Public leaderboard requires no auth, hides username/admin, and filters by course
    const pubAll = await fetch(`${baseUrl}/api/public/leaderboard?course=all`);
    assert.equal(pubAll.status, 200);
    const pubAllData = await pubAll.json();
    assert.equal(pubAllData.leaderboard.length, 2);
    assert.equal(pubAllData.leaderboard[0].displayName, 'Hubert');
    assert.equal(pubAllData.leaderboard[0].username, undefined);

    const pubKurs = await fetch(`${baseUrl}/api/public/leaderboard?course=kurs`);
    const pubKursData = await pubKurs.json();
    assert.equal(pubKursData.leaderboard[0].stats.notesCount, 1);
    assert.equal(pubKursData.leaderboard[0].stats.knownCards, 1);
    assert.equal(pubKursData.leaderboard[0].stats.quizzesTaken, 1);

    const pubProbna = await fetch(`${baseUrl}/api/public/leaderboard?course=probna`);
    const pubProbnaData = await pubProbna.json();
    assert.equal(pubProbnaData.leaderboard[0].stats.xp, 0);
  });

  it('8. New student has 14-day trial access to all courses by default and admin can lock/unlock courses', async () => {
    const createRes = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'Nowy Uczen' }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.deepEqual(created.user.allowedCourses, ['probna', 'kurs', 'ustna']);
    assert.equal(created.user.isPermanent, false);
    assert.equal(created.user.daysRemaining, 14);

    const coursesRes = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ allowedCourses: ['probna', 'ustna'] }),
    });
    assert.equal(coursesRes.status, 200);
    const coursesData = await coursesRes.json();
    assert.deepEqual(coursesData.user.allowedCourses, ['probna', 'ustna']);

    const loginNew = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: created.user.username, password: created.plainPassword }),
    });
    assert.equal(loginNew.status, 200);
    const loginNewData = await loginNew.json();
    assert.deepEqual(loginNewData.user.allowedCourses, ['probna', 'ustna']);
  });

  it('9. Retaking a quiz tracks quizAttempts in leaderboard even below 100% and preserves improved score', async () => {
    const createRes = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'QuizTester' }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: created.user.username, password: created.plainPassword }),
    });
    const loginData = await loginRes.json();

    const saveRes = await fetch(`${baseUrl}/api/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`,
      },
      body: JSON.stringify({
        progress: {
          theme: 'dark',
          activeCourse: 'kurs',
          activeLevelByCourse: { probna: 1, kurs: 'dept-04', ustna: 101 },
          checkedNotes: {},
          cardStatus: {},
          quizScores: { 'dept-04': 16 },
          quizAttempts: { 'dept-04': 2 },
        },
      }),
    });
    assert.equal(saveRes.status, 200);

    const lbRes = await fetch(`${baseUrl}/api/public/leaderboard?course=kurs`);
    assert.equal(lbRes.status, 200);
    const lbData = await lbRes.json();
    const tester = lbData.leaderboard.find((u) => u.displayName === 'QuizTester');
    assert.ok(tester);
    assert.equal(tester.stats.quizzesTaken, 1);
    assert.equal(tester.stats.quizAttempts, 2);
  });

  it('10. Tracks rubik2 & rubik3 progress, leaderboard filtering, and admin course toggles', async () => {
    const createRes = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        displayName: 'SpeedCuber',
        allowedCourses: ['probna', 'kurs', 'ustna', 'rubik2', 'rubik3'],
      }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.ok(created.user.allowedCourses.includes('rubik2'));
    assert.ok(created.user.allowedCourses.includes('rubik3'));

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: created.user.username, password: created.plainPassword }),
    });
    const loginData = await loginRes.json();

    const saveRes = await fetch(`${baseUrl}/api/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`,
      },
      body: JSON.stringify({
        progress: {
          theme: 'dark',
          activeCourse: 'rubik3',
          activeLevelByCourse: { probna: 1, kurs: 'dept-01', ustna: 101, rubik2: 'r2-02', rubik3: 'r3-03' },
          checkedNotes: { 'r2n1-1': true, 'r3n1-1': true, 'r3n1-2': true },
          cardStatus: { 'r2f1-1': 'known', 'r3f1-1': 'known' },
          quizScores: { 'r2-01': 6, 'r3-01': 6 },
        },
      }),
    });
    assert.equal(saveRes.status, 200);

    const lbR3 = await fetch(`${baseUrl}/api/public/leaderboard?course=rubik3`);
    assert.equal(lbR3.status, 200);
    const lbR3Data = await lbR3.json();
    const cuber = lbR3Data.leaderboard.find((u) => u.displayName === 'SpeedCuber');
    assert.ok(cuber);
    assert.equal(cuber.stats.notesCount, 2);
    assert.equal(cuber.stats.knownCards, 1);
    assert.equal(cuber.stats.quizzesTaken, 1);
    assert.equal(cuber.stats.xp, 2 * 15 + 1 * 10 + 1 * 80);

    const lockRes = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ allowedCourses: ['rubik3'] }),
    });
    assert.equal(lockRes.status, 200);
    const lockData = await lockRes.json();
    assert.deepEqual(lockData.user.allowedCourses, ['rubik3']);
  });

  it('11. Locks informatyka by default for students, toggles access via admin, and classifies informatyka progress', async () => {
    const createRes = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'MaturaInfStudent' }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.user.allowedCourses.includes('informatyka'), false);

    // Admin grants informatyka access
    const unlockRes = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ allowedCourses: [...created.user.allowedCourses, 'informatyka'] }),
    });
    assert.equal(unlockRes.status, 200);
    const unlockData = await unlockRes.json();
    assert.ok(unlockData.user.allowedCourses.includes('informatyka'));

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: created.user.username, password: created.plainPassword }),
    });
    const loginData = await loginRes.json();
    assert.ok(loginData.user.allowedCourses.includes('informatyka'));

    const saveRes = await fetch(`${baseUrl}/api/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`,
      },
      body: JSON.stringify({
        progress: {
          theme: 'dark',
          activeCourse: 'informatyka',
          activeLevelByCourse: { informatyka: 'inf-02' },
          checkedNotes: { 'infn1-1': true, 'infn2-1': true },
          cardStatus: { 'inff1-1': 'known', 'inff2-1': 'review' },
          quizScores: { 'inf-01': 9 },
          quizAttempts: { 'inf-01': 2 },
        },
      }),
    });
    assert.equal(saveRes.status, 200);

    const lbRes = await fetch(`${baseUrl}/api/public/leaderboard?course=informatyka`);
    assert.equal(lbRes.status, 200);
    const lbData = await lbRes.json();
    const student = lbData.leaderboard.find((u) => u.displayName === 'MaturaInfStudent');
    assert.ok(student);
    assert.equal(student.stats.notesCount, 2);
    assert.equal(student.stats.knownCards, 1);
    assert.equal(student.stats.quizzesTaken, 1);
    assert.equal(student.stats.quizAttempts, 2);
    assert.equal(student.stats.xp, 2 * 15 + 1 * 10 + 1 * 80);
  });

  it('12. Locks owow by default for students, toggles access via admin, and classifies owow progress & leaderboard', async () => {
    const meAdminRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(meAdminRes.status, 200);
    const meAdmin = await meAdminRes.json();
    assert.ok(meAdmin.user.allowedCourses.includes('owow'));

    const createRes = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'OlimpijczykOwow' }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.user.allowedCourses.includes('owow'), false);

    const unlockRes = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ allowedCourses: [...created.user.allowedCourses, 'owow'] }),
    });
    assert.equal(unlockRes.status, 200);
    const unlockData = await unlockRes.json();
    assert.ok(unlockData.user.allowedCourses.includes('owow'));

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: created.user.username, password: created.plainPassword }),
    });
    const loginData = await loginRes.json();
    assert.ok(loginData.user.allowedCourses.includes('owow'));

    const saveRes = await fetch(`${baseUrl}/api/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`,
      },
      body: JSON.stringify({
        progress: {
          theme: 'dark',
          activeCourse: 'owow',
          activeLevelByCourse: { owow: 'owow-02' },
          checkedNotes: { 'on1-1': true, 'on1-2': true },
          cardStatus: { 'of1-1': 'known', 'of1-2': 'known', 'of2-1': 'review' },
          favoriteCards: { 'of1-1': true, 'of11-1': true },
          quizScores: { 'owow-01': 14 },
          quizAttempts: { 'owow-01': 2 },
        },
      }),
    });
    assert.equal(saveRes.status, 200);
    const owowSaveData = await saveRes.json();
    assert.deepEqual(owowSaveData.progress.favoriteCards, { 'of1-1': true, 'of11-1': true });

    const lbRes = await fetch(`${baseUrl}/api/public/leaderboard?course=owow`);
    assert.equal(lbRes.status, 200);
    const lbData = await lbRes.json();
    const olympian = lbData.leaderboard.find((u) => u.displayName === 'OlimpijczykOwow');
    assert.ok(olympian);
    assert.equal(olympian.stats.notesCount, 2);
    assert.equal(olympian.stats.knownCards, 2);
    assert.equal(olympian.stats.quizzesTaken, 1);
    assert.equal(olympian.stats.quizAttempts, 2);
    assert.equal(olympian.stats.xp, 2 * 15 + 2 * 10 + 1 * 80);

    const lockRes = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ allowedCourses: ['probna', 'kurs', 'ustna'] }),
    });
    assert.equal(lockRes.status, 200);
    const lockData = await lockRes.json();
    assert.equal(lockData.user.allowedCourses.includes('owow'), false);
  });

  it('13. Locks angvocab/anggram/angarkusz by default for students, toggles access via admin, and classifies English progress & leaderboard', async () => {
    const meAdminRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(meAdminRes.status, 200);
    const meAdmin = await meAdminRes.json();
    assert.ok(meAdmin.user.allowedCourses.includes('angvocab'));
    assert.ok(meAdmin.user.allowedCourses.includes('anggram'));
    assert.ok(meAdmin.user.allowedCourses.includes('angarkusz'));

    const createRes = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'AnglistaPR' }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.user.allowedCourses.includes('angvocab'), false);
    assert.equal(created.user.allowedCourses.includes('anggram'), false);
    assert.equal(created.user.allowedCourses.includes('angarkusz'), false);

    const unlockRes = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        allowedCourses: [...created.user.allowedCourses, 'angvocab', 'anggram', 'angarkusz'],
      }),
    });
    assert.equal(unlockRes.status, 200);
    const unlockData = await unlockRes.json();
    assert.ok(unlockData.user.allowedCourses.includes('angvocab'));
    assert.ok(unlockData.user.allowedCourses.includes('anggram'));
    assert.ok(unlockData.user.allowedCourses.includes('angarkusz'));

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: created.user.username, password: created.plainPassword }),
    });
    const loginData = await loginRes.json();

    const saveRes = await fetch(`${baseUrl}/api/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`,
      },
      body: JSON.stringify({
        progress: {
          theme: 'dark',
          activeCourse: 'angvocab',
          activeLevelByCourse: { angvocab: 'engv-02', anggram: 'engg-01', angarkusz: 'enga-03' },
          checkedNotes: { 'evn1-1': true, 'egn1-1': true, 'ean3-1': true },
          cardStatus: { 'evf1-1': 'known', 'egf1-1': 'known', 'eaf3-1': 'known' },
          quizScores: { 'engv-01': 7, 'engg-01': 8, 'enga-03': 7 },
          quizAttempts: { 'engv-01': 1, 'engg-01': 2, 'enga-03': 1 },
        },
      }),
    });
    assert.equal(saveRes.status, 200);

    for (const courseKey of ['angvocab', 'anggram', 'angarkusz']) {
      const lbRes = await fetch(`${baseUrl}/api/public/leaderboard?course=${courseKey}`);
      assert.equal(lbRes.status, 200);
      const lbData = await lbRes.json();
      const entry = lbData.leaderboard.find((u) => u.displayName === 'AnglistaPR');
      assert.ok(entry, `Missing AnglistaPR in ${courseKey} leaderboard`);
      assert.equal(entry.stats.notesCount, 1);
      assert.equal(entry.stats.knownCards, 1);
      assert.equal(entry.stats.quizzesTaken, 1);
      assert.equal(entry.stats.xp, 15 + 10 + 80);
    }
  });

  it('14. Public register-trial creates a 14-day trial account with 1st-topic access across all 15 courses', async () => {
    const res = await fetch(`${baseUrl}/api/auth/register-trial`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ displayName: 'TrialowyUczen' }),
    });
    assert.equal(res.status, 201);
    const data = await res.json();
    assert.equal(data.user.daysRemaining, 14);
    assert.deepEqual(data.user.allowedCourses, []);
    assert.equal(data.user.firstTopicTrialActive, true);
    assert.equal(data.user.firstTopicTrialDaysRemaining, 14);
    assert.deepEqual(data.user.trialFirstTopicCourses, ALL_COURSES);
    assert.equal(data.user.trialFirstTopicCourses.length, 15);

    const meRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${data.token}` },
    });
    assert.equal(meRes.status, 200);
    const meData = await meRes.json();
    assert.equal(meData.user.firstTopicTrialActive, true);
    assert.equal(meData.user.firstTopicTrialDaysRemaining, 14);
    assert.deepEqual(meData.user.trialFirstTopicCourses, ALL_COURSES);
  });

  it('15. Admin-created student gets 14-day 1st-topic access to locked courses and loses it upon expiration', async () => {
    const createRes = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'TrialExpireTester' }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.user.firstTopicTrialActive, true);
    assert.equal(created.user.firstTopicTrialDaysRemaining, 14);
    assert.ok(created.user.trialFirstTopicCourses.includes('fizyka'));
    assert.ok(created.user.trialFirstTopicCourses.includes('informatyka'));
    assert.ok(created.user.trialFirstTopicCourses.includes('owow'));
    assert.ok(created.user.trialFirstTopicCourses.includes('oittprog'));
    assert.ok(created.user.trialFirstTopicCourses.includes('angvocab'));
    assert.ok(created.user.trialFirstTopicCourses.includes('anggram'));
    assert.ok(created.user.trialFirstTopicCourses.includes('angarkusz'));
    assert.ok(created.user.trialFirstTopicCourses.includes('angdjvocab'));
    assert.ok(created.user.trialFirstTopicCourses.includes('angdjgram'));
    assert.ok(created.user.trialFirstTopicCourses.includes('angdjarkusz'));

    const storedUser = appStore.findUserById(created.user.id);
    storedUser.firstTopicTrialExpiresAt = new Date(Date.now() - 60_000).toISOString();

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: created.user.username, password: created.plainPassword }),
    });
    assert.equal(loginRes.status, 200);
    const loginData = await loginRes.json();
    assert.equal(loginData.user.firstTopicTrialActive, false);
    assert.equal(loginData.user.firstTopicTrialDaysRemaining, 0);
    assert.deepEqual(loginData.user.trialFirstTopicCourses, []);
  });

  it('16. Locks oittprog by default for students, toggles access via admin, and classifies OIT_TIF progress & leaderboard', async () => {
    const meAdminRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(meAdminRes.status, 200);
    const meAdmin = await meAdminRes.json();
    assert.ok(meAdmin.user.allowedCourses.includes('oittprog'));

    const createRes = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'OlimpijczykOIT' }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.user.allowedCourses.includes('oittprog'), false);

    const unlockRes = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ allowedCourses: [...created.user.allowedCourses, 'oittprog'] }),
    });
    assert.equal(unlockRes.status, 200);
    const unlockData = await unlockRes.json();
    assert.ok(unlockData.user.allowedCourses.includes('oittprog'));

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: created.user.username, password: created.plainPassword }),
    });
    const loginData = await loginRes.json();
    assert.ok(loginData.user.allowedCourses.includes('oittprog'));

    const saveRes = await fetch(`${baseUrl}/api/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`,
      },
      body: JSON.stringify({
        progress: {
          theme: 'dark',
          activeCourse: 'oittprog',
          activeLevelByCourse: { oittprog: 'oitp-02' },
          checkedNotes: { 'opn1-1': true, 'opn1-2': true },
          cardStatus: { 'opf1-1': 'known' },
          quizScores: { 'oitp-01': 12 },
          quizAttempts: { 'oitp-01': 1 },
        },
      }),
    });
    assert.equal(saveRes.status, 200);

    const lbProgRes = await fetch(`${baseUrl}/api/public/leaderboard?course=oittprog`);
    assert.equal(lbProgRes.status, 200);
    const lbProg = await lbProgRes.json();
    const progRow = lbProg.leaderboard.find((u) => u.displayName === 'OlimpijczykOIT');
    assert.ok(progRow);
    assert.equal(progRow.stats.notesCount, 2);
    assert.equal(progRow.stats.knownCards, 1);
    assert.equal(progRow.stats.quizzesTaken, 1);
    assert.equal(progRow.stats.quizAttempts, 1);
    assert.equal(progRow.stats.xp, 2 * 15 + 1 * 10 + 1 * 80);

    const lockRes = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ allowedCourses: ['probna', 'kurs', 'ustna'] }),
    });
    assert.equal(lockRes.status, 200);
    const lockData = await lockRes.json();
    assert.equal(lockData.user.allowedCourses.includes('oittprog'), false);
  });

  it('17. Locks angdjvocab/angdjgram/angdjarkusz by default for students, toggles access via admin, and classifies DJ English progress & leaderboard', async () => {
    const meAdminRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(meAdminRes.status, 200);
    const meAdmin = await meAdminRes.json();
    assert.ok(meAdmin.user.allowedCourses.includes('angdjvocab'));
    assert.ok(meAdmin.user.allowedCourses.includes('angdjgram'));
    assert.ok(meAdmin.user.allowedCourses.includes('angdjarkusz'));

    const createRes = await fetch(`${baseUrl}/api/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ displayName: 'Dwujezyczny2027' }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.user.allowedCourses.includes('angdjvocab'), false);
    assert.equal(created.user.allowedCourses.includes('angdjgram'), false);
    assert.equal(created.user.allowedCourses.includes('angdjarkusz'), false);

    const unlockRes = await fetch(`${baseUrl}/api/admin/users/${created.user.id}/courses`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        allowedCourses: [...created.user.allowedCourses, 'angdjvocab', 'angdjgram', 'angdjarkusz'],
      }),
    });
    assert.equal(unlockRes.status, 200);
    const unlockData = await unlockRes.json();
    assert.ok(unlockData.user.allowedCourses.includes('angdjvocab'));
    assert.ok(unlockData.user.allowedCourses.includes('angdjgram'));
    assert.ok(unlockData.user.allowedCourses.includes('angdjarkusz'));

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: created.user.username, password: created.plainPassword }),
    });
    const loginData = await loginRes.json();

    const saveRes = await fetch(`${baseUrl}/api/progress`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${loginData.token}`,
      },
      body: JSON.stringify({
        progress: {
          theme: 'dark',
          activeCourse: 'angdjvocab',
          activeLevelByCourse: { angdjvocab: 'djv-02', angdjgram: 'djg-01', angdjarkusz: 'dja-05' },
          checkedNotes: { 'djvn1-1': true, 'djgn1-1': true, 'djan5-1': true },
          cardStatus: { 'djvf1-1': 'known', 'djgf1-1': 'known', 'djaf5-1': 'known' },
          quizScores: { 'djv-01': 8, 'djg-01': 7, 'dja-05': 8 },
          quizAttempts: { 'djv-01': 1, 'djg-01': 2, 'dja-05': 1 },
        },
      }),
    });
    assert.equal(saveRes.status, 200);

    for (const courseKey of ['angdjvocab', 'angdjgram', 'angdjarkusz']) {
      const lbRes = await fetch(`${baseUrl}/api/public/leaderboard?course=${courseKey}`);
      assert.equal(lbRes.status, 200);
      const lbData = await lbRes.json();
      const entry = lbData.leaderboard.find((u) => u.displayName === 'Dwujezyczny2027');
      assert.ok(entry, `Missing Dwujezyczny2027 in ${courseKey} leaderboard`);
      assert.equal(entry.stats.notesCount, 1);
      assert.equal(entry.stats.knownCards, 1);
      assert.equal(entry.stats.quizzesTaken, 1);
      assert.equal(entry.stats.xp, 15 + 10 + 80);
    }
  });
});
