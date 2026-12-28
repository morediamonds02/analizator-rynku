# Zatwierdzone zasady E1 i E2

**Zatwierdzone przez właściciela i zamrożone 2026-12-28, przed pobraniem danych.** Uzupełniają `ETAP2_HIPOTEZY.md` (v3). Sum kontrolnych tego pliku i kodu statystycznego (`ZATWIERDZONE.sha256`) pilnuje test. Błąd znaleziony później opisujemy w erracie z datą i skutkiem, bez poprawiania po cichu.

## E1: test K3 dla P3
Wzory: `K3_OPIS_MATEMATYCZNY.md`, punkt 2. Blok: 672 świece (tydzień), liczony od początku wycinka danych okresu. Klasa: półrocze, do którego należy środek bloku. 10 000 powtórzeń, ziarno 20261228 + 10·numer testu + numer okresu.
- W S wymagane p < 0,05; w A i B T większe od średniej T*.
- S zaczyna się razem z danymi; wycinki A i B zaczynają się 5 dób wcześniej (rozbieg).
- **Bloki stałe:** pierwszy blok (zawiera rozbieg) i końcówka krótsza niż tydzień nie są mieszane. Ich sygnały zachowują prawdziwy wynik we wszystkich powtórzeniach.
- Brak wyniku w dobranej świecy (luka) oznacza e = 0.

## E2: wartość p i przedział
Okres dzielimy na q równych części według tygodni kalendarzowych; q = tygodnie okresu / długość części, zaokrąglone.

| Okres | Tygodnie | Kwartały (13 tyg.) | 4 miesiące (17,3 tyg.) | Półrocza (26 tyg.) |
|---|---|---|---|---|
| S | 105 | 8 | 6 | 4 |
| A | 79 | 6 | 5 | – |
| B | 53 | 4 | – | – |
| A+B | 131 | 10 | 8 | 5 |
| Razem | 236 | 18 | 14 | 9 |

1. W każdej części liczymy średnią wyników. Część bez sygnałów odpada.
2. Test t na średnich części, stopnie swobody = liczba części z sygnałami − 1.
3. **p** zawsze z kwartałów. **Przedział 95%** zawsze najszerszy z dostępnych podziałów. Podział na mniej niż 4 części pomijamy, poza kwartałami.
4. **Holm** dla 26 testów na p z kwartałów w S, a cały przedział S musi leżeć powyżej zera.
5. A+B: p < 0,05 z kwartałów. STRATA POTWIERDZONA: cały przedział „Razem” poniżej zera.
6. Średnie i warunki „netto dodatnie” liczymy zwykłą średnią wszystkich sygnałów.

K1 i K2 zostają przy błędzie liczonym tygodniami, jak w zasadach v3.

## Co jest poza decyzją
Metoda v3 jest liczona i pokazywana w raporcie wyłącznie jako porównanie. Program odmawia użycia K3 v3 razem z E2.
