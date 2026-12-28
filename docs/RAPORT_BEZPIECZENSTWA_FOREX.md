# Raport bezpieczeństwa: prywatne środowisko Forex (28.12.2026)
Nie pobrano żadnych cen Forex, nie dodano klucza, nie uruchomiono 26 testów, nie liczono sygnałów. `main` i zatwierdzone zasady bez zmian. **Niczego nie usunięto z cache ani z logów.**

## 1. Wykaz danych Forex w publicznym repozytorium
Ceny celowo nie są tu powtórzone. Przeszukano logi wszystkich 54 przebiegów (62 zadania), pliki wszystkich gałęzi, nazwy plików w historii Git i listę artefaktów.

| Nr | Miejsce | Co zawiera | Co jeszcze zniknie przy usunięciu |
|---|---|---|---|
| 1 | Cache `dane-9a9f190791d5…9f5a4d73`, ok. 28 MB, zapisany w przebiegu 52295151533 | EUR/USD: 72 277 świec M15 i 18 123 H1 | stare M5 krypto Etapu 2 (BTC, ETH, SOL, BNB po 289 152 świece): ten sam plik |
| 2 | Log 52296468329, linie 212–215 | 4 pojedyncze ceny EUR/USD | cały log: wyniki starego Etapu 2 i pojedyncze ceny BTC |
| 3 | Log 52297276831, linie 212–215 | 4 pojedyncze ceny EUR/USD | jak wyżej |
| 4 | Log 52301079243, linie 212–215 | 4 pojedyncze ceny EUR/USD | jak wyżej |
| 5 | Log 52310744090, linia 128 | 1 cena EUR/USD (klucz demonstracyjny) | cały log próby klucza, w nim jedna cena BTC |

- Pozycji 5 nie było w poprzednim raporcie: wcześniejszy skan nie rozpoznawał ceny z przecinkiem.
- GitHub usuwa tylko cały wpis cache i cały log przebiegu, nie pojedyncze linie. Dlatego pozycje 1–5 wymagają decyzji właściciela, bo dotykają też starych danych krypto.
- Istnienia pozycji 1 nie potwierdzono: lista cache jest dla Claude zablokowana. Wykaz wynika z logów zapisu. GitHub sam usuwa wpis nieużywany 7 dni; ostatnie znane użycie: 28.12.2026, 13:05 UTC.
- **Nie do usunięcia:** cache `krypto-2022-2026-…` i `krypto-v2-2022-2026-…` oraz artefakty `krypto-surowe` i `krypto-surowe-2`. Nie ma w nich Forexu.
- W plikach repozytorium nie znaleziono notowań Forex. Są statystyki policzone z EUR/USD (`WYNIKI_BADAN.md`, `ETAP2_RAPORT.md`); czy mogą pozostać publiczne, pyta wiadomość do Twelve Data.

## 2. Co powstało
- Prywatne repozytorium `analizator-dane`: proces, zamki i opis. Bez klucza i bez danych.
- Z publicznego (gałąź testowa) usunięto `pobranie-forex.yml` i `badanie.yml`, które zapisywały Forex w publicznym cache.

| Wymaganie | Wykonanie |
|---|---|
| Klucz tylko w GitHub Actions Secrets | czyta go tylko krok „daty” lub „ceny”, wysyła w nagłówku wyłącznie do Twelve Data |
| Bez kluczy w kodzie, konfiguracji i logach | komunikaty czyszczone; dane przeszukiwane po kluczu (wprost, base64, szesnastkowo, zapis adresu) |
| Prywatność przed każdym zapisem | przed każdą częścią pyta GitHuba; na początku i przy zapisie wydania sprawdza też, że niezalogowany dostaje 404 |
| Brak potwierdzenia = przerwanie | 18 wątpliwych sytuacji w testach, każda przerywa |
| Start tylko za zgodą | ręczne uruchomienie, słowo START i otwarty zamek; osobny zamek na daty i na ceny; brak harmonogramu |
| Kopia zapasowa | AES-256, uznana dopiero po próbnym odszyfrowaniu i zgodności SHA-256 |
| Publicznie tylko kod | test pilnuje, że w publicznych procesach nie ma sekretów ani Forexu |

## 3. Sprawdzenie
- 199 testów przy odciętej sieci: 199 zaliczonych. Forex wyłącznie na atrapach.
- Prawdziwa próba w prywatnym repozytorium (przebieg 52395574845): tylko kontrola prywatności, potwierdzona dwoma sposobami. Kroki z kluczem i cenami pominięte.
- Niezależnie: niezalogowana przeglądarka dostaje 404.
- Pierwsze dwa przebiegi testów na GitHubie zgłosiły 1 błąd na 199: test próbował zmienić archiwum chronione przed zapisem. Poprawiono test i dodano brakujące sprawdzenie, że uszkodzone archiwum jest odrzucane. Kod programu się nie zmienił.
- W trakcie pracy znaleziono i poprawiono błąd nowego kodu: nieudany zapis mógł usunąć wcześniejsze wydanie.

## 4. Czego to nie gwarantuje
1. **Licencja.** Regulamin i pomoc Twelve Data różnią się w sprawie przechowywania. Prywatne repozytorium tego nie rozstrzyga. Zalecenie: bez pobierania cen przed odpowiedzią.
2. **Późniejsza zmiana na publiczne.** Program sprawdza prywatność tylko wtedy, gdy działa. Repozytorium przełączone ręcznie odsłoni dane.
3. **Zamki to pliki.** Każdy z prawem zapisu, także Claude, może je technicznie otworzyć. W darmowym prywatnym repozytorium GitHub nie daje drugiego zatwierdzenia. Sekret powinien pojawić się dopiero tuż przed użyciem.
4. **Surowe archiwum jest w prywatnym repozytorium niezaszyfrowane.** Szyfrowana jest kopia.
5. **Kopia na GitHubie to jeszcze nie osobna kopia.** Staje się nią po pobraniu przez właściciela. Utrata hasła = utrata kopii.
6. **Prawdziwego zapisu wydania i odtworzenia z GitHuba nie próbowano**, tylko na atrapach.
7. **Dane krypto** mają dwa archiwa na GitHubie, ważne do 28.03.2027. Osobnej kopii poza GitHubem nie ma.
8. Po zakończeniu umowy regulamin każe usunąć dane w 30 dni, więc także kopię.

## 5. Decyzje właściciela, każda osobno
1. Czy usunąć pozycje 1–5 z wykazu.
2. Wysłanie wiadomości do Twelve Data.
3. Później: klucz i 6 zapytań o daty początku; dopiero potem pierwsze pobranie cen.
