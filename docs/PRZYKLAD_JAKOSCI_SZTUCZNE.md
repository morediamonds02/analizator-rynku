# PRZYKŁAD NA SZTUCZNYCH DANYCH: raport jakości z celowo dodanymi usterkami (ETH, SOL, XRP)

Decyzja wynika tylko z warunków zapisanych w zasadach przed pobraniem. Ostrzeżenia wymagają obejrzenia, ale niczego nie usuwają.

| Rynek | Świece M15 | Braki | Luki > 2 h | Najdłuższa | Duplikaty (sprzeczne) | Błędne | H1 zgodne | Decyzja |
|---|---|---|---|---|---|---|---|---|
| BTC/USDT | 157626 | 0,00% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| ETH/USDT | 157561 | 0,05% | 1 | 7,50 h | 0 (0) | 0 | różnych: 1 | **odrzucony** |
| SOL/USDT | 153617 | 2,55% | 1 | 1000,00 h | 0 (0) | 0 | różnych: 3 | **odrzucony** |
| BNB/USDT | 157581 | 0,03% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| XRP/USDT | 157592 | 0,03% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| EUR/USD | 112516 | 0,01% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| GBP/USD | 112512 | 0,01% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| USD/JPY | 112519 | 0,00% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |

**Synchronizacja rynków:** XRP/USDT jest przesunięty o 60 min względem BTC/USDT w okresie S; XRP/USDT jest przesunięty o 60 min względem BTC/USDT w okresie A; XRP/USDT jest przesunięty o 60 min względem BTC/USDT w okresie B. **Nie uruchamiać badania bez wyjaśnienia.**

## BTC/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 41 nagłych skoków ceny; 2 luk
- Braki w latach: 2022: 0,01%, 2023: 0,00%, 2024: 0,00%, 2025: 0,01%, 2026: 0,00%
- Najdłuższe luki (UTC): 2022-10-08 12:15, 3 świec; 2025-10-22 20:45, 3 świec
- Skoki i szpilki: 41 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,06; 2022 II: 1,11; 2022 III: 1,24; 2022 IV: 1,19; 2023 I: 1,18; 2023 II: 1,14; 2023 III: 1,13; 2023 IV: 1,30; 2024 I: 1,12; 2024 II: 1,20; 2024 III: 1,15; 2024 IV: 1,36; 2025 I: 1,16; 2025 II: 1,07; 2025 III: 1,06; 2025 IV: 1,26; 2026 I: 1,15; 2026 II: 1,12

## ETH/USDT

**Odrzucony:** 1 z 39385 świec H1 różni się od złożonych z M15. Jego testy dostaną status BRAK DANYCH.

- Ostrzeżenia: 17 nagłych skoków ceny; 1 szpilek; 8 luk
- Braki w latach: 2022: 0,06%, 2023: 0,11%, 2024: 0,02%, 2025: 0,00%, 2026: 0,03%
- Najdłuższe luki (UTC): 2023-02-21 21:15, 30 świec; 2022-02-21 06:00, 8 świec; 2023-07-18 02:30, 8 świec; 2022-05-01 15:15, 7 świec; 2022-01-10 02:15, 6 świec; 2026-03-08 17:00, 5 świec; 2024-09-14 08:45, 4 świec; 2024-02-29 23:45, 3 świec
- Skoki i szpilki: 16 prawdopodobnie ruch rynku, 1 prawdopodobnie błąd danych, 1 nierozstrzygniętych

| Do obejrzenia (UTC) | Rodzaj | Wielkość | Ocena | Dlaczego |
|---|---|---|---|---|
| 2022-09-03 14:00 | skok | +5,62% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2023-12-31 18:45 | szpilka | +18,24% | prawdopodobnie błąd danych | H1 od dostawcy pokazuje inną cenę |


| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczona w pkt 11 |
|---|---|---|---|---|---|
| brak M15 w godzinie | 8 | 8 / 0 / 0 | – | – | nie |
| M15 szersza | 1 | 1 / 0 / 0 | 19,6263% | – | tak |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,05; 2022 II: 1,10; 2022 III: 1,16; 2022 IV: 1,14; 2023 I: 1,16; 2023 II: 1,12; 2023 III: 1,12; 2023 IV: 1,25; 2024 I: 1,08; 2024 II: 1,16; 2024 III: 1,11; 2024 IV: 1,28; 2025 I: 1,12; 2025 II: 1,03; 2025 III: 1,04; 2025 IV: 1,22; 2026 I: 1,13; 2026 II: 1,07

## SOL/USDT

**Odrzucony:** brakuje 2.55% świec; 3 z 38403 świec H1 różni się od złożonych z M15. Jego testy dostaną status BRAK DANYCH.

- Ostrzeżenia: 15 nagłych skoków ceny; 1 okresów zamarłej ceny; 4 luk
- Braki w latach: 2022: 11,42%, 2023: 0,00%, 2024: 0,02%, 2025: 0,02%, 2026: 0,00%
- Najdłuższe luki (UTC): 2022-07-28 08:00, 4000 świec; 2024-08-20 17:15, 7 świec; 2025-04-23 02:00, 4 świec; 2025-12-26 16:15, 4 świec
- Skoki i szpilki: 15 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych

| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczona w pkt 11 |
|---|---|---|---|---|---|
| brak M15 w godzinie | 1000 | 1000 / 0 / 0 | – | – | nie |
| otwarcie lub zamknięcie | 3 | 3 / 0 / 0 | 3,0153% | – | tak |

- Zamarła cena od: 2023-10-29 15:45
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,04; 2022 II: 1,08; 2022 III: 1,23; 2022 IV: 1,15; 2023 I: 1,14; 2023 II: 1,14; 2023 III: 1,11; 2023 IV: 1,26; 2024 I: 1,08; 2024 II: 1,18; 2024 III: 1,13; 2024 IV: 1,33; 2025 I: 1,12; 2025 II: 1,05; 2025 III: 1,05; 2025 IV: 1,19; 2026 I: 1,12; 2026 II: 1,07

## BNB/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 17 nagłych skoków ceny; 10 luk
- Braki w latach: 2022: 0,03%, 2023: 0,03%, 2024: 0,00%, 2025: 0,05%, 2026: 0,07%
- Najdłuższe luki (UTC): 2023-03-02 16:15, 8 świec; 2025-09-21 22:00, 8 świec; 2022-08-21 13:45, 6 świec; 2025-11-16 14:45, 6 świec; 2026-02-05 22:00, 5 świec; 2026-06-26 04:45, 5 świec; 2022-12-13 00:00, 4 świec; 2023-07-04 11:30, 4 świec; 2026-05-17 00:15, 3 świec; 2025-08-21 13:15, 2 świec
- Skoki i szpilki: 16 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 1 nierozstrzygniętych

| Do obejrzenia (UTC) | Rodzaj | Wielkość | Ocena | Dlaczego |
|---|---|---|---|---|
| 2023-05-14 12:15 | skok | −5,86% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,04; 2022 II: 1,11; 2022 III: 1,11; 2022 IV: 1,16; 2023 I: 1,17; 2023 II: 1,12; 2023 III: 1,11; 2023 IV: 1,26; 2024 I: 1,10; 2024 II: 1,18; 2024 III: 1,12; 2024 IV: 1,31; 2025 I: 1,12; 2025 II: 1,04; 2025 III: 1,04; 2025 IV: 1,21; 2026 I: 1,12; 2026 II: 1,08

## XRP/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 20 nagłych skoków ceny; 7 luk
- Braki w latach: 2022: 0,02%, 2023: 0,04%, 2024: 0,00%, 2025: 0,06%, 2026: 0,00%
- Najdłuższe luki (UTC): 2023-05-21 13:00, 8 świec; 2025-01-14 13:00, 8 świec; 2025-06-17 17:00, 8 świec; 2023-09-29 02:00, 5 świec; 2025-08-23 10:45, 5 świec; 2022-01-01 00:00, 4 świec; 2022-12-11 02:30, 2 świec
- Skoki i szpilki: 9 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 11 nierozstrzygniętych

