# Wyniki walidacji programu 26 testów

Wyłącznie sztuczne dane. Kryteria i parametry zamrożono w commicie `4bb855c` przed końcową symulacją (`docs/WALIDACJA_KRYTERIA.md`). Surowe liczby: `docs/walidacja-wyniki.json`. Powtórzenie: `node badania/walidacja/uruchom.js przedzialy|k3|calosc 0 1`.

## Kryteria
| Nr | Kryterium | Wynik | Ocena |
|---|---|---|---|
| C1 | E2k: pokrycie ≥ 95% | najniższe 95,9% (fazy 8 tygodni) | **spełnione** |
| C2 | E2k: fałszywe zaliczenie ≤ 0,25% / 0,38% | typowe do 0,15%; pamięć 10 tygodni 0,67%, fazy 8 tygodni 0,77%, strata u 1,5% sygnałów 0,82%, u 3% 0,46% | **niespełnione** w 4 z 21 |
| C3 | E2k: brak nadmiernej ostrożności | pokrycie typowe 98,6–99,5% zamiast ≤ 97,5%; czułość niższa do 23 punktów | **niespełnione** |
| C4 | E1: fałszywe odrzucenia ≤ 6,5% | 3,4–5,5% | **spełnione** |
| C5 | E1: bloki 1–14 dób różnią się ≤ 3 punkty | bez wyprzedzania do 1,0; przy wyprzedzaniu 25%: 3,7 | **niespełnione** w 1 z 17, dotyczy czułości, nie fałszywych alarmów |
| C6 | Cały program: Holm ≤ 6,4%, ZALICZONA ≤ 5% | do 4,9% i do 0,3% | **spełnione** |
| C7 | Żadnego zaliczenia przy za małej liczbie sygnałów | 0 | **spełnione** |
| C8 | Bardzo duża przewaga wykryta w ≥ 80% | v3: 22 z 22 testów P1, P2, P4. E2k: 19 z 22 (P4 na Forex 76–79%). P3: 0–1% | **niespełnione** |

### Dlaczego P3 nie przeszło C8
W zamrożonym scenariuszu moneta nadrabiała ruch BTC w jednej świecy. Holm był zdany w 88–100% prób (v3), ale wariant pesymistyczny wchodzi 15 minut później i przewagi już nie było. Zasady celowo odrzucają taką przewagę. Źle dobrany był więc scenariusz, a program zadziałał zgodnie z zasadami. Próba uzupełniająca, dodana po fakcie, rozkłada to samo wyprzedzanie na godzinę: v3 zalicza 38–71%, E2k 10–26%. **P3 pozostaje najmniej czułą hipotezą.**

## Odpowiedzi na pytania o E2
- **Czy da się osiągnąć 95% przy długich zależnościach?** Tak, do ok. 10 tygodni pamięci i faz po 8 tygodni. Przy fazach 13 tygodni jest 91,7%, przy 26 tygodniach 80,6%. Dwa lata zawierają wtedy tylko kilka niezależnych faz i żadna metoda nie nadrobi brakującej informacji.
- **Czy 26 bloków po 4 tygodnie wystarcza?** Nie. W typowych warunkach pokrycie jest bliskie 94–95%, ale przy długich zależnościach spada do 72–92%. Problemem jest długość bloku, a nie sama liczba bloków. Dłuższe bloki to z kolei mniejsza liczba, dlatego E2k używa małej liczby długich części i właściwego dla niej rozkładu t.
- **Czy metoda jest nadmiernie konserwatywna?** Tak. Najszerszy przedział obejmuje prawdę w ok. 99% typowych przypadków i jest szerszy od v3 o 25–67%. Sam przedział z kwartałów ma w typowych warunkach 95,2–96,5%.
- **Czy wybór jest ustalony z góry?** Tak: najszerszy z trzech zawsze, p zawsze z kwartałów. Pilnuje tego test kodu.

