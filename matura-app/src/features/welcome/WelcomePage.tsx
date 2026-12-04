import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  BookOpen,
  Box,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Lightbulb,
  Link2,
  LogIn,
  LogOut,
  Moon,
  Sun,
  Timer,
  Trophy,
  UserPlus,
  Zap,
} from 'lucide-react';
import { apiClient } from '../../api/client';
import { BrandLogo } from '../../components/BrandLogo';
import { RubikBrandLogo } from '../../components/RubikBrandLogo';
import { RubikCubeSvg } from '../../components/RubikCubeSvg';
import { applyAlgorithm, applyMove, createSolvedCube } from '../../data/rubik/cubeEngine';
import {
  COURSE_CATALOG_BY_ID,
  COURSE_HASH_PATHS,
  COURSE_PILLARS,
  COURSE_SUBJECT_GROUPS,
  getCourseShareUrl,
} from '../../catalog/courses';
import { AnimatedTabPill, HeroEntrance } from '../../motion/primitives';
import type { CourseId, CoursePillarId, SubjectGroup, UserAccount } from '../../types/platform';

interface WelcomePageProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  authUser?: UserAccount | null;
  onLoginSuccess: (data: unknown) => void;
  onReturnToCourse: () => void;
  onLogout: () => void;
  onEnterGuest: () => void;
  onOpenRanking: () => void;
  onEnterRubik?: ((rubikCourse?: CourseId) => void) | null;
  onEnterOwow?: (() => void) | null;
  onEnterCourse?: ((courseId: CourseId) => void) | null;
  onEnterMatura?: (() => void) | null;
}

const METHOD_STAGES = [
  {
    id: 'notes',
    num: '01',
    title: 'Notatki z kodem, wzorami i schematami SVG',
    summary:
      'Każdy dział zawiera zwięzłe opracowania bez lania wody: tabele pojęć, bloki kodu C++/SQL z kopiowaniem, wzory KaTeX oraz diagramy SVG.',
    sampleTitle: 'Przykład z działu: Notatka syntetyzująca CKE',
    sampleBody: 'Limit 60–90 słów. Zasada kaskadowa: 0 pkt za treść = 0 pkt za język. Zestaw oba teksty w 3 aspektach bez własnych dygresji.',
    sampleCode: 'SELECT uczen, SUM(punkty) FROM wyniki GROUP BY uczen;',
  },
  {
    id: 'flashcards',
    num: '02',
    title: 'Fiszki z pulą powtórek i odsłuchem',
    summary:
      'Szybka nauka definicji, artykułów ustawowych, algorytmów kostki i słownictwa B2+/C1 z syntezą mowy en-GB oraz kolejką kart do powtórki.',
    sampleTitle: 'Fiszka: Zasada pierwszeństwa (PWP)',
    sampleBody: 'Data zgłoszenia wynalazku w UPRP decyduje o pierwszeństwie do uzyskania patentu (Art. 13 PWP).',
    sampleCode: 'R U R\' U\'  •  Sexy Move (powtórz ×6 = stan wyjściowy)',
  },
  {
    id: 'quiz',
    num: '03',
    title: 'Quiz sprawdzający z wyjaśnieniem pułapek',
    summary:
      'Cztery opcje odpowiedzi z omówieniem każdej błędnej odpowiedzi („dlaczego nie ta opcja”). Zaliczenie od progu 75% odblokowuje +80 XP.',
    sampleTitle: 'Próg zaliczenia działu: 75%',
    sampleBody: 'Każde pytanie analizuje najczęstsze pomyłki egzaminacyjne i utrwala właściwy tok rozumowania.',
    sampleCode: 'Wynik >= ceil(0.75 * liczba_pytań)  →  +80 XP',
  },
  {
    id: 'tasks',
    num: '04',
    title: 'Oryginalne zadania CKE i trening scramble',
    summary:
      'Zadania z arkuszy 2019–2026 z plikami .txt do pobrania, automatycznym sprawdzaniem liczb/tekstu i krokami rozwiązania.',
    sampleTitle: 'Arkusz CKE + pliki danych',
    sampleBody: 'W informatyce pobierasz gotowe pliki .txt, a w angielskim sprawdzarka toleruje warianty UK/US oraz skróty.',
    sampleCode: 'checkTextAnswer("didn\'t", "did not") === true',
  },
  {
    id: 'exam',
    num: '05',
    title: 'Sprawdzian na czas i Stoper WCA',
    summary:
      'Symulacje działowe z minutnikiem (20–25 min) i automatyczną punktacją oraz pełny Stoper WCA z pomiarem Ao5 i PB dla speedcubingu.',
    sampleTitle: 'Symulacja w warunkach startowych',
    sampleBody: 'Wynik zapisuje się na koncie ucznia i buduje pozycję w rankingu przedmiotowym.',
    sampleCode: 'WCA Ao5: odrzuć najlepszy i najgorszy czas z 5 ułożeń',
  },
] as const;

