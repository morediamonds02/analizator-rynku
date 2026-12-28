# PRZYKŁAD NA SZTUCZNYCH DANYCH: raport jakości z celowo dodanymi usterkami

Decyzja wynika tylko z warunków zapisanych w zasadach przed pobraniem. Ostrzeżenia wymagają obejrzenia, ale niczego nie usuwają. Surowe pliki pozostają nietknięte.

| Rynek | Świece M15 | Braki | Przy weekendzie, osobno | Luki > 2 h | Najdłuższa | Duplikaty (sprzeczne) | Błędne | H1 zgodne (próg) | Decyzja |
|---|---|---|---|---|---|---|---|---|---|
| BTC/USDT | 157626 | 0,00% | – | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,9%) | dopuszczony |
| ETH/USDT | 157561 | 0,05% | – | 1 | 7,50 h | 1 (0) | 0 | 100,000% (99,9%) | dopuszczony |
| SOL/USDT | 153617 | 2,55% | – | 1 | 1000,00 h | 0 (0) | 0 | 100,000% (99,9%) | **odrzucony** |
| BNB/USDT | 157580 | 0,03% | – | 0 | 0,00 h | 0 (0) | 1 | 100,000% (99,9%) | dopuszczony |
| XRP/USDT | 157596 | 0,02% | – | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,9%) | dopuszczony |
| EUR/USD | 112516 | 0,01% | 0 | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,0%) | dopuszczony |
| GBP/USD | 110640 | 0,01% | 1872 | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,0%) | dopuszczony |
| USD/JPY | 112519 | 0,00% | 0 | 0 | 0,00 h | 0 (0) | 0 | 100,000% (99,0%) | dopuszczony |

**Synchronizacja rynków dopuszczonych:** zgodna.

## Świece przed i po filtracji

| Rynek | Interwał | Przed | Po | Usunięte | Poza okresem lub siatką | Rynek zamknięty | Błędna świeca | Duplikat identyczny | Duplikat sprzeczny |
|---|---|---|---|---|---|---|---|---|---|
| BTC/USDT | M15 | 157626 | 157626 | 0 | – | – | – | – | – |
| BTC/USDT | H1 | 39405 | 39405 | 0 | – | – | – | – | – |
| ETH/USDT | M15 | 157562 | 157561 | 1 | – | – | – | 1 | – |
| ETH/USDT | H1 | 39393 | 39393 | 0 | – | – | – | – | – |
| SOL/USDT | M15 | 153617 | 153617 | 0 | – | – | – | – | – |
| SOL/USDT | H1 | 39403 | 39403 | 0 | – | – | – | – | – |
| BNB/USDT | M15 | 157581 | 157580 | 1 | – | – | 1 | – | – |
| BNB/USDT | H1 | 39388 | 39388 | 0 | – | – | – | – | – |
| XRP/USDT | M15 | 157596 | 157596 | 0 | – | – | – | – | – |
| XRP/USDT | H1 | 39397 | 39397 | 0 | – | – | – | – | – |
| EUR/USD | M15 | 120940 | 112516 | 8424 | – | 8424 | – | – | – |
| EUR/USD | H1 | 28127 | 28127 | 0 | – | – | – | – | – |
| GBP/USD | M15 | 119064 | 110640 | 8424 | – | 8424 | – | – | – |
| GBP/USD | H1 | 28126 | 28126 | 0 | – | – | – | – | – |
| USD/JPY | M15 | 120943 | 112519 | 8424 | – | 8424 | – | – | – |
| USD/JPY | H1 | 28129 | 28129 | 0 | – | – | – | – | – |

## BTC/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 41 nagłych skoków ceny; 2 luk
- H1, różne maksimum lub minimum (tylko opis): 0 godzin
- Braki w latach: 2022: 0,01%, 2023: 0,00%, 2024: 0,00%, 2025: 0,01%, 2026: 0,00%
- Najdłuższe luki (UTC): 2022-10-08 12:15, 3 świec; 2025-10-22 20:45, 3 świec
- Skoki i szpilki: 41 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,06; 2022 II: 1,11; 2022 III: 1,24; 2022 IV: 1,19; 2023 I: 1,18; 2023 II: 1,14; 2023 III: 1,13; 2023 IV: 1,30; 2024 I: 1,12; 2024 II: 1,20; 2024 III: 1,15; 2024 IV: 1,36; 2025 I: 1,16; 2025 II: 1,07; 2025 III: 1,06; 2025 IV: 1,26; 2026 I: 1,15; 2026 II: 1,12

