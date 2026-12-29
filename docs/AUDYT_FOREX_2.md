# Drugi audyt darmowych źródeł Forex (29.12.2026)
> Aktualna rekomendacja: `WYBOR_DARMOWYCH_DOSTAWCOW.md`.
Czytano tylko regulaminy, opisy i publiczne ustalenia innych osób. Nie pobrano cen, nie użyto kluczy, nie kontaktowano się z dostawcami. Zastępuje rekomendację z `AUDYT_DARMOWYCH_ZRODEL_FOREX.md`.

## Wniosek
Żadne źródło nie spełnia w sposób potwierdzony wszystkich siedmiu wymagań.
- **Najbliższe: publiczne archiwum świec FXCM.** Główny brak: około 14 tygodni 2026 roku.
- **Zapasowe: darmowe pliki Forex Tester / Forexite.** Pełniejszy zakres, ale tylko bid i bez jasnych zasad dla automatu.

## Siedem wymagań
Legenda: tak / nie / ? = warunki milczą albo nie sprawdzono.

| Źródło | 1 darmowe | 2 bez podania | 3 automat | 4 prywatne archiwum | 5 sygnały do własnego użytku | 6 trzy pary od 2022 | 7 M15 i H1 |
|---|---|---|---|---|---|---|---|
| **FXCM CandleData** | tak | tak | tak: stały adres plików i przykładowe skrypty | ? użytek osobisty, EULA danych nieprzeczytana | ? jak obok | częściowo: luki | H1 gotowe, M15 z M1 |
| **Forex Tester / Forexite** | tak | tak | ? | tak: dane pozostają ważne po zakończeniu subskrypcji | ? | tak według strony | z M1 |
| Kraken OHLCVT | tak | tak, niekomercyjnie | tak: podane polecenia curl | ? | tak, własny użytek (interpretacja) | ? pary walutowe ogłoszone, zawartość plików niesprawdzona | gotowe |
| TrueFX | tak | rejestracja | nie: ręcznie po zalogowaniu | ? | nie: zakaz prac pochodnych z Systemu, w nim treści | niepotwierdzone | z ticków |
| Dukascopy | tak | nie | nie bez pisemnej zgody | nie: zakaz bazy danych | nie: zakaz prac pochodnych | tak | tak |
| HistData | tak | tak | ? | ? | ? | 2026 niepewne | z M1, **błędny zegar** |
| Stooq | tak | tak | nie: strona odrzuca roboty | ? użytek osobisty | ? | zakres intraday Forex niepotwierdzony | 5 min i godzina |
| Kaggle, GitHub, Zenodo | tak | różnie | różnie | zależnie od licencji | zależnie od licencji | nie znaleziono zbioru do 06.2026 | różnie |
| Pyth | nie: od 26.08.2026 klucz i płatny plan (źródło wtórne) | – | – | – | – | – | – |
| OANDA | tak | konto i token | tak | ? licencja na użytek wewnętrzny | ? | tak | tak |

## Warunki oficjalne
- **FXCM:** „This is for personal use and abides by our EULA” (README). Podlinkowanej EULA nie udało się przeczytać. EULA oprogramowania na innych stronach FXCM daje licencję osobistą i niekomercyjną, ale nie wiadomo, czy to ten sam dokument. README nazywa pliki próbką i wymienia lata 2017–2020.
- **Forex Tester:** aktualizacja darmowych danych raz w miesiącu; pobrane dane zostają na komputerze i zachowują ważność. O automacie, redystrybucji i pracach pochodnych brak słowa. Producent sam ocenia jakość jako średnią. Warunki samego serwisu Forexite niesprawdzone.
- **Kraken:** wcześniejsza zgoda potrzebna do nieosobistego użytku komercyjnego danych z publicznych adresów. Redystrybucja według zewnętrznego przeglądu zakazana.
- **TrueFX:** tylko własny, wewnętrzny cel oglądania i analizy (§2); zakaz rozpowszechniania; zakaz prac pochodnych z Systemu (§6).
- **Dukascopy:** użytek osobisty; zakaz robotów, baz danych i prac pochodnych bez zgody.
- **HistData:** brak licencji i brak gwarancji.
- **Stooq:** redystrybucja za zgodą; pliki do użytku osobistego, komercyjny zakazany (to drugie za recenzją; strony plików nie dało się otworzyć).
- **Zbiory CC0 na Kaggle:** etykieta wystawiona przez autora wpisu nie dowodzi, że miał prawa do notowań. Pochodzenie zwykle nieopisane.

## Kompromisy FXCM
1. **Luki.** Według zewnętrznego przeglądu EUR/USD M1 z października 2026 brakuje: tygodnia 35 i 51–52 w 2024, 1–2 i 29–30 w 2025 oraz 18–31 w 2026. Ostatnia luka zabiera mniej więcej maj i czerwiec 2026, czyli końcówkę okresu B. GBP/USD i USD/JPY niesprawdzone.
2. Luk nie wolno uzupełniać innym źródłem ani sztucznie. Skrócenie okresu B byłoby zmianą zatwierdzonych zasad.
3. Zakres po 2020 nie jest obiecany w opisie. Pliki mogą zniknąć.
4. M15 trzeba złożyć z M1. H1 jest osobnym plikiem, więc kontrola H zachowuje pewien sens, ale oba pliki mają tego samego dostawcę.
5. Dane jednego brokera, spread z kont Active Trader, więc niższy niż w XTB.
6. Aktualizacje nieregularne: nie nadaje się do sygnałów na żywo.
7. Publiczna strona aplikacji to nie to samo co użytek osobisty. Bezpiecznie: ceny i sygnały z tych danych tylko prywatnie.

## Kraken: osobny przypadek
Jedyne znalezione źródło z ostatnimi świecami bez klucza (720 na interwał). To jednak rynek walut na giełdzie krypto, a nie zwykły Forex: świece powstają tylko przy transakcjach. Płynność i zgodność z Forexem niesprawdzone. Nie zastępuje danych do zatwierdzonego badania.

## HistData: odrzucone
Niezależna analiza wykazała, że zegar nie zgadza się z dokumentacją: pliki do 2018 mają czas Nowego Jorku, od 2019 europejski kalendarz zmiany czasu. Skutek: godzina błędu w 59–65% dni.

## Kolejność, każdy krok za zgodą
1. Właściciel otwiera EULA FXCM w przeglądarce i wysyła tekst lub zrzut.
2. Sprawdzenie samej **obecności** plików tygodniowych dla trzech par (nagłówki, bez treści i bez cen).
3. Decyzja o okresie B i dopiero potem importer na atrapach.

## Źródła
https://github.com/fxcm/MarketData · https://github.com/shadowgate15/shadow-trader/issues/129 · https://github.com/shadowgate15/shadow-trader/issues/133 · https://desktop.forextester.com/terms · https://desktop.forextester.com/data/datasources · https://desktop.forextester.com/historyservicedescription · https://www.truefx.com/truefx-terms-and-conditions/ · https://support.kraken.com/articles/360047124832-downloadable-historical-ohlcvt-open-high-low-close-volume-trades-data · https://docs-legacy.kraken.com/api/docs/guides/global-intro/ · https://stooq.com/terms.html · https://stockmarketstack.com/tools/stooq · https://github.com/Bruhmoment2023-real/fx-data-artefact · https://solanacompass.com/projects/pyth-network · https://www.kaggle.com/datasets/almirneto/forex-multi-timeframe/data
