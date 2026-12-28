# Zasady badania czterech hipotez, wersja 3 (zamrożona)

**Stan: zamrożone 2026-12-28 po uwagach właściciela. Badanie nie zostało uruchomione i żadnych wyników P1–P4 nie widziano.** Treści nie zmieniamy. Test kodu pilnuje sumy kontrolnej tego pliku. Ewentualny błąd opisujemy osobno w `ETAP2_ERRATA.md`, z datą i skutkiem.

Zmiany względem wersji 2: test randomizacyjny P3 z 10 000 powtórzeń, koszty XRP oznaczone jako szacowane i bez wyliczania z ceny, status NIEWYSTARCZAJĄCE DANE, stały układ raportu.

## 1. Instrumenty
BTC/USDT, ETH/USDT, SOL/USDT, BNB/USDT, XRP/USDT (Binance) oraz EUR/USD, GBP/USD, USD/JPY (Twelve Data). Każdy jest pełnoprawny i oceniany osobno. XRP ma te same reguły, okresy, progi i miejsce w raporcie co pozostałe rynki. Różnią się tylko szacunki kosztów.

| Hipoteza | Instrumenty | Testy |
|---|---|---|
| P1 Odwrót | wszystkie 8 | 8 |
| P2 Wybicie sesji | EUR/USD, GBP/USD, USD/JPY × Londyn, Nowy Jork | 6 |
| P3 BTC wyprzedza | ETH, SOL, BNB, XRP | 4 |
| P4 Kontynuacja | wszystkie 8 | 8 |
| **Razem** | | **26** |

## 2. Okresy
| Okres | Daty | Rola |
|---|---|---|
| **S** świeży | 2022-01-01 – 2023-12-31 | główny test; tych wyników nikt nie oglądał |
| **A** | 2024-01-01 – 2025-06-30 | potwierdzenie |
| **B** | 2025-07-01 – 2026-06-30 | potwierdzenie |
| **Zamknięty** | od 2026-07-01 | niepobierany; nie służy do wyboru hipotezy ani parametrów |

Parametry są jedne, zapisane niżej, i nie są dobierane na żadnym okresie. Nie ma wersji zapasowych.
Zastrzeżenie: P1 powstała po obejrzeniu okresów A i B (sygnały zgodne z momentum wypadały tam gorzej), więc dla niej rozstrzyga okres S.

## 3. Oznaczenia
- C(t): cena zamknięcia świecy kończącej się w chwili t. Liczą się tylko świece zamknięte.
- r(t, h) = ln( C(t) / C(t−h) ).
- Zmiany liczymy tylko między świecami bezpośrednio po sobie. Przerwa weekendowa nie wchodzi do zmienności.
- σ1(t) = √( średnia z r(·, 1h)² po 120 ostatnich zamkniętych świecach H1 ).
- s: +1 KUPUJ, −1 SPRZEDAJ, 0 CZEKAJ.
- Wejście: otwarcie pierwszej świecy M15 po t. Wyjście: C(t+h), czyli koniec horyzontu.
- Brutto R = s · ( wyjście / wejście − 1 ). Netto = R − koszt.
- Bez stop lossa i kapitału: badamy kierunek.
- Na jednym instrumencie nowy sygnał tej samej hipotezy powstaje dopiero po zakończeniu poprzedniego horyzontu.
- Próbę pomijamy, gdy w oknie lub horyzoncie brakuje świec albo wypada weekend na Forex. Liczbę pominiętych podajemy.
- Forex: sygnały tylko 8:00–20:00 czasu polskiego, ze zmianą czasu.

## 4. Hipotezy

### P1. Odwrót po silnym ruchu (8 instrumentów)
- t: każda pełna godzina.
- x = r(t, 4h) / ( σ1(t) · √4 )
- s = −1, gdy x ≥ 2; s = +1, gdy x ≤ −2; poza tym 0.
- Horyzont: 4 godziny.

### P2. Wybicie na otwarciu sesji (3 pary Forex, dwie sesje)
Godziny są zawsze lokalne, ze strefami czasowymi z bazy IANA. Nie używamy stałego przesunięcia względem UTC.

