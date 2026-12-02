/**
 * Vector SVG diagrams for Olimpiada Innowacji Technicznych w Telekomunikacji i Informatyce (OIT_TIF).
 * Uses theme CSS variables so every diagram adapts cleanly to Focus (dark) and Papier (light).
 */
export const OITTII_DIAGRAMS = {
  'svg-oitp-etapy': () => (
    <svg viewBox="0 0 560 215" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="280" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Architektura 3 stopni Olimpiady OIT_TIF (PZSWiR 2026/2027)
      </text>

      <rect x="14" y="34" width="164" height="166" rx="10" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2" />
      <text x="96" y="55" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">I STOP. — SZKOLNY</text>
      <text x="96" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="10">11–15.01.2027 • Online</text>
      <text x="26" y="96" fill="var(--text)" fontSize="10.5">• 20 pytań / 20 min</text>
      <text x="26" y="115" fill="var(--text)" fontSize="10.5">• 1 pkt / pytanie (20 pkt)</text>
      <text x="26" y="134" fill="var(--text)" fontSize="10.5">• Remis → krótszy czas</text>
      <text x="26" y="153" fill="var(--text)" fontSize="10.5">• Wybór bloku na stałe</text>
      <text x="96" y="182" textAnchor="middle" fill="var(--success)" fontSize="10.5" fontWeight="700">Awans: 3 ze szkoły</text>

      <line x1="180" y1="117" x2="196" y2="117" stroke="var(--text-muted)" strokeWidth="2" />

      <rect x="198" y="34" width="164" height="166" rx="10" fill="var(--bg-card)" stroke="var(--success)" strokeWidth="2" />
      <text x="280" y="55" textAnchor="middle" fill="var(--success)" fontSize="11.5" fontWeight="700">II STOP. — OKRĘGOWY</text>
      <text x="280" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="10">02–05.03.2027 • 60 min</text>
      <text x="210" y="96" fill="var(--text)" fontSize="10.5">• 20 pytań testowych (1 pkt)</text>
      <text x="210" y="115" fill="var(--text)" fontSize="10.5">• 4 zad. prakt. (0–5 pkt)</text>
      <text x="210" y="134" fill="var(--text)" fontSize="10.5">• Łącznie: maks. 40 pkt</text>
      <text x="210" y="153" fill="var(--text)" fontSize="10.5">• Remis: test → zad. I–IV</text>
      <text x="280" y="182" textAnchor="middle" fill="var(--success)" fontSize="10.5" fontWeight="700">Awans: Top 40 w bloku</text>

      <line x1="364" y1="117" x2="380" y2="117" stroke="var(--text-muted)" strokeWidth="2" />

      <rect x="382" y="34" width="164" height="166" rx="10" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="2" />
      <text x="464" y="55" textAnchor="middle" fill="var(--text)" fontSize="11.5" fontWeight="700">III STOP. — FINAŁ</text>
      <text x="464" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="10">23–31.03.2027 • 3 etapy</text>
      <text x="392" y="96" fill="var(--text)" fontSize="10">• Etap I: 30 p. / 30 min (sekw.)</text>
      <text x="392" y="115" fill="var(--text)" fontSize="10">• Etap II: 2 zad. / 60m (0/5 pkt)</text>
      <text x="392" y="134" fill="var(--text)" fontSize="10">• Etap III (Top 10): 1 zad. (0/5)</text>
      <text x="392" y="153" fill="var(--text)" fontSize="10">  Prog: 30m | Telet: 60m</text>
      <text x="464" y="182" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="700">Laureat Top 10 / Final. &gt;30%</text>
    </svg>
  ),

  'svg-oitp-uml-testy': () => (
    <svg viewBox="0 0 560 210" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="145" y="20" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
        Relacje klas UML (od najsłabszej do najsilniejszej)
      </text>
      {[
        { y: 36, label: 'Zależność (Dependency)', sym: '---->', desc: 'A chwilowo używa B' },
        { y: 68, label: 'Asocjacja (Association)', sym: '─────>', desc: 'A zna / przechowuje B' },
        { y: 100, label: 'Agregacja (pusty romb ◇)', sym: '◇────', desc: 'Część może żyć bez całości' },
        { y: 132, label: 'Kompozycja (pełny romb ◆)', sym: '◆────', desc: 'Śmierć całości niszczy część' },
        { y: 164, label: 'Dziedziczenie / Realizacja', sym: '──▷ / - -▷', desc: 'Klasa / Interfejs (is-a)' },
      ].map((r, i) => (
        <g key={i}>
          <rect x="14" y={r.y} width="265" height="26" rx="5" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1.2" />
          <text x="22" y={r.y + 16} fill="var(--accent)" fontSize="10" fontWeight="700">{r.sym}</text>
          <text x="92" y={r.y + 16} fill="var(--text)" fontSize="10" fontWeight="600">{r.label}</text>
          <text x="272" y={r.y + 16} textAnchor="end" fill="var(--text-muted)" fontSize="9">{r.desc}</text>
        </g>
      ))}

      <text x="425" y="20" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">
        Piramida Testów Oprogramowania
      </text>
      <polygon points="425,40 375,92 475,92" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1.8" />
      <text x="425" y="76" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="700">E2E / UI</text>
      <text x="512" y="72" fill="var(--text-muted)" fontSize="9.5">Wolne, mało</text>

      <polygon points="370,98 480,98 505,142 345,142" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="425" y="124" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="700">Integracyjne (API/DB)</text>

      <polygon points="340,148 510,148 538,194 312,194" fill="var(--bg-card)" stroke="var(--success)" strokeWidth="2" />
      <text x="425" y="175" textAnchor="middle" fill="var(--success)" fontSize="11" fontWeight="700">Jednostkowe (Unit / TDD)</text>
      <text x="425" y="189" textAnchor="middle" fill="var(--text-muted)" fontSize="9">Szybkie, izolowane, najwięcej</text>
    </svg>
  ),

  'svg-oitp-web-eventloop': () => (
    <svg viewBox="0 0 560 205" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="280" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        JavaScript Event Loop: kolejność wykonania kodu asynchronicznego
      </text>

      <rect x="16" y="42" width="122" height="135" rx="8" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2" />
      <text x="77" y="62" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">1. Call Stack</text>
      <text x="77" y="80" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Kod synchroniczny</text>
      <rect x="28" y="92" width="98" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="77" y="107" textAnchor="middle" fill="var(--text)" fontSize="10">console.log(&quot;A&quot;)</text>
      <rect x="28" y="120" width="98" height="22" rx="4" fill="var(--bg-elevated)" stroke="var(--border)" />
      <text x="77" y="135" textAnchor="middle" fill="var(--text)" fontSize="10">main()</text>
      <text x="77" y="164" textAnchor="middle" fill="var(--success)" fontSize="9.5" fontWeight="700">Wykonywane najpierw!</text>

      <line x1="140" y1="108" x2="162" y2="108" stroke="var(--text-muted)" strokeWidth="2" />

      <rect x="164" y="42" width="116" height="135" rx="8" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1.8" />
      <text x="222" y="62" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">Web APIs</text>
      <text x="222" y="86" textAnchor="middle" fill="var(--text-muted)" fontSize="10">setTimeout(..., 0)</text>
      <text x="222" y="106" textAnchor="middle" fill="var(--text-muted)" fontSize="10">fetch() / Promise</text>
      <text x="222" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="10">DOM Events</text>
      <text x="222" y="164" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5">Przekazuje callbacki</text>

      <line x1="282" y1="84" x2="306" y2="84" stroke="var(--success)" strokeWidth="2" />
      <line x1="282" y1="142" x2="306" y2="142" stroke="var(--accent)" strokeWidth="2" />

      <rect x="308" y="42" width="236" height="62" rx="8" fill="var(--bg-card)" stroke="var(--success)" strokeWidth="2" />
      <text x="426" y="62" textAnchor="middle" fill="var(--success)" fontSize="11" fontWeight="700">2. Microtask Queue (PRIORYTET!)</text>
      <text x="426" y="80" textAnchor="middle" fill="var(--text)" fontSize="10">Promise.then / catch / await / queueMicrotask</text>
      <text x="426" y="95" textAnchor="middle" fill="var(--text-muted)" fontSize="9">Opróżniana do zera przed kolejnym Macrotaskiem</text>

      <rect x="308" y="115" width="236" height="62" rx="8" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.8" />
      <text x="426" y="135" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">3. Macrotask Queue (Task Queue)</text>
      <text x="426" y="153" textAnchor="middle" fill="var(--text)" fontSize="10">setTimeout • setInterval • kliknięcia • I/O</text>
      <text x="426" y="168" textAnchor="middle" fill="var(--text-muted)" fontSize="9">Po 1 zadaniu → znowu sprawdzane Microtaski</text>
    </svg>
  ),

  'svg-oitp-sql-joins': () => (
    <svg viewBox="0 0 560 190" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="280" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Złączenia SQL (JOIN) oraz zliczanie wierszy z wartością NULL
      </text>
      {[
        { x: 18, title: 'INNER JOIN', desc: 'Część wspólna A ∩ B', leftFill: 'none', rightFill: 'none', mid: true },
        { x: 154, title: 'LEFT JOIN', desc: 'Całe A + pasujące B', leftFill: 'var(--accent)', rightFill: 'none', mid: true },
        { x: 290, title: 'RIGHT JOIN', desc: 'Całe B + pasujące A', leftFill: 'none', rightFill: 'var(--success)', mid: true },
        { x: 426, title: 'FULL JOIN', desc: 'Suma A ∪ B (NULL gdy brak)', leftFill: 'var(--accent)', rightFill: 'var(--success)', mid: true },
      ].map((j, i) => (
        <g key={i}>
          <rect x={j.x} y="36" width="118" height="106" rx="8" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1.5" />
          <circle cx={j.x + 44} cy="82" r="24" fill={j.leftFill} fillOpacity="0.28" stroke="var(--accent)" strokeWidth="2" />
          <circle cx={j.x + 74} cy="82" r="24" fill={j.rightFill} fillOpacity="0.28" stroke="var(--success)" strokeWidth="2" />
          {j.mid && (
            <ellipse cx={j.x + 59} cy="82" rx="9" ry="18" fill="var(--accent)" fillOpacity="0.45" />
          )}
          <text x={j.x + 59} y="52" textAnchor="middle" fill="var(--text)" fontSize="10.5" fontWeight="700">{j.title}</text>
          <text x={j.x + 59} y="128" textAnchor="middle" fill="var(--text-muted)" fontSize="8.8">{j.desc}</text>
        </g>
      ))}
      <rect x="18" y="152" width="526" height="28" rx="6" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="280" y="170" textAnchor="middle" fill="var(--text)" fontSize="10.5">
        UWAGA: COUNT(*) liczy wiersze z NULL, a COUNT(kolumna) pomija NULL! W PostgreSQL użyj COALESCE(kol, 0).
      </text>
    </svg>
  ),

  'svg-oitp-algorytmy-graf': () => (
    <svg viewBox="0 0 560 205" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="280" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Algorytm Dijkstry vs BFS oraz dobór algorytmu grafowego
      </text>

      {/* Graph left */}
      <g transform="translate(15, 34)">
        <rect x="0" y="0" width="235" height="156" rx="8" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1.5" />
        <line x1="42" y1="78" x2="115" y2="38" stroke="var(--success)" strokeWidth="2.5" />
        <line x1="42" y1="78" x2="115" y2="118" stroke="var(--text-muted)" strokeWidth="1.5" />
        <line x1="115" y1="38" x2="115" y2="118" stroke="var(--success)" strokeWidth="2.5" />
        <line x1="115" y1="38" x2="195" y2="78" stroke="var(--text-muted)" strokeWidth="1.5" />
        <line x1="115" y1="118" x2="195" y2="78" stroke="var(--success)" strokeWidth="2.5" />

        <text x="72" y="50" fill="var(--success)" fontSize="10.5" fontWeight="700">2</text>
        <text x="72" y="110" fill="var(--text-muted)" fontSize="10.5">8</text>
        <text x="122" y="82" fill="var(--success)" fontSize="10.5" fontWeight="700">1</text>
        <text x="158" y="50" fill="var(--text-muted)" fontSize="10.5">7</text>
        <text x="158" y="110" fill="var(--success)" fontSize="10.5" fontWeight="700">3</text>

        {[
          { cx: 42, cy: 78, lbl: 'S(0)', col: 'var(--accent)' },
          { cx: 115, cy: 38, lbl: 'A(2)', col: 'var(--success)' },
          { cx: 115, cy: 118, lbl: 'B(3)', col: 'var(--success)' },
          { cx: 195, cy: 78, lbl: 'T(6)', col: 'var(--success)' },
        ].map((n, i) => (
          <g key={i}>
            <circle cx={n.cx} cy={n.cy} r="17" fill="var(--bg-elevated)" stroke={n.col} strokeWidth="2" />
            <text x={n.cx} y={n.cy + 4} textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="700">{n.lbl}</text>
          </g>
        ))}
        <text x="117" y="146" textAnchor="middle" fill="var(--success)" fontSize="9.5" fontWeight="700">
          Najkrótsza ścieżka S→A→B→T = 6 (nie 9!)
        </text>
      </g>

      {/* Table right */}
      <rect x="264" y="34" width="282" height="156" rx="8" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.6" />
      <text x="405" y="54" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">Ściąga złożoności algorytmów</text>
      <text x="276" y="76" fill="var(--text)" fontSize="10">• BFS / DFS (graf bez wag): O(V + E)</text>
      <text x="276" y="96" fill="var(--text)" fontSize="10">• Dijkstra (wagi ≥ 0, kopiec): O((V+E) log V)</text>
      <text x="276" y="116" fill="var(--text)" fontSize="10">• Bellman-Ford (wagi ujemne): O(V · E)</text>
      <text x="276" y="136" fill="var(--text)" fontSize="10">• Kruskal MST (sort + DSU): O(E log E)</text>
      <text x="276" y="156" fill="var(--text)" fontSize="10">• Binary Search / MergeSort: O(log n) / O(n log n)</text>
      <text x="276" y="176" fill="var(--text-muted)" fontSize="9.5">• Limit 1 s w C++ ≈ 10⁸ operacji prostych</text>
    </svg>
  ),

  'svg-oitp-owasp-auth': () => (
    <svg viewBox="0 0 560 195" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="280" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Architektura obrony aplikacji Web (OWASP Top 10)
      </text>
      {[
        { x: 14, w: 126, title: 'SQL Injection', atk: "' OR 1=1 --", def: 'Prepared Statements (PDO/SQL)' },
        { x: 150, w: 126, title: 'XSS (Script)', atk: '<script>...</script>', def: 'Escaping + CSP + HttpOnly' },
        { x: 286, w: 126, title: 'CSRF', atk: 'Obcy formularz POST', def: 'Token CSRF + SameSite=Lax' },
        { x: 422, w: 126, title: 'Broken Auth', atk: 'MD5 / brak soli', def: 'Argon2id / bcrypt + HTTPS' },
      ].map((c, i) => (
        <g key={i}>
          <rect x={c.x} y="38" width={c.w} height="138" rx="8" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="1.6" />
          <text x={c.x + c.w / 2} y="58" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontWeight="700">{c.title}</text>
          <text x={c.x + c.w / 2} y="80" textAnchor="middle" fill="var(--text-muted)" fontSize="9">Atak:</text>
          <text x={c.x + c.w / 2} y="96" textAnchor="middle" fill="var(--text)" fontSize="9.2" fontWeight="600">{c.atk}</text>
          <line x1={c.x + 12} y1="112" x2={c.x + c.w - 12} y2="112" stroke="var(--border)" />
          <text x={c.x + c.w / 2} y="130" textAnchor="middle" fill="var(--success)" fontSize="9" fontWeight="700">Obrona:</text>
          <text x={c.x + c.w / 2} y="148" textAnchor="middle" fill="var(--text)" fontSize="9">{c.def}</text>
        </g>
      ))}
    </svg>
  ),
};