function SubjectIcon({ id }: { id: SubjectGroup['id'] }) {
  if (id === 'polski') return <BookOpen size={19} />;
  if (id === 'angielski') return <GraduationCap size={19} />;
  if (id === 'angielskidj') return <GraduationCap size={19} />;
  if (id === 'fizyka') return <Zap size={19} />;
  if (id === 'informatyka') return <Code2 size={19} />;
  if (id === 'owow') return <Lightbulb size={19} />;
  if (id === 'oittii') return <Cpu size={19} />;
  return <Box size={19} />;
}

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
}: WelcomePageProps) {
  const [previewCube, setPreviewCube] = useState(() =>
    applyAlgorithm(createSolvedCube(3), "R U R' U'")
  );
  const [previewLastMove, setPreviewLastMove] = useState("U'");
  const [authTab, setAuthTab] = useState<'login' | 'trial'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [trialName, setTrialName] = useState('');
  const [trialLogin, setTrialLogin] = useState('');
  const [trialPassword, setTrialPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [activePillarFilter, setActivePillarFilter] = useState<'all' | CoursePillarId>('all');
  const [selectedTracks, setSelectedTracks] = useState<Record<string, CourseId>>({
    polski: 'kurs',
    angielski: 'angvocab',
    rubik: 'rubik3',
  });
  const [activeMethodIdx, setActiveMethodIdx] = useState(0);

  const handleCopyLink = async (courseId: CourseId) => {
    try {
      await navigator?.clipboard?.writeText(getCourseShareUrl(courseId));
      setCopiedId(courseId);
      setTimeout(() => setCopiedId(''), 1800);
    } catch {
      // Ignore clipboard errors in SSR/restricted contexts
    }
  };

  const openTargetCourse = (courseId: CourseId) => {
    if (courseId === 'rubik2' || courseId === 'rubik3') {
      if (onEnterRubik) return onEnterRubik(courseId);
    }
    if (courseId === 'owow' && onEnterOwow) {
      return onEnterOwow();
    }
    if (onEnterCourse) {
      return onEnterCourse(courseId);
    }
    if (onEnterMatura) {
      return onEnterMatura();
    }
    onEnterGuest?.();
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) return;
    setLoading(true);
    setError('');
    try {
      const data = await apiClient.login(username.trim(), password);
      onLoginSuccess(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Nieprawidłowy login lub hasło.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterTrial = async (e: FormEvent) => {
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
      const message = err instanceof Error ? err.message : 'Nie udało się utworzyć konta.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const visiblePillars =
    activePillarFilter === 'all'
      ? COURSE_PILLARS
      : COURSE_PILLARS.filter((p) => p.id === activePillarFilter);

  const maturaSubjects = COURSE_SUBJECT_GROUPS.filter((g) => g.pillar === 'matura');
  const owowGroup = COURSE_SUBJECT_GROUPS.find((g) => g.id === 'owow')!;
  const oittiiGroup = COURSE_SUBJECT_GROUPS.find((g) => g.id === 'oittii')!;
  const rubikGroup = COURSE_SUBJECT_GROUPS.find((g) => g.id === 'rubik')!;
  const activeMethod = METHOD_STAGES[activeMethodIdx] || METHOD_STAGES[0];

  const trialDaysLeft =
    authUser && typeof authUser.firstTopicTrialDaysRemaining === 'number'
      ? authUser.firstTopicTrialDaysRemaining
      : authUser && typeof authUser.daysRemaining === 'number'
        ? authUser.daysRemaining
        : 14;

  return (
    <div className="ed-welcome-shell">
      <header className="ed-topbar">
        <div className="ed-topbar-inner">
          <div className="ed-brand">
            <BrandLogo size={36} />
            <div>
              <strong>Kompendium Kursów</strong>
              <span>Matura CKE • Olimpiady • Kostka Rubika</span>
            </div>
          </div>

          <nav className="ed-topbar-nav" aria-label="Sekcje platformy">
            <a
              href="#katalog-kursow"
              className="ed-nav-link"
              onClick={() => setActivePillarFilter('matura')}
            >
              Przedmioty Maturalne
            </a>
            <a
              href="#katalog-kursow"
              className="ed-nav-link"
              onClick={() => setActivePillarFilter('olimpiady')}
            >
              Olimpiady
            </a>
            <a
              href="#katalog-kursow"
              className="ed-nav-link"
              onClick={() => setActivePillarFilter('speedcubing')}
            >
              Kostka Rubika
            </a>
            <a href="#metoda-nauki" className="ed-nav-link">
              Metoda 5 etapów
            </a>
          </nav>

          <div className="ed-topbar-actions">
            <button type="button" className="ed-btn-secondary" onClick={onOpenRanking}>
              <Trophy size={15} />
              <span>Rankingi</span>
            </button>
            <button
              type="button"
              className="theme-btn"
              onClick={onToggleTheme}
              aria-label="Zmień motyw"
              title={theme === 'dark' ? 'Przełącz na motyw jasny' : 'Przełącz na motyw ciemny'}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </header>

      <main className="ed-main">
        {/* Screen 1: Editorial Hero + Access Card */}
        <section className="ed-hero" aria-label="Wprowadzenie i logowanie">
          <HeroEntrance>
            <div className="ed-hero-eyebrow">
              <span className="ed-hero-dot" aria-hidden="true" />
              <span>Nowe konta: 14 dni darmowego dostępu do 1. tematu każdego kursu</span>
            </div>
            <h1 className="ed-hero-title">
              Uporządkowana nauka do matury, olimpiad i speedcubingu.
            </h1>
            <p className="ed-hero-lead">
              Dwanaście ścieżek podzielonych na trzy czytelne działy: przedmioty maturalne CKE,
              olimpiady PZSWiR (OWoW i OIT_TIF) oraz Akademia Kostki Rubika. Notatki, fiszki, quizy,
              zadania i sprawdziany na czas w jednym miejscu.
            </p>

            <div className="ed-hero-cta">
              <button
                type="button"
                className="ed-btn-primary"
                onClick={() =>
                  authUser && onReturnToCourse
                    ? onReturnToCourse()
                    : openTargetCourse('kurs')
                }
              >
                <GraduationCap size={17} />
                <span>{authUser ? 'Wróć do nauki' : 'Otwórz Przedmioty Maturalne'}</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="ed-btn-secondary"
                onClick={() => openTargetCourse('rubik3')}
              >
                <Box size={16} />
                <span>Akademia Kostki Rubika</span>
              </button>
            </div>

            <div className="ed-facts-strip">
              <div className="ed-fact-cell">
                <strong className="tabular-nums">12 ścieżek / 116 działów</strong>
                <span>Polski, Angielski PR, Fizyka PR, Informatyka PR, OWoW, OIT_TIF, Kostka</span>
              </div>
              <div className="ed-fact-cell">
                <strong className="tabular-nums">14 dni za darmo</strong>
                <span>1. temat wszystkich kursów odblokowany po rejestracji konta</span>
              </div>
              <div className="ed-fact-cell">
                <strong className="tabular-nums">5 etapów nauki</strong>
                <span>Notatki, fiszki, quizy z pułapkami, zadania i sprawdzian</span>
              </div>
            </div>

            <div className="ed-quick-hub" aria-label="Szybki wybór kursu">
              <span className="ed-quick-hub-label">Szybki skok do kursu:</span>
              <div className="ed-quick-hub-chips">
                {(
                  [
                    { id: 'kurs', label: 'Polski PP', tone: 'ochre' },
                    { id: 'angvocab', label: 'Angielski PR', tone: 'cobalt' },
                    { id: 'fizyka', label: 'Fizyka PR', tone: 'emerald' },
                    { id: 'informatyka', label: 'Informatyka PR', tone: 'slate' },
                    { id: 'owow', label: 'OWoW', tone: 'ochre' },
                    { id: 'oittprog', label: 'OIT_TIF', tone: 'cobalt' },
                    { id: 'rubik3', label: 'Kostka 3×3', tone: 'rubik' },
                  ] as const
                ).map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className={`ed-quick-chip tone-${chip.tone}`}
                    onClick={() => openTargetCourse(chip.id)}
                  >
                    <span className="ed-quick-chip-dot" aria-hidden="true" />
                    <span>{chip.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </HeroEntrance>

          <HeroEntrance delay={0.08}>
            <div className="ed-access-card">
              {authUser ? (
                <>
                  <div className="welcome-login-header">
                    <h2>Witaj, {authUser.displayName}</h2>
                    <p>
                      Konto: <code>@{authUser.username}</code>. Twój postęp zapisuje się automatycznie na serwerze.
                    </p>
                  </div>

                  {authUser.role !== 'admin' && (
                    <div className="ed-trial-callout">
                      <Clock size={16} />
                      <div>
                        {authUser.firstTopicTrialActive !== false ? (
                          <>
                            <strong>Aktywny 14-dniowy dostęp próbny:</strong> pierwszy temat każdego
                            kursu jest odblokowany (pozostało {trialDaysLeft}{' '}
                            {trialDaysLeft === 1 ? 'dzień' : 'dni'}).
                          </>
                        ) : (
                          <>
                            <strong>Okres próbny wygasł:</strong> korzystasz z kursów przypisanych
                            przez administratora.
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="welcome-logged-actions">
                    <button
                      type="button"
                      className="ed-btn-primary welcome-submit-btn"
                      onClick={onReturnToCourse}
                    >
                      <span>Przejdź do panelu kursu</span>
                      <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      className="ed-btn-secondary welcome-logout-btn"
                      onClick={onLogout}
                    >
                      <LogOut size={15} />
                      <span>Wyloguj się</span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="ed-tabs-segmented" role="tablist" aria-label="Tryb dostępu do konta">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={authTab === 'login'}
                      className={`ed-tab-btn ${authTab === 'login' ? 'active' : ''}`}
                      onClick={() => {
                        setAuthTab('login');
                        setError('');
                      }}
                    >
                      {authTab === 'login' && (
                        <AnimatedTabPill layoutId="welcome-auth-tab" className="ed-tab-indicator" />
                      )}
                      Mam konto
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={authTab === 'trial'}
                      className={`ed-tab-btn ${authTab === 'trial' ? 'active' : ''}`}
                      onClick={() => {
                        setAuthTab('trial');
                        setError('');
                      }}
                    >
                      {authTab === 'trial' && (
                        <AnimatedTabPill layoutId="welcome-auth-tab" className="ed-tab-indicator" />
                      )}
                      Nowe konto (14 dni)
                    </button>
                  </div>

                  {authTab === 'login' ? (
                    <>
                      <div className="welcome-login-header">
                        <h2>Zaloguj się do konta</h2>
                        <p>
                          Wpisz login i hasło, aby odblokować przypisane kursy i zsynchronizować postęp.
                        </p>
                      </div>

                      {error && <div className="auth-error">{error}</div>}

                      <form className="auth-form" onSubmit={handleLogin}>
                        <label className="auth-field">
                          <span>Login</span>
                          <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Twój login"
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

                        <button
                          type="submit"
                          className="ed-btn-primary welcome-submit-btn"
                          disabled={loading}
                        >
                          <LogIn size={16} />
                          <span>{loading ? 'Logowanie...' : 'Zaloguj się'}</span>
                        </button>
                      </form>
                    </>
                  ) : (
                    <>
                      <div className="welcome-login-header">
                        <h2>Załóż konto próbne na 14 dni</h2>
                        <p>
                          Każde nowe konto otrzymuje 14 dni dostępu do pierwszego tematu we
                          wszystkich kursach na platformie.
                        </p>
                      </div>

                      <div className="ed-trial-callout">
                        <Clock size={16} />
                        <span>
                          Od razu przetestujesz notatki, fiszki, quiz i zadania z 1. działu każdego
                          przedmiotu oraz olimpiady OWoW.
                        </span>
                      </div>

                      {error && <div className="auth-error">{error}</div>}

                      <form className="auth-form" onSubmit={handleRegisterTrial}>
                        <label className="auth-field">
                          <span>Imię lub pseudonim *</span>
                          <input
                            type="text"
                            value={trialName}
                            onChange={(e) => setTrialName(e.target.value)}
                            placeholder="Np. Kasia"
                            required
                          />
                        </label>

                        <label className="auth-field">
                          <span>Login (opcjonalnie)</span>
                          <input
                            type="text"
                            value={trialLogin}
                            onChange={(e) => setTrialLogin(e.target.value)}
                            placeholder="Zostaw puste, aby wygenerować"
                            autoComplete="username"
                          />
                        </label>

                        <label className="auth-field">
                          <span>Hasło (opcjonalnie)</span>
                          <input
                            type="password"
                            value={trialPassword}
                            onChange={(e) => setTrialPassword(e.target.value)}
                            placeholder="Min. 4 znaki lub puste"
                            autoComplete="new-password"
                          />
                        </label>

                        <button
                          type="submit"
                          className="ed-btn-primary welcome-submit-btn"
                          disabled={loading}
                        >
                          <UserPlus size={16} />
                          <span>
                            {loading ? 'Tworzenie konta...' : 'Utwórz darmowe konto na 14 dni'}
                          </span>
                        </button>
                      </form>
                    </>
                  )}

                  <div className="welcome-guest-row">
                    <span>Chcesz najpierw obejrzeć układ platformy?</span>
                    <button type="button" className="welcome-guest-link" onClick={onEnterGuest}>
                      Podgląd jako gość →
                    </button>
                  </div>
                </>
              )}
            </div>
          </HeroEntrance>
        </section>

        {/* Screen 2: Grouped Course Catalog */}
        <section id="katalog-kursow" className="ed-catalog-section" aria-label="Katalog kursów">
          <div className="ed-section-header">
            <div>
              <h2 className="ed-section-title">Kursy pogrupowane tematycznie</h2>
              <p className="ed-section-sub">
                Zamiast długiej listy osobnych modułów wybierz najpierw obszar: Przedmioty Maturalne,
                Olimpiady albo Akademię Kostki Rubika.
              </p>
            </div>

            <div className="ed-pillar-bar" role="tablist" aria-label="Filtr działów kursowych">
              {(
                [
                  { id: 'all', label: 'Wszystkie', count: '12' },
                  { id: 'matura', label: 'Przedmioty Maturalne', count: '8' },
                  { id: 'olimpiady', label: 'Olimpiady', count: '2' },
                  { id: 'speedcubing', label: 'Kostka Rubika', count: '2' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activePillarFilter === item.id}
                  className={`ed-pillar-pill ${activePillarFilter === item.id ? 'active' : ''}`}
                  onClick={() => setActivePillarFilter(item.id)}
                >
                  {activePillarFilter === item.id && (
                    <AnimatedTabPill layoutId="welcome-pillar-pill" className="ed-tab-indicator" />
                  )}
                  <span>{item.label}</span>
                  <span className="ed-pillar-count tabular-nums">{item.count}</span>
                </button>
              ))}
            </div>
          </div>

          {visiblePillars.map((pillar) => {
            if (pillar.id === 'matura') {
              return (
                <div key={pillar.id} className="ed-pillar-group">
                  <div className="ed-pillar-group-head">
                    <div className="ed-pillar-title-row">
                      <span className="ed-pillar-index">01</span>
                      <h3>{pillar.title}</h3>
                    </div>
                    <span>{pillar.description}</span>
                  </div>

                  <div className="ed-subjects-grid">
                    {maturaSubjects.map((subject) => {
                      const activeTrackId =
                        selectedTracks[subject.id] || subject.defaultCourseId;
                      const activeTrackMeta = COURSE_CATALOG_BY_ID[activeTrackId];
                      return (
                        <article
                          key={subject.id}
                          className={`ed-subject-card tone-${subject.accentTone}`}
                        >
                          <div className="ed-subject-head">
                            <div className="ed-subject-title-wrap">
                              <span className={`ed-subject-icon tone-${subject.accentTone}`}>
                                <SubjectIcon id={subject.id} />
                              </span>
                              <div>
                                <h4 className="ed-subject-title">{subject.title}</h4>
                                <span className="ed-subject-meta">{subject.badge}</span>
                              </div>
                            </div>
                            <span className="ed-trial-tag">14 dni: 1. temat</span>
                          </div>

                          <p className="ed-subject-desc">{subject.description}</p>

                          {subject.courseIds.length > 1 && (
                            <div className="ed-track-box">
                              <div
                                className="ed-track-selector"
                                role="group"
                                aria-label={`Ścieżki przedmiotu ${subject.title}`}
                              >
                                {subject.courseIds.map((cid) => {
                                  const track = COURSE_CATALOG_BY_ID[cid];
                                  const isSel = activeTrackId === cid;
                                  return (
                                    <button
                                      key={cid}
                                      type="button"
                                      className={`ed-track-btn ${isSel ? 'active' : ''}`}
                                      onClick={() =>
                                        setSelectedTracks((prev) => ({
                                          ...prev,
                                          [subject.id]: cid,
                                        }))
                                      }
                                      aria-pressed={isSel}
                                    >
                                      <span>{track.shortLabel}</span>
                                      <small className="ed-track-count tabular-nums">
                                        {track.chaptersCount}
                                      </small>
                                    </button>
                                  );
                                })}
                              </div>
                              <div className="ed-track-preview">
                                <span className="ed-track-preview-badge">
                                  {activeTrackMeta.badge}
                                </span>
                                <p>{activeTrackMeta.subtitle}</p>
                              </div>
                            </div>
                          )}

                          <ul className="ed-subject-highlights">
                            {subject.highlights.map((item) => (
                              <li key={item}>
                                <CheckCircle2 size={14} />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="ed-subject-actions">
                            <button
                              type="button"
                              className="ed-btn-primary"
                              onClick={() => openTargetCourse(activeTrackId)}
                            >
                              <span>
                                Otwórz:{' '}
                                {subject.courseIds.length > 1
                                  ? activeTrackMeta.shortLabel
                                  : subject.title}
                              </span>
                              <ArrowRight size={15} />
                            </button>
                            <button
                              type="button"
                              className="ed-btn-secondary"
                              onClick={() => handleCopyLink(activeTrackId)}
                              title={`Kopiuj bezpośredni link: ${COURSE_HASH_PATHS[activeTrackId]}`}
                            >
                              {copiedId === activeTrackId ? (
                                <Check size={14} />
                              ) : (
                                <Link2 size={14} />
                              )}
                              <span>{copiedId === activeTrackId ? 'Skopiowano!' : 'Link'}</span>
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            }

            if (pillar.id === 'olimpiady') {
              return (
                <div key={pillar.id} className="ed-pillar-group">
                  <div className="ed-pillar-group-head">
                    <div className="ed-pillar-title-row">
                      <span className="ed-pillar-index">02</span>
                      <h3>{pillar.title}</h3>
                    </div>
                    <span>{pillar.description}</span>
                  </div>

                  <div className="ed-subjects-grid">
                    <article className={`ed-subject-card tone-${owowGroup.accentTone}`}>
                      <div className="ed-subject-head">
                        <div className="ed-subject-title-wrap">
                          <span className={`ed-subject-icon tone-${owowGroup.accentTone}`}>
                            <Lightbulb size={20} />
                          </span>
                          <div>
                            <h4 className="ed-subject-title">{owowGroup.title}</h4>
                            <span className="ed-subject-meta">{owowGroup.badge}</span>
                          </div>
                        </div>
                        <span className="ed-trial-tag">14 dni: 1. temat</span>
                      </div>

                      <p className="ed-subject-desc">{owowGroup.description}</p>

                      <ul className="ed-subject-highlights">
                        {owowGroup.highlights.map((item) => (
                          <li key={item}>
                            <CheckCircle2 size={14} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="ed-subject-actions">
                        <button
                          type="button"
                          className="ed-btn-primary"
                          onClick={() => openTargetCourse('owow')}
                        >
                          <Lightbulb size={16} />
                          <span>Otwórz Kurs OWoW</span>
                          <ArrowRight size={15} />
                        </button>
                        <button
                          type="button"
                          className="ed-btn-secondary"
                          onClick={() => handleCopyLink('owow')}
                          title={`Kopiuj bezpośredni link: ${COURSE_HASH_PATHS.owow}`}
                        >
                          {copiedId === 'owow' ? <Check size={14} /> : <Link2 size={14} />}
                          <span>{copiedId === 'owow' ? 'Skopiowano!' : 'Kopiuj link'}</span>
                        </button>
                      </div>
                    </article>

                    <article className={`ed-subject-card tone-${oittiiGroup.accentTone}`}>
                      <div className="ed-subject-head">
                        <div className="ed-subject-title-wrap">
                          <span className={`ed-subject-icon tone-${oittiiGroup.accentTone}`}>
                            <Cpu size={20} />
                          </span>
                          <div>
                            <h4 className="ed-subject-title">{oittiiGroup.title}</h4>
                            <span className="ed-subject-meta">{oittiiGroup.badge}</span>
                          </div>
                        </div>
                        <span className="ed-trial-tag">14 dni: 1. temat</span>
                      </div>

                      <p className="ed-subject-desc">{oittiiGroup.description}</p>

                      <ul className="ed-subject-highlights">
                        {oittiiGroup.highlights.map((item) => (
                          <li key={item}>
                            <CheckCircle2 size={14} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="ed-subject-actions">
                        <button
                          type="button"
                          className="ed-btn-primary"
                          onClick={() => openTargetCourse('oittprog')}
                        >
                          <Code2 size={16} />
                          <span>Otwórz Kurs OIT_TIF</span>
                          <ArrowRight size={15} />
                        </button>
                        <button
                          type="button"
                          className="ed-btn-secondary"
                          onClick={() => handleCopyLink('oittprog')}
                          title={`Kopiuj bezpośredni link: ${COURSE_HASH_PATHS.oittprog}`}
                        >
                          {copiedId === 'oittprog' ? <Check size={14} /> : <Link2 size={14} />}
                          <span>{copiedId === 'oittprog' ? 'Skopiowano!' : 'Kopiuj link'}</span>
                        </button>
                      </div>
                    </article>
                  </div>
                </div>
              );
            }

            const activeRubikId = selectedTracks.rubik || 'rubik3';
            const activeRubikMeta = COURSE_CATALOG_BY_ID[activeRubikId];

            return (
              <div key={pillar.id} className="ed-pillar-group">
                <div className="ed-pillar-group-head">
                  <div className="ed-pillar-title-row">
                    <span className="ed-pillar-index">03</span>
                    <h3>{pillar.title}</h3>
                  </div>
                  <span>{pillar.description}</span>
                </div>

                <article className="ed-feature-card tone-rubik">
                  <div className="flex flex-col gap-3.5">
                    <div className="ed-subject-head">
                      <div className="ed-subject-title-wrap">
                        <RubikBrandLogo size={40} />
                        <div>
                          <h4 className="ed-subject-title">{rubikGroup.title}</h4>
                          <span className="ed-subject-meta">{rubikGroup.badge}</span>
                        </div>
                      </div>
                      <span className="ed-trial-tag open">Otwarty dla wszystkich</span>
                    </div>

                    <p className="ed-subject-desc">{rubikGroup.description}</p>

                    <div className="ed-track-box">
                      <div
                        className="ed-track-selector"
                        role="group"
                        aria-label="Ścieżki Akademii Kostki Rubika"
                      >
                        {rubikGroup.courseIds.map((cid) => {
                          const track = COURSE_CATALOG_BY_ID[cid];
                          const isSel = activeRubikId === cid;
                          return (
                            <button
                              key={cid}
                              type="button"
                              className={`ed-track-btn ${isSel ? 'active' : ''}`}
                              onClick={() =>
                                setSelectedTracks((prev) => ({ ...prev, rubik: cid }))
                              }
                              aria-pressed={isSel}
                            >
                              <span>{track.shortLabel}</span>
                              <small className="ed-track-count tabular-nums">
                                {track.chaptersCount}
                              </small>
                            </button>
                          );
                        })}
                      </div>
                      <div className="ed-track-preview">
                        <span className="ed-track-preview-badge">{activeRubikMeta.badge}</span>
                        <p>{activeRubikMeta.subtitle}</p>
                      </div>
                    </div>

                    <ul className="ed-subject-highlights">
                      {rubikGroup.highlights.map((item) => (
                        <li key={item}>
                          <CheckCircle2 size={14} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="ed-subject-actions">
                      <button
                        type="button"
                        className="ed-btn-primary"
                        onClick={() => openTargetCourse('rubik3')}
                      >
                        <span>Start Kostka 3×3 (Cel: &lt; 20s)</span>
                        <ArrowRight size={15} />
                      </button>
                      <button
                        type="button"
                        className="ed-btn-secondary"
                        onClick={() => openTargetCourse('rubik2')}
                      >
                        <span>Start Kostka 2×2 (Cel: &lt; 10s)</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="ed-cube-widget">
                    <RubikCubeSvg
                      cube={previewCube}
                      view="iso"
                      activeMove={previewLastMove}
                      sizePx={124}
                    />
                    <div className="welcome-mini-cube-btns">
                      {(['R', 'U', 'F'] as const).map((mv) => (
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
                </article>
              </div>
            );
          })}
        </section>

        {/* Screen 3: Interactive 5-Stage Learning Loop */}
        <section id="metoda-nauki" className="ed-catalog-section" aria-label="Pięcioetapowy system pracy">
          <div className="ed-section-header">
            <div>
              <h2 className="ed-section-title">Stały rytm w każdym dziale</h2>
              <p className="ed-section-sub">
                Wszystkie przedmioty działają według jednego schematu: od szybkiej notatki przez
                fiszki i quiz aż po zadania arkuszowe i sprawdzian z zegarem.
              </p>
            </div>
          </div>

          <div className="ed-method-grid">
            <div className="ed-method-steps" role="tablist" aria-label="Etapy nauki">
              {METHOD_STAGES.map((stageItem, idx) => {
                const isActive = idx === activeMethodIdx;
                return (
                  <button
                    key={stageItem.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ed-method-step ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveMethodIdx(idx)}
                  >
                    <span className="ed-method-num">{stageItem.num}</span>
                    <div>
                      <strong className="block text-[0.94rem]">{stageItem.title}</strong>
                      <span className="block text-[0.82rem] text-[var(--text-muted)] mt-1">
                        {stageItem.summary}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="ed-method-preview" role="tabpanel">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="note-badge">Etap {activeMethod.num} / 05</span>
                  <span className="ed-subject-meta">{activeMethod.id.toUpperCase()}</span>
                </div>
                <h3 className="font-[var(--font-serif)] text-[1.4rem] m-0 mb-2">
                  {activeMethod.sampleTitle}
                </h3>
                <p className="text-[0.94rem] leading-relaxed text-[var(--text-muted)] m-0">
                  {activeMethod.sampleBody}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                <div className="text-[0.72rem] font-[var(--font-mono)] text-[var(--text-muted)] mb-1.5">
                  Podgląd formatu zadania / reguły
                </div>
                <code className="font-[var(--font-mono)] text-[0.85rem] text-[var(--accent)] break-words">
                  {activeMethod.sampleCode}
                </code>
              </div>

              <div className="flex items-center justify-between gap-3 flex-wrap pt-2 border-t border-[var(--border)]">
                <span className="text-[0.82rem] text-[var(--text-muted)] flex items-center gap-2">
                  <Layers size={14} />
                  Postęp i XP synchronizowane między urządzeniami
                </span>
                <button
                  type="button"
                  className="ed-btn-secondary"
                  onClick={() => openTargetCourse('informatyka')}
                >
                  <span>Zobacz 1. temat Informatyki</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ed-footer">
        <div className="ed-footer-inner">
          <span>
            Kompendium Kursów — Matura CKE, Olimpiady PZSWiR (OWoW &amp; OIT_TIF) &amp; Akademia Kostki Rubika
          </span>
          <div className="flex items-center gap-4 flex-wrap">
            <button type="button" className="welcome-guest-link" onClick={onOpenRanking}>
              Rankingi uczniów
            </button>
            <button
              type="button"
              className="welcome-guest-link"
              onClick={() => openTargetCourse('kurs')}
            >
              Przedmioty Maturalne
            </button>
            <button
              type="button"
              className="welcome-guest-link"
              onClick={() => openTargetCourse('owow')}
            >
              OWoW
            </button>
            <button
              type="button"
              className="welcome-guest-link"
              onClick={() => openTargetCourse('oittprog')}
            >
              OIT_TIF
            </button>
            <button
              type="button"
              className="welcome-guest-link"
              onClick={() => openTargetCourse('rubik3')}
            >
              Kostka Rubika
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
