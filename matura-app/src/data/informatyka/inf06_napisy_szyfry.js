export const inf06NapisySzyfry = {
  id: 'inf-06',
  displayNum: 6,
  code: 'DZIAŁ 6',
  title: 'Algorytmy na napisach, szyfry i wyszukiwanie wzorca',
  subtitle: 'Palindromy, anagramy (cnt[256]), szyfr Cezara i Vigenère’a, prefiksy/sufiksy oraz porównywanie napisów w C++.',
  duration: '8–10 h (Tydzień 11–12)',
  xp: 250,

  notes: [
    {
      id: 'infn6-1',
      title: 'Palindromy, anagramy i zliczanie częstości znaków',
      badge: 'Klasyki CKE',
      intro:
        'Zadania na tekstach to niemal gwarantowane punkty w Arkuszu 2 CKE (np. *Symbole* 2025, *Pary słów* 2026, *Anagram binarny* 2023). Kluczem jest bezbłędne posługiwanie się tablicą częstości znaków.',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Palindrom w O(n) oraz Anagram w O(n) bez sortowania',
          code: `bool isPalindrome(const string& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (s[l++] != s[r--]) return false;
    }
    return true;
}

// Anagram (dla liter 'a'..'z' lub dowolnego ASCII) w O(n + 26)
bool areAnagrams(const string& a, const string& b) {
    if (a.size() != b.size()) return false;
    int cnt[26] = {0};
    for (char c : a) cnt[c - 'a']++;
    for (char c : b) cnt[c - 'a']--;
    for (int x : cnt) if (x != 0) return false;
    return true;
}`,
        },
        {
          type: 'callout',
          variant: 'amber',
          title: 'Pułapka z anagramami liczb i napisów!',
          items: [
            'Sprawdzenie samej sumy kodów ASCII lub samego `XOR` znaków to **błąd** (np. `"ac"` i `"bb"` mają tę samą sumę ASCII!).',
            'Pewny test anagramów to zawsze albo tablica częstości `cnt[26]` / `cnt[256]`, albo posortowanie obu kopii napisów `sort(a); sort(b); return a == b;`.',
          ],
        },
      ],
    },
    {
      id: 'infn6-2',
      title: 'Szyfr Cezara, Vigenère’a i szyfry przestawieniowe',
      badge: 'Podstawa CKE',
      intro:
        'Szyfr Cezara przesuwa każdą literę o stały klucz $k$ cyklicznie w alfabecie 26-literowym. Przy odszyfrowywaniu ujemna reszta z dzielenia `%` w C++ bywa groźną pułapką!',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Szyfr Cezara (szyfrowanie i bezpieczne deszyfrowanie dla ujemnych k)',
          code: `string caesar(const string& s, int k) {
    string out = s;
    k = ((k % 26) + 26) % 26; // normalizacja klucza (działa też dla k < 0!)
    for (char& c : out) {
        if (c >= 'A' && c <= 'Z') {
            c = char('A' + (c - 'A' + k) % 26);
        } else if (c >= 'a' && c <= 'z') {
            c = char('a' + (c - 'a' + k) % 26);
        }
    }
    return out;
}
// Deszyfrowanie: caesar(szyfrogram, -k);`,
        },
        {
          type: 'prose',
          heading: 'Szyfr Vigenère’a i szyfr płotkowy',
          paragraphs: [
            '**Szyfr Vigenère’a** to wieloalfabetowy szyfr Cezara: $i$-ta litera tekstu jawnego jest przesuwana o klucz $k_i = \\text{key}[i \\bmod |\\text{key}|] - \\text{\'A\'}$.',
            '**Szyfr przestawieniowy (kolumnowy / płotkowy)** nie zmienia znaków ani ich częstości — zmienia wyłącznie ich kolejność (szyfrogram jest anagramem tekstu jawnego!).',
          ],
        },
      ],
    },
    {
      id: 'infn6-3',
      title: 'Wyszukiwanie wzorca, prefiksy, sufiksy i porównania leksykograficzne',
      badge: 'CKE Sufiksy 2023',
      intro:
        'W zadaniach maturalnych trzeba umieć wyszukać wzorzec metodą naiwną (lub `s.find`) oraz porównywać sufiksy i prefiksy (np. zadanie *Sufiksy* z CKE Czerwiec 2023).',
      blocks: [
        {
          type: 'code',
          lang: 'C++',
          title: 'Wyszukiwanie wszystkich wystąpień wzorca + porównanie sufiksów',
          code: `// Wszystkie indeksy wystąpienia wzorca p w tekście t (naiwne O(|t|*|p|))
vector<int> findAll(const string& t, const string& p) {
    vector<int> pos;
    for (int i = 0; i + (int)p.size() <= (int)t.size(); ++i) {
        bool match = true;
        for (int j = 0; j < (int)p.size(); ++j) {
            if (t[i + j] != p[j]) { match = false; break; }
        }
        if (match) pos.push_back(i);
    }
    return pos;
}

// Czy sufiks zaczynający się od pozycji k1 jest mniejszy leksykograficznie od k2?
// W C++ wystarczy porównać: s.substr(k1) < s.substr(k2) (albo pętlą znak po znaku w O(n)!)`,
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff6-1',
      front: 'Dlaczego w C++ przy odszyfrowywaniu szyfru Cezara dla `k > 0` zapis `(c - \'A\' - k) % 26` może dać zły wynik?',
      back: 'Ponieważ w C++ operator `%` dla liczb ujemnych zwraca wartość ujemną (np. `-3 % 26 == -3`). Bezpieczny zapis to `((c - \'A\' - k) % 26 + 26) % 26`.',
      category: 'pułapka C++',
    },
    {
      id: 'inff6-2',
      front: 'Czym różni się **podciąg** od **podnapisu (spójnego fragmentu)**?',
      back: '**Podnapis** musi składać się z kolejnych, sąsiadujących znaków napisu. **Podciąg** powstaje przez wykreślenie dowolnych (niekoniecznie sąsiednich) znaków z zachowaniem kolejności.',
      category: 'teoria tekstów',
    },
    {
      id: 'inff6-3',
      front: 'Ile sufiksów (niepustych) ma słowo długości $n$ i jakie ma najmniejszy sufiks słowa `"kajak"`?',
      back: 'Ma $n$ niepustych sufiksów. Dla `"kajak"`: `"kajak"`, `"ajak"`, `"jak"`, `"ak"`, `"k"` — najmniejszy leksykograficznie to `"ajak"`.',
      category: 'sufiksy',
    },
    {
      id: 'inff6-4',
      front: 'Jaka jest złożoność czasowa naiwnego wyszukiwania wzorca długości $m$ w tekście długości $n$?',
      back: '$O(n \\cdot m)$ w przypadku pesymistycznym (np. szukanie `"aaaab"` w `"aaaaaaaaaa..."`).',
      category: 'złożoność',
    },
    {
      id: 'inff6-5',
      front: 'Po czym od razu poznasz, że szyfrogram powstał z szyfru przestawieniowego, a nie podstawieniowego?',
      back: 'Szyfrogram ma **identyczny rozkład częstości znaków** jak tekst jawny (jest jego anagramem).',
      category: 'kryptografia',
    },
  ],

  quiz: [
    {
      id: 'infq6-1',
      q: 'Zaszyfrowano słowo `"ZEBRA"` szyfrem Cezara z kluczem $k = 3$ (alfabet 26-literowy A..Z). Jaki powstanie szyfrogram?',
      options: ['`CHEUD`', '`CHEVD`', '`BHEUD`', '`CHEUC`'],
      correct: 0,
      explanation: '`Z(+3)=C`, `E(+3)=H`, `B(+3)=E`, `R(+3)=U`, `A(+3)=D` $\\Rightarrow$ `CHEUD`.',
    },
    {
      id: 'infq6-2',
      q: 'Które wyrażenie w C++ poprawnie sprawdza, czy tekst `s` zaczyna się od prefiksu `pref` (bez błędów dla krótkiego `s`)?',
      options: [
        '`s.substr(0, pref.size()) == pref`',
        '`s.size() >= pref.size() && s.compare(0, pref.size(), pref) == 0`',
        '`s.find(pref) != string::npos`',
        'Oba pierwsze warianty są bezpieczne (`substr` w C++ przycina do końca, gdy `pos <= s.size()`)',
      ],
      correct: 3,
      explanation: 'Zarówno `s.substr(0, pref.size()) == pref` (bo `pos = 0 <= s.size()`), jak i `s.size() >= pref.size() && s.compare(...) == 0` działają poprawnie. Wariant z `s.find(pref) != npos` sprawdziłby wystąpienie gdziekolwiek, a nie tylko na początku!',
    },
    {
      id: 'infq6-3',
      q: 'W zadaniu CKE Czerwiec 2023 („Sufiksy”) słowo `s = "masakra"` ma 7 sufiksów (indeksowanych od 1). Który sufiks jest najmniejszy w porządku alfabetycznym?',
      options: ['`a` (indeks 7)', '`akra` (indeks 4)', '`asakra` (indeks 2)', '`kra` (indeks 5)'],
      correct: 0,
      explanation: 'Porównujemy sufiksy zaczynające się od `a`: `"a"` vs `"akra"` vs `"asakra"`. Najkrótszy prefiksowo napis `"a"` wygrywa z `"akra"`!',
    },
    {
      id: 'infq6-4',
      q: 'Która z poniższych funkcji w C++ najbezpieczniej i najszybciej ($O(n)$) liczy wspólną liczbę wystąpień każdej litery `a..z` w dwóch słowach `s1` i `s2` (jak w CKE Maj 2026 Zad. 3.2)?',
      options: [
        'Zliczanie częstości w dwóch tablicach `c1[26]`, `c2[26]` i zsumowanie `min(c1[i], c2[i])`',
        'Podwójna pętla `for` z usuwaniem znaków przez `erase`',
        'Porównanie długości `min(s1.size(), s2.size())`',
        'Zsumowanie kodów ASCII obu słów',
      ],
      correct: 0,
      explanation: 'Dwie tablice 26-elementowe zliczają częstości w $O(|s_1| + |s_2|)$, a potem sumujemy `min(c1[i], c2[i])` dla $i=0..25$.',
    },
    {
      id: 'infq6-5',
      q: 'Ile różnych niepustych spójnych podnapisów można co najwyżej wyciąć ze słowa o długości $n = 4$ złożonego z różnych liter (np. `"ABCD"`)?',
      options: ['4', '8', '10', '16'],
      correct: 2,
      explanation: 'Liczba niepustych spójnych przedziałów $[i..j]$ wynosi $\\frac{n(n+1)}{2} = \\frac{4 \\cdot 5}{2} = 10$.',
    },
  ],
};
