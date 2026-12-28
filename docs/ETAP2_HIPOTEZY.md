# Zasady badania czterech hipotez

**Stan: do zatwierdzenia przez właściciela. Badanie nie zostało uruchomione.** Po zatwierdzeniu zasad nie zmieniamy.

## 1. Okresy
| Okres | Daty | Rola |
|---|---|---|
| **S** świeży | 2022-01-01 – 2023-12-31 | główny test; te wyniki nie były dotąd oglądane |
| **A** | 2024-01-01 – 2025-06-30 | potwierdzenie |
| **B** | 2025-07-01 – 2026-06-30 | potwierdzenie |
| **Zamknięty** | od 2026-07-01 | niepobierany; nie służy do wyboru hipotezy ani parametrów |

Parametry są jedne, zapisane niżej, i nie są dobierane na żadnym okresie. Nie ma wersji zapasowych ani siatki ustawień.
Uczciwe zastrzeżenie: P1 powstała po obejrzeniu okresów A i B (sygnały zgodne z momentum wypadały tam gorzej), więc dla niej A i B nie są w pełni niezależne. Rozstrzyga okres S.

## 2. Oznaczenia
- C(t): cena zamknięcia świecy kończącej się w chwili t. Liczą się tylko świece zamknięte.
- r(t, h) = ln( C(t) / C(t−h) ).
- σ1(t) = √( średnia z r(·, 1h)² po 120 ostatnich zamkniętych świecach H1 ). Zmienność z cen zamknięcia, bo ATR okazał się zawodny.
- Zmiany liczymy tylko między świecami bezpośrednio po sobie. Przerwa weekendowa nie wchodzi do zmienności.
- Kierunek s: +1 KUPUJ, −1 SPRZEDAJ, 0 CZEKAJ.
- Wejście: otwarcie pierwszej świecy M15 po t. Wyjście: zamknięcie ostatniej świecy M15 w horyzoncie h.
- Wynik brutto R = s · ( wyjście / wejście − 1 ). Wynik netto = R − koszt.
- Bez stop lossa i bez kapitału: badamy kierunek.
- Na jednym instrumencie nowy sygnał tej samej hipotezy powstaje dopiero po zakończeniu poprzedniego horyzontu.
- Próbę pomijamy, gdy w oknie obliczeń lub horyzoncie brakuje świec albo wypada weekend na Forex. Liczbę pominiętych podajemy.
- Forex: sygnały tylko 8:00–20:00 czasu polskiego, z uwzględnieniem zmiany czasu.

## 3. Hipotezy

### P1. Odwrót po silnym ruchu
- Instrumenty: EUR/USD, GBP/USD, USD/JPY, BTC, ETH, SOL, BNB.
- Chwila t: każda pełna godzina.
- x = r(t, 4h) / ( σ1(t) · √4 )
- s = −1, gdy x ≥ 2; s = +1, gdy x ≤ −2; w pozostałych przypadkach 0.
- Horyzont: 4 godziny.

### P2. Wybicie na otwarciu sesji
- Instrumenty: EUR/USD, GBP/USD, USD/JPY. Dwie sesje badane osobno.
- Londyn: G i D to najwyższe maksimum i najniższe minimum świec M15 z 00:00–08:00 czasu Londynu; szukamy sygnału 08:00–10:00.
- Nowy Jork: G i D z 03:00–08:00 czasu Nowego Jorku; szukamy sygnału 08:00–10:00.
- t: pierwsza świeca M15 w oknie, dla której C(t) > G albo C(t) < D.
- s = +1, gdy C(t) > G; s = −1, gdy C(t) < D. Najwyżej jeden sygnał na sesję dziennie.
- Horyzont: 4 godziny.

### P3. BTC wyprzedza pozostałe kryptowaluty
- Instrumenty: ETH, SOL, BNB. Chwila t: zamknięcie każdej świecy M15.
- rB, rA: zmiana logarytmiczna BTC i badanej monety w tej samej, właśnie zamkniętej świecy M15.
- σB = √( średnia rB² z 480 poprzednich świec M15 ), bez bieżącej.
- β = Σ rA·rB / Σ rB² z tych samych 480 świec, bez bieżącej.
- s = znak(rB), gdy jednocześnie: |rB| ≥ 2,5·σB, β > 0 oraz znak(rB)·rA ≤ 0,5·β·|rB| (moneta wykonała najwyżej połowę typowej reakcji). W pozostałych przypadkach 0.
- Horyzont: 1 godzina.

### P4. Kontynuacja w dłuższym horyzoncie
- Instrumenty: wszystkie siedem. Chwila t: codziennie o 08:00 czasu Londynu.
- m = r(t, 24h) / ( σ1(t) · √24 )
- s = znak(m), gdy |m| ≥ 1; w pozostałych przypadkach 0.
- Horyzont: 24 godziny. Forex: sygnały od wtorku do czwartku, żeby ani okno, ani horyzont nie obejmowały weekendu.

