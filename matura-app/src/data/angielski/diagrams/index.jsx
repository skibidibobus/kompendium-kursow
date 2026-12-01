import { SvgDefs } from '../../fizyka/diagrams/svgPrimitives';

/**
 * Vector SVG diagrams for Matura Rozszerzona z Języka Angielskiego (CKE Formuła 2023).
 * Uses theme CSS variables so every diagram adapts cleanly to dark (Focus) and light (Papier) modes.
 */
export const ANGIELSKI_DIAGRAMS = {
  'svg-eng-tenses-timeline': () => (
    <svg viewBox="0 0 700 320" className="svg-diagram" xmlns="http://www.w3.org/2000/svg">
      <SvgDefs idPrefix="eng1" />
      <rect x="8" y="8" width="684" height="304" rx="12" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="350" y="34" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
        Oś 12 Czasów Angielskich (Aspekt × Czas)
      </text>

      {/* Main horizontal axis */}
      <line x1="60" y1="82" x2="640" y2="82" stroke="var(--accent)" strokeWidth="2.5" markerEnd="url(#eng1-arr-a)" />
      <line x1="250" y1="62" x2="250" y2="296" stroke="var(--border)" strokeDasharray="4 4" />
      <line x1="460" y1="62" x2="460" y2="296" stroke="var(--border)" strokeDasharray="4 4" />

      {/* Time markers */}
      <circle cx="155" cy="82" r="6" fill="var(--text-muted)" />
      <circle cx="355" cy="82" r="7" fill="var(--accent)" />
      <circle cx="555" cy="82" r="6" fill="var(--success)" />

      <text x="155" y="62" textAnchor="middle" fill="var(--text)" fontSize="13" fontWeight="700">PAST</text>
      <text x="355" y="62" textAnchor="middle" fill="var(--accent)" fontSize="13" fontWeight="700">PRESENT (NOW)</text>
      <text x="555" y="62" textAnchor="middle" fill="var(--success)" fontSize="13" fontWeight="700">FUTURE</text>

      {/* 4 Aspects rows */}
      <g fontSize="11.5" fill="var(--text)">
        {/* Simple */}
        <rect x="20" y="102" width="660" height="42" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="34" y="127" fontWeight="700" fill="var(--accent)">SIMPLE</text>
        <text x="155" y="121" textAnchor="middle" fontWeight="600">Past Simple</text>
        <text x="155" y="136" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">did / V2 (zakończone)</text>
        <text x="355" y="121" textAnchor="middle" fontWeight="600">Present Simple</text>
        <text x="355" y="136" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">do/does (nawyk, fakt)</text>
        <text x="555" y="121" textAnchor="middle" fontWeight="600">Future Simple</text>
        <text x="555" y="136" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">will + V1 (decyzja, fakt)</text>

        {/* Continuous */}
        <rect x="20" y="150" width="660" height="42" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="34" y="175" fontWeight="700" fill="var(--accent)">CONT.</text>
        <text x="155" y="169" textAnchor="middle" fontWeight="600">Past Continuous</text>
        <text x="155" y="184" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">was/were + -ing (tło)</text>
        <text x="355" y="169" textAnchor="middle" fontWeight="600">Present Continuous</text>
        <text x="355" y="184" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">am/is/are + -ing (teraz/plan)</text>
        <text x="555" y="169" textAnchor="middle" fontWeight="600">Future Continuous</text>
        <text x="555" y="184" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">will be + -ing (w trakcie)</text>

        {/* Perfect */}
        <rect x="20" y="198" width="660" height="42" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="34" y="223" fontWeight="700" fill="var(--accent)">PERFECT</text>
        <text x="155" y="217" textAnchor="middle" fontWeight="600">Past Perfect</text>
        <text x="155" y="232" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">had + V3 (zaprzeszły)</text>
        <text x="355" y="217" textAnchor="middle" fontWeight="600">Present Perfect</text>
        <text x="355" y="232" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">have/has + V3 (skutek teraz)</text>
        <text x="555" y="217" textAnchor="middle" fontWeight="600">Future Perfect</text>
        <text x="555" y="232" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">will have + V3 (przed punktem)</text>

        {/* Perfect Continuous */}
        <rect x="20" y="246" width="660" height="46" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
        <text x="34" y="267" fontWeight="700" fill="var(--accent)">PERF.</text>
        <text x="34" y="281" fontWeight="700" fill="var(--accent)">CONT.</text>
        <text x="155" y="266" textAnchor="middle" fontWeight="600">Past Perf. Cont.</text>
        <text x="155" y="281" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">had been + -ing (czas trwania)</text>
        <text x="355" y="266" textAnchor="middle" fontWeight="600">Present Perf. Cont.</text>
        <text x="355" y="281" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">have/has been + -ing (od...do dziś)</text>
        <text x="555" y="266" textAnchor="middle" fontWeight="600">Future Perf. Cont.</text>
        <text x="555" y="281" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">will have been + -ing (by then)</text>
      </g>
    </svg>
  ),

  'svg-eng-conditionals-map': () => (
    <svg viewBox="0 0 700 330" className="svg-diagram" xmlns="http://www.w3.org/2000/svg">
      <SvgDefs idPrefix="eng2" />
      <rect x="8" y="8" width="684" height="314" rx="12" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="350" y="34" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
        Mapa Trybów Warunkowych CKE PR (0, I, II, III, Mixed + Inwersja)
      </text>

      {[
        { y: 52, tag: '0', cond: 'If + Present Simple', res: 'Present Simple', note: 'Prawa natury, zawsze prawdziwe', col: 'var(--text-muted)' },
        { y: 102, tag: 'I', cond: 'If + Present Simple', res: 'will / modal + V1', note: 'Realna przyszłość • Inwersja: Should + S + V1', col: 'var(--success)' },
        { y: 152, tag: 'II', cond: 'If + Past Simple (were)', res: 'would / could + V1', note: 'Nierealna teraźniejszość • Inwersja: Were + S + to V1', col: 'var(--accent)' },
        { y: 202, tag: 'III', cond: 'If + Past Perfect', res: 'would have + V3', note: 'Nierealna przeszłość • Inwersja: Had + S + V3', col: 'var(--warning)' },
        { y: 252, tag: 'MIX', cond: 'If + Past Perfect (III)', res: 'would + V1 (II) + now', note: 'Przeszły warunek → skutek teraz (lub odwrotnie)', col: 'var(--accent)' },
      ].map((row) => (
        <g key={row.tag}>
          <rect x="22" y={row.y} width="46" height="40" rx="8" fill="var(--bg-elevated)" stroke={row.col} strokeWidth="1.8" />
          <text x="45" y={row.y + 25} textAnchor="middle" fill={row.col} fontSize="13" fontWeight="700">{row.tag}</text>

          <rect x="78" y={row.y} width="195" height="40" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="175" y={row.y + 24} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="600">{row.cond}</text>

          <line x1="276" y1={row.y + 20} x2="306" y2={row.y + 20} stroke="var(--accent)" strokeWidth="2" markerEnd="url(#eng2-arr-a)" />

          <rect x="312" y={row.y} width="180" height="40" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="402" y={row.y + 24} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="600">{row.res}</text>

          <text x="504" y={row.y + 24} fill="var(--text-muted)" fontSize="10.5">{row.note}</text>
        </g>
      ))}

      <text x="350" y="310" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
        Zamienniki „if”: unless (= if not), provided (that), as long as, on condition that, suppose, in case.
      </text>
    </svg>
  ),

  'svg-eng-passive-causative': () => (
    <svg viewBox="0 0 700 300" className="svg-diagram" xmlns="http://www.w3.org/2000/svg">
      <SvgDefs idPrefix="eng3" />
      <rect x="8" y="8" width="684" height="284" rx="12" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="350" y="34" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
        Strona Bierna, Konstrukcje Bez­osobowe i Causative (PR)
      </text>

      {/* Left box: Impersonal Passive */}
      <rect x="22" y="54" width="318" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
      <text x="181" y="78" textAnchor="middle" fill="var(--accent)" fontSize="12.5" fontWeight="700">
        Impersonal Passive (CKE Transformacje)
      </text>
      <text x="38" y="102" fill="var(--text-muted)" fontSize="11">Active: People say that he stole the money.</text>
      <line x1="181" y1="112" x2="181" y2="132" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#eng3-arr-a)" />
      <rect x="36" y="138" width="290" height="44" rx="7" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="181" y="156" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="600">
        1) It is said that he stole...
      </text>
      <text x="181" y="173" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">
        It + be + V3 + that-clause
      </text>
      <rect x="36" y="192" width="290" height="46" rx="7" fill="var(--bg-card)" stroke="var(--success)" />
      <text x="181" y="211" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">
        2) He is said TO HAVE STOLEN...
      </text>
      <text x="181" y="228" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">
        czynność wcześniejsza = to have + V3!
      </text>

      {/* Right box: Causative */}
      <rect x="360" y="54" width="318" height="196" rx="10" fill="var(--bg-elevated)" stroke="var(--success)" strokeWidth="1.5" />
      <text x="519" y="78" textAnchor="middle" fill="var(--success)" fontSize="12.5" fontWeight="700">
        Causative: Have / Get Something Done
      </text>
      <text x="376" y="102" fill="var(--text-muted)" fontSize="11">Usługa / zlecenie / nieszczęśliwy wypadek</text>
      <rect x="374" y="116" width="290" height="42" rx="7" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="519" y="135" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
        S + have / get + OBJECT + V3
      </text>
      <text x="519" y="150" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">
        I had my car repaired. (zlecenie)
      </text>
      <rect x="374" y="168" width="290" height="34" rx="7" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="519" y="189" textAnchor="middle" fill="var(--text)" fontSize="11">
        make sb DO sth → sb be made TO DO sth
      </text>
      <rect x="374" y="208" width="290" height="34" rx="7" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="519" y="229" textAnchor="middle" fill="var(--text)" fontSize="11">
        get sb TO DO sth vs have sb DO sth
      </text>

      <text x="350" y="276" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
        Uwaga CKE: „need + -ing” = „need to be + V3” (The roof needs repairing = needs to be repaired).
      </text>
    </svg>
  ),

  'svg-eng-reported-backshift': () => (
    <svg viewBox="0 0 700 300" className="svg-diagram" xmlns="http://www.w3.org/2000/svg">
      <SvgDefs idPrefix="eng4" />
      <rect x="8" y="8" width="684" height="284" rx="12" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="350" y="34" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
        Mowa Zależna (Reported Speech) — Reguła Cofnięcia Czasów (Backshift)
      </text>

      {[
        { y: 54, left: 'Present Simple (work)', right: 'Past Simple (worked)' },
        { y: 94, left: 'Present Continuous (am working)', right: 'Past Continuous (was working)' },
        { y: 134, left: 'Past Simple / Present Perfect', right: 'Past Perfect (had worked)' },
        { y: 174, left: 'will / can / may / must', right: 'would / could / might / had to' },
        { y: 214, left: 'now / today / tomorrow / here', right: 'then / that day / the next day / there' },
      ].map((r, i) => (
        <g key={i}>
          <rect x="32" y={r.y} width="265" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--border)" />
          <text x="164" y={r.y + 20} textAnchor="middle" fill="var(--text)" fontSize="11.5">{r.left}</text>
          <line x1="304" y1={r.y + 16} x2="388" y2={r.y + 16} stroke="var(--accent)" strokeWidth="2" markerEnd="url(#eng4-arr-a)" />
          <rect x="396" y={r.y} width="272" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--accent)" />
          <text x="532" y={r.y + 20} textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="600">{r.right}</text>
        </g>
      ))}

      <text x="350" y="274" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
        Pytania w Reported Speech mają szyk twierdzący (bez do/does/did): He asked where I lived (NIE: where did I live).
      </text>
    </svg>
  ),

  'svg-eng-inversion-cleft': () => (
    <svg viewBox="0 0 700 290" className="svg-diagram" xmlns="http://www.w3.org/2000/svg">
      <SvgDefs idPrefix="eng5" />
      <rect x="8" y="8" width="684" height="274" rx="12" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="350" y="34" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
        Inwersja Stylistyczna i Zdania Rozszczepione (Cleft Sentences — C1)
      </text>

      {/* Formula bar */}
      <rect x="26" y="54" width="210" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="131" y="75" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">Przysłówek przeczący</text>
      <text x="131" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Never / Seldom / Not only</text>

      <text x="249" y="82" textAnchor="middle" fill="var(--text)" fontSize="16" fontWeight="700">+</text>

      <rect x="262" y="54" width="165" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--success)" strokeWidth="1.6" />
      <text x="344" y="75" textAnchor="middle" fill="var(--success)" fontSize="11.5" fontWeight="700">Czasownik posiłkowy</text>
      <text x="344" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">did / have / had / is / can</text>

      <text x="440" y="82" textAnchor="middle" fill="var(--text)" fontSize="16" fontWeight="700">+</text>

      <rect x="453" y="54" width="221" height="48" rx="8" fill="var(--bg-elevated)" stroke="var(--border)" strokeWidth="1.6" />
      <text x="563" y="75" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">Podmiot + Czasownik główny</text>
      <text x="563" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">have I seen / did she realize</text>

      {/* Delayed inversion warning */}
      <rect x="26" y="118" width="648" height="68" rx="9" fill="var(--bg-elevated)" stroke="var(--warning)" />
      <text x="42" y="140" fill="var(--warning)" fontSize="12" fontWeight="700">
        PUŁAPKA CKE: Inwersja w 2. części zdania (Only after / Only when / Not until)
      </text>
      <text x="42" y="160" fill="var(--text)" fontSize="11.5">
        Only after he had left [bez inwersji!] DID I REALISE [tu inwersja!] what had happened.
      </text>
      <text x="42" y="177" fill="var(--text-muted)" fontSize="10.5">
        Pary czasowe: No sooner ... THAN ... (had he arrived than...) | Hardly / Scarcely ... WHEN ...
      </text>

      {/* Cleft sentences */}
      <rect x="26" y="198" width="316" height="66" rx="9" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="42" y="220" fill="var(--accent)" fontSize="12" fontWeight="700">It-Cleft (wyróżnienie elementu)</text>
      <text x="42" y="239" fill="var(--text)" fontSize="11">It was Tom who broke the window.</text>
      <text x="42" y="254" fill="var(--text-muted)" fontSize="10.5">It + be + X + that/who + reszta zdania</text>

      <rect x="358" y="198" width="316" height="66" rx="9" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="374" y="220" fill="var(--success)" fontSize="12" fontWeight="700">Wh-Cleft (What-clause)</text>
      <text x="374" y="239" fill="var(--text)" fontSize="11">What I need is a good rest.</text>
      <text x="374" y="254" fill="var(--text-muted)" fontSize="10.5">What + S + V + is/was + wyróżniony element</text>
    </svg>
  ),

  'svg-eng-word-formation': () => (
    <svg viewBox="0 0 700 300" className="svg-diagram" xmlns="http://www.w3.org/2000/svg">
      <SvgDefs idPrefix="eng6" />
      <rect x="8" y="8" width="684" height="284" rx="12" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="350" y="34" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
        Algorytm Słowotwórstwa CKE (Word Formation) — 4 Kroki Analizy Luki
      </text>

      {/* Center root */}
      <rect x="275" y="122" width="150" height="54" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
      <text x="350" y="146" textAnchor="middle" fill="var(--accent)" fontSize="13" fontWeight="700">RDZEŃ (BASE WORD)</text>
      <text x="350" y="164" textAnchor="middle" fill="var(--text)" fontSize="11">np. RELY /SUCCEED</text>

      {/* 4 branches */}
      <rect x="24" y="54" width="218" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="133" y="75" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">1. Jaka część mowy?</text>
      <text x="133" y="93" textAnchor="middle" fill="var(--text)" fontSize="10.5">Przedimek/przyimek → Rzeczownik</text>
      <text x="133" y="110" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">-tion, -ment, -ness, -ity, -ance</text>

      <rect x="458" y="54" width="218" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="567" y="75" textAnchor="middle" fill="var(--success)" fontSize="11.5" fontWeight="700">2. Liczba mnoga lub osoba?</text>
      <text x="567" y="93" textAnchor="middle" fill="var(--text)" fontSize="10.5">Sprawdź podmiot i orzeczenie!</text>
      <text x="567" y="110" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">-s/-es, -er/-or/-ist/-ant</text>

      <rect x="24" y="182" width="218" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="133" y="203" textAnchor="middle" fill="var(--warning)" fontSize="11.5" fontWeight="700">3. Przeczenie (Negacja)?</text>
      <text x="133" y="221" textAnchor="middle" fill="var(--text)" fontSize="10.5">Kontrast: however / despite / too</text>
      <text x="133" y="238" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">un-, in-, im-, il-, ir-, dis-, mis-, -less</text>

      <rect x="458" y="182" width="218" height="72" rx="9" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="567" y="203" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">4. Przymiotnik czy Przysłówek?</text>
      <text x="567" y="221" textAnchor="middle" fill="var(--text)" fontSize="10.5">Opis czasownika/przymiotnika → -ly</text>
      <text x="567" y="238" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">-able, -ive, -ous, -ful + -ly / -ally</text>

      <line x1="242" y1="100" x2="275" y2="134" stroke="var(--accent)" strokeWidth="1.5" />
      <line x1="458" y1="100" x2="425" y2="134" stroke="var(--success)" strokeWidth="1.5" />
      <line x1="242" y1="210" x2="275" y2="164" stroke="var(--warning)" strokeWidth="1.5" />
      <line x1="458" y1="210" x2="425" y2="164" stroke="var(--accent)" strokeWidth="1.5" />

      <text x="350" y="278" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
        Przykłady CKE: rely → UNRELIABLE, succeed → SUCCESSFULLY, wide → WIDEN, high → HEIGHT, deep → DEPTH.
      </text>
    </svg>
  ),

  'svg-eng-essay-structure': () => (
    <svg viewBox="0 0 700 310" className="svg-diagram" xmlns="http://www.w3.org/2000/svg">
      <SvgDefs idPrefix="eng7" />
      <rect x="8" y="8" width="684" height="294" rx="12" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="350" y="34" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
        Architektura Rozprawki CKE PR (200–250 słów • 13 pkt = 5+2+3+3)
      </text>

      {[
        { x: 22, w: 152, title: '1. WSTĘP', sub: '~35–45 słów', lines: ['Hook / tło tematu', 'Parafraza polecenia', 'Teza (neutralna lub opinia)'], col: 'var(--accent)' },
        { x: 186, w: 156, title: '2. ROZWINIĘCIE A', sub: '~65–75 słów', lines: ['Topic sentence (Teza 1)', 'Rozwinięcie + przyczyna', 'Przykład / skutek'], col: 'var(--success)' },
        { x: 354, w: 156, title: '3. ROZWINIĘCIE B', sub: '~65–75 słów', lines: ['Topic sentence (Teza 2 / Kontr)', 'Rozwinięcie / Refutacja', 'Konkretny przykład'], col: 'var(--warning)' },
        { x: 522, w: 156, title: '4. ZAKOŃCZENIE', sub: '~35–45 słów', lines: ['Sygnalizator (In conclusion)', 'Podsumowanie 2 stron', 'Własna opinia / konkluzja'], col: 'var(--accent)' },
      ].map((p, idx) => (
        <g key={p.title}>
          <rect x={p.x} y="54" width={p.w} height="162" rx="10" fill="var(--bg-elevated)" stroke={p.col} strokeWidth="1.6" />
          <text x={p.x + p.w / 2} y="76" textAnchor="middle" fill={p.col} fontSize="11.5" fontWeight="700">{p.title}</text>
          <text x={p.x + p.w / 2} y="93" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">{p.sub}</text>
          <line x1={p.x + 12} y1="104" x2={p.x + p.w - 12} y2="104" stroke="var(--border)" />
          {p.lines.map((ln, lIdx) => (
            <text key={lIdx} x={p.x + 10} y={128 + lIdx * 28} fill="var(--text)" fontSize="10.5">• {ln}</text>
          ))}
          {idx < 3 && (
            <line x1={p.x + p.w} y1="135" x2={p.x + p.w + 12} y2="135" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#eng7-arr-a)" />
          )}
        </g>
      ))}

      {/* Scoring bar */}
      <rect x="22" y="232" width="656" height="54" rx="9" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="350" y="253" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">
        Kryteria Oceniania CKE Formuła 2023 (13 pkt):
      </text>
      <text x="350" y="273" textAnchor="middle" fill="var(--text-muted)" fontSize="11">
        Zgodność z poleceniem (0–5 pkt) • Spójność i logika (0–2 pkt) • Zakres środków językowych (0–3 pkt) • Poprawność językowa (0–3 pkt)
      </text>
    </svg>
  ),

  'svg-eng-article-letter-structure': () => (
    <svg viewBox="0 0 700 300" className="svg-diagram" xmlns="http://www.w3.org/2000/svg">
      <SvgDefs idPrefix="eng8" />
      <rect x="8" y="8" width="684" height="284" rx="12" fill="var(--bg-card)" stroke="var(--border)" />
      <text x="350" y="34" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">
        Artykuł Publicystyczny vs List Formalny (CKE PR)
      </text>

      {/* Article */}
      <rect x="24" y="54" width="316" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="182" y="78" textAnchor="middle" fill="var(--accent)" fontSize="12.5" fontWeight="700">ARTYKUŁ (Article)</text>
      <text x="40" y="102" fill="var(--text)" fontSize="11">1. Chwytliwy TYTUŁ (obowiązkowy!)</text>
      <text x="40" y="126" fill="var(--text)" fontSize="11">2. Lead: pytanie retoryczne / anegdota / statystyka</text>
      <text x="40" y="150" fill="var(--text)" fontSize="11">3. Rozwinięcie 1 + 2: opis zjawiska, opinie, przykłady</text>
      <text x="40" y="174" fill="var(--text)" fontSize="11">4. Zakończenie: puenta / wezwanie do refleksji</text>
      <line x1="40" y1="192" x2="324" y2="192" stroke="var(--border)" />
      <text x="40" y="214" fill="var(--success)" fontSize="11" fontWeight="600">Rejestr: półformalny / dziennikarski, żywy</text>
      <text x="40" y="234" fill="var(--text-muted)" fontSize="10.5">Zwroty do czytelnika („Have you ever wondered...?”),</text>
      <text x="40" y="250" fill="var(--text-muted)" fontSize="10.5">idiomy, barwne przymiotniki, BEZ „Yours faithfully”!</text>

      {/* Formal Letter */}
      <rect x="360" y="54" width="316" height="218" rx="10" fill="var(--bg-elevated)" stroke="var(--success)" strokeWidth="1.6" />
      <text x="518" y="78" textAnchor="middle" fill="var(--success)" fontSize="12.5" fontWeight="700">LIST FORMALNY (Formal Letter)</text>
      <text x="376" y="102" fill="var(--text)" fontSize="11">1. Zwrot grzecznościowy: Dear Sir/Madam / Dear Editor</text>
      <text x="376" y="126" fill="var(--text)" fontSize="11">2. Cel listu w 1. zdaniu: I am writing to express...</text>
      <text x="376" y="150" fill="var(--text)" fontSize="11">3. Akapity argumentacji (oba elementy polecenia)</text>
      <text x="376" y="174" fill="var(--text)" fontSize="11">4. Oczekiwanie reakcji + Yours faithfully / sincerely</text>
      <line x1="376" y1="192" x2="660" y2="192" stroke="var(--border)" />
      <text x="376" y="214" fill="var(--warning)" fontSize="11" fontWeight="600">Rejestr: ściśle formalny (C1)</text>
      <text x="376" y="234" fill="var(--text-muted)" fontSize="10.5">ZERO skrótów (don’t → do not), brak potocyzmów,</text>
      <text x="376" y="250" fill="var(--text-muted)" fontSize="10.5">strona bierna, inwersja i formalne spójniki.</text>
    </svg>
  ),
};