## Za mało sygnałów i zbyt szerokie przedziały
- 59 sygnałów w S albo 149 łącznie przy ogromnej przewadze: NIEWYSTARCZAJĄCE DANE, p = 1.
- Wysoka średnia przy dużym rozrzucie: NIEZALICZONA z dopiskiem, że brak dowodu nie jest dowodem braku.
- Jeden wielki zysk: brak zaliczenia.
- Duża przewaga P4, ale 35% danych (próba uzupełniająca, 200 zestawów): Forex ma ok. 35 sygnałów w S i zawsze dostaje NIEWYSTARCZAJĄCE DANE.
- **Słaby punkt v3:** 200 sygnałów skupionych w kilku dniach może zdać, bo zasady nie wymagają rozłożenia w czasie. E2k to odrzuca.

### Pokrycie przedziałów 95% (S, 104 tygodnie, 20 000 prób na wiersz)

| Sztuczne sygnały | v3 | Bloki 4 tyg. | Kwartały | **E2k** | Szerokość E2k do v3 | Fałszywe zaliczenie v3 | Fałszywe zaliczenie E2k | Czułość v3 | Czułość E2k |
|---|---|---|---|---|---|---|---|---|---|
| ***typowe*** | | | | | | | | | |
| niezależne, więcej sygnałów w burzliwych tygodniach | 94,4% | 93,7% | 95,2% | **98,6%** | 1,46× | 0,24% | 0,15% | 91% | 83% |
| niezależne, równa liczba sygnałów | 95,3% | 95,5% | 95,8% | **98,9%** | 1,62× | 0,07% | 0,09% | 90% | 67% |
| zależne w tygodniu | 93,5% | 93,7% | 95,4% | **98,7%** | 1,51× | 0,27% | 0,10% | 92% | 83% |
| bardzo grube ogony | 94,7% | 94,0% | 95,6% | **98,8%** | 1,47× | 0,16% | 0,12% | 91% | 84% |
| ok. 100 sygnałów | 95,4% | 95,4% | 96,1% | **99,0%** | 1,63× | 0,12% | 0,10% | 90% | 68% |
| ok. 60 sygnałów | 95,3% | 95,5% | 96,1% | **99,1%** | 1,67× | 0,07% | 0,07% | 89% | 67% |
| zmienność z pamięcią miesięcy | 94,3% | 92,6% | 95,8% | **99,1%** | 1,25× | 0,23% | 0,07% | 90% | 94% |
| w połowie okresu zmienność ×3 | 94,8% | 94,4% | 96,5% | **99,5%** | 1,52× | 0,17% | 0,03% | 90% | 82% |
| ***długa zależność*** | | | | | | | | | |
| pamięć ok. 1,5 tygodnia (0,5) | 86,7% | 91,5% | 95,1% | **98,7%** | 1,74× | 1,03% | 0,09% | 96% | 90% |
| pamięć ok. 3 tygodni (0,7) | 78,1% | 86,9% | 94,3% | **98,3%** | 2,00× | 3,09% | 0,15% | 98% | 92% |
| pamięć ok. 5 tygodni (0,8) | 71,2% | 82,2% | 92,5% | **98,0%** | 2,21× | 5,52% | 0,23% | 98% | 93% |
| pamięć ok. 10 tygodni (0,9) | 58,5% | 71,8% | 88,2% | **96,2%** | 2,53× | 10,86% | 0,67% | 99% | 95% |
| słabsza, ok. 10 tygodni (0,9) | 73,6% | 80,0% | 91,0% | **97,3%** | 2,03× | 4,64% | 0,35% | 98% | 94% |
| fazy ok. 4 tygodni | 75,6% | 84,7% | 93,1% | **98,0%** | 2,07× | 3,80% | 0,20% | 98% | 92% |
| fazy ok. 8 tygodni | 63,2% | 74,5% | 88,9% | **95,9%** | 2,40× | 8,50% | 0,77% | 99% | 95% |
| 25 sygnałów na tydzień, pamięć 0,5 | 85,2% | 91,2% | 95,2% | **98,7%** | 1,78× | 1,46% | 0,14% | 96% | 90% |
| ***rzadkie duże straty*** | | | | | | | | | |
| strata 3% sygnałów | 93,4% | 92,8% | 94,5% | **98,3%** | 1,46× | 1,24% | 0,46% | 87% | 80% |
| strata 1,5% sygnałów | 91,3% | 91,5% | 93,4% | **97,7%** | 1,48× | 2,25% | 0,82% | 86% | 79% |
| skośne straty, pamięć 0,3 | 91,7% | 92,8% | 95,3% | **98,6%** | 1,54× | 0,90% | 0,17% | 93% | 87% |
| strata 3% i pamięć 0,7 | 80,6% | 87,7% | 94,3% | **98,4%** | 1,94× | 3,27% | 0,21% | 97% | 90% |
| strata 1,5% i fazy 4 tygodni | 78,1% | 85,8% | 93,5% | **98,1%** | 2,00× | 4,51% | 0,24% | 97% | 91% |
| ***skrajne (tylko informacja)*** | | | | | | | | | |
| pamięć ok. 20 tygodni (0,95) | 47,7% | 59,4% | 78,7% | **92,3%** | 2,69× | 16,26% | 1,61% | 99% | 97% |
| fazy ok. 13 tygodni | 53,0% | 64,5% | 81,6% | **91,7%** | 2,54× | 13,92% | 1,97% | 99% | 97% |
| fazy ok. 26 tygodni | 39,5% | 49,2% | 66,6% | **80,6%** | 2,59× | 21,83% | 6,04% | 100% | 99% |
| strata 0,5% sygnałów | 85,1% | 85,6% | 88,9% | **95,1%** | 1,52× | 5,74% | 1,70% | 83% | 76% |

