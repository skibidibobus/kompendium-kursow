export const oitp04WebHtmlJsPhp = {
  id: 'oitp-04',
  displayNum: 4,
  code: 'DZIAŁ 4',
  title: 'Technologie Web: HTML5, JavaScript (ES6+) i PHP 8',
  subtitle: 'Semantyczny HTML5, DOM i bąbelkowanie zdarzeń, JS hoisting/closures/this/Event Loop, PHP 8 superglobale, OOP oraz PDO.',
  duration: 'Etap I–III • 3,5 h',
  xp: 230,

  notes: [
    {
      id: 'opn4-1',
      title: 'Semantyczny HTML5, formularze, dostępność i DOM',
      badge: 'HTML5 + DOM',
      intro:
        'HTML5 to nie tylko znaczniki układu strony, lecz także **semantyka**, natywna walidacja formularzy oraz drzewo DOM, po którym porusza się JavaScript.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Znaczniki semantyczne HTML5',
              desc: '`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`.',
              details: {
                summary: 'Semantyka wspiera czytniki ekranu (WCAG / ARIA) i SEO; `<main>` powinien występować raz jako główna treść.',
                bullets: [
                  '`<article>` to niezależna, samowystarczalna treść (np. wpis na blogu, karta produktu); `<section>` to tematyczna część dokumentu z nagłówkiem.',
                  'Atrybut `alt` w `<img>` jest obowiązkowy dla dostępności (dla obrazków czysto dekoracyjnych ustawiamy pusty `alt=""`).',
                ],
                essayUse: 'W formularzach `<label for="email">` powiązany z `<input id="email">` zwiększa użyteczność i dostępność.',
              },
            },
            {
              term: 'Formularze: `GET` vs `POST` i atrybuty walidacji',
              desc: '`GET` dopina parametry do URL (`?q=1`); `POST` wysyła w ciele żądania HTTP.',
              details: {
                summary: 'Wysłanie pliku wymaga `<form method="POST" enctype="multipart/form-data">`.',
                bullets: [
                  'Atrybuty walidacji HTML5: `required`, `min`, `max`, `minlength`, `maxlength`, `pattern="..."`, typy `email`, `number`, `date`.',
                  'Walidacja po stronie HTML/JS służy wygodzie (UX), ale **nigdy nie zastępuje walidacji na serwerze** (PHP/C#/Node)!',
                  'Pamiętaj: atrybut `name` na `<input>` jest wymagany, aby wartość trafiła do `$_GET`/`$_POST` (bez `name` pole nie jest wysyłane!).',
                ],
                essayUse: 'Częsty błąd w zadaniach PHP+HTML: `<input id="login">` bez `name="login"` daje pusty `$_POST["login"]`!',
              },
            },
            {
              term: 'Propagacja zdarzeń w DOM: Capturing vs Bubbling',
              desc: 'Domyślnie zdarzenie wędruje od elementu docelowego w górę do `document` (Bubbling).',
              details: {
                summary: 'Trzy fazy zdarzenia: 1) Capturing (z góry w dół), 2) Target (element kliknięty), 3) Bubbling (z dołu w górę).',
                bullets: [
                  '`e.stopPropagation()` zatrzymuje dalsze bąbelkowanie do rodziców.',
                  '`e.preventDefault()` blokuje domyślną akcję przeglądarki (np. wysłanie formularza lub przejście po linku `<a>`), NIE zatrzymując bąbelkowania!',
                  '`e.target` to element faktycznie kliknięty; `e.currentTarget` to element, do którego podpięto `addEventListener`.',
                ],
                essayUse: 'Delegacja zdarzeń (jeden listener na `<ul>` zamiast 100 na `<li>`) opiera się właśnie na bąbelkowaniu.',
              },
            },
          ],
        },
      ],
    },
    {
      id: 'opn4-2',
      title: 'JavaScript (ES6+): zakresy, `==` vs `===`, closures i Event Loop',
      badge: 'JavaScript',
      intro:
        'JavaScript jest jednowątkowy, ale obsługuje operacje asynchroniczne dzięki **Event Loop**. Na testach OIT_TIF pojawiają się pytania o kolejność logów (`Promise` vs `setTimeout`), zasięg `var`/`let`/`const`, koercję typów oraz domknięcia.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-oitp-web-eventloop',
          title: 'Rysunek 3. Kolejność wykonania w JavaScript Event Loop',
          caption: 'Po opróżnieniu Call Stacka wykonywane są WSZYSTKIE Microtasks (`Promise.then`, `await`), a dopiero potem pojedynczy Macrotask (`setTimeout`).',
        },
        {
          type: 'table',
          title: 'Najczęstsze pułapki JavaScript w zadaniach testowych',
          headers: ['Zagadnienie', 'Zachowanie JS', 'Przykład i wynik'],
          rows: [
            ['`var` vs `let`/`const`', '`var` ma zasięg **funkcyjny** i jest windowany jako `undefined`; `let`/`const` mają zasięg **blokowy** i Temporal Dead Zone (TDZ)', '`for (var i=0;i<3;i++) setTimeout(()=>log(i),0)` wypisze `3, 3, 3`! Z `let`: `0, 1, 2`'],
            ['`==` vs `===`', '`==` wykonuje niejawną konwersję typów; `===` porównuje wartość I typ', '`0 == false` (`true`), `"" == 0` (`true`), `null == undefined` (`true`), ale `null === undefined` (`false`)'],
            ['`+` vs `-` na napisach', '`+` preferuje konkatenację, gdy jeden argument to string; `-`, `*`, `/` konwertują do liczby', '`"5" + 2` → `"52"`, ale `"5" - 2` → `3`!'],
            ['`typeof null` & `NaN`', 'Historyczny błąd JS: `typeof null === "object"`; `typeof NaN === "number"` oraz `NaN === NaN` to `false`', 'Sprawdzaj przez `x === null` oraz `Number.isNaN(x)`'],
            ['Płytka kopia i `const`', '`const obj = {a:1}` blokuje **przypisanie nowej referencji** do `obj`, ale NIE mutację pól `obj.a = 2`!', 'Do pełnego zamrożenia służy `Object.freeze(obj)` (płytko)'],
          ],
        },
        {
          type: 'code',
          lang: 'JavaScript',
          title: 'Klasyk Event Loop: co pojawi się w konsoli?',
          code: `console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Kolejnosc: 1 -> 4 -> 3 -> 2`,
        },
      ],
    },
    {
      id: 'opn4-3',
      title: 'PHP 8: cykl żądania HTTP, superglobale, OOP i bezpieczne PDO',
      badge: 'PHP 8',
      intro:
        'PHP jest wykonywany po stronie serwera (SSR) przy każdym żądaniu HTTP. Kluczowe na OIT_TIF są tablice asocjacyjne, superglobale (`$_GET`, `$_POST`, `$_SESSION`), porównania `==` vs `===` w PHP oraz zapytania parametryzowane PDO.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Superglobale i sesje HTTP',
              desc: '`$_GET`, `$_POST`, `$_COOKIE`, `$_SESSION`, `$_SERVER`, `$_FILES`.',
              details: {
                summary: 'Przed odczytem lub zapisem `$_SESSION` należy wywołać `session_start()` przed wysłaniem jakiejkolwiek treści HTML (nagłówki HTTP!).',
                bullets: [
                  'Dane sesji (`$_SESSION`) przechowywane są **po stronie serwera**; przeglądarka trzyma tylko ciasteczko z identyfikatorem `PHPSESSID`.',
                  'Ciasteczko tworzy się funkcją `setcookie(nazwa, wartość, opcje)` (również przed treścią HTML).',
                  '`htmlspecialchars($txt, ENT_QUOTES, "UTF-8")` zabezpiecza widok przed atakiem XSS.',
                ],
                essayUse: 'Pułapka PHP: `echo` przed `header("Location: ...")` lub `session_start()` powoduje błąd `Cannot modify header information — headers already sent`.',
              },
            },
            {
              term: 'Tablice w PHP i operatory `===`, `??`, `<=>`',
              desc: 'W PHP `array` to uporządkowana mapa (działa jednocześnie jako lista indeksowana i słownik).',
              details: {
                summary: 'Odwołania do właściwości obiektu używają strzałki `$obj->prop`, a do metod statycznych podwójnego dwukropka `Klasa::metoda()`.',
                bullets: [
                  'Konkatenacja napisów w PHP to **kropka `.`** (`"A" . "B"`), NIE `+` (`"5" + "2"` w PHP daje `7`!).',
                  'Operator `??` (null coalescing): `$name = $_GET["name"] ?? "Gość";`.',
                  'Operator statku kosmicznego `<=>` zwraca `-1`, `0` lub `1` (idealny do `usort`).',
                  'W PHP 8 `0 == "abc"` to wreszcie **`false`** (w PHP 7 było `true`!), ale `0 == ""` nadal `false`, natomiast `0 == "0"` to `true` — dlatego zawsze używaj `===`.',
                ],
                essayUse: 'Funkcja `strpos($s, $pat)` może zwrócić `0` (znaleziono na początku) lub `false` (nie znaleziono) — sprawdzaj przez `!== false`, nigdy przez `!= false`!',
              },
            },
            {
              term: 'PDO i Prepared Statements (ochrona przed SQLi)',
              desc: 'Nigdy nie sklejaj zmiennych użytkownika bezpośrednio z zapytaniem SQL!',
              details: {
                summary: 'PDO (PHP Data Objects) obsługuje wiele silników (MySQL, PostgreSQL, SQLite) przez jeden interfejs obiektowy.',
                bullets: [
                  'Schemat 3 kroków: `$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");` → `$stmt->execute([$email]);` → `$row = $stmt->fetch(PDO::FETCH_ASSOC);`.',
                  '`fetchAll()` zwraca tablicę wszystkich wierszy; `fetchColumn()` pojedynczą wartość z pierwszej kolumny.',
                ],
                essayUse: 'Stare rozszerzenie `mysql_*` zostało usunięte już w PHP 7 — obecnie stosuje się **PDO** lub **mysqli** (z `prepare`/`bind_param`).',
              },
            },
          ],
        },
        {
          type: 'code',
          lang: 'PHP',
          title: 'Bezpieczne zapytanie PDO + sesja w PHP 8',
          code: `<?php
session_start();
$pdo = new PDO('mysql:host=localhost;dbname=app;charset=utf8mb4', 'user', 'pass', [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION
]);

$id = (int)($_GET['id'] ?? 0);
$stmt = $pdo->prepare('SELECT login, role FROM users WHERE id = :id');
$stmt->execute([':id' => $id]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

echo htmlspecialchars($user['login'] ?? 'Brak', ENT_QUOTES, 'UTF-8');`,
        },
      ],
    },
  ],

  flashcards: [
    { id: 'opf4-1', front: 'Czym w obsłudze zdarzeń JS różni się `e.preventDefault()` od `e.stopPropagation()`?', back: '`preventDefault()` blokuje **domyślną akcję przeglądarki** (np. wysłanie formularza), a `stopPropagation()` zatrzymuje **propagację (bąbelkowanie)** zdarzenia do elementów nadrzędnych.', hint: 'Jedno nie zastępuje drugiego.', category: 'js' },
    { id: 'opf4-2', front: 'Jaka jest kolejność wypisywania w JS: kod synchroniczny vs `Promise.then` vs `setTimeout(..., 0)`?', back: '1) **Kod synchroniczny** (Call Stack) → 2) **Microtasks** (`Promise.then`, `await`) → 3) **Macrotasks** (`setTimeout`, `setInterval`).', hint: 'Microtask queue ma zawsze wyższy priorytet niż kolejka timerów.', category: 'js' },
    { id: 'opf4-3', front: 'Co zwróci w JS wyrażenie `"10" + 5` oraz `"10" - 5`?', back: '`"10" + 5` → **`"105"`** (konkatenacja stringów), a `"10" - 5` → **`5`** (operator `-` wymusza konwersję na `Number`).', hint: 'Plus jest przeciążony dla napisów; minus działa tylko arytmetycznie.', category: 'js' },
    { id: 'opf4-4', front: 'Co zwróci w JS `typeof null` oraz `NaN === NaN`?', back: '`typeof null === "object"` (historyczny błąd JS), a `NaN === NaN` daje **`false`** (sprawdzaj przez `Number.isNaN(x)`).', hint: 'Dwa bardzo częste pytania na testach webowych.', category: 'js' },
    { id: 'opf4-5', front: 'Dlaczego pętla `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0)` wypisze `3, 3, 3`?', back: 'Ponieważ `var` ma **zasięg funkcyjny** (jedna wspólna zmienna `i` dla wszystkich iteracji), więc po zakończeniu pętli ma już wartość `3`. Zamiana `var` na `let` naprawia to (`0, 1, 2`).', hint: 'Każda iteracja z `let` ma własne wiązanie leksykalne.', category: 'js' },
    { id: 'opf4-6', front: 'Jaka jest różnica między `e.target` a `e.currentTarget` w listenerze DOM?', back: '`e.target` to element, na którym zdarzenie **faktycznie wystąpiło** (np. kliknięty `<span>`), a `e.currentTarget` to element, do którego **podpięto listener** (np. `<button>`).', hint: 'Kluczowe przy delegacji zdarzeń.', category: 'js' },
    { id: 'opf4-7', front: 'Które atrybuty HTML są niezbędne, aby `<form>` wysłał plik na serwer i odebrał go w `$_FILES` w PHP?', back: '`method="POST"` oraz `enctype="multipart/form-data"`, a samo pole `<input type="file" name="...">` musi mieć atrybut **`name`**.', hint: 'Bez `enctype="multipart/form-data"` wyśle się sama nazwa pliku bez treści binarnej!', category: 'html' },
    { id: 'opf4-8', front: 'Dlaczego w PHP wywołanie `strpos("abc", "a")` w warunku `if (strpos($s, "a"))` daje błędny wynik?', back: 'Ponieważ `"a"` znajduje się na indeksie **`0`**, a `0` w PHP traktowane jest jako `false`! Należy porównywać ściśle: `if (strpos($s, "a") !== false)`.', hint: 'W PHP 8 możesz też użyć `str_contains($s, "a")`.', category: 'php' },
    { id: 'opf4-9', front: 'Czym różni się operator `+` od `.` w PHP na napisach `"5"` i `"2"`?', back: 'Kropka **`.`** łączy napisy (`"5" . "2" === "52"`), natomiast **`+`** konwertuje je na liczby i dodaje (`"5" + "2" === 7`)!', hint: 'Odwrotnie niż w JS!', category: 'php' },
    { id: 'opf4-10', front: 'Gdzie przechowywane są dane z tablicy `$_SESSION` w PHP, a co trafia do przeglądarki użytkownika?', back: 'Dane sesji są przechowywane **na serwerze**; przeglądarka przechowuje wyłącznie identyfikator sesji (zwykle w ciasteczku `PHPSESSID`).', hint: 'Użytkownik nie może bezpośrednio zmodyfikować zawartości `$_SESSION` (w przeciwieństwie do `$_COOKIE`).', category: 'php' },
    { id: 'opf4-11', front: 'Jakiego symbolu w PHP używa się do wywołania metody instancji obiektu, a jakiego do metody statycznej klasy?', back: 'Metoda/właściwość instancji: **`->`** (`$user->getName()`). Metoda/stała statyczna: **`::`** (`User::create()`).', hint: 'W JS i C# w obu miejscach jest kropka `.`.', category: 'php' },
    { id: 'opf4-12', front: 'Która funkcja PHP chroni przed atakiem XSS przy wypisywaniu danych użytkownika w HTML?', back: '`htmlspecialchars($text, ENT_QUOTES, "UTF-8")` — zamienia `<`, `>`, `&`, `"`, `\'` na encje HTML.', hint: 'Do ochrony przed SQL Injection służy `PDO::prepare()`, a przed XSS `htmlspecialchars()`.', category: 'php' },
    { id: 'opf4-13', front: 'Czym w HTML różni się `<label for="x">` połączony z `<input id="x">` od zwykłego tekstu obok pola?', back: 'Kliknięcie w `<label>` automatycznie **przenosi fokus** na pole (lub zaznacza checkbox), a czytniki ekranu odczytują etykietę pola (dostępność WCAG).', hint: 'Atrybut `for` w `<label>` musi odpowiadać `id` w `<input>`, NIE `name`.', category: 'html' },
    { id: 'opf4-14', front: 'Co robi w JS metoda `Array.prototype.reduce((acc, x) => acc + x, 0)`?', back: 'Redukuje tablicę do pojedynczej wartości, startując od akumulatora `0` i dodając kolejne elementy `x`.', hint: 'Zawsze podawaj wartość początkową (drugi argument), aby nie wysypało się na pustej tablicy!', category: 'js' },
    { id: 'opf4-15', front: 'Jaka jest różnica między `include` a `require` w PHP w razie braku pliku?', back: '`include` emituje ostrzeżenie (`E_WARNING`) i skrypt **idzie dalej**; `require` rzuca błąd krytyczny (`Error`) i **natychmiast zatrzymuje** skrypt.', hint: 'Wersje `include_once` / `require_once` dodatkowo zapobiegają ponownemu wczytaniu tego samego pliku.', category: 'php' },
    { id: 'opf4-16', front: 'Co zwraca `Array.prototype.map` vs `Array.prototype.filter` w JavaScript?', back: '`map` zwraca nową tablicę o **tej samej długości** z przekształconymi elementami; `filter` zwraca tablicę zawierającą tylko elementy spełniające predykat (`true`).', hint: 'Żadna z nich nie modyfikuje oryginalnej tablicy (w odróżnieniu od `sort()` czy `splice()`).', category: 'js' },
  ],

  quiz: [
    {
      id: 'opq4-1',
      q: 'W jakiej kolejności wypiszą się litery w konsoli po uruchomieniu kodu JavaScript?\n```js\nconsole.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");\n```',
      options: ['A, B, C, D', 'A, D, C, B', 'A, C, D, B', 'A, D, B, C'],
      correct: 1,
      explanation: 'Najpierw wykonuje się kod synchroniczny (`A`, `D`), następnie kolejka mikrozadań (`Promise.then` → `C`), a na końcu kolejka makrozadań (`setTimeout` → `B`).',
      whyWrong: [
        'Operacje asynchroniczne nie wykonują się przed końcem bieżącego Call Stacka.',
        'Poprawna odpowiedź — Sync (`A, D`) → Microtask (`C`) → Macrotask (`B`).',
        '`Promise.then` zawsze czeka na zakończenie bieżącego kodu synchronicznego (`D`).',
        'Kolejka microtasków (`Promise`) wyprzedza `setTimeout(..., 0)`.',
      ],
      examTip: 'Kolejność Event Loop to pewniak na II i III etapie w pytaniach JS!',
    },
    {
      id: 'opq4-2',
      q: 'Co wypisze kod JavaScript: `console.log(typeof null, 0 == false, 0 === false, "4" - 1);`?',
      options: [
        'null true false 3',
        'object false false 41',
        'object true false 3',
        'undefined true false NaN',
      ],
      correct: 2,
      explanation: '`typeof null` to `"object"`, `0 == false` po koercji to `true`, `0 === false` (różne typy) to `false`, a `"4" - 1` konwertuje `"4"` na liczbę `4` i zwraca `3`.',
      whyWrong: [
        '`typeof null` w JS zwraca `"object"`, nie `"null"`.',
        '`0 == false` po konwersji daje `true`, a operator `-` wykonuje odejmowanie liczbowe, nie konkatenację.',
        'Poprawna odpowiedź — `object true false 3`.',
        '`typeof null` nie jest `"undefined"`, a `"4" - 1` nie jest `NaN`.',
      ],
      examTip: 'W JS pamiętaj o operatorze `-` vs `+`: `"4" + 1 === "41"`, ale `"4" - 1 === 3`.',
    },
    {
      id: 'opq4-3',
      q: 'W PHP 8 wykonano: `$a = "5"; $b = "3"; echo ($a + $b) . ($a . $b);`. Co pojawi się na wyjściu?',
      options: ['5353', '88', 'Błąd typu', '853'],
      correct: 3,
      explanation: 'W PHP operator `+` sumuje wartości liczbowo (`5 + 3 = 8`), natomiast `.` łączy napisy (`"5" . "3" = "53"`). Złączenie kropką daje `"8" . "53" = "853"`.',
      whyWrong: [
        '5353 byłoby, gdyby `+` w PHP działał jak konkatenacja w JS.',
        'Drugi nawias używa kropki (konkatenacji), nie dodawania.',
        'W PHP łańcuchy numeryczne konwertują się niejawnie przy `+`.',
        'Poprawna odpowiedź — `8` złączone z `53` daje `853`.',
      ],
      examTip: 'Zawsze rozróżniaj `.` (konkatenacja w PHP) od `+` (dodawanie liczbowe w PHP)!',
    },
    {
      id: 'opq4-4',
      q: 'Dlaczego w PHP 8 zapis `if (strpos("informatyka", "inf")) { echo "OK"; }` NIE wypisze `"OK"`?',
      options: [
        'Bo `"inf"` zaczyna się na indeksie `0`, a `0` w warunku `if` jest równoważne `false`',
        'Bo `strpos` zwraca `1` dla braku dopasowania',
        'Bo `strpos` jest czułe na spacje i wymaga tablicy',
        'Bo w PHP 8 funkcja `strpos` została usunięta',
      ],
      correct: 0,
      explanation: '`strpos` zwraca indeks `0`, który w luźnym rzutowaniu do `bool` daje `false`. Należy użyć `strpos(...) !== false` albo funkcji `str_contains`.',
      whyWrong: [
        'Poprawna odpowiedź — słynna pułapka wartości `0` vs `false` w PHP.',
        'Dla braku dopasowania `strpos` zwraca `false`.',
        'Nie ma takiego wymagania.',
        '`strpos` nadal istnieje w PHP 8.',
      ],
      examTip: 'Przy funkcjach zwracających indeks lub `false` zawsze używaj `!== false` lub `=== false`.',
    },
    {
      id: 'opq4-5',
      q: 'Która z poniższych deklaracji HTML5 sprawi, że pole formularza wyśle wartość `jan` pod kluczem `$_POST["login"]` w PHP?',
      options: [
        '<form method="POST"><input type="text" id="login" value="jan"></form>',
        '<form method="POST"><input type="text" name="login" value="jan"></form>',
        '<form method="POST"><input type="text" name="login" disabled value="jan"></form>',
        '<form method="GET"><input type="text" id="login" value="jan"></form>',
      ],
      correct: 1,
      explanation: 'Do wysłania w `$_POST` potrzebne są: `method="POST"`, atrybut `name="login"` oraz brak `disabled` (pola `disabled` nie są wysyłane przez formularz, w odróżnieniu od `readonly`).',
      whyWrong: [
        'Brak atrybutu `name="login"` — samo `id` nie wysyła pola w formularzu!',
        'Poprawna odpowiedź — `method="POST"` + `name="login"`.',
        'Pole z atrybutem `disabled` NIE jest dołączane do żądania przy wysyłce formularza!',
        '`method="GET"` wysyła do `$_GET`, a `id` nie zastępuje `name`.',
      ],
      examTip: 'Pamiętaj różnicę: pole `readonly` JEST wysyłane w formularzu, a pole `disabled` NIE jest wysyłane!',
    },
    {
      id: 'opq4-6',
      q: 'Co wypisze kod JavaScript?\n```js\nconst arr = [10, 2, 1];\narr.sort();\nconsole.log(arr);\n```',
      options: ['[10, 2, 1]', 'Błąd, bo arr to const', '[1, 10, 2]', '[1, 2, 10]'],
      correct: 2,
      explanation: 'Domyślne `Array.prototype.sort()` bez funkcji porównującej konwertuje elementy na **napisy** i sortuje leksykograficznie (`"1" < "10" < "2"`). Ponadto `sort()` mutuje tablicę w miejscu, co przy `const` jest dozwolone.',
      whyWrong: [
        '`sort()` faktycznie modyfikuje tablicę.',
        '`const` nie blokuje mutacji zawartości tablicy, jedynie ponownego przypisania `arr = ...`.',
        'Poprawna odpowiedź — domyślne sortowanie napisowe w JS daje `[1, 10, 2]`.',
        'Sortowanie liczbowe wymaga komparatora: `arr.sort((a, b) => a - b)`.',
      ],
      examTip: 'W zadaniach JS zawsze sprawdzaj, czy `sort()` ma podany komparator `(a, b) => a - b`!',
    },
    {
      id: 'opq4-7',
      q: 'W skrypcie PHP wykonano: `echo "Witaj"; session_start();`. Jaki problem wystąpi (przy domyślnym buforowaniu wyjścia wyłączonym)?',
      options: [
        'Sesja zapisze się w `localStorage` przeglądarki',
        'Nie ma żadnego problemu, bo `session_start()` nie używa nagłówków HTTP',
        'Skrypt automatycznie wyczyści tekst `"Witaj"`',
        'Błąd/ostrzeżenie `headers already sent`, ponieważ `session_start()` wysyła nagłówek `Set-Cookie` przed treścią HTTP',
      ],
      correct: 3,
      explanation: 'Nagłówki HTTP (takie jak `Set-Cookie` z `session_start()` czy `Location:` z `header()`) muszą zostać wysłane przed jakimkolwiek znakiem treści HTML/tekstu.',
      whyWrong: [
        'PHP działa na serwerze i nie ma bezpośredniego dostępu do `localStorage`.',
        '`session_start()` ustawia ciasteczko sesyjne przez nagłówek HTTP.',
        'PHP nie usuwa automatycznie wysłanego już bufora bez `ob_start()`.',
        'Poprawna odpowiedź — wysłanie treści przed `session_start()` lub `header()` powoduje błąd nagłówków.',
      ],
      examTip: 'Uważaj nawet na białe znaki lub BOM UTF-8 przed tagiem `<?php`!',
    },
    {
      id: 'opq4-8',
      q: 'Co wypisze funkcja oparta o domknięcie (closure) w JavaScript?\n```js\nfunction makeCounter() {\n  let c = 0;\n  return () => ++c;\n}\nconst a = makeCounter();\nconst b = makeCounter();\nconsole.log(a(), a(), b());\n```',
      options: ['1 2 1', '0 1 0', '1 1 1', '1 2 3'],
      correct: 0,
      explanation: 'Każde wywołanie `makeCounter()` tworzy osobne środowisko leksykalne z własną zmienną `c`. Zatem `a()` zwraca `1`, potem `2`, a niezależne `b()` zwraca `1`.',
      whyWrong: [
        'Poprawna odpowiedź — `a` i `b` mają oddzielne stany `c`.',
        '`++c` to pre-inkrementacja, więc zwraca nową wartość (`1`), nie starą (`0`).',
        'Kolejne wywołanie `a()` pamięta poprzedni stan `c = 1` i zwiększa go do `2`.',
        'Zmienna `c` nie jest globalna ani współdzielona między `a` i `b`.',
      ],
      examTip: 'Zwracaj uwagę na `++c` (zwraca po zwiększeniu) vs `c++` (zwraca przed zwiększeniem).',
    },
    {
      id: 'opq4-9',
      q: 'Które wyrażenie w PHP 8 bezpiecznie wykona zapytanie SQL z parametrem `$login` bez podatności na SQL Injection?',
      options: [
        '$stmt = $pdo->prepare("SELECT id FROM u WHERE login = \'$login\'"); $stmt->execute();',
        '$stmt = $pdo->prepare("SELECT id FROM u WHERE login = ?"); $stmt->execute([$login]);',
        '$pdo->query("SELECT id FROM u WHERE login = \'$login\'");',
        '$pdo->exec("SELECT id FROM u WHERE login = " . $login);',
      ],
      correct: 1,
      explanation: 'Parametryzacja przez placeholder (`?` lub `:login`) przekazywany do `execute([...])` oddziela kod SQL od danych wejściowych.',
      whyWrong: [
        'Samo użycie `prepare` zinterpolowanym `$login` w środku zapytania nadal jest podatne na SQLi!',
        'Poprawna odpowiedź — prawdziwy Prepared Statement.',
        'Bezpośrednia interpolacja zmiennej w stringu umożliwia SQL Injection.',
        'Sklejanie kropką `.` również umożliwia SQL Injection.',
      ],
      examTip: 'Pułapka z opcją D: `prepare("... $var ...")` bez `?` / `:param` NIE chroni przed SQL Injection!',
    },
    {
      id: 'opq4-10',
      q: 'W HTML element `<button id="btn">Klik</button>` leży wewnątrz `<div id="box">...</div>`. Do obu przypięto listenery `click` (domyślne bąbelkowanie). Listener na `#btn` wywołuje `e.preventDefault()`. Czy wykona się listener na `#box`?',
      options: [
        'Tak, ale tylko przed listenerem na `#btn`',
        'Nie, bo `preventDefault()` blokuje też bąbelkowanie',
        'Tak, ponieważ `preventDefault()` nie zatrzymuje propagacji zdarzenia w górę drzewa DOM',
        'Nie, ponieważ `div` nie obsługuje zdarzeń `click`',
      ],
      correct: 2,
      explanation: 'Aby zatrzymać bąbelkowanie do rodzica `#box`, potrzebne jest `e.stopPropagation()`. Samo `e.preventDefault()` blokuje wyłącznie domyślną akcję przeglądarki.',
      whyWrong: [
        'W fazie bubbling najpierw wykonuje się element docelowy (`#btn`), potem rodzic (`#box`).',
        'Do zatrzymania bąbelkowania służy `stopPropagation()`, nie `preventDefault()`.',
        'Poprawna odpowiedź — zdarzenie nadal bąbelkuje do `#box`.',
        'Zdarzenie `click` działa na każdym elemencie DOM, w tym `div`.',
      ],
      examTip: 'W fazie capturing (trzeci argument `addEventListener(..., true)`) kolejność byłaby odwrotna: najpierw `#box`, potem `#btn`.',
    },
    {
      id: 'opq4-11',
      q: 'Co zwróci w JavaScript wyrażenie `[1, 2, 3].map(x => x * 2).filter(x => x > 3)`?',
      options: ['[true, true]', '[2, 4, 6]', '[6]', '[4, 6]'],
      correct: 3,
      explanation: '`map` tworzy `[2, 4, 6]`, a `filter(x > 3)` zostawia `[4, 6]`.',
      whyWrong: [
        '`filter` zwraca wartości tablicy, nie wyniki logiczne predykatu.',
        '`2` nie spełnia warunku `x > 3`.',
        '`4` jest większe od `3`, więc zostaje.',
        'Poprawna odpowiedź — `[4, 6]`.',
      ],
      examTip: 'Częsta pułapka: `map(x => x > 3)` dałoby `[false, false, true]`, ale `filter` zostawia oryginalne elementy.',
    },
    {
      id: 'opq4-12',
      q: 'W obiekcie PHP 8 klasy `A` mamy metodę statyczną `public static function ver() { return 8; }`. Jak wywołasz ją z zewnątrz klasy?',
      options: ['A::ver()', 'new A::ver()', 'A->ver()', 'A.ver()'],
      correct: 0,
      explanation: 'Dostęp do składowych statycznych (metod, stałych, właściwości) w PHP odbywa się operatorem `::` (Paamayim Nekudotayim).',
      whyWrong: [
        'Poprawna odpowiedź — `A::ver()`.',
        'Niepoprawna składnia.',
        '`->` służy wyłącznie do instancji obiektu (`$obj->metoda()`).',
        'Kropka `.` w PHP jest operatorem konkatenacji napisów.',
      ],
      examTip: 'Wewnątrz klasy do metody statycznej odwołujesz się przez `self::ver()` lub `static::ver()`.',
    },
  ],

  examTasks: [
    {
      id: 'oitp-task-04-1',
      deptId: 'oitp-04',
      topicId: 'opn4-2',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 1',
      source: 'OIT_TIF • JavaScript Event Loop & Closures',
      title: 'Kolejność asynchroniczna i zakres zmiennych w JS',
      maxPoints: 5,
      difficulty: 'standard',
      prompt: 'Przeanalizuj poniższy kod JavaScript i podaj dokładny ciąg znaków wypisany przez `console.log`.',
      codeSnippet: {
        lang: 'JavaScript',
        title: 'Event Loop + async/await',
        code: `async function run() {
    console.log("S");
    await Promise.resolve();
    console.log("M");
}

console.log("1");
setTimeout(() => console.log("T"), 0);
run();
Promise.resolve().then(() => console.log("P"));
console.log("2");`,
      },
      hint: 'Wszystko wewnątrz `async function run()` DO słowa `await` wykonuje się synchronicznie! Kod PO `await` trafia do Microtask Queue.',
      subtasks: [
        {
          num: '1.1',
          maxPoints: 5,
          type: 'text',
          prompt: 'Wpisz 6 wypisanych znaków po kolei bez spacji (np. `AB12CD`).',
          inputLabel: 'Kolejność znaków:',
          placeholder: 'np. AB12CD',
          expectedText: '1S2MPT',
          caseSensitive: true,
          officialAnswer: '1S2MPT',
          solutionSteps: [
            '1) Synchronicznie: `1`, potem wejście do `run()` wypisuje `S`, napotyka `await` i rejestruje resztę (`M`) w kolejce microtasków.',
            '2) Kolejka microtasków dostaje też `P` z `Promise.resolve().then(...)`.',
            '3) Synchronicznie na końcu skryptu wypisuje się `2`.',
            '4) Microtaski w kolejności rejestracji: `M`, potem `P`.',
            '5) Na końcu Macrotask (`setTimeout`): `T`. Całość: `1S2MPT`.',
          ],
          ckeKey: ['5 pkt za dokładną kolejność `1S2MPT`.'],
        },
      ],
    },
    {
      id: 'oitp-task-04-2',
      deptId: 'oitp-04',
      topicId: 'opn4-3',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 2',
      source: 'OIT_TIF • PHP 8 tablice i operatory',
      title: 'Analiza skryptu PHP 8 (tablice asocjacyjne, referencje, operatory)',
      maxPoints: 5,
      difficulty: 'standard',
      prompt: 'Przeanalizuj wykonanie poniższego skryptu PHP 8.',
      codeSnippet: {
        lang: 'PHP',
        title: 'analiza.php',
        code: `<?php
$arr = [10, 20, 30];
foreach ($arr as &$v) {
    $v += 1;
}
unset($v);
$s = "4" + "6";
$txt = "4" . "6";
echo $arr[1] . "-" . $s . "-" . $txt;`,
      },
      hint: '`&$v` modyfikuje elementy tablicy w miejscu, `+` w PHP dodaje liczby, a `.` łączy napisy.',
      subtasks: [
        {
          num: '2.1',
          maxPoints: 5,
          type: 'text',
          prompt: 'Co dokładnie wypisze instrukcja `echo`?',
          inputLabel: 'Wyjście PHP:',
          placeholder: 'np. 10-5-12',
          expectedText: '21-10-46',
          officialAnswer: '21-10-46',
          solutionSteps: [
            'Po `foreach` przez referencję `$arr` wynosi `[11, 21, 31]`, więc `$arr[1] = 21`.',
            '`$s = "4" + "6" = 10` (dodawanie arytmetyczne w PHP).',
            '`$txt = "4" . "6" = "46"` (konkatenacja).',
            'Wynik `echo`: `21-10-46`.',
          ],
          ckeKey: ['5 pkt za dokładny napis `21-10-46`.'],
        },
      ],
    },
    {
      id: 'oitp-task-04-3',
      deptId: 'oitp-04',
      topicId: 'opn4-1',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 3',
      source: 'OIT_TIF • HTML5 + DOM',
      title: 'Walidacja i semantyka HTML5 oraz DOM',
      maxPoints: 5,
      difficulty: 'podstawa',
      prompt: 'Oceń prawdziwość poniższych zdań dotyczących HTML5 i manipulacji DOM w JS.',
      hint: 'Zwróć uwagę na atrybuty `disabled` vs `readonly` oraz `textContent` vs `innerHTML`.',
      subtasks: [
        {
          num: '3.1',
          maxPoints: 5,
          type: 'tf',
          statements: [
            { text: 'Pole formularza z atrybutem `readonly` jest przesyłane w żądaniu HTTP po wysłaniu formularza, natomiast pole z `disabled` nie jest przesyłane.', answer: 'P' },
            { text: 'Użycie `el.textContent = userInput` w JS wykonuje przekazany kod `<script>` i jest podatne na XSS tak samo jak `innerHTML`.', answer: 'F' },
            { text: 'Atrybut `defer` przy `<script src="app.js" defer>` powoduje wykonanie skryptu dopiero po sparsowaniu całego HTML, przed zdarzeniem `DOMContentLoaded`.', answer: 'P' },
            { text: 'W CSS selektor `#menu .item` ma niższą specyficzność niż `.nav .menu .item`.', answer: 'F' },
          ],
          officialAnswer: 'P, F, P, F',
          solutionSteps: [
            '1. Prawda — `readonly` wysyła wartość, `disabled` jest pomijane przy submit.',
            '2. Fałsz — `textContent` traktuje dane jako czysty tekst (bezpieczne przed XSS!), w przeciwieństwie do `innerHTML`.',
            '3. Prawda — tak działa atrybut `defer` (z zachowaniem kolejności skryptów).',
            '4. Fałsz — identyfikator `#menu` ma wagę `(1,1,0)`, co wygrywa z trzema klasami `(0,3,0)`.',
          ],
          ckeKey: ['5 pkt za oceny P, F, P, F.'],
        },
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian Działu 4: HTML5, JavaScript (ES6+) i PHP 8',
    badge: 'SPRAWDZIAN DZIAŁU 4 • OIT_TIF',
    description: 'Sprawdź znajomość technologii webowych z Regulaminu OIT_TIF — 5 zadań w 20 minut.',
    headerHint: 'Wpisz dokładne wyjścia JS/PHP lub wskaż poprawną odpowiedź.',
    timeLimitMin: 20,
    tasks: [
      {
        id: 'ex-oitp-04-1',
        title: 'Koercja typów w JS',
        maxPoints: 2,
        prompt: 'Co zwróci w JavaScript wyrażenie `"12" + 3`?',
        roundingRule: 'Wpisz wynik bez cudzysłowów.',
        expectedText: '123',
        officialAnswer: '123',
        shortExplanation: 'Operator `+` z napisem po lewej wykonuje konkatenację: `"123"`.',
      },
      {
        id: 'ex-oitp-04-2',
        title: 'Odejmowanie napisów w JS',
        maxPoints: 2,
        prompt: 'Co zwróci w JavaScript wyrażenie `"12" - 3`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 9,
        tolerance: 0,
        officialAnswer: '9',
        shortExplanation: 'Operator `-` konwertuje napis `"12"` do liczby: `12 - 3 = 9`.',
      },
      {
        id: 'ex-oitp-04-3',
        title: 'Tablica w PHP',
        maxPoints: 2,
        prompt: 'W PHP mamy `$t = ["a" => 3, "b" => 7];`. Ile wypisze `echo count($t) + $t["b"];`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 9,
        tolerance: 0,
        officialAnswer: '9',
        shortExplanation: '`count($t) = 2`, `$t["b"] = 7`, suma `2 + 7 = 9`.',
      },
      {
        id: 'ex-oitp-04-4',
        title: 'Zabezpieczenie XSS w PHP',
        maxPoints: 2,
        prompt: 'Która wbudowana funkcja PHP zamienia znaki specjalne `< > & " \'` na encje HTML?',
        roundingRule: 'Wpisz nazwę funkcji PHP.',
        expectedText: ['htmlspecialchars', 'htmlentities'],
        officialAnswer: 'htmlspecialchars',
        shortExplanation: '`htmlspecialchars($s, ENT_QUOTES, "UTF-8")` jest standardową ochroną przed XSS w widokach PHP.',
      },
      {
        id: 'ex-oitp-04-5',
        title: 'Kolejność w Event Loop',
        maxPoints: 2,
        prompt: 'Która kolejka wykonuje się jako pierwsza zaraz po opróżnieniu Call Stacka w JS?',
        options: [
          'Kolejka makrozadań (Macrotask Queue — np. setTimeout)',
          'Kolejka mikrozadań (Microtask Queue — np. Promise.then)',
          'Zdarzenia renderowania z następnej klatki',
          'Kolejka WebWorkerów',
        ],
        correct: 1,
        officialAnswer: 'Kolejka mikrozadań (Microtask Queue)',
        shortExplanation: 'Event Loop opróżnia całą kolejkę microtasków zanim pobierze jedno zadanie z kolejki macrotasków.',
      },
    ],
  },
};
