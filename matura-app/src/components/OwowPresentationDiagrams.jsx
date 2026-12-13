// Dedykowane infografiki SVG dla 45-minutowej prezentacji OWoW (I etap)
// Wszystkie diagramy używają zmiennych motywu (var(--text), var(--text-muted), var(--bg-elevated), var(--border))
// oraz akcentów semantycznych tak, aby były w pełni czytelne na rzutniku w trybie ciemnym i jasnym.

const FONT = 'Inter, system-ui, -apple-system, sans-serif';

const C = {
  cobalt: '#3b82f6',
  cobaltSoft: 'rgba(59, 130, 246, 0.16)',
  cobaltStroke: 'rgba(59, 130, 246, 0.55)',
  cyan: '#06b6d4',
  cyanSoft: 'rgba(6, 182, 212, 0.15)',
  cyanStroke: 'rgba(6, 182, 212, 0.55)',
  violet: '#8b5cf6',
  violetSoft: 'rgba(139, 92, 246, 0.16)',
  violetStroke: 'rgba(139, 92, 246, 0.55)',
  emerald: '#10b981',
  emeraldSoft: 'rgba(16, 185, 129, 0.16)',
  emeraldStroke: 'rgba(16, 185, 129, 0.55)',
  amber: '#f59e0b',
  amberSoft: 'rgba(245, 158, 11, 0.16)',
  amberStroke: 'rgba(245, 158, 11, 0.55)',
  rose: '#f43f5e',
  roseSoft: 'rgba(244, 63, 94, 0.15)',
  roseStroke: 'rgba(244, 63, 94, 0.55)',
  panel: 'var(--bg-elevated)',
  card: 'var(--bg-card)',
  text: 'var(--text)',
  muted: 'var(--text-muted)',
  border: 'var(--border)',
};

function SvgFrame({ title, viewBox = '0 0 640 410', children }) {
  return (
    <svg
      className="owow-pres-svg"
      viewBox={viewBox}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      {children}
    </svg>
  );
}

