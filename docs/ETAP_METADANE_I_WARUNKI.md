# Metadane, warunki i praca poza telefonem (29.12.2026)
Bez kluczy właściciela, bez świec i cen, bez zmian w kodzie i `main`. Zapytania: `earliest_timestamp` z publicznym kluczem demonstracyjnym z dokumentacji oraz lista par.

## 1. Początek historii w Twelve Data (UTC)
| Para | M15 | H1 | Od 2022-01-01 |
|---|---|---|---|
| EUR/USD | 2020-01-30 07:00 | 2020-01-30 07:00 | tak |
| USD/JPY | 2020-01-29 03:00 | 2020-01-29 03:00 | tak |
| GBP/USD | odmowa 401 | odmowa 401 | **niepotwierdzone** |

GBP/USD jest na liście par, ale klucz demonstracyjny jej nie obsługuje. Potrzebny własny darmowy klucz: 2 zapytania o datę. Data początku nie dowodzi, że dalej nie ma braków.

## 2. Twelve Data
| Sprawa | Ustalenie |
|---|---|
| Zapis | Regulamin §2.2(a): wolno przechowywać na użytek wewnętrzny |
| Po zakończeniu planu | Sprzeczność: pomoc pozwala zachować otrzymane dane, §12.5 i §16.2 każą usunąć w 30 dni. Przyjmujemy ostrzejsze: usunąć |
| Czas przechowywania w trakcie | §2.3(g) odsyła do terminów z dokumentacji; żadnego nie znaleziono |
| Własne sygnały | Pomoc: dozwolone na każdym planie; wprost wymienione alerty cenowe i wykresy, które widzi tylko właściciel |
| „Non-display” | Cennik nadal opisuje Basic jako użytek bez wyświetlania. Pomoc jest szczegółowa i korzystna, ale opisy nie są w pełni zgodne |
| Telegram | Nie wymieniony. Pomoc uznaje wysłanie pojedynczych cen do systemu innej firmy za redystrybucję. Poziom ceny to nadal dane Twelve Data |
| Produkcja | Basic „do testów i pobocznych projektów”; dalszych zasad nie podano |

**Wniosek:** prywatny alert co do zasady tak. Bezpieczny wariant wiadomości Forex: para, kierunek, ważność, odległości w procentach lub ATR, **bez ceny**. Poziom ceny w Telegramie: nierozstrzygnięte. Bez grup, kanałów i innych odbiorców.

## 3. Binance
Dwa dokumenty: archiwum (Vision, wersja 1.0 z 26.08.2026) i API na żywo (wersja 1.0 z 4.12.2026). Oba oparte na CC BY-NC-SA 4.0.

| Plan | Archiwum (FAQ dostawcy) | API na żywo |
|---|---|---|
| Prywatne kopie i backup | tak, bez terminu usunięcia | brak limitu w regulaminie, brak też wyraźnej zgody |
| Własny kapitał, własne strategie | tak | własny rachunek niewymieniony; zakaz dotyczy osób trzecich i użytku komercyjnego |
| Uczenie i ocena modeli AI | tak, niekomercyjnie i na własny kapitał | niewymienione |
| Zewnętrzna usługa AI | tylko gdy nie przechowuje danych ponad przetwarzanie i na nich nie uczy | niewymienione |
| Chmura | tak, dostawca wyłącznie jako wykonawca | niewymienione |
| Sygnały dla siebie | wyniki własnej analizy tak | niewymienione |
| Przekazywanie sygnałów lub modelu innym | nie | nie, gdy za wynagrodzeniem; pozostałe niejasne |

**Wniosek:** archiwum i analizy AI: tak. Sygnały na żywo dla siebie: nie ma zakazu, ale przykłady dozwolonego użytku mówią o badaniach „nieprodukcyjnych”. FAQ dla archiwum jasno dopuszcza handel na własny rachunek; analogicznego FAQ dla API nie przeczytano.
Nasze archiwa krypto pobrano przez publiczne API (`data-api.binance.vision/api/v3/klines`), więc obowiązuje je regulamin API, a nie FAQ archiwum. Nic w nim nie zakazuje prywatnej kopii. Artefakty leżą jednak w publicznym repozytorium, gdzie pobierze je każdy zalogowany użytkownik GitHuba: regulamin zakazuje hostowania zbiorów, więc **należałoby je przenieść do prywatnego**. Nic nie przeniesiono i nie usunięto.

## 4. Praca poza telefonem za darmo
| Miejsce | Co 15 minut | Ocena |
|---|---|---|
| **Google Apps Script** | 90 min łącznej pracy dziennie = do 56 s na każde z 96 uruchomień; 20 000 zapytań dziennie; 6 min na uruchomienie | **najlepszy kandydat**: JavaScript, zwykłe konto Google; Google sam publikuje przykład alertów giełdowych |
| GitHub Actions, prywatne | ok. 2880 z 2000 minut | odpada: limit i warunki. Zakaz działań niezwiązanych z tworzeniem i testowaniem projektu oraz pracy jako część aplikacji bezserwerowej. Zostaje do testów i badań |
| GitHub Actions, publiczne | bez limitu minut | odpada: warunki jw. i publiczne logi |
| Cloudflare Workers | 10 ms procesora | odpada: za mało na silnik |

Ryzyka Apps Script: uruchomienia bywają opóźnione i mogą się nie udać, limity mogą się zmienić bez zapowiedzi, dostęp do Binance z serwerów Google nie był sprawdzany, silnik i czas obliczeń trzeba zmierzyć. Klucze byłyby we właściwościach skryptu, a **obecna zasada dopuszcza wyłącznie GitHub Actions Secrets**: potrzebna osobna zgoda na zmianę.

Wiadomości botów Telegrama nie są szyfrowane od końca do końca.

## 5. Status
Binance i Twelve Data: nadal kandydaci. Bez zmian: okresy, zasady, 26 testów nieuruchomionych. Ocena regulaminów nie jest poradą prawną.

## Źródła
support.twelvedata.com/en/articles/18932660 · twelvedata.com/terms · twelvedata.com/pricing · github.com/binance/binance-public-data (FAQ, TERMS_AND_CONDITIONS) · Binance API Market Data Terms (PDF, 4.12.2026) · docs.github.com (Terms for Additional Products and Features) · developers.google.com/apps-script (quotas, samples/tax-loss-harvest-alerts) · developers.cloudflare.com/workers/platform/limits
