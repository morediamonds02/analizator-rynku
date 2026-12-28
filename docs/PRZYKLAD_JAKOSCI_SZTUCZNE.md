# PRZYKŁAD NA SZTUCZNYCH DANYCH: raport jakości z celowo dodanymi usterkami (ETH, SOL)

Decyzja wynika tylko z warunków zapisanych w zasadach przed pobraniem. Ostrzeżenia wymagają obejrzenia, ale niczego nie usuwają.

| Rynek | Świece M15 | Braki | Luki > 2 h | Najdłuższa | Duplikaty (sprzeczne) | Błędne | H1 zgodne | Decyzja |
|---|---|---|---|---|---|---|---|---|
| BTC/USDT | 157626 | 0,00% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| ETH/USDT | 157561 | 0,05% | 1 | 7,50 h | 0 (0) | 0 | różnych: 1 | **odrzucony** |
| SOL/USDT | 153617 | 2,55% | 1 | 1000,00 h | 0 (0) | 0 | różnych: 3 | **odrzucony** |
| BNB/USDT | 157581 | 0,03% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| XRP/USDT | 157596 | 0,02% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| EUR/USD | 112516 | 0,01% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| GBP/USD | 112512 | 0,01% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |
| USD/JPY | 112519 | 0,00% | 0 | 0,00 h | 0 (0) | 0 | wszystkie | dopuszczony |

## BTC/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 20 nagłych skoków ceny; 2 luk
- Braki w latach: 2022: 0,01%, 2023: 0,00%, 2024: 0,00%, 2025: 0,01%, 2026: 0,00%
- Najdłuższe luki (UTC): 2022-10-08 12:15, 3 świec; 2025-10-22 20:45, 3 świec
- Skoki: 2022-01-04 14:00 (+3,95%); 2022-02-03 09:30 (+2,69%); 2022-02-03 10:45 (+1,97%); 2022-02-19 11:45 (−2,34%); 2022-07-30 19:15 (−1,08%); 2022-10-06 16:30 (+3,46%); 2023-05-23 15:45 (+11,19%); 2023-06-28 12:15 (−4,64%); 2024-01-24 14:45 (−8,22%); 2024-03-17 09:45 (−3,27%); i 10 innych
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,23; 2022 II: 1,14; 2022 III: 1,06; 2022 IV: 1,22; 2023 I: 1,26; 2023 II: 1,24; 2023 III: 1,24; 2023 IV: 1,21; 2024 I: 1,07; 2024 II: 1,30; 2024 III: 1,23; 2024 IV: 0,91; 2025 I: 1,08; 2025 II: 1,12; 2025 III: 1,13; 2025 IV: 1,12; 2026 I: 1,20; 2026 II: 1,15

## ETH/USDT

**Odrzucony:** 1 z 39385 świec H1 różni się od złożonych z M15. Jego testy dostaną status BRAK DANYCH.

- Ostrzeżenia: 6 nagłych skoków ceny; 1 szpilek; 8 luk
- Braki w latach: 2022: 0,06%, 2023: 0,11%, 2024: 0,02%, 2025: 0,00%, 2026: 0,03%
- Najdłuższe luki (UTC): 2023-02-21 21:15, 30 świec; 2022-02-21 06:00, 8 świec; 2023-07-18 02:30, 8 świec; 2022-05-01 15:15, 7 świec; 2022-01-10 02:15, 6 świec; 2026-03-08 17:00, 5 świec; 2024-09-14 08:45, 4 świec; 2024-02-29 23:45, 3 świec
- Skoki: 2022-02-19 11:45 (−2,73%); 2022-06-02 15:45 (+6,30%); 2022-11-02 13:30 (+3,65%); 2024-05-20 13:30 (−8,75%); 2025-10-08 16:00 (+1,94%); 2025-10-26 15:30 (+4,84%)
- Szpilki: 2023-12-31 18:45 (+18,24%)
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,21; 2022 II: 1,13; 2022 III: 1,05; 2022 IV: 1,20; 2023 I: 1,24; 2023 II: 1,20; 2023 III: 1,21; 2023 IV: 1,19; 2024 I: 1,05; 2024 II: 1,27; 2024 III: 1,19; 2024 IV: 0,90; 2025 I: 1,06; 2025 II: 1,11; 2025 III: 1,11; 2025 IV: 1,12; 2026 I: 1,17; 2026 II: 1,14

## SOL/USDT

**Odrzucony:** brakuje 2.55% świec; 3 z 38403 świec H1 różni się od złożonych z M15. Jego testy dostaną status BRAK DANYCH.

- Ostrzeżenia: 7 nagłych skoków ceny; 1 okresów zamarłej ceny; 4 luk
- Braki w latach: 2022: 11,42%, 2023: 0,00%, 2024: 0,02%, 2025: 0,02%, 2026: 0,00%
- Najdłuższe luki (UTC): 2022-07-28 08:00, 4000 świec; 2024-08-20 17:15, 7 świec; 2025-04-23 02:00, 4 świec; 2025-12-26 16:15, 4 świec
- Skoki: 2022-02-03 09:30 (+4,02%); 2022-02-27 14:15 (−3,19%); 2022-10-06 16:30 (+5,06%); 2023-05-18 12:15 (−11,18%); 2023-06-28 12:15 (−7,16%); 2024-01-09 09:15 (−4,96%); 2025-10-26 15:30 (+6,58%)
- Zamarła cena od: 2023-10-29 15:45
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,21; 2022 II: 1,11; 2022 III: 1,07; 2022 IV: 1,23; 2023 I: 1,23; 2023 II: 1,22; 2023 III: 1,22; 2023 IV: 1,18; 2024 I: 1,03; 2024 II: 1,28; 2024 III: 1,18; 2024 IV: 0,90; 2025 I: 1,07; 2025 II: 1,10; 2025 III: 1,12; 2025 IV: 1,13; 2026 I: 1,17; 2026 II: 1,14

