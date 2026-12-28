# PRZYKŁAD NA SZTUCZNYCH DANYCH: układ raportu 26 testów

> **To nie są wyniki rynku.** Ceny są wylosowane. Przewagę celowo dodano tylko do P2. K3 liczone 1000 razy zamiast 10 000.

## Kontrola danych

| Rynek | Braki | Luki > 2 h | Duplikaty | Błędne | H1 zgodne | Wynik |
|---|---|---|---|---|---|---|
| BTC/USDT | 0,00% | 0 | 0 | 0 | 100,00% | dopuszczony |
| ETH/USDT | 0,03% | 0 | 0 | 0 | 100,00% | dopuszczony |
| SOL/USDT | 0,01% | 0 | 0 | 0 | 100,00% | dopuszczony |
| BNB/USDT | 0,03% | 0 | 0 | 0 | 100,00% | dopuszczony |
| XRP/USDT | 0,02% | 0 | 0 | 0 | 100,00% | dopuszczony |
| EUR/USD | 0,01% | 0 | 0 | 0 | 100,00% | dopuszczony |
| GBP/USD | 0,01% | 0 | 0 | 0 | 100,00% | dopuszczony |
| USD/JPY | 0,00% | 0 | 0 | 0 | 100,00% | dopuszczony |

## Tabela zbiorcza

| Nr | Test | Sygnały S / razem | Netto S, podst. (szac.) [95%] | p | Próg Holma | Status |
|---|---|---|---|---|---|---|
| 1 | P1 BTC/USDT | 509 / 1176 | −0,309% [−0,534%; −0,084%] | 0,9962 | 0,0125 | **STRATA POTWIERDZONA** |
| 2 | P1 ETH/USDT | 503 / 1144 | −0,203% [−0,467%; +0,061%] | 0,9346 | 0,0050 | **STRATA POTWIERDZONA** |
| 3 | P1 SOL/USDT | 529 / 1151 | −0,395% [−0,762%; −0,028%] | 0,9823 | 0,0083 | **STRATA POTWIERDZONA** |
| 4 | P1 BNB/USDT | 501 / 1166 | −0,221% [−0,494%; +0,052%] | 0,9439 | 0,0056 | **STRATA POTWIERDZONA** |
| 5 | P1 XRP/USDT | 483 / 1128 | −0,260% [−0,615%; +0,095%] | 0,9256 | 0,0045 | **STRATA POTWIERDZONA** |
| 6 | P1 EUR/USD | 344 / 772 | −0,063% [−0,086%; −0,040%] | 1,000 | 0,0500 | **STRATA POTWIERDZONA** |
| 7 | P1 GBP/USD | 339 / 743 | −0,071% [−0,104%; −0,037%] | 1,000 | 0,0250 | **STRATA POTWIERDZONA** |
| 8 | P1 USD/JPY | 354 / 789 | −0,047% [−0,080%; −0,013%] | 0,9967 | 0,0167 | **STRATA POTWIERDZONA** |
| 9 | P2 EUR/USD Londyn | 349 / 773 | +0,088% [+0,068%; +0,108%] | <0,0001 | 0,0019 | **ZALICZONA** |
| 10 | P2 EUR/USD Nowy Jork | 363 / 830 | +0,099% [+0,071%; +0,126%] | <0,0001 | 0,0021 | **ZALICZONA** |
| 11 | P2 GBP/USD Londyn | 342 / 775 | +0,118% [+0,078%; +0,157%] | <0,0001 | 0,0022 | **ZALICZONA** |
| 12 | P2 GBP/USD Nowy Jork | 367 / 806 | +0,094% [+0,060%; +0,127%] | <0,0001 | 0,0024 | **ZALICZONA** |
| 13 | P2 USD/JPY Londyn | 348 / 783 | +0,113% [+0,085%; +0,142%] | <0,0001 | 0,0020 | **ZALICZONA** |
| 14 | P2 USD/JPY Nowy Jork | 370 / 827 | +0,099% [+0,065%; +0,132%] | <0,0001 | 0,0023 | **ZALICZONA** |
| 15 | P3 ETH/USDT | 207 / 446 | −0,254% [−0,533%; +0,024%] | 0,9637 | 0,0063 | **NIEZALICZONA** |
| 16 | P3 SOL/USDT | 193 / 426 | −0,066% [−0,484%; +0,351%] | 0,6236 | 0,0031 | **NIEZALICZONA** |
| 17 | P3 BNB/USDT | 210 / 458 | −0,400% [−0,704%; −0,097%] | 0,9949 | 0,0100 | **STRATA POTWIERDZONA** |
| 18 | P3 XRP/USDT | 185 / 429 | −0,216% [−0,568%; +0,135%] | 0,8878 | 0,0042 | **STRATA POTWIERDZONA** |
| 19 | P4 BTC/USDT | 228 / 507 | −0,218% [−0,951%; +0,514%] | 0,7222 | 0,0036 | **NIEZALICZONA** |
| 20 | P4 ETH/USDT | 202 / 498 | +0,483% [−0,403%; +1,368%] | 0,1409 | 0,0025 | **NIEZALICZONA** |
| 21 | P4 SOL/USDT | 231 / 511 | +0,301% [−0,864%; +1,466%] | 0,3047 | 0,0026 | **NIEZALICZONA** |
| 22 | P4 BNB/USDT | 249 / 531 | −0,685% [−1,428%; +0,057%] | 0,9650 | 0,0071 | **NIEZALICZONA** |
| 23 | P4 XRP/USDT | 222 / 493 | +0,044% [−0,738%; +0,826%] | 0,4560 | 0,0028 | **NIEZALICZONA** |
| 24 | P4 EUR/USD | 111 / 273 | −0,015% [−0,095%; +0,064%] | 0,6466 | 0,0033 | **NIEZALICZONA** |
| 25 | P4 GBP/USD | 118 / 270 | −0,010% [−0,101%; +0,081%] | 0,5839 | 0,0029 | **NIEZALICZONA** |
| 26 | P4 USD/JPY | 104 / 250 | −0,058% [−0,200%; +0,084%] | 0,7900 | 0,0038 | **NIEZALICZONA** |

Zaliczone: 6 z 26.

Koszty Forex i krypto to szacunki (szac.). Średniej grup nie liczymy.

## 1. P1 BTC/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 509 | 126 | −0,068% [−0,293%; +0,157%] | −0,309% [−0,534%; −0,084%] | −0,375% [−0,596%; −0,153%] | 48,3% [44–53] |
| A 2024 – VI 2025 | 408 | 0 | −0,036% [−0,252%; +0,181%] | −0,277% [−0,493%; −0,060%] | −0,329% [−0,544%; −0,114%] | 48,3% [43–53] |
| B VII 2025 – VI 2026 | 259 | 6 | −0,145% [−0,465%; +0,175%] | −0,386% [−0,706%; −0,066%] | −0,413% [−0,703%; −0,122%] | 47,5% [42–53] |
| Razem | 1176 | 132 | −0,074% [−0,214%; +0,066%] | −0,315% [−0,455%; −0,175%] | −0,367% [−0,502%; −0,232%] | 48,1% [45–51] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9962, próg Holma 0,0125 (miejsce 23 z 26); tygodni z sygnałem w S: 103
- Koszt graniczny −0,074% przy zakładanym +0,241% (szac.)
- Kupno: 611 sygnałów, netto −0,228%; sprzedaż: 565, netto −0,409%
- Profit factor 0,67, najdłuższa seria strat 12, największe obsunięcie sumy 391,6%
- Kwartały, netto: 2022 I: −0,15% (60); 2022 II: +0,03% (70); 2022 III: −0,37% (70); 2022 IV: −0,30% (62); 2023 I: −0,52% (64); 2023 II: −0,78% (62); 2023 III: +0,02% (64); 2023 IV: −0,44% (57); 2024 I: −0,57% (74); 2024 II: −0,70% (61); 2024 III: +0,01% (75); 2024 IV: −0,13% (64); 2025 I: +0,02% (73); 2025 II: −0,37% (61); 2025 III: −0,31% (64); 2025 IV: −0,46% (72); 2026 I: −0,24% (69); 2026 II: −0,56% (54)
- *Metoda eksperymentalna E2k: netto S −0,309% [−0,707%; +0,087%], p 0,9941, status STRATA POTWIERDZONA*

