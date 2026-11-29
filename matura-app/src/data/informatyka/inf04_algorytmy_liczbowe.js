export const inf04AlgorytmyLiczbowe = {
  id: 'inf-04',
  displayNum: 4,
  code: 'DZIAŁ 4',
  title: 'Algorytmy na liczbach całkowitych i teoria liczb',
  subtitle: 'Test pierwszości O(√n), sito Eratostenesa, rozkład na czynniki, NWD Euklidesa, szybkie potęgowanie i cyfry liczby.',
  duration: '8–10 h (Tydzień 7–8)',
  xp: 250,

  notes: [
    {
      id: 'infn4-1',
      title: 'Pierwszość w O(√n), sito Eratostenesa i rozkład na czynniki',
      badge: 'Absolutny fundament CKE',
      intro:
        'Liczby pierwsze i podzielność pojawiają się niemal co roku w zadaniach z plikiem `.txt` (np. *Liczby* CKE Maj 2024 czy zadania z faktorami). Musisz znać zarówno szybki test pojedynczej liczby, jak i sito dla przedziału.',
      blocks: [
        {
          type: 'prose',
          heading: 'Dlaczego dzielniki sprawdzamy tylko do $\\sqrt{n}$?',
          paragraphs: [
            'Jeśli liczba złożona $n$ ma dzielnik $d > \\sqrt{n}$, to musi istnieć również dzielnik komplementarny $n / d < \\sqrt{n}$. Dlatego brak dzielników w przedziale $[2, \\lfloor\\sqrt{n}\\rfloor]$ gwarantuje pierwszość $n$.',
            'W pętli C++ **unikaj `i <= sqrt(n)`** ze względu na koszt i potencjalne błędy zmiennoprzecinkowe — pisz **`i * i <= n`** (dla `long long i` lub przy $n \\le 10^9$ uważaj na `int`: `1LL * i * i <= n`).',
          ],
        },
        {
          type: 'code',
          lang: 'C++',
          title: 'Trzy klasyki z teorii liczb (Pierwszość, Sito, Rozkład)',
          code: `// 1. Test pierwszości O(sqrt(n))
bool isPrime(long long n) {
    if (n < 2) return false;
    for (long long i = 2; i * i <= n; ++i) {
        if (n % i == 0) return false;
    }
    return true;
}

// 2. Sito Eratostenesa dla [0..MAXN] w O(N log log N)
vector<bool> sieve(int MAXN) {
    vector<bool> prime(MAXN + 1, true);
    prime[0] = prime[1] = false;
    for (int i = 2; 1LL * i * i <= MAXN; ++i) {
        if (prime[i]) {
            for (int j = i * i; j <= MAXN; j += i)
                prime[j] = false;
        }
    }
    return prime;
}

// 3. Rozkład na czynniki pierwsze w O(sqrt(n))
vector<long long> factorize(long long n) {
    vector<long long> factors;
    for (long long d = 2; d * d <= n; ++d) {
        while (n % d == 0) {
            factors.push_back(d);
            n /= d;
        }
    }
    if (n > 1) factors.push_back(n); // ostatni czynnik pierwszy!
    return factors;
}`,
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka CKE: liczba 1 i warunek końcowy `if (n > 1)`',
          items: [
            'Liczba **1 nie jest liczbą pierwszą** ani złożoną! Zawsze startuj test pierwszości od `if (n < 2) return false;`.',
            'W rozkładzie na czynniki pierwsze po zakończeniu pętli `d * d <= n`, jeśli zostało `n > 1`, to pozostałe `n` jest liczbą pierwszą i MUSISZ je dopisać do czynników!',
          ],
        },
      ],
    },
    {
      id: 'infn4-2',
      title: 'Algorytm Euklidesa (NWD i NWW)',
      badge: 'Pewniak CKE',
      intro:
        'Algorytm Euklidesa wyznacza największy wspólny dzielnik $\\text{NWD}(a, b)$ w czasie $O(\\log(\\min(a, b)))$ w wersji z operacją modulo. W CKE Maj 2024 (*Nieparzysty skrót*) NWD stanowiło klucz do podpunktu za 4 punkty!',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'NWD i NWW bez ryzyka przepełnienia',
          code: `long long nwd(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

// NWW(a, b) = (a / NWD(a, b)) * b  <-- dziel najpierw, żeby nie przepełnić!
long long nww(long long a, long long b) {
    return (a / nwd(a, b)) * b;
}`,
        },
        {
          type: 'prose',
          heading: 'Wersja przez odejmowanie vs wersja z modulo',
          paragraphs: [
            'W Arkuszu 1 CKE czasem pokazuje wolniejszą wersję Euklidesa z odejmowaniem (`dopóki a ≠ b: jeśli a > b to a ← a - b w p.p. b ← b - a`). Dla pary $(10^9, 1)$ zrobi ona $10^9$ kroków ($O(\\max(a,b))$), podczas gdy wersja modulo wykona dokładnie $1$ krok!',
          ],
        },
      ],
    },
    {
      id: 'infn4-3',
      title: 'Szybkie potęgowanie binarne i arytmetyka modularna',
      badge: 'Algorytmika',
      intro:
        'Gdy wykładnik $k$ ma $10^9$ lub $10^{18}$, zwykła pętla mnożąca w $O(k)$ jest za wolna. Potęgowanie przez podnoszenie do kwadratu schodzi do $O(\\log k)$.',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Szybkie potęgowanie modularne (a^k mod m) w O(log k)',
          code: `long long fastPowMod(long long a, long long k, long long m) {
    long long res = 1 % m;
    a %= m;
    while (k > 0) {
        if (k & 1) res = (res * a) % m;
        a = (a * a) % m;
        k >>= 1; // k /= 2
    }
    return res;
}`,
        },
      ],
    },
    {
      id: 'infn4-4',
      title: 'Operacje na cyfrach liczby bez użycia std::string',
      badge: 'Zakaz funkcji wbudowanych',
      intro:
        'W zadaniach pisemnych CKE bardzo często zabrania konwersji na napisy (`to_string`) i wymaga operowania wyłącznie na `div` i `mod`. W zadaniu *Nieparzysty skrót* (Maj 2024) budowanie nowej liczby od prawej do lewej wymaga zmiennej wagi `p` (`1, 10, 100...`).',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Budowanie liczby z wybranych cyfr bez stringów (wzorzec CKE 2024)',
          code: `// Usuwa cyfry parzyste z liczby całkowitej n (np. 294762 -> 97)
long long nieparzystySkrot(long long n) {
    long long m = 0, p = 1;
    while (n > 0) {
        int c = n % 10;
        if (c % 2 != 0) {
            m += c * p;
            p *= 10;
        }
        n /= 10;
    }
    return m;
}`,
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff4-1',
      front: 'Jaka jest złożoność czasowa sita Eratostenesa dla zakresu $[2..n]$?',
      back: '$O(n \\log \\log n)$ (pamięciowo $O(n)$).',
      category: 'teoria liczb',
    },
    {
      id: 'inff4-2',
      front: 'Dlaczego w C++ w teście pierwszości piszemy `i * i <= n` (lub `1LL * i * i <= n`) zamiast `i <= sqrt(n)`?',
      back: 'Bo unikamy obliczania pierwiastka w każdym kroku pętli oraz błędów zaokrągleń `double`.',
      category: 'C++ optymalizacja',
    },
    {
      id: 'inff4-3',
      front: 'Kiedy dwie liczby $a$ i $b$ nazywamy względnie pierwszymi?',
      back: 'Gdy ich największy wspólny dzielnik wynosi 1: $\\text{NWD}(a, b) = 1$.',
      category: 'teoria liczb',
    },
    {
      id: 'inff4-4',
      front: 'Jak obliczyć $\\text{NWW}(a, b)$ w C++, minimalizując ryzyko przepełnienia typu?',
      back: '`(a / nwd(a, b)) * b` — najpierw dzielimy przez NWD, dopiero potem mnożymy.',
      category: 'teoria liczb',
    },
    {
      id: 'inff4-5',
      front: 'Ile mnożeń maksymalnie wykona szybkie potęgowanie binarne dla wykładnika $k = 1024$?',
      back: 'Około $\\log_2(1024) = 10$ iteracji (podnoszeń do kwadratu) zamiast 1024.',
      category: 'złożoność',
    },
    {
      id: 'inff4-6',
      front: 'Czym jest liczba doskonała? Podaj dwa najmniejsze przykłady.',
      back: 'Liczba równa sumie swoich **właściwych** (mniejszych od niej) dzielników dodatnich: $6 = 1+2+3$, $28 = 1+2+4+7+14$.',
      category: 'teoria liczb',
    },
  ],

  quiz: [
    {
      id: 'infq4-1',
      q: 'W rozkładzie liczby $n = 26$ na czynniki pierwsze pętla `for (d = 2; d * d <= n; d++)` zakończy się po sprawdzeniu $d = 5$ (wtedy `n` wynosi $13$). Co się stanie, jeśli zapomnisz warunku `if (n > 1)` po pętli?',
      options: [
        'Program wpadnie w nieskończoną pętlę',
        'W wyniku zabraknie czynnika pierwszego `13` (zwróci tylko `[2]`)',
        'Program wypisze `13` dwa razy',
        'Nic — dla `n = 26` pętla sama znajdzie `13`',
      ],
      correct: 1,
      explanation: 'Ponieważ $13 > \\sqrt{26}$ (i po podzieleniu przez $2$ zostało $n = 13$, a $4^2 = 16 > 13$), ostatni czynnik pierwszy większy od pierwiastka zawsze zostaje w zmiennej `n` po pętli!',
    },
    {
      id: 'infq4-2',
      q: 'Ile wynosi wynik funkcji `nieparzystySkrot(39101)` (CKE Maj 2024)?',
      options: ['`391`', '`3911`', '`1193`', '`39101`'],
      correct: 1,
      explanation: 'Usuwamy cyfry parzyste (`0`), zostają cyfry `3, 9, 1, 1` w oryginalnej kolejności, czyli `3911`.',
    },
    {
      id: 'infq4-3',
      q: 'Ile operacji reszty z dzielenia (`a % b`) wykona pętla `while (b != 0)` w algorytmie Euklidesa dla pary $a = 55, b = 34$?',
      options: ['2', '5', '8', '34'],
      correct: 2,
      explanation: 'Kolejne wyliczenia reszt: $55\\%34=21$, $34\\%21=13$, $21\\%13=8$, $13\\%8=5$, $8\\%5=3$, $5\\%3=2$, $3\\%2=1$, $2\\%1=0$ — łącznie 8 operacji modulo (kolejne liczby Fibonacciego stanowią pesymistyczny przypadek $O(\\log n)$ dla Euklidesa).',
    },
    {
      id: 'infq4-4',
      q: 'Która z poniższych liczb jest względnie pierwsza z liczbą $42$?',
      options: ['$14$', '$21$', '$25$', '$35$'],
      correct: 2,
      explanation: '$42 = 2 \\cdot 3 \\cdot 7$. Liczba $25 = 5^2$ nie dzieli się ani przez 2, ani przez 3, ani przez 7, więc $\\text{NWD}(42, 25) = 1$.',
    },
    {
      id: 'infq4-5',
      q: 'Jak w $O(1)$ obliczyć sumę dzielników właściwych liczby `n`? Nie da się, ale w jakiej złożoności policzymy sumę wszystkich dzielników pojedynczej liczby $n$?',
      options: ['$O(1)$', '$O(\\log n)$', '$O(\\sqrt{n})$', '$O(n^2)$'],
      correct: 2,
      explanation: 'Przechodzimy dzielniki `d` od `1` do `d * d <= n`: jeśli `n % d == 0`, dodajemy `d` oraz (gdy `d != n / d`) także `n / d`.',
    },
  ],
};