## BNB/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 4 nagłych skoków ceny; 10 luk
- Braki w latach: 2022: 0,03%, 2023: 0,03%, 2024: 0,00%, 2025: 0,05%, 2026: 0,07%
- Najdłuższe luki (UTC): 2023-03-02 16:15, 8 świec; 2025-09-21 22:00, 8 świec; 2022-08-21 13:45, 6 świec; 2025-11-16 14:45, 6 świec; 2026-02-05 22:00, 5 świec; 2026-06-26 04:45, 5 świec; 2022-12-13 00:00, 4 świec; 2023-07-04 11:30, 4 świec; 2026-05-17 00:15, 3 świec; 2025-08-21 13:15, 2 świec
- Skoki: 2022-02-03 09:30 (+2,15%); 2024-01-24 14:45 (−10,67%); 2025-05-31 19:00 (+3,07%); 2026-01-07 15:30 (+7,01%)
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,20; 2022 II: 1,11; 2022 III: 1,07; 2022 IV: 1,19; 2023 I: 1,26; 2023 II: 1,19; 2023 III: 1,23; 2023 IV: 1,20; 2024 I: 1,09; 2024 II: 1,28; 2024 III: 1,19; 2024 IV: 0,89; 2025 I: 1,06; 2025 II: 1,11; 2025 III: 1,12; 2025 IV: 1,11; 2026 I: 1,18; 2026 II: 1,14

## XRP/USDT

**Dopuszczony do badania.**

- Ostrzeżenia: 9 nagłych skoków ceny; 6 luk
- Braki w latach: 2022: 0,01%, 2023: 0,04%, 2024: 0,00%, 2025: 0,06%, 2026: 0,00%
- Najdłuższe luki (UTC): 2023-05-21 12:00, 8 świec; 2025-01-14 12:00, 8 świec; 2025-06-17 16:00, 8 świec; 2023-09-29 01:00, 5 świec; 2025-08-23 09:45, 5 świec; 2022-12-11 01:30, 2 świec
- Skoki: 2022-03-11 06:30 (−3,73%); 2022-09-25 12:00 (+4,52%); 2023-03-20 12:00 (+3,30%); 2023-05-21 14:30 (+11,92%); 2023-09-22 10:45 (−6,05%); 2023-11-02 11:00 (+4,87%); 2024-01-24 14:45 (−10,90%); 2024-07-12 11:00 (+7,01%); 2024-11-30 16:30 (+3,49%)
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,18; 2022 II: 1,13; 2022 III: 1,05; 2022 IV: 1,20; 2023 I: 1,23; 2023 II: 1,21; 2023 III: 1,23; 2023 IV: 1,18; 2024 I: 1,05; 2024 II: 1,27; 2024 III: 1,23; 2024 IV: 0,91; 2025 I: 1,06; 2025 II: 1,12; 2025 III: 1,13; 2025 IV: 1,10; 2026 I: 1,15; 2026 II: 1,11

## EUR/USD

**Dopuszczony do badania.**

- Ostrzeżenia: 2 luk
- Braki w latach: 2022: 0,00%, 2023: 0,00%, 2024: 0,00%, 2025: 0,00%, 2026: 0,06%
- Najdłuższe luki (UTC): 2026-06-29 18:30, 5 świec; 2026-06-09 02:30, 3 świec
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,01; 2022 II: 1,33; 2022 III: 1,13; 2022 IV: 0,99; 2023 I: 0,98; 2023 II: 0,94; 2023 III: 1,10; 2023 IV: 1,02; 2024 I: 1,07; 2024 II: 1,02; 2024 III: 1,10; 2024 IV: 1,18; 2025 I: 0,99; 2025 II: 1,07; 2025 III: 1,20; 2025 IV: 1,21; 2026 I: 1,00; 2026 II: 1,01

## GBP/USD

**Dopuszczony do badania.**

- Ostrzeżenia: 3 luk
- Braki w latach: 2022: 0,04%, 2023: 0,00%, 2024: 0,00%, 2025: 0,01%, 2026: 0,00%
- Najdłuższe luki (UTC): 2022-05-03 01:45, 5 świec; 2022-12-05 22:30, 4 świec; 2025-07-02 11:15, 3 świec
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,02; 2022 II: 1,34; 2022 III: 1,09; 2022 IV: 1,01; 2023 I: 0,99; 2023 II: 0,95; 2023 III: 1,09; 2023 IV: 1,01; 2024 I: 1,09; 2024 II: 1,00; 2024 III: 1,09; 2024 IV: 1,15; 2025 I: 1,04; 2025 II: 1,07; 2025 III: 1,19; 2025 IV: 1,20; 2026 I: 1,00; 2026 II: 1,01

## USD/JPY

**Dopuszczony do badania.**

- Ostrzeżenia: 1 luk
- Braki w latach: 2022: 0,00%, 2023: 0,00%, 2024: 0,00%, 2025: 0,02%, 2026: 0,00%
- Najdłuższe luki (UTC): 2025-04-08 02:45, 5 świec
- Zmienność zamknięć do średniego zasięgu świecy: 2022 I: 1,00; 2022 II: 1,30; 2022 III: 1,07; 2022 IV: 0,98; 2023 I: 0,96; 2023 II: 0,93; 2023 III: 1,10; 2023 IV: 0,98; 2024 I: 1,04; 2024 II: 0,98; 2024 III: 1,09; 2024 IV: 1,15; 2025 I: 1,00; 2025 II: 1,04; 2025 III: 1,17; 2025 IV: 1,18; 2026 I: 0,98; 2026 II: 0,99
