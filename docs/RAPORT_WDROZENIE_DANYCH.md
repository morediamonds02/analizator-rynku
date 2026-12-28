# Wdrożenie zasad H, S, F1, F2, F3

Wyłącznie sztuczne dane, bez połączeń z dostawcami. Zasady: `ZASADY_DANYCH.md`.

## 1. Co wdrożono
| Nr | Gdzie | Skutek |
|---|---|---|
| H | `bramka.js` | krypto: 99,9% identycznych otwarć i zamknięć; maksima i minima tylko opisane |
| S | `zdarzenia.js`, `badanie26.js` | niezgodny czas zatrzymuje badanie przed policzeniem czegokolwiek |
| F1 | `bramka.js`, `filtruj.js` | świece z zamkniętego rynku usuwane, liczone i zapisane osobno |
| F2 | `bramka.js` | braki do 4 h przy weekendzie poza limitem 2% |
| F3 | `bramka.js` | godzina otwarcia tygodnia latem i zimą, z danych surowych |

Surowe dane: plik tylko do odczytu, bez możliwości nadpisania. Filtracja zapisuje w innym katalogu dane przefiltrowane, usunięte świece z powodem, sumy SHA-256 i raport liczby świec. Bilans sprawdzany świeca po świecy.

## 2. Podłożone usterki, 9 sztucznych zestawów każda
Liczba zatrzymań:

| Usterka | Rynek | Powinno | Dawna kontrola | Teraz | Wykrywa |
|---|---|---|---|---|---|
| bez usterki | ETH/USDT | przepuścić | 0 z 9 | **0 z 9** | – |
| bez usterki | USD/JPY | przepuścić | 0 z 9 | **0 z 9** | – |
| świece Forex przy zamkniętym rynku | USD/JPY | przepuścić | 9 z 9 | **0 z 9** | – |
| Forex kończy tydzień 3 h wcześniej | USD/JPY | przepuścić | 9 z 9 | **0 z 9** | – |
| H1: 0,05% godzin z innym zamknięciem | ETH/USDT | przepuścić | 9 z 9 | **0 z 9** | – |
| H1: wszystkie maksima inne | ETH/USDT | przepuścić | 9 z 9 | **0 z 9** | – |
| przesunięcie M15 i H1 o +1 h | ETH/USDT | zatrzymać | 0 z 9 | **9 z 9** | synchronizacja |
| przesunięcie M15 i H1 o −1 h | ETH/USDT | zatrzymać | 0 z 9 | **9 z 9** | synchronizacja |
| przesunięcie M15 i H1 o 15 min | ETH/USDT | zatrzymać | 0 z 9 | **9 z 9** | bramka |
| przesunięcie tylko jednego miesiąca | ETH/USDT | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| przesunięcie o +1 h | USD/JPY | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| przesunięcie o −1 h | USD/JPY | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| przesunięcie tylko latem | USD/JPY | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| M15 opisane końcem świecy | ETH/USDT | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| H1: 0,2% godzin z innym zamknięciem | ETH/USDT | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| brak 2,5% świec, rozproszone | ETH/USDT | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| brak 2,5% świec, jedna luka | USD/JPY | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| tydzień kończy się 5 h wcześniej | USD/JPY | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| maksimum niższe od zamknięcia, 0,05% | ETH/USDT | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| cena zerowa, 0,05% | USD/JPY | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| jeden sprzeczny duplikat | ETH/USDT | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| jedna świeca poza siatką | USD/JPY | zatrzymać | 9 z 9 | **9 z 9** | bramka |
| brak H1 | ETH/USDT | zatrzymać | 9 z 9 | **9 z 9** | bramka |

Granice sprawdzone osobnymi testami: 99,9% przechodzi, a jedna różnica więcej nie; 16 świec przy weekendzie osobno, 17 liczy się w całości; braki tuż poniżej i dokładnie 2%; ostatnia świeca piątku i pierwsza niedzieli latem, zimą i w tygodniach zmiany czasu.

Fałszywe alarmy na zdrowych danych: 0 z 200 rynków (25 zestawów). Świece po filtracji są tam identyczne jak w dawnej kontroli.

## 3. Regresja
| Część | Wynik |
|---|---|
| E2, przedziały: 25 scenariuszy × 20 000 prób | identyczne z `walidacja-wyniki.json` |
| Cały program P1–P4 z E3: 3000 rynków bez przewagi, 2400 z przewagą | identyczne |
| E1 i K3: 17 scenariuszy × 2000 prób | identyczne |
| Sygnały P1–P4 kontra druga wersja w Pythonie | 0 różnic |
| E1, E2, K1, K2, Holm kontra Python | 0 różnic ponad zaokrąglenie |
| Przykładowy raport 26 testów, przed i po wdrożeniu | identyczny od tabeli zbiorczej do końca |

## 4. Definicje i sumy SHA-256
- Osiem sum zatwierdzonych wcześniej (zasady E1 i E2 oraz siedem plików kodu): bez zmian. Dopisano trzy: `ZASADY_DANYCH.md`, `bramka.js`, `zdarzenia.js`.
- Zasady v3 i kryteria walidacji: sumy bez zmian.
- Dawna kontrola `jakosc26.js` została nietknięta, tylko do porównań.

## 5. Zabezpieczenie przed siecią
- Cały zestaw 175 testów przeszedł w środowisku z całkowicie odciętą siecią, więc żaden test jej nie potrzebuje.
- Do sieci prowadzi tylko `zgoda.js`; wszystkie cztery zamki są zamknięte, a plików startowych nie ma.
- `filtruj.js`, `bramka.js` i raporty nie mają dostępu do sieci.

## 6. Wykryte problemy
| Problem | Co zrobiono |
|---|---|
| Pierwsza wersja F3 wymagała przerwy weekendowej 24 h i odrzucała zdrowe dane ze świecami wypełniającymi sobotę | próg 12 h, dodany test |
| Kontrola synchronizacji z audytu patrzyła na całe okresy, więc przegapiała przesunięcie jednego miesiąca | dodano sprawdzanie każdego miesiąca |
| Dawna kontrola przepuszczała świecę bez poprawnego czasu | usuwana i odrzuca rynek |
| W raporcie odrzuconego rynku były liczone sygnały | teraz zero sygnałów, żeby nie podglądać wyników |

## 7. Ograniczenia
1. F3 nie wykryje stałego przesunięcia wszystkich trzech par o +1 h, jeśli dostawca dodaje świece także po zamknięciu piątku. Przesunięcie jednej pary wykryje S.
2. Jeśli dostawca zaczyna tydzień o stałej godzinie UTC, lato i zima będą się różnić i F3 zatrzyma parę do wyjaśnienia. To celowo ostrożne.
3. S zakłada wyraźny związek rynków. Gdyby prawdziwy związek EUR/USD z inną parą był w całym okresie słabszy niż 0,1, badanie się zatrzyma.
4. F2 może ukryć przed limitem 2% do 8 godzin tygodniowo na parę. Raport pokazuje tę liczbę osobno.
5. Szczegóły liczbowe S i F3 (0,1; 0,08; 30 minut; 12 h) ustaliłem ja, przed zobaczeniem danych. Są w `ZASADY_DANYCH.md` do wglądu.
6. Sztuczne dane są prostsze od prawdziwych.