// 1. Anatomia EGZAMINATORA I etapu
function DiagramEgzaminator() {
  return (
    <SvgFrame title="Anatomia I etapu OWoW w module EGZAMINATOR">
      <defs>
        <marker id="arr-cob" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L9,5 L0,9 Z" fill={C.cobalt} />
        </marker>
      </defs>

      {/* Top 3 KPI badges */}
      <g fontFamily={FONT}>
        <rect x="16" y="14" width="192" height="72" rx="12" fill={C.cobaltSoft} stroke={C.cobaltStroke} strokeWidth="1.5" />
        <text x="112" y="46" textAnchor="middle" fill={C.cobalt} fontSize="24" fontWeight="800">20 pytań / 20 min</text>
        <text x="112" y="69" textAnchor="middle" fill={C.muted} fontSize="11.5" fontWeight="600">Średnio 60 s na pytanie</text>

        <rect x="224" y="14" width="192" height="72" rx="12" fill={C.amberSoft} stroke={C.amberStroke} strokeWidth="1.5" />
        <text x="320" y="46" textAnchor="middle" fill={C.amber} fontSize="22" fontWeight="800">0 albo 1 pkt</text>
        <text x="320" y="69" textAnchor="middle" fill={C.muted} fontSize="11.5" fontWeight="600">1–4 opcje prawdziwe (0 częściowych)</text>

        <rect x="432" y="14" width="192" height="72" rx="12" fill={C.emeraldSoft} stroke={C.emeraldStroke} strokeWidth="1.5" />
        <text x="528" y="46" textAnchor="middle" fill={C.emerald} fontSize="22" fontWeight="800">TOP 3 ze szkoły</text>
        <text x="528" y="69" textAnchor="middle" fill={C.muted} fontSize="11.5" fontWeight="600">Remis pkt → wygrywa CZAS</text>
      </g>

      {/* Center mock question card */}
      <g fontFamily={FONT}>
        <rect x="16" y="106" width="388" height="202" rx="14" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
        <text x="34" y="132" fill={C.muted} fontSize="11" fontWeight="700" letterSpacing="0.8">SYMULACJA PYTAŃ (1 NARAZ • BEZ COFANIA)</text>
        <text x="34" y="154" fill={C.text} fontSize="13.5" fontWeight="700">Każdą opcję A–D oceniaj osobno: PRAWDA / FAŁSZ</text>

        {[
          { y: 170, letter: 'A', ok: true, label: 'Zaznaczam ✓  (ocena: PRAWDA)' },
          { y: 202, letter: 'B', ok: false, label: 'Pomijam ☐     (ocena: FAŁSZ)' },
          { y: 234, letter: 'C', ok: true, label: 'Zaznaczam ✓  (ocena: PRAWDA)' },
          { y: 266, letter: 'D', ok: false, label: 'Pomijam ☐     (ocena: FAŁSZ)' },
        ].map((row) => (
          <g key={row.letter}>
            <rect
              x="34"
              y={row.y}
              width="352"
              height="26"
              rx="6"
              fill={row.ok ? C.emeraldSoft : C.card}
              stroke={row.ok ? C.emeraldStroke : C.border}
              strokeWidth="1"
            />
            <rect
              x="44"
              y={row.y + 5}
              width="16"
              height="16"
              rx="4"
              fill={row.ok ? C.emerald : 'none'}
              stroke={row.ok ? C.emerald : C.muted}
              strokeWidth="1.5"
            />
            {row.ok && (
              <path
                d={`M48 ${row.y + 13} L51 ${row.y + 16.5} L57 ${row.y + 9.5}`}
                fill="none"
                stroke="#fff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <text x="70" y={row.y + 17} fill={C.text} fontSize="12" fontWeight="700">{row.letter}.</text>
            <text x="90" y={row.y + 17} fill={row.ok ? C.text : C.muted} fontSize="11.5" fontWeight="500">{row.label}</text>
          </g>
        ))}
      </g>

      {/* Right side: Topic split & Pareto */}
      <g fontFamily={FONT}>
        <rect x="420" y="106" width="204" height="202" rx="14" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
        <text x="436" y="132" fill={C.muted} fontSize="11" fontWeight="700" letterSpacing="0.8">ROZKŁAD 20 PYTAŃ</text>

        <text x="436" y="160" fill={C.cobalt} fontSize="12.5" fontWeight="700">Prawo PWP + Regulamin</text>
        <rect x="436" y="168" width="172" height="18" rx="6" fill={C.card} stroke={C.border} />
        <rect x="436" y="168" width="104" height="18" rx="6" fill={C.cobalt} />
        <text x="548" y="181" fill={C.text} fontSize="11" fontWeight="700">~11–12 pkt</text>

        <text x="436" y="214" fill={C.violet} fontSize="12.5" fontWeight="700">Historia (B. Orłowski)</text>
        <rect x="436" y="222" width="172" height="18" rx="6" fill={C.card} stroke={C.border} />
        <rect x="436" y="222" width="76" height="18" rx="6" fill={C.violet} />
        <text x="520" y="235" fill={C.text} fontSize="11" fontWeight="700">~8–9 pkt</text>

        <rect x="434" y="256" width="176" height="40" rx="8" fill={C.emeraldSoft} stroke={C.emeraldStroke} />
        <text x="522" y="274" textAnchor="middle" fill={C.emerald} fontSize="12" fontWeight="800">CEL WARSZTATU: 12–16 pkt</text>
        <text x="522" y="290" textAnchor="middle" fill={C.muted} fontSize="10.5">Zasada 80/20 w 45 minut</text>
      </g>

      {/* Bottom sequential strip */}
      <g fontFamily={FONT}>
        <rect x="16" y="324" width="608" height="70" rx="12" fill={C.card} stroke={C.border} strokeWidth="1.5" />
        <text x="34" y="346" fill={C.muted} fontSize="11" fontWeight="700">TRYB SEKWENCYJNY — PRZEPŁYW W JEDNĄ STRONĘ</text>
        {[1, 2, 3, 4].map((n, idx) => (
          <g key={n}>
            <rect
              x={34 + idx * 124}
              y="356"
              width="90"
              height="26"
              rx="7"
              fill={idx === 2 ? C.cobalt : idx < 2 ? C.emeraldSoft : C.panel}
              stroke={idx === 2 ? C.cobalt : idx < 2 ? C.emeraldStroke : C.border}
            />
            <text
              x={79 + idx * 124}
              y="373"
              textAnchor="middle"
              fill={idx === 2 ? '#fff' : C.text}
              fontSize="11.5"
              fontWeight="700"
            >
              {idx < 2 ? `Pyt. ${n} ✓` : idx === 2 ? `Pyt. ${n} (teraz)` : `Pyt. ${n} 🔒`}
            </text>
            {idx < 3 && (
              <line
                x1={126 + idx * 124}
                y1="369"
                x2={154 + idx * 124}
                y2="369"
                stroke={C.cobalt}
                strokeWidth="2"
                markerEnd="url(#arr-cob)"
              />
            )}
          </g>
        ))}
        <text x="536" y="373" fill={C.rose} fontSize="11" fontWeight="800">✗ Brak „Wstecz”</text>
      </g>
    </SvgFrame>
  );
}

// 2. 6 przedmiotów PWP — 3 tytuły + czasy ochrony
function DiagramPwpSixRights() {
  const rows = [
    { name: 'Wynalazek', title: 'PATENT', color: C.cobalt, soft: C.cobaltSoft, stroke: C.cobaltStroke, width: 215, dur: '20 lat (+5 SPC)', note: 'od zgłoszenia' },
    { name: 'Wzór użytkowy', title: 'PRAWO OCHRONNE', color: C.cyan, soft: C.cyanSoft, stroke: C.cyanStroke, width: 115, dur: '10 lat', note: 'od zgłoszenia' },
    { name: 'Znak towarowy', title: 'PRAWO OCHRONNE', color: C.cyan, soft: C.cyanSoft, stroke: C.cyanStroke, width: 255, dur: '10 lat × ∞ (przedłużane)', note: 'wygasa po 5 l. nieuż.' },
    { name: 'Wzór przemysłowy', title: 'PRAWO Z REJESTRACJI', color: C.violet, soft: C.violetSoft, stroke: C.violetStroke, width: 265, dur: '25 lat (5×5 lat)', note: 'do 10 odmian' },
    { name: 'Topografia IC *', title: 'PRAWO Z REJESTRACJI', color: C.amber, soft: C.amberSoft, stroke: C.amberStroke, width: 115, dur: '10 lat *', note: 'OD KOŃCA ROKU!' },
    { name: 'Ozn. geograficzne', title: 'PRAWO Z REJESTRACJI', color: C.emerald, soft: C.emeraldSoft, stroke: C.emeraldStroke, width: 292, dur: 'BEZTERMINOWO ∞', note: 'od wpisu do rej.' },
  ];

  return (
    <SvgFrame title="6 przedmiotów własności przemysłowej, 3 tytuły i czasy ochrony">
      <g fontFamily={FONT}>
        {/* Legend of 3 titles */}
        <rect x="16" y="12" width="186" height="32" rx="8" fill={C.cobaltSoft} stroke={C.cobaltStroke} />
        <text x="109" y="32" textAnchor="middle" fill={C.cobalt} fontSize="11.5" fontWeight="800">1. PATENT (tylko 1!)</text>

        <rect x="214" y="12" width="198" height="32" rx="8" fill={C.cyanSoft} stroke={C.cyanStroke} />
        <text x="313" y="32" textAnchor="middle" fill={C.cyan} fontSize="11.5" fontWeight="800">2. PRAWO OCHRONNE (2)</text>

        <rect x="424" y="12" width="200" height="32" rx="8" fill={C.violetSoft} stroke={C.violetStroke} />
        <text x="524" y="32" textAnchor="middle" fill={C.violet} fontSize="11.5" fontWeight="800">3. PRAWO Z REJESTRACJI (3)</text>

        {/* Chart rows */}
        {rows.map((r, i) => {
          const y = 60 + i * 51;
          return (
            <g key={r.name}>
              <rect x="16" y={y} width="608" height="43" rx="10" fill={C.panel} stroke={C.border} />
              <text x="28" y={y + 18} fill={C.text} fontSize="12.5" fontWeight="800">{r.name}</text>
              <text x="28" y={y + 34} fill={r.color} fontSize="10" fontWeight="700">{r.title}</text>

              {/* Bar */}
              <rect x="182" y={y + 9} width="298" height="24" rx="6" fill={C.card} stroke={C.border} />
              <rect x="182" y={y + 9} width={r.width} height="24" rx="6" fill={r.soft} stroke={r.stroke} strokeWidth="1.5" />
              <text x="192" y={y + 25} fill={C.text} fontSize="11.5" fontWeight="800">{r.dur}</text>

              {/* Right note */}
              <text x="492" y={y + 25} fill={r.name.includes('*') ? C.amber : C.muted} fontSize="11" fontWeight={r.name.includes('*') ? '800' : '600'}>
                {r.note}
              </text>
            </g>
          );
        })}

        {/* Footnote */}
        <rect x="16" y="368" width="608" height="32" rx="8" fill={C.amberSoft} stroke={C.amberStroke} />
        <text x="320" y="388" textAnchor="middle" fill={C.text} fontSize="11.5" fontWeight="700">
          * PUŁAPKA: Topografia (10 lat) liczy się od KOŃCA ROKU kalendarzowego wprowadzenia do obrotu lub zgłoszenia!
        </text>
      </g>
    </SvgFrame>
  );
}

// 3. Projekty wynalazcze (5) vs Przedmioty PWP (6) + Własność pracownicza
function DiagramProjectsOwnership() {
  return (
    <SvgFrame title="5 projektów wynalazczych vs 6 przedmiotów PWP oraz prawa pracodawcy i twórcy">
      <g fontFamily={FONT}>
        {/* Top half: two boxes */}
        <rect x="16" y="14" width="380" height="196" rx="14" fill={C.cobaltSoft} stroke={C.cobaltStroke} strokeWidth="1.5" />
        <text x="32" y="38" fill={C.cobalt} fontSize="12" fontWeight="800">5 PROJEKTÓW WYNALAZCZYCH (Art. 3 ust. 1 pkt 6)</text>

        {[
          { x: 32, y: 50, t: '1. Wynalazek' },
          { x: 208, y: 50, t: '2. Wzór użytkowy' },
          { x: 32, y: 88, t: '3. Wzór przemysłowy' },
          { x: 208, y: 88, t: '4. Topografia IC' },
        ].map((item) => (
          <g key={item.t}>
            <rect x={item.x} y={item.y} width="166" height="30" rx="7" fill={C.panel} stroke={C.cobaltStroke} />
            <text x={item.x + 12} y={item.y + 19} fill={C.text} fontSize="12" fontWeight="700">{item.t}</text>
          </g>
        ))}

        <rect x="32" y="128" width="342" height="68" rx="9" fill={C.emeraldSoft} stroke={C.emeraldStroke} strokeWidth="1.5" />
        <text x="44" y="149" fill={C.emerald} fontSize="12" fontWeight="800">+ 5. PROJEKT RACJONALIZATORSKI (Art. 7)</text>
        <text x="44" y="168" fill={C.text} fontSize="11">Usprawnienie w ramach firmy (regulamin zakładowy).</text>
        <text x="44" y="184" fill={C.muted} fontSize="10.5">NIE podlega rejestracji w UPRP! Wystarczy nowość w zakładzie.</text>

        {/* Excluded box */}
        <rect x="412" y="14" width="212" height="196" rx="14" fill={C.roseSoft} stroke={C.roseStroke} strokeWidth="1.5" />
        <text x="518" y="38" textAnchor="middle" fill={C.rose} fontSize="12" fontWeight="800">NIE SĄ PROJEKTAMI!</text>
        <text x="518" y="56" textAnchor="middle" fill={C.muted} fontSize="10.5">(Oznaczenia odróżniające)</text>

        <rect x="428" y="74" width="180" height="46" rx="9" fill={C.panel} stroke={C.roseStroke} />
        <text x="518" y="94" textAnchor="middle" fill={C.text} fontSize="12.5" fontWeight="800">✗ Znak towarowy</text>
        <text x="518" y="110" textAnchor="middle" fill={C.muted} fontSize="10.5">Marka / logo w handlu</text>

        <rect x="428" y="132" width="180" height="46" rx="9" fill={C.panel} stroke={C.roseStroke} />
        <text x="518" y="152" textAnchor="middle" fill={C.text} fontSize="12.5" fontWeight="800">✗ Ozn. geograficzne</text>
        <text x="518" y="168" textAnchor="middle" fill={C.muted} fontSize="10.5">Pochodzenie z regionu</text>

        {/* Bottom half: Ownership flow */}
        <rect x="16" y="226" width="608" height="170" rx="14" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
        <text x="34" y="250" fill={C.text} fontSize="12.5" fontWeight="800">KTO MA PRAWO DO PATENTU PRZY PRACY NA ETACIE / UMOWIE? (Art. 8, 11, 22)</text>

        <rect x="34" y="266" width="160" height="110" rx="10" fill={C.card} stroke={C.border} />
        <text x="114" y="290" textAnchor="middle" fill={C.cobalt} fontSize="12" fontWeight="800">TWÓRCA (Pracownik)</text>
        <text x="114" y="310" textAnchor="middle" fill={C.text} fontSize="11">Tworzy wynalazek</text>
        <text x="114" y="326" textAnchor="middle" fill={C.text} fontSize="11">w ramach obowiązków</text>
        <text x="114" y="344" textAnchor="middle" fill={C.muted} fontSize="10.5">ze stosunku pracy / umowy</text>
        <text x="114" y="366" textAnchor="middle" fill={C.amber} fontSize="10.5" fontWeight="700">(chyba że umowa inaczej)</text>

        {/* Arrows splitting */}
        <path d="M196 296 L246 296" stroke={C.cobalt} strokeWidth="2.5" />
        <polygon points="246,291 256,296 246,301" fill={C.cobalt} />
        <path d="M196 346 L246 346" stroke={C.emerald} strokeWidth="2.5" />
        <polygon points="246,341 256,346 246,351" fill={C.emerald} />

        {/* Right top: Employer */}
        <rect x="260" y="266" width="346" height="50" rx="9" fill={C.cobaltSoft} stroke={C.cobaltStroke} />
        <text x="274" y="286" fill={C.cobalt} fontSize="12" fontWeight="800">PRAWO DO PATENTU (majątkowe) → PRACODAWCA</text>
        <text x="274" y="304" fill={C.text} fontSize="11">Firma zgłasza patent, zarabia, udziela licencji (Art. 11 ust. 3)</text>

        {/* Right bottom: Creator personal rights */}
        <rect x="260" y="324" width="346" height="52" rx="9" fill={C.emeraldSoft} stroke={C.emeraldStroke} />
        <text x="274" y="344" fill={C.emerald} fontSize="12" fontWeight="800">PRAWA OSOBISTE I WYNAGRODZENIE → ZAWSZE TWÓRCA</text>
        <text x="274" y="362" fill={C.text} fontSize="11">Niezbywalne prawo do nazwiska w opisie/rejestrze + wynagrodzenie</text>
      </g>
    </SvgFrame>
  );
}

// 4. 3 bramy patentowe + Art. 28/29
function DiagramPatentGates() {
  return (
    <SvgFrame title="3 bramy zdolności patentowej i wyłączenia Art. 28 i 29 PWP">
      <g fontFamily={FONT}>
        <text x="320" y="28" textAnchor="middle" fill={C.muted} fontSize="11" fontWeight="800" letterSpacing="0.8">
          KAŻDY WYNALAZEK MUSI PRZEJŚĆ PRZEZ WSZYSTKIE 3 BRAMY (Art. 24 PWP)
        </text>

        {[
          { x: 16, num: '1', title: 'NOWOŚĆ', sub1: 'Światowa!', sub2: 'Nie może być w stanie', sub3: 'techniki przed datą 1.', col: C.cobalt, soft: C.cobaltSoft, stroke: C.cobaltStroke },
          { x: 224, num: '2', title: 'POZIOM WYNALAZCZY', sub1: 'Nieoczywiste dla', sub2: 'ZNAWCY dziedziny', sub3: '(nie laika!)', col: C.cyan, soft: C.cyanSoft, stroke: C.cyanStroke },
          { x: 432, num: '3', title: 'PRZEM. STOSOWANIE', sub1: 'Da się wytworzyć', sub2: 'lub używać powtarzalnie', sub3: 'w działalności techn.', col: C.emerald, soft: C.emeraldSoft, stroke: C.emeraldStroke },
        ].map((g, idx) => (
          <g key={g.num}>
            <rect x={g.x} y="42" width="192" height="122" rx="12" fill={g.soft} stroke={g.stroke} strokeWidth="1.5" />
            <circle cx={g.x + 26} cy="68" r="14" fill={g.col} />
            <text x={g.x + 26} y="73" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">{g.num}</text>
            <text x={g.x + 48} y="72" fill={C.text} fontSize="12" fontWeight="800">{g.title}</text>
            <text x={g.x + 18} y="102" fill={C.text} fontSize="11.5" fontWeight="700">{g.sub1}</text>
            <text x={g.x + 18} y="121" fill={C.muted} fontSize="11">{g.sub2}</text>
            <text x={g.x + 18} y="138" fill={C.muted} fontSize="11">{g.sub3}</text>
            {idx < 2 && (
              <polygon
                points={`${g.x + 196},97 ${g.x + 216},103 ${g.x + 196},109`}
                fill={C.text}
                opacity="0.65"
              />
            )}
          </g>
        ))}

        {/* Split Art 28 & Art 29 */}
        <rect x="16" y="182" width="298" height="214" rx="12" fill={C.roseSoft} stroke={C.roseStroke} strokeWidth="1.5" />
        <text x="32" y="206" fill={C.rose} fontSize="12.5" fontWeight="800">✗ NIE OPATENTUJESZ (Art. 28 i 29)</text>
        <text x="32" y="226" fill={C.text} fontSize="11.5" fontWeight="700">Art. 28 — Nie są wynalazkami:</text>
        <text x="32" y="244" fill={C.muted} fontSize="11">• Odkrycia, teorie naukowe, metody matematyczne</text>
        <text x="32" y="261" fill={C.muted} fontSize="11">• Wytwory estetyczne, zasady gier, plany biznesowe</text>
        <text x="32" y="278" fill={C.muted} fontSize="11">• Programy komputerowe „jako takie” (→ pr. aut.)</text>
        <text x="32" y="306" fill={C.text} fontSize="11.5" fontWeight="700">Art. 29 — Wyłączone z patentowania:</text>
        <text x="32" y="324" fill={C.muted} fontSize="11">• Sprzeczne z porządkiem publicznym / obyczajami</text>
        <text x="32" y="341" fill={C.muted} fontSize="11">• Odmiany roślin i rasy zwierząt</text>
        <text x="32" y="358" fill={C.rose} fontSize="11.5" fontWeight="800">• SPOSOBY LECZENIA i DIAGNOSTYKI!</text>
        <text x="32" y="378" fill={C.muted} fontSize="10.5">(np. metoda operacji chirurgicznej)</text>

        <rect x="328" y="182" width="296" height="214" rx="12" fill={C.emeraldSoft} stroke={C.emeraldStroke} strokeWidth="1.5" />
        <text x="344" y="206" fill={C.emerald} fontSize="12.5" fontWeight="800">✓ OPATENTUJESZ (Pułapka z Art. 29!)</text>
        <rect x="344" y="220" width="264" height="52" rx="8" fill={C.panel} stroke={C.emeraldStroke} />
        <text x="356" y="240" fill={C.text} fontSize="12" fontWeight="800">Substancje i LEKI</text>
        <text x="356" y="258" fill={C.muted} fontSize="11">Nowa cząsteczka / szczepionka → TAK (+5 lat SPC)</text>

        <rect x="344" y="282" width="264" height="52" rx="8" fill={C.panel} stroke={C.emeraldStroke} />
        <text x="356" y="302" fill={C.text} fontSize="12" fontWeight="800">Urządzenia medyczne i diagnostyczne</text>
        <text x="356" y="320" fill={C.muted} fontSize="11">Nowy aparat USG, laser chirurgiczny → TAK</text>

        <rect x="344" y="344" width="264" height="38" rx="8" fill={C.cobaltSoft} stroke={C.cobaltStroke} />
        <text x="476" y="367" textAnchor="middle" fill={C.text} fontSize="11.5" fontWeight="700">
          Zasada: Metoda lekarza = ✗  |  Lek / sprzęt = ✓
        </text>
      </g>
    </SvgFrame>
  );
}

// 5. Oś czasu UPRP
function DiagramUprpTimeline() {
  return (
    <SvgFrame title="Oś czasu zgłoszenia w UPRP: pierwszeństwo 6/12 mies., BUP po 18 mies. i 2 systemy badania">
      <g fontFamily={FONT}>
        {/* Main horizontal timeline */}
        <rect x="16" y="16" width="608" height="202" rx="14" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
        <text x="34" y="42" fill={C.cobalt} fontSize="12" fontWeight="800">KLUCZOWE TERMINY OD DATY ZGŁOSZENIA (Art. 14, 15¹, 43 PWP)</text>

        <line x1="56" y1="114" x2="584" y2="114" stroke={C.cobalt} strokeWidth="4" strokeLinecap="round" />

        {[
          { x: 64, dot: C.cobalt, top: 'DZIEŃ 0', bot1: 'Data zgłoszenia', bot2: 'Start zegara 20 lat', col: C.cobalt },
          { x: 224, dot: C.amber, top: '6 MIESIĘCY', bot1: 'Wystawa (wszystkie)', bot2: 'Wz. przem. i Znak', col: C.amber },
          { x: 388, dot: C.cyan, top: '12 MIESIĘCY', bot1: 'Pierwszeństwo konw.', bot2: 'Wynalazek + Użytk.', col: C.cyan },
          { x: 552, dot: C.violet, top: '18 MIESIĘCY', bot1: 'Ogłoszenie w BUP', bot2: 'Zgłoszenie JAWNE!', col: C.violet },
        ].map((p) => (
          <g key={p.top}>
            <circle cx={p.x} cy="114" r="11" fill={p.dot} stroke={C.panel} strokeWidth="3" />
            <rect x={p.x - 56} y="62" width="112" height="28" rx="7" fill={C.card} stroke={p.dot} strokeWidth="1.5" />
            <text x={p.x} y="80" textAnchor="middle" fill={p.col} fontSize="11.5" fontWeight="800">{p.top}</text>
            <text x={p.x} y="148" textAnchor="middle" fill={C.text} fontSize="11.5" fontWeight="700">{p.bot1}</text>
            <text x={p.x} y="166" textAnchor="middle" fill={C.muted} fontSize="10.5">{p.bot2}</text>
          </g>
        ))}

        <rect x="34" y="182" width="572" height="24" rx="6" fill={C.cobaltSoft} />
        <text x="320" y="198" textAnchor="middle" fill={C.text} fontSize="11" fontWeight="700">
          Mnemonik: „Technika = 12 mies. • Wygląd/Marka/Wystawa = 6 mies. • Jawność w BUP = 18 mies.”
        </text>

        {/* Bottom: 2 systems */}
        <rect x="16" y="234" width="296" height="162" rx="14" fill={C.cobaltSoft} stroke={C.cobaltStroke} strokeWidth="1.5" />
        <text x="34" y="260" fill={C.cobalt} fontSize="12.5" fontWeight="800">SYSTEM BADAWCZY (Pełne badanie)</text>
        <text x="34" y="282" fill={C.text} fontSize="12" fontWeight="700">• Wynalazki (Patenty)</text>
        <text x="34" y="302" fill={C.text} fontSize="12" fontWeight="700">• Wzory użytkowe</text>
        <text x="34" y="328" fill={C.muted} fontSize="11">UPRP szuka w światowym stanie techniki</text>
        <text x="34" y="345" fill={C.muted} fontSize="11">i sprawdza nowość przed decyzją.</text>
        <text x="34" y="374" fill={C.cobalt} fontSize="11" fontWeight="700">Trwa dłużej, ale daje mocny tytuł!</text>

        <rect x="328" y="234" width="296" height="162" rx="14" fill={C.emeraldSoft} stroke={C.emeraldStroke} strokeWidth="1.5" />
        <text x="346" y="260" fill={C.emerald} fontSize="12.5" fontWeight="800">SYSTEM REJESTRACYJNY (Szybki)</text>
        <text x="346" y="282" fill={C.text} fontSize="12" fontWeight="700">• Wzory przemysłowe</text>
        <text x="346" y="302" fill={C.text} fontSize="12" fontWeight="700">• Topografie układów scalonych</text>
        <text x="346" y="328" fill={C.muted} fontSize="11">UPRP bada głównie wymogi formalne —</text>
        <text x="346" y="345" fill={C.muted} fontSize="11">NIE bada nowości z urzędu!</text>
        <text x="346" y="374" fill={C.emerald} fontSize="11" fontWeight="700">Znaki towarowe: system SPRZECIWOWY (3 m.)</text>
      </g>
    </SvgFrame>
  );
}

// 6. Mechanizmy patentu na co dzień
function DiagramPatentMechanisms() {
  return (
    <SvgFrame title="Używacz uprzedni, licencja otwarta vs przymusowa oraz wygaśnięcie vs unieważnienie">
      <g fontFamily={FONT}>
        {/* Card 1: Prior user */}
        <rect x="16" y="14" width="608" height="106" rx="12" fill={C.cobaltSoft} stroke={C.cobaltStroke} strokeWidth="1.5" />
        <text x="32" y="38" fill={C.cobalt} fontSize="12.5" fontWeight="800">1. UŻYWACZ UPRZEDNI (Art. 71 PWP) — „Byłem tu przed Twoim patentem!”</text>
        <rect x="32" y="50" width="166" height="54" rx="8" fill={C.panel} stroke={C.border} />
        <text x="115" y="72" textAnchor="middle" fill={C.text} fontSize="11.5" fontWeight="700">Janek używa tajnie (2024)</text>
        <text x="115" y="90" textAnchor="middle" fill={C.muted} fontSize="10.5">w dobrej wierze w RP</text>

        <polygon points="204,72 220,77 204,82" fill={C.cobalt} />
        <rect x="226" y="50" width="166" height="54" rx="8" fill={C.panel} stroke={C.border} />
        <text x="309" y="72" textAnchor="middle" fill={C.text} fontSize="11.5" fontWeight="700">Firma zgłasza patent (2025)</text>
        <text x="309" y="90" textAnchor="middle" fill={C.muted} fontSize="10.5">dostaje wyłączność w RP</text>

        <polygon points="398,72 414,77 398,82" fill={C.emerald} />
        <rect x="420" y="50" width="188" height="54" rx="8" fill={C.emeraldSoft} stroke={C.emeraldStroke} />
        <text x="514" y="71" textAnchor="middle" fill={C.emerald} fontSize="11.5" fontWeight="800">Janek używa BEZPŁATNIE</text>
        <text x="514" y="89" textAnchor="middle" fill={C.text} fontSize="10.5">W tym zakresie • zbycie TYLKO z firmą</text>

        {/* Card 2: Open vs Compulsory license */}
        <rect x="16" y="134" width="296" height="140" rx="12" fill={C.emeraldSoft} stroke={C.emeraldStroke} strokeWidth="1.5" />
        <text x="32" y="158" fill={C.emerald} fontSize="12.5" fontWeight="800">2A. LICENCJA OTWARTA (Art. 80)</text>
        <text x="32" y="180" fill={C.text} fontSize="11.5" fontWeight="700">• Dobrowolne oświadczenie w UPRP</text>
        <text x="32" y="200" fill={C.text} fontSize="11.5" fontWeight="700">• NIEODWOŁALNA i niezmienialna!</text>
        <text x="32" y="220" fill={C.text} fontSize="11.5" fontWeight="700">• Zawsze pełna i niewyłączna</text>
        <rect x="32" y="234" width="264" height="28" rx="6" fill={C.panel} stroke={C.emeraldStroke} />
        <text x="164" y="252" textAnchor="middle" fill={C.emerald} fontSize="11.5" fontWeight="800">Nagroda: −50% opłat okresowych!</text>

        <rect x="328" y="134" width="296" height="140" rx="12" fill={C.amberSoft} stroke={C.amberStroke} strokeWidth="1.5" />
        <text x="344" y="158" fill={C.amber} fontSize="12.5" fontWeight="800">2B. LICENCJA PRZYMUSOWA (Art. 82)</text>
        <text x="344" y="180" fill={C.text} fontSize="11.5" fontWeight="700">• Udziela UPRP (3 przesłanki):</text>
        <text x="344" y="198" fill={C.muted} fontSize="10.5">  1) Bezpieczeństwo Państwa</text>
        <text x="344" y="213" fill={C.muted} fontSize="10.5">  2) Nadużywanie patentu (po 3 latach)</text>
        <text x="344" y="228" fill={C.muted} fontSize="10.5">  3) Patent zależny o dużym znaczeniu gosp.</text>
        <rect x="344" y="238" width="264" height="24" rx="6" fill={C.panel} stroke={C.amberStroke} />
        <text x="476" y="254" textAnchor="middle" fill={C.amber} fontSize="11.5" fontWeight="800">ZAWSZE NIEWYŁĄCZNA i ODPŁATNA!</text>

        {/* Card 3: Expiry vs Invalidation */}
        <rect x="16" y="288" width="608" height="108" rx="12" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
        <text x="32" y="312" fill={C.text} fontSize="12" fontWeight="800">3. KONIEC PATENTU — RÓŻNICA KIERUNKU W CZASIE (Art. 89 vs 90)</text>

        <rect x="32" y="324" width="276" height="58" rx="9" fill={C.cobaltSoft} stroke={C.cobaltStroke} />
        <text x="46" y="344" fill={C.cobalt} fontSize="12" fontWeight="800">WYGAŚNIĘCIE (Art. 90)  →  NA PRZYSZŁOŚĆ</text>
        <text x="46" y="362" fill={C.text} fontSize="11">Upływ 20 lat, zrzeczenie się, brak opłaty okresowej</text>
        <text x="46" y="376" fill={C.muted} fontSize="10">Dotychczasowe licencje i zarobki są ważne.</text>

        <rect x="328" y="324" width="280" height="58" rx="9" fill={C.roseSoft} stroke={C.roseStroke} />
        <text x="342" y="344" fill={C.rose} fontSize="12" fontWeight="800">UNIEWAŻNIENIE (Art. 89)  ←  OD POCZĄTKU</text>
        <text x="342" y="362" fill={C.text} fontSize="11">Brak nowości / błędy (skutek wsteczny: ex tunc)</text>
        <text x="342" y="376" fill={C.muted} fontSize="10">Traktuje się tak, jakby patent NIGDY nie istniał!</text>
      </g>
    </SvgFrame>
  );
}