## ETH/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 17 nagłych skoków ceny; 1 szpilek; 1 duplikatów; 8 luk
- H1, różne maksimum lub minimum (tylko opis): 1 godzin
- Braki w latach: 2022: 0,06%, 2023: 0,11%, 2024: 0,02%, 2025: 0,00%, 2026: 0,03%
- Najdłuższe luki (UTC): 2023-02-21 21:15, 30 świec; 2022-02-21 06:00, 8 świec; 2023-07-18 02:30, 8 świec; 2022-05-01 15:15, 7 świec; 2022-01-10 02:15, 6 świec; 2026-03-08 17:00, 5 świec; 2024-09-14 08:45, 4 świec; 2024-02-29 23:45, 3 świec
- Skoki i szpilki: 16 prawdopodobnie ruch rynku, 1 prawdopodobnie błąd danych, 1 nierozstrzygniętych

| Do obejrzenia (UTC) | Rodzaj | Wielkość | Ocena | Dlaczego |
|---|---|---|---|---|
| 2025-01-21 09:00 | skok | +2,65% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |
| 2023-12-31 18:45 | szpilka | +18,24% | prawdopodobnie błąd danych | H1 od dostawcy pokazuje inną cenę |


| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczy się do progu |
|---|---|---|---|---|---|
| brak M15 w godzinie | 8 | 8 / 0 / 0 | – | – | nie |
| M15 szersza | 1 | 1 / 0 / 0 | 19,6263% | – | nie |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,05; 2022 II: 1,10; 2022 III: 1,16; 2022 IV: 1,14; 2023 I: 1,16; 2023 II: 1,12; 2023 III: 1,12; 2023 IV: 1,25; 2024 I: 1,08; 2024 II: 1,16; 2024 III: 1,11; 2024 IV: 1,28; 2025 I: 1,12; 2025 II: 1,03; 2025 III: 1,04; 2025 IV: 1,22; 2026 I: 1,13; 2026 II: 1,07

## SOL/USDT

**Odrzucony:** brakuje 2,55% świec. Jego testy dostaną status BRAK DANYCH.

- Ostrzeżenia: 15 nagłych skoków ceny; 4 luk
- H1, różne maksimum lub minimum (tylko opis): 0 godzin
- Braki w latach: 2022: 11,42%, 2023: 0,00%, 2024: 0,02%, 2025: 0,02%, 2026: 0,00%
- Najdłuższe luki (UTC): 2022-07-28 08:00, 4000 świec; 2024-08-20 17:15, 7 świec; 2025-04-23 02:00, 4 świec; 2025-12-26 16:15, 4 świec
- Skoki i szpilki: 15 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych

| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczy się do progu |
|---|---|---|---|---|---|
| brak M15 w godzinie | 1000 | 1000 / 0 / 0 | – | – | nie |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,04; 2022 II: 1,08; 2022 III: 1,23; 2022 IV: 1,15; 2023 I: 1,14; 2023 II: 1,14; 2023 III: 1,11; 2023 IV: 1,26; 2024 I: 1,08; 2024 II: 1,18; 2024 III: 1,13; 2024 IV: 1,33; 2025 I: 1,12; 2025 II: 1,05; 2025 III: 1,05; 2025 IV: 1,19; 2026 I: 1,12; 2026 II: 1,07

## BNB/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 17 nagłych skoków ceny; 11 luk
- H1, różne maksimum lub minimum (tylko opis): 0 godzin
- Braki w latach: 2022: 0,03%, 2023: 0,03%, 2024: 0,00%, 2025: 0,05%, 2026: 0,07%
- Najdłuższe luki (UTC): 2023-03-02 16:15, 8 świec; 2025-09-21 22:00, 8 świec; 2022-08-21 13:45, 6 świec; 2025-11-16 14:45, 6 świec; 2026-02-05 22:00, 5 świec; 2026-06-26 04:45, 5 świec; 2022-12-13 00:00, 4 świec; 2023-07-04 11:30, 4 świec; 2026-05-17 00:15, 3 świec; 2025-08-21 13:15, 2 świec; i 1 krótszych
- Skoki i szpilki: 16 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 1 nierozstrzygniętych

| Do obejrzenia (UTC) | Rodzaj | Wielkość | Ocena | Dlaczego |
|---|---|---|---|---|
| 2023-05-14 12:15 | skok | −5,86% | nierozstrzygnięte | brak potwierdzenia z innych rynków, obrotu i H1 |


| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczy się do progu |
|---|---|---|---|---|---|
| brak M15 w godzinie | 1 | 1 / 0 / 0 | – | – | nie |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,04; 2022 II: 1,11; 2022 III: 1,11; 2022 IV: 1,16; 2023 I: 1,17; 2023 II: 1,12; 2023 III: 1,11; 2023 IV: 1,26; 2024 I: 1,10; 2024 II: 1,18; 2024 III: 1,12; 2024 IV: 1,31; 2025 I: 1,12; 2025 II: 1,04; 2025 III: 1,04; 2025 IV: 1,21; 2026 I: 1,12; 2026 II: 1,08

