# Brakujące dane Forex dla 12 testów

Stan: 2026-12-28. Niczego nie pobrano. Liczby policzono z kalendarza: niedziela 17:00 – piątek 17:00 czasu Nowego Jorku, bez odejmowania świąt.

## 1. Testy bez danych
| Para | Testy (numery z raportu) | Razem |
|---|---|---|
| EUR/USD | 6 (P1), 9 i 10 (P2 Londyn, Nowy Jork), 24 (P4) | 4 |
| GBP/USD | 7 (P1), 11 i 12 (P2), 25 (P4) | 4 |
| USD/JPY | 8 (P1), 13 i 14 (P2), 26 (P4) | 4 |

Każdy z tych testów korzysta tylko ze swojej pary. Kontrola synchronizacji (S) porównuje pary między sobą, więc potrzebuje co najmniej dwóch.

## 2. Brakujące świece, dla każdej pary tyle samo
| Okres | M15 (do obliczeń) | H1 (tylko kontrola) |
|---|---|---|
| S: 2022-01-01 – 2023-12-31 | 49 928 | 12 482 |
| A: 2024-01-01 – 2025-06-30 | 37 540 | 9 385 |
| B: 2025-07-01 – 2026-06-30 | 25 056 | 6 264 |
| **Razem na parę** | **112 524** | **28 131** |
| **Trzy pary** | **337 572** | **84 393** |

Pola: czas otwarcia (UTC), Open, High, Low, Close. High i Low są potrzebne w P2. Obrotu dostawca nie podaje.

## 3. Czego jeszcze brakuje poza świecami
| Element | Stan |
|---|---|
| Klucz Twelve Data (sekret TD_KEY) | nie dodany |
| Chronione środowisko GitHuba `badania` | nie utworzone |
| Zgoda na pobranie Forex | nie udzielona, zamek zamknięty |
| Program pobierający, wznawianie, kontrola jakości | gotowe, sprawdzone na atrapach |

Pobranie: 120 zapytań (96 dla M15, 24 dla H1), najwyżej ok. 240 z powtórnymi odczytami. Limit darmowego planu: 8 na minutę i 800 na dobę.

## 4. Do sprawdzenia przed pobraniem
1. **Czy M15 sięgają stycznia 2022.** W Etapie 2 EUR/USD pobrano od października 2023. Wcześniejszych lat ani dwóch pozostałych par nie sprawdzono. Dokumentacja dostawcy jest niejednoznaczna: jeden artykuł mówi o latach, inny o ok. roku danych śróddziennych. Jeśli historia zaczyna się później, okres S będzie niepełny i para dostanie BRAK DANYCH. Służy do tego zapytanie `earliest_timestamp`; także wymaga klucza i zgody.
2. **Gdzie trzymać dane surowe.** Darmowy plan jest do użytku osobistego, a repozytorium jest publiczne, więc danych Forex nie wolno zapisać jako publicznego archiwum tak jak krypto. Obecny proces trzyma je tylko w pamięci podręcznej GitHuba, która znika po ok. 7 dniach bez użycia.
3. **Zasada F3.** Nie wiemy, o której godzinie dostawca zaczyna tydzień latem i zimą. Nietypowa godzina zatrzyma parę do wyjaśnienia.
4. **Braki.** EUR/USD w Etapie 2 miał 1402 braki na 68 844 świece, z tego 626 przy weekendzie. Po zasadzie F2 to ok. 1,1%, poniżej progu 2%. Dotyczyło to innego zakresu dat.
