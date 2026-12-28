# Errata do zasad P1–P4 v3

| Poprawka | Stan (2026-12-28) |
|---|---|
| E1 | **zatwierdzona**, blok tygodniowy; dokładny zapis: `ZASADY_E1_E2.md` |
| E2 | **zatwierdzona** nowa wersja (w kodzie E2k): `ZASADY_E1_E2.md`; opis poniżej to pierwsza, zastąpiona propozycja |
| E3 | **przyjęta**, działa we wszystkich 26 testach |
| H, S, F1, F2, F3 | **zatwierdzone** zmiany kontroli danych (punkt 11), wdrożone; dokładny zapis: `ZASADY_DANYCH.md` |
| E4 | propozycja, środowiska nie utworzono |

Status testów wyznaczają zasady v3 z E1, E2 i E3. Wersja v3 bez E1 i E2 służy tylko do porównań.

Zasady v3 pozostają niezmienione (suma kontrolna się zgadza). Poprawki powstały przed pobraniem danych i przed jakimkolwiek wynikiem. Każda tylko zaostrza albo naprawia metodę.

## E1. K3: mieszanie przyszłych reszt zamiast sztucznego BTC
Zastępuje „K3 krok po kroku” z punktu 4.
1. Sygnały P3 liczymy raz, na prawdziwych danych. Ich chwile i kierunki się nie zmieniają.
2. q = rA/σA, gdzie σA pochodzi z 480 poprzednich świec. Wynik monety: y, od wejścia do końca horyzontu.
3. Regresja na wszystkich świecach badanego okresu: y/σA = b0 + b1·q + b2·q·min(|q|, 5) + e. Usuwa wpływ własnego ruchu monety.
4. Reszty e mieszamy całymi **tygodniami**, w obrębie tego samego półrocza. Świeca trafia zawsze na ten sam dzień tygodnia i godzinę.
5. y* = σA·( b0 + b1·q + b2·q·min(|q|, 5) + e* ).
6. T = średnia s·y podzielona przez błąd liczony tygodniami; T* tak samo z y*.
7. 10 000 powtórzeń, p = (1 + liczba T* ≥ T) / 10 001. Warunek p < 0,05, poza listą 26.
8. S, A i B liczymy całkowicie osobno, na osobnych wycinkach danych.

## E2. Przedziały i wartości p: zasada najostrożniejsza
Dotyczy wszystkich 26 testów, wyników brutto i netto oraz K1 i K2. Błąd liczymy trzema sposobami:
- tygodniami, rozkład t;
- blokami 4 tygodni, rozkład t;
- kołowym bootstrapem bloków 4 tygodni, 10 000 powtórzeń.

Podajemy **najszerszy przedział i największe p**. Korekta Holma dla 26 testów bez zmian, tylko na ostrożniejszych p.

## E3. Granice okresów
Sygnał, którego horyzont wykracza poza koniec okresu, jest pomijany. Dzięki temu okresy się nie zazębiają, a żaden wynik nie sięga 2026-07-01.

## E4. Klucz
Klucz dostaje dokładnie jeden krok. Sekret leży w środowisku GitHuba `badania`, z ręczną zgodą przed każdym uruchomieniem, a nie w sekretach całego repozytorium.
