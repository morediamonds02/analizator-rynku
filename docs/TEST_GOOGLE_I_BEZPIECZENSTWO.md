# Test na koncie Google i kontrola prywatnych archiwów (29.12.2026)
**Stan: test przygotowany i sprawdzony w symulacji. Na koncie Google jeszcze się nie odbył**, więc nie ma jeszcze żadnych prawdziwych pomiarów Google.
Claude nie loguje się na konto właściciela: sesja Google dałaby dostęp także do poczty i plików. Właściciel wkleja jeden plik i sam udziela jednego pozwolenia.

## Uruchomienie
1. Skopiować całą treść `proby/apps-script/DO-WKLEJENIA.txt`.
2. Otworzyć script.google.com, nowy projekt, usunąć przykładową funkcję, wkleić, zapisać.
3. Wybrać funkcję `SPRAWDZ`, uruchomić, zezwolić. Pozwolenie ma dotyczyć **wyłącznie działania pod nieobecność właściciela** (harmonogram). Gdyby Google prosił o pocztę, Dysk lub połączenia z siecią: odmówić.
4. Uruchomić `START`. Można zamknąć stronę.
5. Po dobie uruchomić `RAPORT` i przesłać wynik.
`STOP` kończy wcześniej, `WYCZYSC` usuwa zapisy. Test sam kasuje swój harmonogram po 24 godzinach.

## Co zmierzy
| Warunek | Pomiar |
|---|---|
| Czas uruchamiania | obliczenia 8 rynków, pamięć, blokada, czas każdego uruchomienia, suma dobowa wobec 90 minut |
| Opóźnienia harmonogramu | odstępy zadań co 5 minut, przerwy, czas od zamknięcia świecy do analizy |
| Zachowanie po restarcie | każde uruchomienie zaczyna od zera i odtwarza stan z pamięci; część jest celowo przerywana przy zapisie albo tuż po wysyłce |
| Podwójne uruchomienia | dwa jednakowe zadania co 5 minut i wspólny stan |
| Kolizje | trzy razy po trzy zadania w tej samej minucie; część celowo porzuca blokadę |

Czego nie zmierzy: połączeń z Binance i Twelve Data, prawdziwego Telegrama, pracy przez wiele tygodni ani prawdziwego wyłączenia serwera (jest udawane).

## Zmiany po symulacji
- Zadanie co 5 zamiast 15 minut: harmonogram Google nie jest zgrany z zamknięciem świecy, więc przy 15 minutach sygnał mógłby stale przychodzić spóźniony. Pełne obliczenia nadal tylko raz na nową świecę.
- Poprawiony błąd: przerwanie tuż po wysłaniu wejścia i dłuższe opóźnienie mogło zgubić wiadomość o wyjściu.

## Kontrola bezpieczeństwa
| Sprawdzenie | Wynik |
|---|---|
| `analizator-dane` | prywatne, bez kopii (fork), bez strony; niezalogowany dostaje 404, także dla wydania z archiwami |
| Archiwa | tylko w wydaniu; nie ma ich w historii Git żadnej gałęzi |
| Historia Git | wszystkie pliki ze wszystkich zmian: 8 w prywatnym, 277 w publicznym. Kluczy i tokenów brak; znaleziono tylko sztuczne klucze testowe |
| Zapisane logi do 28.12 | tokenów GitHub i Telegram brak |
| E-mail właściciela | tylko w pierwszym zapisie prywatnego repozytorium; w publicznym go nie ma |
| Procesy | przypięte wersje akcji, domyślnie tylko odczyt; prawo zapisu mają tylko zadania tworzące wydania |
| Klucze | żaden proces nie jest w stanie ich użyć przy zamkniętych zamkach; niczego nie dodano |

**Niewidoczne dla Claude, do sprawdzenia przez właściciela w Settings prywatnego repozytorium:** Collaborators (powinno być 0 osób), Deploy keys i Webhooks (puste), Secrets and variables → Actions (puste).

Słabe punkty:
1. Claude ma w obu repozytoriach pełne prawa przez aplikację GitHub. Może technicznie zmienić zamki i wydania.
2. Archiwa nie są zaszyfrowane i można je usunąć lub podmienić z prawem zapisu. Chronią je zapisane sumy SHA-256, nie blokada.
3. Darmowe prywatne repozytorium nie ma ochrony gałęzi.
4. W publicznym wyłączone jest wykrywanie sekretów i blokada ich wysłania. Są darmowe dla publicznych: warto włączyć (Settings → Advanced Security).
5. Wszystko zależy od jednego konta GitHub: potrzebne logowanie dwuskładnikowe. Kopii poza GitHubem nadal nie ma.
6. Publiczne kopie archiwów istnieją do decyzji właściciela, najdłużej do 28.03.2027.
