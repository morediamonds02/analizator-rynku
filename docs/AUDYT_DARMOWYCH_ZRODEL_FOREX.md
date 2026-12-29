# Audyt darmowych źródeł Forex (29.12.2026)
> Aktualna rekomendacja: `WYBOR_DARMOWYCH_DOSTAWCOW.md`.
> Rekomendację zastąpił drugi audyt: `AUDYT_FOREX_2.md`.
Sprawdzono tylko strony informacyjne, regulaminy i opisy. Nie pobrano cen, nie użyto kluczy, nie uruchomiono żadnego pobierania. Jakości i kompletności plików **nie zmierzono**: do tego potrzebne są same dane.

## Wniosek
Nie znaleziono źródła, które jest jednocześnie darmowe, bez klucza, wolno je pobierać automatem i ma jasną zgodę na przechowywanie oraz publikowanie sygnałów.
- **Główne: Dukascopy**, eksport ręczny, pod warunkiem pisemnej zgody banku.
- **Zapasowe: darmowe pliki Forex Tester (Forexite)**, po przeczytaniu ich umowy licencyjnej.

## Porównanie
| | Dukascopy | HistData | Forex Tester (Forexite) | TrueFX | OANDA API | XTB |
|---|---|---|---|---|---|---|
| Trzy pary | tak | tak | tak | główne pary | tak | nie sprawdzano |
| M15 i H1 | eksport od ticków do miesięcy | z M1 trzeba złożyć | przypuszczalnie M1, trzeba złożyć | z ticków trzeba złożyć | tak | – |
| 2022-01 do 2026-06 | zakres opisany, nie sprawdzony w plikach | **rok 2026 niepewny** | pliki do 30.11.2026 | niepewne | od 2005 | – |
| Bid i ask | tak | M1 tylko bid | tylko bid | tak | tak | – |
| Czas | UTC (pliki dzienne) | EST bez zmiany czasu według opisu; jeden użytkownik kwestionuje | GMT bez zmiany czasu | nie ustalono | nie sprawdzano | – |
| Klucz / konto | eksport opisany jako darmowy; konto przy JForex | bez konta | konta nie wymieniono | rejestracja | **token i konto** | konto |
| Koszt | 0 zł (S3: płaci pobierający) | 0 zł; FTP płatny | 0 zł | 0 zł | 0 zł | – |
| Automat | **zakaz bez pisemnej zgody** | brak zasad | brak zasad na stronie | nie ustalono | tak, przez API | – |
| Przechowywanie | kopia prywatna tak; **„baza danych” zakazana** | nie określono | umowa nieprzeczytana | nie ustalono | licencja na własny handel | zakaz pobierania do przetwarzania (starsza wersja regulaminu) |
| Publikacja wskaźników i sygnałów | prace pochodne zakazane; potrzebna zgoda | nie określono | umowa nieprzeczytana | nie ustalono | nie ustalono | nie |

## Dukascopy: dwie drogi
1. **Eksport ze strony.** Darmowy i ręczny. Regulamin strony zakazuje robotów i pobierania programem. Popularne programy (dukascopy-node, QuantDataManager) tego zakazu nie znoszą.
2. **Magazyn S3 opisany w wiki Dukascopy.** Droga udokumentowana przez bank i z przykładami skryptów, ale wymaga konta i kluczy AWS oraz opłat za transfer. Łamie więc obecne ograniczenia „bez kluczy” i „bez płatnych usług”. Strona nie podaje licencji.

## Ryzyka dla projektu
- Okres B (2025-07 do 2026-06) wymaga pierwszej połowy 2026. Źródło bez niej nie nadaje się do badania.
- Pliki Forex Tester obejmują też okres zamknięty od 1.07.2026. Trzeba go odciąć, zanim ktokolwiek go obejrzy.
- Dane tylko z ceną bid nie pokazują prawdziwego spreadu.
- H1 złożone przez nas z tych samych M1 co M15 zawsze się zgodzi. Kontrola H nie byłaby wtedy niezależnym dowodem. Zasady pozostają bez zmian; to wymaga decyzji przed użyciem takiego źródła.
- Różne źródła mają różne ceny. Nie wolno łatać jednego drugim.
- Brak opisanej licencji nie jest zgodą.
- Statystyki z danych Dukascopy to osobne pytanie do banku.
- Pliki historyczne nie zastąpią bieżących notowań w aplikacji. Bez Twelve Data Forex na żywo nie ma dziś w tym projekcie innego legalnego, automatycznego źródła bez klucza.

## Proponowana kolejność, każdy krok za osobną zgodą
1. Wiadomość do Dukascopy (wysyła właściciel): prywatne archiwum, automat, publikowanie statystyk i sygnałów.
2. Przeczytanie umowy licencyjnej Forex Tester.
3. Po zgodzie: import ręcznie zapisanych plików CSV, najpierw testy na atrapach.
4. Jeden miesiąc jednej pary jako próba jakości, potem całość.

## Źródła
- https://www.dukascopy.com/swiss/english/legal-pages/terms-of-use/
- https://www.dukascopy.com/swiss/english/marketwatch/historical/
- https://wiki.dukascopy.com/en/development/data-export
- https://www.histdata.com/f-a-q/ i https://www.histdata.com/
- https://github.com/maro570/trade-signal-lab/issues/288 (brak roku 2026 w HistData, relacja użytkownika)
- https://github.com/Slow-Inc/OrionFX/pull/170 (wątpliwość co do strefy czasu, dotyczy złota)
- https://desktop.forextester.com/data/datasources
- https://newyorkcityservers.com/blog/top-12-sources-to-download-forex-historical-data-free-paid
- https://www.oanda.com/assets/documents/1068/OANDA_Europe_Ltd_API_Locence_Agreeement.pdf
