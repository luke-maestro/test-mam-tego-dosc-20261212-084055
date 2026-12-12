# Szukanie treningu po rodzaju — plan

## Overview

Strona `/` dostaje formularz GET z polem `rodzaj`. Funkcja `szukaj` zawęża listę do treningów o dokładnie takim rodzaju (bez względu na wielkość liter i spacje na brzegach); wpisany tekst wraca na stronę zakodowany; brak wyników daje komunikat. Jeden starter sprawdzenia na żywo `szukaj`.

**Co usuwa albo zastępuje.** Nic, bo zmiana tylko dodaje filtr, pole szukania i starter; `strona(treningi)` zostaje zgodna wstecz (drugi parametr jest opcjonalny).

## Części

- Strona i filtr — `src/index.js`
- Testy — `test/szukaj.test.js`
- Sprawdzenie na żywo — `narzedzia/na_zywo_szukaj.js`, `CLAUDE.md`

Zmienia układ: nie

## Decyzje planu

- Funkcja `szukaj` i kodowanie HTML żyją w `src/index.js`, bo dane i `strona` są tam, a zmiana nie dodaje plików modułów.
- `strona(treningi, rodzaj = "")` zachowuje stary test `strona.test.js` bez zmian.
- Starter `na_zywo_szukaj.js` kopiuje wzór `na_zywo.js` (ta sama instancja z `lokalnie.js`, ten sam sekret obejścia), zmienia tylko adres i warunek wyniku.
- Jedna faza: zmiana jest mała, a kryteria C1–C6 dzielą jeden kod.

## What We're NOT Doing

- Testu układu w przeglądarce, sum minut, dodawania/edycji treningów, szukania po dacie czy minutach, sortowania.
- Zmian w `## Wdrożenie`, `.github/workflows/`, ochronie `/wejscie` ani w danych `TRENINGI`.
- Nowych zależności.

## Phase 1: Szukanie po rodzaju

**Criteria**: C1, C2, C3, C4, C5, C6

### Overview

Filtr, formularz, zakodowanie wpisu, komunikat o braku wyników, test i starter na żywo.

### Changes Required:

#### 1. Filtr i strona

**File**: `src/index.js`

**Intent**: dodać eksportowaną `szukaj(treningi, rodzaj)`; rozszerzyć `strona` o formularz GET z polem `rodzaj` (wartość zakodowana HTML), komunikat „Brak treningów tego rodzaju” przy pustym wyniku; route `/` czyta parametr `rodzaj`.

#### 2. Test

**File**: `test/szukaj.test.js`

**Intent**: po jednym teście na C1–C4 (filtr, odpowiedź Workera z dostępem robota, zakodowanie `<b>`, komunikat o braku).

#### 3. Starter na żywo

**File**: `narzedzia/na_zywo_szukaj.js`, `CLAUDE.md`

**Intent**: starter według wzoru `na_zywo.js`, pytający o `/?rodzaj=bieg`; linia `- szukaj: node narzedzia/na_zywo_szukaj.js` w `## Sprawdzenie na żywo`.

### Success Criteria:

#### Automated Verification:

- `node --test test/szukaj.test.js`
- `grep -q "^- szukaj: .node narzedzia/na_zywo_szukaj.js" CLAUDE.md && PORT=18787 NA_ZYWO_ADRES=http://127.0.0.1:18787 NA_ZYWO_WYNIK=/tmp/szukaj-wynik.json node narzedzia/na_zywo_szukaj.js && grep -q '"wynik":"przeszło"' /tmp/szukaj-wynik.json`
- `node --test`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Szukanie po rodzaju

#### Automated

- [x] 1.1 Filtr, formularz i testy szukania — c59dd76
- [x] 1.2 Starter sprawdzenia na żywo szukaj — c59dd76
- [x] 1.3 Wszystkie testy projektu — c59dd76