## 4. Koszty: zawsze za wejście i wyjście razem
| | Podstawowy | Pesymistyczny |
|---|---|---|
| EUR/USD | spread 0,98 + poślizg 0,4 = **1,38 pipsa** | 2,76 pipsa |
| GBP/USD | 1,65 + 0,4 = **2,05 pipsa** | 4,10 pipsa |
| USD/JPY | 1,45 + 0,4 = **1,85 pipsa** | 3,70 pipsa |
| BTC, ETH | prowizja 0,20% + spread 0,001% + poślizg 0,04% = **0,241%** | 0,282% |
| SOL, BNB | 0,20% + 0,02% + 0,04% = **0,26%** | 0,32% |
| P4, opłata za noc | Forex 0,01%, krypto 0,03% | dwa razy więcej |
| Wejście | następna świeca M15 | o jedną świecę M15 później |

W wariancie pesymistycznym podwajamy spread, poślizg i opłatę za noc; prowizja jest stała. Spready Forex: średnie XTB z I kwartału 2026. Poślizg i opłata za noc to **założenia**. Spready krypto pochodzą z pojedynczego odczytu Binance, zaokrąglonego w górę. Pokazujemy też wynik bez kosztów.

## 5. Wielokrotne testowanie
Siedem testów głównych: P1 Forex, P1 krypto, P2 Londyn, P2 Nowy Jork, P3, P4 Forex, P4 krypto.
- Statystyka: średni wynik netto (koszt podstawowy), błąd liczony tygodniami dla wszystkich instrumentów razem, test jednostronny „netto > 0”.
- Poprawka Holma dla siedmiu testów, łączne ryzyko fałszywego odkrycia 5%.
- Średnia grupy nie wystarcza. Każdy instrument jest pokazany i dopuszczany osobno.
- Liczymy i publikujemy wszystkie testy, także nieudane. Każdy późniejszy pomysł zwiększa licznik testów.

## 6. Warunek zaliczenia
**Grupa** zdaje, gdy jednocześnie:
1. okres S: p po poprawce Holma < 0,05 dla wyniku netto;
2. okresy A i B: wynik netto dodatni w każdym, a w A+B razem p < 0,05;
3. co najmniej 300 sygnałów w S.

**Instrument** z tej grupy jest dopuszczony, gdy jednocześnie:
1. wynik netto dodatni osobno w S, A i B;
2. we wszystkich trzech okresach razem p < 0,05;
3. co najmniej 100 sygnałów w S;
4. w wariancie pesymistycznym łączny wynik nie jest ujemny.

Jeśli nic nie zda, wynikiem jest **CZEKAJ**. Nie wybieramy „najlepszej z nieudanych”. Zaliczona hipoteza trafia na zamknięty okres tylko raz i tylko za osobną zgodą.

## 7. Raport dla każdego instrumentu i okresu
Liczba sygnałów i prób pominiętych, kupno i sprzedaż osobno, odsetek ruchów w dobrą stronę, średnio brutto i netto w obu wariantach z przedziałem 95%, profit factor, najdłuższa seria strat, największe obsunięcie sumy wyników w procentach, wynik w kolejnych kwartałach.

## 8. Próby kontrolne przed uruchomieniem
- Rynek losowy: w 200 przebiegach najwyżej ok. 5% ma jakiekolwiek zaliczenie.
- Rynek z ukrytą zależnością dla każdej hipotezy: test ją wykrywa.
- Podmiana przyszłych świec nie zmienia żadnego sygnału.

## 9. Poprawka zakresu (osobne badanie, nie sygnał)
- Obecnie: szerokość = q · ATR14(M15) · g(godzina).
- Kandydat: szerokość = q · σ56 · g(godzina), gdzie σ56 = √( średnia r² z 56 ostatnich zamknięć M15 ).
- q i g uczone tylko na okresie A. Ocena na S, osobno dla siedmiu instrumentów.
- Zdaje, gdy średnia odległość trafności od 90% spada, trafność każdego instrumentu mieści się w 87–93%, a łączny błąd kwantylowy nie rośnie.
- Niezależnie od wyniku silnik zostaje bez zmian do Twojej decyzji.

## 10. Kontrola danych przed badaniem
- Kompletność: brak mniej niż 2% świec w godzinach pracy rynku; lista luk dłuższych niż 2 godziny.
- Duplikaty, sprzeczne i błędne świece: 0 albo opis i usunięcie.
- Strefa czasowa: otwarcie i zamknięcie tygodnia wypada o 17:00 czasu Nowego Jorku także po zmianie czasu.
- Zgodność interwałów: H1 złożone z M15 kontra H1 od dostawcy, co najmniej 99% świec z różnicą do 0,2 pipsa.
- Relacja zmienności zamknięć do ATR w kwartałach.
- Instrument, który nie spełni warunków, nie jest badany, a raport to pokazuje.
