// Minimalistyczne, responsywne infografiki redakcyjne dla 45-minutowej prezentacji OWoW.
// Zasada: tekst w czystym HTML (nigdy się nie ucina ani nie wychodzi poza ramki),
// a wektorowe SVG wyłącznie tam, gdzie geometria i schemat realnie pomagają zrozumieć mechanizm.
// Paleta: monochromatyczna (zmienne motywu) + jeden spokojny akcent (var(--accent)).

function DiagramCaption({ label, children }) {
  return (
    <div className="owow-d-caption">
      {label && <span className="owow-d-caption-label">{label}</span>}
      <span>{children}</span>
    </div>
  );
}

// 1. Anatomia EGZAMINATORA I etapu
function DiagramEgzaminator() {
  const rows = [
    { letter: 'A', checked: true, verdict: 'Prawda' },
    { letter: 'B', checked: false, verdict: 'Fałsz' },
    { letter: 'C', checked: true, verdict: 'Prawda' },
    { letter: 'D', checked: false, verdict: 'Fałsz' },
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="Anatomia I etapu OWoW w module EGZAMINATOR">
      <div className="owow-d-kpi-grid">
        <div className="owow-d-kpi">
          <div className="owow-d-kpi-val">20 / 20 min</div>
          <div className="owow-d-kpi-sub">śr. 60 s na pytanie</div>
        </div>
        <div className="owow-d-kpi is-accent">
          <div className="owow-d-kpi-val">0 lub 1 pkt</div>
          <div className="owow-d-kpi-sub">1–4 poprawne · brak częściowych</div>
        </div>
        <div className="owow-d-kpi">
          <div className="owow-d-kpi-val">TOP 3</div>
          <div className="owow-d-kpi-sub">przy remisie decyduje czas</div>
        </div>
      </div>

      <div className="owow-d-split">
        <div className="owow-d-panel">
          <div className="owow-d-eyebrow">OCENA KAŻDEJ OPCJI OSOBNO</div>
          <div className="owow-d-check-list">
            {rows.map((r) => (
              <div key={r.letter} className={`owow-d-check-row ${r.checked ? 'is-on' : ''}`}>
                <span className="owow-d-box" aria-hidden="true">{r.checked ? '✓' : ''}</span>
                <span className="owow-d-letter">{r.letter}.</span>
                <span className="owow-d-check-text">{r.verdict}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="owow-d-panel">
          <div className="owow-d-eyebrow">PRZYBLIŻONY ROZKŁAD 20 PYTAŃ</div>
          <div className="owow-d-bar-stack">
            <div className="owow-d-bar-item">
              <div className="owow-d-bar-meta">
                <span>Prawo PWP i Regulamin</span>
                <strong>11–12 pkt</strong>
              </div>
              <div className="owow-d-bar-track">
                <div className="owow-d-bar-fill is-accent" style={{ width: '58%' }} />
              </div>
            </div>
            <div className="owow-d-bar-item">
              <div className="owow-d-bar-meta">
                <span>Historia (B. Orłowski)</span>
                <strong>8–9 pkt</strong>
              </div>
              <div className="owow-d-bar-track">
                <div className="owow-d-bar-fill" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
          <div className="owow-d-subtle-note">
            Cel warsztatu 80/20: <strong>12–16 / 20 pkt</strong>
          </div>
        </div>
      </div>

      {/* Minimal SVG one-way flow indicator */}
      <div className="owow-d-flow-strip">
        <svg className="owow-d-mini-svg" viewBox="0 0 420 34" role="img" aria-label="Tryb sekwencyjny bez cofania">
          <title>Przepływ pytań w jedną stronę bez możliwości cofania</title>
          <line x1="20" y1="17" x2="386" y2="17" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" />
          <polygon points="386,12 398,17 386,22" fill="var(--accent)" />
          <circle cx="55" cy="17" r="6" fill="currentColor" fillOpacity="0.35" />
          <circle cx="155" cy="17" r="6" fill="currentColor" fillOpacity="0.35" />
          <circle cx="255" cy="17" r="8" fill="var(--accent)" />
          <circle cx="345" cy="17" r="6" fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" />
        </svg>
        <div className="owow-d-flow-labels">
          <span>Pyt. 1 (zamknięte)</span>
          <span>Pyt. 2 (zamknięte)</span>
          <strong className="is-accent-text">Pyt. 3 (bieżące)</strong>
          <span>Brak powrotu wstecz</span>
        </div>
      </div>
    </div>
  );
}

// 2. 6 przedmiotów PWP — 3 tytuły + czasy ochrony (czysty wykres HTML, zero przycinania!)
function DiagramPwpSixRights() {
  const rows = [
    { name: 'Wynalazek', title: 'Patent', duration: '20 lat (+5 SPC)', pct: 68, note: 'od zgłoszenia', accent: true },
    { name: 'Wzór użytkowy', title: 'Prawo ochronne', duration: '10 lat', pct: 36, note: 'od zgłoszenia' },
    { name: 'Znak towarowy', title: 'Prawo ochronne', duration: '10 lat × ∞', pct: 86, note: 'odnawiane · 5 l. nieuż.' },
    { name: 'Wzór przemysłowy', title: 'Prawo z rejestracji', duration: '25 lat (5×5)', pct: 82, note: 'do 10 odmian w podaniu' },
    { name: 'Topografia IC *', title: 'Prawo z rejestracji', duration: '10 lat *', pct: 36, note: 'od końca roku kal.', accent: true },
    { name: 'Ozn. geograficzne', title: 'Prawo z rejestracji', duration: 'Bezterminowo', pct: 100, note: 'od wpisu do rejestru' },
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="6 przedmiotów własności przemysłowej, 3 tytuły i czasy ochrony">
      <div className="owow-d-legend-row">
        <span><strong>1 tytuł:</strong> Patent (tylko wynalazek)</span>
        <span><strong>2 tytuły:</strong> Prawo ochronne</span>
        <span><strong>3 tytuły:</strong> Prawo z rejestracji</span>
      </div>

      <div className="owow-d-chart">
        {rows.map((r) => (
          <div key={r.name} className={`owow-d-chart-row ${r.accent ? 'is-featured' : ''}`}>
            <div className="owow-d-chart-name">
              <strong>{r.name}</strong>
              <span>{r.title}</span>
            </div>
            <div className="owow-d-chart-bar-col">
              <div className="owow-d-bar-track is-tall">
                <div
                  className={`owow-d-bar-fill ${r.accent ? 'is-accent' : ''}`}
                  style={{ width: `${r.pct}%` }}
                />
              </div>
              <div className="owow-d-chart-meta">
                <strong>{r.duration}</strong>
                <span>{r.note}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Minimal visual scale indicator */}
      <svg className="owow-d-hairline-svg" viewBox="0 0 400 10" role="img" aria-label="Skala porównawcza czasu trwania ochrony">
        <title>Skala porównawcza czasu trwania sześciu praw własności przemysłowej</title>
        <line x1="0" y1="5" x2="400" y2="5" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
        <line x1="0" y1="5" x2="120" y2="5" stroke="var(--accent)" strokeWidth="2" />
      </svg>

      <DiagramCaption label="* Pułapka daty">
        Topografię (10 lat) liczymy od <strong>końca roku kalendarzowego</strong> wprowadzenia do obrotu lub zgłoszenia — nie od samej daty zgłoszenia.
      </DiagramCaption>
    </div>
  );
}

// 3. Projekty wynalazcze (5) vs Przedmioty PWP (6) + Własność pracownicza
function DiagramProjectsOwnership() {
  return (
    <div className="owow-d-wrap" role="region" aria-label="5 projektów wynalazczych oraz własność wynalazku pracowniczego">
      <div className="owow-d-split">
        <div className="owow-d-panel is-accent-border">
          <div className="owow-d-eyebrow">5 PROJEKTÓW WYNALAZCZYCH (ART. 3 PKT 6)</div>
          <ol className="owow-d-clean-list">
            <li>Wynalazek</li>
            <li>Wzór użytkowy</li>
            <li>Wzór przemysłowy</li>
            <li>Topografia układu scalonego</li>
            <li><strong>Projekt racjonalizatorski</strong> (nowy w firmie, bez UPRP)</li>
          </ol>
        </div>

        <div className="owow-d-panel">
          <div className="owow-d-eyebrow">POZA PROJEKTAMI (OZNACZENIA)</div>
          <ul className="owow-d-cross-list">
            <li><span className="owow-d-mark-no">✗</span> Znak towarowy (marka w handlu)</li>
            <li><span className="owow-d-mark-no">✗</span> Oznaczenie geograficzne (region)</li>
          </ul>
          <div className="owow-d-subtle-note">
            Oba są przedmiotami PWP, ale nie są rozwiązaniami technicznymi ani konstrukcyjnymi.
          </div>
        </div>
      </div>

      <div className="owow-d-panel">
        <div className="owow-d-eyebrow">WYNALAZEK PRACOWNICZY — PODZIAŁ PRAW (ART. 8, 11, 22)</div>
        <div className="owow-d-owner-flow">
          <div className="owow-d-owner-node">
            <strong>Twórca (pracownik)</strong>
            <span>Tworzy w ramach obowiązków z etatu / umowy</span>
          </div>

          <svg className="owow-d-branch-svg" viewBox="0 0 64 76" role="img" aria-label="Podział praw między pracodawcę a twórcę">
            <title>Rozdział prawa do patentu i praw osobistych twórcy</title>
            <path d="M4 38 H28 V18 H58" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
            <path d="M28 38 V58 H58" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" />
            <polygon points="56,14 63,18 56,22" fill="var(--accent)" />
            <polygon points="56,54 63,58 56,62" fill="currentColor" fillOpacity="0.55" />
          </svg>

          <div className="owow-d-owner-targets">
            <div className="owow-d-owner-box is-accent-border">
              <strong>Pracodawca / zamawiający</strong>
              <span>Prawo majątkowe do uzyskania patentu (chyba że umowa inaczej)</span>
            </div>
            <div className="owow-d-owner-box">
              <strong>Zawsze Twórca</strong>
              <span>Niezbywalne prawo do nazwiska w rejestrze + wynagrodzenie</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. 3 bramy patentowe + Art. 28/29
function DiagramPatentGates() {
  const gates = [
    { num: '01', title: 'Nowość', desc: 'Światowa — brak w stanie techniki przed datą pierwszeństwa.' },
    { num: '02', title: 'Poziom wynalazczy', desc: 'Nieoczywiste dla znawcy dziedziny (nie laika).' },
    { num: '03', title: 'Przem. stosowanie', desc: 'Powtarzalne wytwarzanie lub używanie w technice.' },
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="3 przesłanki zdolności patentowej i wyłączenia Art. 28 i 29">
      <div className="owow-d-eyebrow">3 BRAMY ŁĄCZNIE (ART. 24 PWP)</div>
      <div className="owow-d-gates">
        {gates.map((g, idx) => (
          <div key={g.num} className="owow-d-gate-item">
            <div className="owow-d-gate-card">
              <span className="owow-d-step-num">{g.num}</span>
              <strong>{g.title}</strong>
              <p>{g.desc}</p>
            </div>
            {idx < gates.length - 1 && (
              <svg className="owow-d-arrow-svg" viewBox="0 0 24 16" role="img" aria-label="Kolejna brama">
                <title>Przejście do kolejnej przesłanki patentowej</title>
                <line x1="2" y1="8" x2="17" y2="8" stroke="var(--accent)" strokeWidth="1.6" />
                <polygon points="15,4 22,8 15,12" fill="var(--accent)" />
              </svg>
            )}
          </div>
        ))}
      </div>

      <div className="owow-d-split">
        <div className="owow-d-panel">
          <div className="owow-d-eyebrow">✗ NIE OPATENTUJESZ (ART. 28 i 29)</div>
          <ul className="owow-d-cross-list">
            <li><span className="owow-d-mark-no">✗</span> Odkrycia, teorie, metody matematyczne</li>
            <li><span className="owow-d-mark-no">✗</span> Zasady gier, programy komputerowe „jako takie”</li>
            <li><span className="owow-d-mark-no">✗</span> Odmiany roślin i rasy zwierząt</li>
            <li><span className="owow-d-mark-no">✗</span> <strong>Sposoby leczenia i diagnostyki</strong> ludzi/zwierząt</li>
          </ul>
        </div>

        <div className="owow-d-panel is-accent-border">
          <div className="owow-d-eyebrow">✓ WYJĄTEK Z ART. 29 (PEWNIAK!)</div>
          <ul className="owow-d-cross-list">
            <li><span className="owow-d-mark-ok">✓</span> <strong>Substancje i leki</strong> (+ do 5 lat SPC)</li>
            <li><span className="owow-d-mark-ok">✓</span> <strong>Urządzenia medyczne</strong> (np. aparat USG, laser)</li>
          </ul>
          <div className="owow-d-subtle-note">
            Zapamiętaj: <strong>metoda pracy lekarza = ✗</strong>, ale sam <strong>lek lub sprzęt = ✓</strong>.
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. Oś czasu UPRP
function DiagramUprpTimeline() {
  const milestones = [
    { time: 'Dzień 0', title: 'Zgłoszenie', desc: 'Start ochrony (20 lat) i punkt odniesienia dla nowości' },
    { time: '6 mies.', title: 'Wystawa · Wygląd · Marka', desc: 'Pierwszeństwo z wystawy (Art. 15¹), wzór przem. i znak' },
    { time: '12 mies.', title: 'Technika (konw.)', desc: 'Pierwszeństwo uprzednie: wynalazek i wzór użytkowy' },
    { time: '18 mies.', title: 'Publikacja w BUP', desc: 'Zgłoszenie staje się jawne dla świata (Art. 43)' },
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="Oś czasu zgłoszenia w UPRP i dwa systemy badania">
      <div className="owow-d-panel">
        <div className="owow-d-eyebrow">OŚ CZASU OD DATY ZGŁOSZENIA (ART. 14, 15¹, 43)</div>
        <svg className="owow-d-timeline-svg" viewBox="0 0 480 24" role="img" aria-label="Oś terminów 0, 6, 12 i 18 miesięcy">
          <title>Oś kluczowych terminów w Urzędzie Patentowym RP</title>
          <line x1="24" y1="12" x2="456" y2="12" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
          <line x1="24" y1="12" x2="312" y2="12" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="24" cy="12" r="5" fill="var(--accent)" />
          <circle cx="168" cy="12" r="5" fill="var(--accent)" />
          <circle cx="312" cy="12" r="5" fill="var(--accent)" />
          <circle cx="456" cy="12" r="5" fill="currentColor" fillOpacity="0.7" />
        </svg>
        <div className="owow-d-timeline-grid">
          {milestones.map((m) => (
            <div key={m.time} className="owow-d-milestone">
              <span className="owow-d-step-num">{m.time}</span>
              <strong>{m.title}</strong>
              <p>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="owow-d-split">
        <div className="owow-d-panel is-accent-border">
          <div className="owow-d-eyebrow">SYSTEM BADAWCZY (PEŁNY)</div>
          <p className="owow-d-p"><strong>Wynalazki i wzory użytkowe.</strong> UPRP bada stan techniki i nowość przed wydaniem decyzji.</p>
        </div>
        <div className="owow-d-panel">
          <div className="owow-d-eyebrow">SYSTEM REJESTRACYJNY (SZYBKI)</div>
          <p className="owow-d-p"><strong>Wzory przemysłowe i topografie.</strong> Badanie formalne bez sprawdzania nowości z urzędu. <em>(Znaki: system sprzeciwowy 3 mies.)</em></p>
        </div>
      </div>
    </div>
  );
}

// 6. Mechanizmy patentu na co dzień
function DiagramPatentMechanisms() {
  return (
    <div className="owow-d-wrap" role="region" aria-label="Używacz uprzedni, licencje otwarta i przymusowa oraz wygaśnięcie a unieważnienie">
      <div className="owow-d-panel">
        <div className="owow-d-eyebrow">1. UŻYWACZ UPRZEDNI (ART. 71) — „BYŁEM TU PRZED PATENTEM”</div>
        <div className="owow-d-inline-steps">
          <div><strong>2024:</strong> Janek korzysta w dobrej wierze w RP</div>
          <span className="owow-d-sep">→</span>
          <div><strong>2025:</strong> Firma zgłasza taki sam patent</div>
          <span className="owow-d-sep">→</span>
          <div><strong>Skutek:</strong> Janek korzysta <strong>bezpłatnie</strong> w dotychczasowym zakresie (zbycie tylko z firmą)</div>
        </div>
      </div>

      <div className="owow-d-split">
        <div className="owow-d-panel is-accent-border">
          <div className="owow-d-eyebrow">2A. LICENCJA OTWARTA (ART. 80)</div>
          <ul className="owow-d-compact-list">
            <li>Dobrowolne oświadczenie w UPRP</li>
            <li><strong>Nieodwołalna</strong> i niezmienialna</li>
            <li>Pełna i niewyłączna</li>
            <li><strong>−50% opłat okresowych</strong></li>
          </ul>
        </div>
        <div className="owow-d-panel">
          <div className="owow-d-eyebrow">2B. LICENCJA PRZYMUSOWA (ART. 82)</div>
          <ul className="owow-d-compact-list">
            <li>Udziela UPRP: bezpieczeństwo Państwa / nadużywanie po 3 l. / patent zależny</li>
            <li><strong>Zawsze niewyłączna</strong></li>
            <li><strong>Zawsze odpłatna</strong></li>
          </ul>
        </div>
      </div>

      <div className="owow-d-panel">
        <div className="owow-d-eyebrow">3. KIERUNEK W CZASIE: WYGAŚNIĘCIE (ART. 90) vs UNIEWAŻNIENIE (ART. 89)</div>
        <svg className="owow-d-dir-svg" viewBox="0 0 480 42" role="img" aria-label="Wygaśnięcie działa na przyszłość, unieważnienie wstecz od początku">
          <title>Porównanie skutków w czasie wygaśnięcia i unieważnienia patentu</title>
          <line x1="20" y1="21" x2="220" y2="21" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="4 3" />
          <polygon points="28,16 16,21 28,26" fill="currentColor" fillOpacity="0.65" />
          <circle cx="240" cy="21" r="6" fill="var(--accent)" />
          <line x1="260" y1="21" x2="460" y2="21" stroke="var(--accent)" strokeWidth="2" />
          <polygon points="452,16 464,21 452,26" fill="var(--accent)" />
        </svg>
        <div className="owow-d-split-tight">
          <div><strong>← Unieważnienie (ex tunc):</strong> wstecz od dnia 0, jakby patent nigdy nie istniał (np. brak nowości).</div>
          <div><strong>Wygaśnięcie (ex nunc) →:</strong> na przyszłość (upływ 20 lat, brak opłaty okresowej, zrzeczenie).</div>
        </div>
      </div>
    </div>
  );
}

// 7. Wzór użytkowy vs przemysłowy + klauzula napraw + topografia
function DiagramUtilityVsDesign() {
  return (
    <div className="owow-d-wrap" role="region" aria-label="Porównanie wzoru użytkowego i przemysłowego, klauzula napraw oraz topografia IC">
      <div className="owow-d-split">
        <div className="owow-d-panel">
          <div className="owow-d-head-with-icon">
            <svg className="owow-d-icon-svg" viewBox="0 0 36 36" role="img" aria-label="Ikona mechanizmu technicznego">
              <title>Mechanizm techniczny — wzór użytkowy</title>
              <circle cx="18" cy="18" r="10" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="18" cy="18" r="3.5" fill="var(--accent)" />
            </svg>
            <div>
              <div className="owow-d-eyebrow">FUNKCJA TECHNICZNA</div>
              <strong className="owow-d-card-title">Wzór użytkowy (10 lat)</strong>
            </div>
          </div>
          <ul className="owow-d-compact-list">
            <li>Nowy i użyteczny — kształt/budowa trwałej rzeczy</li>
            <li><strong>Nie</strong> chroni sposobu/procesu ani cieczy</li>
            <li>Bez wymogu „poziomu wynalazczego”</li>
            <li>1 podanie = <strong>1 wzór</strong> (Art. 97)</li>
          </ul>
        </div>

        <div className="owow-d-panel is-accent-border">
          <div className="owow-d-head-with-icon">
            <svg className="owow-d-icon-svg" viewBox="0 0 36 36" role="img" aria-label="Ikona estetycznego kształtu">
              <title>Estetyczna postać wytworu — wzór przemysłowy</title>
              <path d="M6 26 Q14 8 28 13 Q32 16 29 26 Z" fill="none" stroke="var(--accent)" strokeWidth="2" />
            </svg>
            <div>
              <div className="owow-d-eyebrow">WYGLĄD ZEWNĘTRZNY</div>
              <strong className="owow-d-card-title">Wzór przemysłowy (25 lat)</strong>
            </div>
          </div>
          <ul className="owow-d-compact-list">
            <li>Nowy + <strong>indywidualny charakter</strong> (zorientowany użytkownik)</li>
            <li>12-miesięczna ulga w nowości</li>
            <li>Do <strong>10 odmian</strong> w jednym podaniu</li>
            <li>Okresy 5-letnie · system rejestracyjny</li>
          </ul>
        </div>
      </div>

      <div className="owow-d-split">
        <div className="owow-d-panel">
          <div className="owow-d-eyebrow">KLAUZULA NAPRAW (ART. 106¹)</div>
          <p className="owow-d-p">
            Wzór przemysłowy nie blokuje części zamiennych (np. reflektor, błotnik), jeśli służą naprawie wytworu złożonego i przywracają wygląd początkowy.
          </p>
        </div>
        <div className="owow-d-panel">
          <div className="owow-d-eyebrow">TOPOGRAFIA UKŁADU SCALONEGO (ART. 196+)</div>
          <p className="owow-d-p">
            Układ 3D półprzewodnika · <strong>10 lat od końca roku kalendarzowego</strong> · zgłoszenie do 2 lat od wprowadzenia na rynek · 1 zgłoszenie = 1 topografia.
          </p>
        </div>
      </div>
    </div>
  );
}

// 8. Znak towarowy + 4 urzędy IP
function DiagramTrademarkOffices() {
  const offices = [
    { code: 'UPRP', city: 'Warszawa', detail: 'Polska · Prezesa powołuje Premier (nadzór: min. gospodarki)' },
    { code: 'EPO', city: 'Monachium', detail: 'Patenty europejskie (Konwencja EPC — poza strukturą UE)' },
    { code: 'EUIPO', city: 'Alicante', detail: 'Unijne znaki towarowe i wzory wspólnotowe (agencja UE)' },
    { code: 'WIPO', city: 'Genewa', detail: 'Światowa Organizacja Własności Intelektualnej (ONZ / PCT)' },
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="Cykl życia znaku towarowego i cztery urzędy własności przemysłowej">
      <div className="owow-d-kpi-grid">
        <div className="owow-d-kpi">
          <div className="owow-d-kpi-val">3 mies.</div>
          <div className="owow-d-kpi-sub">sprzeciw od BUP</div>
        </div>
        <div className="owow-d-kpi">
          <div className="owow-d-kpi-val">5 lat</div>
          <div className="owow-d-kpi-sub">nieużywanie → wygaśnięcie</div>
        </div>
        <div className="owow-d-kpi is-accent">
          <div className="owow-d-kpi-val">10 lat × ∞</div>
          <div className="owow-d-kpi-sub">przedłużane bez końca</div>
        </div>
      </div>

      <div className="owow-d-eyebrow">4 URZĘDY I ICH SIEDZIBY (PEWNIAK NA I ETAPIE)</div>
      <div className="owow-d-office-grid">
        {offices.map((o) => (
          <div key={o.code} className="owow-d-office-card">
            <div className="owow-d-office-top">
              <span className="owow-d-step-num">{o.code}</span>
              <strong>{o.city}</strong>
            </div>
            <p>{o.detail}</p>
          </div>
        ))}
      </div>

      <svg className="owow-d-hairline-svg" viewBox="0 0 400 8" role="img" aria-label="Separator informacji o siedzibach">
        <title>Rozgraniczenie siedzib UPRP, PZSWiR i Komitetu Głównego OWoW</title>
        <line x1="0" y1="4" x2="400" y2="4" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
      </svg>

      <DiagramCaption label="Uwaga na miasta">
        UPRP i PZSWiR = <strong>Warszawa</strong>, ale Komitet Główny OWoW = <strong>Ostrów Wielkopolski</strong>. Przedawnienie roszczeń (Art. 289): 3 lata (maks. 5 lat).
      </DiagramCaption>
    </div>
  );
}

// 9. Orłowski cz. 1 — 6 Pierwszych w Dziejach + Heron
function DiagramOrlowskiAntiquity() {
  const firsts = [
    { num: '01', label: 'Najdłużej używane', title: 'Pięściak', note: 'Uniwersalne narzędzie pradziejów' },
    { num: '02', label: '1. maszyna', title: 'Łuk', note: 'Magazynuje energię → czas → sztuka' },
    { num: '03', label: '1. siła przyrody', title: 'Żagiel (Egipt)', note: 'Wiatr w transporcie · Nil = geometria' },
    { num: '04', label: '1. masz. produkcyjna', title: 'Koło garncarskie', note: 'Sumerowie · też brąz i cegła palona' },
    { num: '05', label: '1. materiał sztuczny', title: 'Szkło (Fenicja)', note: 'Dmuchanie szkła + alfabet fenicki' },
    { num: '06', label: 'Metal demokratyczny', title: 'Żelazo (Armenia)', note: 'Pospolite rudy (tańsze), ale rdzewieje' },
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="6 pierwszych wynalazków w dziejach wg B. Orłowskiego">
      <div className="owow-d-eyebrow">„6 PIERWSZYCH W DZIEJACH” (ROZDZ. I–VIII)</div>
      <div className="owow-d-six-grid">
        {firsts.map((f) => (
          <div key={f.num} className="owow-d-index-card">
            <div className="owow-d-index-top">
              <span className="owow-d-step-num">{f.num}</span>
              <span className="owow-d-index-tag">{f.label}</span>
            </div>
            <strong>{f.title}</strong>
            <p>{f.note}</p>
          </div>
        ))}
      </div>

      <div className="owow-d-panel is-accent-border">
        <div className="owow-d-eyebrow">DLACZEGO KULA PAROWA HERONA (I W. N.E.) NIE DAŁA REWOLUCJI?</div>
        <div className="owow-d-inline-steps">
          <div><strong>Wynalazek istniał</strong> (kula Herona)</div>
          <svg className="owow-d-arrow-svg" viewBox="0 0 24 16" role="img" aria-label="Bariera niewolnictwa">
            <title>Niewolnictwo jako bariera wykorzystania pary w starożytności</title>
            <line x1="2" y1="8" x2="17" y2="8" stroke="var(--accent)" strokeWidth="1.6" />
            <polygon points="15,4 22,8 15,12" fill="var(--accent)" />
          </svg>
          <div><strong>Niewolnictwo</strong> = tania siła mięśni</div>
          <span className="owow-d-sep">→</span>
          <div>Została „zabawką świątynną” (brak potrzeby gospodarczej).</div>
        </div>
      </div>
    </div>
  );
}

// 10. Orłowski cz. 2 — Szlak z Chin do Europy + 3 Mity
function DiagramOrlowskiChinaRenaissance() {
  const stages = [
    { head: 'Poza antykiem', items: ['Celtowie: mydło', 'Step: strzemię i siodło (→ feudalizm)'] },
    { head: 'Chiny', items: ['Chomąto (oparte na łopatkach)', 'Papier, druk, Pi Szeng (glina)', 'Proch, kompas, taczki Czuko Lianga'] },
    { head: 'Arabowie', items: ['Samarkanda: przekaz papieru do Hiszpanii', 'Uwaga: kompas dotarł do Europy szybciej!'] },
    { head: 'Europa', items: ['Gutenberg, wiatraki (FR/NL), zegar', 'Huygens (wahadło), Pascal, Boratyni'] },
  ];

  const myths = [
    ['Zbroja płytowa = średniowiecze', 'Odrodzenie (w średniowieczu kolczugi)'],
    ['Kopernik zbudował wodociąg we Fromborku', 'Powstał dopiero po jego śmierci'],
    ['Leonardo zmienił technikę epoki', 'Szyfrował notatki — odkryto je w XIX w.'],
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="Transfer wynalazków z Chin oraz trzy mity obalone przez B. Orłowskiego">
      <div className="owow-d-eyebrow">SZLAK TRANSFERU TECHNIKI (ROZDZ. IX–XII)</div>
      <div className="owow-d-four-grid">
        {stages.map((s) => (
          <div key={s.head} className="owow-d-panel">
            <strong className="owow-d-stage-head">{s.head}</strong>
            <ul className="owow-d-compact-list">
              {s.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <svg className="owow-d-hairline-svg" viewBox="0 0 400 8" role="img" aria-label="Separator mitów historycznych">
        <title>Trzy mity historyczne obalone przez B. Orłowskiego</title>
        <line x1="0" y1="4" x2="400" y2="4" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1" />
      </svg>

      <div className="owow-d-panel is-accent-border">
        <div className="owow-d-eyebrow">3 MITY OBALONE PRZEZ ORŁOWSKIEGO</div>
        <div className="owow-d-myth-table">
          {myths.map(([bad, good]) => (
            <div key={bad} className="owow-d-myth-row">
              <span><span className="owow-d-mark-no">✗</span> {bad}</span>
              <span><span className="owow-d-mark-ok">✓</span> <strong>{good}</strong></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 11. Orłowski cz. 3 — Pętla Rewolucji Przemysłowej + przekrój żelbetu
function DiagramIndustrialLoop() {
  const steps = [
    { n: '01', t: 'Brak lasów (Anglia)', d: 'Koniec węgla drzewnego → Darby I: wytop na koksie' },
    { n: '02', t: 'Zalane kopalnie', d: 'Głębsze szyby węgla → pompy Savery i Newcomen (PL: 1788)' },
    { n: '03', t: 'James Watt (1769–85)', d: 'Skraplacz + ruch obrotowy → fabryki z dala od rzek' },
    { n: '04', t: 'Kolej i statki', d: 'Trevithick (1804), Fulton (1807), Stephenson (1825/30)' },
    { n: '05', t: 'Stal i tworzywa', d: 'Bessemer (20 min, 1856), Parkes (1862), Nobel (1867)' },
    { n: '06', t: 'Prąd i łączność', d: 'Faraday (1831), Morse (1844), Bell (1876), Edison (1879)' },
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="Łańcuch rewolucji przemysłowej i przekrój belki żelbetowej">
      <div className="owow-d-eyebrow">ŁAŃCUCH PRZYCZYNOWY XVIII–XIX W.</div>
      <div className="owow-d-six-grid">
        {steps.map((s) => (
          <div key={s.n} className="owow-d-index-card">
            <span className="owow-d-step-num">{s.n}</span>
            <strong>{s.t}</strong>
            <p>{s.d}</p>
          </div>
        ))}
      </div>

      <div className="owow-d-panel is-accent-border">
        <div className="owow-d-eyebrow">DLACZEGO DZIAŁA ŻELBET (J. MONIER, 1867)?</div>
        <div className="owow-d-beam-row">
          <svg className="owow-d-beam-svg" viewBox="0 0 220 74" role="img" aria-label="Przekrój belki żelbetowej: ściskanie u góry, zbrojenie u dołu">
            <title>Zasada pracy belki żelbetowej — beton na ściskanie, pręty żelazne na rozciąganie</title>
            <rect x="10" y="14" width="200" height="44" rx="4" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" />
            <line x1="22" y1="24" x2="198" y2="24" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="4 4" />
            <line x1="20" y1="47" x2="200" y2="47" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
            <polygon points="106,3 114,3 110,11" fill="currentColor" fillOpacity="0.65" />
            <polygon points="20,66 10,69 20,72" fill="var(--accent)" />
            <polygon points="200,66 210,69 200,72" fill="var(--accent)" />
          </svg>
          <div className="owow-d-beam-text">
            <div><strong>Góra belki (ściskanie):</strong> beton jest bardzo wytrzymały.</div>
            <div><strong>Dół belki (rozciąganie):</strong> beton jest 10× słabszy — dlatego siły przejmują <strong>żelazne pręty</strong>.</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 12. 7 Polaków + oś XX wieku
function DiagramOrlowskiXxPolacy() {
  const poles = [
    ['1. I. Łukasiewicz', 'Lampa naftowa (1853), kopalnia Bóbrka (1854)'],
    ['2. S. Kierbedź', 'Mosty kratownicowe i kesony pneumatyczne'],
    ['3. S. Drzewiecki', 'Wyrzutnie torpedowe, okręty podwodne'],
    ['4. I. Mościcki', 'Związki azotowe z powietrza (1910), kondensatory'],
    ['5. J. Szczepanik', 'Film barwny, telektroskop („polski Edison”)'],
    ['6. S. Bryła', '1. w Europie most spawany na Słudwi (1928)'],
    ['7. J. Groszkowski i S. Ryżko', 'Polscy współtwórcy radaru i radiotechniki'],
  ];

  const timeline = [
    ['1895', 'Kino / Radio'],
    ['1903', 'Br. Wright'],
    ['1919', 'Alcock & Brown'],
    ['1942', 'Reaktor Fermiego'],
    ['1948', 'Tranzystor'],
    ['1960', 'Laser / Trieste'],
    ['1969', 'Księżyc'],
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="Siedmiu polskich wynalazców i przełomy XX wieku">
      <div className="owow-d-panel is-accent-border">
        <div className="owow-d-eyebrow">SIÓDEMKA POLSKICH WYNALAZCÓW U B. ORŁOWSKIEGO</div>
        <div className="owow-d-poles-grid">
          {poles.map(([name, desc]) => (
            <div key={name} className="owow-d-pole-item">
              <strong>{name}</strong>
              <span>{desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="owow-d-panel">
        <div className="owow-d-eyebrow">PRZEŁOMY XX WIEKU (ROZDZ. XVII–XX)</div>
        <svg className="owow-d-hairline-svg" viewBox="0 0 420 12" role="img" aria-label="Oś czasu XX wieku od 1895 do 1969">
          <title>Chronologia przełomów technicznych XX wieku</title>
          <line x1="6" y1="6" x2="414" y2="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.5" />
          {[14, 78, 144, 210, 276, 342, 406].map((x) => (
            <circle key={x} cx={x} cy="6" r="3.5" fill="var(--accent)" />
          ))}
        </svg>
        <div className="owow-d-xx-strip">
          {timeline.map(([yr, lbl]) => (
            <div key={yr} className="owow-d-xx-item">
              <strong>{yr}</strong>
              <span>{lbl}</span>
            </div>
          ))}
        </div>
        <div className="owow-d-subtle-note">
          Sputnik 1 = <strong>1957</strong> (w druku Orłowskiego z 1993 r. błąd „1956”) · Taśma Forda = 1913 · Nylon = 1937.
        </div>
      </div>
    </div>
  );
}

// 13. 10 Pułapek I etapu — czysta tabela 2-kolumnowa
function DiagramTenTraps() {
  const traps = [
    ['Znak towarowy to projekt wynalazczy', 'Nie — projekty to 5 (bez znaku i geografii)'],
    ['Patent obejmuje sposób leczenia', 'Nie — lek/sprzęt tak, metoda leczenia nie'],
    ['Licencję otwartą można wycofać', 'Nie — nieodwołalna + daje −50% opłat'],
    ['Licencja przymusowa bywa wyłączna', 'Nigdy — zawsze niewyłączna i odpłatna'],
    ['Topografia: 10 lat od zgłoszenia', 'Nie — od końca roku kalendarzowego'],
    ['Wzór użytkowy ma do 10 odmian', 'Nie — tylko wzór przemysłowy (użytkowy = 1)'],
    ['EUIPO ma siedzibę w Monachium', 'Nie — Monachium = EPO, Alicante = EUIPO'],
    ['Zbroja płytowa to średniowiecze', 'Nie — Odrodzenie (w średn. kolczugi)'],
    ['Kopernik zbudował wodociąg Frombork', 'Nie — powstał po jego śmierci'],
    ['Lindbergh 1. przeleciał Atlantyk', 'Nie — Alcock i Brown (1919, 8 lat wcześniej)'],
  ];

  return (
    <div className="owow-d-wrap" role="region" aria-label="10 najczęstszych pułapek wielokrotnego wyboru">
      <svg className="owow-d-hairline-svg" viewBox="0 0 400 6" role="img" aria-label="Zestawienie 10 pułapek testowych">
        <title>Zestawienie dziesięciu pułapek i poprawnych faktów na I etap OWoW</title>
        <line x1="0" y1="3" x2="400" y2="3" stroke="var(--accent)" strokeWidth="2" />
      </svg>
      <div className="owow-d-traps-table">
        <div className="owow-d-traps-head">
          <span>Typowa pułapka w teście</span>
          <span>Poprawna zasada</span>
        </div>
        {traps.map(([bad, good], idx) => (
          <div key={bad} className="owow-d-traps-row">
            <span><span className="owow-d-mark-no">{idx + 1}.</span> {bad}</span>
            <span><span className="owow-d-mark-ok">✓</span> {good}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function OwowPresentationDiagram({ diagramId }) {
  switch (diagramId) {
    case 'egzaminator-anatomy':
      return <DiagramEgzaminator />;
    case 'pwp-6-rights':
      return <DiagramPwpSixRights />;
    case 'pwp-projects-ownership':
      return <DiagramProjectsOwnership />;
    case 'patent-3-gates':
      return <DiagramPatentGates />;
    case 'uprp-timeline':
      return <DiagramUprpTimeline />;
    case 'patent-mechanisms':
      return <DiagramPatentMechanisms />;
    case 'utility-vs-design':
      return <DiagramUtilityVsDesign />;
    case 'trademark-and-offices':
      return <DiagramTrademarkOffices />;
    case 'orlowski-antiquity':
      return <DiagramOrlowskiAntiquity />;
    case 'orlowski-china-renaissance':
      return <DiagramOrlowskiChinaRenaissance />;
    case 'orlowski-industrial-loop':
      return <DiagramIndustrialLoop />;
    case 'orlowski-xx-polacy':
      return <DiagramOrlowskiXxPolacy />;
    case 'ten-traps':
      return <DiagramTenTraps />;
    default:
      return null;
  }
}