Fałszywe zaliczenie: próg pojedynczego testu 0,0019, cel 0,19%. Czułość: przewaga równa 4,5 błędu średniej.

### K3: odsetek odrzuceń przy p < 0,05 (2000 prób na wiersz, v3: 300)

| Scenariusz | Sygnały prawdziwe / v3 | v3 | 1 doba | 3 doby | **E1: 7 dób** | 14 dób | 28 dób | Przesunięcie | Znak tygodni | Naiwna |
|---|---|---|---|---|---|---|---|---|---|---|
| 0a tylko korelacja | 152 / 366 | 6,7% | 5,4% | 5,8% | **5,5%** | 5,2% | 4,2% | 5,5% | 5,3% | 5,5% |
| 0b własna zmienność BTC | 174 / 397 | 5,7% | 5,0% | 4,8% | **4,8%** | 4,5% | 3,8% | 4,8% | 4,8% | 4,8% |
| 0c moneta z odwrotem | 178 / 399 | 7,7% | 5,3% | 5,3% | **5,5%** | 5,1% | 4,7% | 5,4% | 5,0% | 5,8% |
| 0d moneta z kontynuacją | 176 / 396 | 3,0% | 3,6% | 3,5% | **3,4%** | 3,3% | 3,5% | 3,4% | 4,0% | 3,0% |
| 0e słabsza reakcja na duże ruchy | 413 / 661 | 5,7% | 3,5% | 3,6% | **3,6%** | 3,8% | 3,1% | 3,4% | 4,8% | 3,0% |
| 0f odwrót po dużych ruchach | 184 / 403 | 6,7% | 4,9% | 4,8% | **4,7%** | 4,9% | 4,7% | 5,5% | 5,1% | 5,3% |
| 0g BTC podnosi zmienność monety | 262 / 578 | 1,7% | 4,8% | 4,2% | **4,4%** | 4,4% | 3,6% | 4,6% | 4,5% | 4,7% |
| 0h zmienność GARCH z asymetrią | 89 / 253 | 6,3% | 5,0% | 5,4% | **4,8%** | 4,4% | 4,5% | 5,3% | 5,1% | 5,0% |
| 0i zmienna korelacja | 231 / 591 | 4,7% | 5,2% | 5,2% | **5,3%** | 5,3% | 4,8% | 5,3% | 5,6% | 5,4% |
| 0j zmienne fazy odwrotu i kontynuacji | 180 / 405 | 5,3% | 4,6% | 4,3% | **4,4%** | 4,3% | 4,0% | 4,7% | 4,8% | 4,7% |
| 0k wspólne skoki | 131 / 352 | 4,7% | 5,5% | 5,0% | **5,2%** | 5,0% | 4,7% | 5,0% | 5,5% | 5,4% |
| 0l zmienność z pamięcią miesięcy | 165 / 384 | 4,3% | 5,2% | 5,3% | **5,0%** | 4,5% | 4,0% | 4,8% | 5,2% | 5,0% |
| 0m własny momentum BTC | 177 / 397 | 8,0% | 5,1% | 5,3% | **5,2%** | 4,7% | 4,0% | 5,3% | 5,2% | 5,2% |
| 0n wszystko naraz | 247 / 651 | 3,7% | 4,6% | 4,4% | **4,8%** | 4,2% | 3,1% | 4,6% | 4,3% | 4,3% |
| 1a wyprzedzanie 5% | 176 / 399 | 6,0% | 8,5% | 8,2% | **8,1%** | 7,2% | 6,2% | 8,3% | 8,8% | 8,2% |
| 1b wyprzedzanie 12% | 180 / 396 | 13,3% | 15,6% | 15,2% | **14,9%** | 13,8% | 12,3% | 15,2% | 17,9% | 15,4% |
| 1c wyprzedzanie 25% | 202 / 425 | 28,3% | 37,9% | 37,4% | **36,1%** | 34,1% | 28,9% | 37,2% | 44,4% | 35,2% |

