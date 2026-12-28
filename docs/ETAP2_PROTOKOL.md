# Etap 2: zasady badania ustalone przed zobaczeniem wyników

## Okresy
| Okres | Daty | Użycie |
|---|---|---|
| Rozwojowy | 2024-01-01 – 2025-06-30 | pierwsza ocena elementu |
| Sprawdzający | 2025-07-01 – 2026-06-30 | jedno potwierdzenie |
| **Zamknięty** | od 2026-07-01 | niepobierany; zostaje dla Etapu 4 |

Rynki: BTC, ETH, SOL, BNB (Binance) oraz EUR/USD (Twelve Data). SOL i BNB służą tylko jako dodatkowe sprawdzenie.

## Punkt odniesienia
Stary sygnał (co najmniej 3 punkty z 5) na zamkniętej świecy M15. Kolejne próby nie nachodzą na siebie. Wejście na otwarciu następnej świecy, ocena po 16 świecach M15 (4 godziny). Wynik mierzony w wielokrotnościach ATR przed kosztami i osobno w procentach po kosztach.

## Hipotezy kierunku
Element ma wartość, jeśli sygnały, które przepuszcza, wypadają lepiej niż te, które odrzuca.

1. `H1`: stary kierunek na H1 zgodny.
2. `H4`: stary kierunek na H4 zgodny.
3. `ADX`: ADX(14) na H1 co najmniej 20.
4. `MOMENTUM`: zmiana z 12 świec H1, podzielona przez zmienność, zgodna z kierunkiem.
5. `STRUKTURA`: szczyty i dołki na H1 zgodne z kierunkiem.
6. `POZIOM`: do przeciwnego poziomu z H1 jest co najmniej 1 ATR z H1.
7. `REŻIM`: na H1 nie ma konsolidacji ani niskiej aktywności.
8. `WYBICIE`: w 3 ostatnich świecach M15 nie było fałszywego wybicia przeciw sygnałowi.
9. `M5`: momentum M5 zgodne (tylko krypto).
10. `WOLUMEN`: wolumen M15 powyżej mediany z 96 świec (tylko krypto).

## Hipotezy zakresu ceny
Porównanie z obecnym zakresem opartym na ATR(14) z M15, błąd kwantylowy dla 90%.

11. `PORA DNIA`: korekta o typową zmienność danej godziny.
12. `ATR WIELU INTERWAŁÓW`: średnia ATR z M15 i H1.

## Warunek przyjęcia
- Kierunek: różnica dodatnia, z ≥ 2,0 w okresie rozwojowym **i** z ≥ 1,65 w sprawdzającym, a znak dodatni na większości rynków w obu okresach.
- Zakres: błąd mniejszy o co najmniej 2% i z ≥ 2,0 w obu okresach.
- Niepewność liczona tygodniami dla wszystkich rynków razem, bo sygnały z jednego tygodnia nie są niezależne.
- Mniej niż 100 sygnałów po którejś stronie: „za mało danych”.

Parametrów nie dobieram po zobaczeniu wyników. Element, który nie zda, nie wpływa na kierunek. Może zostać tylko jako opis rynku, z wyraźnym oznaczeniem.

## Uzupełnienie po pierwszym przebiegu (zapisane przed drugim)
Pierwszy przebieg przyjął tylko `PORA DNIA`. Próby nie nachodziły na siebie co 4 godziny, więc dla krypto objęły tylko 6 z 24 godzin. Drugi przebieg sprawdza **ten sam element** na wszystkich godzinach: próba co M15, tabela z okresu rozwojowego, ocena na sprawdzającym, warunek bez zmian (poprawa ≥ 2%, z ≥ 2,0, błąd liczony tygodniami). To kontrola wykonania na tym samym okresie, a nie nowy, niezależny dowód. Dodatkowo wymagam poprawy na większości rynków. Jeśli nie zda, element odpada. Hipotez kierunku nie powtarzam.

## Diagnoza zakresu EUR/USD i wyniki osobno dla rynków (zapisane przed trzecim przebiegiem)
To opis, a nie wybór parametrów. Niczego nie zmieniam w silniku na podstawie okresu sprawdzającego. Możliwe przyczyny 85% zamiast 90%:
- **A. Przypadek:** czy 90% mieści się w przedziale ufności liczonym tygodniami.
- **B. Zmiana rynku:** czy ruch 4-godzinny względem ATR był w okresie sprawdzającym większy. Rozkład na część „ruch względem zmienności z cen zamknięcia” i „zmienność z cen zamknięcia względem ATR”.
- **C. Dane:** czy świece dostawcy zmieniły się (węższy zakres high–low, świece bez ruchu, dokładność ceny).
- **D. Czas letni:** czy pora dnia w UTC rozjeżdża się z sesjami.
- **E. Tabela godzin:** czy to ona pogarsza trafność względem samego ATR.
- **F. Pojedyncze tygodnie:** czy pudła skupiają się w kilku tygodniach.
Kontrola: te same liczby dla pozostałych rynków.