| | Londyn `Europe/London` | Nowy Jork `America/New_York` |
|---|---|---|
| Umowne otwarcie | 08:00 lokalnie | 08:00 lokalnie |
| Zakres przed otwarciem | 00:00–08:00, 32 świece M15 | 03:00–08:00, 20 świec M15 |
| Szukanie wybicia | zamknięcia od 08:15 do 10:00, 8 świec | zamknięcia od 08:15 do 10:00, 8 świec |

| Otwarcie | UTC zimą | UTC latem | Czas polski |
|---|---|---|---|
| Londyn | 08:00 | 07:00 | zawsze 09:00 |
| Nowy Jork | 13:00 | 12:00 | 14:00, a przez 2–3 tygodnie w marcu i tydzień na przełomie października i listopada 13:00 |

USA zmienia czas w innym terminie niż Europa, np. w 2026 roku 8 marca, a Europa 29 marca. Test kodu sprawdza dni przed, w dniu i po każdej zmianie czasu od 2022 roku.

- G i D: najwyższe maksimum i najniższe minimum świec z zakresu przed otwarciem.
- t: pierwsze zamknięcie w oknie, dla którego C(t) > G (s = +1) albo C(t) < D (s = −1). Najwyżej jeden sygnał na sesję dziennie.
- Dzień z brakującą świecą w zakresie, oknie lub horyzoncie jest pomijany. Dotyczy to też świąt.
- Horyzont: 4 godziny.

### P3. BTC wyprzedza altcoiny (ETH, SOL, BNB, XRP)
- t: zamknięcie każdej świecy M15.
- rB, rA: zmiana logarytmiczna BTC i badanej monety w tej samej, właśnie zamkniętej świecy.
- σB = √( średnia rB² z 480 poprzednich świec M15 ), bez bieżącej.
- β = Σ rA·rB / Σ rB² z tych samych 480 świec, bez bieżącej.
- s = znak(rB), gdy jednocześnie: |rB| ≥ 2,5·σB, β > 0 oraz znak(rB)·rA ≤ 0,5·β·|rB|. Poza tym 0.
- Horyzont: 1 godzina.

**Czy BTC wnosi coś ponad zwykłą korelację?** Sama korelacja oznacza, że monety ruszają się razem w tej samej chwili. Nie pomaga prognozować. Dlatego P3 musi dodatkowo spełnić wszystkie trzy warunki, osobno dla każdej monety w okresie S (p < 0,05) i z dodatnim znakiem w A i B:
- **K1, nadrabianie:** e = yA − β·yB, gdzie yA i yB to przyszłe zmiany monety i BTC w horyzoncie. Średnia s·e musi być dodatnia. Jeśli zysk znika po odjęciu ruchu BTC, moneta nie nadrabia, tylko dalej płynie z rynkiem.
- **K2, informacja dodatkowa:** regresja yA = a + b1·rB + b2·rA na wszystkich pełnych godzinach. b1 musi być dodatnie przy uwzględnieniu własnego ruchu monety. Błąd liczony tygodniami.
- **K3, test randomizacyjny:** czy wynik jest lepszy niż przy „sztucznym BTC”, który tak samo koreluje z monetą, ale nie niesie żadnej dodatkowej informacji. Wymagane p < 0,05. Opis niżej.

#### K3 krok po kroku
1. Ruch BTC dzielimy na część wspólną z monetą i resztę: rB = γ·rA + u. γ liczymy z 480 poprzednich świec, bez bieżącej.
2. Resztę dzielimy przez bieżącą zmienność monety: v = u / σA, gdzie σA liczymy tak jak σB.
3. Losowo zamieniamy miejscami **całe doby** wartości v, w obrębie tego samego kwartału, osobno dni robocze i weekendy. Zachowuje to porę dnia, serie ruchów w ciągu doby i poziom zmienności. Znika tylko związek reszty z późniejszym ruchem monety.
4. Składamy sztuczny BTC: rB* = γ·rA + v*·σA. Koreluje z monetą jak prawdziwy.
5. Na sztucznym BTC uruchamiamy całą regułę P3 od nowa, z ponownie policzonymi σB i β.
6. Miarą jest T: średnia s·R podzielona przez jej błąd liczony tygodniami. Koszt jest stały, więc nie wpływa na porównanie. Gdy powtórzenie ma mniej niż 30 sygnałów, liczymy T* = 0 i podajemy, ile było takich przypadków.
7. Powtarzamy **10 000 razy**, ze stałym, zapisanym ziarnem losowym.