// 7. Wzór użytkowy vs przemysłowy + klauzula napraw + topografia
function DiagramUtilityVsDesign() {
  return (
    <SvgFrame title="Porównanie wzoru użytkowego i przemysłowego, klauzula napraw oraz topografia IC">
      <g fontFamily={FONT}>
        {/* Left: Utility model */}
        <rect x="16" y="14" width="296" height="252" rx="14" fill={C.cyanSoft} stroke={C.cyanStroke} strokeWidth="1.5" />
        <text x="34" y="40" fill={C.cyan} fontSize="13.5" fontWeight="800">WZÓR UŻYTKOWY („Mały patent”)</text>
        <text x="34" y="58" fill={C.muted} fontSize="11" fontWeight="600">Art. 94–101 • Chroni FUNKCJĘ / KONSTRUKCJĘ</text>

        {/* Mini technical mechanism illustration (gear / hinge) */}
        <rect x="34" y="70" width="260" height="62" rx="9" fill={C.panel} stroke={C.border} />
        <circle cx="76" cy="101" r="18" fill="none" stroke={C.cyan} strokeWidth="4" strokeDasharray="6 4" />
        <circle cx="76" cy="101" r="6" fill={C.cyan} />
        <circle cx="110" cy="101" r="11" fill="none" stroke={C.cobalt} strokeWidth="3" strokeDasharray="4 3" />
        <text x="134" y="96" fill={C.text} fontSize="11.5" fontWeight="800">Mechanizm w środku</text>
        <text x="134" y="114" fill={C.muted} fontSize="10.5">Kształt lub budowa trwałej rzeczy</text>

        <text x="34" y="156" fill={C.text} fontSize="11.5" fontWeight="700">✓ Nowe + użyteczne (charakter techniczny)</text>
        <text x="34" y="176" fill={C.rose} fontSize="11.5" fontWeight="700">✗ NIE chroni sposobu/procesu ani cieczy!</text>
        <text x="34" y="196" fill={C.text} fontSize="11.5" fontWeight="700">✓ Prawo ochronne: 10 lat (badanie UPRP)</text>
        <text x="34" y="216" fill={C.text} fontSize="11.5" fontWeight="700">✓ 1 podanie = 1 wzór użytkowy (Art. 97)</text>
        <rect x="34" y="230" width="260" height="24" rx="6" fill={C.panel} />
        <text x="164" y="246" textAnchor="middle" fill={C.cyan} fontSize="11" fontWeight="800">Bez wymogu „poziomu wynalazczego”!</text>

        {/* Right: Industrial design */}
        <rect x="328" y="14" width="296" height="252" rx="14" fill={C.violetSoft} stroke={C.violetStroke} strokeWidth="1.5" />
        <text x="346" y="40" fill={C.violet} fontSize="13.5" fontWeight="800">WZÓR PRZEMYSŁOWY (Design)</text>
        <text x="346" y="58" fill={C.muted} fontSize="11" fontWeight="600">Art. 102–119 • Chroni WYGLĄD zewnętrzny</text>

        {/* Mini aesthetic shape illustration (lamp / shell) */}
        <rect x="346" y="70" width="260" height="62" rx="9" fill={C.panel} stroke={C.border} />
        <path d="M366 116 Q386 78 418 88 Q432 94 426 116 Z" fill={C.violetSoft} stroke={C.violet} strokeWidth="2.5" />
        <text x="444" y="96" fill={C.text} fontSize="11.5" fontWeight="800">Estetyczna obudowa</text>
        <text x="444" y="114" fill={C.muted} fontSize="10.5">Linie, kontury, kolory, faktura</text>

        <text x="346" y="156" fill={C.text} fontSize="11.5" fontWeight="700">✓ Nowy + INDYWIDUALNY CHARAKTER</text>
        <text x="346" y="176" fill={C.text} fontSize="11.5" fontWeight="700">✓ Ocenia: ZORIENTOWANY UŻYTKOWNIK</text>
        <text x="346" y="196" fill={C.text} fontSize="11.5" fontWeight="700">✓ Prawo z rejestracji: 25 lat (5×5 lat)</text>
        <text x="346" y="216" fill={C.emerald} fontSize="11.5" fontWeight="800">✓ Do 10 odmian w 1 podaniu! + 12 m. ulgi</text>
        <rect x="346" y="230" width="260" height="24" rx="6" fill={C.panel} />
        <text x="476" y="246" textAnchor="middle" fill={C.violet} fontSize="11" fontWeight="800">System rejestracyjny (szybki, bez badania nowości)</text>

        {/* Bottom 2 compact cards */}
        <rect x="16" y="280" width="296" height="116" rx="12" fill={C.emeraldSoft} stroke={C.emeraldStroke} strokeWidth="1.5" />
        <text x="34" y="304" fill={C.emerald} fontSize="12" fontWeight="800">KLAUZULA NAPRAW (Art. 106¹)</text>
        <text x="34" y="326" fill={C.text} fontSize="11">Wzór przemysłowy NIE blokuje produkcji</text>
        <text x="34" y="344" fill={C.text} fontSize="11">części zamiennych (błotnik, reflektor auta),</text>
        <text x="34" y="362" fill={C.text} fontSize="11">jeśli służą naprawie wytworu złożonego</text>
        <text x="34" y="380" fill={C.emerald} fontSize="11" fontWeight="700">i przywracają wygląd początkowy!</text>

        <rect x="328" y="280" width="296" height="116" rx="12" fill={C.amberSoft} stroke={C.amberStroke} strokeWidth="1.5" />
        <text x="346" y="304" fill={C.amber} fontSize="12" fontWeight="800">TOPOGRAFIA UKŁADU SCALONEGO (Art. 196+)</text>
        <text x="346" y="326" fill={C.text} fontSize="11">• Układ 3D elementów półprzewodnika</text>
        <text x="346" y="344" fill={C.amber} fontSize="11.5" fontWeight="800">• 10 lat OD KOŃCA ROKU KALENDARZOWEGO</text>
        <text x="346" y="362" fill={C.text} fontSize="11">• Zgłoszenie do 2 lat od wejścia na rynek</text>
        <text x="346" y="380" fill={C.text} fontSize="11">• 1 zgłoszenie = 1 topografia (Art. 202 ust. 3)</text>
      </g>
    </SvgFrame>
  );
}

