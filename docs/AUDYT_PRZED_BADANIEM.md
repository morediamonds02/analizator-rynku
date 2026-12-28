# Audyt przed badaniem, 2026-12-28

Audyt wykonał ten sam autor co zasady, więc nie jest niezależny w ścisłym sensie. Opiera się na próbach, które można powtórzyć (`badania/audyt-*.js`). Dane są wyłącznie sztuczne: bez historii rynku, bez sekretu.

## 1. P3: test randomizacyjny
Hipoteza zerowa: ruch BTC, poza częścią wspólną z monetą, nic nie mówi o jej przyszłym wyniku. Przy prawdziwej hipotezie zerowej test powinien odrzucać ją w 5% przypadków.

| Sztuczny rynek | v3, doby (260 prób) | E1, tygodnie (660 prób) |
|---|---|---|
| tylko korelacja | 5,8% | 5,0% |
| własna zmienność BTC | 4,6% | 3,5% |
| moneta z odwrotem | 4,2% | 5,5% |
| moneta z kontynuacją | 3,5% | 4,1% |
| słabsza reakcja na duże ruchy | 6,2% | 3,3% |
| odwrót tylko po dużych ruchach | 5,4% | 6,4% |
| ruch BTC podnosi zmienność monety | 3,1% | 4,8% |
| *prawdziwe wyprzedzanie, 5% ruchu BTC* | 10,4% | 9,7% |
| *prawdziwe wyprzedzanie, 12% ruchu BTC* | 14,2% | 15,5% |

Błąd tych odsetków to ok. ±2,7 punktu (v3) i ±1,7 punktu (E1).

| Pytanie | v3 | E1 |
|---|---|---|
| Sztucznie ułatwia odrzucenie? | nie stwierdzono | nie stwierdzono |
| Odtwarza warunki sygnału? | **nie: średnio 365 sygnałów zamiast 151** | tak, sygnały są prawdziwe |
| Autokorelacja w ciągu doby | zachowana | zachowana |
| Grupowanie zmienności po 1 dobie | spada z 0,076 do 0,041 | 0,067 przy tygodniach |
| Grupowanie po 12 godzinach | znika (0,015 → −0,010) | 0,013 |
| Informacja z przyszłości w sygnale | nie, test ucięcia | nie, test ucięcia |
| Przeciek między okresami | nie: kwartały mieszczą się w okresach | nie: osobne wycinki |

Dlaczego v3 dawała za dużo sygnałów: duży ruch BTC przenoszony był na dobę, w której moneta stała, więc warunek „moneta zareagowała słabo” spełniał się zbyt łatwo.

Uwaga o przyszłości: test miesza dane z całego okresu, bo ocenia zakończone badanie. Nie tworzy sygnałów. Same sygnały korzystają tylko z przeszłości.

## 2. Przedziały ufności
104 tygodnie, prawdziwa średnia 0, 12 000 prób na wiersz (bootstrap 3 000). Cel: przedział obejmuje prawdę w 95%, a p < 0,0019 zdarza się w 0,19%.

| Sztuczne sygnały | Zwykły | Tygodnie (v3) | Bootstrap 4 tyg. | **Najostrożniej (E2)** |
|---|---|---|---|---|
| niezależne | 95,2% | 94,8% | 93,1% | **96,5%** |
| zależne w tygodniu | **83,1%** | 94,7% | 92,0% | **96,3%** |
| zależne przez wiele tygodni | **71,7%** | **86,1%** | 89,3% | **92,4%** |
| mało sygnałów, ok. 100 | 94,0% | 94,9% | 92,1% | **96,5%** |
| rzadkie duże straty | 84,4% | 91,8% | 91,0% | **94,8%** |

| Szansa choć jednego fałszywego odkrycia w 26 testach (gdyby testy były niezależne) | Tygodnie (v3) | Najostrożniej (E2) |
|---|---|---|
| przypadek typowy | ok. 5% | ok. 2% |
| rzadkie duże straty | ok. 17% | ok. 7% |
| zależność przez wiele tygodni | **ok. 27%** | **ok. 9%** |

Cena: przedziały E2 są szersze o 11–27%, więc słabsze zjawiska trudniej zaliczyć.

**Długość bloku.** Najdłuższy horyzont to 24 godziny, a σ i warunki sygnału sięgają 5 dni wstecz. Tydzień obejmuje więc bezpośrednie nakładanie się informacji. Blok 4 tygodni dodaje ochronę przed dłuższymi okresami rynku, a wciąż zostawia 26 bloków w okresie S. Dłuższe bloki dałyby ich za mało do wiarygodnego błędu. Długość ustalono przed zobaczeniem danych i nie będzie dobierana.