**Wartość p:** p = ( 1 + liczba powtórzeń, w których T* ≥ T ) / ( 10 000 + 1 ). Jedynka oznacza, że prawdziwy wynik też jest jednym z możliwych układów, więc p nigdy nie wynosi zero. Najmniejsza możliwa wartość to 0,0001. Przy p bliskim 0,05 błąd samego losowania to ok. 0,002.

**200 powtórzeń** wykonujemy wcześniej wyłącznie jako kontrolę programu. Ich wynik nie decyduje o niczym i nie wchodzi do 10 000.

**K3 a korekta Holma to dwie różne rzeczy:**
| | Pytanie | Skąd p | Rola |
|---|---|---|---|
| Test główny (jeden z 26) | Czy wynik po kosztach jest większy od zera? | rozkład t, błąd liczony tygodniami | podlega korekcie Holma |
| K1, K2, K3 | Czy informacja naprawdę pochodzi z BTC? | K1, K2: błąd tygodniami; K3: 10 000 powtórzeń | dodatkowy warunek, poza listą 26 |

Bardzo dobre p z K3 nie zastąpi testu głównego, a zaliczony test główny nie zwalnia z K3. Wyniki K1–K3 pokazujemy dla wszystkich czterech monet, także niezaliczonych. Zamiana 200 przesunięć na 10 000 powtórzeń nie zmienia liczby 26 testów.

### P4. Kontynuacja w dłuższym horyzoncie (8 instrumentów)
- t: codziennie 08:00 czasu Londynu.
- m = r(t, 24h) / ( σ1(t) · √24 )
- s = znak(m), gdy |m| ≥ 1; poza tym 0.
- Horyzont: 24 godziny. Forex: od wtorku do czwartku, żeby okno i horyzont nie obejmowały weekendu.

## 5. Koszty: zawsze za wejście i wyjście razem

### Podstawowe i pesymistyczne
| Instrument | Prowizja | Spread (szacowany) | Poślizg (szacowany) | **Podstawowy** | **Pesymistyczny** |
|---|---|---|---|---|---|
| EUR/USD | – | 0,98 pipsa | 0,4 pipsa | **1,38 pipsa** | 2,76 pipsa |
| GBP/USD | – | 1,65 pipsa | 0,4 pipsa | **2,05 pipsa** | 4,10 pipsa |
| USD/JPY | – | 1,45 pipsa | 0,4 pipsa | **1,85 pipsa** | 3,70 pipsa |
| BTC, ETH | 0,20% | 0,001% | 0,04% | **0,241%** | 0,282% |
| SOL, BNB | 0,20% | 0,02% | 0,04% | **0,26%** | 0,32% |
| **XRP** | 0,20% | 0,03% | 0,06% | **0,29%** | **0,38%** |
| P4: opłata za noc | | | | Forex +0,01%, krypto +0,03% | dwa razy więcej |

W wariancie pesymistycznym spread, poślizg i opłata za noc są podwojone, a prowizja stała. Pokazujemy też wynik bez kosztów.

### Koszty XRP: co wiemy, a co zakładamy
| Składnik | Podstawowy | Pesymistyczny | Status |
|---|---|---|---|
| Prowizja | 0,20% | 0,20% | stawka z cennika Binance dla zwykłego użytkownika, 0,1% na stronę |
| Spread | 0,03% | 0,06% | **SZACOWANY**, nie zmierzony historycznie |
| Poślizg | 0,06% | 0,12% | **SZACOWANY**, nie zmierzony |
| **Razem** | **0,29%** | **0,38%** | założenie, stałe dla wszystkich okresów |

Spreadu z lat 2022–2025 nie znamy i nie wyliczamy go z ceny XRP. Dwa odczyty z 28.12.2026 (0,013%) pokazują tylko, że założenie nie jest zaniżone względem spokojnej chwili tego dnia. Nie są dowodem na przeszłość.

### Pozostałe źródła
- Spread Forex: średnie zmierzone przez XTB w I kwartale 2026. Dla pozostałych okresów to **szacunek**. Spread krypto dla wszystkich monet i wszystkie poślizgi to też **szacunki**. W raporcie każda taka liczba ma oznaczenie „szac.”.
- **Koszty dotyczą Binance.** CFD na krypto w XTB mają inny spread i opłaty.
- **Poślizg i opłata za noc są założeniami.** Dlatego dla każdego instrumentu podamy **koszt graniczny**: przy jakim koszcie średni wynik spada do zera. Od razu widać, ile zapasu zostaje.
- Przed Etapem 4 poślizg zmierzymy na żywo z arkusza zleceń o różnych porach i podczas dużych ruchów.

