export const inf02SystemyKodowanie = {
  id: 'inf-02',
  displayNum: 2,
  code: 'DZIAŁ 2',
  title: 'Systemy liczbowe, kod U2, reprezentacja danych i kompresja',
  subtitle: 'Systemy pozycyjne (2, 3, 8, 9, 16), schemat Hornera, kod U2, ASCII/UTF-8, grafika i kompresja bezstratna.',
  duration: '6–8 h (Tydzień 3–4)',
  xp: 230,

  notes: [
    {
      id: 'infn2-1',
      title: 'Konwersje między systemami pozycyjnymi i schemat Hornera',
      badge: 'Pewniak CKE',
      intro:
        'Na maturze CKE (Arkusz 1 i Arkusz 2) regularnie pojawiają się liczby w systemach o podstawach $2, 3, 5, 6, 8, 9, 16$, a nawet zadania na porównywanie lub arytmetykę bez przechodzenia przez system dziesiętny.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-inf-02-horner',
          title: 'Rysunek 1. Schemat Hornera w praktyce',
          caption: 'Zamiast wyliczać osobno potęgi podstawy p^i, w każdym kroku mnożymy dotychczasowy wynik przez p i dodajemy kolejną cyfrę.',
        },
        {
          type: 'prose',
          heading: 'Trzy kluczowe reguły konwersji',
          paragraphs: [
            '**1. Z systemu o podstawie $p$ na dziesiętny (Horner):** startujemy od `w = 0`, dla każdej kolejnej cyfry `c` od lewej wykonujemy `w = w * p + c`. Czas $O(k)$ dla $k$ cyfr.',
            '**2. Z dziesiętnego na system o podstawie $p$:** dzielimy liczbę całkowicie przez $p$ (`n div p`), zapisując reszty (`n mod p`), aż `n == 0`. Wynik czytamy **od końca** (od ostatniej reszty).',
            '**3. Szybka zamiana $2 \\leftrightarrow 8$, $2 \\leftrightarrow 16$ oraz $3 \\leftrightarrow 9$:** każda cyfra w podstawie $b^k$ odpowiada dokładnie blokowi $k$ cyfr w podstawie $b$. Np. $1$ cyfra ósemkowa = $3$ bity, $1$ cyfra szesnastkowa = $4$ bity, a $1$ cyfra dziewiątkowa = $2$ cyfry trójkowe!',
          ],
        },
        {
          type: 'code',
          lang: 'C++',
          title: 'Konwersja z systemu p na 10 (Horner) i z 10 na p bez funkcji wbudowanych',
          code: `// p -> 10 (schemat Hornera)
long long fromBase(const string& s, int p) {
    long long w = 0;
    for (char ch : s) {
        int cyfra = (ch >= '0' && ch <= '9') ? (ch - '0') : (ch - 'A' + 10);
        w = w * p + cyfra;
    }
    return w;
}

// 10 -> p (dla n >= 0)
string toBase(long long n, int p) {
    if (n == 0) return "0";
    string res;
    while (n > 0) {
        int r = n % p;
        res.push_back(r < 10 ? char('0' + r) : char('A' + r - 10));
        n /= p;
    }
    reverse(res.begin(), res.end());
    return res;
}`,
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Sztuczka CKE na systemy $3 \\leftrightarrow 9$ (Maj 2024 i Czerwiec 2023)',
          items: [
            'Ponieważ $9 = 3^2$, dzielisz liczbę trójkową na pary cyfr **od prawej strony** i każdą parę $(ab)_3$ zamieniasz na $3a + b$ w systemie $9$!',
            'Przykład z CKE Czerwiec 2023: $(101201)_3 \\to (10)(12)(01)_3 \\to (3)(5)(1)_9 = (351)_9$. Zero dzielenia wielkich liczb!',
          ],
        },
      ],
    },
    {
      id: 'infn2-2',
      title: 'Arytmetyka binarna, kod U2 i zakresy liczb',
      badge: 'Teoria CKE',
      intro:
        'Komputery przechowują liczby całkowite ze znakiem w **kodzie uzupełnieniowym do dwóch (U2)**. Pozwala on wykonywać odejmowanie tym samym układem sumatora co dodawanie.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Kod U2 na $n$ bitach',
              desc: 'Najstarszy bit ma wagę $-2^{n-1}$, pozostałe dodatnie wagi $2^k$.',
              details: {
                summary: 'Zakres liczb w $n$-bitowym U2 to $[-2^{n-1},\\, 2^{n-1}-1]$. Dla 8 bitów jest to $[-128,\\, 127]$.',
                bullets: [
                  'W U2 istnieje tylko **jedno zero** (`00000000`).',
                  'Jak zamienić liczbę ujemną $-x$ na U2? Zapisz $+x$ binarnie na $n$ bitach, **zaneguj wszystkie bity** (U1), a potem **dodaj 1**.',
                  'Najstarszy bit (MSB) równy `1` oznacza liczbę ujemną, `0` — nieujemną.',
                ],
                essayUse: 'Często pytane w zadaniach typu P/F lub przy obliczaniu wartości dziesiętnej 8-bitowej liczby w U2.',
              },
            },
            {
              term: 'Dodawanie i odejmowanie w podstawie $p$',
              desc: 'Pisemnie działa identycznie jak w systemie 10, tylko próg przeniesienia to $p$.',
              details: {
                summary: 'W systemie trójkowym przenosisz `1` do następnej kolumny, gdy suma $\\ge 3$ (zostawiając `suma - 3`). W pożyczce przy odejmowaniu pożyczasz wartość równą podstawie $p$!',
                bullets: [
                  'W systemie binarnym: $1 + 1 = 0$ i przeniesienie $1$; $1 + 1 + 1 = 1$ i przeniesienie $1$.',
                  'Liczba parzysta w systemie binarnym kończy się zawsze cyfrą `0`, a podzielna przez $2^k$ kończy się co najmniej $k$ zerami.',
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: 'infn2-3',
      title: 'Reprezentacja tekstu, grafiki i dźwięku',
      badge: 'Standard CKE',
      intro:
        'W Arkuszu 1 CKE sprawdza przeliczanie rozmiarów plików w bajtach, kibibajtach ($1\\text{ KiB} = 1024\\text{ B}$) i kilobajtach ($1\\text{ kB} = 1000\\text{ B}$), a także podstawy kodowania ASCII, UTF-8 i kolorów RGB.',
      blocks: [
        {
          type: 'table',
          title: 'Kluczowe wzory na rozmiar danych i kody znaków',
          headers: ['Rodzaj danych', 'Zasada / Wzór', 'Przykład CKE'],
          rows: [
            ['**ASCII**', '7 bitów (128 znaków), standardowo 1 bajt na znak', "`'A' = 65`, `'a' = 97`, `'0' = 48` (różnica `'a'-'A' = 32`)"],
            ['**UTF-8**', 'Kodowanie zmiennej długości (1–4 B na znak)', 'ASCII = 1 B; polskie litery (`ą, ć, ę, ł...`) = 2 B'],
            ['**Grafika rastrowa**', '$\\text{Rozmiar} = W \\times H \\times \\text{głębia bitowa}$', '$1920 \\times 1080$ przy 24 bitach (RGB) = $6\\,220\\,800\\text{ B}$'],
            ['**Kolor w CSS (HEX)**', '`#RRGGBB` — 3 bajty w systemie 16', '`#E9967A` $\\Rightarrow R = (\\text{E9})_{16} = 14\\cdot 16 + 9 = 233$'],
            ['**Dźwięk nieskompresowany**', '$f_{\\text{próbk}} \\times \\text{rozdz. bitowa} \\times \\text{kanały} \\times t$', '$44100\\text{ Hz} \\cdot 16\\text{ bit} \\cdot 2 \\cdot 10\\text{ s} = 1\\,764\\,000\\text{ B}$'],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka: bity (b) vs bajty (B) oraz kB vs KiB',
          items: [
            '$1\\text{ B} = 8\\text{ b}$ (bitów). Przepustowość łącza podaje się w **Mb/s** (megabitach), a rozmiar pliku w **MB** (megabajtach) — pamiętaj o dzieleniu/mnożeniu przez 8!',
            'Aby zakodować $M$ różnych symboli kodem o stałej długości, potrzeba $\\lceil \\log_2 M \\rceil$ bitów na jeden symbol.',
          ],
        },
      ],
    },
    {
      id: 'infn2-4',
      title: 'Kompresja bezstratna: RLE i kodowanie Huffmana',
      badge: 'Algorytmy kodowania',
      intro:
        'Kompresja bezstratna pozwala odtworzyć oryginał bit do bitu. Na maturze pojawiają się dwa klasyczne mechanizmy: **RLE** (zliczanie powtórzeń) oraz **kody prefiksowe Huffmana**.',
      blocks: [
        {
          type: 'prose',
          heading: 'RLE i kodowanie Huffmana w zadaniach maturalnych',
          paragraphs: [
            '**RLE (Run-Length Encoding):** zastępuje ciąg $k$ identycznych znaków parą $(k, \\text{znak})$, np. `AAAAABBBCC` $\\to$ `5A3B2C`. Świetnie działa dla obrazów z dużymi jednolitymi obszarami, ale może wydłużyć tekst bez powtórzeń.',
            '**Kodowanie Huffmana:** częstym symbolom przydziela krótsze kody binarne, rzadkim dłuższe, budując **drzewo binarne od najmniejszych częstości**. Żaden kod nie może być prefiksem innego kodu (własność prefiksowa), dzięki czemu dekodowanie jest jednoznaczne bez separatorów.',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff2-1',
      front: 'Ile bitów potrzeba w minimalnym kodzie stałej długości, aby zapisać $M$ różnych symboli?',
      back: '$\\lceil \\log_2 M \\rceil$ bitów. Np. dla 20 symboli potrzeba 5 bitów ($2^4 = 16 < 20 \\le 32 = 2^5$).',
      category: 'reprezentacja',
    },
    {
      id: 'inff2-2',
      front: 'Jaki jest zakres liczb całkowitych w 8-bitowym kodzie U2?',
      back: 'Od **$-128$** (`10000000`) do **$+127$** (`01111111`), czyli $[-2^7,\\, 2^7-1]$.',
      category: 'kod U2',
    },
    {
      id: 'inff2-3',
      front: 'Jak w 3 krokach zapisać ujemną liczbę $-x$ w $n$-bitowym kodzie U2?',
      back: '1. Zapisz $+x$ binarnie na $n$ bitach.\n2. Zaneguj wszystkie bity ($0 \\leftrightarrow 1$).\n3. Dodaj $1$.',
      category: 'kod U2',
    },
    {
      id: 'inff2-4',
      front: 'Jakie są kody ASCII znaków `\'0\'`, `\'A\'` oraz `\'a\'`?',
      back: "`'0' = 48`, `'A' = 65`, `'a' = 97`. Wielkie i małe litery różnią się dokładnie o 32 (`'a' - 'A' == 32`).",
      category: 'ASCII',
    },
    {
      id: 'inff2-5',
      front: 'Jak szybko zamienić liczbę z systemu trójkowego na dziewiątkowy bez przechodzenia przez system dziesiętny?',
      back: 'Podziel zapis trójkowy na grupy po **2 cyfry od prawej** (dopisz 0 z przodu, jeśli potrzeba) i zamień każdą parę $(ab)_3 \\to 3a + b$.',
      category: 'systemy liczbowe',
    },
    {
      id: 'inff2-6',
      front: 'Na czym polega własność prefiksowa (Fano) w kodowaniu Huffmana?',
      back: 'Żaden kod przypisany symbolowi nie jest początkiem (prefiksem) kodu innego symbolu — wszystkie symbole znajdują się wyłącznie w **liściach** drzewa Huffmana.',
      category: 'kompresja',
    },
    {
      id: 'inff2-7',
      front: 'Ile bajtów zajmuje nieskompresowany obraz RGB (24-bitowy) o wymiarach $800 \\times 600$ pikseli?',
      back: '$800 \\cdot 600 \\cdot 3\\text{ B} = 1\\,440\\,000\\text{ B}$ (ponieważ $24\\text{ b} = 3\\text{ B}$ na piksel).',
      category: 'grafika',
    },
  ],

  quiz: [
    {
      id: 'infq2-1',
      q: 'Jaką wartość w systemie dziesiętnym reprezentuje 8-bitowa liczba `11111011` zapisana w kodzie U2?',
      options: ['$-5$', '$251$', '$-4$', '$-123$'],
      correct: 0,
      explanation: 'Najstarszy bit to $1$ (liczba ujemna). Negujemy bity: `00000100` (= 4) i dodajemy 1: `00000101` (= 5). Zatem liczba to $-5$.',
    },
    {
      id: 'infq2-2',
      q: 'Jaki jest zapis liczby $(101201)_3$ w systemie dziewiątkowym (CKE Czerwiec 2023)?',
      options: ['$(341)_9$', '$(351)_9$', '$(153)_9$', '$(251)_9$'],
      correct: 1,
      explanation: 'Grupujemy od prawej po dwie cyfry trójkowe: `(10)(12)(01)₃`. Kolejno: $1\\cdot 3+0=3$, $1\\cdot 3+2=5$, $0\\cdot 3+1=1$, czyli $(351)_9$.',
    },
    {
      id: 'infq2-3',
      q: 'W arkuszu CSS zapisano kolor `#E9967A`. Jaka jest dziesiętna wartość składowej czerwonej (R)?',
      options: ['$223$', '$233$', '$249$', '$150$'],
      correct: 1,
      explanation: 'Pierwsze dwie cyfry heksadecymalne to `E9`: $E = 14$, więc $14 \\cdot 16 + 9 = 224 + 9 = 233$ (autentyczne pytanie CKE Czerwiec 2023 Zad. 5).',
    },
    {
      id: 'infq2-4',
      q: 'Który zestaw kodów binarnych **NIE** spełnia warunku prefiksowego (nie może być kodem Huffmana)?',
      options: [
        '`0`, `10`, `110`, `111`',
        '`00`, `01`, `10`, `11`',
        '`0`, `01`, `10`, `11`',
        '`01`, `000`, `001`, `1`',
      ],
      correct: 2,
      explanation: 'W zestawie `0`, `01`, `10`, `11` kod `0` jest prefiksem kodu `01` — po zobaczeniu `0` dekoder nie wiedziałby, czy to koniec symbolu, czy początek `01`.',
    },
    {
      id: 'infq2-5',
      q: 'Ile czasu (w przybliżeniu) zajmie pobranie pliku o rozmiarze $30\\text{ MB}$ przez łącze o przepustowości $24\\text{ Mb/s}$ ($1\\text{ MB} = 10^6\\text{ B}$, $1\\text{ Mb} = 10^6\\text{ b}$)?',
      options: ['$1{,}25\\text{ s}$', '$10\\text{ s}$', '$8\\text{ s}$', '$24\\text{ s}$'],
      correct: 1,
      explanation: 'Przeliczamy bajty na bity: $30\\text{ MB} = 30 \\cdot 8 = 240\\text{ Mb}$. Czas: $240\\text{ Mb} / 24\\text{ Mb/s} = 10\\text{ s}$.',
    },
  ],
};