## XRP/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 20 nagłych skoków ceny; 6 luk
- H1, różne maksimum lub minimum (tylko opis): 0 godzin
- Braki w latach: 2022: 0,01%, 2023: 0,04%, 2024: 0,00%, 2025: 0,06%, 2026: 0,00%
- Najdłuższe luki (UTC): 2023-05-21 12:00, 8 świec; 2025-01-14 12:00, 8 świec; 2025-06-17 16:00, 8 świec; 2023-09-29 01:00, 5 świec; 2025-08-23 09:45, 5 świec; 2022-12-11 01:30, 2 świec
- Skoki i szpilki: 20 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,03; 2022 II: 1,10; 2022 III: 1,16; 2022 IV: 1,17; 2023 I: 1,17; 2023 II: 1,13; 2023 III: 1,10; 2023 IV: 1,25; 2024 I: 1,10; 2024 II: 1,17; 2024 III: 1,12; 2024 IV: 1,31; 2025 I: 1,13; 2025 II: 1,07; 2025 III: 1,05; 2025 IV: 1,21; 2026 I: 1,13; 2026 II: 1,07

## EUR/USD

**Dopuszczony do badania.**

- Ostrzeżenia: 2 luk
- Otwarcie tygodnia względem 17:00 Nowego Jorku: latem 0,00 h, zimą 0,00 h; zamknięcie: latem 9,00 h, zimą 9,00 h
- Braki przy weekendzie opisane osobno: 0 razy, 0 świec
- Braki w latach: 2022: 0,00%, 2023: 0,00%, 2024: 0,00%, 2025: 0,00%, 2026: 0,06%
- Najdłuższe luki (UTC): 2026-06-29 18:30, 5 świec; 2026-06-09 02:30, 3 świec
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,02; 2022 II: 1,06; 2022 III: 1,02; 2022 IV: 0,97; 2023 I: 1,07; 2023 II: 1,20; 2023 III: 1,14; 2023 IV: 0,77; 2024 I: 1,14; 2024 II: 1,08; 2024 III: 0,96; 2024 IV: 1,04; 2025 I: 1,09; 2025 II: 1,22; 2025 III: 0,96; 2025 IV: 0,95; 2026 I: 1,11; 2026 II: 1,01

## GBP/USD

**Dopuszczony do badania.**

- Ostrzeżenia: 3 luk
- Otwarcie tygodnia względem 17:00 Nowego Jorku: latem 0,00 h, zimą 0,00 h; zamknięcie: latem 9,00 h, zimą 9,00 h
- Braki przy weekendzie opisane osobno: 234 razy, 1872 świec
- Braki w latach: 2022: 0,04%, 2023: 0,00%, 2024: 0,00%, 2025: 0,01%, 2026: 0,00%
- Najdłuższe luki (UTC): 2022-05-03 01:45, 5 świec; 2022-12-05 22:30, 4 świec; 2025-07-02 11:15, 3 świec

| Różnica M15/H1 | Godziny | S / A / B | Największa | Przy luce | Liczy się do progu |
|---|---|---|---|---|---|
| brak M15 w godzinie | 468 | 208 / 156 / 104 | – | – | nie |

- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,00; 2022 II: 1,03; 2022 III: 1,03; 2022 IV: 0,98; 2023 I: 1,07; 2023 II: 1,19; 2023 III: 1,12; 2023 IV: 0,79; 2024 I: 1,15; 2024 II: 1,11; 2024 III: 0,96; 2024 IV: 1,04; 2025 I: 1,11; 2025 II: 1,23; 2025 III: 0,95; 2025 IV: 0,95; 2026 I: 1,11; 2026 II: 1,02

## USD/JPY

**Dopuszczony do badania.**

- Ostrzeżenia: 1 nagłych skoków ceny; 1 luk
- Otwarcie tygodnia względem 17:00 Nowego Jorku: latem 0,00 h, zimą 0,00 h; zamknięcie: latem 9,00 h, zimą 9,00 h
- Braki przy weekendzie opisane osobno: 0 razy, 0 świec
- Braki w latach: 2022: 0,00%, 2023: 0,00%, 2024: 0,00%, 2025: 0,02%, 2026: 0,00%
- Najdłuższe luki (UTC): 2025-04-08 02:45, 5 świec
- Skoki i szpilki: 1 prawdopodobnie ruch rynku, 0 prawdopodobnie błąd danych, 0 nierozstrzygniętych
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,00; 2022 II: 1,01; 2022 III: 1,01; 2022 IV: 0,95; 2023 I: 1,04; 2023 II: 1,20; 2023 III: 1,13; 2023 IV: 0,76; 2024 I: 1,09; 2024 II: 1,06; 2024 III: 0,94; 2024 IV: 1,03; 2025 I: 1,08; 2025 II: 1,18; 2025 III: 0,92; 2025 IV: 0,94; 2026 I: 1,10; 2026 II: 0,99