### Poślizg a wejście 15 minut później
To dwie różne rzeczy:
- **Poślizg** to gorsza cena w tej samej chwili.
- **Opóźnienie** to czas, zanim człowiek zobaczy sygnał i zareaguje. Wariant podstawowy zakłada wejście na otwarciu następnej świecy, czyli niemal od razu. Pesymistyczny zakłada wejście na otwarciu świecy zaczynającej się 15 minut po t. Koniec horyzontu się nie przesuwa, więc na ruch zostaje mniej czasu, np. w P3 45 zamiast 60 minut.
- Jeśli przewaga znika po 15 minutach, w praktyce nie da się z niej skorzystać. Zmiana ceny w tym czasie działa w obie strony, więc opóźnienie nie zawsze pogarsza wynik.

## 6. Wielokrotne testowanie: 26 testów
**Zasada:** do poprawki wlicza się wszystko, co może zostać wybrane jako zwycięzca. Wybrać można parę „hipoteza + instrument”, a w P2 także sesję. To 8 + 6 + 4 + 8 = **26 testów**.

- Bez poprawki szansa, że przy 26 testach coś zaliczy się przypadkiem, to ok. 74%.
- Każdy test: średni wynik netto w okresie S przy koszcie podstawowym, jednostronnie „netto > 0”. Błąd liczony tygodniami, rozkład t.
- **Poprawka Holma:** wartości p ustawiamy od najmniejszej. Najmniejsza musi być poniżej 0,05/26 = 0,0019, druga poniżej 0,05/25 i tak dalej. Przy pierwszej, która nie spełnia progu, zatrzymujemy się i reszta nie zdaje.
- Szansa choćby jednego fałszywego zaliczenia wśród wszystkich 26 wynosi wtedy najwyżej 5%, także gdy rynki są ze sobą powiązane.
- **Czego nie doliczamy i dlaczego:** okresy A i B, wariant pesymistyczny oraz K1–K3 są dodatkowymi warunkami „i jednocześnie”. Mogą tylko utrudnić zaliczenie.
- Kupno i sprzedaż osobno, kwartały i średnie grup są tylko opisem. Nie wolno na ich podstawie niczego wybrać.
- Wcześniej zbadaliśmy 12 elementów w Etapie 2. Prowadzimy łączny licznik: 12 + 26 = 38. Każdy nowy pomysł po obejrzeniu wyników powiększa rodzinę testów i wymaga świeżych danych.

**Cena tej ochrony:** wykryjemy tylko wyraźną przewagę. Małą, ale prawdziwą możemy przeoczyć.

## 7. Warunek zaliczenia pary „hipoteza + instrument”
Wszystkie naraz:
1. okres S: zaliczona w poprawce Holma dla 26 testów, wynik netto przy koszcie podstawowym;
2. okresy A i B: wynik netto dodatni w każdym, a w A+B razem p < 0,05;
3. wariant pesymistyczny (z wejściem 15 minut później): łączny wynik z S+A+B nie jest ujemny;
4. co najmniej 60 sygnałów w S i 150 łącznie;
5. tylko P3: warunki K1, K2 i K3.

### Statusy
| Status | Kiedy | Co wolno powiedzieć |
|---|---|---|
| **ZALICZONA** | wszystkie warunki spełnione | jest powtarzalna przewaga w danych historycznych |
| **NIEZALICZONA** | dość sygnałów, ale warunki niespełnione | nie znaleźliśmy dowodu na przewagę |
| **STRATA POTWIERDZONA** | dość sygnałów, a cały przedział 95% wyniku netto z S+A+B leży poniżej zera | po kosztach reguła traciła |
| **NIEWYSTARCZAJĄCE DANE** | za mało sygnałów w S lub łącznie | **nic nie wiadomo: ani że działa, ani że nie działa** |
| **BRAK DANYCH** | instrument nie przeszedł kontroli jakości | nie badano |