Scenariusze 0: BTC nie wyprzedza, cel 5%. Scenariusze 1: wyprzedza, im więcej, tym lepiej. Błąd: v3 ok. ±2,5 punktu, reszta ok. ±1 punkt.

### Wyniki dla każdego z 26 testów (cały program)

Bez przewagi: 3000 zestawów rynków, prawdziwy wynik netto = 0. Z przewagą: po 200 zestawów. Średnia przewaga = 0,3 rozrzutu wyniku ponad koszt, duża = 0,6. **P3: przewaga rozłożona na godzinę, 70% i 100% ruchu BTC, próba uzupełniająca.**

| Nr | Test | Sygnały S | Fałszywe p<0,05 v3 / E2k | Pokrycie S v3 / E2k | Średnia przewaga: ZALICZONA v3 / E2k | Duża: ZALICZONA v3 / E2k |
|---|---|---|---|---|---|---|
| 1 | P1 BTC/USDT | 501 | 4,8% / 4,8% | 95,6% / 99,0% | 100% / 90% | 100% / 100% |
| 2 | P1 ETH/USDT | 506 | 5,8% / 5,0% | 94,5% / 98,8% | 100% / 86% | 100% / 100% |
| 3 | P1 SOL/USDT | 506 | 5,8% / 5,0% | 94,2% / 98,5% | 100% / 90% | 100% / 100% |
| 4 | P1 BNB/USDT | 506 | 5,1% / 4,7% | 95,5% / 98,6% | 100% / 90% | 100% / 100% |
| 5 | P1 XRP/USDT | 505 | 5,3% / 5,3% | 95,6% / 98,6% | 100% / 92% | 100% / 100% |
| 6 | P1 EUR/USD | 280 | 5,1% / 4,8% | 94,9% / 98,8% | 98% / 69% | 100% / 100% |
| 7 | P1 GBP/USD | 280 | 5,4% / 5,2% | 94,7% / 98,9% | 94% / 64% | 100% / 100% |
| 8 | P1 USD/JPY | 279 | 4,6% / 4,6% | 95,0% / 98,6% | 98% / 71% | 100% / 100% |
| 9 | P2 EUR/USD Londyn | 331 | 5,5% / 5,4% | 95,1% / 98,9% | 100% / 84% | 100% / 100% |
| 10 | P2 EUR/USD Nowy Jork | 357 | 4,7% / 4,9% | 95,6% / 99,1% | 96% / 77% | 100% / 100% |
| 11 | P2 GBP/USD Londyn | 331 | 5,4% / 5,2% | 94,7% / 98,5% | 100% / 85% | 100% / 100% |
| 12 | P2 GBP/USD Nowy Jork | 357 | 4,7% / 4,5% | 95,1% / 98,5% | 96% / 74% | 100% / 100% |
| 13 | P2 USD/JPY Londyn | 329 | 4,5% / 4,3% | 94,8% / 98,4% | 98% / 82% | 100% / 100% |
| 14 | P2 USD/JPY Nowy Jork | 355 | 4,9% / 4,7% | 95,3% / 98,9% | 99% / 74% | 100% / 100% |
| 15 | P3 ETH/USDT | 178 | 4,7% / 4,6% | 95,5% / 99,0% | 24% / 6% | 65% / 24% |
| 16 | P3 SOL/USDT | 178 | 4,5% / 4,0% | 95,6% / 98,8% | 12% / 2% | 38% / 10% |
| 17 | P3 BNB/USDT | 178 | 5,2% / 4,8% | 94,9% / 98,6% | 26% / 8% | 71% / 26% |
| 18 | P3 XRP/USDT | 178 | 5,1% / 4,7% | 94,9% / 98,8% | 8% / 2% | 46% / 16% |
| 19 | P4 BTC/USDT | 216 | 5,0% / 4,9% | 95,0% / 99,1% | 82% / 42% | 100% / 98% |
| 20 | P4 ETH/USDT | 216 | 5,1% / 4,7% | 94,8% / 98,6% | 84% / 45% | 100% / 98% |
| 21 | P4 SOL/USDT | 217 | 5,0% / 4,4% | 95,4% / 99,0% | 86% / 44% | 100% / 97% |
| 22 | P4 BNB/USDT | 216 | 5,3% / 4,2% | 95,0% / 99,0% | 83% / 44% | 100% / 98% |
| 23 | P4 XRP/USDT | 217 | 4,7% / 4,8% | 95,3% / 98,8% | 82% / 42% | 100% / 98% |
| 24 | P4 EUR/USD | 95 | 5,2% / 4,7% | 94,7% / 98,4% | 32% / 14% | 99% / 79% |
| 25 | P4 GBP/USD | 95 | 4,9% / 4,7% | 95,5% / 99,0% | 44% / 16% | 100% / 76% |
| 26 | P4 USD/JPY | 95 | 5,0% / 4,2% | 94,8% / 99,0% | 34% / 13% | 100% / 76% |