| Do obejrzenia (UTC) | Rodzaj | Wielkość | Ocena | Dlaczego |
|---|---|---|---|---|
| 2022-03-03 09:00 | skok | −2,74% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2022-07-08 12:45 | skok | +20,59% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2022-08-23 18:45 | skok | +9,17% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2022-12-27 16:00 | skok | +12,32% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2024-05-02 12:00 | skok | −6,87% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2024-05-07 12:30 | skok | −9,27% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2024-10-16 19:45 | skok | −9,57% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2024-11-30 13:30 | skok | −6,33% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2025-01-17 19:30 | skok | −8,41% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2025-10-15 18:15 | skok | +5,32% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2025-12-11 15:45 | skok | +19,26% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,03; 2022 II: 1,10; 2022 III: 1,16; 2022 IV: 1,17; 2023 I: 1,17; 2023 II: 1,13; 2023 III: 1,10; 2023 IV: 1,25; 2024 I: 1,10; 2024 II: 1,17; 2024 III: 1,12; 2024 IV: 1,31; 2025 I: 1,13; 2025 II: 1,07; 2025 III: 1,05; 2025 IV: 1,21; 2026 I: 1,13; 2026 II: 1,07

## EUR/USD

**Dopuszczony do badania.**

- Ostrzeżenia: 2 luk
- Braki w latach: 2022: 0,00%, 2023: 0,00%, 2024: 0,00%, 2025: 0,00%, 2026: 0,06%
- Najdłuższe luki (UTC): 2026-06-29 18:30, 5 świec; 2026-06-09 02:30, 3 świec
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,02; 2022 II: 1,06; 2022 III: 1,02; 2022 IV: 0,97; 2023 I: 1,07; 2023 II: 1,20; 2023 III: 1,14; 2023 IV: 0,77; 2024 I: 1,14; 2024 II: 1,08; 2024 III: 0,96; 2024 IV: 1,04; 2025 I: 1,09; 2025 II: 1,22; 2025 III: 0,96; 2025 IV: 0,95; 2026 I: 1,11; 2026 II: 1,01

## GBP/USD

**Dopuszczony do badania.**

- Ostrzeżenia: 3 luk
- Braki w latach: 2022: 0,04%, 2023: 0,00%, 2024: 0,00%, 2025: 0,01%, 2026: 0,00%
- Najdłuższe luki (UTC): 2022-05-03 01:45, 5 świec; 2022-12-05 22:30, 4 świec; 2025-07-02 11:15, 3 świec
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,00; 2022 II: 1,03; 2022 III: 1,03; 2022 IV: 0,98; 2023 I: 1,07; 2023 II: 1,19; 2023 III: 1,13; 2023 IV: 0,79; 2024 I: 1,15; 2024 II: 1,11; 2024 III: 0,96; 2024 IV: 1,04; 2025 I: 1,11; 2025 II: 1,23; 2025 III: 0,95; 2025 IV: 0,95; 2026 I: 1,10; 2026 II: 1,02

## USD/JPY

**Dopuszczony do badania.**

- Ostrzeżenia: 1 nagłych skoków ceny; 1 luk
- Braki w latach: 2022: 0,00%, 2023: 0,00%, 2024: 0,00%, 2025: 0,02%, 2026: 0,00%
- Najdłuższe luki (UTC): 2025-04-08 02:45, 5 świec
- Skoki i szpilki: 1 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,00; 2022 II: 1,01; 2022 III: 1,01; 2022 IV: 0,95; 2023 I: 1,04; 2023 II: 1,20; 2023 III: 1,13; 2023 IV: 0,76; 2024 I: 1,09; 2024 II: 1,06; 2024 III: 0,94; 2024 IV: 1,03; 2025 I: 1,08; 2025 II: 1,18; 2025 III: 0,92; 2025 IV: 0,94; 2026 I: 1,10; 2026 II: 0,99
