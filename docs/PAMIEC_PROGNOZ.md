# Zasady pamięci prognoz

Obliczenia są w `js/silnik/ocena.js`. Zapis w telefonie powstanie w Etapie 6 i musi trzymać się tych zasad.

## Zapis jest niezmienny
- Prognoza powstaje raz, z kompletem danych: cena, źródło i czas danych, oceny agentów, Hard Veto, ocena 0–100, poziomy, horyzont, koszt i wersja reguł.
- Brak którejkolwiek wartości to błąd. Nic nie jest uzupełniane później.
- Baza tylko dopisuje rekordy. Wynik trafia do osobnego rekordu, powiązanego sumą kontrolną z prognozą. Suma wykrywa przypadkową lub ręczną zmianę zapisu.
- Poziom oceny wyznaczają reguły o podanej wersji, ustalone w backteście **przed** prognozą. Zmiana reguł daje nową wersję i nie dotyczy starych prognoz.

## KUPUJ i SPRZEDAJ: trzy osobne oceny
1. **Kierunek:** cena na końcu horyzontu względem ceny w chwili prognozy.
2. **Ruch:** czy cena doszła do poziomu oceny przed unieważnieniem. Gdy jedna świeca dotknęła obu, liczy się unieważnienie.
3. **Opłacalność:** wynik w procentach po kosztach obu stron. Bez kwot.

Jeśli cena nie doszła do poziomu wejścia, opłacalności nie liczymy.

## CZEKAJ: osobna metoda
W chwili zapisu ustalane są odległości ruchu i obrony. Po horyzoncie sprawdzamy oba kierunki.
- **Zatrzymany kandydat** (niska jakość lub Hard Veto): „słusznie zatrzymano” albo „zatrzymano dobry scenariusz”.
- **Brak kandydata:** „nie było okazji” albo „była okazja”.

„Była okazja” nie oznacza błędu, bo kierunek znamy dopiero po fakcie. Liczy się porównanie z tym, jak często okazje zdarzają się w losowych chwilach. Wyników CZEKAJ nie wlicza się do trafności KUPUJ i SPRZEDAJ.

## Kiedy nie oceniamy
„Nie do oceny”, gdy brakuje ponad 10 minut z rzędu albo ponad 10% świec, lub gdy zapis został zmieniony. Ocena czeka 15 minut po horyzoncie na spóźnione świece.