// 8. Znak towarowy + 4 urzędy IP
function DiagramTrademarkOffices() {
  const offices = [
    { x: 16, y: 204, code: 'UPRP', city: 'WARSZAWA', desc: 'Polska • Prezesa powołuje Premier', note: 'Nadzór: min. ds. gospodarki', col: C.cobalt, soft: C.cobaltSoft, stroke: C.cobaltStroke },
    { x: 328, y: 204, code: 'EPO', city: 'MONACHIUM', desc: 'Patenty europejskie (EPC)', note: 'Poza strukturą UE!', col: C.cyan, soft: C.cyanSoft, stroke: C.cyanStroke },
    { x: 16, y: 306, code: 'EUIPO', city: 'ALICANTE', desc: 'Unijne znaki towarowe i wzory', note: 'Hiszpania • Agencja UE', col: C.violet, soft: C.violetSoft, stroke: C.violetStroke },
    { x: 328, y: 306, code: 'WIPO', city: 'GENEWA', desc: 'Światowa Org. Własności Intelek.', note: 'ONZ • System PCT / Madryt', col: C.emerald, soft: C.emeraldSoft, stroke: C.emeraldStroke },
  ];

  return (
    <SvgFrame title="Cykl życia znaku towarowego oraz 4 urzędy własności przemysłowej">
      <g fontFamily={FONT}>
        {/* Top trademark lifecycle */}
        <rect x="16" y="14" width="608" height="170" rx="14" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
        <text x="34" y="38" fill={C.cobalt} fontSize="12.5" fontWeight="800">ZNAK TOWAROWY — 3 LICZBY, KTÓRE MUSISZ ZNAĆ (Art. 120–169)</text>

        <rect x="34" y="54" width="174" height="74" rx="10" fill={C.amberSoft} stroke={C.amberStroke} />
        <text x="121" y="82" textAnchor="middle" fill={C.amber} fontSize="21" fontWeight="800">3 MIESIĄCE</text>
        <text x="121" y="102" textAnchor="middle" fill={C.text} fontSize="11" fontWeight="700">Termin na SPRZECIW</text>
        <text x="121" y="118" textAnchor="middle" fill={C.muted} fontSize="10">od ogłoszenia w BUP</text>

        <polygon points="214,86 228,91 214,96" fill={C.muted} />

        <rect x="234" y="54" width="174" height="74" rx="10" fill={C.roseSoft} stroke={C.roseStroke} />
        <text x="321" y="82" textAnchor="middle" fill={C.rose} fontSize="21" fontWeight="800">5 LAT</text>
        <text x="321" y="102" textAnchor="middle" fill={C.text} fontSize="11" fontWeight="700">Ciągłe nieużywanie</text>
        <text x="321" y="118" textAnchor="middle" fill={C.muted} fontSize="10">→ WYGAŚNIĘCIE znaku!</text>

        <polygon points="414,86 428,91 414,96" fill={C.muted} />

        <rect x="434" y="54" width="174" height="74" rx="10" fill={C.emeraldSoft} stroke={C.emeraldStroke} />
        <text x="521" y="82" textAnchor="middle" fill={C.emerald} fontSize="21" fontWeight="800">10 LAT × ∞</text>
        <text x="521" y="102" textAnchor="middle" fill={C.text} fontSize="11" fontWeight="700">Odnawiane bez końca</text>
        <text x="521" y="118" textAnchor="middle" fill={C.muted} fontSize="10">Ocenia: przeciętny odbiorca</text>

        <text x="320" y="152" textAnchor="middle" fill={C.text} fontSize="11.5" fontWeight="700">
          Oznaczenie geograficzne (Art. 174): prawo z rejestracji BEZTERMINOWE • Przedawnienie naruszeń (Art. 289): 3 lata (maks. 5 lat)
        </text>
        <text x="320" y="170" textAnchor="middle" fill={C.amber} fontSize="11" fontWeight="700">
          Uwaga: Komitet Główny OWoW = Ostrów Wielkopolski  |  PZSWiR i UPRP = Warszawa
        </text>

        {/* 4 Offices grid */}
        {offices.map((o) => (
          <g key={o.code}>
            <rect x={o.x} y={o.y} width="296" height="90" rx="12" fill={o.soft} stroke={o.stroke} strokeWidth="1.5" />
            <rect x={o.x + 14} y={o.y + 14} width="70" height="28" rx="7" fill={o.col} />
            <text x={o.x + 49} y={o.y + 33} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="800">{o.code}</text>
            <text x={o.x + 96} y={o.y + 34} fill={C.text} fontSize="15" fontWeight="800">{o.city}</text>
            <text x={o.x + 14} y={o.y + 59} fill={C.text} fontSize="11.5" fontWeight="700">{o.desc}</text>
            <text x={o.x + 14} y={o.y + 77} fill={C.muted} fontSize="10.5">{o.note}</text>
          </g>
        ))}
      </g>
    </SvgFrame>
  );
}