Przy NIEWYSTARCZAJĄCYCH DANYCH pokazujemy liczby i przedział ufności, ale nie wyciągamy wniosku i nie używamy reguły. W poprawce Holma dzielnik pozostaje 26, a taki test dostaje p = 1. Pozostałym testom nie ułatwia to zaliczenia. Progu nie obniżamy po obejrzeniu wyników. Taką hipotezę można wrócić zbadać na nowych danych, jako nowy test.

Średnia grupy niczego nie zalicza. Jeśli nic nie zda, wynikiem jest **CZEKAJ**. Nie wybieramy najlepszej z nieudanych. Zaliczona para trafia na zamknięty okres tylko raz i za osobną zgodą.

## 8. Raport
Dla każdego z 26 testów osobna tabela o stałym układzie, w kolejności z punktu 1, także dla wyników słabych:

| Okres | Sygnały | Pominięte | Przed kosztami | Po kosztach podst. | Po kosztach pesym. | Ruch w dobrą stronę |
|---|---|---|---|---|---|---|
| S 2022–2023 | n | n | średnia [95%] | średnia [95%] | średnia [95%] | % [95%] |
| A 2024 – VI 2025 | … | … | … | … | … | … |
| B VII 2025 – VI 2026 | … | … | … | … | … | … |
| Razem | … | … | … | … | … | … |

Pod tabelą: **status**, p przed poprawką i próg Holma, koszt graniczny, kupno i sprzedaż osobno, profit factor, najdłuższa seria strat, największe obsunięcie sumy wyników w procentach, kwartały. Dla P3 także K1, K2 i K3.

Na początku raportu jest jedna tabela zbiorcza wszystkich 26 testów ze statusami, bez uśredniania rynków. Przedziały 95% są liczone tygodniami. Koszty szacowane mają oznaczenie „szac.”. Wyniki statystyczne są w osobnym dokumencie niż testy kodu.

## 9. Próby kontrolne przed uruchomieniem
- Rynek losowy, 200 przebiegów testu głównego dla 26 par: najwyżej ok. 5% ma jakiekolwiek zaliczenie w okresie S.
- Rynek z ukrytą zależnością dla każdej hipotezy: test ją wykrywa.
- Dla P3 rynek, na którym monety są tylko skorelowane z BTC, bez wyprzedzania: P3 nie może zdać, a p z K3 ma mieć rozkład bliski równomiernemu.
- Podmiana przyszłych świec nie zmienia żadnego sygnału.
- Dni zmiany czasu w P2 i P4.

## 10. Poprawka zakresu (osobne badanie, nie sygnał)
- Obecnie: szerokość = q · ATR14(M15) · g(godzina). Kandydat: szerokość = q · σ56 · g(godzina), gdzie σ56 = √( średnia r² z 56 ostatnich zamknięć M15 ).
- q i g uczone tylko na okresie A. Ocena na S, osobno dla 8 instrumentów.
- Zdaje, gdy średnia odległość trafności od 90% spada, trafność każdego instrumentu mieści się w 87–93%, a łączny błąd kwantylowy nie rośnie.
- Silnik zostaje bez zmian do decyzji właściciela.

## 11. Kontrola danych przed badaniem
- Kompletność: brak mniej niż 2% świec w godzinach pracy rynku; lista luk dłuższych niż 2 godziny.
- Duplikaty, sprzeczne i błędne świece: 0 albo opis i usunięcie.
- Strefa czasowa: otwarcie i zamknięcie tygodnia Forex zgodne z 17:00 czasu Nowego Jorku także po zmianie czasu; wcześniejsze zamknięcia dostawcy opisane.
- Zgodność interwałów: H1 złożone z M15 kontra H1 od dostawcy, co najmniej 99% świec z różnicą do 0,2 pipsa, a dla krypto identyczne.
- Relacja zmienności zamknięć do ATR w kwartałach.
- Instrument, który nie spełni warunków, nie jest badany, ale jego testy zostają w liczniku 26.

## 12. Klucz TD_KEY
Sekret GitHuba czyta tylko proces GitHub Actions. Trafia do Twelve Data w nagłówku `Authorization`. Dostaje go tylko jeden krok, ten pobierający dane. Nie ma go w kodzie, adresach, logach, artefaktach ani na stronie. Po pobraniu osobny krok sprawdza, czy klucz nie znalazł się w pliku danych. Badanie rusza wyłącznie po celowej zmianie pliku `badania/URUCHOM.txt`.