### Cały program: jakiekolwiek fałszywe zaliczenie wśród 26 testów

| Sztuczny rynek (1000 zestawów) | Holm w S: v3 / E2k | **Status ZALICZONA: v3 / E2k** | Przy prawdziwych kosztach, ZALICZONA |
|---|---|---|---|
| zwykły | 4,9% / 3,4% | **0,1% / 0,0%** | 0,0% / 0,0% |
| zmienność z pamięcią miesięcy | 3,8% / 2,0% | **0,3% / 0,2%** | 0,0% / 0,0% |
| wspólne skoki | 4,3% / 2,8% | **0,2% / 0,1%** | 0,0% / 0,0% |

## Poprawność programu
- Sygnały wszystkich 26 testów są identyczne z drugą wersją reguł, napisaną osobno w Pythonie (`tests/referencja26.py`): 15 839 sygnałów, 0 różnic. P3 porównano dla całego okresu B i pierwszych 60 dni S i A.
- Zmiana późniejszych świec nie zmienia wcześniejszych sygnałów.
- E3 działa we wszystkich 26 testach i trzech okresach.

## Ograniczenia
1. Sztuczne rynki są prostsze od prawdziwych. Dobry wynik tutaj nie zapowiada przewagi na rynku.
2. Zależności dłuższe niż ok. 10 tygodni nadal psują przedziały.
3. Straty rzadsze niż raz na kilkadziesiąt sygnałów mogą nie wystąpić w próbie, a wtedy każda metoda jest zbyt optymistyczna.
4. Mała przewaga (0,15 rozrzutu) jest wykrywana rzadko: P1 i P2 w 25–52% (v3) lub 10–25% (E2k), P4 w 3–13% lub 2–6%.
5. Najsłabiej wykrywane są P3 oraz P4 na Forex (ok. 95 sygnałów w S).
6. K3 według v3 sprawdzono na 300 próbach na scenariusz, więc z błędem ok. ±2,5 punktu.
7. Obie wersje reguł napisał ten sam autor. Wspólne złe odczytanie zasad jest możliwe, dlatego odczytania spisano w `WALIDACJA_KRYTERIA.md`.
8. Nie ma jeszcze programu pobierającego M15 pięciu kryptowalut od 2022 roku. Program badawczy czyta gotowy plik.
9. Po luce w danych P3 milczy 5 dób; przy wielu lukach liczba sygnałów spadnie.