// 9. Orłowski cz. 1 — 6 Pierwszych w Dziejach + Heron
function DiagramOrlowskiAntiquity() {
  const firsts = [
    { x: 16, y: 50, tag: 'PRADZIEJE', title: 'Pięściak', desc: 'Najdłużej królował', sub: 'uniwersalne narzędzie', col: C.violet },
    { x: 224, y: 50, tag: '1. MASZYNA', title: 'Łuk', desc: 'Magazynuje energię', sub: '→ czas → malowidła!', col: C.cobalt },
    { x: 432, y: 50, tag: '1. SIŁA PRZYRODY', title: 'Żagiel (Egipt)', desc: 'Wiatr w służbie ludzi', sub: 'Nil = też geometria', col: C.cyan },
    { x: 16, y: 166, tag: '1. MASZ. PRODUKC.', title: 'Koło garncarskie', desc: 'Sumerowie (Mezopot.)', sub: 'też cegła palona, brąz', col: C.emerald },
    { x: 224, y: 166, tag: '1. MAT. SZTUCZNY', title: 'Szkło (Fenicja)', desc: 'Dmuchanie szkła +', sub: 'alfabet fenicki', col: C.amber },
    { x: 432, y: 166, tag: 'METAL DEMOKRAT.', title: 'Żelazo (Armenia)', desc: 'Pospolite rudy (tanie)', sub: 'wada: rdzewieje', col: C.rose },
  ];

  return (
    <SvgFrame title="6 Pierwszych w dziejach wg B. Orłowskiego oraz zagadka kuli parowej Herona">
      <g fontFamily={FONT}>
        <text x="320" y="30" textAnchor="middle" fill={C.violet} fontSize="12" fontWeight="800" letterSpacing="0.6">
          „6 PIERWSZYCH W DZIEJACH” — NAJCZĘSTSZE PYTANIA Z ROZDZ. I–VIII ORŁOWSKIEGO
        </text>

        {firsts.map((f) => (
          <g key={f.title}>
            <rect x={f.x} y={f.y} width="192" height="102" rx="12" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
            <rect x={f.x + 12} y={f.y + 10} width="138" height="20" rx="5" fill={f.col} opacity="0.18" />
            <text x={f.x + 18} y={f.y + 24} fill={f.col} fontSize="10" fontWeight="800">{f.tag}</text>
            <text x={f.x + 12} y={f.y + 52} fill={C.text} fontSize="14.5" fontWeight="800">{f.title}</text>
            <text x={f.x + 12} y={f.y + 72} fill={C.text} fontSize="11">{f.desc}</text>
            <text x={f.x + 12} y={f.y + 89} fill={C.muted} fontSize="10.5">{f.sub}</text>
          </g>
        ))}

        {/* Bottom causal insight: Heron vs Slavery + Greece/Rome */}
        <rect x="16" y="284" width="608" height="112" rx="14" fill={C.violetSoft} stroke={C.violetStroke} strokeWidth="1.5" />
        <text x="34" y="308" fill={C.violet} fontSize="12" fontWeight="800">GRECJA I RZYM: DLACZEGO REWOLUCJA PAROWA NIE ZACZĘŁA SIĘ W STAROŻYTNOŚCI?</text>

        <rect x="34" y="320" width="168" height="62" rx="8" fill={C.panel} stroke={C.border} />
        <text x="118" y="342" textAnchor="middle" fill={C.text} fontSize="12" fontWeight="800">Kula parowa Herona</text>
        <text x="118" y="360" textAnchor="middle" fill={C.muted} fontSize="10.5">I w. n.e. • Została tylko</text>
        <text x="118" y="374" textAnchor="middle" fill={C.muted} fontSize="10.5">„zabawką świątynną”</text>

        <polygon points="208,346 222,351 208,356" fill={C.rose} />

        <rect x="228" y="320" width="174" height="62" rx="8" fill={C.roseSoft} stroke={C.roseStroke} />
        <text x="315" y="342" textAnchor="middle" fill={C.rose} fontSize="12" fontWeight="800">NIEWOLNICTWO</text>
        <text x="315" y="360" textAnchor="middle" fill={C.text} fontSize="10.5">Tania siła mięśni = brak</text>
        <text x="315" y="374" textAnchor="middle" fill={C.text} fontSize="10.5">potrzeby maszyn parowych</text>

        <rect x="418" y="320" width="190" height="62" rx="8" fill={C.panel} stroke={C.border} />
        <text x="430" y="339" fill={C.text} fontSize="11" fontWeight="800">Pełniaki Antyku:</text>
        <text x="430" y="356" fill={C.muted} fontSize="10.5">• Asyria: 1. akwedukt (Niniwa)</text>
        <text x="430" y="371" fill={C.muted} fontSize="10.5">• Rzym: beton, drogi, hypokaustum</text>
      </g>
    </SvgFrame>
  );
}

