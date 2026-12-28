# PRZYKŁAD NA SZTUCZNYCH DANYCH: układ raportu 26 testów

> **To nie są wyniki rynku.** Ceny są wylosowane. Przewagę celowo dodano tylko do P2.

## Kontrola danych

| Rynek | Braki | Osobno: przy weekendzie | Luki > 2 h | Duplikaty | Błędne | H1 zgodne (próg) | Wynik |
|---|---|---|---|---|---|---|---|
| BTC/USDT | 0,00% | – | 0 | 0 | 0 | 100,00% (99,90%) | dopuszczony |
| ETH/USDT | 0,03% | – | 0 | 0 | 0 | 100,00% (99,90%) | dopuszczony |
| SOL/USDT | 0,01% | – | 0 | 0 | 0 | 100,00% (99,90%) | dopuszczony |
| BNB/USDT | 0,03% | – | 0 | 0 | 0 | 100,00% (99,90%) | dopuszczony |
| XRP/USDT | 0,02% | – | 0 | 0 | 0 | 100,00% (99,90%) | dopuszczony |
| EUR/USD | 0,01% | 0 | 0 | 0 | 0 | 100,00% (99,00%) | dopuszczony |
| GBP/USD | 0,01% | 0 | 0 | 0 | 0 | 100,00% (99,00%) | dopuszczony |
| USD/JPY | 0,00% | 0 | 0 | 0 | 0 | 100,00% (99,00%) | dopuszczony |

**Synchronizacja rynków:** zgodna.

### Świece przed i po filtracji

| Rynek | Interwał | Przed | Po | Usunięte | Poza okresem lub siatką | Rynek zamknięty | Błędna świeca | Duplikat identyczny | Duplikat sprzeczny |
|---|---|---|---|---|---|---|---|---|---|
| BTC/USDT | M15 | 157626 | 157626 | 0 | – | – | – | – | – |
| BTC/USDT | H1 | 39405 | 39405 | 0 | – | – | – | – | – |
| ETH/USDT | M15 | 157591 | 157591 | 0 | – | – | – | – | – |
| ETH/USDT | H1 | 39393 | 39393 | 0 | – | – | – | – | – |
| SOL/USDT | M15 | 157617 | 157617 | 0 | – | – | – | – | – |
| SOL/USDT | H1 | 39403 | 39403 | 0 | – | – | – | – | – |
| BNB/USDT | M15 | 157581 | 157581 | 0 | – | – | – | – | – |
| BNB/USDT | H1 | 39388 | 39388 | 0 | – | – | – | – | – |
| XRP/USDT | M15 | 157596 | 157596 | 0 | – | – | – | – | – |
| XRP/USDT | H1 | 39397 | 39397 | 0 | – | – | – | – | – |
| EUR/USD | M15 | 112516 | 112516 | 0 | – | – | – | – | – |
| EUR/USD | H1 | 28127 | 28127 | 0 | – | – | – | – | – |
| GBP/USD | M15 | 112512 | 112512 | 0 | – | – | – | – | – |
| GBP/USD | H1 | 28126 | 28126 | 0 | – | – | – | – | – |
| USD/JPY | M15 | 112519 | 112519 | 0 | – | – | – | – | – |
| USD/JPY | H1 | 28129 | 28129 | 0 | – | – | – | – | – |

## Tabela zbiorcza

| Nr | Test | Sygnały S / razem | Netto S, podst. (szac.) [95%] | p | Próg Holma | **Status** | *v3, tylko porównanie* |
|---|---|---|---|---|---|---|---|
| 1 | P1 BTC/USDT | 509 / 1176 | −0,309% [−0,707%; +0,087%] | 0,9941 | 0,0167 | **STRATA POTWIERDZONA** | *STRATA POTWIERDZONA* |
| 2 | P1 ETH/USDT | 503 / 1144 | −0,203% [−0,545%; +0,149%] | 0,9539 | 0,0071 | **STRATA POTWIERDZONA** | *STRATA POTWIERDZONA* |
| 3 | P1 SOL/USDT | 529 / 1151 | −0,395% [−1,196%; +0,405%] | 0,9664 | 0,0100 | **STRATA POTWIERDZONA** | *STRATA POTWIERDZONA* |
| 4 | P1 BNB/USDT | 501 / 1166 | −0,221% [−0,802%; +0,349%] | 0,9091 | 0,0056 | **STRATA POTWIERDZONA** | *STRATA POTWIERDZONA* |
| 5 | P1 XRP/USDT | 483 / 1128 | −0,260% [−1,071%; +0,573%] | 0,8283 | 0,0042 | **STRATA POTWIERDZONA** | *STRATA POTWIERDZONA* |
| 6 | P1 EUR/USD | 344 / 772 | −0,063% [−0,113%; −0,014%] | 0,9994 | 0,0500 | **STRATA POTWIERDZONA** | *STRATA POTWIERDZONA* |
| 7 | P1 GBP/USD | 339 / 743 | −0,071% [−0,131%; −0,017%] | 0,9985 | 0,0250 | **STRATA POTWIERDZONA** | *STRATA POTWIERDZONA* |
| 8 | P1 USD/JPY | 354 / 789 | −0,047% [−0,135%; +0,041%] | 0,9756 | 0,0125 | **STRATA POTWIERDZONA** | *STRATA POTWIERDZONA* |
| 9 | P2 EUR/USD Londyn | 349 / 773 | +0,088% [+0,041%; +0,133%] | <0,0001 | 0,0021 | **ZALICZONA** | *ZALICZONA* |
| 10 | P2 EUR/USD Nowy Jork | 363 / 830 | +0,099% [+0,055%; +0,144%] | 0,0001 | 0,0023 | **ZALICZONA** | *ZALICZONA* |
| 11 | P2 GBP/USD Londyn | 342 / 775 | +0,118% [+0,074%; +0,161%] | <0,0001 | 0,0022 | **ZALICZONA** | *ZALICZONA* |
| 12 | P2 GBP/USD Nowy Jork | 367 / 806 | +0,094% [+0,074%; +0,114%] | <0,0001 | 0,0019 | **ZALICZONA** | *ZALICZONA* |
| 13 | P2 USD/JPY Londyn | 348 / 783 | +0,113% [+0,076%; +0,147%] | <0,0001 | 0,0020 | **ZALICZONA** | *ZALICZONA* |
| 14 | P2 USD/JPY Nowy Jork | 370 / 827 | +0,099% [+0,017%; +0,180%] | 0,0011 | 0,0024 | **ZALICZONA** | *ZALICZONA* |
| 15 | P3 ETH/USDT | 207 / 446 | −0,254% [−0,542%; +0,044%] | 0,9578 | 0,0083 | **NIEZALICZONA** | *NIEZALICZONA* |
| 16 | P3 SOL/USDT | 193 / 426 | −0,066% [−0,591%; +0,546%] | 0,5365 | 0,0031 | **NIEZALICZONA** | *NIEZALICZONA* |
| 17 | P3 BNB/USDT | 210 / 458 | −0,400% [−1,115%; +0,324%] | 0,9315 | 0,0063 | **STRATA POTWIERDZONA** | *STRATA POTWIERDZONA* |
| 18 | P3 XRP/USDT | 185 / 429 | −0,216% [−0,873%; +0,466%] | 0,7325 | 0,0038 | **NIEZALICZONA** | *STRATA POTWIERDZONA* |
| 19 | P4 BTC/USDT | 228 / 507 | −0,218% [−1,891%; +1,416%] | 0,6731 | 0,0036 | **NIEZALICZONA** | *NIEZALICZONA* |
| 20 | P4 ETH/USDT | 202 / 498 | +0,483% [−1,910%; +3,053%] | 0,1969 | 0,0025 | **NIEZALICZONA** | *NIEZALICZONA* |
| 21 | P4 SOL/USDT | 231 / 511 | +0,301% [−2,506%; +3,164%] | 0,3389 | 0,0026 | **NIEZALICZONA** | *NIEZALICZONA* |
| 22 | P4 BNB/USDT | 249 / 531 | −0,685% [−2,261%; +0,759%] | 0,9078 | 0,0050 | **NIEZALICZONA** | *NIEZALICZONA* |
| 23 | P4 XRP/USDT | 222 / 493 | +0,044% [−1,524%; +1,513%] | 0,5308 | 0,0029 | **NIEZALICZONA** | *NIEZALICZONA* |
| 24 | P4 EUR/USD | 111 / 273 | −0,015% [−0,169%; +0,143%] | 0,6407 | 0,0033 | **NIEZALICZONA** | *NIEZALICZONA* |
| 25 | P4 GBP/USD | 118 / 270 | −0,010% [−0,249%; +0,221%] | 0,5285 | 0,0028 | **NIEZALICZONA** | *NIEZALICZONA* |
| 26 | P4 USD/JPY | 104 / 250 | −0,058% [−0,197%; +0,094%] | 0,8896 | 0,0045 | **NIEZALICZONA** | *NIEZALICZONA* |

