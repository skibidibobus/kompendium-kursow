export const inf03LogikaBramki = {
  id: 'inf-03',
  displayNum: 3,
  code: 'DZIAŁ 3',
  title: 'Logika matematyczna, prawa De Morgana i bramki logiczne',
  subtitle: 'Rachunek zdań, tablice prawdy, układy kombinacyjne (AND, OR, NOT, NAND, XOR) oraz operatory bitowe w C++.',
  duration: '5–7 h (Tydzień 5–6)',
  xp: 210,

  notes: [
    {
      id: 'infn3-1',
      title: 'Rachunek zdań, implikacja i tablice prawdy',
      badge: 'Podstawa CKE',
      intro:
        'Logika na maturze z informatyki pojawia się zarówno w pytaniach teoretycznych Arkusza 1 (układy bramek, równoważność wyrażeń), jak i w warunkach pętli `while` oraz funkcjach logicznych w Excelu i SQL.',
      blocks: [
        {
          type: 'table',
          title: 'Tablica prawdy podstawowych spójników logicznych',
          headers: ['$p$', '$q$', '$p \\land q$ (AND)', '$p \\lor q$ (OR)', '$p \\oplus q$ (XOR)', '$p \\Rightarrow q$ (impl.)', '$p \\Leftrightarrow q$'],
          rows: [
            ['0', '0', '0', '0', '0', '1', '1'],
            ['0', '1', '0', '1', '1', '1', '0'],
            ['1', '0', '0', '1', '1', '0', '0'],
            ['1', '1', '1', '1', '0', '1', '1'],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka z implikacją ($p \\Rightarrow q$) i XOR ($p \\oplus q$)',
          items: [
            'Implikacja $p \\Rightarrow q$ jest fałszywa **wyłącznie wtedy**, gdy poprzednik $p = 1$, a następnik $q = 0$. Zawsze możesz ją zamienić na równoważną alternatywę: $p \\Rightarrow q \\equiv \\neg p \\lor q$.',
            'XOR ($p \\oplus q$, alternatywa wykluczająca) daje `1` wtedy i tylko wtedy, gdy argumenty są **różne** ($p \\neq q$).',
          ],
        },
      ],
    },
    {
      id: 'infn3-2',
      title: 'Prawa De Morgana i pułapki negacji warunków w C++',
      badge: 'Klucz CKE',
      intro:
        'Kiedy przepisujesz warunek zakończenia pętli `while` z pseudokodu albo negujesz złożony `if`, jedno pominięte odwrócenie spójnika `&&` na `||` psuje cały program.',
      blocks: [
        {
          type: 'quote',
          label: 'Prawa De Morgana',
          text: '$\\neg(p \\land q) \\equiv (\\neg p) \\lor (\\neg q)$ oraz $\\neg(p \\lor q) \\equiv (\\neg p) \\land (\\neg q)$',
          analysis: 'Negacja koniunkcji to alternatywa negacji; negacja alternatywy to koniunkcja negacji. W C++: `!(a > 0 && b < 10)` to dokładnie `(a <= 0 || b >= 10)`!',
        },
        {
          type: 'prose',
          heading: 'Kolejność wykonywania operatorów i krótkie spięcie (short-circuit)',
          paragraphs: [
            '1. W algebrze Boole’a i w C++ **koniunkcja (`&&`) wiąże mocniej niż alternatywa (`||`)**, a **negacja (`!`) wiąże najmocniej** (jak mnożenie przed dodawaniem).',
            '2. **Short-circuit evaluation w C++:** w warunku `i < n && a[i] == x` jeśli `i < n` jest fałszywe, `a[i]` **nie zostanie wyliczone**. Jeśli odwrócisz kolejność na `a[i] == x && i < n`, program wyjdzie poza tablicę!',
          ],
        },
      ],
    },
    {
      id: 'infn3-3',
      title: 'Bramki logiczne i upraszczanie układów kombinacyjnych',
      badge: 'Arkusz 1',
      intro:
        'Układy cyfrowe w zadaniach maturalnych przedstawiane są za pomocą schematów bramek lub wyrażeń boolowskich ($\\cdot$ to AND, $+$ to OR, kreska / $\\neg$ to NOT).',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-inf-03-bramki',
          title: 'Rysunek 1. Symbole bramek AND, OR, NOT oraz XOR',
          caption: 'Kółko na wyjściu bramki (NAND = AND + kółko, NOR = OR + kółko) oznacza dodatkową negację.',
        },
        {
          type: 'grid',
          items: [
            {
              term: 'Bramka NAND i NOR (bramki uniwersalne)',
              desc: 'Z samej bramki NAND (albo samej NOR) można zbudować dowolny układ logiczny.',
              details: {
                summary: '`NAND(A, A) = ¬(A · A) = ¬A` (działa jak NOT). Podwójna negacja z `NAND(NAND(A, B), NAND(A, B))` daje `AND(A, B)`.',
                bullets: [
                  'Pamiętaj: `NAND(A, B) = 0` tylko gdy `A = 1` i `B = 1`.',
                  '`NOR(A, B) = 1` tylko gdy `A = 0` i `B = 0`.',
                ],
              },
            },
            {
              term: 'Półsumator (Half Adder)',
              desc: 'Układ dodający dwa bity $A$ i $B$ — klasyk teorii układów logicznych.',
              details: {
                summary: 'Suma $S = A \\oplus B$ (bramka XOR), a przeniesienie $C_{\\text{out}} = A \\cdot B$ (bramka AND).',
                bullets: [
                  'Dla $A=1, B=1$: $S = 0$ oraz $C_{\\text{out}} = 1$, co daje $(10)_2 = 2$.',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: 'infn3-4',
      title: 'Operacje bitowe w C++ (&, |, ^, <<, >>)',
      badge: 'Narzędzie C++',
      intro:
        'Operatory bitowe działają równolegle na każdym bicie liczby całkowitej w czasie $O(1)$. W zadaniach na maskach bitowych i podzbiorach dają błyskawiczny i bardzo czysty kod.',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Praktyczny zestaw operacji bitowych w C++',
          code: `// Sprawdzenie parzystości i konkretnego k-tego bitu (0-indeksowanego)
bool isOdd = (n & 1);
bool kthBit = (n >> k) & 1;

// Ustawienie i wyzerowanie k-tego bitu
n |= (1LL << k);
n &= ~(1LL << k);

// Szybkie potęgi dwójki (2^k) — zawsze używaj 1LL przy k >= 31!
long long p2 = (1LL << k);

// Własność XOR: a ^ a == 0 oraz a ^ 0 == a
// Przydatne m.in. do znajdowania jedynego elementu bez pary w O(n) i O(1) pamięci.`,
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff3-1',
      front: 'Kiedy implikacja logiczna $p \\Rightarrow q$ ma wartość fałszywą (`0`)?',
      back: '**Wyłącznie wtedy**, gdy poprzednik $p = 1$ (prawda), a następnik $q = 0$ (fałsz). W pozostałych 3 przypadkach jest prawdziwa.',
      category: 'logika',
    },
    {
      id: 'inff3-2',
      front: 'Podaj oba prawa De Morgana.',
      back: '$\\neg(p \\land q) \\equiv \\neg p \\lor \\neg q$\n$\\neg(p \\lor q) \\equiv \\neg p \\land \\neg q$',
      category: 'logika',
    },
    {
      id: 'inff3-3',
      front: 'Z jakich dwóch bramek logicznych składa się półsumator (Half Adder) dodający dwa bity $A$ i $B$?',
      back: 'Bit sumy $S = A \\oplus B$ (**XOR**), bit przeniesienia $C = A \\cdot B$ (**AND**).',
      category: 'bramki',
    },
    {
      id: 'inff3-4',
      front: 'Czym w C++ różni się operator `&` od `&&`?',
      back: '`&&` to logiczne I (zwraca `bool`, stosuje short-circuit). `&` to bitowe I (wykonuje koniunkcję na każdej parze bitów liczb).',
      category: 'C++ bity',
    },
    {
      id: 'inff3-5',
      front: 'Jak w C++ sprawdzić, czy $k$-ty bit liczby `n` (licząc od $0$ od prawej) jest zapalony (`1`)?',
      back: '`((n >> k) & 1) == 1` (lub `(n & (1LL << k)) != 0`).',
      category: 'C++ bity',
    },
    {
      id: 'inff3-6',
      front: 'Jaka jest wartość wyrażenia `12 ^ 10` (XOR bitowy) w C++?',
      back: '$12 = (1100)_2$, $10 = (1010)_2$, więc `1100 ^ 1010 = 0110` $= \\mathbf{6}$.',
      category: 'C++ bity',
    },
  ],

  quiz: [
    {
      id: 'infq3-1',
      q: 'Który warunek w C++ jest logicznie równoważny wyrażeniu `!(x >= 5 && y != 0)`?',
      options: [
        '`x < 5 && y == 0`',
        '`x <= 5 || y == 0`',
        '`x < 5 || y == 0`',
        '`x > 5 || y == 0`',
      ],
      correct: 2,
      explanation: 'Z prawa De Morgana: negacja `&&` zamienia się na `||`, negacja `x >= 5` to `x < 5`, a negacja `y != 0` to `y == 0`.',
    },
    {
      id: 'infq3-2',
      q: 'Dla jakich wartości wejść $(A, B)$ bramka `NOR(A, B)` daje na wyjściu `1`?',
      options: [
        'Tylko dla $A=1, B=1$',
        'Tylko dla $A=0, B=0$',
        'Dla $A \\neq B$',
        'Dla dowolnego wejścia zawierającego przynajmniej jedno $1$',
      ],
      correct: 1,
      explanation: '`NOR(A, B) = ¬(A + B)`. Alternatywa $A+B$ jest równa $0$ wyłącznie gdy $A=0$ i $B=0$, więc wtedy jej negacja wynosi $1$.',
    },
    {
      id: 'infq3-3',
      q: 'Co wypisze program C++: `int x = 13; cout << ((x >> 2) & 1);`?',
      options: ['`0`', '`1`', '`3`', '`4`'],
      correct: 1,
      explanation: '$13 = (1101)_2$. Przesunięcie w prawo o 2 bity (`13 >> 2`) daje `(11)₂ = 3`, a `3 & 1 = 1` (drugi bit od prawej o wadze $2^2=4$ ma wartość 1).',
    },
    {
      id: 'infq3-4',
      q: 'Dla jakich $(p, q, r)$ wyrażenie $(p \\land q) \\lor (\\neg q \\land r)$ przyjmuje wartość `0`?',
      options: [
        '$p=1, q=1, r=0$',
        '$p=0, q=0, r=1$',
        '$p=0, q=1, r=1$',
        '$p=1, q=0, r=1$',
      ],
      correct: 2,
      explanation: 'Dla $p=0, q=1, r=1$: lewy nawias $0 \\land 1 = 0$, prawy nawias $\\neg 1 \\land 1 = 0 \\land 1 = 0$, więc całość $0 \\lor 0 = 0$.',
    },
    {
      id: 'infq3-5',
      q: 'Dlaczego w C++ zapis `if (a[i] > 0 && i < n)` jest błędny w porównaniu do `if (i < n && a[i] > 0)`?',
      options: [
        'Operator `&&` ma niższy priorytet niż `>` więc `0 && i` wykona się najpierw',
        'Przy `i == n` program najpierw odczyta `a[n]` poza tablicą, zanim sprawdzi `i < n`',
        'W C++ nie wolno używać tablic wewnątrz warunków `&&`',
        'Oba zapisy są w 100% identyczne',
      ],
      correct: 1,
      explanation: 'Operator `&&` ewaluuje lewy operand jako pierwszy (short-circuit). Najpierw trzeba sprawdzić granice indeksu `i < n`, a dopiero potem sięgać do `a[i]`.',
    },
  ],
};
