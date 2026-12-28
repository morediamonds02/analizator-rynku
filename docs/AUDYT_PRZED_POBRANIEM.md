# Ostatni audyt przed pobraniem danych, 2026-12-28

Bez połączeń z dostawcami danych. Zatwierdzone reguły, E1, E2 i kryteria walidacji: bez zmian (sumy kontrolne zgodne). Symulacje: `node badania/walidacja/audyt-danych.js zdarzenia|h1|sync|przezywalnosc|forex N`.

## 1. Punkt 11: identyczność świec H1
### Co wiemy o prawdziwych danych
- Wcześniejsze badanie Etapu 2 porównało BTC złożone z M5 z H1 Binance: październik 2023 – czerwiec 2026, 24 096 godzin, **0 różnic**. Dla M15: 96 384 świece, 0 różnic.
- Na forum programistów Binance użytkownik zgłosił inne minimum M5 i M15 dla BNT/BTC z 1 stycznia 2022 (https://dev.binance.vision/t/api-spot-kline-doesnt-match-larger-interval/8329). To inna para, ale nasz okres. Odpowiedzi giełdy pod zgłoszeniem nie widać.
- Binance zastrzega, że pliki archiwalne mogą być później poprawiane (https://github.com/binance/binance-public-data/).
- Dla ETH, SOL, BNB, XRP i lat 2022–2023 zgodności **nie znamy**.

### Klasyfikacja przyczyn (`badania/roznice-h1.js`)
| Klasa | Znaczenie | Liczona dziś | Wpływ na 26 testów |
|---|---|---|---|
| otwarcie lub zamknięcie | interwały zaczynają lub kończą się na innej transakcji | tak | **tak** |
| H1 szersza / M15 szersza / obie strony | różne maksimum lub minimum | tak | krypto: **żaden**; Forex: P2 |
| zaokrąglenie | najwyżej jeden krok ceny | tak | pomijalny |
| przesunięcie czasu | H1 pasuje do sąsiedniej godziny | tak | **poważny** |
| brak M15 w godzinie | godzina niepełna | **nie** | sygnały pomijane |
| brak H1 | M15 kompletne | **nie** | żaden |

Program liczy wszystko z M15. H1 od dostawcy służy tylko do kontroli. Reguły krypto (P1, P3, P4) używają wyłącznie otwarć i zamknięć; test potwierdza, że zmiana wszystkich maksimów i minimów krypto nie zmienia żadnego wyniku.

### Konsekwencje obecnej zasady
| Prawdziwy odsetek różnych godzin | Szansa odrzucenia waluty |
|---|---|
| 1 na milion | 4% |
| 1 na 100 000 | 33% |
| 1 na 10 000 | 98% |

Odrzucenie BTC zabiera 6 z 26 testów (P1, P4 i całe P3), każdej innej waluty 3. Dzielnik Holma zostaje 26, więc szansa pozostałych nie rośnie.

Wpływ różnic na wyniki (40 sztucznych zestawów, 14 testów krypto, błąd ceny 0,05–0,3%):

| Zakłócenie | Zmienione sygnały | Zmiana statusu |
|---|---|---|
| maksimum/minimum, 1% godzin | 0 z 393 262 | 0 z 560 |
| otwarcie/zamknięcie, 0,01% godzin | 20 (0,005%) | 0 z 560 |
| otwarcie/zamknięcie, 0,1% godzin | 191 (0,05%) | 2 z 560 |
| otwarcie/zamknięcie, 1% godzin | 1780 (0,45%) | 14 z 560 |

**Propozycja H (do decyzji):** dla krypto co najmniej 99,9% godzin z identycznym otwarciem i zamknięciem; różnice maksimum i minimum tylko opisane; każda różnica na liście.

## 2. Wiedza o przyszłości (look-ahead)
| Miejsce | Ocena |
|---|---|
| Sygnały P1–P4 | czyste: przyszłość zepsuta dokładnie od świecy wejścia nie zmienia sygnału w 26 testach i 3 okresach |
| Skuteczność tego testu | pierwsza wersja wykryła tylko 2 z 5 podłożonych przecieków. Po wzmocnieniu wykryto wszystkie 6 prawdziwych. Siódma zmiana dołączała tylko bieżącą świecę, więc nie była przeciekiem |
| Wejście i wyjście | wejście od otwarcia świecy po sygnale, wyjście w granicach okresu |
| P2 | dzień wymaga kompletu świec do 10:00, także po wybiciu. Zależy to od braków danych, nie od ceny |
| Horyzont z luką | sygnał pomijany; liczba pominiętych jest w raporcie |
| Regresja w E1 | używa całego okresu, ale tylko do oceny, nie do sygnału |
| Dopuszczenie rynku | zależy od jakości całych 4,5 roku. Nie zna wyników reguł |
| Koszty | dzisiejsze stawki użyte wstecz; dla lat 2022–2023 mogą być zaniżone albo zawyżone |
| Dane poprawiane wstecz | badamy dzisiejszą wersję historii, a nie tę widzianą na żywo |
| Pochodzenie P1 | pomysł powstał po obejrzeniu A i B; rozstrzyga S |
| Okres S | IV kwartał 2023 był pobrany w Etapie 2 wyłącznie na rozgrzanie wskaźników; wyników z niego nie liczono |

## 3. Wybór zwycięzców (survivorship)
Pięć walut wybrano dziś, wiedząc, że przetrwały. Z puli 40 sztucznych walut bez żadnej przewagi wybrano 5 o najwyższej cenie końcowej, 60 razy, koszt 0:

| | Losowe | Zwycięzcy |
|---|---|---|
| P1: p < 0,05 / próg Holma | 2,3% / 0 z 300 | 5,7% / 2 z 300 |
| P4: p < 0,05 / próg Holma | 7,0% / 1 z 300 | 6,3% / 1 z 300 |
| P4, średnia kupna / sprzedaży | +0,64% / −0,51% | **+1,46% / −1,43%** |

- Łączny wynik kupna i sprzedaży nie jest wyraźnie zawyżony (błąd odsetków ok. ±2,5 punktu).
- **Kupno osobno wygląda sztucznie dobrze, a sprzedaż źle.** Tych linijek raportu nie wolno interpretować.
- Symulacja nie zawiera upadku waluty do zera. Wynik dotyczy tylko tych pięciu walut, nie „krypto”. P3 zakłada dodatkowo, że BTC pozostał liderem.
- Forex: główne pary, problem praktycznie nie występuje.

## 4. Synchronizacja, UTC, granice
- Świeca ma czas otwarcia w UTC; program przyjmuje tylko świece zamknięte (Binance: sprawdzany czas zamknięcia). Granice okresów wypadają o 00:00 UTC, bez zakładek i luk. σ1 używa wyłącznie zakończonych godzin.
- Siedem podłożonych błędów czasu:

| Błąd | Zamrożona kontrola | Nowa kontrola synchronizacji |
|---|---|---|
| M15 lub H1 opisane końcem świecy | wykrywa | częściowo |
| Forex przesunięty o 1 h, stale, tylko latem albo czas polski | wykrywa | wykrywa |
| **krypto: M15 i H1 razem przesunięte o ±1 h** | **przepuszcza** | wykrywa |

Ostatni błąd byłby groźny dla P3: przesunięta moneta udawałaby, że BTC ją wyprzedza. Program pobierający go nie wprowadzi, bo sprawdza czas otwarcia i zamknięcia. Nowa kontrola jest dziś ostrzeżeniem. Podaje tylko przesunięcie, bez siły związku, żeby nie zdradzać wyniku P3.

**Propozycja S (do decyzji):** przesunięcie inne niż 0 blokuje badanie.

## 5. Ponowne pobranie
`node badania/dane-krypto.js porownaj katalog1 katalog2` (tak samo `dane-forex.js`) porównuje sumy kontrolne części i wskazuje świece: zmieniona cena, zmieniony obrót, zniknęła, pojawiła się. Niczego nie wybiera ani nie naprawia. Zalecenie: dwa pobrania w różnych dniach, badanie dopiero po porównaniu.

## 6. Błąd danych czy ruch rynku
Wcześniejszy raport tego **nie rozróżniał**. Teraz używa czterech dowodów: zgodność z H1, ruch innych rynków, obrót, natychmiastowe cofnięcie. Odpowiedzi: ruch rynku, błąd danych albo nierozstrzygnięte. Próba końcowa, po 480 zdarzeń krypto i 240 Forex w wierszu:

| Prawdziwa przyczyna | Uznane za ruch | Uznane za błąd | Nierozstrzygnięte |
|---|---|---|---|
| krypto: wspólny ruch | 100% | 0% | 0% |
| krypto: ruch jednej waluty | 86% | 0% | 14% |
| krypto: ruch jednej waluty z powrotem | 83% | 3% | 14% |
| krypto: błąd tylko w M15 | 0% | 100% | 0% |
| krypto: błędna świeca w M15 i H1 | **17%** | 64% | 19% |
| krypto: błędna szpilka w M15 i H1 | **13%** | 68% | 20% |
| krypto: trwałe przesunięcie poziomu | **15%** | 0% | 85% |
| Forex: wspólny ruch | 96% | 0% | 4% |
| Forex: błąd tylko w M15 | 0% | 100% | 0% |
| Forex: pozostałe przypadki, prawdziwe i błędne | 3% | 0% | **97%** |

Forex nie ma obrotu, więc ruchu jednej pary nie da się tam odróżnić od błędu obecnego w obu interwałach. Ocena jest wskazówką i nie usuwa danych.

## 7. Zabezpieczenia uruchomieniowe
| Znaleziono | Zrobiono |
|---|---|
| Stare badanie Etapu 2 (`badanie.yml`, `dane.js`) pobierało dane po samym dodaniu pliku, bez zgody | wymaga zgody `stare_badanie` |
| Pobieranie Forex nie miało zamka zgody | wymaga zgody `pobieranie_forex` |
| `sprawdz-klucz.yml` łączył się z Twelve Data po każdej zmianie tego pliku | proces usunięty; te same próby działają w testach bez sieci |

Stan: cztery zamki zamknięte, brak plików startowych, żaden proces nie ma harmonogramu, ręcznego startu ani uruchamiania z pull requesta. Do sieci prowadzi jeden plik, `badania/zgoda.js`. Na pozostałych gałęziach jest tylko proces testów. Osobna sprawa: sama strona aplikacji pobiera bieżące kursy, gdy ktoś ją otworzy. Tak działa od początku i nie ma to związku z badaniem.

**Granica zabezpieczeń:** kto ma prawo zapisu do repozytorium, może zmienić także zamki. W przypadku krypto nie ma trzeciego zamka po stronie GitHuba; Forex będzie go miał po utworzeniu środowiska `badania`.