// 10. Orłowski cz. 2 — Szlak z Chin do Europy + 3 Mity obalone
function DiagramOrlowskiChinaRenaissance() {
  return (
    <SvgFrame title="Transfer wynalazków z Chin do Europy i 3 mity obalone przez B. Orłowskiego">
      <g fontFamily={FONT}>
        {/* Top flow: Outside Antiquity -> China -> Arabs -> Europe */}
        <rect x="16" y="14" width="608" height="196" rx="14" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
        <text x="34" y="38" fill={C.violet} fontSize="12" fontWeight="800">SZLAK TECHNIKI (ROZDZ. IX–XI): JAK CHINY I STEP ZMIENIŁY EUROPĘ</text>

        <rect x="30" y="54" width="132" height="140" rx="10" fill={C.amberSoft} stroke={C.amberStroke} />
        <text x="96" y="76" textAnchor="middle" fill={C.amber} fontSize="11.5" fontWeight="800">LUDY POZA</text>
        <text x="96" y="92" textAnchor="middle" fill={C.amber} fontSize="11.5" fontWeight="800">ANTYKIEM</text>
        <text x="42" y="116" fill={C.text} fontSize="11" fontWeight="700">• Celtowie:</text>
        <text x="42" y="132" fill={C.muted} fontSize="10.5">  MYDŁO!</text>
        <text x="42" y="154" fill={C.text} fontSize="11" fontWeight="700">• Step:</text>
        <text x="42" y="170" fill={C.muted} fontSize="10.5">  Strzemię, siodło</text>
        <text x="42" y="184" fill={C.muted} fontSize="10.5">  → feudalizm</text>

        <polygon points="166,119 178,124 166,129" fill={C.violet} />

        <rect x="182" y="54" width="166" height="140" rx="10" fill={C.violetSoft} stroke={C.violetStroke} />
        <text x="265" y="76" textAnchor="middle" fill={C.violet} fontSize="12" fontWeight="800">CHINY (Centrum!)</text>
        <text x="194" y="98" fill={C.text} fontSize="11">• CHOMĄTO (łopatki!)</text>
        <text x="194" y="115" fill={C.text} fontSize="11">• Papier + banknoty</text>
        <text x="194" y="132" fill={C.text} fontSize="11">• Druk + Pi Szeng (glina)</text>
        <text x="194" y="149" fill={C.text} fontSize="11">• Proch, rakiety, kompas</text>
        <text x="194" y="166" fill={C.text} fontSize="11">• Jedwab, porcelana</text>
        <text x="194" y="183" fill={C.text} fontSize="11">• Czuko Liang (taczki)</text>

        <polygon points="352,119 364,124 352,129" fill={C.violet} />

        <rect x="368" y="54" width="110" height="140" rx="10" fill={C.cyanSoft} stroke={C.cyanStroke} />
        <text x="423" y="76" textAnchor="middle" fill={C.cyan} fontSize="11.5" fontWeight="800">ARABOWIE</text>
        <text x="423" y="98" textAnchor="middle" fill={C.text} fontSize="10.5" fontWeight="700">Samarkanda</text>
        <text x="423" y="115" textAnchor="middle" fill={C.muted} fontSize="10.5">przekazali papier</text>
        <text x="423" y="130" textAnchor="middle" fill={C.muted} fontSize="10.5">do Hiszpanii</text>
        <text x="423" y="156" textAnchor="middle" fill={C.amber} fontSize="10" fontWeight="700">Ale kompas trafił</text>
        <text x="423" y="170" textAnchor="middle" fill={C.amber} fontSize="10" fontWeight="700">do Europy szybciej!</text>

        <polygon points="482,119 494,124 482,129" fill={C.violet} />

        <rect x="498" y="54" width="112" height="140" rx="10" fill={C.emeraldSoft} stroke={C.emeraldStroke} />
        <text x="554" y="76" textAnchor="middle" fill={C.emerald} fontSize="11.5" fontWeight="800">EUROPA</text>
        <text x="508" y="98" fill={C.text} fontSize="10.5">• Gutenberg</text>
        <text x="508" y="114" fill={C.text} fontSize="10.5">• Wiatraki (FR/NL)</text>
        <text x="508" y="130" fill={C.text} fontSize="10.5">• Zegar wieżowy</text>
        <text x="508" y="146" fill={C.text} fontSize="10.5">• Huygens (wah.)</text>
        <text x="508" y="162" fill={C.text} fontSize="10.5">• Pascal, Guericke</text>
        <text x="508" y="178" fill={C.text} fontSize="10.5">• Boratyni (PL!)</text>

        {/* Bottom: 3 Myths Debunked */}
        <text x="320" y="236" textAnchor="middle" fill={C.rose} fontSize="12" fontWeight="800">
          3 MITY OBALONE PRZEZ ORŁOWSKIEGO (ULUBIONE PUŁAPKI I ETAPU!)
        </text>

        {[
          { x: 16, myth: '✗ Zbroja płytowa = średniowiecze', truth: '✓ TO ODRODZENIE!', sub: 'W średniowieczu były kolczugi' },
          { x: 224, myth: '✗ Kopernik zbudował wodociąg', truth: '✓ POWSTAŁ PO JEGO ŚMIERCI!', sub: 'We Fromborku (brak dowodów)' },
          { x: 432, myth: '✗ Leonardo zmienił technikę', truth: '✓ SZYFROWAŁ NOTATKI!', sub: 'Odkryto je dopiero w XIX w.' },
        ].map((m) => (
          <g key={m.myth}>
            <rect x={m.x} y="250" width="192" height="144" rx="12" fill={C.panel} stroke={C.roseStroke} strokeWidth="1.5" />
            <rect x={m.x + 10} y="262" width="172" height="38" rx="7" fill={C.roseSoft} />
            <text x={m.x + 96} y="285" textAnchor="middle" fill={C.rose} fontSize="10.5" fontWeight="800">{m.myth}</text>
            <rect x={m.x + 10} y="310" width="172" height="44" rx="7" fill={C.emeraldSoft} />
            <text x={m.x + 96} y="336" textAnchor="middle" fill={C.emerald} fontSize="11.5" fontWeight="800">{m.truth}</text>
            <text x={m.x + 96} y="376" textAnchor="middle" fill={C.muted} fontSize="10.5">{m.sub}</text>
          </g>
        ))}
      </g>
    </SvgFrame>
  );
}

