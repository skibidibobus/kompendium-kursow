/**
 * Vector SVG diagrams for Informatyka (Matura Rozszerzona — Formuła 2023).
 * Uses theme CSS variables so every diagram adapts cleanly to Focus (dark) and Papier (light).
 */
export const INFORMATYKA_DIAGRAMS = {
  'svg-inf-01-arkusz': () => (
    <svg viewBox="0 0 540 205" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="18" width="155" height="165" rx="10" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2" />
      <text x="93" y="42" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="700">1. Teoria i Ślad</text>
      <text x="93" y="62" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">~14–18 pkt (CKE)</text>
      <text x="28" y="88" fill="var(--text)" fontSize="10.5">• Pseudokod i ślad</text>
      <text x="28" y="108" fill="var(--text)" fontSize="10.5">• Drzewa rekurencji</text>
      <text x="28" y="128" fill="var(--text)" fontSize="10.5">• Systemy (2, 3, 8, 16)</text>
      <text x="28" y="148" fill="var(--text)" fontSize="10.5">• Złożoność O(·) i sieci</text>
      <text x="28" y="168" fill="var(--success)" fontSize="10.5" fontWeight="700">Cel: 0 błędów „na sucho”</text>

      <rect x="192" y="18" width="155" height="165" rx="10" fill="var(--bg-card)" stroke="var(--success)" strokeWidth="2" />
      <text x="269" y="42" textAnchor="middle" fill="var(--success)" fontSize="12" fontWeight="700">2. Programowanie C++</text>
      <text x="269" y="62" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">~12–14 pkt (pliki .txt)</text>
      <text x="204" y="88" fill="var(--text)" fontSize="10.5">• ifstream / getline</text>
      <text x="204" y="108" fill="var(--text)" fontSize="10.5">• vector, string, map</text>
      <text x="204" y="128" fill="var(--text)" fontSize="10.5">• Test na *_przyklad.txt</text>
      <text x="204" y="148" fill="var(--text)" fontSize="10.5">• Przełączenie na dane</text>
      <text x="204" y="168" fill="var(--success)" fontSize="10.5" fontWeight="700">Zapis do wynikiX.txt</text>

      <rect x="368" y="18" width="155" height="165" rx="10" fill="var(--bg-card)" stroke="var(--border)" strokeWidth="2" />
      <text x="445" y="42" textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">3. Excel + SQL</text>
      <text x="445" y="62" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">~18–22 pkt (2 zadania)</text>
      <text x="380" y="88" fill="var(--text)" fontSize="10.5">• Excel: symulacje $A$1</text>
      <text x="380" y="108" fill="var(--text)" fontSize="10.5">• Wykres: osie + tytuł</text>
      <text x="380" y="128" fill="var(--text)" fontSize="10.5">• SQL: JOIN + GROUP BY</text>
      <text x="380" y="148" fill="var(--text)" fontSize="10.5">• Oddanie plików źródł.</text>
      <text x="380" y="168" fill="var(--accent)" fontSize="10.5" fontWeight="700">Łącznie: 50 pkt / 210 min</text>
    </svg>
  ),

  'svg-inf-02-horner': () => (
    <svg viewBox="0 0 540 160" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="270" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Schemat Hornera: zamiana (1101)₂ → system dziesiętny w O(k)
      </text>
      {[
        { x: 30, step: 'Start', val: 'w = 0', calc: 'bit c₀ = 1', res: 'w = 0·2 + 1 = 1' },
        { x: 158, step: 'Krok 2', val: 'w = 1', calc: 'bit c₁ = 1', res: 'w = 1·2 + 1 = 3' },
        { x: 286, step: 'Krok 3', val: 'w = 3', calc: 'bit c₂ = 0', res: 'w = 3·2 + 0 = 6' },
        { x: 414, step: 'Krok 4', val: 'w = 6', calc: 'bit c₃ = 1', res: 'w = 6·2 + 1 = 13' },
      ].map((b, i) => (
        <g key={i}>
          <rect x={b.x} y="38" width="102" height="98" rx="8" fill="var(--bg-card)" stroke={i === 3 ? 'var(--success)' : 'var(--accent)'} strokeWidth="1.8" />
          <text x={b.x + 51} y="56" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5" fontWeight="700">{b.step}</text>
          <text x={b.x + 51} y="75" textAnchor="middle" fill="var(--text)" fontSize="11">{b.val}</text>
          <text x={b.x + 51} y="94" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">{b.calc}</text>
          <text x={b.x + 51} y="118" textAnchor="middle" fill={i === 3 ? 'var(--success)' : 'var(--text)'} fontSize="10.5" fontWeight="700">{b.res}</text>
          {i < 3 && (
            <line x1={b.x + 104} y1="87" x2={b.x + 126} y2="87" stroke="var(--text-muted)" strokeWidth="2" />
          )}
        </g>
      ))}
    </svg>
  ),

  'svg-inf-03-bramki': () => (
    <svg viewBox="0 0 540 165" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="270" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Podstawowe bramki logiczne na maturze CKE
      </text>
      {/* AND */}
      <g transform="translate(22, 36)">
        <line x1="0" y1="22" x2="26" y2="22" stroke="var(--text)" strokeWidth="2" />
        <line x1="0" y1="48" x2="26" y2="48" stroke="var(--text)" strokeWidth="2" />
        <path d="M 26 10 L 58 10 A 25 25 0 0 1 58 60 L 26 60 Z" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2.2" />
        <line x1="83" y1="35" x2="110" y2="35" stroke="var(--accent)" strokeWidth="2" />
        <text x="52" y="39" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">AND</text>
        <text x="55" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Y = A · B</text>
      </g>
      {/* OR */}
      <g transform="translate(154, 36)">
        <line x1="0" y1="22" x2="30" y2="22" stroke="var(--text)" strokeWidth="2" />
        <line x1="0" y1="48" x2="30" y2="48" stroke="var(--text)" strokeWidth="2" />
        <path d="M 24 10 Q 40 35 24 60 Q 64 60 84 35 Q 64 10 24 10 Z" fill="var(--bg-card)" stroke="var(--success)" strokeWidth="2.2" />
        <line x1="84" y1="35" x2="110" y2="35" stroke="var(--success)" strokeWidth="2" />
        <text x="54" y="39" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">OR</text>
        <text x="55" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Y = A + B</text>
      </g>
      {/* NOT */}
      <g transform="translate(286, 36)">
        <line x1="0" y1="35" x2="26" y2="35" stroke="var(--text)" strokeWidth="2" />
        <polygon points="26,12 26,58 72,35" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2.2" />
        <circle cx="77" cy="35" r="5" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2.2" />
        <line x1="82" y1="35" x2="110" y2="35" stroke="var(--accent)" strokeWidth="2" />
        <text x="46" y="39" textAnchor="middle" fill="var(--text)" fontSize="10" fontWeight="700">NOT</text>
        <text x="55" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Y = ¬A</text>
      </g>
      {/* XOR */}
      <g transform="translate(412, 36)">
        <line x1="0" y1="22" x2="26" y2="22" stroke="var(--text)" strokeWidth="2" />
        <line x1="0" y1="48" x2="26" y2="48" stroke="var(--text)" strokeWidth="2" />
        <path d="M 18 10 Q 34 35 18 60" fill="none" stroke="var(--success)" strokeWidth="2" />
        <path d="M 26 10 Q 42 35 26 60 Q 66 60 84 35 Q 66 10 26 10 Z" fill="var(--bg-card)" stroke="var(--success)" strokeWidth="2.2" />
        <line x1="84" y1="35" x2="110" y2="35" stroke="var(--success)" strokeWidth="2" />
        <text x="54" y="39" textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">XOR</text>
        <text x="55" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">Y = A ⊕ B</text>
      </g>
    </svg>
  ),

  'svg-inf-05-bsearch': () => (
    <svg viewBox="0 0 540 165" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="270" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Wyszukiwanie binarne: szukamy x = 23 w posortowanej tablicy (O(log n))
      </text>
      {[2, 5, 8, 12, 16, 23, 38, 56, 72].map((val, idx) => {
        const x = 36 + idx * 52;
        const isMid = val === 23;
        const isDiscarded = idx < 4;
        return (
          <g key={idx}>
            <rect
              x={x}
              y="48"
              width="46"
              height="40"
              rx="6"
              fill={isMid ? 'rgba(16, 185, 129, 0.2)' : 'var(--bg-card)'}
              stroke={isMid ? 'var(--success)' : isDiscarded ? 'var(--border)' : 'var(--accent)'}
              strokeWidth={isMid ? '2.4' : '1.6'}
              opacity={isDiscarded ? 0.45 : 1}
            />
            <text x={x + 23} y="73" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
              {val}
            </text>
            <text x={x + 23} y="106" textAnchor="middle" fill="var(--text-muted)" fontSize="10">
              [{idx}]
            </text>
          </g>
        );
      })}
      <text x="270" y="136" textAnchor="middle" fill="var(--accent)" fontSize="11" fontWeight="700">
        Krok 1: mid = [4] → 16 &lt; 23 ⇒ odrzucamy lewą połowę [0..4]
      </text>
      <text x="270" y="154" textAnchor="middle" fill="var(--success)" fontSize="11" fontWeight="700">
        Krok 2: mid = [6] → 38 &gt; 23 ⇒ sprawdzamy [5..5] → trafienie: 23!
      </text>
    </svg>
  ),

  'svg-inf-07-rekurencja': () => (
    <svg viewBox="0 0 540 185" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="270" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Drzewo wywołań rekurencyjnych (np. fib(4) = 5 wywołań? Nie — aż 9!)
      </text>
      {/* Edges */}
      <line x1="270" y1="54" x2="150" y2="96" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="270" y1="54" x2="390" y2="96" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="150" y1="112" x2="90" y2="152" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="150" y1="112" x2="210" y2="152" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="390" y1="112" x2="345" y2="152" stroke="var(--text-muted)" strokeWidth="1.6" />
      <line x1="390" y1="112" x2="435" y2="152" stroke="var(--text-muted)" strokeWidth="1.6" />
      {/* Nodes */}
      {[
        { x: 270, y: 46, label: 'fib(4)', col: 'var(--accent)' },
        { x: 150, y: 102, label: 'fib(3)', col: 'var(--accent)' },
        { x: 390, y: 102, label: 'fib(2)', col: 'var(--success)' },
        { x: 90, y: 156, label: 'fib(2)', col: 'var(--success)' },
        { x: 210, y: 156, label: 'fib(1)=1', col: 'var(--border)' },
        { x: 345, y: 156, label: 'fib(1)=1', col: 'var(--border)' },
        { x: 435, y: 156, label: 'fib(0)=0', col: 'var(--border)' },
      ].map((n, i) => (
        <g key={i}>
          <rect x={n.x - 36} y={n.y - 14} width="72" height="28" rx="8" fill="var(--bg-card)" stroke={n.col} strokeWidth="2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fill="var(--text)" fontSize="11" fontWeight="700">{n.label}</text>
        </g>
      ))}
    </svg>
  ),

  'svg-inf-08-bst': () => (
    <svg viewBox="0 0 540 195" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="270" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Drzewo BST (wstawiono: 10, 2, 15, 1, 5, 13, 25 — Przykład CKE Maj 2023)
      </text>
      <line x1="270" y1="54" x2="165" y2="98" stroke="var(--text-muted)" strokeWidth="1.8" />
      <line x1="270" y1="54" x2="375" y2="98" stroke="var(--text-muted)" strokeWidth="1.8" />
      <line x1="165" y1="104" x2="105" y2="152" stroke="var(--text-muted)" strokeWidth="1.8" />
      <line x1="165" y1="104" x2="225" y2="152" stroke="var(--text-muted)" strokeWidth="1.8" />
      <line x1="375" y1="104" x2="315" y2="152" stroke="var(--text-muted)" strokeWidth="1.8" />
      <line x1="375" y1="104" x2="435" y2="152" stroke="var(--text-muted)" strokeWidth="1.8" />
      {[
        { x: 270, y: 50, v: '10', c: 'var(--accent)' },
        { x: 165, y: 102, v: '2', c: 'var(--success)' },
        { x: 375, y: 102, v: '15', c: 'var(--success)' },
        { x: 105, y: 156, v: '1', c: 'var(--border)' },
        { x: 225, y: 156, v: '5', c: 'var(--border)' },
        { x: 315, y: 156, v: '13', c: 'var(--border)' },
        { x: 435, y: 156, v: '25', c: 'var(--border)' },
      ].map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="18" fill="var(--bg-card)" stroke={n.c} strokeWidth="2.2" />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fill="var(--text)" fontSize="12" fontWeight="700">{n.v}</text>
        </g>
      ))}
      <text x="270" y="188" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">
        In-order (lewy → korzeń → prawy) daje ciąg posortowany: 1, 2, 5, 10, 13, 15, 25
      </text>
    </svg>
  ),

  'svg-inf-11-erd': () => (
    <svg viewBox="0 0 540 170" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="270" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Schemat relacyjnej bazy danych (1:N oraz N:M przez tabelę pośrednią)
      </text>
      <rect x="20" y="42" width="140" height="106" rx="8" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2" />
      <text x="90" y="62" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">Gry</text>
      <text x="32" y="84" fill="var(--text)" fontSize="10.5">PK id_gry</text>
      <text x="32" y="102" fill="var(--text-muted)" fontSize="10.5">nazwa</text>
      <text x="32" y="120" fill="var(--text-muted)" fontSize="10.5">kategoria</text>

      <rect x="200" y="42" width="140" height="106" rx="8" fill="var(--bg-card)" stroke="var(--success)" strokeWidth="2" />
      <text x="270" y="62" textAnchor="middle" fill="var(--success)" fontSize="11.5" fontWeight="700">Oceny</text>
      <text x="212" y="84" fill="var(--text)" fontSize="10.5">FK id_gry</text>
      <text x="212" y="102" fill="var(--text)" fontSize="10.5">FK id_gracza</text>
      <text x="212" y="120" fill="var(--text-muted)" fontSize="10.5">stan, ocena</text>

      <rect x="380" y="42" width="140" height="106" rx="8" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="2" />
      <text x="450" y="62" textAnchor="middle" fill="var(--accent)" fontSize="11.5" fontWeight="700">Gracze</text>
      <text x="392" y="84" fill="var(--text)" fontSize="10.5">PK id_gracza</text>
      <text x="392" y="102" fill="var(--text-muted)" fontSize="10.5">imie, nazwisko</text>
      <text x="392" y="120" fill="var(--text-muted)" fontSize="10.5">wiek</text>

      <line x1="160" y1="84" x2="200" y2="84" stroke="var(--success)" strokeWidth="2" />
      <text x="180" y="76" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="700">1:N</text>
      <line x1="340" y1="98" x2="380" y2="98" stroke="var(--success)" strokeWidth="2" />
      <text x="360" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="700">N:1</text>
    </svg>
  ),

  'svg-inf-12-ipv4': () => (
    <svg viewBox="0 0 540 155" className="physics-svg" xmlns="http://www.w3.org/2000/svg">
      <text x="270" y="20" textAnchor="middle" fill="var(--text)" fontSize="12.5" fontWeight="700">
        Adres IPv4 (32 bity = 4 oktety) z maską /26 (255.255.255.192)
      </text>
      <rect x="30" y="42" width="350" height="44" rx="7" fill="rgba(99, 102, 241, 0.14)" stroke="var(--accent)" strokeWidth="2" />
      <text x="205" y="69" textAnchor="middle" fill="var(--accent)" fontSize="12" fontWeight="700">
        26 bitów sieci (192.168.10.01xxxxxx)
      </text>
      <rect x="384" y="42" width="126" height="44" rx="7" fill="rgba(16, 185, 129, 0.14)" stroke="var(--success)" strokeWidth="2" />
      <text x="447" y="69" textAnchor="middle" fill="var(--success)" fontSize="12" fontWeight="700">
        6 bitów hosta
      </text>
      <text x="270" y="114" textAnchor="middle" fill="var(--text)" fontSize="11">
        Liczba adresów w podsieci = 2⁶ = 64 • Liczba użytecznych hostów = 2⁶ − 2 = 62
      </text>
      <text x="270" y="136" textAnchor="middle" fill="var(--text-muted)" fontSize="10.5">
        Pierwszy (wszystkie 0 hosta) = adres sieci • Ostatni (wszystkie 1 hosta) = broadcast
      </text>
    </svg>
  ),
};
