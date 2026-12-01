import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Box,
  CheckCircle2,
  GraduationCap,
  Layers,
  Lightbulb,
  Link2,
  LogIn,
  LogOut,
  Mic,
  Moon,
  Sparkles,
  Sun,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';
import { apiClient } from '../api/client';
import { BrandLogo } from './BrandLogo';
import { RubikBrandLogo } from './RubikBrandLogo';
import { RubikCubeSvg } from './RubikCubeSvg';
import { applyAlgorithm, applyMove, createSolvedCube } from '../data/rubik/cubeEngine';
import { COURSE_HASH_PATHS, getCourseShareUrl } from '../data/coursesCatalog';

const COURSE_CARDS = [
  {
    id: 'probna',
    badge: '7 bloków • Sprint',
    title: 'Matura Próbna (Sprint 7h)',
    icon: Zap,
    description:
      'Szybkie i konkretne przygotowanie do matury pisemnej: technika arkusza, notatka syntetyzująca, 11 epok, lektury z gwiazdką, matryce motywów i rozprawka na 35/35 pkt.',
    highlights: ['15 przekrojowych notatek', '168 fiszek powtórkowych', '112 pytań testowych CKE'],
  },
  {
    id: 'kurs',
    badge: '10 działów • Kompendium',
    title: 'Kurs Główny',
    icon: BookOpen,
    description:
      'Pełne kompendium od Antyku po Współczesność i wypracowanie. Rozbudowane opracowania wszystkich lektur, konteksty filozoficzne, pojęcia i pułapki egzaminacyjne.',
    highlights: ['10 pełnych działów CKE', 'Szczegółowe opracowania lektur', 'Ponad 200 pytań z wyjaśnieniami'],
  },
  {
    id: 'ustna',
    badge: '8 poziomów • 76 pytań',
    title: 'Matura Ustna',
    icon: Mic,
    description:
      'Komplet 76 pytań jawnych CKE (2026–2028) podzielony na 8 poziomów. Każde pytanie ma gotowy schemat wypowiedzi: Teza → 3 Argumenty → Kontekst.',
    highlights: ['76 pytań jawnych CKE', '76 rozbudowanych fiszek', '48 pytań sprawdzających'],
  },
  {
    id: 'fizyka',
    badge: '13 działów • Zadania CKE',
    title: 'Fizyka (PR)',
    icon: Zap,
    description:
      'Kompletny kurs od fundamentów matematycznych po fizykę współczesną: wzory KaTeX, schematy SVG, oryginalne arkusze CKE i sprawdziany na czas.',
    highlights: ['13 działów CKE + schematy SVG', 'Prawdziwe zadania CKE 2019–2026', 'Sprawdziany na czas'],
  },
  {
    id: 'informatyka',
    badge: '12 działów • C++ / SQL / Excel',
    title: 'Informatyka (PR)',
    icon: Layers,
    description:
      'Od przypominajki C++ i pseudokodu CKE po algorytmikę, Excela, SQL i sieci IPv4. Zawiera prawdziwe zadania z arkuszy CKE 2023–2026 oraz pliki danych .txt.',
    highlights: ['Podgląd 1. działu dla gości', 'Prawdziwe zadania CKE + pliki .txt', 'Sprawdziany na czas i kody C++'],
  },
  {
    id: 'angvocab',
    badge: '14 działów CKE • B2+/C1',
    title: 'Angielski PR — Słownictwo',
    icon: BookOpen,
    description:
      'Kompletna powtórka słownictwa ze wszystkich 14 działów podstawy CKE: kolokacje, phrasal verbs, idiomy, słowotwórstwo, false friends oraz wymowa en-GB.',
    highlights: ['Wszystkie 14 tematów CKE PR', '168+ fiszek z odsłuchem wymowy', 'Zadania Word Formation i sprawdziany'],
  },
  {
    id: 'anggram',
    badge: '10 działów • Transformacje',
    title: 'Angielski PR — Gramatyka',
    icon: Layers,
    description:
      'Całość gramatyki matury rozszerzonej: od czasów i trybów warunkowych po inwersję stylistyczną, cleft sentences, stronę bierną, mowę zależną i przedimki.',
    highlights: ['10 działów B2+/C1 + schematy SVG', 'Transformacje ze słowem kluczem CKE', 'Smart sprawdzanie (skróty / UK-US)'],
  },
  {
    id: 'angarkusz',
    badge: '8 działów • Pisanie C1',
    title: 'Angielski PR — Arkusz i Pisanie',
    icon: GraduationCap,
    description:
      'Strategie rozumienia ze słuchu i czytania, Use of English, pełne wzorce rozprawki (za i przeciw / opinia), artykułu i listu formalnego oraz próbny mini-arkusz.',
    highlights: ['4 formy wypracowań CKE na 13/13 pkt', 'Wszystkie 6 typów Use of English', 'Finałowy mini-arkusz na czas'],
  },
];