**Sam block bootstrap nie wystarcza**: przy 104 tygodniach daje za wąskie przedziały (89–93%). Dlatego jest jedną z trzech metod.

**W raporcie:** brutto i netto osobno, np. `+0,012% [−0,031%; +0,055%]`, z liczbą sygnałów i tygodni z sygnałem. Koszt jest stały, więc przesuwa przedział netto. W wariancie pesymistycznym przedział liczony jest od nowa, bo zmienia się wejście.

## 3. Klucz
Wyniki i poprawki: `tests/badanie-zasady.test.js`, proces „Sprawdzenie sposobu użycia klucza”.

| Znaleziony problem | Poprawka |
|---|---|
| Sekret repozytorium mógłby odczytać każdy proces dodany przez kogoś z prawem zapisu | środowisko `badania` z ręczną zgodą i ograniczeniem do jednej gałęzi |
| Trzy procesy lub kroki sięgały do sekretu | jeden krok w jednym procesie |
| Klucz przekazywany programowi `grep` w poleceniu | sprawdzenie wewnątrz programu |
| Cudze akcje wskazane numerem, który można podmienić | przypięte do dokładnej wersji; przed użyciem klucza nie działa żadna |
| Klucz z enterem lub spacją mógłby trafić do komunikatu błędu | przycięcie i kontrola formatu bez pokazywania |
| Przekierowanie na inny adres | odrzucane |

| Miejsce | Wynik kontroli |
|---|---|
| Logi | cztery przynęty (zły klucz, enter, spacja, awaria sieci z kluczem w treści błędu): żaden wyciek |
| Pull requesty | proces z kluczem na nie nie reaguje; GitHub nie daje sekretów procesom z cudzych kopii |
| Artefakty i pliki | brak artefaktów; plik z danymi nie powstanie, jeśli zawierałby klucz |
| Historia Git | brak ciągów o wyglądzie klucza poza jawnie fałszywym z testów |
| Pages i przeglądarka | strona nie zawiera klucza ani odwołania do sekretu |

Uwaga: jeśli środowisko `badania` nie zostanie utworzone ręcznie, GitHub założy je sam **bez ochrony**. Trzeba je ustawić przed dodaniem klucza. Sekret nie może równocześnie leżeć w sekretach repozytorium.

Osobna sprawa: wersja na `main` wysyła klucz wpisany ręcznie w programie w adresie zapytania. Poprawka jest tylko na gałęzi testowej.

## 4. Protokół bez zmian
Zasady v3 mają tę samą sumę kontrolną. 26 testów (8+6+4+8), Holm 0,05/26, okresy S/A/B, koszty, progi 60 i 150 sygnałów oraz zamknięty okres od 2026-07-01 są niezmienione.

## 5. Czego nie można zagwarantować
1. Sztuczne rynki nie obejmują wszystkich zachowań prawdziwych.
2. Przy bardzo długich zależnościach nawet E2 daje ok. 92% zamiast 95%.
3. **P3 ma małą czułość.** Prawdziwe wyprzedzanie rzędu 5–12% ruchu BTC wykrywa w 10–16% przypadków. Brak zaliczenia nie dowodzi braku zjawiska.
4. Monety wybrano dziś, znając ich dalsze losy. Te, które upadły, nie są badane.
5. Pomysły P1–P4 są znane z literatury i z ogólnej wiedzy o rynku, więc okres 2022–2023 nie jest całkowicie „niewidziany”. W pełni niezależny jest dopiero zamknięty okres i dane na żywo.
6. Dostawca mógł później poprawić dawne świece.
7. Spready i poślizgi z przeszłości są szacowane.
8. Ustawień konta GitHub nie da się stąd sprawdzić: lista osób z dostępem, zgody na procesy z zewnątrz, istnienie środowiska `badania`.
9. GitHub, Twelve Data i telefon właściciela są poza naszą kontrolą. Klucz jest darmowy i można go w każdej chwili wymienić.
10. **Program liczący 26 testów jeszcze nie istnieje.** Gotowe i sprawdzone są jego części statystyczne (E1, E2) oraz program pobierający dane. Całość, razem z E3, trzeba napisać i sprawdzić na sztucznych danych, zanim zobaczy prawdziwe.
