---
change_id: szukaj-treningu
title: Ania szuka treningu po rodzaju w polu szukania na stronie
status: archived
created: 2026-12-12
updated: 2026-12-12
archived_at: 2026-12-12T08:46:58Z
---

## Notes

**Problem.** Strona `/` pokazuje wszystkie treningi Ani bez możliwości zawężenia ich do jednego rodzaju (`src/index.js:13`, funkcja `strona` tylko wypisuje listę). Gdy treningów przybywa, Ania musi przeglądać całą listę, żeby znaleźć np. same biegi.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Ania nie może zobaczyć tylko treningów jednego rodzaju | strona nie ma pola szukania, a `strona` nie filtruje listy | PRD, US-03: „Ania szuka treningu po rodzaju.”; `src/index.js:13` | krok 1 · C1 · C2 |
| Wpisany tekst mógłby trafić do strony jako kod | wartość pola wraca do strony w polu formularza | nowa funkcja, jeszcze jej nie ma w kodzie; wpis wynika z FR-002 (pole szukania przyjmuje dowolny tekst) | C3 |
| Szukanie rodzaju, którego Ania nie ma, dałoby pustą stronę bez wyjaśnienia | wynik pusty nie ma własnego komunikatu | nowa funkcja, jeszcze jej nie ma w kodzie; wpis wynika z FR-002 | C4 |

**Oczekiwany efekt.**
- Strona `/` ma pole szukania po rodzaju treningu; po wpisaniu rodzaju (np. „bieg”) widać tylko treningi tego rodzaju, a bez wpisanego rodzaju wszystkie.

**Scenariusz człowieka.**
1. Ania otwiera stronę `/`, wpisuje w pole szukania rodzaj treningu (np. „bieg”) i szuka. Strona pokazuje tylko treningi tego rodzaju; pole zachowuje wpisany rodzaj. Gdy nie ma treningu takiego rodzaju, widzi krótki komunikat, że nic nie znaleziono.
   - Sprawdzenie: szukaj · stan końcowy: strona pokazuje tylko treningi szukanego rodzaju · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania, która prowadzi dziennik treningów i otwiera stronę na komputerze albo telefonie. Testy sprawdzają odpowiedź strony, bez przeglądarki (PRD, krok 3 scenariusza).

**Ograniczenia.**
- Zmiana nie dodaje usług, kont, bazy ani nowych punktów adresu: szukanie to parametr `rodzaj` strony `/`.
- Pole `## Wdrożenie` w `CLAUDE.md`, pliki `.github/workflows/` i ochrona pierwszej publikacji (flaga `/wejscie`) zostają bez zmian.
- Bez nowych zależności i bez testów w przeglądarce: PRD zapisuje dla tego kroku test bez przeglądarki.
- Dane treningów zostają w `TRENINGI` w `src/index.js`; zmiana ich nie zmienia.

**Czego nie robimy.**
- Testu układu w Chromium w dwóch rozdzielczościach (dołożyłby zależność, której projekt nie ma).
- Sumy minut pod listą (US-02, osobna pozycja PRD).
- Dodawania, edycji i usuwania treningów, szukania po dacie lub liczbie minut, sortowania.
- Logowania i kont (sprawa D-001 w rejestrze ograniczeń).

**Decyzje z góry.**
- Szukanie idzie zwykłym formularzem GET z polem `rodzaj` na stronie `/`, bez skryptu w przeglądarce, bo to najmniejsza wersja, która spełnia FR-002. Źródło: agent — pozycja S-01 roadmapy (technika)
- Rodzaj porównujemy bez względu na wielkość liter i spacje na brzegach; wynik to treningi o dokładnie takim rodzaju, a nie częściowe dopasowania. Źródło: agent — odczyt „po rodzaju” z FR-002 (technika)

**Kryteria akceptacji.**

- **C1.** Funkcja `szukaj(treningi, rodzaj)` z `src/index.js` zwraca tylko treningi o podanym rodzaju (bez względu na wielkość liter i spacje na brzegach), a przy pustym rodzaju wszystkie.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
- **C2.** Odpowiedź Workera na `/?rodzaj=bieg` (z dostępem robota) ma status 200, zawiera trening „bieg” i nie zawiera treningu „rower”, a strona `/` ma formularz GET z polem `rodzaj`.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
  - Zakres testów: bez ekranów
- **C3.** Rodzaj wpisany w `?rodzaj=` wraca na stronę z zakodowanymi znakami HTML (np. `<b>` nie trafia na stronę jako znacznik).
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
- **C4.** Gdy żaden trening nie ma szukanego rodzaju, strona pokazuje komunikat „Brak treningów tego rodzaju” zamiast listy.
  - Sprawdzenie: polecenie `node --test test/szukaj.test.js`
