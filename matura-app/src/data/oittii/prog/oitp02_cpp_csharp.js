export const oitp02CppCsharp = {
  id: 'oitp-02',
  displayNum: 2,
  code: 'DZIAŁ 2',
  title: 'Języki Kompilowane: C++ oraz C# (.NET)',
  subtitle: 'Wskaźniki, referencje, RAII, STL (vector, map, priority_queue), polimorfizm, typy wartościowe/referencyjne C#, LINQ i async/await.',
  duration: 'Etap I–III • 3,5 h',
  xp: 230,

  notes: [
    {
      id: 'opn2-1',
      title: 'C++: pamięć, wskaźniki, referencje, RAII i OOP',
      badge: 'C++17/20',
      intro:
        'W OIT_TIF język **C++** pojawia się zarówno w pytaniach o ślad wykonania i zarządzanie pamięcią, jak i w zadaniach algorytmicznych. Kluczowe jest rozumienie różnicy między przekazywaniem przez wartość, referencję i wskaźnik oraz działania polimorfizmu (`virtual`).',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Wskaźnik (`T*`) vs Referencja (`T&`)',
              desc: 'Wskaźnik przechowuje adres i może być `nullptr`; referencja to alias istniejącego obiektu.',
              details: {
                summary: 'Referencja musi zostać zainicjalizowana przy deklaracji i nie można jej później „przepiąć” na inny obiekt.',
                bullets: [
                  '`int* p = &x; *p = 10;` zmienia `x` przez dereferencję.',
                  '`void f(const vector<int>& v)` — unika kosztownego kopiowania wektora i chroni przed modyfikacją.',
                  'Arytmetyka wskaźników: `p + 1` przesuwa adres o `sizeof(T)` bajtów (np. dla `int` o 4 bajty, NIE o 1!).',
                ],
                essayUse: 'Pułapka testowa: zwrócenie referencji lub wskaźnika do lokalnej zmiennej na stosie daje Undefined Behavior (dangling reference).',
              },
            },
            {
              term: 'RAII i inteligentne wskaźniki',
              desc: '`std::unique_ptr` (wyłączna własność) i `std::shared_ptr` (licznik referencji).',
              details: {
                summary: 'RAII (Resource Acquisition Is Initialization) wiąże czas życia zasobu (pamięć, plik, muteks) z czasem życia obiektu na stosie — destruktor zwalnia zasób automatycznie.',
                bullets: [
                  '`unique_ptr` nie da się skopiować (`= delete`), można go przenieść przez `std::move`.',
                  '`shared_ptr` utrzymuje atomowy licznik referencji; gdy spada do 0, obiekt jest usuwany (uwaga na cykle — tu używamy `weak_ptr`).',
                  'Ręczne `new[]` wymaga `delete[]`, natomiast `new` wymaga `delete` — mieszanie daje UB.',
                ],
                essayUse: 'W nowoczesnym C++ zawsze preferujemy `make_unique<T>(...)` zamiast surowego `new`.',
              },
            },
            {
              term: 'Polimorfizm i `virtual` (vtable)',
              desc: 'Bez `virtual` metoda wywoływana przez wskaźnik bazowy wiązana jest statycznie!',
              details: {
                summary: 'Wiązanie dynamiczne działa wyłącznie wtedy, gdy metoda klasy bazowej jest oznaczona jako `virtual`, a wywołanie idzie przez wskaźnik lub referencję do klasy bazowej.',
                bullets: [
                  '**Wirtualny destruktor:** klasa bazowa używana polimorficznie MUSI mieć `virtual ~Base() = default;`, inaczej `delete basePtr;` nie wywoła destruktora klasy pochodnej (wyciek zasobów)!',
                  'Słowo `override` (C++11) nakazuje kompilatorowi sprawdzić, czy sygnatura dokładnie nadpisuje metodę wirtualną z klasy bazowej.',
                  'Klasa z co najmniej jedną metodą czysto wirtualną (`virtual void f() = 0;`) jest klasą abstrakcyjną (nie utworzysz jej obiektu).',
                ],
                essayUse: 'Klasyczna pułapka I etapu: `Base* b = new Derived(); b->hello();` bez `virtual` wypisze metodę z `Base`!',
              },
            },
            {
              term: 'Pułapki typów i ewaluacji w C++',
              desc: 'Dzielenie całkowite, `size_t` bez znaku, `++i` vs `i++` i kolejność argumentów.',
              details: {
                summary: 'Wiele błędów w zadaniach „co wypisze kod” wynika z niejawnych konwersji typów.',
                bullets: [
                  '`5 / 2` to `2`, dopiero `5.0 / 2` albo `(double)5 / 2` daje `2.5`.',
                  '`vector<int> v; v.size() - 1` dla pustego wektora nie wynosi `-1`, lecz `SIZE_MAX` ($2^{64}-1$), bo `size_t` jest `unsigned`!',
                  'W `for` dla `int a = 5; cout << a++ << " " << ++a;` — modyfikacja i odczyt bez punktu sekwencyjnego (przed C++17 w jednym wyrażeniu) to pułapka UB.',
                ],
                essayUse: 'W pętlach po wektorze używaj `for (int i = 0; i < (int)v.size() - 1; ++i)` albo `ssize(v)` z C++20.',
              },
            },
          ],
        },
        {
          type: 'code',
          lang: 'C++',
          title: 'Polimorfizm z virtual vs brak virtual — klasyczne zadanie testowe OIT_TIF',
          code: `#include <iostream>
using namespace std;

struct A {
    void f() { cout << "A::f "; }
    virtual void g() { cout << "A::g "; }
    virtual ~A() = default;
};

struct B : A {
    void f() { cout << "B::f "; }
    void g() override { cout << "B::g "; }
};

int main() {
    A* p = new B();
    p->f(); // brak virtual -> wiazanie statyczne: A::f
    p->g(); // jest virtual -> wiazanie dynamiczne: B::g
    delete p;
}`,
        },
      ],
    },
    {
      id: 'opn2-2',
      title: 'STL w C++: kontenery, iteratory i złożoność operacji',
      badge: 'STL C++',
      intro:
        'Standardowa Biblioteka Szablonów (STL) dostarcza gotowych struktur danych. Na testach często sprawdzana jest dokładna złożoność wstawiania/wyszukiwania oraz unieważnianie iteratorów.',
      blocks: [
        {
          type: 'table',
          title: 'Porównanie kontenerów STL w C++',
          headers: ['Kontener', 'Struktura wewnętrzna', 'Wyszukiwanie / Dostęp', 'Wstawianie', 'Porządek elementów'],
          rows: [
            ['`std::vector<T>`', 'Ciągły blok pamięci', 'O(1) po indeksie `[i]`', '`push_back` zamort. O(1); środek O(n)', 'Jak dodano'],
            ['`std::deque<T>`', 'Tablica bloków', 'O(1) po indeksie `[i]`', 'O(1) na początku i na końcu', 'Jak dodano'],
            ['`std::list<T>`', 'Lista dwukierunkowa', 'O(n) (brak `[i]`)', 'O(1) mając iterator', 'Jak dodano'],
            ['`std::set` / `std::map`', 'Drzewo czerwono-czarne', 'O(log n)', 'O(log n)', 'Posortowane rosnąco po kluczu'],
            ['`std::unordered_map`', 'Tablica haszująca', 'Średnio O(1), najgorzej O(n)', 'Średnio O(1)', 'Nieokreślony'],
            ['`std::priority_queue`', 'Kopiec binarny (max-heap)', '`top()` O(1)', '`push`/`pop` O(log n)', 'Największy na szczycie (`top()`)'],
          ],
        },
        {
          type: 'callout',
          variant: 'amber',
          title: '3 częste pułapki STL na testach OIT_TIF',
          items: [
            '`mp[klucz]` w `std::map` lub `std::unordered_map` **tworzy wpis** o wartości domyślnej (np. `0`), jeśli klucz nie istniał! Do samego sprawdzenia obecności używaj `mp.count(k)` lub `mp.find(k) != mp.end()` (w C++20: `mp.contains(k)`).',
            '`priority_queue<int>` domyślnie jest **max-heapem** (największy element ma najwyższy priorytet). Aby uzyskać min-heap (np. do Dijkstry): `priority_queue<int, vector<int>, greater<int>>`.',
            '`lower_bound(v.begin(), v.end(), x)` wymaga **posortowanego** zakresu i zwraca iterator na pierwszy element `>= x` (natomiast `upper_bound` na pierwszy element `> x`).',
          ],
        },
      ],
    },
    {
      id: 'opn2-3',
      title: 'C# (.NET): typy wartościowe/referencyjne, LINQ, właściwości i async/await',
      badge: 'C# / .NET',
      intro:
        'Język **C#** to pierwszy język wymieniony w Regulaminie OIT_TIF. Testy sprawdzają różnicę między `struct` i `class`, przekazywanie `ref`/`out`, działanie **LINQ** (leniwa ewaluacja!) oraz wyjątki i `async/await`.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: '`struct` (Value Type) vs `class` (Reference Type)',
              desc: '`struct` kopiuje zawartość przy przypisaniu; `class` kopiuje referencję do sterty.',
              details: {
                summary: 'W C# `int`, `double`, `bool`, `enum`, `DateTime` i własne `struct` są typami wartościowymi. `string`, tablice i `class` są referencyjne (`string` jest jednak niemutowalny!).',
                bullets: [
                  '`string a = "hi"; string b = a; b += "!";` nie zmienia `a`, bo konkatenacja tworzy nowy obiekt `string` na stercie.',
                  'Parametr `ref` wymaga wcześniejszej inicjalizacji zmiennej przed wywołaniem; `out` wymaga przypisania wartości wewnątrz metody przed wyjściem.',
                  'Boxing: przypisanie typu wartościowego do `object` lub interfejsu opakowuje go na stercie.',
                ],
                essayUse: 'W C# od wersji 8/9 dostępne są `record` (referencyjne z porównaniem po wartościach i `with`).',
              },
            },
            {
              term: 'LINQ — leniwe wykonywanie (Deferred Execution)',
              desc: '`Where`, `Select`, `OrderBy` budują zapytanie, ale wykonują się dopiero przy iteracji lub `ToList()`/`Count()`.',
              details: {
                summary: 'Jeśli między definicją zapytania LINQ a pętlą `foreach` zmienisz źródłową listę, zapytanie zobaczy już nowe dane!',
                bullets: [
                  '`First()` rzuca wyjątek przy pustej sekwencji; `FirstOrDefault()` zwraca wartość domyślną (`null`/`0`).',
                  '`Single()` wymaga dokładnie 1 elementu (rzuca wyjątek dla 0 lub ≥2).',
                  '`SelectMany` spłaszcza kolekcję kolekcji (odpowiednik `flatMap`).',
                  '`GroupBy` tworzy kolekcję grup `IGrouping<TKey, TElement>` z właściwością `.Key`.',
                ],
                essayUse: 'Pytanie o wynik `Where(...).Select(...).Aggregate(...)` rozwiązuj krok po kroku na kartce.',
              },
            },
            {
              term: 'Dziedziczenie w C#: `virtual`/`override` vs `new`',
              desc: 'C# wymaga jawnego `virtual` w bazie i `override` w pochodnej; brak `override` wymaga `new` (ukrywanie metody).',
              details: {
                summary: 'W przeciwieństwie do Javy, w C# metody domyślnie NIE są wirtualne (są `sealed`/niewirtualne).',
                bullets: [
                  'Klasa może dziedziczyć tylko po jednej klasie bazowej, ale implementować wiele interfejsów (`interface`).',
                  'Słowo kluczowe `sealed` na klasie blokuje dziedziczenie po niej; na metodzie blokuje dalsze `override`.',
                  '`using var f = new StreamReader(...);` automatycznie wywołuje `Dispose()` na końcu zakresu (interfejs `IDisposable`).',
                ],
                essayUse: 'Wyjątki: blok `finally` wykonuje się **zawsze** — zarówno po normalnym zakończeniu `try`, jak i po złapaniu wyjątku w `catch`.',
              },
            },
            {
              term: '`async` / `await` i `Task<T>`',
              desc: 'Asynchroniczność bez blokowania wątku (I/O, sieć, baza danych).',
              details: {
                summary: 'Operator `await` zawiesza wykonanie metody asynchronicznej bez blokowania wątku i wznawia je po ukończeniu zadania `Task`.',
                bullets: [
                  'Unikaj `async void` (wyjątkiem są event handlery UI) — nie można go `await`ować ani złapać jego wyjątku w `try/catch` wywołującego.',
                  '`Task.WhenAll(t1, t2)` uruchamia zadania równolegle i czeka na oba; dwa kolejne `await t1; await t2;` wykonają je sekwencyjnie, jeśli `t2` startuje dopiero po `t1`.',
                  '`Task.Result` lub `.Wait()` w kodzie z kontekstem synchronizacji może spowodować zakleszczenie (deadlock).',
                ],
                essayUse: 'W C# metoda `async` zwraca `Task`, `Task<T>`, `ValueTask<T>` lub (wyjątkowo) `void`.',
              },
            },
          ],
        },
        {
          type: 'code',
          lang: 'C#',
          title: 'LINQ + Deferred Execution — co wypisze ten kod C#?',
          code: `using System;
using System.Collections.Generic;
using System.Linq;

var nums = new List<int> { 2, 5, 8, 11 };
var q = nums.Where(x => x % 2 == 1).Select(x => x * 10);
nums.Add(3); // dodano PO definicji q, ale PRZED materializacja!

Console.WriteLine(string.Join(",", q)); // Wynik: 50,110,30`,
        },
      ],
    },
  ],

  flashcards: [
    { id: 'opf2-1', front: 'Czym w C++ różni się wywołanie metody przez `Base* p = new Derived()` z `virtual` oraz bez `virtual`?', back: 'Bez `virtual`: **wiązanie statyczne** (wywołuje metodę typu wskaźnika `Base`). Z `virtual`: **wiązanie dynamiczne** przez vtable (wywołuje metodę faktycznego obiektu `Derived`).', hint: 'To najczęstsza pułapka OOP w C++ i C#.', category: 'cpp' },
    { id: 'opf2-2', front: 'Dlaczego klasa bazowa w C++ używana polimorficznie musi mieć wirtualny destruktor?', back: 'Aby `delete basePtr;` wywołało najpierw destruktor klasy pochodnej, a potem bazowej. Bez `virtual ~Base()` powstaje Undefined Behavior i wyciek pamięci.', hint: '`virtual ~Base() = default;`', category: 'cpp' },
    { id: 'opf2-3', front: 'Jaka jest różnica między `std::unique_ptr` a `std::shared_ptr` w C++?', back: '`unique_ptr` ma **wyłącznego właściciela** (niekopiowalny, tylko `std::move`), a `shared_ptr` współdzieli własność za pomocą **licznika referencji**.', hint: 'Do przerywania cykli `shared_ptr` służy `std::weak_ptr`.', category: 'cpp' },
    { id: 'opf2-4', front: 'Co się stanie w C++, gdy wywołasz `mp[klucz]` na `std::map<string, int>`, a `klucz` nie istnieje?', back: 'Operator `[]` **automatycznie wstawi nowy wpis** `(klucz, 0)` do mapy! Do samego sprawdzania użyj `find()` lub `contains()`.', hint: 'Uważaj na to szczególnie w pętlach sprawdzających.', category: 'cpp' },
    { id: 'opf2-5', front: 'Jaka jest złożoność dostępu `[i]` oraz wyszukiwania w `std::vector`, `std::map` i `std::unordered_map`?', back: '`vector`: dostęp O(1), szukanie nieposort. O(n). `map`: szukanie O(log n). `unordered_map`: szukanie średnio O(1), najgorzej O(n).', hint: '`map` = drzewo RB; `unordered_map` = tablica haszująca.', category: 'cpp' },
    { id: 'opf2-6', front: 'Dlaczego `for (int i = 0; i < v.size() - 1; i++)` jest groźne dla pustego wektora `v` w C++?', back: '`v.size()` zwraca typ bez znaku `size_t`. Dla `0` wyrażenie `0u - 1` zawija się (underflow) do ogromnej liczby dodatniej ($2^{64}-1$) i pętla wychodzi poza pamięć!', hint: 'Rzutuj `(int)v.size()` lub użyj `std::ssize(v)`.', category: 'cpp' },
    { id: 'opf2-7', front: 'Czym w C# różni się `struct` od `class` podczas przypisania `b = a`?', back: '`struct` (typ wartościowy) kopiuje **całą wartość** (zmiana `b` nie zmienia `a`). `class` (typ referencyjny) kopiuje **referencję** (obie zmienne wskazują ten sam obiekt).', hint: 'Wyjątek: `string` to klasa, ale jest niemutowalna.', category: 'csharp' },
    { id: 'opf2-8', front: 'Czym różnią się modyfikatory parametrów `ref` i `out` w C#?', back: 'Zmienna przekazywana przez `ref` musi być **zainicjalizowana przed wywołaniem**; parametr `out` nie musi być zainicjalizowany przed, ale **musi dostać wartość wewnątrz metody**.', hint: 'Przykładem `out` jest `int.TryParse(s, out int x)`.', category: 'csharp' },
    { id: 'opf2-9', front: 'Kiedy faktycznie wykonuje się zapytanie LINQ takie jak `nums.Where(...).Select(...)`?', back: 'Dopiero w momencie **iteracji** (`foreach`) lub wywołania metody materializującej/agregującej (`ToList()`, `ToArray()`, `Count()`, `First()`). To tzw. **Deferred Execution**.', hint: 'Zmiana kolekcji przed `foreach` wpływa na wynik!', category: 'csharp' },
    { id: 'opf2-10', front: 'Czym różnią się `First()`, `FirstOrDefault()` oraz `Single()` w LINQ?', back: '`First()` zwraca pierwszy element (rzuca wyjątek, gdy brak); `FirstOrDefault()` zwraca `default(T)` przy braku; `Single()` wymaga **dokładnie jednego** elementu (rzuca wyjątek dla 0 i dla ≥2).', hint: '`SingleOrDefault()` rzuca wyjątek, gdy są ≥2 elementy!', category: 'csharp' },
    { id: 'opf2-11', front: 'W C# klasa pochodna definiuje metodę o tej samej nazwie co w bazie, ale używa słowa `new` zamiast `override`. Jaki jest efekt?', back: 'Ukrycie metody (method hiding) — wywołanie przez referencję typu bazowego uruchomi **starą metodę z klasy bazowej**, bez polimorfizmu!', hint: 'Polimorfizm wymaga `virtual` + `override`.', category: 'csharp' },
    { id: 'opf2-12', front: 'Do czego w C# służy konstrukcja `using var stream = ...` (lub `using (...)`)?', back: 'Gwarantuje automatyczne wywołanie metody **`Dispose()`** (interfejs `IDisposable`) po wyjściu z bloku/zakresu — nawet jeśli w środku wystąpił wyjątek.', hint: 'Odpowiednik RAII w zarządzanym świecie .NET.', category: 'csharp' },
    { id: 'opf2-13', front: 'Jak w C++ zadeklarować `priority_queue`, aby na szczycie był NAJMNIEJSZY element (min-heap)?', back: '`priority_queue<int, vector<int>, greater<int>> pq;` (domyślna `priority_queue<int>` to max-heap).', hint: 'Trzy argumenty szablonu: typ, kontener, komparator.', category: 'cpp' },
    { id: 'opf2-14', front: 'Kiedy w C# wykonywany jest blok `finally` po `try { ... } catch { ... }`?', back: '**Zawsze** — zarówno po poprawnym wykonaniu `try`, po obsłużeniu wyjątku w `catch`, jak i przed wyjściem przez `return` z `try`.', hint: 'Służy do zwalniania zasobów.', category: 'csharp' },
    { id: 'opf2-15', front: 'Co robi operator `??` (null-coalescing) oraz `?.` (null-conditional) w C#?', back: '`a ?? b` zwraca `a`, jeśli nie jest `null`, a w przeciwnym razie `b`. `obj?.Prop` bezpiecznie zwraca `null` zamiast `NullReferenceException`, gdy `obj == null`.', hint: 'Często łączone razem: `user?.Name ?? "Gość"`.', category: 'csharp' },
    { id: 'opf2-16', front: 'W C++ tablica `int a[4] = {10, 20, 30, 40}; int* p = a;`. Co oznacza wyrażenie `*(p + 2)`?', back: 'Przesuwa wskaźnik o 2 elementy typu `int` i odczytuje wartość spod tego adresu, czyli **`a[2] = 30`**.', hint: 'Arytmetyka wskaźników skaluje krok przez `sizeof(int)`.', category: 'cpp' },
  ],

  quiz: [
    {
      id: 'opq2-1',
      q: 'Co wypisze program w C++: `int a[] = {5, 10, 15, 20}; int* p = a + 1; cout << p[2] + *(a);`?',
      options: ['20', '30', '15', '25'],
      correct: 3,
      explanation: '`a + 1` wskazuje na `a[1] = 10`. Zatem `p[2]` to `*(p + 2) = a[3] = 20`, a `*a` to `a[0] = 5`. Suma: `20 + 5 = 25`.',
      whyWrong: [
        '20 to sama wartość `p[2]`, bez dodania `*a`.',
        'Gdyby `p[2]` wzięto jako `a[2]=15`, brakowałoby nadal do 30.',
        '15 to `a[2]`, pominięto przesunięcie `a + 1`.',
        'Poprawna odpowiedź — 20 + 5 = 25.',
      ],
      examTip: 'Zamieniaj `p[k]` w myślach na `*(p + k)` — wtedy `p = a + 1` daje `*(a + 1 + 2) = a[3]`.',
    },
    {
      id: 'opq2-2',
      q: 'Co wypisze kod w C++: `class B { public: void f() { cout << 1; } virtual void g() { cout << 2; } }; class D : public B { public: void f() { cout << 3; } void g() override { cout << 4; } }; B* x = new D(); x->f(); x->g();`?',
      options: ['14', '34', '12', '32'],
      correct: 0,
      explanation: 'Metoda `f()` nie jest wirtualna, więc dla wskaźnika `B*` wywołuje się `B::f()` (`1`). Metoda `g()` jest wirtualna, więc wywołuje się `D::g()` (`4`). Wynik: `14`.',
      whyWrong: [
        'Poprawna odpowiedź — statycznie `B::f` (1) + dynamicznie `D::g` (4).',
        '34 byłoby tylko wtedy, gdyby `f()` także miało `virtual` lub wskaźnik był typu `D*`.',
        '12 wystąpiłoby dla obiektu `new B()`.',
        'Brak dopasowania do reguł wiązania dynamicznego.',
      ],
      examTip: 'Sprawdzaj słowo `virtual` w klasie BAZOWEJ dla każdej metody z osobna.',
    },
    {
      id: 'opq2-3',
      q: 'Który typ inteligentnego wskaźnika w C++ należy zastosować, aby dwie struktury wskazujące na siebie nawzajem NIE utworzyły wycieku pamięci przez cykl referencji?',
      options: ['std::unique_ptr', 'std::weak_ptr', 'std::shared_ptr po obu stronach', 'std::auto_ptr'],
      correct: 1,
      explanation: '`std::weak_ptr` obserwuje obiekt zarządzany przez `shared_ptr` bez zwiększania licznika silnych referencji, przerywając cykl.',
      whyWrong: [
        '`unique_ptr` służy do wyłącznej własności, nie do współdzielenia w grafie.',
        'Poprawna odpowiedź — `weak_ptr` rozwiązuje cykle `shared_ptr`.',
        'Dwa `shared_ptr` wskazujące na siebie nigdy nie spadną z licznikiem do 0.',
        '`auto_ptr` został usunięty w C++17.',
      ],
      examTip: 'Pamiętaj trójkę z `<memory>`: `unique_ptr` (1 właściciel), `shared_ptr` (wielu), `weak_ptr` (obserwator bez własności).',
    },
    {
      id: 'opq2-4',
      q: 'Co znajduje się w `std::set<int> s = {5, 1, 5, 3};` oraz jaka jest złożoność dodania elementu `s.insert(2)`?',
      options: [
        '`{5, 1, 5, 3}` z duplikatami, złożoność O(1)',
        '`{1, 3, 5}`, złożoność O(1) w pesymistycznym przypadku',
        '`{1, 3, 5}` w porządku rosnącym, złożoność O(log n)',
        '`{5, 3, 1}`, złożoność O(n)',
      ],
      correct: 2,
      explanation: '`std::set` usuwa duplikaty i utrzymuje elementy posortowane rosnąco w zrównoważonym drzewie binarnym (RB-tree), co daje O(log n).',
      whyWrong: [
        'Duplikaty dopuszcza `std::multiset` lub `vector`.',
        'Pesymistyczne O(1) nie dotyczy ani `set` (O(log n)), ani `unordered_set` (pesymistycznie O(n)).',
        'Poprawna odpowiedź — unikalne, posortowane, O(log n).',
        'Domyślny komparator to `less<int>`, czyli porządek rosnący.',
      ],
      examTip: '`std::unordered_set` ma średnio O(1), ale nie sortuje elementów.',
    },
    {
      id: 'opq2-5',
      q: 'W C# napisano: `struct Point { public int X; } Point p1 = new Point { X = 5 }; Point p2 = p1; p2.X = 99; Console.WriteLine(p1.X);`. Co zostanie wypisane?',
      options: ['0', 'Błąd kompilacji', '99', '5'],
      correct: 3,
      explanation: '`struct` w C# jest typem wartościowym — przypisanie `p2 = p1` tworzy niezależną kopię, więc zmiana `p2.X` nie wpływa na `p1.X`.',
      whyWrong: [
        'Pole zostało jawnie ustawione na 5.',
        'Kod jest w pełni poprawny składniowo.',
        '99 zostałoby wypisane, gdyby `Point` był zadeklarowany jako `class`.',
        'Poprawna odpowiedź — `p1.X` pozostaje równe 5.',
      ],
      examTip: 'Zawsze zwracaj uwagę na słowo kluczowe `struct` vs `class` w pytaniach C#!',
    },
    {
      id: 'opq2-6',
      q: 'Jaki będzie wynik zapytania LINQ w C#: `new[] { 1, 2, 3, 4, 5 }.Where(x => x > 2).Select(x => x * 2).Sum()`?',
      options: ['24', '12', '18', '30'],
      correct: 0,
      explanation: '`Where(x > 2)` zostawia `{3, 4, 5}`. `Select(x * 2)` daje `{6, 8, 10}`. `Sum()` zwraca `6 + 8 + 10 = 24`.',
      whyWrong: [
        'Poprawna odpowiedź — 6 + 8 + 10 = 24.',
        '12 to suma `{3, 4, 5}` przed podwojeniem.',
        '18 byłoby bez piątki albo z błędnym warunkiem.',
        '30 to suma wszystkich elementów po podwojeniu bez filtrowania `Where`.',
      ],
      examTip: 'Rozpisuj potok LINQ linia po linii jako kolejne przekształcenia kolekcji.',
    },
    {
      id: 'opq2-7',
      q: 'W C# lista `xs` ma 3 elementy: `{10, 20, 30}`. Która metoda LINQ rzuci wyjątek przy predykacie `x => x > 15`?',
      options: ['xs.FirstOrDefault(x => x > 15)', 'xs.Single(x => x > 15)', 'xs.Any(x => x > 15)', 'xs.First(x => x > 15)'],
      correct: 1,
      explanation: 'Warunek `x > 15` spełniają DWA elementy (`20` i `30`). Metoda `Single()` wymaga dokładnie jednego pasującego elementu, więc przy dwóch rzuca `InvalidOperationException`.',
      whyWrong: [
        '`FirstOrDefault` spokojnie zwraca `20`.',
        'Poprawna odpowiedź — `Single` (i `SingleOrDefault`) rzuca wyjątek przy >1 dopasowaniu.',
        '`Any` zwraca `true`.',
        '`First` spokojnie zwraca `20`.',
      ],
      examTip: 'Pułapka z `SingleOrDefault`: słowo `OrDefault` ratuje tylko przy 0 elementach — przy ≥2 elementach nadal leci wyjątek!',
    },
    {
      id: 'opq2-8',
      q: 'Co robi w C++ instrukcja `sort(v.begin(), v.end(), greater<int>());`?',
      options: [
        'Zwraca największy element wektora',
        'Odwraca wektor bez sortowania',
        'Sortuje wektor `v` malejąco',
        'Sortuje wektor `v` rosnąco',
      ],
      correct: 2,
      explanation: 'Komparator `greater<int>()` ustawia elementy tak, że dla poprzednika `a` i następnika `b` spełnione jest `a > b` (kolejność malejąca).',
      whyWrong: [
        'Do maksimum służy `*max_element(...)`.',
        'Odwracanie to `reverse(v.begin(), v.end())`.',
        'Poprawna odpowiedź — porządek malejący.',
        'Domyślne `sort(v.begin(), v.end())` sortuje rosnąco (`less<>`).',
      ],
      examTip: 'W `priority_queue` komparator `greater<int>` działa odwrotnie niż w `sort`: w kolejce priorytetowej daje min-heap (najmniejszy na górze)!',
    },
    {
      id: 'opq2-9',
      q: 'W C# metoda `int Test()` zawiera `try { return 1; } finally { Console.Write("F"); }`. Co się stanie przy jej wywołaniu?',
      options: [
        'Wypisze `"1F"`',
        'Zwróci `1`, a blok `finally` zostanie pominięty przez `return`',
        'Rzuci wyjątek kompilacji, bo po `return` nie może być `finally`',
        'Wypisze `"F"` na konsolę, a metoda zwróci `1`',
      ],
      correct: 3,
      explanation: 'Blok `finally` w C# wykonuje się zawsze przed opuszczeniem metody przez `return` z bloku `try`. W bloku `finally` nie wolno jedynie używać `return`.',
      whyWrong: [
        'Sama metoda zwraca `1`, nie wypisuje go.',
        '`finally` nie zostaje pominięte przez `return` w `try` ani `catch`.',
        'Konstrukcja jest w pełni poprawna w C#.',
        'Poprawna odpowiedź — `finally` wykona się przed faktycznym powrotem z `1`.',
      ],
      examTip: 'Zapamiętaj: `finally` NIE wykona się jedynie w ekstremalnych sytuacjach jak `Environment.FailFast` lub utrata zasilania.',
    },
    {
      id: 'opq2-10',
      q: 'Która sygnatura w C# poprawnie przekazuje zmienną tak, aby metoda mogła przypisać jej wartość bez uprzedniej inicjalizacji po stronie wywołującego?',
      options: [
        'bool TryParseId(string s, out int id)',
        'bool TryParseId(string s, int id)',
        'bool TryParseId(string s, ref int id)',
        'bool TryParseId(string s, in int id)',
      ],
      correct: 0,
      explanation: 'Modyfikator `out` pozwala przekazać niezainicjalizowaną zmienną i zobowiązuje metodę do jej ustawienia przed powrotem. `in` przekazuje referencję tylko do odczytu.',
      whyWrong: [
        'Poprawna odpowiedź — `out int id`.',
        'Zwykły parametr wartościowy nie zmienia zmiennej na zewnątrz.',
        '`ref` wymaga wcześniejszego przypisania wartości przed wywołaniem metody.',
        '`in` jest przekazywaniem przez referencję tylko do odczytu (niemodyfikowalne).',
      ],
      examTip: '`in` = read-only ref; `ref` = read-write ref (wymaga init przed); `out` = write-out ref (wymaga init w metodzie).',
    },
    {
      id: 'opq2-11',
      q: 'Co wypisze kod w C++: `int x = 7, y = 2; double z = x / y; cout << z;`?',
      options: ['Błąd kompilacji', '3', '3.5', '3.00'],
      correct: 1,
      explanation: 'Dzielenie `x / y` odbywa się między dwoma typami `int`, więc daje wynik całkowity `3`. Dopiero potem `3` konwertuje się na `double z = 3.0`, a `cout` bez flagi `fixed` wypisze `3`.',
      whyWrong: [
        'Konwersja z `int` na `double` jest niejawna i poprawna.',
        'Poprawna odpowiedź — dzielenie całkowite następuje przed przypisaniem do `double`!',
        '3.5 wymagałoby `(double)x / y`.',
        '`cout` domyślnie nie dopisuje `.00` bez `fixed << setprecision(2)`.',
      ],
      examTip: 'Typ zmiennej po lewej stronie `=` nie zmienia typu operacji po prawej stronie `=`!',
    },
    {
      id: 'opq2-12',
      q: 'Jaka jest główna różnica między `async Task FooAsync()` a `async void FooAsync()` w C#?',
      options: [
        'Nie ma żadnej różnicy w obsłudze wyjątków',
        '`async void` działa szybciej na osobnym wątku CPU',
        '`async Task` pozwala użyć `await` i przechwycić wyjątek przez wywołującego; `async void` uniemożliwia `await` i może wysypać proces nieobsłużonym wyjątkiem',
        '`async Task` blokuje wątek UI, a `async void` nie',
      ],
      correct: 2,
      explanation: '`Task` niesie stan wykonania i ewentualny wyjątek z powrotem do `await`. `async void` jest „fire-and-forget” (dozwolone wyłącznie dla handlerów zdarzeń).',
      whyWrong: [
        'Wyjątki z `async void` trafiają bezpośrednio w `SynchronizationContext` / `AppDomain` i nie dają się złapać w `try { FooAsync(); } catch`.',
        'Oba mechanizmy korzystają z maszyny stanów kompilatora, szybkość wątku nie zależy od `void`.',
        'Poprawna odpowiedź — zawsze zwracaj `Task` lub `Task<T>`.',
        'Żadne `async` samo z siebie nie blokuje wątku UI (chyba że użyjesz `.Result`/`.Wait()`).',
      ],
      examTip: 'W testach C# zasada brzmi: „Avoid `async void` except for event handlers”.',
    },
  ],

  examTasks: [
    {
      id: 'oitp-task-02-1',
      deptId: 'oitp-02',
      topicId: 'opn2-1',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 1',
      source: 'OIT_TIF • Analiza kodu C++ (0–5 pkt)',
      title: 'Śledzenie wskaźników, referencji i polimorfizmu w C++',
      maxPoints: 5,
      difficulty: 'standard',
      prompt: 'Przeanalizuj poniższy kod w języku C++17 i wyznacz dokładne wartości wypisane na standardowe wyjście.',
      codeSnippet: {
        lang: 'C++',
        title: 'Analiza pamięci i vtable',
        code: `#include <iostream>
using namespace std;

void step(int* p, int& r) {
    *p += 4;
    r *= 2;
}

struct Base {
    int v = 10;
    virtual int calc() const { return v; }
    virtual ~Base() = default;
};

struct Sub : Base {
    int calc() const override { return v + 5; }
};

int main() {
    int a = 3, b = 5;
    step(&a, b);
    Base* obj = new Sub();
    obj->v = a;
    cout << a << " " << b << " " << obj->calc() << "\\n";
    delete obj;
}`,
      },
      hint: '`a` przechodzi przez wskaźnik (`*p += 4`), `b` przez referencję (`r *= 2`), a `calc()` jest `virtual`.',
      subtasks: [
        {
          num: '1.1',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Jaką wartość będzie miała zmienna `a` oraz `b`? Podaj sumę `a + b`.',
          expectedValue: 17,
          tolerance: 0,
          officialAnswer: '17 (a = 7, b = 10)',
          solutionSteps: ['`a = 3 + 4 = 7`, `b = 5 * 2 = 10`, więc `a + b = 17`.'],
          ckeKey: ['2 pkt za poprawne wyznaczenie sumy 17.'],
        },
        {
          num: '1.2',
          maxPoints: 3,
          type: 'text',
          prompt: 'Podaj dokładnie całą linię wypisaną przez `cout` (trzy liczby oddzielone pojedynczą spacją).',
          inputLabel: 'Wyjście programu:',
          placeholder: 'np. 1 2 3',
          expectedText: '7 10 12',
          officialAnswer: '7 10 12',
          solutionSteps: [
            '`obj->v = a` ustawia `v = 7` w obiekcie `Sub`.',
            'Ponieważ `calc()` jest wirtualne, wywołuje się `Sub::calc()`, zwracające `7 + 5 = 12`.',
          ],
          ckeKey: ['3 pkt za dokładny napis `7 10 12`.'],
        },
      ],
    },
    {
      id: 'oitp-task-02-2',
      deptId: 'oitp-02',
      topicId: 'opn2-2',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II',
      taskNumber: 'Zadanie 2',
      source: 'OIT_TIF • STL i kontenery C++',
      title: 'Zliczanie mapą i kolejka priorytetowa w C++',
      maxPoints: 5,
      difficulty: 'standard',
      prompt: 'Przeanalizuj wykonanie programu korzystającego ze struktur `std::map` i `std::priority_queue`.',
      codeSnippet: {
        lang: 'C++',
        title: 'STL trace',
        code: `#include <iostream>
#include <map>
#include <queue>
#include <vector>
using namespace std;

int main() {
    map<string, int> m;
    m["ala"] = 2;
    if (m["ola"] > 0) cout << "X";
    priority_queue<int, vector<int>, greater<int>> pq;
    pq.push(15); pq.push(4); pq.push(9);
    pq.pop();
    cout << m.size() << " " << pq.top();
}`,
      },
      hint: 'Pamiętaj, co robi odwołanie `m["ola"]` na `std::map` oraz jaki porządek utrzymuje `greater<int>`.',
      subtasks: [
        {
          num: '2.1',
          maxPoints: 2,
          type: 'numeric',
          prompt: 'Ile wyniesie `m.size()` po wykonaniu instrukcji `if (m["ola"] > 0)`?',
          expectedValue: 2,
          tolerance: 0,
          officialAnswer: '2',
          solutionSteps: ['Dostęp `m["ola"]` wstawił do mapy klucz `"ola"` z wartością domyślną `0`, więc w mapie są 2 klucze: `"ala"` i `"ola"`.'],
          ckeKey: ['2 pkt za wynik 2.'],
        },
        {
          num: '2.2',
          maxPoints: 3,
          type: 'text',
          prompt: 'Co dokładnie wypisze `cout` na końcu funkcji `main`?',
          inputLabel: 'Wyjście:',
          placeholder: 'np. 1 4',
          expectedText: '2 9',
          officialAnswer: '2 9',
          solutionSteps: [
            '`pq` jest min-heapem (`greater<int>`), więc trzyma `[4, 9, 15]`.',
            '`pq.pop()` usuwa najmniejszy element (`4`), więc nowym `pq.top()` jest `9`.',
            'Wyjście: `2 9`.',
          ],
          ckeKey: ['3 pkt za odpowiedź `2 9`.'],
        },
      ],
    },
    {
      id: 'oitp-task-02-3',
      deptId: 'oitp-02',
      topicId: 'opn2-3',
      year: 2027,
      session: 'Symulacja OIT_TIF • Etap II/III',
      taskNumber: 'Zadanie 3',
      source: 'OIT_TIF • C# LINQ i typy',
      title: 'Leniwy LINQ i typy wartościowe w C#',
      maxPoints: 5,
      difficulty: 'rozszerzony',
      prompt: 'Określ wynik wykonania poniższego kodu w C#.',
      codeSnippet: {
        lang: 'C#',
        title: 'LINQ + struct vs list',
        code: `var list = new List<int> { 1, 4, 6, 9 };
var query = list.Where(x => x % 2 == 0).Select(x => x + 1);
list.Add(8);
int first = query.First();
int sum = query.Sum();
Console.WriteLine($"{first} {sum}");`,
      },
      hint: '`list.Add(8)` wykonuje się przed pierwszym wyliczeniem `query`.',
      subtasks: [
        {
          num: '3.1',
          maxPoints: 5,
          type: 'text',
          prompt: 'Podaj dokładny tekst wypisany przez `Console.WriteLine` (dwie liczby rozdzielone spacją).',
          inputLabel: 'Wyjście C#:',
          placeholder: 'np. 3 14',
          expectedText: '5 21',
          officialAnswer: '5 21',
          solutionSteps: [
            'W chwili iteracji `list` zawiera `{1, 4, 6, 9, 8}`.',
            'Parzyste elementy to `4, 6, 8`.',
            'Po `Select(x => x + 1)` otrzymujemy `{5, 7, 9}`.',
            '`First() = 5`, `Sum() = 5 + 7 + 9 = 21`. Wyjście: `5 21`.',
          ],
          ckeKey: ['5 pkt za dokładną odpowiedź `5 21`.'],
        },
      ],
    },
  ],

  exam: {
    title: 'Sprawdzian Działu 2: C++ (STL, wskaźniki, OOP) oraz C# (LINQ, typy)',
    badge: 'SPRAWDZIAN DZIAŁU 2 • OIT_TIF',
    description: 'Przetestuj biegłość w analizie kodu C++ i C# — 5 zadań w 20 minut.',
    headerHint: 'Wpisz dokładne wyjścia lub wartości liczbowe.',
    timeLimitMin: 20,
    tasks: [
      {
        id: 'ex-oitp-02-1',
        title: 'Dzielenie i rzutowanie w C++',
        maxPoints: 2,
        prompt: 'Co wypisze kod C++: `int a = 9, b = 4; cout << (a / b) * 10 + (a % b);`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 21,
        tolerance: 0,
        officialAnswer: '21',
        shortExplanation: '`9 / 4 = 2`, `9 % 4 = 1`, więc `2 * 10 + 1 = 21`.',
      },
      {
        id: 'ex-oitp-02-2',
        title: 'Operacje na `std::vector`',
        maxPoints: 2,
        prompt: 'Wektor `v = {2, 4, 6, 8}`. Wykonano `v.pop_back(); v.push_back(10);`. Ile wynosi `v.back() - v.front()`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 8,
        tolerance: 0,
        officialAnswer: '8',
        shortExplanation: 'Po operacjach `v = {2, 4, 6, 10}`, więc `10 - 2 = 8`.',
      },
      {
        id: 'ex-oitp-02-3',
        title: 'LINQ w C#',
        maxPoints: 2,
        prompt: 'Jaki wynik zwróci wyrażenie C#: `new[] { 3, 1, 4, 1, 5 }.Distinct().Count()`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 4,
        tolerance: 0,
        officialAnswer: '4',
        shortExplanation: 'Unikalne elementy to `3, 1, 4, 5` — łącznie 4 elementy.',
      },
      {
        id: 'ex-oitp-02-4',
        title: 'Przekazywanie `struct` w C#',
        maxPoints: 2,
        prompt: 'Jeśli `struct Box { public int W; }`, wykonano `Box a = new() { W = 12 }; Box b = a; b.W = 30;`, jaka będzie wartość `a.W + b.W`?',
        roundingRule: 'Podaj liczbę całkowitą.',
        expectedValue: 42,
        tolerance: 0,
        officialAnswer: '42',
        shortExplanation: '`Box` jest `struct` (typem wartościowym), więc `a.W = 12` i `b.W = 30`, suma `42`.',
      },
      {
        id: 'ex-oitp-02-5',
        title: 'Komparator w C++',
        maxPoints: 2,
        prompt: 'Jakiej nazwy typu z biblioteki `<memory>` użyjesz do wyłącznej własności wskaźnika w C++ (bez kopiowania)?',
        roundingRule: 'Wpisz nazwę typu (np. `unique_ptr`).',
        expectedText: ['unique_ptr', 'std::unique_ptr'],
        officialAnswer: 'unique_ptr',
        shortExplanation: '`std::unique_ptr` gwarantuje wyłączną własność zasobu i automatyczne zwolnienie w destruktorze.',
      },
    ],
  },
};
