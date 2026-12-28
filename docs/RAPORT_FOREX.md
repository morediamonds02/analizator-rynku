# Forex: gotowość do pobrania

**Wniosek: program jest gotowy, ale przy obecnej kontroli danych Forex najpewniej zostanie odrzucony. Nie pobierać przed decyzją o punktach F1–F2.**

## 1. Rozwiązane braki
| Brak | Teraz |
|---|---|
| Wznawianie | 120 części z sumami kontrolnymi; po przerwaniu rusza od brakującej, także następnego dnia |
| Zamek zgody | `pobieranie_forex` w `badania/ZGODA.json`, sprawdzany w osobnym kroku przed kluczem i drugi raz w programie |
| Limit dzienny | natychmiastowe zatrzymanie z komunikatem „Wznów jutro” |
| Krótsza odpowiedź (święta lub ucięcie) | przyjęta po dwóch identycznych odczytach |
| Porównanie pobrań | `dane-forex.js porownaj` |

Zamki: plik startowy, zgoda, ręczne zatwierdzenie środowiska `badania` (środowiska nie utworzono). Szacunek: 120 zapytań, ok. 17 minut; z podwójnym odczytem wszystkich części ok. 240 zapytań i 35 minut przy limicie 800 na dobę.

**Zmiana wcześniejszej zasady:** dawniej przed kluczem nie działała żadna akcja GitHuba. Wznawianie wymaga jednej: oficjalnego odczytu pamięci podręcznej, przypiętego do dokładnej wersji. Krok z kluczem czyści `NODE_OPTIONS`.

## 2. Problem: obecna kontrola odrzuci Forex
Log Etapu 2 dla EUR/USD z Twelve Data, październik 2023 – czerwiec 2026:

| Cecha | Wartość | Próg programu | Skutek |
|---|---|---|---|
| Świece M15 przy zamkniętym rynku | 4835 przy 67 442 w godzinach pracy, **7,2%** | 0,1% | **odrzucenie** |
| Braki w godzinach pracy | 1402 z 68 844, **2,04%**, z tego 626 tuż przy weekendzie | 2% | na granicy odrzucenia |

- Próg 0,1% to moja interpretacja w kodzie. Zasady w punkcie 11 mówią tylko o zgodności otwarcia i zamknięcia tygodnia z 17:00 Nowego Jorku. Nie zauważyłem wcześniej, że znane dane go nie spełnią.
- Na sztucznym Forex z ok. 5 takimi godzinami tygodniowo program odrzucił 30 z 30 par.
- Odrzucenie trzech par zabiera **12 z 26 testów**.
- **Samo poluzowanie progu byłoby błędem.** Świece weekendowe weszłyby do obliczeń: w P1 pojawiło się 4278 nowych i zniknęło 1530 z 19 256 sygnałów, w P4 przybyły 542 z 6386. P2 bez zmian. Zasady mówią, że przerwa weekendowa nie wchodzi do zmienności.

Nie wiemy, o której dokładnie godzinie powstają te świece ani czy GBP/USD i USD/JPY mają je tak samo.

## 3. Propozycje do decyzji
| Nr | Propozycja | Dlaczego |
|---|---|---|
| **F1** | świece przy zamkniętym rynku usuwać przed obliczeniami, liczyć i pokazać w raporcie; nie odrzucają pary | zgodne z zasadą o weekendach |
| **F2** | braki do 4 godzin przy zamknięciu lub otwarciu tygodnia opisywać osobno, bez wliczania do 2% | zasady przewidują „wcześniejsze zamknięcia dostawcy opisane” |
| **F3** | strefę czasową sprawdzać nową kontrolą synchronizacji oraz godziną otwarcia tygodnia latem i zimą | próg 0,1% przestaje pełnić tę rolę po F1 |

Pozostałe warunki bez zmian: H1 zgodne w 99% do 0,2 pipsa, sprzeczne duplikaty, błędne świece.

## 4. Czego nadal nie wiadomo
- Czy H1 i M15 od Twelve Data zgadzają się w 99% godzin.
- Ruchu jednej pary nie da się odróżnić od błędu obecnego w obu interwałach, bo brakuje obrotu.
- Ceny Twelve Data nie są cenami XTB.