## 2. P1 ETH/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 503 | 147 | +0,038% [−0,226%; +0,302%] | −0,203% [−0,467%; +0,061%] | −0,270% [−0,523%; −0,016%] | 50,1% [46–54] |
| A 2024 – VI 2025 | 373 | 10 | −0,007% [−0,253%; +0,238%] | −0,248% [−0,494%; −0,003%] | −0,335% [−0,554%; −0,115%] | 48,0% [43–53] |
| B VII 2025 – VI 2026 | 268 | 5 | −0,124% [−0,432%; +0,185%] | −0,365% [−0,673%; −0,056%] | −0,417% [−0,743%; −0,091%] | 46,6% [41–52] |
| Razem | 1144 | 162 | −0,015% [−0,171%; +0,142%] | −0,256% [−0,412%; −0,099%] | −0,325% [−0,476%; −0,175%] | 48,6% [46–51] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9346, próg Holma 0,0050 (miejsce 17 z 26); tygodni z sygnałem w S: 101
- Koszt graniczny −0,015% przy zakładanym +0,241% (szac.)
- Kupno: 589 sygnałów, netto −0,198%; sprzedaż: 555, netto −0,317%
- Profit factor 0,78, najdłuższa seria strat 9, największe obsunięcie sumy 300,3%
- Kwartały, netto: 2022 I: −0,40% (58); 2022 II: +0,15% (53); 2022 III: −0,17% (71); 2022 IV: −0,57% (65); 2023 I: −0,36% (64); 2023 II: −0,40% (65); 2023 III: −0,09% (64); 2023 IV: +0,26% (63); 2024 I: −0,33% (63); 2024 II: −0,28% (66); 2024 III: −0,35% (60); 2024 IV: −0,08% (66); 2025 I: −0,28% (63); 2025 II: −0,16% (55); 2025 III: −0,23% (70); 2025 IV: −0,54% (60); 2026 I: −0,27% (79); 2026 II: −0,47% (59)
- *Metoda eksperymentalna E2k: netto S −0,203% [−0,545%; +0,149%], p 0,9539, status STRATA POTWIERDZONA*