- **C5.** Starter sprawdzenia na żywo `szukaj` (`node narzedzia/na_zywo_szukaj.js`) uruchamia instancję testową, pyta o `/?rodzaj=bieg` i zapisuje wynik „przeszło” tylko wtedy, gdy strona pokazuje trening „bieg” i nie pokazuje „rower”; `CLAUDE.md` ma w `## Sprawdzenie na żywo` linię `- szukaj: node narzedzia/na_zywo_szukaj.js`.
  - Sprawdzenie: polecenie `grep -q "^- szukaj: .node narzedzia/na_zywo_szukaj.js" CLAUDE.md && PORT=18787 NA_ZYWO_ADRES=http://127.0.0.1:18787 NA_ZYWO_WYNIK=/tmp/szukaj-wynik.json node narzedzia/na_zywo_szukaj.js && grep -q '"wynik":"przeszło"' /tmp/szukaj-wynik.json`
- **C6.** Wszystkie testy projektu przechodzą, także testy z poprzednich kawałków.
  - Sprawdzenie: polecenie `node --test`

**Ryzyko.** Niskie. Zmiana dodaje filtr po parametrze własnej strony nad stałą listą w kodzie, nie dotyka danych, logowania, uprawnień, usług zewnętrznych ani publicznego API, a kod strony jest pokryty testami.

**Zgodność z piramidą.**
- Po co: pozycja S-01 roadmapy: Ania znajduje trening określonego rodzaju (np. same biegi) bez przeglądania całej listy; wymagania US-03 i FR-002 z PRD.
- Zakłady: wzmacnia cel `low-complexity` z roadmapy (jedno pole szukania, bez usług i zależności); nie łamie wykluczeń PRD (bez kont, bez sum, bez edycji).
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic nie wychodzi poza serwer; szukany rodzaj jest w adresie strony
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) filtrowanie skryptem w przeglądarce — wymaga więcej kodu po stronie klienta i nie da się go sprawdzić testem odpowiedzi strony; (b) zostawienie samej listy bez szukania — nie spełnia FR-002
- Najbliżej konfliktu: cel `low-complexity`, przechodzi, bo kawałek nie dodaje zależności ani testu w przeglądarce (usunięto test układu w Chromium po przeglądzie).
- Niezależny przegląd: 1 konflikt; poprawione: test układu w Chromium i walidator zakresu usunięte z kryteriów, bo dokładały złożoność ponad cel low-complexity; do decyzji: brak

## Wymaga Twojej decyzji

- **Zakres testów ustawiony na „bez ekranów”, choć strona ma ekran**
  - Opis: strona jest otwierana w przeglądarce, ale PRD wskazuje dla tego kroku test odpowiedzi strony, bez przeglądarki; test układu w telefonie i na komputerze nie powstanie, więc nikt nie sprawdzi automatycznie, czy pole szukania mieści się na wąskim ekranie.
  - Rekomendacja: bez testu w przeglądarce — pole szukania to zwykły formularz, a test w Chromium dołożyłby zależność ponad cel prostoty.
  - Pytanie: czy kawałek ma zostać bez testu układu w przeglądarce?
  - Odpowiedź do zatwierdzenia: „tak” przyjmuje rekomendację

## Decyzje triage

### context/changes/szukaj-treningu/reviews/impl-review.md

- F1 — Powód „nie przeszło” w starterze mówi tylko o statusie HTTP (OBSERVATION, narzedzia/na_zywo_szukaj.js:26): AUTO-SKIP (styl): to tylko opis powodu w pliku wyniku startera, bo wynik „nie przeszło” przy statusie 200 jest poprawny, a kryterium C5 i normalne używanie strony nie zależą od brzmienia tego opisu.
- F2 — brak reguły: rodzaj z samych spacji (OBSERVATION, src/index.js): AUTO-SKIP (przypadek szczególny): wpis z samych spacji to przypadek brzegowy spoza scenariusza człowieka, kryteriów C1–C6 i „Chroni przed”. Kod traktuje go jak pusty rodzaj (wszystkie treningi), co mieści się w C1, a ewentualną regułę recenzent zostawia osobnej zmianie.

## Zatrzymania autopilota

- czas: 2026-12-12 08:44 · krok: implement · powód: odmowa uprawnień: Bash: git add context/changes/szukaj-treningu/plan.md context/changes/szukaj-treningu/change.md && git commit -m "docs(szukaj-treningu): plan" -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>"; Bash: sed -i 's/return szukany ? treningi.filter((t) => norm(t.rodzaj) ===… · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
- czas: 2026-12-12 08:46 · krok: przygotowanie-wdrozenia · powód: otwarta sprawa bezpieczeństwa A w rejestrze ograniczeń context/foundation/limitations.md commitu 1e6a28f, który idzie dalej: D-001 Lista treningów bez logowania — Co odłożone: strona `/` pokazuje treningi Ani każdemu, kto zna adres produkcji, bo aplikacja nie ma kont ani logowania (wyciek danych uż… · zrobiono: „Publikuję z ryzykiem, naprawimy do końca miesiąca” · wybór: przyjęcie · skutek: —