Zaliczone: 6 z 26.

Status wyznacza zatwierdzona metoda E2, a w P3 także E1. Przedział 95% to w S i Razem najszerszy z trzech: kwartały, części po 4 miesiące, półrocza. A ma za mało półroczy, a B tylko kwartały, więc ich przedziały są mniej odporne na długie zależności. W typowych warunkach przedział S obejmuje prawdę w ok. 99% przypadków, więc jest ostrożny.

Koszty Forex i krypto to szacunki (szac.). Średniej grup nie liczymy.

## 1. P1 BTC/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 509 | 126 | −0,068% [−0,466%; +0,328%] | −0,309% [−0,707%; +0,087%] | −0,375% [−0,754%; −0,001%] | 48,3% [40–57] |
| A 2024 – VI 2025 | 408 | 0 | −0,036% [−0,400%; +0,353%] | −0,277% [−0,641%; +0,112%] | −0,329% [−0,702%; +0,066%] | 48,3% [43–54] |
| B VII 2025 – VI 2026 | 259 | 6 | −0,145% [−0,395%; +0,087%] | −0,386% [−0,636%; −0,154%] | −0,413% [−0,656%; −0,181%] | 47,5% [37–57] |
| Razem | 1176 | 132 | −0,074% [−0,244%; +0,093%] | −0,315% [−0,485%; −0,148%] | −0,367% [−0,545%; −0,195%] | 48,1% [45–51] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9941, próg Holma 0,0167 (miejsce 24 z 26); tygodni z sygnałem w S: 103
- Koszt graniczny −0,074% przy zakładanym +0,241% (szac.)
- Kupno: 611 sygnałów, netto −0,228%; sprzedaż: 565, netto −0,409%
- Profit factor 0,67, najdłuższa seria strat 12, największe obsunięcie sumy 391,6%
- Kwartały, netto: 2022 I: −0,15% (60); 2022 II: +0,03% (70); 2022 III: −0,37% (70); 2022 IV: −0,30% (62); 2023 I: −0,52% (64); 2023 II: −0,78% (62); 2023 III: +0,02% (64); 2023 IV: −0,44% (57); 2024 I: −0,57% (74); 2024 II: −0,70% (61); 2024 III: +0,01% (75); 2024 IV: −0,13% (64); 2025 I: +0,02% (73); 2025 II: −0,37% (61); 2025 III: −0,31% (64); 2025 IV: −0,46% (72); 2026 I: −0,24% (69); 2026 II: −0,56% (54)
- Przedział z samych kwartałów, S: [−0,540%; −0,096%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,483% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,309% [−0,534%; −0,084%], p 0,9962, status STRATA POTWIERDZONA*

## 2. P1 ETH/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 503 | 147 | +0,038% [−0,304%; +0,390%] | −0,203% [−0,545%; +0,149%] | −0,270% [−0,587%; +0,064%] | 50,1% [46–55] |
| A 2024 – VI 2025 | 373 | 10 | −0,007% [−0,205%; +0,193%] | −0,248% [−0,446%; −0,048%] | −0,335% [−0,475%; −0,201%] | 48,0% [44–53] |
| B VII 2025 – VI 2026 | 268 | 5 | −0,124% [−0,369%; +0,100%] | −0,365% [−0,610%; −0,141%] | −0,417% [−0,567%; −0,274%] | 46,6% [42–51] |
| Razem | 1144 | 162 | −0,015% [−0,159%; +0,138%] | −0,256% [−0,400%; −0,103%] | −0,325% [−0,445%; −0,195%] | 48,6% [46–51] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9539, próg Holma 0,0071 (miejsce 20 z 26); tygodni z sygnałem w S: 101
- Koszt graniczny −0,015% przy zakładanym +0,241% (szac.)
- Kupno: 589 sygnałów, netto −0,198%; sprzedaż: 555, netto −0,317%
- Profit factor 0,78, najdłuższa seria strat 9, największe obsunięcie sumy 300,3%
- Kwartały, netto: 2022 I: −0,40% (58); 2022 II: +0,15% (53); 2022 III: −0,17% (71); 2022 IV: −0,57% (65); 2023 I: −0,36% (64); 2023 II: −0,40% (65); 2023 III: −0,09% (64); 2023 IV: +0,26% (63); 2024 I: −0,33% (63); 2024 II: −0,28% (66); 2024 III: −0,35% (60); 2024 IV: −0,08% (66); 2025 I: −0,28% (63); 2025 II: −0,16% (55); 2025 III: −0,23% (70); 2025 IV: −0,54% (60); 2026 I: −0,27% (79); 2026 II: −0,47% (59)
- Przedział z samych kwartałów, S: [−0,431%; +0,041%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,513% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,203% [−0,467%; +0,061%], p 0,9346, status STRATA POTWIERDZONA*

## 3. P1 SOL/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 529 | 121 | −0,135% [−0,936%; +0,665%] | −0,395% [−1,196%; +0,405%] | −0,563% [−1,162%; +0,032%] | 47,8% [44–52] |
| A 2024 – VI 2025 | 373 | 11 | −0,112% [−0,895%; +0,658%] | −0,372% [−1,155%; +0,398%] | −0,399% [−1,242%; +0,409%] | 45,6% [37–55] |
| B VII 2025 – VI 2026 | 249 | 9 | −0,096% [−0,556%; +0,370%] | −0,356% [−0,816%; +0,110%] | −0,367% [−0,730%; −0,002%] | 49,0% [34–64] |
| Razem | 1151 | 141 | −0,119% [−0,408%; +0,187%] | −0,379% [−0,668%; −0,073%] | −0,468% [−0,737%; −0,188%] | 47,4% [44–51] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9664, próg Holma 0,0100 (miejsce 22 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny −0,119% przy zakładanym +0,260% (szac.)
- Kupno: 564 sygnałów, netto −0,357%; sprzedaż: 587, netto −0,400%
- Profit factor 0,77, najdłuższa seria strat 10, największe obsunięcie sumy 463,6%
- Kwartały, netto: 2022 I: −0,16% (59); 2022 II: −0,79% (73); 2022 III: −0,39% (70); 2022 IV: −0,37% (74); 2023 I: −1,24% (63); 2023 II: −0,68% (63); 2023 III: +0,15% (61); 2023 IV: +0,36% (66); 2024 I: −0,88% (56); 2024 II: −0,68% (62); 2024 III: −0,57% (66); 2024 IV: +0,09% (62); 2025 I: +0,43% (60); 2025 II: −0,62% (67); 2025 III: −0,35% (62); 2025 IV: −0,09% (62); 2026 I: −0,60% (62); 2026 II: −0,39% (63)
- Przedział z samych kwartałów, S: [−0,817%; +0,036%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,926% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,395% [−0,762%; −0,028%], p 0,9823, status STRATA POTWIERDZONA*

## 4. P1 BNB/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 501 | 145 | +0,039% [−0,542%; +0,609%] | −0,221% [−0,802%; +0,349%] | −0,314% [−0,894%; +0,262%] | 45,5% [36–55] |
| A 2024 – VI 2025 | 396 | 0 | −0,153% [−0,493%; +0,201%] | −0,413% [−0,753%; −0,059%] | −0,491% [−0,834%; −0,131%] | 49,2% [43–57] |
| B VII 2025 – VI 2026 | 269 | 34 | −0,047% [−0,275%; +0,169%] | −0,307% [−0,535%; −0,091%] | −0,367% [−0,629%; −0,119%] | 48,7% [45–53] |
| Razem | 1166 | 179 | −0,046% [−0,265%; +0,178%] | −0,306% [−0,525%; −0,082%] | −0,386% [−0,607%; −0,157%] | 47,5% [43–52] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9091, próg Holma 0,0056 (miejsce 18 z 26); tygodni z sygnałem w S: 103
- Koszt graniczny −0,046% przy zakładanym +0,260% (szac.)
- Kupno: 598 sygnałów, netto −0,210%; sprzedaż: 568, netto −0,407%
- Profit factor 0,73, najdłuższa seria strat 12, największe obsunięcie sumy 372,9%
- Kwartały, netto: 2022 I: −0,52% (62); 2022 II: −0,33% (54); 2022 III: −0,45% (62); 2022 IV: −0,67% (70); 2023 I: +0,36% (72); 2023 II: +0,09% (55); 2023 III: +0,38% (63); 2023 IV: −0,65% (63); 2024 I: −0,64% (70); 2024 II: −0,90% (65); 2024 III: −0,22% (59); 2024 IV: −0,16% (63); 2025 I: −0,35% (70); 2025 II: −0,19% (69); 2025 III: −0,12% (64); 2025 IV: −0,30% (69); 2026 I: −0,25% (68); 2026 II: −0,55% (68)
- Przedział z samych kwartałów, S: [−0,570%; +0,131%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,761% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,221% [−0,494%; +0,052%], p 0,9439, status STRATA POTWIERDZONA*

## 5. P1 XRP/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 483 | 137 | +0,030% [−0,781%; +0,863%] | −0,260% [−1,071%; +0,573%] | −0,351% [−1,108%; +0,415%] | 51,1% [38–66] |
| A 2024 – VI 2025 | 383 | 14 | +0,020% [−0,370%; +0,397%] | −0,270% [−0,660%; +0,107%] | −0,444% [−0,841%; −0,061%] | 48,0% [39–57] |
| B VII 2025 – VI 2026 | 262 | 8 | −0,113% [−0,299%; +0,079%] | −0,403% [−0,589%; −0,211%] | −0,336% [−0,483%; −0,182%] | 48,5% [38–59] |
| Razem | 1128 | 159 | −0,007% [−0,263%; +0,261%] | −0,297% [−0,553%; −0,029%] | −0,379% [−0,612%; −0,136%] | 49,5% [45–55] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,8283, próg Holma 0,0042 (miejsce 15 z 26); tygodni z sygnałem w S: 101
- Koszt graniczny −0,007% przy zakładanym +0,290% (szac.)
- Kupno: 595 sygnałów, netto −0,224%; sprzedaż: 533, netto −0,378%
- Profit factor 0,80, najdłuższa seria strat 11, największe obsunięcie sumy 369,7%
- Kwartały, netto: 2022 I: +0,22% (53); 2022 II: −0,23% (55); 2022 III: −0,31% (67); 2022 IV: −0,39% (68); 2023 I: −1,46% (62); 2023 II: −0,35% (59); 2023 III: +0,81% (64); 2023 IV: −0,33% (55); 2024 I: −0,14% (59); 2024 II: −0,96% (64); 2024 III: −0,13% (61); 2024 IV: −0,29% (65); 2025 I: +0,18% (68); 2025 II: −0,29% (66); 2025 III: −0,47% (62); 2025 IV: −0,52% (71); 2026 I: −0,24% (64); 2026 II: −0,37% (65)
- Przedział z samych kwartałów, S: [−0,824%; +0,329%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +1,252% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,260% [−0,615%; +0,095%], p 0,9256, status STRATA POTWIERDZONA*

## 6. P1 EUR/USD

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 344 | 70 | −0,051% [−0,102%; −0,002%] | −0,063% [−0,113%; −0,014%] | −0,075% [−0,122%; −0,030%] | 42,2% [27–57] |
| A 2024 – VI 2025 | 249 | 3 | −0,021% [−0,089%; +0,044%] | −0,035% [−0,103%; +0,030%] | −0,041% [−0,110%; +0,025%] | 42,6% [26–59] |
| B VII 2025 – VI 2026 | 179 | 4 | −0,126% [−0,148%; −0,103%] | −0,140% [−0,162%; −0,118%] | −0,135% [−0,162%; −0,105%] | 31,8% [11–52] |
| Razem | 772 | 77 | −0,059% [−0,098%; −0,018%] | −0,072% [−0,111%; −0,031%] | −0,078% [−0,114%; −0,040%] | 39,9% [31–49] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9994, próg Holma 0,0500 (miejsce 26 z 26); tygodni z sygnałem w S: 102
- Koszt graniczny −0,059% przy zakładanym +0,013% (szac.)
- Kupno: 379 sygnałów, netto −0,072%; sprzedaż: 393, netto −0,071%
- Profit factor 0,49, najdłuższa seria strat 13, największe obsunięcie sumy 55,6%
- Kwartały, netto: 2022 I: −0,05% (34); 2022 II: −0,07% (43); 2022 III: −0,09% (38); 2022 IV: −0,12% (46); 2023 I: −0,00% (45); 2023 II: −0,06% (49); 2023 III: −0,06% (37); 2023 IV: −0,05% (52); 2024 I: −0,01% (39); 2024 II: −0,04% (42); 2024 III: −0,00% (37); 2024 IV: +0,03% (44); 2025 I: −0,06% (49); 2025 II: −0,12% (38); 2025 III: −0,15% (45); 2025 IV: −0,12% (48); 2026 I: −0,15% (47); 2026 II: −0,13% (39)
- Przedział z samych kwartałów, S: [−0,092%; −0,035%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,061% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,063% [−0,086%; −0,040%], p 1,000, status STRATA POTWIERDZONA*

## 7. P1 GBP/USD

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 339 | 70 | −0,056% [−0,116%; −0,003%] | −0,071% [−0,131%; −0,017%] | −0,080% [−0,133%; −0,032%] | 37,8% [30–45] |
| A 2024 – VI 2025 | 226 | 7 | −0,108% [−0,186%; −0,023%] | −0,121% [−0,199%; −0,037%] | −0,119% [−0,189%; −0,044%] | 32,3% [22–43] |
| B VII 2025 – VI 2026 | 178 | 7 | −0,125% [−0,264%; +0,014%] | −0,139% [−0,277%; +0,000%] | −0,140% [−0,271%; −0,004%] | 36,5% [22–52] |
| Razem | 743 | 84 | −0,088% [−0,127%; −0,052%] | −0,102% [−0,141%; −0,066%] | −0,106% [−0,142%; −0,072%] | 35,8% [31–40] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9985, próg Holma 0,0250 (miejsce 25 z 26); tygodni z sygnałem w S: 99
- Koszt graniczny −0,088% przy zakładanym +0,014% (szac.)
- Kupno: 370 sygnałów, netto −0,090%; sprzedaż: 373, netto −0,114%
- Profit factor 0,44, najdłuższa seria strat 13, największe obsunięcie sumy 77,2%
- Kwartały, netto: 2022 I: −0,13% (33); 2022 II: −0,01% (47); 2022 III: −0,03% (48); 2022 IV: −0,10% (40); 2023 I: −0,04% (51); 2023 II: −0,06% (42); 2023 III: −0,13% (39); 2023 IV: −0,10% (39); 2024 I: +0,00% (32); 2024 II: −0,15% (40); 2024 III: −0,10% (40); 2024 IV: −0,18% (35); 2025 I: −0,13% (39); 2025 II: −0,15% (40); 2025 III: −0,16% (44); 2025 IV: −0,23% (41); 2026 I: −0,16% (48); 2026 II: −0,01% (45)
- Przedział z samych kwartałów, S: [−0,115%; −0,035%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,087% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,071% [−0,104%; −0,037%], p 1,000, status STRATA POTWIERDZONA*

## 8. P1 USD/JPY

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 354 | 71 | −0,033% [−0,121%; +0,055%] | −0,047% [−0,135%; +0,041%] | −0,061% [−0,164%; +0,042%] | 44,9% [32–58] |
| A 2024 – VI 2025 | 275 | 4 | −0,036% [−0,102%; +0,035%] | −0,051% [−0,117%; +0,020%] | −0,054% [−0,113%; +0,009%] | 44,0% [33–56] |
| B VII 2025 – VI 2026 | 160 | 1 | −0,084% [−0,181%; +0,015%] | −0,097% [−0,193%; +0,001%] | −0,105% [−0,218%; +0,007%] | 35,0% [27–44] |
| Razem | 789 | 76 | −0,044% [−0,084%; −0,009%] | −0,058% [−0,098%; −0,023%] | −0,067% [−0,109%; −0,030%] | 42,6% [36–48] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9756, próg Holma 0,0125 (miejsce 23 z 26); tygodni z sygnałem w S: 98
- Koszt graniczny −0,044% przy zakładanym +0,014% (szac.)
- Kupno: 403 sygnałów, netto −0,045%; sprzedaż: 386, netto −0,072%
- Profit factor 0,63, najdłuższa seria strat 11, największe obsunięcie sumy 46,2%
- Kwartały, netto: 2022 I: −0,08% (38); 2022 II: −0,07% (47); 2022 III: −0,03% (40); 2022 IV: −0,10% (52); 2023 I: −0,09% (43); 2023 II: −0,07% (46); 2023 III: −0,00% (38); 2023 IV: +0,07% (50); 2024 I: −0,11% (47); 2024 II: −0,02% (37); 2024 III: −0,10% (47); 2024 IV: −0,03% (45); 2025 I: −0,06% (46); 2025 II: +0,02% (53); 2025 III: −0,02% (42); 2025 IV: −0,13% (37); 2026 I: −0,17% (43); 2026 II: −0,06% (38)
- Przedział z samych kwartałów, S: [−0,094%; −0,000%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,101% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,047% [−0,080%; −0,013%], p 0,9967, status STRATA POTWIERDZONA*

## 9. P2 EUR/USD Londyn

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 349 | 0 | +0,100% [+0,054%; +0,146%] | +0,088% [+0,041%; +0,133%] | +0,069% [+0,015%; +0,122%] | 70,8% [62–79] |
| A 2024 – VI 2025 | 257 | 0 | +0,106% [+0,062%; +0,152%] | +0,093% [+0,048%; +0,139%] | +0,071% [+0,023%; +0,120%] | 70,0% [61–79] |
| B VII 2025 – VI 2026 | 167 | 1 | +0,137% [+0,066%; +0,210%] | +0,123% [+0,052%; +0,195%] | +0,106% [+0,022%; +0,191%] | 68,3% [59–78] |
| Razem | 773 | 1 | +0,110% [+0,090%; +0,131%] | +0,097% [+0,077%; +0,118%] | +0,077% [+0,055%; +0,101%] | 70,0% [67–74] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0021 (miejsce 3 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny +0,110% przy zakładanym +0,013% (szac.)
- Kupno: 389 sygnałów, netto +0,083%; sprzedaż: 384, netto +0,111%
- Profit factor 2,68, najdłuższa seria strat 5, największe obsunięcie sumy 2,6%
- Kwartały, netto: 2022 I: +0,12% (41); 2022 II: +0,09% (51); 2022 III: +0,12% (45); 2022 IV: +0,08% (46); 2023 I: +0,02% (45); 2023 II: +0,07% (40); 2023 III: +0,09% (39); 2023 IV: +0,11% (42); 2024 I: +0,14% (39); 2024 II: +0,13% (42); 2024 III: +0,07% (48); 2024 IV: +0,06% (46); 2025 I: +0,10% (40); 2025 II: +0,06% (42); 2025 III: +0,07% (45); 2025 IV: +0,17% (45); 2026 I: +0,10% (38); 2026 II: +0,14% (39)
- Przedział z samych kwartałów, S: [+0,062%; +0,114%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,056% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S +0,088% [+0,068%; +0,108%], p <0,0001, status ZALICZONA*

## 10. P2 EUR/USD Nowy Jork

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 363 | 0 | +0,111% [+0,067%; +0,156%] | +0,099% [+0,055%; +0,144%] | +0,085% [+0,036%; +0,133%] | 69,1% [65–73] |
| A 2024 – VI 2025 | 276 | 0 | +0,056% [+0,026%; +0,084%] | +0,043% [+0,012%; +0,071%] | +0,025% [+0,005%; +0,046%] | 63,0% [57–68] |
| B VII 2025 – VI 2026 | 191 | 0 | +0,128% [+0,095%; +0,158%] | +0,114% [+0,081%; +0,144%] | +0,088% [+0,044%; +0,132%] | 72,8% [54–91] |
| Razem | 830 | 0 | +0,097% [+0,067%; +0,126%] | +0,084% [+0,054%; +0,113%] | +0,066% [+0,036%; +0,094%] | 68,0% [63–73] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p 0,0001, próg Holma 0,0023 (miejsce 5 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny +0,097% przy zakładanym +0,013% (szac.)
- Kupno: 397 sygnałów, netto +0,082%; sprzedaż: 433, netto +0,085%
- Profit factor 2,18, najdłuższa seria strat 4, największe obsunięcie sumy 4,5%
- Kwartały, netto: 2022 I: +0,08% (49); 2022 II: +0,19% (47); 2022 III: +0,02% (42); 2022 IV: +0,13% (39); 2023 I: +0,08% (47); 2023 II: +0,05% (52); 2023 III: +0,15% (42); 2023 IV: +0,10% (45); 2024 I: +0,06% (47); 2024 II: +0,06% (43); 2024 III: +0,02% (48); 2024 IV: +0,02% (42); 2025 I: +0,04% (50); 2025 II: +0,05% (46); 2025 III: +0,10% (46); 2025 IV: +0,09% (43); 2026 I: +0,14% (51); 2026 II: +0,12% (51)
- Przedział z samych kwartałów, S: [+0,064%; +0,136%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,078% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S +0,099% [+0,071%; +0,126%], p <0,0001, status ZALICZONA*

## 11. P2 GBP/USD Londyn

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 342 | 1 | +0,132% [+0,089%; +0,176%] | +0,118% [+0,074%; +0,161%] | +0,091% [+0,043%; +0,139%] | 72,5% [64–81] |
| A 2024 – VI 2025 | 260 | 0 | +0,145% [+0,108%; +0,181%] | +0,132% [+0,095%; +0,168%] | +0,112% [+0,073%; +0,151%] | 72,3% [65–80] |
| B VII 2025 – VI 2026 | 173 | 1 | +0,127% [+0,062%; +0,190%] | +0,114% [+0,049%; +0,177%] | +0,097% [+0,033%; +0,158%] | 66,5% [51–82] |
| Razem | 775 | 2 | +0,135% [+0,116%; +0,155%] | +0,122% [+0,102%; +0,141%] | +0,100% [+0,079%; +0,120%] | 71,1% [67–76] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0022 (miejsce 4 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny +0,135% przy zakładanym +0,014% (szac.)
- Kupno: 406 sygnałów, netto +0,112%; sprzedaż: 369, netto +0,132%
- Profit factor 2,87, najdłuższa seria strat 9, największe obsunięcie sumy 4,2%
- Kwartały, netto: 2022 I: +0,09% (43); 2022 II: +0,12% (38); 2022 III: +0,18% (42); 2022 IV: +0,07% (48); 2023 I: +0,06% (40); 2023 II: +0,13% (44); 2023 III: +0,19% (41); 2023 IV: +0,12% (46); 2024 I: +0,15% (37); 2024 II: +0,14% (43); 2024 III: +0,05% (46); 2024 IV: +0,18% (52); 2025 I: +0,15% (39); 2025 II: +0,11% (43); 2025 III: +0,05% (42); 2025 IV: +0,19% (44); 2026 I: +0,14% (45); 2026 II: +0,07% (42)
- Przedział z samych kwartałów, S: [+0,080%; +0,157%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,083% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S +0,118% [+0,078%; +0,157%], p <0,0001, status ZALICZONA*

## 12. P2 GBP/USD Nowy Jork

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 367 | 0 | +0,108% [+0,087%; +0,129%] | +0,094% [+0,074%; +0,114%] | +0,070% [+0,046%; +0,094%] | 70,8% [65–77] |
| A 2024 – VI 2025 | 252 | 0 | +0,132% [+0,075%; +0,189%] | +0,118% [+0,061%; +0,177%] | +0,091% [+0,051%; +0,132%] | 71,4% [65–78] |
| B VII 2025 – VI 2026 | 187 | 1 | +0,202% [+0,092%; +0,312%] | +0,189% [+0,078%; +0,299%] | +0,157% [+0,058%; +0,253%] | 72,2% [61–84] |
| Razem | 806 | 1 | +0,137% [+0,104%; +0,169%] | +0,124% [+0,090%; +0,156%] | +0,097% [+0,068%; +0,125%] | 71,3% [68–75] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0019 (miejsce 1 z 26); tygodni z sygnałem w S: 103
- Koszt graniczny +0,137% przy zakładanym +0,014% (szac.)
- Kupno: 405 sygnałów, netto +0,117%; sprzedaż: 401, netto +0,130%
- Profit factor 2,57, najdłuższa seria strat 5, największe obsunięcie sumy 3,5%
- Kwartały, netto: 2022 I: +0,11% (48); 2022 II: +0,17% (46); 2022 III: +0,03% (48); 2022 IV: +0,10% (45); 2023 I: +0,11% (48); 2023 II: +0,06% (45); 2023 III: +0,08% (48); 2023 IV: +0,10% (39); 2024 I: +0,07% (38); 2024 II: +0,10% (44); 2024 III: +0,14% (45); 2024 IV: +0,14% (40); 2025 I: +0,13% (44); 2025 II: +0,13% (41); 2025 III: +0,26% (50); 2025 IV: +0,17% (49); 2026 I: +0,20% (38); 2026 II: +0,13% (50)
- Przedział z samych kwartałów, S: [+0,077%; +0,111%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,038% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S +0,094% [+0,060%; +0,127%], p <0,0001, status ZALICZONA*

## 13. P2 USD/JPY Londyn

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 348 | 0 | +0,127% [+0,090%; +0,161%] | +0,113% [+0,076%; +0,147%] | +0,094% [+0,055%; +0,131%] | 70,1% [63–77] |
| A 2024 – VI 2025 | 263 | 1 | +0,102% [+0,025%; +0,175%] | +0,087% [+0,011%; +0,160%] | +0,062% [−0,012%; +0,135%] | 66,5% [56–76] |
| B VII 2025 – VI 2026 | 172 | 0 | +0,151% [−0,002%; +0,312%] | +0,138% [−0,015%; +0,298%] | +0,129% [−0,036%; +0,300%] | 70,9% [60–83] |
| Razem | 783 | 1 | +0,124% [+0,099%; +0,151%] | +0,110% [+0,085%; +0,137%] | +0,091% [+0,062%; +0,121%] | 69,1% [66–73] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0020 (miejsce 2 z 26); tygodni z sygnałem w S: 103
- Koszt graniczny +0,124% przy zakładanym +0,014% (szac.)
- Kupno: 391 sygnałów, netto +0,095%; sprzedaż: 392, netto +0,125%
- Profit factor 2,58, najdłuższa seria strat 6, największe obsunięcie sumy 3,9%
- Kwartały, netto: 2022 I: +0,11% (45); 2022 II: +0,08% (49); 2022 III: +0,12% (38); 2022 IV: +0,15% (46); 2023 I: +0,14% (47); 2023 II: +0,12% (44); 2023 III: +0,10% (39); 2023 IV: +0,08% (40); 2024 I: +0,13% (46); 2024 II: +0,12% (38); 2024 III: +0,07% (46); 2024 IV: +0,14% (43); 2025 I: +0,10% (46); 2025 II: −0,03% (44); 2025 III: +0,27% (41); 2025 IV: +0,04% (52); 2026 I: +0,16% (39); 2026 II: +0,10% (40)
- Przedział z samych kwartałów, S: [+0,090%; +0,134%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,047% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S +0,113% [+0,085%; +0,142%], p <0,0001, status ZALICZONA*

## 14. P2 USD/JPY Nowy Jork

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 370 | 0 | +0,112% [+0,031%; +0,194%] | +0,099% [+0,017%; +0,180%] | +0,085% [+0,009%; +0,163%] | 67,8% [62–73] |
| A 2024 – VI 2025 | 267 | 0 | +0,082% [+0,025%; +0,138%] | +0,067% [+0,010%; +0,123%] | +0,041% [−0,028%; +0,108%] | 63,7% [52–75] |
| B VII 2025 – VI 2026 | 190 | 0 | +0,146% [+0,063%; +0,226%] | +0,133% [+0,050%; +0,213%] | +0,117% [+0,055%; +0,177%] | 67,9% [54–82] |
| Razem | 827 | 0 | +0,110% [+0,078%; +0,143%] | +0,096% [+0,063%; +0,129%] | +0,078% [+0,046%; +0,111%] | 66,5% [62–71] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p 0,0011, próg Holma 0,0024 (miejsce 6 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny +0,110% przy zakładanym +0,014% (szac.)
- Kupno: 420 sygnałów, netto +0,101%; sprzedaż: 407, netto +0,091%
- Profit factor 2,26, najdłuższa seria strat 6, największe obsunięcie sumy 2,2%
- Kwartały, netto: 2022 I: +0,11% (43); 2022 II: +0,23% (46); 2022 III: +0,09% (46); 2022 IV: +0,11% (51); 2023 I: +0,08% (49); 2023 II: +0,06% (45); 2023 III: +0,02% (48); 2023 IV: +0,10% (42); 2024 I: +0,09% (45); 2024 II: −0,00% (44); 2024 III: +0,10% (38); 2024 IV: +0,07% (47); 2025 I: +0,12% (45); 2025 II: +0,03% (48); 2025 III: +0,19% (47); 2025 IV: +0,14% (49); 2026 I: +0,13% (46); 2026 II: +0,07% (48)
- Przedział z samych kwartałów, S: [+0,049%; +0,149%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,109% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S +0,099% [+0,065%; +0,132%], p <0,0001, status ZALICZONA*

## 15. P3 ETH/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 207 | 2437 | −0,013% [−0,301%; +0,285%] | −0,254% [−0,542%; +0,044%] | −0,291% [−0,652%; +0,055%] | 45,9% [36–56] |
| A 2024 – VI 2025 | 137 | 969 | +0,316% [+0,049%; +0,569%] | +0,075% [−0,192%; +0,328%] | −0,042% [−0,276%; +0,245%] | 59,9% [50–68] |
| B VII 2025 – VI 2026 | 102 | 970 | +0,291% [+0,025%; +0,568%] | +0,050% [−0,216%; +0,327%] | −0,167% [−0,566%; +0,185%] | 48,0% [42–53] |
| Razem | 446 | 4376 | +0,157% [−0,003%; +0,352%] | −0,084% [−0,244%; +0,111%] | −0,186% [−0,339%; −0,017%] | 50,7% [44–57] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni tak, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**, K1–K3 **nie**
- p 0,9578, próg Holma 0,0083 (miejsce 21 z 26); tygodni z sygnałem w S: 87
- Koszt graniczny +0,157% przy zakładanym +0,241% (szac.)
- Kupno: 220 sygnałów, netto −0,108%; sprzedaż: 226, netto −0,061%
- Profit factor 0,89, najdłuższa seria strat 9, największe obsunięcie sumy 69,7%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,06% (24); 2022 II: −0,59% (29); 2022 III: −0,27% (23); 2022 IV: −0,20% (22); 2023 I: −0,99% (27); 2023 II: +0,19% (31); 2023 III: +0,15% (27); 2023 IV: −0,40% (24); 2024 I: +0,14% (19); 2024 II: −0,34% (28); 2024 III: +0,32% (27); 2024 IV: +0,19% (24); 2025 I: +0,15% (25); 2025 II: +0,01% (14); 2025 III: −0,25% (30); 2025 IV: +0,41% (27); 2026 I: +0,13% (24); 2026 II: −0,08% (21)
- S: K1 −0,163% p 0,9654; K2 b1 -0,018 p 0,6240; K3 (E1) p 0,4539
- A: K1 +0,237% p 0,0109; K2 b1 -0,034 p 0,7196; K3 (E1) p 0,0395
- B: K1 +0,130% p 0,1787; K2 b1 -0,053 p 0,8226; K3 (E1) p 0,1126
- Przedział z samych kwartałów, S: [−0,542%; +0,044%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,636% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,254% [−0,533%; +0,024%], p 0,9637, status NIEZALICZONA; K3 v3 w S: p 0,4905*

## 16. P3 SOL/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 193 | 484 | +0,194% [−0,331%; +0,806%] | −0,066% [−0,591%; +0,546%] | −0,085% [−0,563%; +0,468%] | 48,7% [39–59] |
| A 2024 – VI 2025 | 150 | 973 | +0,145% [−0,290%; +0,604%] | −0,115% [−0,550%; +0,344%] | +0,026% [−0,431%; +0,467%] | 53,3% [42–64] |
| B VII 2025 – VI 2026 | 83 | 969 | −0,312% [−0,929%; +0,221%] | −0,572% [−1,189%; −0,039%] | −0,423% [−0,824%; +0,010%] | 44,6% [38–51] |
| Razem | 426 | 2426 | +0,078% [−0,201%; +0,344%] | −0,182% [−0,461%; +0,084%] | −0,112% [−0,352%; +0,114%] | 49,5% [44–54] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**, K1–K3 **nie**
- p 0,5365, próg Holma 0,0031 (miejsce 11 z 26); tygodni z sygnałem w S: 82
- Koszt graniczny +0,078% przy zakładanym +0,260% (szac.)
- Kupno: 206 sygnałów, netto −0,209%; sprzedaż: 220, netto −0,156%
- Profit factor 0,85, najdłuższa seria strat 9, największe obsunięcie sumy 94,4%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: −0,91% (22); 2022 II: +0,31% (30); 2022 III: +0,07% (21); 2022 IV: +0,21% (21); 2023 I: −0,28% (26); 2023 II: −0,11% (29); 2023 III: −0,57% (25); 2023 IV: +0,89% (19); 2024 I: −0,29% (30); 2024 II: −0,08% (31); 2024 III: −0,69% (20); 2024 IV: +0,12% (29); 2025 I: +0,13% (19); 2025 II: +0,09% (21); 2025 III: −0,59% (24); 2025 IV: −0,95% (16); 2026 I: −0,69% (19); 2026 II: −0,21% (24)
- S: K1 −0,278% p 0,9143; K2 b1 -0,014 p 0,5662; K3 (E1) p 0,1560
- A: K1 +0,039% p 0,4178; K2 b1 -0,063 p 0,7715; K3 (E1) p 0,4302
- B: K1 −0,155% p 0,7183; K2 b1 -0,040 p 0,6701; K3 (E1) p 0,8657
- Przedział z samych kwartałów, S: [−0,591%; +0,546%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +1,234% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,066% [−0,484%; +0,351%], p 0,6236, status NIEZALICZONA; K3 v3 w S: p 0,2018*

## 17. P3 BNB/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 210 | 2430 | −0,140% [−0,855%; +0,584%] | −0,400% [−1,115%; +0,324%] | −0,467% [−1,110%; +0,182%] | 45,7% [29–62] |
| A 2024 – VI 2025 | 155 | 0 | +0,007% [−0,628%; +0,591%] | −0,253% [−0,888%; +0,331%] | −0,297% [−0,765%; +0,179%] | 51,0% [41–60] |
| B VII 2025 – VI 2026 | 93 | 3374 | −0,018% [−0,478%; +0,415%] | −0,278% [−0,738%; +0,155%] | −0,424% [−0,695%; −0,179%] | 50,5% [34–67] |
| Razem | 458 | 5804 | −0,066% [−0,302%; +0,170%] | −0,326% [−0,562%; −0,090%] | −0,401% [−0,614%; −0,188%] | 48,5% [43–55] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**, K1–K3 **nie**
- p 0,9315, próg Holma 0,0063 (miejsce 19 z 26); tygodni z sygnałem w S: 86
- Koszt graniczny −0,066% przy zakładanym +0,260% (szac.)
- Kupno: 207 sygnałów, netto −0,361%; sprzedaż: 251, netto −0,297%
- Profit factor 0,60, najdłuższa seria strat 16, największe obsunięcie sumy 149,4%
- Kwartały, netto: 2022 I: −0,73% (28); 2022 II: +0,26% (23); 2022 III: −0,46% (29); 2022 IV: +0,35% (26); 2023 I: −0,13% (22); 2023 II: −0,19% (28); 2023 III: −1,34% (24); 2023 IV: −0,84% (30); 2024 I: −0,54% (29); 2024 II: +0,06% (20); 2024 III: −0,36% (31); 2024 IV: −0,14% (22); 2025 I: +0,16% (30); 2025 II: −0,66% (23); 2025 III: −0,15% (26); 2025 IV: −0,44% (19); 2026 I: +0,05% (24); 2026 II: −0,61% (24)
- S: K1 −0,185% p 0,9797; K2 b1 0,025 p 0,2603; K3 (E1) p 0,7923
- A: K1 +0,006% p 0,4800; K2 b1 -0,011 p 0,5702; K3 (E1) p 0,5914
- B: K1 +0,055% p 0,2827; K2 b1 0,009 p 0,4564; K3 (E1) p 0,5489
- Przedział z samych kwartałów, S: [−0,925%; +0,157%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +1,174% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,400% [−0,704%; −0,097%], p 0,9949, status STRATA POTWIERDZONA; K3 v3 w S: p 0,8462*

## 18. P3 XRP/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 185 | 1942 | +0,074% [−0,583%; +0,756%] | −0,216% [−0,873%; +0,466%] | −0,341% [−0,741%; +0,205%] | 53,0% [43–65] |
| A 2024 – VI 2025 | 151 | 978 | −0,064% [−0,604%; +0,453%] | −0,354% [−0,894%; +0,163%] | −0,353% [−0,788%; +0,095%] | 51,7% [44–59] |
| B VII 2025 – VI 2026 | 93 | 970 | +0,083% [−0,444%; +0,604%] | −0,207% [−0,734%; +0,314%] | −0,357% [−1,101%; +0,337%] | 47,3% [39–55] |
| Razem | 429 | 3890 | +0,027% [−0,244%; +0,323%] | −0,263% [−0,534%; +0,033%] | −0,349% [−0,556%; −0,090%] | 51,3% [47–56] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**, K1–K3 **nie**
- p 0,7325, próg Holma 0,0038 (miejsce 14 z 26); tygodni z sygnałem w S: 81
- Koszt graniczny +0,027% przy zakładanym +0,290% (szac.)
- Kupno: 208 sygnałów, netto −0,176%; sprzedaż: 221, netto −0,345%
- Profit factor 0,75, najdłuższa seria strat 8, największe obsunięcie sumy 118,2%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: −0,99% (27); 2022 II: −0,49% (22); 2022 III: −0,48% (25); 2022 IV: +0,76% (22); 2023 I: −0,11% (20); 2023 II: −0,42% (26); 2023 III: −0,24% (27); 2023 IV: +0,78% (16); 2024 I: +0,14% (23); 2024 II: +0,05% (27); 2024 III: −0,89% (19); 2024 IV: −0,16% (28); 2025 I: −0,70% (27); 2025 II: −0,67% (27); 2025 III: −0,67% (22); 2025 IV: −0,29% (21); 2026 I: +0,12% (23); 2026 II: −0,05% (27)
- S: K1 −0,087% p 0,7750; K2 b1 0,089 p 0,0949; K3 (E1) p 0,2212
- A: K1 −0,086% p 0,7492; K2 b1 -0,110 p 0,9187; K3 (E1) p 0,6875
- B: K1 +0,156% p 0,1148; K2 b1 0,082 p 0,1198; K3 (E1) p 0,4732
- Przedział z samych kwartałów, S: [−0,665%; +0,377%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +1,131% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,216% [−0,568%; +0,135%], p 0,8878, status STRATA POTWIERDZONA; K3 v3 w S: p 0,3007*

## 19. P4 BTC/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 228 | 7 | +0,053% [−1,620%; +1,687%] | −0,218% [−1,891%; +1,416%] | −0,280% [−1,913%; +1,314%] | 46,5% [39–54] |
| A 2024 – VI 2025 | 174 | 0 | −0,175% [−1,160%; +0,796%] | −0,446% [−1,431%; +0,525%] | −0,491% [−1,466%; +0,479%] | 51,1% [40–62] |
| B VII 2025 – VI 2026 | 105 | 1 | +0,710% [−1,057%; +2,202%] | +0,439% [−1,328%; +1,931%] | +0,369% [−1,325%; +1,795%] | 52,4% [25–75] |
| Razem | 507 | 8 | +0,111% [−0,531%; +0,758%] | −0,160% [−0,802%; +0,487%] | −0,218% [−0,843%; +0,413%] | 49,3% [44–55] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,6731, próg Holma 0,0036 (miejsce 13 z 26); tygodni z sygnałem w S: 97
- Koszt graniczny +0,111% przy zakładanym +0,271% (szac.)
- Kupno: 242 sygnałów, netto +0,073%; sprzedaż: 265, netto −0,373%
- Profit factor 0,91, najdłuższa seria strat 9, największe obsunięcie sumy 170,0%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,51% (31); 2022 II: +0,15% (28); 2022 III: −0,61% (29); 2022 IV: −1,58% (28); 2023 I: −0,54% (28); 2023 II: +2,40% (28); 2023 III: −1,66% (31); 2023 IV: −0,33% (25); 2024 I: −0,64% (28); 2024 II: +0,98% (26); 2024 III: −2,18% (24); 2024 IV: −0,11% (36); 2025 I: −0,46% (29); 2025 II: −0,51% (31); 2025 III: +0,11% (28); 2025 IV: −0,70% (23); 2026 I: +1,74% (30); 2026 II: +0,29% (24)
- Przedział z samych kwartałów, S: [−1,321%; +0,885%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +2,395% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,218% [−0,951%; +0,514%], p 0,7222, status NIEZALICZONA*

## 20. P4 ETH/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 202 | 13 | +0,754% [−1,639%; +3,324%] | +0,483% [−1,910%; +3,053%] | +0,382% [−2,034%; +2,982%] | 52,0% [41–63] |
| A 2024 – VI 2025 | 174 | 2 | +0,010% [−1,302%; +1,341%] | −0,261% [−1,573%; +1,070%] | −0,326% [−1,569%; +0,946%] | 48,9% [39–58] |
| B VII 2025 – VI 2026 | 122 | 2 | +0,833% [−0,660%; +2,179%] | +0,562% [−0,931%; +1,908%] | +0,453% [−1,057%; +1,819%] | 47,5% [39–57] |
| Razem | 498 | 17 | +0,513% [−0,268%; +1,409%] | +0,242% [−0,539%; +1,138%] | +0,152% [−0,632%; +1,051%] | 49,8% [45–55] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 tak
- p 0,1969, próg Holma 0,0025 (miejsce 7 z 26); tygodni z sygnałem w S: 95
- Koszt graniczny +0,513% przy zakładanym +0,271% (szac.)
- Kupno: 243 sygnałów, netto +0,140%; sprzedaż: 255, netto +0,340%
- Profit factor 1,13, najdłuższa seria strat 6, największe obsunięcie sumy 93,7%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +1,96% (28); 2022 II: −0,26% (18); 2022 III: −0,86% (27); 2022 IV: −0,54% (29); 2023 I: +2,17% (22); 2023 II: +2,64% (26); 2023 III: −1,35% (23); 2023 IV: +0,03% (29); 2024 I: −0,08% (25); 2024 II: −0,01% (29); 2024 III: −0,39% (30); 2024 IV: −0,07% (33); 2025 I: −0,71% (31); 2025 II: −0,28% (26); 2025 III: +0,37% (34); 2025 IV: −0,75% (28); 2026 I: +1,53% (34); 2026 II: +0,97% (26)
- Przedział z samych kwartałów, S: [−0,794%; +1,784%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +2,799% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S +0,483% [−0,403%; +1,368%], p 0,1409, status NIEZALICZONA*

## 21. P4 SOL/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 231 | 5 | +0,591% [−2,216%; +3,454%] | +0,301% [−2,506%; +3,164%] | +0,245% [−2,497%; +3,055%] | 50,6% [41–59] |
| A 2024 – VI 2025 | 165 | 3 | +0,069% [−2,447%; +2,711%] | −0,221% [−2,737%; +2,421%] | −0,253% [−2,777%; +2,398%] | 49,1% [35–63] |
| B VII 2025 – VI 2026 | 115 | 1 | −0,248% [−3,232%; +2,656%] | −0,538% [−3,522%; +2,366%] | −0,664% [−3,427%; +2,030%] | 48,7% [38–60] |
| Razem | 511 | 9 | +0,234% [−0,990%; +1,491%] | −0,056% [−1,280%; +1,201%] | −0,120% [−1,313%; +1,111%] | 49,7% [44–55] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,3389, próg Holma 0,0026 (miejsce 8 z 26); tygodni z sygnałem w S: 100
- Koszt graniczny +0,234% przy zakładanym +0,290% (szac.)
- Kupno: 248 sygnałów, netto +0,813%; sprzedaż: 263, netto −0,876%
- Profit factor 0,98, najdłuższa seria strat 6, największe obsunięcie sumy 257,3%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +1,62% (29); 2022 II: +2,87% (27); 2022 III: +1,11% (35); 2022 IV: −1,22% (32); 2023 I: −3,21% (24); 2023 II: −1,04% (32); 2023 III: +1,26% (28); 2023 IV: +0,84% (24); 2024 I: +0,41% (23); 2024 II: +2,91% (32); 2024 III: −3,39% (31); 2024 IV: −0,48% (31); 2025 I: −1,19% (21); 2025 II: +0,23% (27); 2025 III: −0,88% (34); 2025 IV: −3,00% (26); 2026 I: +1,48% (28); 2026 II: +0,16% (27)
- Przedział z samych kwartałów, S: [−1,302%; +1,887%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +3,462% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S +0,301% [−0,864%; +1,466%], p 0,3047, status NIEZALICZONA*

## 22. P4 BNB/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 249 | 11 | −0,395% [−1,971%; +1,049%] | −0,685% [−2,261%; +0,759%] | −0,813% [−2,452%; +0,691%] | 47,8% [40–56] |
| A 2024 – VI 2025 | 181 | 0 | −0,120% [−1,327%; +1,118%] | −0,410% [−1,617%; +0,828%] | −0,510% [−1,687%; +0,698%] | 51,9% [43–61] |
| B VII 2025 – VI 2026 | 101 | 7 | +0,682% [−0,938%; +2,322%] | +0,392% [−1,228%; +2,032%] | +0,312% [−1,298%; +1,943%] | 56,4% [42–71] |
| Razem | 531 | 18 | −0,096% [−0,770%; +0,591%] | −0,386% [−1,060%; +0,301%] | −0,496% [−1,185%; +0,207%] | 50,8% [46–56] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9078, próg Holma 0,0050 (miejsce 17 z 26); tygodni z sygnałem w S: 101
- Koszt graniczny −0,096% przy zakładanym +0,290% (szac.)
- Kupno: 266 sygnałów, netto −0,247%; sprzedaż: 265, netto −0,527%
- Profit factor 0,83, najdłuższa seria strat 9, największe obsunięcie sumy 286,8%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: −0,81% (34); 2022 II: +0,93% (28); 2022 III: +0,17% (31); 2022 IV: −1,57% (34); 2023 I: −0,59% (37); 2023 II: +0,37% (31); 2023 III: −3,09% (24); 2023 IV: −1,22% (30); 2024 I: −0,67% (24); 2024 II: +0,71% (34); 2024 III: −0,83% (30); 2024 IV: −0,20% (30); 2025 I: −0,59% (29); 2025 II: −1,01% (34); 2025 III: −0,04% (20); 2025 IV: −0,46% (29); 2026 I: +1,27% (25); 2026 II: +0,82% (27)
- Przedział z samych kwartałów, S: [−1,919%; +0,446%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +2,568% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,685% [−1,428%; +0,057%], p 0,9650, status NIEZALICZONA*

## 23. P4 XRP/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 222 | 10 | +0,364% [−1,204%; +1,833%] | +0,044% [−1,524%; +1,513%] | −0,090% [−1,347%; +1,092%] | 50,9% [44–57] |
| A 2024 – VI 2025 | 169 | 3 | −0,321% [−2,615%; +1,785%] | −0,641% [−2,935%; +1,465%] | −0,731% [−2,972%; +1,323%] | 46,2% [32–59] |
| B VII 2025 – VI 2026 | 102 | 1 | +1,314% [−0,909%; +3,614%] | +0,994% [−1,229%; +3,294%] | +0,814% [−1,286%; +3,023%] | 58,8% [48–70] |
| Razem | 493 | 14 | +0,326% [−0,592%; +1,204%] | +0,006% [−0,912%; +0,884%] | −0,123% [−0,965%; +0,659%] | 50,9% [46–56] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,5308, próg Holma 0,0029 (miejsce 10 z 26); tygodni z sygnałem w S: 99
- Koszt graniczny +0,326% przy zakładanym +0,320% (szac.)
- Kupno: 240 sygnałów, netto +0,256%; sprzedaż: 253, netto −0,231%
- Profit factor 1,00, najdłuższa seria strat 10, największe obsunięcie sumy 213,0%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,17% (29); 2022 II: −0,05% (29); 2022 III: −0,40% (31); 2022 IV: +0,80% (29); 2023 I: +2,64% (27); 2023 II: −0,48% (29); 2023 III: −2,47% (20); 2023 IV: −0,44% (28); 2024 I: −0,53% (25); 2024 II: +2,06% (32); 2024 III: −3,58% (26); 2024 IV: −0,19% (34); 2025 I: −0,50% (25); 2025 II: −1,80% (27); 2025 III: +0,09% (24); 2025 IV: +0,15% (24); 2026 I: +0,83% (29); 2026 II: +2,87% (25)
- Przedział z samych kwartałów, S: [−1,243%; +1,161%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +2,610% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S +0,044% [−0,738%; +0,826%], p 0,4560, status NIEZALICZONA*

## 24. P4 EUR/USD

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 111 | 3 | +0,007% [−0,147%; +0,165%] | −0,015% [−0,169%; +0,143%] | −0,040% [−0,210%; +0,134%] | 61,3% [50–73] |
| A 2024 – VI 2025 | 92 | 0 | +0,015% [−0,145%; +0,176%] | −0,008% [−0,168%; +0,152%] | −0,042% [−0,199%; +0,116%] | 47,8% [36–60] |
| B VII 2025 – VI 2026 | 70 | 2 | −0,095% [−0,521%; +0,266%] | −0,119% [−0,546%; +0,243%] | −0,140% [−0,576%; +0,228%] | 45,7% [20–69] |
| Razem | 273 | 5 | −0,016% [−0,105%; +0,063%] | −0,039% [−0,128%; +0,040%] | −0,066% [−0,158%; +0,016%] | 52,7% [45–60] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,6407, próg Holma 0,0033 (miejsce 12 z 26); tygodni z sygnałem w S: 77
- Koszt graniczny −0,016% przy zakładanym +0,023% (szac.)
- Kupno: 133 sygnałów, netto −0,018%; sprzedaż: 140, netto −0,059%
- Profit factor 0,84, najdłuższa seria strat 8, największe obsunięcie sumy 12,6%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: −0,09% (11); 2022 II: −0,15% (16); 2022 III: +0,08% (11); 2022 IV: +0,12% (15); 2023 I: −0,08% (13); 2023 II: +0,11% (15); 2023 III: −0,04% (10); 2023 IV: −0,06% (20); 2024 I: −0,03% (20); 2024 II: −0,06% (17); 2024 III: −0,19% (11); 2024 IV: −0,01% (10); 2025 I: +0,03% (20); 2025 II: +0,18% (14); 2025 III: −0,04% (14); 2025 IV: −0,48% (13); 2026 I: +0,11% (18); 2026 II: −0,14% (25)
- Przedział z samych kwartałów, S: [−0,100%; +0,073%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,188% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,015% [−0,095%; +0,064%], p 0,6466, status NIEZALICZONA*

## 25. P4 GBP/USD

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 118 | 5 | +0,015% [−0,224%; +0,244%] | −0,010% [−0,249%; +0,221%] | −0,032% [−0,259%; +0,185%] | 48,3% [30–66] |
| A 2024 – VI 2025 | 88 | 0 | +0,104% [−0,025%; +0,238%] | +0,081% [−0,048%; +0,215%] | +0,054% [−0,060%; +0,175%] | 53,4% [39–70] |
| B VII 2025 – VI 2026 | 64 | 1 | +0,193% [−0,147%; +0,592%] | +0,169% [−0,171%; +0,569%] | +0,138% [−0,193%; +0,529%] | 62,5% [46–81] |
| Razem | 270 | 6 | +0,086% [−0,028%; +0,205%] | +0,062% [−0,052%; +0,181%] | +0,036% [−0,074%; +0,152%] | 53,3% [45–62] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p 0,5285, próg Holma 0,0028 (miejsce 9 z 26); tygodni z sygnałem w S: 79
- Koszt graniczny +0,086% przy zakładanym +0,024% (szac.)
- Kupno: 138 sygnałów, netto +0,111%; sprzedaż: 132, netto +0,011%
- Profit factor 1,28, najdłuższa seria strat 6, największe obsunięcie sumy 9,4%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,04% (12); 2022 II: −0,44% (16); 2022 III: +0,05% (13); 2022 IV: +0,01% (15); 2023 I: +0,11% (16); 2023 II: +0,05% (15); 2023 III: +0,09% (12); 2023 IV: +0,06% (19); 2024 I: +0,06% (11); 2024 II: +0,18% (16); 2024 III: +0,07% (14); 2024 IV: +0,06% (15); 2025 I: +0,00% (16); 2025 II: +0,11% (16); 2025 III: +0,27% (14); 2025 IV: +0,50% (12); 2026 I: −0,11% (19); 2026 II: +0,17% (19)
- Przedział z samych kwartałów, S: [−0,153%; +0,144%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,322% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,010% [−0,101%; +0,081%], p 0,5839, status NIEZALICZONA*

## 26. P4 USD/JPY

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 104 | 3 | −0,034% [−0,173%; +0,117%] | −0,058% [−0,197%; +0,094%] | −0,076% [−0,231%; +0,093%] | 45,2% [33–56] |
| A 2024 – VI 2025 | 84 | 1 | +0,133% [−0,151%; +0,410%] | +0,108% [−0,176%; +0,385%] | +0,080% [−0,201%; +0,354%] | 58,3% [45–71] |
| B VII 2025 – VI 2026 | 62 | 0 | −0,095% [−0,214%; −0,011%] | −0,118% [−0,237%; −0,034%] | −0,151% [−0,324%; −0,021%] | 48,4% [40–57] |
| Razem | 250 | 4 | +0,007% [−0,095%; +0,105%] | −0,017% [−0,119%; +0,081%] | −0,042% [−0,141%; +0,055%] | 50,4% [44–56] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni tak, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,8896, próg Holma 0,0045 (miejsce 16 z 26); tygodni z sygnałem w S: 71
- Koszt graniczny +0,007% przy zakładanym +0,024% (szac.)
- Kupno: 122 sygnałów, netto −0,057%; sprzedaż: 128, netto +0,021%
- Profit factor 0,94, najdłuższa seria strat 7, największe obsunięcie sumy 9,1%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,11% (12); 2022 II: +0,01% (14); 2022 III: −0,20% (16); 2022 IV: −0,12% (14); 2023 I: +0,09% (12); 2023 II: −0,16% (9); 2023 III: −0,05% (13); 2023 IV: −0,12% (14); 2024 I: +0,17% (13); 2024 II: +0,09% (13); 2024 III: +0,08% (12); 2024 IV: +0,09% (13); 2025 I: +0,08% (20); 2025 II: +0,14% (13); 2025 III: −0,35% (13); 2025 IV: +0,01% (14); 2026 I: −0,02% (23); 2026 II: −0,20% (12)
- Przedział z samych kwartałów, S: [−0,149%; +0,041%]
- **Czułość:** w S ten test wykryłby w ok. 70% prób dopiero przewagę ok. +0,206% na sygnał po kosztach. Mniejszą mógł przeoczyć.
- *Porównanie v3: netto S −0,058% [−0,200%; +0,084%], p 0,7900, status NIEZALICZONA*