## 3. P1 SOL/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 529 | 121 | −0,135% [−0,502%; +0,232%] | −0,395% [−0,762%; −0,028%] | −0,563% [−0,925%; −0,201%] | 47,8% [44–52] |
| A 2024 – VI 2025 | 373 | 11 | −0,112% [−0,564%; +0,340%] | −0,372% [−0,824%; +0,080%] | −0,399% [−0,842%; +0,044%] | 45,6% [40–51] |
| B VII 2025 – VI 2026 | 249 | 9 | −0,096% [−0,540%; +0,349%] | −0,356% [−0,800%; +0,089%] | −0,367% [−0,814%; +0,080%] | 49,0% [43–55] |
| Razem | 1151 | 141 | −0,119% [−0,359%; +0,121%] | −0,379% [−0,619%; −0,139%] | −0,468% [−0,705%; −0,230%] | 47,4% [44–50] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9823, próg Holma 0,0083 (miejsce 21 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny −0,119% przy zakładanym +0,260% (szac.)
- Kupno: 564 sygnałów, netto −0,357%; sprzedaż: 587, netto −0,400%
- Profit factor 0,77, najdłuższa seria strat 10, największe obsunięcie sumy 463,6%
- Kwartały, netto: 2022 I: −0,16% (59); 2022 II: −0,79% (73); 2022 III: −0,39% (70); 2022 IV: −0,37% (74); 2023 I: −1,24% (63); 2023 II: −0,68% (63); 2023 III: +0,15% (61); 2023 IV: +0,36% (66); 2024 I: −0,88% (56); 2024 II: −0,68% (62); 2024 III: −0,57% (66); 2024 IV: +0,09% (62); 2025 I: +0,43% (60); 2025 II: −0,62% (67); 2025 III: −0,35% (62); 2025 IV: −0,09% (62); 2026 I: −0,60% (62); 2026 II: −0,39% (63)
- *Metoda eksperymentalna E2k: netto S −0,395% [−1,196%; +0,405%], p 0,9664, status STRATA POTWIERDZONA*

## 4. P1 BNB/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 501 | 145 | +0,039% [−0,234%; +0,312%] | −0,221% [−0,494%; +0,052%] | −0,314% [−0,583%; −0,045%] | 45,5% [40–51] |
| A 2024 – VI 2025 | 396 | 0 | −0,153% [−0,402%; +0,095%] | −0,413% [−0,662%; −0,165%] | −0,491% [−0,743%; −0,238%] | 49,2% [44–55] |
| B VII 2025 – VI 2026 | 269 | 34 | −0,047% [−0,368%; +0,273%] | −0,307% [−0,628%; +0,013%] | −0,367% [−0,648%; −0,086%] | 48,7% [42–55] |
| Razem | 1166 | 179 | −0,046% [−0,206%; +0,114%] | −0,306% [−0,466%; −0,146%] | −0,386% [−0,542%; −0,231%] | 47,5% [44–51] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9439, próg Holma 0,0056 (miejsce 18 z 26); tygodni z sygnałem w S: 103
- Koszt graniczny −0,046% przy zakładanym +0,260% (szac.)
- Kupno: 598 sygnałów, netto −0,210%; sprzedaż: 568, netto −0,407%
- Profit factor 0,73, najdłuższa seria strat 12, największe obsunięcie sumy 372,9%
- Kwartały, netto: 2022 I: −0,52% (62); 2022 II: −0,33% (54); 2022 III: −0,45% (62); 2022 IV: −0,67% (70); 2023 I: +0,36% (72); 2023 II: +0,09% (55); 2023 III: +0,38% (63); 2023 IV: −0,65% (63); 2024 I: −0,64% (70); 2024 II: −0,90% (65); 2024 III: −0,22% (59); 2024 IV: −0,16% (63); 2025 I: −0,35% (70); 2025 II: −0,19% (69); 2025 III: −0,12% (64); 2025 IV: −0,30% (69); 2026 I: −0,25% (68); 2026 II: −0,55% (68)
- *Metoda eksperymentalna E2k: netto S −0,221% [−0,802%; +0,349%], p 0,9091, status STRATA POTWIERDZONA*

## 5. P1 XRP/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 483 | 137 | +0,030% [−0,325%; +0,385%] | −0,260% [−0,615%; +0,095%] | −0,351% [−0,705%; +0,003%] | 51,1% [46–56] |
| A 2024 – VI 2025 | 383 | 14 | +0,020% [−0,395%; +0,435%] | −0,270% [−0,685%; +0,145%] | −0,444% [−0,819%; −0,069%] | 48,0% [43–53] |
| B VII 2025 – VI 2026 | 262 | 8 | −0,113% [−0,501%; +0,275%] | −0,403% [−0,791%; −0,015%] | −0,336% [−0,749%; +0,078%] | 48,5% [43–54] |
| Razem | 1128 | 159 | −0,007% [−0,230%; +0,216%] | −0,297% [−0,520%; −0,074%] | −0,379% [−0,596%; −0,162%] | 49,5% [47–52] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9256, próg Holma 0,0045 (miejsce 16 z 26); tygodni z sygnałem w S: 101
- Koszt graniczny −0,007% przy zakładanym +0,290% (szac.)
- Kupno: 595 sygnałów, netto −0,224%; sprzedaż: 533, netto −0,378%
- Profit factor 0,80, najdłuższa seria strat 11, największe obsunięcie sumy 369,7%
- Kwartały, netto: 2022 I: +0,22% (53); 2022 II: −0,23% (55); 2022 III: −0,31% (67); 2022 IV: −0,39% (68); 2023 I: −1,46% (62); 2023 II: −0,35% (59); 2023 III: +0,81% (64); 2023 IV: −0,33% (55); 2024 I: −0,14% (59); 2024 II: −0,96% (64); 2024 III: −0,13% (61); 2024 IV: −0,29% (65); 2025 I: +0,18% (68); 2025 II: −0,29% (66); 2025 III: −0,47% (62); 2025 IV: −0,52% (71); 2026 I: −0,24% (64); 2026 II: −0,37% (65)
- *Metoda eksperymentalna E2k: netto S −0,260% [−1,071%; +0,573%], p 0,8283, status STRATA POTWIERDZONA*

## 6. P1 EUR/USD

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 344 | 70 | −0,051% [−0,074%; −0,028%] | −0,063% [−0,086%; −0,040%] | −0,075% [−0,097%; −0,053%] | 42,2% [37–48] |
| A 2024 – VI 2025 | 249 | 3 | −0,021% [−0,060%; +0,017%] | −0,035% [−0,073%; +0,004%] | −0,041% [−0,081%; −0,001%] | 42,6% [36–49] |
| B VII 2025 – VI 2026 | 179 | 4 | −0,126% [−0,178%; −0,075%] | −0,140% [−0,192%; −0,089%] | −0,135% [−0,184%; −0,085%] | 31,8% [25–39] |
| Razem | 772 | 77 | −0,059% [−0,080%; −0,038%] | −0,072% [−0,093%; −0,051%] | −0,078% [−0,098%; −0,057%] | 39,9% [36–44] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 1,000, próg Holma 0,0500 (miejsce 26 z 26); tygodni z sygnałem w S: 102
- Koszt graniczny −0,059% przy zakładanym +0,013% (szac.)
- Kupno: 379 sygnałów, netto −0,072%; sprzedaż: 393, netto −0,071%
- Profit factor 0,49, najdłuższa seria strat 13, największe obsunięcie sumy 55,6%
- Kwartały, netto: 2022 I: −0,05% (34); 2022 II: −0,07% (43); 2022 III: −0,09% (38); 2022 IV: −0,12% (46); 2023 I: −0,00% (45); 2023 II: −0,06% (49); 2023 III: −0,06% (37); 2023 IV: −0,05% (52); 2024 I: −0,01% (39); 2024 II: −0,04% (42); 2024 III: −0,00% (37); 2024 IV: +0,03% (44); 2025 I: −0,06% (49); 2025 II: −0,12% (38); 2025 III: −0,15% (45); 2025 IV: −0,12% (48); 2026 I: −0,15% (47); 2026 II: −0,13% (39)
- *Metoda eksperymentalna E2k: netto S −0,063% [−0,113%; −0,014%], p 0,9994, status STRATA POTWIERDZONA*

## 7. P1 GBP/USD

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 339 | 70 | −0,056% [−0,090%; −0,023%] | −0,071% [−0,104%; −0,037%] | −0,080% [−0,112%; −0,047%] | 37,8% [32–43] |
| A 2024 – VI 2025 | 226 | 7 | −0,108% [−0,146%; −0,069%] | −0,121% [−0,159%; −0,082%] | −0,119% [−0,157%; −0,082%] | 32,3% [27–38] |
| B VII 2025 – VI 2026 | 178 | 7 | −0,125% [−0,185%; −0,065%] | −0,139% [−0,199%; −0,079%] | −0,140% [−0,197%; −0,082%] | 36,5% [30–43] |
| Razem | 743 | 84 | −0,088% [−0,113%; −0,064%] | −0,102% [−0,127%; −0,078%] | −0,106% [−0,130%; −0,082%] | 35,8% [32–39] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 1,000, próg Holma 0,0250 (miejsce 25 z 26); tygodni z sygnałem w S: 99
- Koszt graniczny −0,088% przy zakładanym +0,014% (szac.)
- Kupno: 370 sygnałów, netto −0,090%; sprzedaż: 373, netto −0,114%
- Profit factor 0,44, najdłuższa seria strat 13, największe obsunięcie sumy 77,2%
- Kwartały, netto: 2022 I: −0,13% (33); 2022 II: −0,01% (47); 2022 III: −0,03% (48); 2022 IV: −0,10% (40); 2023 I: −0,04% (51); 2023 II: −0,06% (42); 2023 III: −0,13% (39); 2023 IV: −0,10% (39); 2024 I: +0,00% (32); 2024 II: −0,15% (40); 2024 III: −0,10% (40); 2024 IV: −0,18% (35); 2025 I: −0,13% (39); 2025 II: −0,15% (40); 2025 III: −0,16% (44); 2025 IV: −0,23% (41); 2026 I: −0,16% (48); 2026 II: −0,01% (45)
- *Metoda eksperymentalna E2k: netto S −0,071% [−0,131%; −0,017%], p 0,9985, status STRATA POTWIERDZONA*

## 8. P1 USD/JPY

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 354 | 71 | −0,033% [−0,066%; +0,001%] | −0,047% [−0,080%; −0,013%] | −0,061% [−0,097%; −0,026%] | 44,9% [39–51] |
| A 2024 – VI 2025 | 275 | 4 | −0,036% [−0,070%; −0,001%] | −0,051% [−0,085%; −0,016%] | −0,054% [−0,086%; −0,021%] | 44,0% [38–50] |
| B VII 2025 – VI 2026 | 160 | 1 | −0,084% [−0,140%; −0,028%] | −0,097% [−0,153%; −0,041%] | −0,105% [−0,160%; −0,050%] | 35,0% [27–43] |
| Razem | 789 | 76 | −0,044% [−0,067%; −0,022%] | −0,058% [−0,081%; −0,036%] | −0,067% [−0,090%; −0,045%] | 42,6% [39–46] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9967, próg Holma 0,0167 (miejsce 24 z 26); tygodni z sygnałem w S: 98
- Koszt graniczny −0,044% przy zakładanym +0,014% (szac.)
- Kupno: 403 sygnałów, netto −0,045%; sprzedaż: 386, netto −0,072%
- Profit factor 0,63, najdłuższa seria strat 11, największe obsunięcie sumy 46,2%
- Kwartały, netto: 2022 I: −0,08% (38); 2022 II: −0,07% (47); 2022 III: −0,03% (40); 2022 IV: −0,10% (52); 2023 I: −0,09% (43); 2023 II: −0,07% (46); 2023 III: −0,00% (38); 2023 IV: +0,07% (50); 2024 I: −0,11% (47); 2024 II: −0,02% (37); 2024 III: −0,10% (47); 2024 IV: −0,03% (45); 2025 I: −0,06% (46); 2025 II: +0,02% (53); 2025 III: −0,02% (42); 2025 IV: −0,13% (37); 2026 I: −0,17% (43); 2026 II: −0,06% (38)
- *Metoda eksperymentalna E2k: netto S −0,047% [−0,135%; +0,041%], p 0,9756, status STRATA POTWIERDZONA*

## 9. P2 EUR/USD Londyn

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 349 | 0 | +0,100% [+0,080%; +0,120%] | +0,088% [+0,068%; +0,108%] | +0,069% [+0,048%; +0,089%] | 70,8% [66–75] |
| A 2024 – VI 2025 | 257 | 0 | +0,106% [+0,074%; +0,139%] | +0,093% [+0,060%; +0,125%] | +0,071% [+0,039%; +0,103%] | 70,0% [64–76] |
| B VII 2025 – VI 2026 | 167 | 1 | +0,137% [+0,094%; +0,180%] | +0,123% [+0,080%; +0,166%] | +0,106% [+0,063%; +0,148%] | 68,3% [62–74] |
| Razem | 773 | 1 | +0,110% [+0,093%; +0,127%] | +0,097% [+0,080%; +0,114%] | +0,077% [+0,061%; +0,094%] | 70,0% [67–73] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0019 (miejsce 1 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny +0,110% przy zakładanym +0,013% (szac.)
- Kupno: 389 sygnałów, netto +0,083%; sprzedaż: 384, netto +0,111%
- Profit factor 2,68, najdłuższa seria strat 5, największe obsunięcie sumy 2,6%
- Kwartały, netto: 2022 I: +0,12% (41); 2022 II: +0,09% (51); 2022 III: +0,12% (45); 2022 IV: +0,08% (46); 2023 I: +0,02% (45); 2023 II: +0,07% (40); 2023 III: +0,09% (39); 2023 IV: +0,11% (42); 2024 I: +0,14% (39); 2024 II: +0,13% (42); 2024 III: +0,07% (48); 2024 IV: +0,06% (46); 2025 I: +0,10% (40); 2025 II: +0,06% (42); 2025 III: +0,07% (45); 2025 IV: +0,17% (45); 2026 I: +0,10% (38); 2026 II: +0,14% (39)
- *Metoda eksperymentalna E2k: netto S +0,088% [+0,041%; +0,133%], p <0,0001, status ZALICZONA*

## 10. P2 EUR/USD Nowy Jork

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 363 | 0 | +0,111% [+0,084%; +0,139%] | +0,099% [+0,071%; +0,126%] | +0,085% [+0,058%; +0,111%] | 69,1% [65–74] |
| A 2024 – VI 2025 | 276 | 0 | +0,056% [+0,027%; +0,085%] | +0,043% [+0,014%; +0,072%] | +0,025% [−0,003%; +0,053%] | 63,0% [58–68] |
| B VII 2025 – VI 2026 | 191 | 0 | +0,128% [+0,075%; +0,180%] | +0,114% [+0,061%; +0,166%] | +0,088% [+0,037%; +0,140%] | 72,8% [66–80] |
| Razem | 830 | 0 | +0,097% [+0,077%; +0,116%] | +0,084% [+0,064%; +0,103%] | +0,066% [+0,047%; +0,084%] | 68,0% [65–71] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0021 (miejsce 3 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny +0,097% przy zakładanym +0,013% (szac.)
- Kupno: 397 sygnałów, netto +0,082%; sprzedaż: 433, netto +0,085%
- Profit factor 2,18, najdłuższa seria strat 4, największe obsunięcie sumy 4,5%
- Kwartały, netto: 2022 I: +0,08% (49); 2022 II: +0,19% (47); 2022 III: +0,02% (42); 2022 IV: +0,13% (39); 2023 I: +0,08% (47); 2023 II: +0,05% (52); 2023 III: +0,15% (42); 2023 IV: +0,10% (45); 2024 I: +0,06% (47); 2024 II: +0,06% (43); 2024 III: +0,02% (48); 2024 IV: +0,02% (42); 2025 I: +0,04% (50); 2025 II: +0,05% (46); 2025 III: +0,10% (46); 2025 IV: +0,09% (43); 2026 I: +0,14% (51); 2026 II: +0,12% (51)
- *Metoda eksperymentalna E2k: netto S +0,099% [+0,055%; +0,144%], p 0,0001, status ZALICZONA*

## 11. P2 GBP/USD Londyn

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 342 | 1 | +0,132% [+0,093%; +0,171%] | +0,118% [+0,078%; +0,157%] | +0,091% [+0,052%; +0,130%] | 72,5% [67–78] |
| A 2024 – VI 2025 | 260 | 0 | +0,145% [+0,111%; +0,178%] | +0,132% [+0,098%; +0,165%] | +0,112% [+0,079%; +0,145%] | 72,3% [67–78] |
| B VII 2025 – VI 2026 | 173 | 1 | +0,127% [+0,073%; +0,182%] | +0,114% [+0,059%; +0,169%] | +0,097% [+0,043%; +0,151%] | 66,5% [59–74] |
| Razem | 775 | 2 | +0,135% [+0,112%; +0,159%] | +0,122% [+0,098%; +0,145%] | +0,100% [+0,076%; +0,123%] | 71,1% [68–75] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0022 (miejsce 4 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny +0,135% przy zakładanym +0,014% (szac.)
- Kupno: 406 sygnałów, netto +0,112%; sprzedaż: 369, netto +0,132%
- Profit factor 2,87, najdłuższa seria strat 9, największe obsunięcie sumy 4,2%
- Kwartały, netto: 2022 I: +0,09% (43); 2022 II: +0,12% (38); 2022 III: +0,18% (42); 2022 IV: +0,07% (48); 2023 I: +0,06% (40); 2023 II: +0,13% (44); 2023 III: +0,19% (41); 2023 IV: +0,12% (46); 2024 I: +0,15% (37); 2024 II: +0,14% (43); 2024 III: +0,05% (46); 2024 IV: +0,18% (52); 2025 I: +0,15% (39); 2025 II: +0,11% (43); 2025 III: +0,05% (42); 2025 IV: +0,19% (44); 2026 I: +0,14% (45); 2026 II: +0,07% (42)
- *Metoda eksperymentalna E2k: netto S +0,118% [+0,074%; +0,161%], p <0,0001, status ZALICZONA*

## 12. P2 GBP/USD Nowy Jork

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 367 | 0 | +0,108% [+0,075%; +0,142%] | +0,094% [+0,060%; +0,127%] | +0,070% [+0,038%; +0,103%] | 70,8% [66–76] |
| A 2024 – VI 2025 | 252 | 0 | +0,132% [+0,090%; +0,173%] | +0,118% [+0,077%; +0,160%] | +0,091% [+0,053%; +0,129%] | 71,4% [66–77] |
| B VII 2025 – VI 2026 | 187 | 1 | +0,202% [+0,131%; +0,274%] | +0,189% [+0,117%; +0,261%] | +0,157% [+0,090%; +0,224%] | 72,2% [65–79] |
| Razem | 806 | 1 | +0,137% [+0,111%; +0,163%] | +0,124% [+0,098%; +0,150%] | +0,097% [+0,073%; +0,121%] | 71,3% [68–75] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0024 (miejsce 6 z 26); tygodni z sygnałem w S: 103
- Koszt graniczny +0,137% przy zakładanym +0,014% (szac.)
- Kupno: 405 sygnałów, netto +0,117%; sprzedaż: 401, netto +0,130%
- Profit factor 2,57, najdłuższa seria strat 5, największe obsunięcie sumy 3,5%
- Kwartały, netto: 2022 I: +0,11% (48); 2022 II: +0,17% (46); 2022 III: +0,03% (48); 2022 IV: +0,10% (45); 2023 I: +0,11% (48); 2023 II: +0,06% (45); 2023 III: +0,08% (48); 2023 IV: +0,10% (39); 2024 I: +0,07% (38); 2024 II: +0,10% (44); 2024 III: +0,14% (45); 2024 IV: +0,14% (40); 2025 I: +0,13% (44); 2025 II: +0,13% (41); 2025 III: +0,26% (50); 2025 IV: +0,17% (49); 2026 I: +0,20% (38); 2026 II: +0,13% (50)
- *Metoda eksperymentalna E2k: netto S +0,094% [+0,074%; +0,114%], p <0,0001, status ZALICZONA*

## 13. P2 USD/JPY Londyn

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 348 | 0 | +0,127% [+0,099%; +0,155%] | +0,113% [+0,085%; +0,142%] | +0,094% [+0,066%; +0,123%] | 70,1% [66–75] |
| A 2024 – VI 2025 | 263 | 1 | +0,102% [+0,067%; +0,137%] | +0,087% [+0,052%; +0,123%] | +0,062% [+0,027%; +0,097%] | 66,5% [61–72] |
| B VII 2025 – VI 2026 | 172 | 0 | +0,151% [+0,095%; +0,207%] | +0,138% [+0,082%; +0,194%] | +0,129% [+0,071%; +0,187%] | 70,9% [64–78] |
| Razem | 783 | 1 | +0,124% [+0,103%; +0,145%] | +0,110% [+0,089%; +0,131%] | +0,091% [+0,070%; +0,112%] | 69,1% [66–72] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0020 (miejsce 2 z 26); tygodni z sygnałem w S: 103
- Koszt graniczny +0,124% przy zakładanym +0,014% (szac.)
- Kupno: 391 sygnałów, netto +0,095%; sprzedaż: 392, netto +0,125%
- Profit factor 2,58, najdłuższa seria strat 6, największe obsunięcie sumy 3,9%
- Kwartały, netto: 2022 I: +0,11% (45); 2022 II: +0,08% (49); 2022 III: +0,12% (38); 2022 IV: +0,15% (46); 2023 I: +0,14% (47); 2023 II: +0,12% (44); 2023 III: +0,10% (39); 2023 IV: +0,08% (40); 2024 I: +0,13% (46); 2024 II: +0,12% (38); 2024 III: +0,07% (46); 2024 IV: +0,14% (43); 2025 I: +0,10% (46); 2025 II: −0,03% (44); 2025 III: +0,27% (41); 2025 IV: +0,04% (52); 2026 I: +0,16% (39); 2026 II: +0,10% (40)
- *Metoda eksperymentalna E2k: netto S +0,113% [+0,076%; +0,147%], p <0,0001, status ZALICZONA*

## 14. P2 USD/JPY Nowy Jork

**Status: ZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 370 | 0 | +0,112% [+0,079%; +0,146%] | +0,099% [+0,065%; +0,132%] | +0,085% [+0,054%; +0,117%] | 67,8% [63–72] |
| A 2024 – VI 2025 | 267 | 0 | +0,082% [+0,044%; +0,120%] | +0,067% [+0,030%; +0,105%] | +0,041% [+0,001%; +0,081%] | 63,7% [58–70] |
| B VII 2025 – VI 2026 | 190 | 0 | +0,146% [+0,096%; +0,196%] | +0,133% [+0,083%; +0,183%] | +0,117% [+0,072%; +0,162%] | 67,9% [61–74] |
| Razem | 827 | 0 | +0,110% [+0,088%; +0,133%] | +0,096% [+0,074%; +0,119%] | +0,078% [+0,056%; +0,100%] | 66,5% [63–70] |

- Warunki: dość sygnałów tak, Holm w S tak, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p <0,0001, próg Holma 0,0023 (miejsce 5 z 26); tygodni z sygnałem w S: 104
- Koszt graniczny +0,110% przy zakładanym +0,014% (szac.)
- Kupno: 420 sygnałów, netto +0,101%; sprzedaż: 407, netto +0,091%
- Profit factor 2,26, najdłuższa seria strat 6, największe obsunięcie sumy 2,2%
- Kwartały, netto: 2022 I: +0,11% (43); 2022 II: +0,23% (46); 2022 III: +0,09% (46); 2022 IV: +0,11% (51); 2023 I: +0,08% (49); 2023 II: +0,06% (45); 2023 III: +0,02% (48); 2023 IV: +0,10% (42); 2024 I: +0,09% (45); 2024 II: −0,00% (44); 2024 III: +0,10% (38); 2024 IV: +0,07% (47); 2025 I: +0,12% (45); 2025 II: +0,03% (48); 2025 III: +0,19% (47); 2025 IV: +0,14% (49); 2026 I: +0,13% (46); 2026 II: +0,07% (48)
- *Metoda eksperymentalna E2k: netto S +0,099% [+0,017%; +0,180%], p 0,0011, status ZALICZONA*

## 15. P3 ETH/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 207 | 2437 | −0,013% [−0,292%; +0,265%] | −0,254% [−0,533%; +0,024%] | −0,291% [−0,548%; −0,033%] | 45,9% [40–52] |
| A 2024 – VI 2025 | 137 | 969 | +0,316% [+0,042%; +0,589%] | +0,075% [−0,199%; +0,348%] | −0,042% [−0,277%; +0,193%] | 59,9% [52–68] |
| B VII 2025 – VI 2026 | 102 | 970 | +0,291% [−0,115%; +0,698%] | +0,050% [−0,356%; +0,457%] | −0,167% [−0,514%; +0,180%] | 48,0% [39–57] |
| Razem | 446 | 4376 | +0,157% [−0,023%; +0,337%] | −0,084% [−0,264%; +0,096%] | −0,186% [−0,346%; −0,026%] | 50,7% [46–55] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni tak, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**, K1–K3 **nie**
- p 0,9637, próg Holma 0,0063 (miejsce 19 z 26); tygodni z sygnałem w S: 87
- Koszt graniczny +0,157% przy zakładanym +0,241% (szac.)
- Kupno: 220 sygnałów, netto −0,108%; sprzedaż: 226, netto −0,061%
- Profit factor 0,89, najdłuższa seria strat 9, największe obsunięcie sumy 69,7%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,06% (24); 2022 II: −0,59% (29); 2022 III: −0,27% (23); 2022 IV: −0,20% (22); 2023 I: −0,99% (27); 2023 II: +0,19% (31); 2023 III: +0,15% (27); 2023 IV: −0,40% (24); 2024 I: +0,14% (19); 2024 II: −0,34% (28); 2024 III: +0,32% (27); 2024 IV: +0,19% (24); 2025 I: +0,15% (25); 2025 II: +0,01% (14); 2025 III: −0,25% (30); 2025 IV: +0,41% (27); 2026 I: +0,13% (24); 2026 II: −0,08% (21)
- S: K1 −0,163% p 0,9654; K2 b1 -0,018 p 0,6240; K3 p 0,4905; *K3 według E1, eksperymentalnie: p 0,4595*
- A: K1 +0,237% p 0,0109; K2 b1 -0,034 p 0,7196; K3 p 0,0090; *K3 według E1, eksperymentalnie: p 0,0370*
- B: K1 +0,130% p 0,1787; K2 b1 -0,053 p 0,8226; K3 p 0,1109; *K3 według E1, eksperymentalnie: p 0,1259*
- *Metoda eksperymentalna E2k: netto S −0,254% [−0,542%; +0,044%], p 0,9578, status NIEZALICZONA*

## 16. P3 SOL/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 193 | 484 | +0,194% [−0,224%; +0,611%] | −0,066% [−0,484%; +0,351%] | −0,085% [−0,505%; +0,336%] | 48,7% [42–56] |
| A 2024 – VI 2025 | 150 | 973 | +0,145% [−0,353%; +0,643%] | −0,115% [−0,613%; +0,383%] | +0,026% [−0,339%; +0,390%] | 53,3% [45–62] |
| B VII 2025 – VI 2026 | 83 | 969 | −0,312% [−0,855%; +0,231%] | −0,572% [−1,115%; −0,029%] | −0,423% [−0,915%; +0,070%] | 44,6% [32–57] |
| Razem | 426 | 2426 | +0,078% [−0,198%; +0,354%] | −0,182% [−0,458%; +0,094%] | −0,112% [−0,358%; +0,135%] | 49,5% [45–55] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**, K1–K3 **nie**
- p 0,6236, próg Holma 0,0031 (miejsce 11 z 26); tygodni z sygnałem w S: 82
- Koszt graniczny +0,078% przy zakładanym +0,260% (szac.)
- Kupno: 206 sygnałów, netto −0,209%; sprzedaż: 220, netto −0,156%
- Profit factor 0,85, najdłuższa seria strat 9, największe obsunięcie sumy 94,4%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: −0,91% (22); 2022 II: +0,31% (30); 2022 III: +0,07% (21); 2022 IV: +0,21% (21); 2023 I: −0,28% (26); 2023 II: −0,11% (29); 2023 III: −0,57% (25); 2023 IV: +0,89% (19); 2024 I: −0,29% (30); 2024 II: −0,08% (31); 2024 III: −0,69% (20); 2024 IV: +0,12% (29); 2025 I: +0,13% (19); 2025 II: +0,09% (21); 2025 III: −0,59% (24); 2025 IV: −0,95% (16); 2026 I: −0,69% (19); 2026 II: −0,21% (24)
- S: K1 −0,278% p 0,9143; K2 b1 -0,014 p 0,5662; K3 p 0,2018; *K3 według E1, eksperymentalnie: p 0,1608*
- A: K1 +0,039% p 0,4178; K2 b1 -0,063 p 0,7715; K3 p 0,2388; *K3 według E1, eksperymentalnie: p 0,4286*
- B: K1 −0,155% p 0,7183; K2 b1 -0,040 p 0,6701; K3 p 0,8741; *K3 według E1, eksperymentalnie: p 0,8482*
- *Metoda eksperymentalna E2k: netto S −0,066% [−0,591%; +0,546%], p 0,5365, status NIEZALICZONA*

## 17. P3 BNB/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 210 | 2430 | −0,140% [−0,444%; +0,163%] | −0,400% [−0,704%; −0,097%] | −0,467% [−0,731%; −0,203%] | 45,7% [38–53] |
| A 2024 – VI 2025 | 155 | 0 | +0,007% [−0,275%; +0,290%] | −0,253% [−0,535%; +0,030%] | −0,297% [−0,521%; −0,073%] | 51,0% [43–59] |
| B VII 2025 – VI 2026 | 93 | 3374 | −0,018% [−0,286%; +0,250%] | −0,278% [−0,546%; −0,010%] | −0,424% [−0,654%; −0,194%] | 50,5% [40–61] |
| Razem | 458 | 5804 | −0,066% [−0,240%; +0,109%] | −0,326% [−0,500%; −0,151%] | −0,401% [−0,549%; −0,253%] | 48,5% [44–53] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**, K1–K3 **nie**
- p 0,9949, próg Holma 0,0100 (miejsce 22 z 26); tygodni z sygnałem w S: 86
- Koszt graniczny −0,066% przy zakładanym +0,260% (szac.)
- Kupno: 207 sygnałów, netto −0,361%; sprzedaż: 251, netto −0,297%
- Profit factor 0,60, najdłuższa seria strat 16, największe obsunięcie sumy 149,4%
- Kwartały, netto: 2022 I: −0,73% (28); 2022 II: +0,26% (23); 2022 III: −0,46% (29); 2022 IV: +0,35% (26); 2023 I: −0,13% (22); 2023 II: −0,19% (28); 2023 III: −1,34% (24); 2023 IV: −0,84% (30); 2024 I: −0,54% (29); 2024 II: +0,06% (20); 2024 III: −0,36% (31); 2024 IV: −0,14% (22); 2025 I: +0,16% (30); 2025 II: −0,66% (23); 2025 III: −0,15% (26); 2025 IV: −0,44% (19); 2026 I: +0,05% (24); 2026 II: −0,61% (24)
- S: K1 −0,185% p 0,9797; K2 b1 0,025 p 0,2603; K3 p 0,8462; *K3 według E1, eksperymentalnie: p 0,7982*
- A: K1 +0,006% p 0,4800; K2 b1 -0,011 p 0,5702; K3 p 0,4575; *K3 według E1, eksperymentalnie: p 0,6374*
- B: K1 +0,055% p 0,2827; K2 b1 0,009 p 0,4564; K3 p 0,6533; *K3 według E1, eksperymentalnie: p 0,5564*
- *Metoda eksperymentalna E2k: netto S −0,400% [−1,115%; +0,324%], p 0,9315, status STRATA POTWIERDZONA*

## 18. P3 XRP/USDT

**Status: STRATA POTWIERDZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 185 | 1942 | +0,074% [−0,278%; +0,425%] | −0,216% [−0,568%; +0,135%] | −0,341% [−0,621%; −0,061%] | 53,0% [46–60] |
| A 2024 – VI 2025 | 151 | 978 | −0,064% [−0,453%; +0,324%] | −0,354% [−0,743%; +0,034%] | −0,353% [−0,709%; +0,003%] | 51,7% [44–60] |
| B VII 2025 – VI 2026 | 93 | 970 | +0,083% [−0,320%; +0,486%] | −0,207% [−0,610%; +0,196%] | −0,357% [−0,790%; +0,075%] | 47,3% [37–58] |
| Razem | 429 | 3890 | +0,027% [−0,191%; +0,246%] | −0,263% [−0,481%; −0,044%] | −0,349% [−0,543%; −0,155%] | 51,3% [47–56] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**, K1–K3 **nie**
- p 0,8878, próg Holma 0,0042 (miejsce 15 z 26); tygodni z sygnałem w S: 81
- Koszt graniczny +0,027% przy zakładanym +0,290% (szac.)
- Kupno: 208 sygnałów, netto −0,176%; sprzedaż: 221, netto −0,345%
- Profit factor 0,75, najdłuższa seria strat 8, największe obsunięcie sumy 118,2%
- Kwartały, netto: 2022 I: −0,99% (27); 2022 II: −0,49% (22); 2022 III: −0,48% (25); 2022 IV: +0,76% (22); 2023 I: −0,11% (20); 2023 II: −0,42% (26); 2023 III: −0,24% (27); 2023 IV: +0,78% (16); 2024 I: +0,14% (23); 2024 II: +0,05% (27); 2024 III: −0,89% (19); 2024 IV: −0,16% (28); 2025 I: −0,70% (27); 2025 II: −0,67% (27); 2025 III: −0,67% (22); 2025 IV: −0,29% (21); 2026 I: +0,12% (23); 2026 II: −0,05% (27)
- S: K1 −0,087% p 0,7750; K2 b1 0,089 p 0,0949; K3 p 0,3007; *K3 według E1, eksperymentalnie: p 0,2318*
- A: K1 −0,086% p 0,7492; K2 b1 -0,110 p 0,9187; K3 p 0,7283; *K3 według E1, eksperymentalnie: p 0,6913*
- B: K1 +0,156% p 0,1148; K2 b1 0,082 p 0,1198; K3 p 0,3197; *K3 według E1, eksperymentalnie: p 0,4835*
- *Metoda eksperymentalna E2k: netto S −0,216% [−0,873%; +0,466%], p 0,7325, status NIEZALICZONA*

## 19. P4 BTC/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 228 | 7 | +0,053% [−0,680%; +0,785%] | −0,218% [−0,951%; +0,514%] | −0,280% [−1,017%; +0,456%] | 46,5% [40–53] |
| A 2024 – VI 2025 | 174 | 0 | −0,175% [−0,799%; +0,450%] | −0,446% [−1,070%; +0,179%] | −0,491% [−1,114%; +0,133%] | 51,1% [43–59] |
| B VII 2025 – VI 2026 | 105 | 1 | +0,710% [−0,192%; +1,612%] | +0,439% [−0,463%; +1,341%] | +0,369% [−0,556%; +1,294%] | 52,4% [41–63] |
| Razem | 507 | 8 | +0,111% [−0,322%; +0,543%] | −0,160% [−0,593%; +0,272%] | −0,218% [−0,654%; +0,217%] | 49,3% [45–54] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,7222, próg Holma 0,0036 (miejsce 13 z 26); tygodni z sygnałem w S: 97
- Koszt graniczny +0,111% przy zakładanym +0,271% (szac.)
- Kupno: 242 sygnałów, netto +0,073%; sprzedaż: 265, netto −0,373%
- Profit factor 0,91, najdłuższa seria strat 9, największe obsunięcie sumy 170,0%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,51% (31); 2022 II: +0,15% (28); 2022 III: −0,61% (29); 2022 IV: −1,58% (28); 2023 I: −0,54% (28); 2023 II: +2,40% (28); 2023 III: −1,66% (31); 2023 IV: −0,33% (25); 2024 I: −0,64% (28); 2024 II: +0,98% (26); 2024 III: −2,18% (24); 2024 IV: −0,11% (36); 2025 I: −0,46% (29); 2025 II: −0,51% (31); 2025 III: +0,11% (28); 2025 IV: −0,70% (23); 2026 I: +1,74% (30); 2026 II: +0,29% (24)
- *Metoda eksperymentalna E2k: netto S −0,218% [−1,891%; +1,416%], p 0,6731, status NIEZALICZONA*

## 20. P4 ETH/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 202 | 13 | +0,754% [−0,132%; +1,639%] | +0,483% [−0,403%; +1,368%] | +0,382% [−0,522%; +1,287%] | 52,0% [44–60] |
| A 2024 – VI 2025 | 174 | 2 | +0,010% [−0,721%; +0,742%] | −0,261% [−0,992%; +0,471%] | −0,326% [−1,052%; +0,400%] | 48,9% [41–57] |
| B VII 2025 – VI 2026 | 122 | 2 | +0,833% [−0,130%; +1,795%] | +0,562% [−0,401%; +1,524%] | +0,453% [−0,510%; +1,415%] | 47,5% [38–57] |
| Razem | 498 | 17 | +0,513% [+0,016%; +1,011%] | +0,242% [−0,255%; +0,740%] | +0,152% [−0,350%; +0,654%] | 49,8% [45–54] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 tak
- p 0,1409, próg Holma 0,0025 (miejsce 7 z 26); tygodni z sygnałem w S: 95
- Koszt graniczny +0,513% przy zakładanym +0,271% (szac.)
- Kupno: 243 sygnałów, netto +0,140%; sprzedaż: 255, netto +0,340%
- Profit factor 1,13, najdłuższa seria strat 6, największe obsunięcie sumy 93,7%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +1,96% (28); 2022 II: −0,26% (18); 2022 III: −0,86% (27); 2022 IV: −0,54% (29); 2023 I: +2,17% (22); 2023 II: +2,64% (26); 2023 III: −1,35% (23); 2023 IV: +0,03% (29); 2024 I: −0,08% (25); 2024 II: −0,01% (29); 2024 III: −0,39% (30); 2024 IV: −0,07% (33); 2025 I: −0,71% (31); 2025 II: −0,28% (26); 2025 III: +0,37% (34); 2025 IV: −0,75% (28); 2026 I: +1,53% (34); 2026 II: +0,97% (26)
- *Metoda eksperymentalna E2k: netto S +0,483% [−1,910%; +3,053%], p 0,1969, status NIEZALICZONA*

## 21. P4 SOL/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 231 | 5 | +0,591% [−0,574%; +1,756%] | +0,301% [−0,864%; +1,466%] | +0,245% [−0,910%; +1,400%] | 50,6% [44–57] |
| A 2024 – VI 2025 | 165 | 3 | +0,069% [−1,392%; +1,530%] | −0,221% [−1,682%; +1,240%] | −0,253% [−1,718%; +1,212%] | 49,1% [41–57] |
| B VII 2025 – VI 2026 | 115 | 1 | −0,248% [−1,728%; +1,232%] | −0,538% [−2,018%; +0,942%] | −0,664% [−2,111%; +0,783%] | 48,7% [39–58] |
| Razem | 511 | 9 | +0,234% [−0,537%; +1,005%] | −0,056% [−0,827%; +0,715%] | −0,120% [−0,886%; +0,646%] | 49,7% [45–54] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,3047, próg Holma 0,0026 (miejsce 8 z 26); tygodni z sygnałem w S: 100
- Koszt graniczny +0,234% przy zakładanym +0,290% (szac.)
- Kupno: 248 sygnałów, netto +0,813%; sprzedaż: 263, netto −0,876%
- Profit factor 0,98, najdłuższa seria strat 6, największe obsunięcie sumy 257,3%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +1,62% (29); 2022 II: +2,87% (27); 2022 III: +1,11% (35); 2022 IV: −1,22% (32); 2023 I: −3,21% (24); 2023 II: −1,04% (32); 2023 III: +1,26% (28); 2023 IV: +0,84% (24); 2024 I: +0,41% (23); 2024 II: +2,91% (32); 2024 III: −3,39% (31); 2024 IV: −0,48% (31); 2025 I: −1,19% (21); 2025 II: +0,23% (27); 2025 III: −0,88% (34); 2025 IV: −3,00% (26); 2026 I: +1,48% (28); 2026 II: +0,16% (27)
- *Metoda eksperymentalna E2k: netto S +0,301% [−2,506%; +3,164%], p 0,3389, status NIEZALICZONA*

## 22. P4 BNB/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 249 | 11 | −0,395% [−1,138%; +0,347%] | −0,685% [−1,428%; +0,057%] | −0,813% [−1,538%; −0,088%] | 47,8% [41–54] |
| A 2024 – VI 2025 | 181 | 0 | −0,120% [−0,962%; +0,722%] | −0,410% [−1,252%; +0,432%] | −0,510% [−1,353%; +0,333%] | 51,9% [45–59] |
| B VII 2025 – VI 2026 | 101 | 7 | +0,682% [−0,396%; +1,761%] | +0,392% [−0,686%; +1,471%] | +0,312% [−0,763%; +1,387%] | 56,4% [45–68] |
| Razem | 531 | 18 | −0,096% [−0,590%; +0,397%] | −0,386% [−0,880%; +0,107%] | −0,496% [−0,983%; −0,008%] | 50,8% [46–55] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,9650, próg Holma 0,0071 (miejsce 20 z 26); tygodni z sygnałem w S: 101
- Koszt graniczny −0,096% przy zakładanym +0,290% (szac.)
- Kupno: 266 sygnałów, netto −0,247%; sprzedaż: 265, netto −0,527%
- Profit factor 0,83, najdłuższa seria strat 9, największe obsunięcie sumy 286,8%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: −0,81% (34); 2022 II: +0,93% (28); 2022 III: +0,17% (31); 2022 IV: −1,57% (34); 2023 I: −0,59% (37); 2023 II: +0,37% (31); 2023 III: −3,09% (24); 2023 IV: −1,22% (30); 2024 I: −0,67% (24); 2024 II: +0,71% (34); 2024 III: −0,83% (30); 2024 IV: −0,20% (30); 2025 I: −0,59% (29); 2025 II: −1,01% (34); 2025 III: −0,04% (20); 2025 IV: −0,46% (29); 2026 I: +1,27% (25); 2026 II: +0,82% (27)
- *Metoda eksperymentalna E2k: netto S −0,685% [−2,261%; +0,759%], p 0,9078, status NIEZALICZONA*

## 23. P4 XRP/USDT

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 222 | 10 | +0,364% [−0,418%; +1,146%] | +0,044% [−0,738%; +0,826%] | −0,090% [−0,858%; +0,677%] | 50,9% [45–57] |
| A 2024 – VI 2025 | 169 | 3 | −0,321% [−1,470%; +0,829%] | −0,641% [−1,790%; +0,509%] | −0,731% [−1,890%; +0,427%] | 46,2% [38–54] |
| B VII 2025 – VI 2026 | 102 | 1 | +1,314% [+0,090%; +2,539%] | +0,994% [−0,230%; +2,219%] | +0,814% [−0,395%; +2,023%] | 58,8% [49–69] |
| Razem | 493 | 14 | +0,326% [−0,260%; +0,911%] | +0,006% [−0,580%; +0,591%] | −0,123% [−0,704%; +0,458%] | 50,9% [47–55] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni tak, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,4560, próg Holma 0,0028 (miejsce 9 z 26); tygodni z sygnałem w S: 99
- Koszt graniczny +0,326% przy zakładanym +0,320% (szac.)
- Kupno: 240 sygnałów, netto +0,256%; sprzedaż: 253, netto −0,231%
- Profit factor 1,00, najdłuższa seria strat 10, największe obsunięcie sumy 213,0%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,17% (29); 2022 II: −0,05% (29); 2022 III: −0,40% (31); 2022 IV: +0,80% (29); 2023 I: +2,64% (27); 2023 II: −0,48% (29); 2023 III: −2,47% (20); 2023 IV: −0,44% (28); 2024 I: −0,53% (25); 2024 II: +2,06% (32); 2024 III: −3,58% (26); 2024 IV: −0,19% (34); 2025 I: −0,50% (25); 2025 II: −1,80% (27); 2025 III: +0,09% (24); 2025 IV: +0,15% (24); 2026 I: +0,83% (29); 2026 II: +2,87% (25)
- *Metoda eksperymentalna E2k: netto S +0,044% [−1,524%; +1,513%], p 0,5308, status NIEZALICZONA*

## 24. P4 EUR/USD

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 111 | 3 | +0,007% [−0,072%; +0,087%] | −0,015% [−0,095%; +0,064%] | −0,040% [−0,122%; +0,042%] | 61,3% [52–70] |
| A 2024 – VI 2025 | 92 | 0 | +0,015% [−0,095%; +0,126%] | −0,008% [−0,119%; +0,103%] | −0,042% [−0,150%; +0,067%] | 47,8% [37–59] |
| B VII 2025 – VI 2026 | 70 | 2 | −0,095% [−0,271%; +0,082%] | −0,119% [−0,295%; +0,058%] | −0,140% [−0,318%; +0,038%] | 45,7% [35–57] |
| Razem | 273 | 5 | −0,016% [−0,082%; +0,050%] | −0,039% [−0,105%; +0,027%] | −0,066% [−0,132%; +0,000%] | 52,7% [47–59] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni **nie**, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,6466, próg Holma 0,0033 (miejsce 12 z 26); tygodni z sygnałem w S: 77
- Koszt graniczny −0,016% przy zakładanym +0,023% (szac.)
- Kupno: 133 sygnałów, netto −0,018%; sprzedaż: 140, netto −0,059%
- Profit factor 0,84, najdłuższa seria strat 8, największe obsunięcie sumy 12,6%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: −0,09% (11); 2022 II: −0,15% (16); 2022 III: +0,08% (11); 2022 IV: +0,12% (15); 2023 I: −0,08% (13); 2023 II: +0,11% (15); 2023 III: −0,04% (10); 2023 IV: −0,06% (20); 2024 I: −0,03% (20); 2024 II: −0,06% (17); 2024 III: −0,19% (11); 2024 IV: −0,01% (10); 2025 I: +0,03% (20); 2025 II: +0,18% (14); 2025 III: −0,04% (14); 2025 IV: −0,48% (13); 2026 I: +0,11% (18); 2026 II: −0,14% (25)
- *Metoda eksperymentalna E2k: netto S −0,015% [−0,169%; +0,143%], p 0,6407, status NIEZALICZONA*

## 25. P4 GBP/USD

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 118 | 5 | +0,015% [−0,077%; +0,106%] | −0,010% [−0,101%; +0,081%] | −0,032% [−0,120%; +0,055%] | 48,3% [40–57] |
| A 2024 – VI 2025 | 88 | 0 | +0,104% [−0,032%; +0,240%] | +0,081% [−0,055%; +0,217%] | +0,054% [−0,079%; +0,187%] | 53,4% [42–65] |
| B VII 2025 – VI 2026 | 64 | 1 | +0,193% [−0,042%; +0,427%] | +0,169% [−0,066%; +0,404%] | +0,138% [−0,092%; +0,369%] | 62,5% [49–76] |
| Razem | 270 | 6 | +0,086% [+0,005%; +0,167%] | +0,062% [−0,019%; +0,143%] | +0,036% [−0,042%; +0,115%] | 53,3% [47–59] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni tak, B dodatni tak, A+B p<0,05 tak, pesymistyczny ≥ 0 tak
- p 0,5839, próg Holma 0,0029 (miejsce 10 z 26); tygodni z sygnałem w S: 79
- Koszt graniczny +0,086% przy zakładanym +0,024% (szac.)
- Kupno: 138 sygnałów, netto +0,111%; sprzedaż: 132, netto +0,011%
- Profit factor 1,28, najdłuższa seria strat 6, największe obsunięcie sumy 9,4%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,04% (12); 2022 II: −0,44% (16); 2022 III: +0,05% (13); 2022 IV: +0,01% (15); 2023 I: +0,11% (16); 2023 II: +0,05% (15); 2023 III: +0,09% (12); 2023 IV: +0,06% (19); 2024 I: +0,06% (11); 2024 II: +0,18% (16); 2024 III: +0,07% (14); 2024 IV: +0,06% (15); 2025 I: +0,00% (16); 2025 II: +0,11% (16); 2025 III: +0,27% (14); 2025 IV: +0,50% (12); 2026 I: −0,11% (19); 2026 II: +0,17% (19)
- *Metoda eksperymentalna E2k: netto S −0,010% [−0,249%; +0,221%], p 0,5285, status NIEZALICZONA*

## 26. P4 USD/JPY

**Status: NIEZALICZONA**

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | 104 | 3 | −0,034% [−0,176%; +0,108%] | −0,058% [−0,200%; +0,084%] | −0,076% [−0,216%; +0,063%] | 45,2% [35–55] |
| A 2024 – VI 2025 | 84 | 1 | +0,133% [+0,001%; +0,265%] | +0,108% [−0,024%; +0,240%] | +0,080% [−0,048%; +0,209%] | 58,3% [49–67] |
| B VII 2025 – VI 2026 | 62 | 0 | −0,095% [−0,317%; +0,128%] | −0,118% [−0,340%; +0,105%] | −0,151% [−0,371%; +0,070%] | 48,4% [35–62] |
| Razem | 250 | 4 | +0,007% [−0,084%; +0,098%] | −0,017% [−0,108%; +0,074%] | −0,042% [−0,132%; +0,048%] | 50,4% [44–56] |

- Warunki: dość sygnałów tak, Holm w S **nie**, A dodatni tak, B dodatni **nie**, A+B p<0,05 **nie**, pesymistyczny ≥ 0 **nie**
- p 0,7900, próg Holma 0,0038 (miejsce 14 z 26); tygodni z sygnałem w S: 71
- Koszt graniczny +0,007% przy zakładanym +0,024% (szac.)
- Kupno: 122 sygnałów, netto −0,057%; sprzedaż: 128, netto +0,021%
- Profit factor 0,94, najdłuższa seria strat 7, największe obsunięcie sumy 9,1%
- Przedział 95% obejmuje zero: brak dowodu na przewagę nie jest dowodem jej braku.
- Kwartały, netto: 2022 I: +0,11% (12); 2022 II: +0,01% (14); 2022 III: −0,20% (16); 2022 IV: −0,12% (14); 2023 I: +0,09% (12); 2023 II: −0,16% (9); 2023 III: −0,05% (13); 2023 IV: −0,12% (14); 2024 I: +0,17% (13); 2024 II: +0,09% (13); 2024 III: +0,08% (12); 2024 IV: +0,09% (13); 2025 I: +0,08% (20); 2025 II: +0,14% (13); 2025 III: −0,35% (13); 2025 IV: +0,01% (14); 2026 I: −0,02% (23); 2026 II: −0,20% (12)
- *Metoda eksperymentalna E2k: netto S −0,058% [−0,197%; +0,094%], p 0,8896, status NIEZALICZONA*
