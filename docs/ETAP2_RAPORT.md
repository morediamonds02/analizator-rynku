# Raport z Etapu 2: Quant Engine

Zasady ustalono przed wynikami: `docs/ETAP2_PROTOKOL.md` (commit 3b023d4). Pełne liczby: przebieg „Badanie Etapu 2” na GitHubie (52297276831). Okres od 2026-07-01 nie był pobierany.

## Stary sygnał M15 (4 godziny do przodu)
| Okres | Sygnały | Ruch w dobrą stronę | Średnio przed kosztami | Średnio po kosztach |
|---|---|---|---|---|
| Rozwojowy | 10 042 | 47,3% | −0,003% | −0,18% |
| Sprawdzający | 6 631 | 47,3% | −0,001% | −0,17% |

EUR/USD osobno: −0,010% i −0,009% po kosztach (przyjęty spread 1 pips).

## Filtry kierunku (różnica w ATR, z)
| Element | Rozwojowy | Sprawdzający | Wynik |
|---|---|---|---|
| Zgodność H1 | −0,02 (−0,2) | −0,01 (−0,1) | odrzucony |
| Zgodność H4 | −0,03 (−0,3) | +0,15 (+1,1) | odrzucony |
| ADX ≥ 20 | −0,04 (−0,5) | −0,09 (−0,8) | odrzucony |
| Momentum H1 | −0,23 (−2,2) | −0,11 (−0,8) | odrzucony |
| Struktura H1 | −0,18 (−2,1) | +0,04 (+0,4) | odrzucony |
| Odległość od poziomu | −0,05 (−0,6) | +0,05 (+0,5) | odrzucony |
| Reżim rynku | −0,05 (−0,7) | −0,10 (−0,8) | odrzucony |
| Fałszywe wybicie | +0,10 (+1,5) | −0,13 (−1,3) | odrzucony |
| Momentum M5 | −0,06 (−0,6) | −0,02 (−0,2) | odrzucony |
| Wolumen | −0,05 (−0,5) | +0,11 (+0,9) | odrzucony |

## Zakres ceny
| Element | Rozwojowy | Sprawdzający | Wynik |
|---|---|---|---|
| Pora dnia | +2,1% (2,7) | +3,5% (5,2) | **przyjęty** |
| ATR wielu interwałów | +0,6% (1,2) | +0,6% (1,2) | odrzucony |

Pora dnia na wszystkich godzinach, okres sprawdzający: +5,8% (z 8,8); BTC +7,2%, ETH +6,3%, SOL +4,4%, BNB +3,0%, EUR/USD +9,2%.

## Ograniczenia
- GBP/USD i USD/JPY nie były badane (brak danych bez klucza), więc silnik nie podaje dla nich zakresu.
- Zakres EUR/USD trafiał w okresie sprawdzającym w 85%, a nie w 90%.
- Drugi przebieg pory dnia używał tego samego okresu sprawdzającego co pierwszy. Niezależnym sprawdzianem będzie zamknięty okres w Etapie 4.
- Koszty krypto to 0,2% za obie strony razem, bez poślizgu.
- Badano wpływ filtrów na stary sygnał i horyzont 4 godzin. Inne reguły mogą działać inaczej, ale wymagają nowych, z góry zapisanych hipotez.
