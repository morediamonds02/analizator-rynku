# Pierwsze pobranie krypto, 2026-12-28

Zgoda właściciela: 2026-12-28, 20:52. Zamek krypto otwarty tylko na czas pobrania i zamknięty zaraz po nim. Pozostałe zamki przez cały czas zamknięte. Nie policzono żadnego sygnału ani żadnego z 26 testów.

- Źródło: `data-api.binance.vision/api/v3/klines`, Binance spot, pary do USDT, bez klucza.
- Świece: M15 do obliczeń, H1 tylko do kontroli. Czas UTC, znacznik otwarcia.
- Próba 1 zatrzymała się na części z 24.03.2023: Binance podał świecę urwaną przez awarię giełdy, a program wymagał pełnej długości. Warunek poprawiono (świeca zostaje i jest oznaczona), próbę 2 wykonano od zera.
- Archiwum części surowych `krypto-surowe.tar.gz`: SHA-256 `0eb56dfa14c424096b15805727f533b8845eda4c3b477076948d7b8bb7cfe966`; manifest `1e221fb2ea28bc799db4adb8dbd4b16c7c909099596736c0fc54cfca88cfdb03`.

## Raport jakości danych

Decyzja wynika tylko z warunków zapisanych w zasadach przed pobraniem. Ostrzeżenia wymagają obejrzenia, ale niczego nie usuwają. Surowe pliki pozostają nietknięte.

| Plik | SHA-256 |
|---|---|
| krypto.json | `5d3878f7e1455591d3ea0389e3548570d65613ed534aa210c99e0c0a942249eb` |

| Rynek | Świece M15 | Braki | Przy weekendzie, osobno | Luki > 2 h | Najdłuższa | Duplikaty (sprzeczne) | Błędne | H1 zgodne (próg) | Decyzja |
|---|---|---|---|---|---|---|---|---|---|
| BTC/USDT | 157627 | 0,00% | – | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,9%) | dopuszczony |
| ETH/USDT | 157627 | 0,00% | – | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,9%) | dopuszczony |
| SOL/USDT | 157627 | 0,00% | – | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,9%) | dopuszczony |
| BNB/USDT | 157627 | 0,00% | – | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,9%) | dopuszczony |
| XRP/USDT | 157627 | 0,00% | – | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,9%) | dopuszczony |

Nie ma w tym pliku (jeszcze nie pobrane): EUR/USD, GBP/USD, USD/JPY.

### Liczba świec

Źródło: krypto z publicznego API Binance (spot, para do USDT), Forex z Twelve Data. Czas: UTC, znacznik otwarcia świecy. Zakres: 2022-01-01 00:00 – 2026-06-30 23:59. Braków nie uzupełniamy.

| Rynek | Interwał | Oczekiwane | Pobrane | Brakujące | Zduplikowane | Odrzucone | Do obliczeń |
|---|---|---|---|---|---|---|---|
| BTC/USDT | M15 | 157632 | 157627 | 5 | 0 | 0 | 157627 |
| BTC/USDT | H1 (kontrola) | 39408 | 39407 | 1 | 0 | 0 | – |
| ETH/USDT | M15 | 157632 | 157627 | 5 | 0 | 0 | 157627 |
| ETH/USDT | H1 (kontrola) | 39408 | 39407 | 1 | 0 | 0 | – |
| SOL/USDT | M15 | 157632 | 157627 | 5 | 0 | 0 | 157627 |
| SOL/USDT | H1 (kontrola) | 39408 | 39407 | 1 | 0 | 0 | – |
| BNB/USDT | M15 | 157632 | 157627 | 5 | 0 | 0 | 157627 |
| BNB/USDT | H1 (kontrola) | 39408 | 39407 | 1 | 0 | 0 | – |
| XRP/USDT | M15 | 157632 | 157627 | 5 | 0 | 0 | 157627 |
| XRP/USDT | H1 (kontrola) | 39408 | 39407 | 1 | 0 | 0 | – |

**Synchronizacja rynków dopuszczonych:** zgodna.

### Świece przed i po filtracji

| Rynek | Interwał | Przed | Po | Usunięte | Poza okresem lub siatką | Rynek zamknięty | Błędna świeca | Duplikat identyczny | Duplikat sprzeczny |
|---|---|---|---|---|---|---|---|---|---|
| BTC/USDT | M15 | 157627 | 157627 | 0 | – | – | – | – | – |
| BTC/USDT | H1 | 39407 | 39407 | 0 | – | – | – | – | – |
| ETH/USDT | M15 | 157627 | 157627 | 0 | – | – | – | – | – |
| ETH/USDT | H1 | 39407 | 39407 | 0 | – | – | – | – | – |
| SOL/USDT | M15 | 157627 | 157627 | 0 | – | – | – | – | – |
| SOL/USDT | H1 | 39407 | 39407 | 0 | – | – | – | – | – |
| BNB/USDT | M15 | 157627 | 157627 | 0 | – | – | – | – | – |
| BNB/USDT | H1 | 39407 | 39407 | 0 | – | – | – | – | – |
| XRP/USDT | M15 | 157627 | 157627 | 0 | – | – | – | – | – |
| XRP/USDT | H1 | 39407 | 39407 | 0 | – | – | – | – | – |

### BTC/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 48 nagłych skoków ceny; 6 szpilek; 5 świec bez obrotu; 1 luk
- H1, różne maksimum lub minimum (tylko opis): 0 godzin
- Braki w latach: 2022: 0,00%, 2023: 0,01%, 2024: 0,00%, 2025: 0,00%, 2026: 0,00%
- Świece M15 urwane przez przerwę giełdy, zostają w danych (1): 2023-03-24 12:30, trwała 9,7 min
- Najdłuższe luki (UTC): 2023-03-24 12:45, 5 świec
- Skoki i szpilki: 54 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych

| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczy się do progu |
|---|---|---|---|---|---|
| brak M15 w godzinie | 1 | 1 / 0 / 0 | – | – | nie |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 0,71; 2022 II: 0,76; 2022 III: 0,71; 2022 IV: 0,83; 2023 I: 0,77; 2023 II: 0,80; 2023 III: 1,02; 2023 IV: 0,82; 2024 I: 0,77; 2024 II: 0,78; 2024 III: 0,78; 2024 IV: 0,76; 2025 I: 0,78; 2025 II: 0,79; 2025 III: 0,78; 2025 IV: 0,78; 2026 I: 0,79; 2026 II: 0,79

### ETH/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 51 nagłych skoków ceny; 11 szpilek; 5 świec bez obrotu; 1 luk
- H1, różne maksimum lub minimum (tylko opis): 0 godzin
- Braki w latach: 2022: 0,00%, 2023: 0,01%, 2024: 0,00%, 2025: 0,00%, 2026: 0,00%
- Świece M15 urwane przez przerwę giełdy, zostają w danych (1): 2023-03-24 12:30, trwała 9,7 min
- Najdłuższe luki (UTC): 2023-03-24 12:45, 5 świec
- Skoki i szpilki: 62 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych

| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczy się do progu |
|---|---|---|---|---|---|
| brak M15 w godzinie | 1 | 1 / 0 / 0 | – | – | nie |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 0,71; 2022 II: 0,77; 2022 III: 0,73; 2022 IV: 0,85; 2023 I: 0,79; 2023 II: 0,80; 2023 III: 1,01; 2023 IV: 0,77; 2024 I: 0,76; 2024 II: 0,78; 2024 III: 0,79; 2024 IV: 0,73; 2025 I: 0,77; 2025 II: 0,73; 2025 III: 0,73; 2025 IV: 0,77; 2026 I: 0,78; 2026 II: 0,78

### SOL/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 34 nagłych skoków ceny; 11 szpilek; 5 świec bez obrotu; 1 luk
- H1, różne maksimum lub minimum (tylko opis): 0 godzin
- Braki w latach: 2022: 0,00%, 2023: 0,01%, 2024: 0,00%, 2025: 0,00%, 2026: 0,00%
- Świece M15 urwane przez przerwę giełdy, zostają w danych (1): 2023-03-24 12:30, trwała 9,8 min
- Najdłuższe luki (UTC): 2023-03-24 12:45, 5 świec
- Skoki i szpilki: 45 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych

| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczy się do progu |
|---|---|---|---|---|---|
| brak M15 w godzinie | 1 | 1 / 0 / 0 | – | – | nie |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 0,71; 2022 II: 0,73; 2022 III: 0,71; 2022 IV: 0,98; 2023 I: 0,78; 2023 II: 0,81; 2023 III: 0,77; 2023 IV: 0,70; 2024 I: 0,72; 2024 II: 0,73; 2024 III: 0,74; 2024 IV: 0,71; 2025 I: 0,76; 2025 II: 0,72; 2025 III: 0,70; 2025 IV: 0,77; 2026 I: 0,76; 2026 II: 0,75

### BNB/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 27 nagłych skoków ceny; 10 szpilek; 5 świec bez obrotu; 1 luk
- H1, różne maksimum lub minimum (tylko opis): 0 godzin
- Braki w latach: 2022: 0,00%, 2023: 0,01%, 2024: 0,00%, 2025: 0,00%, 2026: 0,00%
- Świece M15 urwane przez przerwę giełdy, zostają w danych (1): 2023-03-24 12:30, trwała 9,7 min
- Najdłuższe luki (UTC): 2023-03-24 12:45, 5 świec
- Skoki i szpilki: 37 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych

| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczy się do progu |
|---|---|---|---|---|---|
| brak M15 w godzinie | 1 | 1 / 0 / 0 | – | – | nie |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 0,72; 2022 II: 0,77; 2022 III: 0,71; 2022 IV: 0,89; 2023 I: 0,75; 2023 II: 0,82; 2023 III: 0,76; 2023 IV: 0,81; 2024 I: 0,78; 2024 II: 0,78; 2024 III: 0,77; 2024 IV: 0,75; 2025 I: 0,78; 2025 II: 0,78; 2025 III: 0,76; 2025 IV: 0,88; 2026 I: 0,81; 2026 II: 0,79

### XRP/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 57 nagłych skoków ceny; 26 szpilek; 5 świec bez obrotu; nietypowa relacja zmienności do zasięgu świec: 2023 III; 1 luk
- H1, różne maksimum lub minimum (tylko opis): 0 godzin
- Braki w latach: 2022: 0,00%, 2023: 0,01%, 2024: 0,00%, 2025: 0,00%, 2026: 0,00%
- Świece M15 urwane przez przerwę giełdy, zostają w danych (1): 2023-03-24 12:30, trwała 9,8 min
- Najdłuższe luki (UTC): 2023-03-24 12:45, 5 świec
- Skoki i szpilki: 83 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych

| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczy się do progu |
|---|---|---|---|---|---|
| brak M15 w godzinie | 1 | 1 / 0 / 0 | – | – | nie |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 0,72; 2022 II: 0,81; 2022 III: 0,76; 2022 IV: 0,76; 2023 I: 0,75; 2023 II: 0,77; 2023 III: 1,22; 2023 IV: 0,82; 2024 I: 0,85; 2024 II: 0,90; 2024 III: 0,81; 2024 IV: 0,81; 2025 I: 0,77; 2025 II: 0,78; 2025 III: 0,74; 2025 IV: 0,87; 2026 I: 0,78; 2026 II: 0,76