// 11. Orłowski cz. 3 — Pętla Rewolucji Przemysłowej + Żelbet
function DiagramIndustrialLoop() {
  return (
    <SvgFrame title="Łańcuch przyczynowy rewolucji przemysłowej oraz zasada działania żelbetu">
      <g fontFamily={FONT}>
        {/* Causal loop */}
        <rect x="16" y="14" width="608" height="248" rx="14" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
        <text x="34" y="38" fill={C.cobalt} fontSize="12" fontWeight="800">JAK ZACZĘŁA SIĘ REWOLUCJA PRZEMYSŁOWA (ŁAŃCUCH PRZYCZYNOWY)</text>

        {/* Row 1 of chain */}
        <rect x="32" y="54" width="174" height="68" rx="10" fill={C.amberSoft} stroke={C.amberStroke} />
        <text x="119" y="76" textAnchor="middle" fill={C.amber} fontSize="12" fontWeight="800">1. BRAK LASÓW (Anglia)</text>
        <text x="119" y="95" textAnchor="middle" fill={C.text} fontSize="10.5">Kończy się węgiel drzewny</text>
        <text x="119" y="110" textAnchor="middle" fill={C.muted} fontSize="10">→ Darby I: wytop na KOKSIE</text>

        <polygon points="212,83 226,88 212,93" fill={C.cobalt} />

        <rect x="232" y="54" width="176" height="68" rx="10" fill={C.cyanSoft} stroke={C.cyanStroke} />
        <text x="320" y="76" textAnchor="middle" fill={C.cyan} fontSize="12" fontWeight="800">2. ZALANE KOPALNIE</text>
        <text x="320" y="95" textAnchor="middle" fill={C.text} fontSize="10.5">Głębsze szyby = woda grunt.</text>
        <text x="320" y="110" textAnchor="middle" fill={C.muted} fontSize="10">→ Pompy: Savery, Newcomen</text>

        <polygon points="414,83 428,88 414,93" fill={C.cobalt} />

        <rect x="434" y="54" width="174" height="68" rx="10" fill={C.cobaltSoft} stroke={C.cobaltStroke} />
        <text x="521" y="76" textAnchor="middle" fill={C.cobalt} fontSize="12" fontWeight="800">3. JAMES WATT (1769–85)</text>
        <text x="521" y="95" textAnchor="middle" fill={C.text} fontSize="10.5">Skraplacz + RUCH OBROTOWY</text>
        <text x="521" y="110" textAnchor="middle" fill={C.muted} fontSize="10">→ Fabryki już nie nad rzeką!</text>

        {/* Down arrow on right */}
        <polygon points="516,128 521,142 526,128" fill={C.violet} />

        {/* Row 2 of chain */}
        <rect x="434" y="148" width="174" height="96" rx="10" fill={C.violetSoft} stroke={C.violetStroke} />
        <text x="521" y="170" textAnchor="middle" fill={C.violet} fontSize="12" fontWeight="800">4. KOLEJ I STATKI</text>
        <text x="446" y="190" fill={C.text} fontSize="10.5">• 1804 Trevithick (1. kolej)</text>
        <text x="446" y="206" fill={C.text} fontSize="10.5">• 1807 Fulton (parostatek)</text>
        <text x="446" y="222" fill={C.text} fontSize="10.5">• 1825/30 Stephenson</text>
        <text x="446" y="236" fill={C.amber} fontSize="10" fontWeight="700">PL: 1788 Tarnowskie Góry!</text>

        <polygon points="428,191 414,196 428,201" fill={C.violet} />

        <rect x="232" y="148" width="176" height="96" rx="10" fill={C.emeraldSoft} stroke={C.emeraldStroke} />
        <text x="320" y="170" textAnchor="middle" fill={C.emerald} fontSize="12" fontWeight="800">5. STAL I CHEMIA</text>
        <text x="244" y="190" fill={C.text} fontSize="10.5">• 1856 Bessemer (20 min!)</text>
        <text x="244" y="206" fill={C.text} fontSize="10.5">• 1862 Parkes / 1870 Hyatt</text>
        <text x="244" y="222" fill={C.text} fontSize="10.5">• 1867 Nobel (dynamit)</text>
        <text x="244" y="236" fill={C.muted} fontSize="10">• 1824 Aspdin (cement)</text>

        <polygon points="226,191 212,196 226,201" fill={C.emerald} />

        <rect x="32" y="148" width="174" height="96" rx="10" fill={C.cobaltSoft} stroke={C.cobaltStroke} />
        <text x="119" y="170" textAnchor="middle" fill={C.cobalt} fontSize="12" fontWeight="800">6. PRĄD I ŁĄCZNOŚĆ</text>
        <text x="44" y="190" fill={C.text} fontSize="10.5">• 1831 Faraday (indukcja)</text>
        <text x="44" y="206" fill={C.text} fontSize="10.5">• 1844 Morse („odległość”)</text>
        <text x="44" y="222" fill={C.text} fontSize="10.5">• 1876 Bell • 1879 Edison</text>
        <text x="44" y="236" fill={C.text} fontSize="10.5">• 1885–86 Daimler / Benz</text>

        {/* Bottom mini diagram: Why reinforced concrete (żelbet) works */}
        <rect x="16" y="276" width="608" height="120" rx="14" fill={C.card} stroke={C.border} strokeWidth="1.5" />
        <text x="34" y="300" fill={C.text} fontSize="12" fontWeight="800">DLACZEGO ŻELBET (J. MONIER 1867) ZMIENIŁ BUDOWNICTWO?</text>

        {/* Beam illustration */}
        <rect x="34" y="316" width="268" height="58" rx="6" fill={C.panel} stroke={C.border} strokeWidth="2" />
        <text x="168" y="335" textAnchor="middle" fill={C.cobalt} fontSize="10.5" fontWeight="800">GÓRA BELKI: ŚCISKANIE → BETON (mocny!)</text>
        <line x1="48" y1="358" x2="288" y2="358" stroke={C.amber} strokeWidth="5" strokeLinecap="round" />
        <text x="168" y="352" textAnchor="middle" fill={C.amber} fontSize="10" fontWeight="800">DÓŁ BELKI: ROZCIĄGANIE → PRĘTY ŻELAZNE</text>

        <text x="322" y="330" fill={C.text} fontSize="11.5" fontWeight="700">Beton jest świetny na ściskanie,</text>
        <text x="322" y="348" fill={C.rose} fontSize="11.5" fontWeight="800">ale 10× słabszy na rozciąganie!</text>
        <text x="322" y="368" fill={C.muted} fontSize="11">Ogrodnik Monier dodał siatkę z drutu do</text>
        <text x="322" y="384" fill={C.muted} fontSize="11">betonowych donic → narodził się żelbet.</text>
      </g>
    </SvgFrame>
  );
}

