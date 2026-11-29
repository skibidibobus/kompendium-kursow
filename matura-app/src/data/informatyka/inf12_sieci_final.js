export const inf12SieciFinal = {
  id: 'inf-12',
  displayNum: 12,
  code: 'DZIAŁ 12',
  title: 'Sieci IPv4, bezpieczeństwo IT i Próbny Egzamin Finałowy',
  subtitle: 'Maski podsieci CIDR, adres sieci i broadcast, protokoły (HTTP, DNS, DHCP), kryptografia (RSA, hash) i finisz przed majem.',
  duration: '6–8 h (Tydzień 22 • Maj)',
  xp: 260,

  notes: [
    {
      id: 'infn12-1',
      title: 'Adresacja IPv4, IPv6, maska podsieci (CIDR) i obliczanie sieci',
      badge: 'CKE 2024 & 2026',
      intro:
        'W niemal każdym arkuszu maturalnym (Zadanie 4–6) pojawia się pytanie zamknięte lub krótkie obliczenie z sieci komputerowych: długość adresów IPv4/IPv6, maski podsieci, adres rozgłoszeniowy i liczba użytecznych hostów.',
      blocks: [
        {
          type: 'diagram',
          svgId: 'svg-inf-12-ipv4',
          title: 'Rysunek 1. Podział 32-bitowego adresu IPv4 na część sieciową i część hosta',
          caption: 'Przy masce /N pozostaje (32 − N) bitów na hosty. Zawsze odejmujemy 2 (adres sieci i adres broadcast).',
        },
        {
          type: 'prose',
          heading: 'Szybka metoda liczenia podsieci w 30 sekund',
          paragraphs: [
            '**1. Długości adresów:** IPv4 ma **32 bity** (4 bajty, zapis dziesiętny z kropkami, np. `192.168.1.10`), a IPv6 ma **128 bitów** (8 grup szesnastkowych).',
            '**2. Adres sieci:** wykonujesz bitowy **`AND`** adresu IP i maski podsieci. (W oktecie objętym podziałem liczy się rozmiar bloku: $256 - \\text{wartość maski}$!).',
            '**3. Przykład z `/26` (`255.255.255.192`):** rozmiar bloku w 4. oktecie to $256 - 192 = 64$. Podsieci zaczynają się od `.0, .64, .128, .192`. Dla hosta `192.168.10.100`: wpada w blok `[64..127]`, więc **adres sieci** = `.64`, **pierwszy host** = `.65`, **ostatni host** = `.126`, **broadcast** = `.127`, liczba użytecznych hostów = $64 - 2 = 62$.',
          ],
        },
      ],
    },
    {
      id: 'infn12-2',
      title: 'Protokoły sieciowe i warstwy Internetu (pułapki CKE P/F)',
      badge: 'Zadanie 5 CKE 2024',
      intro:
        'CKE bardzo lubi podchwytliwe pytania Prawda/Fałsz, w których zamienia opisy protokołów miejscami (np. przypisuje pocztę e-mail do HTTP lub DNS do FTP).',
      blocks: [
        {
          type: 'table',
          title: 'Ściąga protokołów na maturę CKE',
          headers: ['Protokół', 'Domyślny port', 'Do czego służy?'],
          rows: [
            ['**HTTP / HTTPS**', '80 / 443', 'Przesyłanie stron WWW (HTTPS szyfrowane przez TLS)'],
            ['**DNS**', '53', 'Tłumaczenie nazw domenowych (np. `cke.gov.pl`) na adresy IP'],
            ['**DHCP**', '67 / 68', 'Automatyczne przydzielanie hostom adresu IP, maski, bramy i DNS'],
            ['**SMTP / IMAP / POP3**', '25 / 143 / 110', 'Poczta elektroniczna (SMTP wysyła, IMAP/POP3 odbierają)'],
            ['**FTP / SFTP**', '20–21 / 22', 'Przesyłanie plików między klientem a serwerem'],
            ['**TCP vs UDP**', 'warstwa transp.', 'TCP = połączeniowy, gwarantuje kolejność i dostarczenie; UDP = bezpołączeniowy, szybki (streaming, gry, DNS)'],
          ],
        },
      ],
    },
    {
      id: 'infn12-3',
      title: 'Kryptografia symetryczna/asymetryczna (RSA), hash i bezpieczeństwo',
      badge: 'CKE 2023 & 2025',
      intro:
        'W szyfrowaniu asymetrycznym (np. RSA) każda osoba ma **parę kluczy**: publiczny (jawny dla wszystkich) i prywatny (tajny!). Odwrócenie ich ról w pytaniach P/F to najczęstsza pułapka CKE.',
      blocks: [
        {
          type: 'grid',
          items: [
            {
              term: 'Poufność wiadomości (A → B)',
              desc: 'Nadawca B szyfruje **kluczem publicznym odbiorcy A**; odbiorca A odszyfrowuje **własnym kluczem prywatnym A**.',
              details: {
                summary: 'Dzięki temu każdy może wysłać zaszyfrowaną wiadomość do A, ale tylko A (mając swój klucz prywatny) potrafi ją odczytać!',
              },
            },
            {
              term: 'Podpis cyfrowy i uwierzytelnianie',
              desc: 'Nadawca podpisuje skrót (hash) wiadomości **własnym kluczem prywatnym**; każdy weryfikuje podpis **kluczem publicznym nadawcy**.',
              details: {
                summary: 'Funkcja skrótu (np. SHA-256) jest **jednokierunkowa** (nie da się odzyskać tekstu z hasha) i ma stałą długość wyniku.',
              },
            },
          ],
        },
        {
          type: 'callout',
          variant: 'emerald',
          title: 'Ostatnia checklista przed majową maturą z informatyki',
          items: [
            'Przed każdym zadaniem w C++ uruchom program na pliku `*_przyklad.txt` i porównaj wynik co do znaku.',
            'Przy bazach danych zawsze pamiętaj o `GROUP BY` dla kolumn spoza agregacji i `LEFT JOIN ... IS NULL` dla brakujących relacji.',
            'W Excelu sprawdź, czy wszystkie zakresy słownikowe mają `$`, a wykres ma tytuł oraz opis obu osi.',
            'Na 15 minut przed końcem zweryfikuj zawartość wszystkich plików `wynikiX.txt` i komplet plików źródłowych do oddania!',
          ],
        },
      ],
    },
  ],

  flashcards: [
    {
      id: 'inff12-1',
      front: 'Ile bitów ma adres IPv4, a ile adres IPv6?',
      back: 'IPv4: **32 bity** (4 oktety). IPv6: **128 bitów** (autentyczne pytanie z CKE Maj 2026 Zad. 6!).',
      category: 'sieci',
    },
    {
      id: 'inff12-2',
      front: 'Ile użytecznych adresów dla hostów ma podsieć o masce `/26` (`255.255.255.192`)?',
      back: 'Zostają $32 - 26 = 6$ bitów hosta $\\Rightarrow 2^6 - 2 = 64 - 2 =$ **$62$ hosty**.',
      category: 'sieci IPv4',
    },
    {
      id: 'inff12-3',
      front: 'Do czego służy protokół **DHCP**, a do czego **DNS**?',
      back: '**DHCP** automatycznie przydziela urządzeniu konfigurację sieciową (IP, maskę, bramę, DNS). **DNS** zamienia nazwę domenową na adres IP.',
      category: 'protokoły',
    },
    {
      id: 'inff12-4',
      front: 'W szyfrowaniu asymetrycznym osoba B chce wysłać **tajną wiadomość do osoby A**. Którego klucza użyje B do zaszyfrowania, a którego A do odszyfrowania?',
      back: 'B szyfruje **kluczem publicznym osoby A**; A odszyfrowuje **kluczem prywatnym osoby A**.',
      category: 'kryptografia',
    },
    {
      id: 'inff12-5',
      front: 'Czym jest **keylogger** (CKE Maj 2025 Zad. 4)?',
      back: 'Oprogramowaniem lub urządzeniem przechwytującym i rejestrującym **naciśnięcia klawiszy** użytkownika (np. w celu wykradzenia haseł).',
      category: 'bezpieczeństwo',
    },
  ],

  quiz: [
    {
      id: 'infq12-1',
      q: 'Komputer ma adres `192.168.5.130` i maskę `255.255.255.192` (`/26`). Jaki jest adres jego sieci oraz adres rozgłoszeniowy (broadcast)?',
      options: [
        'Sieć: `192.168.5.0`, Broadcast: `192.168.5.255`',
        'Sieć: `192.168.5.128`, Broadcast: `192.168.5.191`',
        'Sieć: `192.168.5.64`, Broadcast: `192.168.5.127`',
        'Sieć: `192.168.5.128`, Broadcast: `192.168.5.255`',
      ],
      correct: 1,
      explanation: 'Rozmiar bloku dla `/26` to $256 - 192 = 64$. Kolejne sieci: `.0`, `.64`, `.128`, `.192`. Adres `.130` należy do przedziału `[128..191]`, więc sieć to `.128`, a broadcast to `.191`.',
    },
    {
      id: 'infq12-2',
      q: 'Który protokół odpowiada za zamianę nazwy domenowej (np. `arkusze.pl`) na adres IP?',
      options: ['DHCP', 'SMTP', 'DNS', 'ICMP'],
      correct: 2,
      explanation: 'DNS (Domain Name System) tłumaczy nazwy domenowe na adresy IP.',
    },
    {
      id: 'infq12-3',
      q: 'Osoba A otrzymuje zaszyfrowaną asymetrycznie wiadomość od osoby B. Aby ją odszyfrować, osoba A używa:',
      options: [
        'klucza publicznego osoby B',
        'klucza prywatnego osoby A',
        'klucza publicznego osoby A',
        'klucza prywatnego osoby B',
      ],
      correct: 1,
      explanation: 'To klasyczne pytanie CKE Maj 2023 Zad. 4: wiadomość wysłaną do A odszyfrowuje się **kluczem prywatnym osoby A**.',
    },
    {
      id: 'infq12-4',
      q: 'Czym różni się protokół TCP od UDP?',
      options: [
        'UDP jest wolniejszy, bo sprawdza sumy kontrolne i potwierdzenia odbioru każdego pakietu',
        'TCP gwarantuje niezawodne dostarczenie i kolejność pakietów (jest połączeniowy), a UDP stawia na szybkość bez gwarancji odbioru',
        'TCP działa tylko w sieciach lokalnych LAN, a UDP w Internecie',
        'UDP szyfruje automatycznie cały ruch',
      ],
      correct: 1,
      explanation: 'TCP tworzy połączenie, retransmituje zgubione pakiety i dba o kolejność. UDP wysyła datagramy bez potwierdzania odbioru.',
    },
    {
      id: 'infq12-5',
      q: 'Która cecha charakteryzuje kryptograficzną funkcję skrótu (np. SHA-256)?',
      options: [
        'Na podstawie skrótu można łatwo odtworzyć oryginalne hasło',
        'Jest funkcją jednokierunkową o stałej długości wyniku, a drobna zmiana wejścia całkowicie zmienia skrót',
        'Działa tylko dla liczb pierwszych',
        'Wymaga klucza publicznego i prywatnego',
      ],
      correct: 1,
      explanation: 'Funkcja skrótu jest jednokierunkowa (nieodwracalna) i zawsze daje wynik stałej długości (np. 256 bitów dla SHA-256).',
    },
  ],
};
