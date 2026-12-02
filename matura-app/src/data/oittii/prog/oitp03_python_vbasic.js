export const oitp03PythonVbasic = {
  id: 'oitp-03',
  displayNum: 3,
  code: 'DZIAŁ 3',
  title: 'Python oraz (Visual) Basic (VB.NET / VBA)',
  subtitle: 'Mutowalność w Pythonie, comprehensions, generatory yield, dekoratory, pułapka domyślnego argumentu oraz składnia i semantyka Visual Basic.',
  duration: 'Etap I–III • 3 h',
  xp: 220,

  notes: [
    {
      id: 'opn3-1',
      title: 'Python: model obiektowy, mutowalność, slicing i pułapki',
      badge: 'Python 3',
      intro:
        'W Pythonie **wszystko jest obiektem**, a zmienne są referencjami (etykietami) przypiętymi do obiektów. Zrozumienie mutowalności tłumaczy 80% podchwytliwych pytań z tego języka.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Typy niemutowalne vs mutowalne',
              desc: 'Niemutowalne: `int, float, str, tuple, bool, frozenset`. Mutowalne: `list, dict, set`.',
              details: {
                summary: 'Tylko obiekty haszowalne (niemutowalne z zawartości) mogą być kluczami w `dict` lub elementami `set`!',
                bullets: [
                  '`a = [1, 2]; b = a; b.append(3)` zmienia również `a`! Niezależną płytką kopię robi `a.copy()` lub `a[:]`.',
                  'Pułapka `[[0] * 3] * 2`: powiela referencję do tego samego wiersza! Zmiana `m[0][1] = 5` zmienia oba wiersze. Poprawnie: `[[0]*3 for _ in range(2)]`.',
                  'Krotka 1-elementowa wymaga przecinka: `(5,)` to `tuple`, natomiast `(5)` to zwykły `int`!',
                ],
                essayUse: 'Operator `is` porównuje tożsamość obiektów w pamięci (`id(a) == id(b)`), a `==` porównuje ich wartości.',
              },
            },
            {
              term: 'Pułapka domyślnego argumentu mutowalnego',
              desc: '`def f(x, acc=[]):` tworzy listę `acc` RAZ podczas definicji funkcji, a nie przy każdym wywołaniu!',
              details: {
                summary: 'Kolejne wywołania `f(1)` i `f(2)` bez podania drugiego argumentu współdzielą tę samą listę `acc`!',
                bullets: [
                  'Poprawny idiom w Pythonie: `def f(x, acc=None): if acc is None: acc = []`.',
                  'W testach OIT_TIF wywołanie `f(1); print(f(2))` przy `acc=[]` wypisze `[1, 2]`, a nie `[2]`.',
                ],
                essayUse: 'To jeden z najsłynniejszych klasyków egzaminacyjnych z Pythona.',
              },
            },
            {
              term: 'Slicing (`s[start:stop:step]`) i Comprehensions',
              desc: 'Odwracanie napisu/listy: `s[::-1]`. List/dict/set comprehension w $O(n)$.',
              details: {
                summary: 'Zakres `[start:stop]` obejmuje indeks `start`, a wyklucza `stop` (przedział półotwarty).',
                bullets: [
                  'Indeksy ujemne liczą od końca: `a[-1]` to ostatni element, `a[:-1]` to wszystko poza ostatnim.',
                  '`[x*x for x in range(5) if x % 2 == 0]` → `[0, 4, 16]`.',
                  '`{k: v for k, v in pairs}` tworzy słownik; `(x for x in data)` tworzy leniwy **generator** (nie krotkę!).',
                ],
                essayUse: 'Dzielenie `/` zawsze zwraca `float` (`6 / 2 == 3.0`), a `//` to dzielenie całkowite w dół (`-7 // 2 == -4`, uwaga na ujemne!).',
              },
            },
            {
              term: 'Scope LEGB, `*args`, `**kwargs` i `@dataclass`',
              desc: 'Kolejność szukania nazw: Local → Enclosing → Global → Built-in.',
              details: {
                summary: 'Modyfikacja zmiennej globalnej wewnątrz funkcji wymaga słowa `global`; zmiennej z funkcji otaczającej: `nonlocal`.',
                bullets: [
                  '`*args` zbiera nadmiarowe argumenty pozycyjne do krotki (`tuple`); `**kwargs` zbiera nazwane do słownika (`dict`).',
                  'Rozpakowanie: `a, *mid, b = [1, 2, 3, 4, 5]` daje `a=1, mid=[2, 3, 4], b=5`.',
                ],
                essayUse: 'Dekorator `@dataclass` automatycznie generuje `__init__`, `__repr__` i `__eq__` dla klas przechowujących dane.',
              },
            },
          ],
        },
        {
          type: 'code',
          lang: 'Python',
          title: 'Generatory (yield) i dekoratory — elegancka analiza na II i III etap',
          code: `def log_calls(fn):
    def wrapper(*args, **kwargs):
        print(f"CALL {fn.__name__}")
        return fn(*args, **kwargs)
    return wrapper

def fib_gen(limit):
    a, b = 0, 1
    while a <= limit:
        yield a          # zwraca wartosc i zamraza stan funkcji
        a, b = b, a + b

@log_calls
def suma_fib(n):
    return sum(fib_gen(n))

print(suma_fib(10))  # CALL suma_fib -> 0+1+1+2+3+5+8 = 20`,
        },
      ],
    },
    {
      id: 'opn3-2',
      title: '(Visual) Basic (VB.NET / VBA): składnia, operatory i pułapki',
      badge: 'Visual Basic',
      intro:
        'Regulamin OIT_TIF wymienia wprost **(Visual) Basic** obok C#, C++ i Pythona. Na testach pojawiają się fragmenty kodu VB.NET / VBA sprawdzające znajomość operatorów, pętli, przekazywania `ByVal`/`ByRef` oraz indeksowania tablic.',
      blocks: [
        {
          type: 'table',
          title: 'Kluczowe konstrukcje Visual Basic vs C#/Python',
          headers: ['Element w Visual Basic', 'Znaczenie i działanie', 'Uwaga / Pułapka testowa'],
          rows: [
            ['`Dim x As Integer = 5`', 'Deklaracja zmiennej całkowitej', 'Niewrażliwy na wielkość liter (`dim` == `Dim`)'],
            ['`=` (w `If x = 5 Then`)', 'Zarówno przypisanie, JAK I porównanie równości!', 'Nierówność (różne od) zapisujemy jako **`<>`**, a NIE `!=`!'],
            ['`/` vs `\\` oraz `Mod`', '`/` to dzielenie zmiennoprzecinkowe; `\\` to dzielenie całkowite; `Mod` to reszta', '`7 \\ 2 = 3`, `7 / 2 = 3.5`, `7 Mod 2 = 1`'],
            ['`&` vs `+`', '`&` to bezpieczna konkatenacja napisów; `^` to potęgowanie!', 'W VB `2 ^ 3 = 8` (potęga, NIE XOR! XOR nazywa się `Xor`)'],
            ['`Sub` vs `Function`', '`Sub` to procedura (nie zwraca wartości); `Function` zwraca wartość', 'Wartość zwraca `Return val` albo przypisanie `NazwaFunkcji = val`'],
            ['`ByVal` vs `ByRef`', '`ByVal` = kopia (domyślne w VB.NET); `ByRef` = referencja (zmienia oryginał)', 'W starym VBA/VB6 domyślne było `ByRef`, w VB.NET domyślne jest `ByVal`'],
            ['`AndAlso` / `OrElse`', 'Logiczne AND/OR ze **skróconym wartościowaniem** (short-circuit)', 'Zwykłe `And`/`Or` w VB ewaluują OBA argumenty i działają też bitowo!'],
            ['`Dim a(5) As Integer`', 'Tablica o **górnym indeksie** 5 → ma **6 elementów** (`0..5`)!', 'Największa pułapka VB: w nawiasie podaje się górny indeks, nie rozmiar!'],
          ],
        },
        {
          type: 'code',
          lang: 'Visual Basic',
          title: 'Przykład analizy kodu VB.NET (ByVal/ByRef, pętla Step, Select Case)',
          code: `Sub Zmien(ByVal a As Integer, ByRef b As Integer)
    a = a + 10
    b = b + 10
End Sub

Function Oblicz() As Integer
    Dim x As Integer = 3
    Dim y As Integer = 4
    Zmien(x, y)            ' x zostaje 3 (ByVal), y zmienia sie na 14 (ByRef)
    Dim s As Integer = 0
    For i As Integer = 1 To 5 Step 2   ' i = 1, 3, 5 (włącznie z 5!)
        s += i
    Next
    Return x + y + s       ' 3 + 14 + 9 = 26
End Function`,
        },
        {
          type: 'callout',
          variant: 'blue',
          title: '4 rzeczy w Visual Basic, które różnią go od C++/C#/Pythona',
          items: [
            'Pętla `For i = 1 To 5` wykonuje się **włącznie z `5`** (odpowiednik `<= 5`), a skok ustawia się przez `Step` (np. `Step -1`).',
            'Deklaracja `Dim arr(4) As Integer` tworzy tablicę indeksowaną `0, 1, 2, 3, 4` — czyli **5 elementów**!',
            'Operator `^` w VB oznacza **potęgowanie** (`2 ^ 4 = 16`), a nie bitowy XOR.',
            'Instrukcja `Select Case x` **nie wymaga `break`** — po wykonaniu pasującej gałęzi automatycznie wychodzi z `Select`.',
          ],
        },
      ],
    },
  ],

  flashcards: [
    { id: 'opf3-1', front: 'Jakiego typu jest wyrażenie `(42)` w Pythonie, a jakiego `(42,)`?', back: '`(42)` to `int` (zwykłe nawiasy grupujące), natomiast `(42,)` to jednoelementowa krotka (`tuple`).', hint: 'O krotce decyduje przecinek!', category: 'python' },
    { id: 'opf3-2', front: 'Dlaczego `def add(v, lst=[]): lst.append(v); return lst` jest pułapką w Pythonie?', back: 'Domyślny argument `[]` jest tworzony **raz przy definicji funkcji** i współdzielony między wszystkimi kolejnymi wywołaniami bez drugiego argumentu.', hint: 'Poprawnie: `lst=None` i `if lst is None: lst = []`.', category: 'python' },
    { id: 'opf3-3', front: 'Co zwróci w Pythonie `[[0] * 2] * 3` po wykonaniu `m[0][1] = 9`?', back: '`[[0, 9], [0, 9], [0, 9]]` — mnożenie listy `* 3` skopiowało referencję do tego samego wewnętrznego wiersza!', hint: 'Twórz macierze przez list comprehension: `[[0]*2 for _ in range(3)]`.', category: 'python' },
    { id: 'opf3-4', front: 'Czym w Pythonie różni się operator `is` od `==`?', back: '`==` sprawdza równość **wartości**, a `is` sprawdza **tożsamość obiektu** w pamięci (czy to ten sam obiekt).', hint: 'Do `None` zawsze używamy `is None`.', category: 'python' },
    { id: 'opf3-5', front: 'Co robi słowo kluczowe `yield` w funkcji Pythona?', back: 'Zamienia funkcję w **generator** — zwraca kolejną wartość leniwie i zamraża stan zmiennych lokalnych do następnego żądania.', hint: 'Zużywa O(1) pamięci zamiast budować całą listę w RAM.', category: 'python' },
    { id: 'opf3-6', front: 'Ile wynosi w Pythonie `-7 // 2` oraz `-7 % 2`?', back: '`-7 // 2 == -4` (dzielenie całkowite zaokrągla w dół ku $-\\infty$), a `-7 % 2 == 1` (reszta ma znak dzielnika!).', hint: 'W C++ `-7 / 2 == -3`, a `-7 % 2 == -1` — uwaga na różnicę!', category: 'python' },
    { id: 'opf3-7', front: 'Jakiego typu jest wyrażenie `(x for x in range(5))` w Pythonie?', back: 'To **wyrażenie generatorowe** (`generator`), a nie krotka! Dopiero `tuple(x for x in range(5))` tworzy krotkę.', hint: 'Generator można przeiterować tylko raz.', category: 'python' },
    { id: 'opf3-8', front: 'Co oznaczają `*args` i `**kwargs` w definicji funkcji Pythona?', back: '`*args` zbiera nadmiarowe argumenty pozycyjne jako `tuple`; `**kwargs` zbiera nadmiarowe argumenty nazwane jako `dict`.', hint: 'Kolejność parametrów: pozycyjne, `*args`, nazwane, `**kwargs`.', category: 'python' },
    { id: 'opf3-9', front: 'Ile elementów ma tablica zadeklarowana w Visual Basic jako `Dim tab(5) As Integer`?', back: '**6 elementów** o indeksach `0, 1, 2, 3, 4, 5` — liczba w nawiasie to górny indeks (upper bound), a nie długość!', hint: 'W VB.NET z `Option Base 0` indeksy zaczynają się od 0.', category: 'vbasic' },
    { id: 'opf3-10', front: 'Jaki jest zapis operatora „różne od” oraz „potęgowania” w Visual Basic?', back: 'Różne od: **`<>`** (zamiast `!=`). Potęgowanie: **`^`** (np. `2 ^ 3 = 8`).', hint: 'W VB porównanie równości to pojedyncze `=`.', category: 'vbasic' },
    { id: 'opf3-11', front: 'Czym różnią się operatory `/` i `\\` w Visual Basic?', back: '`/` to dzielenie zmiennoprzecinkowe (`5 / 2 = 2.5`), a `\\` (backslash) to **dzielenie całkowite** (`5 \\ 2 = 2`).', hint: 'Resztę daje `Mod`.', category: 'vbasic' },
    { id: 'opf3-12', front: 'Czym w Visual Basic różni się `Sub` od `Function`?', back: '`Sub` wykonuje blok kodu i **nie zwraca wartości**; `Function` **zwraca wartość** określonego typu (`As Type`).', hint: 'Odpowiednik `void` vs funkcja z typem zwracanym.', category: 'vbasic' },
    { id: 'opf3-13', front: 'Czym w VB.NET różni się `And` od `AndAlso`?', back: '`And` ewaluuje **oba** wyrażenia (i może działać bitowo); `AndAlso` stosuje **leniwą ewaluację** (short-circuit — jeśli lewa strona to `False`, prawa nie jest liczona).', hint: 'Podobnie `Or` vs `OrElse`.', category: 'vbasic' },
    { id: 'opf3-14', front: 'Czy `For i = 1 To 4` w Visual Basic wykona się dla `i = 4`?', back: '**TAK** — w Visual Basic granica `To` jest **włączna** (`1, 2, 3, 4`).', hint: 'Domyślny krok `Step` wynosi `1`.', category: 'vbasic' },
    { id: 'opf3-15', front: 'Jak w Pythonie w jednej linii odwrócić kolejność znaków w napisie `s`?', back: '`s[::-1]` (wycinek z krokiem `-1`).', hint: 'Działa zarówno na `str`, jak i na `list` oraz `tuple`.', category: 'python' },
    { id: 'opf3-16', front: 'Co robi operator `ByRef` w parametrze procedury Visual Basic?', back: 'Przekazuje argument **przez referencję** — modyfikacja parametru wewnątrz `Sub`/`Function` zmienia oryginalną zmienną u wywołującego.', hint: '`ByVal` przekazuje kopię wartości.', category: 'vbasic' },
  ],

  quiz: [
    {
      id: 'opq3-1',
      q: 'Co wypisze kod w Pythonie?\n```python\ndef f(x, d=[]):\n    d.append(x)\n    return d\nprint(f(1), f(2, []), f(3))\n```',
      options: [
        '[1] [2] [3]',
        '[1] [2] [1, 3]',
        '[1, 3] [2] [1, 3]',
        'Błąd TypeError',
      ],
      correct: 2,
      explanation: '`f(1)` dodaje `1` do domyślnej listy (`[1]`). `f(2, [])` używa nowej listy (`[2]`). `f(3)` dopisuje `3` do tej samej domyślnej listy (`[1, 3]`), którą nadal wskazuje też pierwszy wynik wydrukowany na końcu!',
      whyWrong: [
        'Domyślna lista jest współdzielona między `f(1)` i `f(3)`.',
        'Podchwytliwe: `print` otrzymuje dwie referencje do tej samej listy, która w momencie drukowania ma już `[1, 3]`.',
        'Poprawna odpowiedź — w chwili wywołania `print(...)` wszystkie argumenty są już obliczone, więc pierwszy i trzeci element wskazują tę samą listę `[1, 3]`!',
        'Kod jest w pełni poprawny.',
      ],
      examTip: 'Przy `print(f(1), ..., f(3))` pamiętaj, że wszystkie wywołania wykonują się ZANIM `print` zamieni listy na tekst!',
    },
    {
      id: 'opq3-2',
      q: 'Co wypisze poniższy kod w Pythonie: `a = [10, 20, 30, 40, 50]; print(a[1:4][::-1])`?',
      options: ['[50, 40, 30, 20]', '[30, 20, 10]', '[40, 30]', '[40, 30, 20]'],
      correct: 3,
      explanation: '`a[1:4]` to indeksy `1, 2, 3`, czyli `[20, 30, 40]`. Następnie `[::-1]` odwraca tę listę do `[40, 30, 20]`.',
      whyWrong: [
        'Indeks `4` (`50`) nie wchodzi w skład wycinka `[1:4]`.',
        'Indeks `0` (`10`) nie wchodzi w skład `[1:4]`.',
        'Pominięto element o indeksie `1`.',
        'Poprawna odpowiedź — `[20, 30, 40]` odwrócone daje `[40, 30, 20]`.',
      ],
      examTip: 'W `a[start:stop]` element o indeksie `stop` jest zawsze wyłączony.',
    },
    {
      id: 'opq3-3',
      q: 'Który z poniższych obiektów NIE może być kluczem słownika (`dict`) ani elementem zbioru (`set`) w Pythonie?',
      options: ['[1, 2]', '(1, 2)', '"abc"', 'frozenset({1, 2})'],
      correct: 0,
      explanation: 'Lista `[1, 2]` jest mutowalna i nie posiada funkcji skrótu (`__hash__`), więc próba użycia jej jako klucza kończy się `TypeError: unhashable type: \'list\'`.',
      whyWrong: [
        'Poprawna odpowiedź — listy są niemutowalne? Nie, są mutowalne i niehaszowalne.',
        'Krotka złożona z samych intów jest haszowalna.',
        'Napis `str` jest niemutowalny i haszowalny.',
        '`frozenset` jest właśnie po to niemutowalny, by mógł być kluczem lub elementem `set`.',
      ],
      examTip: 'Krotka z listą w środku, np. `(1, [2, 3])`, również NIE jest haszowalna!',
    },
    {
      id: 'opq3-4',
      q: 'Jaki będzie wynik wyrażenia w Pythonie: `len({1, True, 1.0, "1"})`?',
      options: ['4', '2', '3', '1'],
      correct: 1,
      explanation: 'W Pythonie `True == 1 == 1.0` oraz mają ten sam hash, więc w zbiorze `1`, `True` i `1.0` traktowane są jako ten sam element! Zostaje `{1, "1"}` o długości `2`.',
      whyWrong: [
        '`True` jest podklasą `int` o wartości 1, więc nie tworzy osobnego wpisu po `1`.',
        'Poprawna odpowiedź — `{1, "1"}` ma 2 elementy.',
        '`1.0` też jest równe `1` i ma ten sam hash.',
        'Napis `"1"` nie jest równy liczbie `1`.',
      ],
      examTip: 'W Pythonie `bool` dziedziczy po `int`: `True + True == 2` oraz `hash(1) == hash(True) == hash(1.0)`.',
    },
    {
      id: 'opq3-5',
      q: 'Co wypisze kod w Visual Basic: `Dim x As Integer = 15 : Dim y As Integer = 4 : Console.WriteLine((x \\ y) & "-" & (x Mod y))`?',
      options: ['3-1', 'Błąd składni', '3-3', '3.75-3'],
      correct: 2,
      explanation: '`15 \\ 4` to dzielenie całkowite = `3`. `15 Mod 4` to reszta = `3`. Operator `&` łączy napisy, dając `3-3`.',
      whyWrong: [
        'Reszta z dzielenia 15 przez 4 to 3, nie 1.',
        'Dwukropek `:` w VB oddziela kilka instrukcji w jednej linii.',
        'Poprawna odpowiedź — `3-3`.',
        '3.75 powstałoby przy użyciu `/` zamiast `\\`.',
      ],
      examTip: 'Zapamiętaj dwukropek `:` w VB (separator instrukcji w linii) oraz `\\` (dzielenie całkowite).',
    },
    {
      id: 'opq3-6',
      q: 'Ile elementów posiada tablica zadeklarowana w VB.NET jako `Dim scores(10) As Double`?',
      options: ['9', '12', '10', '11'],
      correct: 3,
      explanation: 'W Visual Basic liczba `10` określa maksymalny indeks (`0..10`), co daje dokładnie `11` elementów.',
      whyWrong: [
        'Zbyt mała liczba.',
        'Zbyt duża liczba.',
        '10 byłoby w C#, C++ lub Javie, gdzie podaje się długość.',
        'Poprawna odpowiedź — indeksy od `0` do `10` włącznie to 11 komórek.',
      ],
      examTip: 'Rozmiar tablicy `Dim a(N)` w VB.NET to zawsze `N + 1` (możesz to sprawdzić metodą `a.Length`).',
    },
    {
      id: 'opq3-7',
      q: 'Co wypisze kod w Visual Basic?\n```vb\nDim x As Integer = 2\nSelect Case x\n    Case 1 : Console.Write("A")\n    Case 2 : Console.Write("B")\n    Case 2 To 5 : Console.Write("C")\n    Case Else : Console.Write("D")\nEnd Select\n```',
      options: ['B', 'BCD', 'C', 'BC'],
      correct: 0,
      explanation: 'W `Select Case` w VB wykonywana jest wyłącznie pierwsza pasująca gałąź (nie ma „fall-through” jak w `switch` w C/C++ bez `break`).',
      whyWrong: [
        'Poprawna odpowiedź — wypisuje tylko `"B"` i kończy `Select Case`.',
        'Tym bardziej nie wchodzi w `Case Else`.',
        'Gałąź `Case 2` stoi wyżej niż `Case 2 To 5`.',
        'W VB nie ma efektu fall-through między kolejnymi `Case`.',
      ],
      examTip: 'W VB `Select Case` obsługuje też przedziały (`Case 1 To 10`) oraz porównania (`Case Is > 100`).',
    },
    {
      id: 'opq3-8',
      q: 'Jaki wynik da w Visual Basic wyrażenie `2 ^ 3 + 1`?',
      options: ['0', '9', '6', '2'],
      correct: 1,
      explanation: 'W Visual Basic operator `^` oznacza **potęgowanie** ($2^3 = 8$), a nie XOR! Zatem $8 + 1 = 9$.',
      whyWrong: [
        'Brak podstaw.',
        'Poprawna odpowiedź — $2^3 + 1 = 9$.',
        'Brak podstaw.',
        'W C++/C#/Pythonie `2 ^ 3` to XOR = 1 (`1 + 1 = 2`), co jest celową pułapką w porównaniu do VB!',
      ],
      examTip: 'W Pythonie potęgowanie to `**`, w VB potęgowanie to `^`, a w C++/C#/JS `^` to bitowy XOR!',
    },
    {
      id: 'opq3-9',
      q: 'Co wypisze kod Pythona: `nums = [1, 2, 3]; res = [x for x in nums if x > 1]; nums.append(4); print(len(res))`?',
      options: ['1', '3', '2', '4'],
      correct: 2,
      explanation: 'List comprehension `[...]` tworzy od razu gotową listę (gorliwa ewaluacja) w momencie wykonania linii 2, więc `res = [2, 3]` ma długość `2` niezależnie od późniejszego `nums.append(4)`.',
      whyWrong: [
        'Nie zgadza się z filtrem `x > 1`.',
        '3 byłoby przy leniwym generatorze `(...)` albo LINQ w C#!',
        'Poprawna odpowiedź — nawiasy kwadratowe `[]` wykonują się od razu.',
        '4 to długość `nums`.',
      ],
      examTip: 'List comprehension `[...]` jest gorliwe (eager); wyrażenie generatorowe `(...)` jest leniwe (lazy).',
    },
    {
      id: 'opq3-10',
      q: 'W Visual Basic napisano warunek: `If ptr IsNot Nothing AndAlso ptr.Length > 0 Then`. Dlaczego użyto `AndAlso` zamiast `And`?',
      options: [
        'Nie ma żadnej różnicy między `And` a `AndAlso`',
        'Ponieważ `And` w VB działa tylko na liczbach, a nie na wartościach `Boolean`',
        'Ponieważ `AndAlso` ma niższy priorytet niż `=`',
        'Aby przy `ptr Is Nothing` nie wywoływać `ptr.Length` i uniknąć `NullReferenceException`',
      ],
      correct: 3,
      explanation: '`And` w VB zawsze oblicza obie strony warunku — dla `Nothing` rzuciłoby `NullReferenceException`. `AndAlso` zatrzymuje się na pierwszym `False`.',
      whyWrong: [
        'Różnica jest krytyczna przy sprawdzaniu `Nothing` lub dzieleniu przez zero.',
        '`And` działa też na `Boolean`, ale bez skrócenia.',
        'Chodzi o ewaluację leniwą, nie o sam priorytet.',
        'Poprawna odpowiedź — skrócone wartościowanie chroni przed `NullReferenceException`.',
      ],
      examTip: 'W pytaniach z VB zawsze zamieniaj `&&` na `AndAlso` oraz `||` na `OrElse`.',
    },
    {
      id: 'opq3-11',
      q: 'Co wypisze kod w Pythonie: `d = {"a": 1, "b": 2}; print(d.get("c", 99) + len(d))`?',
      options: ['101', '102', '99', 'KeyError'],
      correct: 0,
      explanation: '`d.get("c", 99)` zwraca wartość domyślną `99` bez dodawania klucza `"c"` do słownika `d`! Zatem `len(d)` nadal wynosi `2`, a suma to `99 + 2 = 101`.',
      whyWrong: [
        'Poprawna odpowiedź — `dict.get` nie mutuje słownika (w odróżnieniu od `setdefault` lub `std::map::operator[]` w C++).',
        '102 byłoby, gdyby `.get` dodał klucz `"c"` do słownika.',
        'Pominięto `+ len(d)`.',
        '`dict.get` nigdy nie rzuca `KeyError` (w przeciwieństwie do `d["c"]`).',
      ],
      examTip: 'Porównaj: `d.get(k, def)` nie zmienia `d`; `d.setdefault(k, def)` dodaje `k` do `d`, jeśli go nie było!',
    },
    {
      id: 'opq3-12',
      q: 'W Pythonie zdefiniowano: `a, *b, c = [10, 20, 30, 40]`. Jaką wartość ma `b`?',
      options: ['[20, 30, 40]', '[20, 30]', '(20, 30)', '20'],
      correct: 1,
      explanation: 'Rozpakowanie z gwiazdką (extended iterable unpacking) przypisuje `a = 10`, `c = 40`, a wszystkie elementy pomiędzy trafiają zawsze jako **lista** do `b = [20, 30]`.',
      whyWrong: [
        '40 zostało przypisane do `c`.',
        'Poprawna odpowiedź — zmienna z `*` podczas rozpakowania zawsze staje się `list`.',
        'Nawet jeśli rozpakowujesz krotkę, zmienna `*b` dostaje typ `list`, nie `tuple`!',
        '20 to tylko pierwszy z elementów środka.',
      ],
      examTip: 'Nawet `a, *b = (1, 2)` da `b == [2]` (lista!).',
    },
  ],

  examTasks: [
    {
      id: 'oitp-task-03-1',
      deptId: 'oitp-03',
      topicId: 'opn3-1',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 1',
      source: 'OIT_TIF • Ślad wykonania w Pythonie',
      title: 'Referencje, macierze i comprehension w Pythonie',
      maxPoints: 5,
      difficulty: 'standard',
      prompt: 'Przeanalizuj poniższy skrypt Pythona 3 i oblicz wyniki obu bloków.',
      codeSnippet: {
        lang: 'Python',
        title: 'Mutowalnosc i generator',
        code: `m = [[1, 2]] * 3
m[0][0] = 7
s1 = sum(row[0] for row in m)

data = [3, 6, 9, 12]
gen = (x // 3 for x in data if x % 2 == 0)
s2 = sum(gen) + sum(gen)
print(s1, s2)`,
      },
      hint: 'Uwaga na dwa haczyki: powielanie wiersza `[[1, 2]] * 3` oraz jednorazowe zużycie generatora `gen`!',
      subtasks: [
        {
          num: '1.1',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Ile wynosi `s1`?',
          expectedValue: 21,
          tolerance: 0,
          officialAnswer: '21',
          solutionSteps: ['Wszystkie 3 wiersze w `m` wskazują tę samą listę `[7, 2]`, więc `s1 = 7 + 7 + 7 = 21`.'],
          ckeKey: ['2 pkt za wynik 21.'],
        },
        {
          num: '1.2',
          maxPoints: 3,
          type: 'numeric',
          prompt: 'Ile wynosi `s2`?',
          expectedValue: 6,
          tolerance: 0,
          officialAnswer: '6',
          solutionSteps: [
            'Liczby parzyste w `data` to `6` i `12`; po `x // 3` generator produkuje `2` i `4`.',
            'Pierwsze `sum(gen)` zwraca `2 + 4 = 6` i **wyczerpuje generator**.',
            'Drugie `sum(gen)` zwraca `0`! Zatem `s2 = 6 + 0 = 6`.',
          ],
          ckeKey: ['3 pkt za wynik 6 (zauważenie jednorazowości generatora).'],
        },
      ],
    },
    {
      id: 'oitp-task-03-2',
      deptId: 'oitp-03',
      topicId: 'opn3-2',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 2',
      source: 'OIT_TIF • Visual Basic (VB.NET)',
      title: 'Analiza procedury ByVal/ByRef i pętli Step w VB.NET',
      maxPoints: 5,
      difficulty: 'standard',
      prompt: 'Przeanalizuj funkcję w języku Visual Basic i wyznacz wartość zwracaną.',
      codeSnippet: {
        lang: 'Visual Basic',
        title: 'Module1.vb',
        code: `Sub Mix(ByVal a As Integer, ByRef b As Integer)
    a = a * 3
    b = b + a
End Sub

Function RunCalc() As Integer
    Dim x As Integer = 2
    Dim y As Integer = 5
    Mix(x, y)
    Dim arr(3) As Integer
    For i As Integer = 0 To 3 Step 1
        arr(i) = i * 2
    Next
    Return x + y + arr.Length + arr(3)
End Function`,
      },
      hint: '`arr(3)` ma górny indeks 3, więc jej `.Length` wynosi 4.',
      subtasks: [
        {
          num: '2.1',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Ile wynosi wartość zmiennej `y` po wywołaniu `Mix(x, y)`?',
          expectedValue: 11,
          tolerance: 0,
          officialAnswer: '11',
          solutionSteps: ['W `Mix`: `a` staje się `2 * 3 = 6` (lokalna kopia `ByVal`), a `b = 5 + 6 = 11` (zmienia `y` przez `ByRef`).'],
          ckeKey: ['2 pkt za 11.'],
        },
        {
          num: '2.2',
          maxPoints: 3,
          type: 'numeric',
          prompt: 'Jaką liczbę całkowitą zwróci funkcja `RunCalc()`?',
          expectedValue: 23,
          tolerance: 0,
          officialAnswer: '23',
          solutionSteps: [
            '`x = 2`, `y = 11`, `arr.Length = 4` (indeksy 0..3), `arr(3) = 3 * 2 = 6`.',
            'Suma: `2 + 11 + 4 + 6 = 23`.',
          ],
          ckeKey: ['3 pkt za wynik 23.'],
        },
      ],
    },
    {
      id: 'oitp-task-03-3',
      deptId: 'oitp-03',
      topicId: 'opn3-1',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II/III',
      taskNumber: 'Zadanie 3',
      source: 'OIT_TIF • Dekorator i rekurencja w Pythonie',
      title: 'Zliczanie wywołań przez domknięcie (closure) w Pythonie',
      maxPoints: 5,
      difficulty: 'rozszerzony',
      prompt: 'Przeanalizuj dekorator zliczający wywołania rekurencyjnej funkcji `f(n)` w Pythonie.',
      codeSnippet: {
        lang: 'Python',
        title: 'Dekorator z nonlocal',
        code: `def count_calls(fn):
    calls = 0
    def inner(n):
        nonlocal calls
        calls += 1
        inner.count = calls
        return fn(n)
    inner.count = 0
    return inner

@count_calls
def f(n):
    if n <= 1:
        return 1
    return f(n - 1) + f(n - 2)

val = f(4)
print(val, f.count)`,
      },
      hint: 'Narysuj drzewo wywołań `f(4)`: `f(4)` woła `f(3)` i `f(2)` itd. Pamiętaj, że funkcja jest udekorowana, więc rekurencyjne `f(...)` też przechodzi przez `inner`!',
      subtasks: [
        {
          num: '3.1',
          maxPoints: 5,
          type: 'text',
          prompt: 'Podaj dokładnie wynik wypisany przez `print(val, f.count)` (dwie liczby rozdzielone spacją).',
          inputLabel: 'Wyjście Pythona:',
          placeholder: 'np. 3 7',
          expectedText: '5 9',
          officialAnswer: '5 9',
          solutionSteps: [
            'Wartości: `f(0)=1, f(1)=1, f(2)=2, f(3)=3, f(4)=5`.',
            'Liczba wywołań: `c(0)=1, c(1)=1, c(2)=3, c(3)=5, c(4)=1+5+3=9`.',
            'Wyjście: `5 9`.',
          ],
          ckeKey: ['5 pkt za dokładne `5 9`.'],
        },
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian Działu 3: Python oraz Visual Basic',
    badge: 'SPRAWDZIAN DZIAŁU 3 • OIT_TIF',
    description: 'Sprawdź znajomość pułapek Pythona i Visual Basica — 5 zadań w 20 minut.',
    headerHint: 'Wpisz dokładną odpowiedź zgodnie ze składnią wybranego języka.',
    timeLimitMin: 20,
    tasks: [
      {
        id: 'ex-oitp-03-1',
        title: 'Wycinki w Pythonie',
        maxPoints: 2,
        prompt: 'Co wypisze Python: `s = "INNOWACJA"; print(s[2:6])`?',
        roundingRule: 'Wpisz dokładnie wycięty napis (wielkimi literami).',
        expectedText: 'NOWA',
        caseSensitive: true,
        officialAnswer: 'NOWA',
        shortExplanation: 'Indeksy: `0=I, 1=N, 2=N, 3=O, 4=W, 5=A`. `s[2:6]` to znaki o indeksach 2..5: `NOWA`.',
      },
      {
        id: 'ex-oitp-03-2',
        title: 'Dzielenie całkowite ujemnych w Pythonie',
        maxPoints: 2,
        prompt: 'Jaką wartość zwróci w Pythonie wyrażenie `-9 // 4`?',
        roundingRule: 'Podaj liczbę całkowitą (ze znakiem minus).',
        expectedValue: -3,
        tolerance: 0,
        officialAnswer: '-3',
        shortExplanation: 'Floor division w Pythonie zaokrągla w dół: $-9 / 4 = -2{,}25 \\to -3$.',
      },
      {
        id: 'ex-oitp-03-3',
        title: 'Rozmiar tablicy w Visual Basic',
        maxPoints: 2,
        prompt: 'Ile elementów ma tablica `Dim v(7) As String` w VB.NET?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 8,
        tolerance: 0,
        officialAnswer: '8',
        shortExplanation: 'Indeksy biegną od `0` do `7` włącznie — to 8 elementów.',
      },
      {
        id: 'ex-oitp-03-4',
        title: 'Potęgowanie w Visual Basic',
        maxPoints: 2,
        prompt: 'Jaką wartość w Visual Basic ma wyrażenie `3 ^ 2 + 10 \\ 3`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 12,
        tolerance: 0,
        officialAnswer: '12',
        shortExplanation: '`3 ^ 2 = 9` (potęga), `10 \\ 3 = 3` (dzielenie całkowite), suma `9 + 3 = 12`.',
      },
      {
        id: 'ex-oitp-03-5',
        title: 'Operator nierówności w Visual Basic',
        maxPoints: 2,
        prompt: 'Jakim dwuznakowym operatorem zapisuje się w Visual Basic warunek „różne od” (odpowiednik `!=` w C++)?',
        roundingRule: 'Wpisz dokładnie 2 znaki.',
        expectedText: '<>',
        officialAnswer: '<>',
        shortExplanation: 'W Visual Basic oraz SQL standardowym operatorem różności jest `<>`.',
      },
    ],
  },
};