// 12. 7 Polaków + XX wiek
function DiagramOrlowskiXxPolacy() {
  const poles = [
    { x: 16, y: 46, name: 'I. Łukasiewicz', hit: 'Lampa naftowa (1853)', sub: 'Kopalnia Bóbrka 1854' },
    { x: 224, y: 46, name: 'S. Kierbedź', hit: 'Mosty kratownicowe', sub: 'i kesony pneumatyczne' },
    { x: 432, y: 46, name: 'S. Drzewiecki', hit: 'Wyrzutnie torpedowe', sub: 'okręty podwodne' },
    { x: 16, y: 126, name: 'I. Mościcki', hit: 'Azot z powietrza (1910)', sub: '+ kondensatory wys. nap.' },
    { x: 224, y: 126, name: 'J. Szczepanik', hit: 'Film barwny, telektroskop', sub: '„Polski Edison”' },
    { x: 432, y: 126, name: 'S. Bryła', hit: '1. most spawany (1928)', sub: 'na Słudwi + przepisy' },
  ];

  return (
    <SvgFrame title="7 polskich wynalazców u B. Orłowskiego oraz oś przełomów XX wieku">
      <g fontFamily={FONT}>
        <text x="320" y="28" textAnchor="middle" fill={C.rose} fontSize="12" fontWeight="800" letterSpacing="0.6">
          „SIÓDEMKA PEWNIAKÓW” — POLSCY WYNALAZCY Z KSIĄŻKI B. ORŁOWSKIEGO
        </text>

        {poles.map((p) => (
          <g key={p.name}>
            <rect x={p.x} y={p.y} width="192" height="68" rx="10" fill={C.panel} stroke={C.roseStroke} strokeWidth="1.3" />
            <text x={p.x + 12} y={p.y + 22} fill={C.rose} fontSize="12.5" fontWeight="800">{p.name}</text>
            <text x={p.x + 12} y={p.y + 41} fill={C.text} fontSize="11" fontWeight="700">{p.hit}</text>
            <text x={p.x + 12} y={p.y + 57} fill={C.muted} fontSize="10">{p.sub}</text>
          </g>
        ))}

        {/* 7th Polish entry spanning full width */}
        <rect x="16" y="206" width="608" height="44" rx="10" fill={C.roseSoft} stroke={C.roseStroke} strokeWidth="1.5" />
        <text x="320" y="233" textAnchor="middle" fill={C.text} fontSize="12.5" fontWeight="800">
          7. J. GROSZKOWSKI i S. RYŻKO — polscy współtwórcy radaru i pionierzy radiotechniki!
        </text>

        {/* Bottom XX-century timeline */}
        <rect x="16" y="264" width="608" height="132" rx="14" fill={C.panel} stroke={C.border} strokeWidth="1.5" />
        <text x="34" y="288" fill={C.violet} fontSize="12" fontWeight="800">OŚ PRZEŁOMÓW XX WIEKU (ROZDZ. XVII–XX)</text>

        <line x1="42" y1="334" x2="598" y2="334" stroke={C.violet} strokeWidth="3" strokeLinecap="round" />

        {[
          { x: 56, y: '1895', t: 'Kino / Radio' },
          { x: 142, y: '1903', t: 'Br. Wright' },
          { x: 230, y: '1919', t: 'Alcock & Brown' },
          { x: 320, y: '1942', t: 'Reaktor Fermi' },
          { x: 408, y: '1948', t: 'Tranzystor' },
          { x: 496, y: '1960', t: 'Laser / Trieste' },
          { x: 584, y: '1969', t: 'Księżyc' },
        ].map((e) => (
          <g key={e.y}>
            <circle cx={e.x} cy="334" r="7" fill={C.violet} />
            <text x={e.x} y="316" textAnchor="middle" fill={C.violet} fontSize="11" fontWeight="800">{e.y}</text>
            <text x={e.x} y="357" textAnchor="middle" fill={C.text} fontSize="9.8" fontWeight="700">{e.t}</text>
          </g>
        ))}

        <text x="320" y="384" textAnchor="middle" fill={C.amber} fontSize="11" fontWeight="700">
          Uwaga: Sputnik 1 = 4 X 1957 (w druku Orłowskiego 1993 błąd „1956”) • Ford taśma = 1913 • Nylon = 1937
        </text>
      </g>
    </SvgFrame>
  );
}

// 13. 10 Pułapek I etapu
function DiagramTenTraps() {
  const traps = [
    ['Znak towarowy to projekt wynalazczy', 'NIE! Projekty = 5 (bez znaku i geogr.)'],
    ['Patent można dostać na sposób leczenia', 'NIE! Lek/sprzęt TAK, metoda leczenia NIE'],
    ['Licencję otwartą można wycofać', 'NIE! Nieodwołalna + daje −50% opłat'],
    ['Licencja przymusowa może być wyłączna', 'NIGDY! Zawsze niewyłączna i odpłatna'],
    ['Topografia 10 lat od daty zgłoszenia', 'NIE! Od KOŃCA ROKU kalendarzowego'],
    ['Wzór użytkowy dopuszcza 10 odmian', 'NIE! Tylko WZÓR PRZEMYSŁOWY (do 10)'],
    ['EUIPO ma siedzibę w Monachium', 'NIE! Monachium=EPO, Alicante=EUIPO'],
    ['Zbroja płytowa to średniowiecze', 'NIE! Odrodzenie (w średn. kolczugi)'],
    ['Kopernik zbudował wodociąg Frombork', 'NIE! Powstał PO śmierci Kopernika'],
    ['Lindbergh 1. przeleciał Atlantyk', 'NIE! Alcock i Brown (1919 — 8 lat wcześniej)'],
  ];

  return (
    <SvgFrame title="10 najczęstszych pułapek testów wielokrotnego wyboru na I etapie OWoW" viewBox="0 0 640 422">
      <g fontFamily={FONT}>
        <rect x="16" y="10" width="296" height="28" rx="7" fill={C.roseSoft} stroke={C.roseStroke} />
        <text x="164" y="28" textAnchor="middle" fill={C.rose} fontSize="11.5" fontWeight="800">✗ TYPOWA PUŁAPKA W TEŚCIE</text>

        <rect x="328" y="10" width="296" height="28" rx="7" fill={C.emeraldSoft} stroke={C.emeraldStroke} />
        <text x="476" y="28" textAnchor="middle" fill={C.emerald} fontSize="11.5" fontWeight="800">✓ PRAWDA (ZAZNACZ TAK!)</text>

        {traps.map(([bad, good], idx) => {
          const y = 46 + idx * 36.5;
          return (
            <g key={bad}>
              <rect x="16" y={y} width="296" height="31" rx="7" fill={C.panel} stroke={C.roseStroke} strokeWidth="1" />
              <text x="26" y={y + 20} fill={C.text} fontSize="10.8" fontWeight="600">{idx + 1}. {bad}</text>

              <polygon points={`315,${y + 11} 325,${y + 15.5} 315,${y + 20}`} fill={C.amber} />

              <rect x="328" y={y} width="296" height="31" rx="7" fill={C.emeraldSoft} stroke={C.emeraldStroke} strokeWidth="1" />
              <text x="338" y={y + 20} fill={C.text} fontSize="10.8" fontWeight="700">{good}</text>
            </g>
          );
        })}
      </g>
    </SvgFrame>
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