export function WelcomePage({
  theme,
  onToggleTheme,
  authUser = null,
  onLoginSuccess,
  onReturnToCourse,
  onLogout,
  onEnterGuest,
  onOpenRanking,
  onEnterRubik = null,
  onEnterOwow = null,
  onEnterCourse = null,
  onEnterMatura = null,
}) {
  const [previewCube, setPreviewCube] = useState(() =>
    applyAlgorithm(createSolvedCube(3), "R U R' U'")
  );
  const [previewLastMove, setPreviewLastMove] = useState("U'");
  const [authTab, setAuthTab] = useState('login'); // 'login' | 'trial'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [trialName, setTrialName] = useState('');
  const [trialLogin, setTrialLogin] = useState('');
  const [trialPassword, setTrialPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedCardId, setCopiedCardId] = useState('');

  const handleCopyLink = async (courseId) => {
    try {
      await navigator?.clipboard?.writeText(getCourseShareUrl(courseId));
      setCopiedCardId(courseId);
      setTimeout(() => setCopiedCardId(''), 1800);
    } catch {
      // Ignore clipboard errors in SSR/restricted contexts
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) return;
    setLoading(true);
    setError('');
    try {
      const data = await apiClient.login(username.trim(), password);
      onLoginSuccess(data);
    } catch (err) {
      setError(err.message || 'Nieprawidłowy login lub hasło.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterTrial = async (e) => {
    e.preventDefault();
    if (!trialName.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await apiClient.registerTrial({
        displayName: trialName.trim(),
        username: trialLogin.trim() || undefined,
        password: trialPassword.trim() || undefined,
      });
      onLoginSuccess(data);
    } catch (err) {
      setError(err.message || 'Nie udało się utworzyć konta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="welcome-shell">
      <header className="welcome-topbar">
        <div className="welcome-brand">
          <BrandLogo size={38} />
          <div>
            <strong>Kompendium Kursów • Platforma Nauki</strong>
            <span>Matura CKE, Olimpiada OWoW &amp; Akademia Kostki Rubika</span>
          </div>
        </div>

        <div className="welcome-topbar-actions">
          <button type="button" className="secondary-btn" onClick={onOpenRanking}>
            <Trophy size={15} />
            Rankingi uczniów
          </button>
          <button
            type="button"
            className="secondary-btn"
            onClick={onToggleTheme}
            aria-label="Zmień motyw"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            {theme === 'dark' ? 'Jasny' : 'Ciemny'}
          </button>
        </div>
      </header>

      <main className="welcome-main">
        <section className="welcome-worlds-section" aria-label="Wybór ścieżki nauki">
          <div className="welcome-section-head" style={{ marginBottom: 18 }}>
            <h2>Wybierz swój dział na dziś</h2>
            <p>Komplet kursów maturalnych, przygotowanie do I etapu Olimpiady OWoW albo speedcubing 2×2 i 3×3.</p>
          </div>

          <div className="welcome-worlds-grid">
            <article className="welcome-world-card welcome-world-rubik">
              <div className="welcome-world-rubik-bar" aria-hidden="true" />
              <div className="welcome-world-top">
                <div className="welcome-world-brand">
                  <RubikBrandLogo size={42} />
                  <div>
                    <span className="note-badge rubik-badge">Podstrona • Bez logowania</span>
                    <h3>Akademia Kostki Rubika</h3>
                  </div>
                </div>
                <div className="welcome-world-cube-mini">
                  <RubikCubeSvg cube={previewCube} view="iso" activeMove={previewLastMove} sizePx={112} />
                  <div className="welcome-mini-cube-btns">
                    {['R', 'U', 'F'].map((mv) => (
                      <button
                        key={mv}
                        type="button"
                        className="welcome-mini-mv-btn"
                        onClick={() => {
                          setPreviewCube((prev) => applyMove(prev, mv));
                          setPreviewLastMove(mv);
                        }}
                        title={`Obróć ścianę ${mv}`}
                      >
                        {mv}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="welcome-mini-mv-btn"
                      onClick={() => {
                        setPreviewCube(createSolvedCube(3));
                        setPreviewLastMove('');
                      }}
                      title="Ułóż kostkę"
                    >
                      ↺
                    </button>
                  </div>
                </div>
              </div>

              <p className="welcome-world-desc">
                Od zera do <strong>Sub-10s na 2×2</strong> i <strong>Sub-20s na 3×3</strong>.
                Notacja, metoda LBL, Ortega (7 OLL + 5 PBL), F2L, 2-Look OLL/PLL, interaktywne
                scramble w 3D oraz wbudowany Stoper WCA.
              </p>

              <div className="welcome-world-pills">
                <span><Box size={13} /> 14 Poziomów + Rangi</span>
                <span><Timer size={13} /> Stoper WCA (PB / Ao5)</span>
                <span><Sparkles size={13} /> Scramble do każdej sytuacji</span>
              </div>

              <div className="welcome-world-actions">
                <button
                  type="button"
                  className="primary-btn rubik-cta-btn"
                  onClick={() => (onEnterRubik ? onEnterRubik('rubik3') : onEnterGuest?.())}
                >
                  Start Kostka 3×3 (Cel: &lt; 20s)
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => (onEnterRubik ? onEnterRubik('rubik2') : onEnterGuest?.())}
                >
                  Start Kostka 2×2 (Cel: &lt; 10s)
                  <ArrowRight size={15} />
                </button>
              </div>
            </article>

            <article className="welcome-world-card welcome-world-matura">
              <div className="welcome-world-top">
                <div className="welcome-world-brand">
                  <BrandLogo size={42} />
                  <div>
                    <span className="note-badge">CKE Formuła 2023</span>
                    <h3>Przedmioty Maturalne</h3>
                  </div>
                </div>
              </div>

              <p className="welcome-world-desc">
                Kompletne kursy do matury z <strong>Języka Polskiego</strong> (Sprint 7h, Kurs
                Główny, Matura Ustna), <strong>Języka Angielskiego (PR)</strong> (Słownictwo,
                Gramatyka, Arkusz i Pisanie), <strong>Fizyki Rozszerzonej</strong> oraz{' '}
                <strong>Informatyki Rozszerzonej</strong> (C++, SQL, Excel) z zadaniami CKE i
                sprawdzianami na czas.
              </p>

              <div className="welcome-world-pills">
                <span><BookOpen size={13} /> Polski PP + Ustna</span>
                <span><GraduationCap size={13} /> Angielski PR (32 działy)</span>
                <span><Zap size={13} /> Fizyka PR + CKE</span>
                <span><Layers size={13} /> Informatyka PR (C++)</span>
                <span><Trophy size={13} /> Ranking Top 10</span>
              </div>

              <div className="welcome-world-actions">
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => {
                    if (onEnterMatura) {
                      onEnterMatura();
                    } else if (authUser && onReturnToCourse) {
                      onReturnToCourse();
                    } else {
                      onEnterGuest?.();
                    }
                  }}
                >
                  <GraduationCap size={16} />
                  Otwórz Język Polski
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => (onEnterCourse ? onEnterCourse('angvocab') : onEnterGuest?.())}
                >
                  <BookOpen size={15} />
                  Angielski (PR)
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => (onEnterCourse ? onEnterCourse('informatyka') : onEnterGuest?.())}
                >
                  <Layers size={15} />
                  Informatyka (PR)
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => (onEnterCourse ? onEnterCourse('fizyka') : onEnterGuest?.())}
                >
                  <Zap size={15} />
                  Fizyka (PR)
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={onOpenRanking}
                >
                  <Trophy size={15} />
                  Zobacz Rankingi
                </button>
              </div>
            </article>

            <article className="welcome-world-card welcome-world-owow">
              <div className="welcome-world-owow-bar" aria-hidden="true" />
              <div className="welcome-world-top">
                <div className="welcome-world-brand">
                  <div className="owow-brand-icon" aria-hidden="true">
                    <Lightbulb size={22} />
                  </div>
                  <div>
                    <span className="note-badge owow-badge">I Etap • PZSWiR 2026/2027</span>
                    <h3>Olimpiada Wiedzy o Wynalazczości</h3>
                  </div>
                </div>
              </div>

              <p className="welcome-world-desc">
                Kompleksowy kurs teoretyczny pod <strong>I etap online (20 pytań / 20 min)</strong>:
                Regulamin OWoW, pełna <strong>Ustawa Prawo własności przemysłowej</strong>,{' '}
                <em>Najkrótsza historia wynalazków</em> B. Orłowskiego, interaktywne fiszki i
                symulatory na czas.
              </p>

              <div className="welcome-world-pills">
                <span><BookOpen size={13} /> 10 Działów (PWP + Orłowski)</span>
                <span><Layers size={13} /> 240+ Fiszek</span>
                <span><Timer size={13} /> 3 Symulatory I etapu</span>
              </div>

              <div className="welcome-world-actions">
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => (onEnterOwow ? onEnterOwow() : onEnterGuest?.())}
                >
                  <Lightbulb size={16} />
                  Otwórz Kurs OWoW
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => handleCopyLink('owow')}
                  title={`Kopiuj bezpośredni link: ${COURSE_HASH_PATHS.owow}`}
                >
                  <Link2 size={14} />
                  {copiedCardId === 'owow' ? 'Skopiowano!' : 'Kopiuj link'}
                </button>
              </div>
            </article>
          </div>
        </section>

        <section className="welcome-hero">
          <div className="welcome-hero-copy">
            <div className="welcome-kicker">
              <Sparkles size={14} />
              <span>Kompleksowa platforma maturalna</span>
            </div>
            <h1>Przygotuj się do matury z wielu przedmiotów bez chaosu i lania wody</h1>
            <p className="welcome-lead">
              Wszystkie notatki zgodne z wytycznymi CKE, interaktywne fiszki z pulą powtórek,
              quizy tłumaczące najczęstsze pułapki, prawdziwe arkusze CKE oraz automatyczna
              synchronizacja postępów na Twoim koncie.
            </p>

            <div className="welcome-perks">
              <span>
                <CheckCircle2 size={15} /> Zapis postępów w chmurze
              </span>
              <span>
                <Layers size={15} /> Polski • Angielski PR • Fizyka • Informatyka
              </span>
              <span>
                <Trophy size={15} /> Rankingi Top 10 z kursów
              </span>
            </div>
          </div>

          <div className="welcome-login-card">
            {authUser ? (
              <>
                <div className="welcome-login-header">
                  <h2>Witaj, {authUser.displayName}!</h2>
                  <p>Jesteś już zalogowany. Twój postęp jest zsynchronizowany i bezpieczny.</p>
                </div>
                <div className="welcome-logged-actions">
                  <button
                    type="button"
                    className="primary-btn welcome-submit-btn"
                    onClick={onReturnToCourse}
                  >
                    <ArrowRight size={16} />
                    Wróć do kursu
                  </button>
                  <button type="button" className="secondary-btn welcome-logout-btn" onClick={onLogout}>
                    <LogOut size={15} />
                    Wyloguj się
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="auth-mode-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={authTab === 'login'}
                    className={`auth-mode-tab ${authTab === 'login' ? 'active' : ''}`}
                    onClick={() => {
                      setAuthTab('login');
                      setError('');
                    }}
                  >
                    Mam konto
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={authTab === 'trial'}
                    className={`auth-mode-tab ${authTab === 'trial' ? 'active' : ''}`}
                    onClick={() => {
                      setAuthTab('trial');
                      setError('');
                    }}
                  >
                    Darmowe konto 24h
                  </button>
                </div>

                {authTab === 'login' ? (
                  <>
                    <div className="welcome-login-header">
                      <h2>Zaloguj się do kursu</h2>
                      <p>Wpisz dane swojego konta, aby odblokować kursy i zapisać postęp.</p>
                    </div>

                    {error && <div className="auth-error">{error}</div>}

                    <form className="auth-form" onSubmit={handleLogin}>
                      <label className="auth-field">
                        <span>Login</span>
                        <input
                          type="text"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="Login"
                          autoComplete="username"
                          required
                        />
                      </label>

                      <label className="auth-field">
                        <span>Hasło</span>
                        <input
                          type="password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Hasło"
                          autoComplete="current-password"
                          required
                        />
                      </label>

                      <button type="submit" className="primary-btn welcome-submit-btn" disabled={loading}>
                        <LogIn size={16} />
                        {loading ? 'Logowanie...' : 'Zaloguj się i rozpocznij naukę'}
                      </button>
                    </form>
                  </>
                ) : (
                  <>
                    <div className="welcome-login-header">
                      <h2>Odblokuj wszystkie kursy na 24h</h2>
                      <p>Utwórz darmowe konto jednorazowe na 1 dzień i przetestuj pełny dostęp do wszystkich 3 kursów.</p>
                    </div>

                    {error && <div className="auth-error">{error}</div>}

                    <form className="auth-form" onSubmit={handleRegisterTrial}>
                      <label className="auth-field">
                        <span>Imię / Nazwa *</span>
                        <input
                          type="text"
                          value={trialName}
                          onChange={(e) => setTrialName(e.target.value)}
                          placeholder="Twoje imię lub pseudonim"
                          required
                        />
                      </label>

                      <label className="auth-field">
                        <span>Login (opcjonalnie)</span>
                        <input
                          type="text"
                          value={trialLogin}
                          onChange={(e) => setTrialLogin(e.target.value)}
                          placeholder="Zostaw puste, jeśli ma się wygenerować"
                          autoComplete="username"
                        />
                      </label>

                      <label className="auth-field">
                        <span>Hasło (opcjonalnie)</span>
                        <input
                          type="password"
                          value={trialPassword}
                          onChange={(e) => setTrialPassword(e.target.value)}
                          placeholder="Min. 4 znaki lub zostaw puste"
                          autoComplete="new-password"
                        />
                      </label>

                      <button type="submit" className="primary-btn welcome-submit-btn" disabled={loading}>
                        <Sparkles size={16} />
                        {loading ? 'Tworzenie konta...' : 'Utwórz konto na 1 dzień (Free)'}
                      </button>
                    </form>
                  </>
                )}

                <div className="welcome-guest-row">
                  <span>Chcesz najpierw tylko zobaczyć układ?</span>
                  <button type="button" className="welcome-guest-link" onClick={onEnterGuest}>
                    Podgląd jako gość →
                  </button>
                </div>
              </>
            )}
          </div>
        </section>

        <section className="welcome-courses-section">
          <div className="welcome-section-head">
            <h2>Co znajdziesz w środku?</h2>
            <p>Kompleksowy zestaw kursów maturalnych dopasowanych do przedmiotu i poziomu Twoich przygotowań.</p>
          </div>

          <div className="welcome-courses-grid">
            {COURSE_CARDS.map((course) => {
              const Icon = course.icon;
              return (
                <article key={course.id} className="welcome-course-card">
                  <div className="welcome-course-top">
                    <span className="welcome-course-icon">
                      <Icon size={18} />
                    </span>
                    <span className="note-badge">{course.badge}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <ul className="welcome-course-list">
                    {course.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="welcome-course-card-actions">
                    <button
                      type="button"
                      className="primary-btn"
                      onClick={() => (onEnterCourse ? onEnterCourse(course.id) : onEnterGuest?.())}
                    >
                      Otwórz kurs
                      <ArrowRight size={14} />
                    </button>
                    <button
                      type="button"
                      className="secondary-btn"
                      onClick={() => handleCopyLink(course.id)}
                      title={`Kopiuj bezpośredni link: ${COURSE_HASH_PATHS[course.id]}`}
                    >
                      <Link2 size={14} />
                      {copiedCardId === course.id ? 'Skopiowano!' : 'Kopiuj link'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
