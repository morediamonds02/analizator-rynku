# Raport: zatwierdzone E1 i E2, program pobierania, niezależna kontrola

Wyłącznie sztuczne dane i atrapy API. Żadnego połączenia z giełdą, żadnego klucza.

## 1. Zamrożenie
- Zasady: `ZASADY_E1_E2.md`. Sumy kontrolne zasad i 7 plików kodu: `ZATWIERDZONE.sha256`.
- E2 decyduje o statusie, w P3 razem z E1. v3 jest liczona osobno i tylko pokazywana.
- Kryteria i parametry walidacji mają te same sumy kontrolne co przed symulacją. Po przestawieniu reguły powtórzono 2% prób przedziałów i całego programu: wyniki identyczne co do bajtu.

## 2. Niezależna kontrola E1 i E2
Druga wersja w Pythonie powstała z opisów matematycznych, innymi drogami obliczeń (wzór zamknięty na rozkład t, wyznaczniki, sumy dokładne).
- 2780 porównań (E2, E1, K1, K2, Holm), 0 różnic ponad zaokrąglenie.
- E1 policzono drugi raz z innym generatorem losowym: wartości p zgodne w granicach błędu losowania.
- 12 celowo wprowadzonych błędów, np. zły stopień swobody, blok 6 dób zamiast 7, najwęższy przedział: wykryto wszystkie 12.

## 3. Pokrycie przedziałów E2 w każdym okresie (cel 95%, 5000 prób)
Sprawdzone po zatwierdzeniu, dla informacji. Reguły nie zmieniono.

| Sztuczne sygnały | S | A | B | A+B | Razem | Czułość z raportu, sprawdzona |
|---|---|---|---|---|---|---|
| niezależne, więcej sygnałów w burzliwych tygodniach | 99,0% | 97,7% | 95,5% | 98,6% | 98,0% | 70,9% |
| niezależne, równa liczba sygnałów | 98,9% | 97,9% | 96,1% | 98,6% | 97,9% | 72,2% |
| ok. 100 sygnałów | 99,1% | 98,5% | 96,8% | 98,8% | 97,8% | 72,5% |
| pamięć ok. 3 tygodni (0,7) | 98,4% | 97,4% | 95,1% | 97,9% | 97,2% | 70,3% |
| pamięć ok. 10 tygodni (0,9) | 96,2% | 93,1% | 91,4% | 95,6% | 93,3% | 68,9% |
| strata 1,5% sygnałów | 97,9% | 95,9% | 93,5% | 97,1% | 97,3% | 68,0% |

**Wniosek:** dla S obietnica 95% się utrzymuje. Przy pamięci ok. 10 tygodni A, B i Razem mają 91–93%, a przy rzadkich stratach B ma 93,5%. O zaliczeniu decyduje S i p z A+B, ale na przedziale „Razem” opiera się status STRATA POTWIERDZONA.

## 4. Program pobierania
| Element | Działanie |
|---|---|
| Źródło | publiczne API Binance, bez klucza i konta |
| Zakres | BTC, ETH, SOL, BNB, XRP; M15 i H1; 2022-01-01 – 2026-06-30 |
| Zamek 1 | `badania/ZGODA.json`: `false`, program odmawia |
| Zamek 2 | proces GitHuba rusza dopiero po dodaniu pliku `badania/URUCHOM-KRYPTO.txt` |
| Wznawianie | każda część ma sumę kontrolną; gotowe nie są pobierane drugi raz, uszkodzone są |
| Luki | krótsza odpowiedź przyjęta dopiero po dwóch identycznych odczytach z rzędu |
| Zamknięty okres | świeca od 2026-07-01 przerywa pracę bez zapisu |
| Blokady giełdy | 403, 418, 451: zatrzymanie, bez obchodzenia |

## 5. Wykryte problemy
| Problem | Co zrobiono |
|---|---|
| Połączenie E2 z K3 v3 było możliwe przez złe ustawienie | program odmawia |
| Brakowało relacji zmienności do zasięgu świec z punktu 11 zasad | dodano do raportu jakości |
| Komunikat „zgodne tylko w 100,00%” | podaje liczbę różnych świec |
| Linijka „Czułość” zakładała 80% wykrywalności, próba dała 68–73% | opisana jako ok. 70% |
| Pierwszy tydzień i końcówka okresu nie są mieszane w E1 (0–4 sygnały na okres) | opisane w zasadach, bez zmiany; działa na niekorzyść zaliczenia |
| **Zasada z punktu 11 wymaga identycznych świec H1 dla krypto: jedna różnica odrzuca całą walutę** | bez zmiany, wymaga decyzji właściciela |

## 6. Ograniczenia
1. Atrapa odtwarza znane zachowania API. Prawdziwe może zaskoczyć czymś, czego nie przewidziano.
2. Obie wersje obliczeń napisał ten sam autor. Wspólne złe zrozumienie zasad jest możliwe.
3. Ostrzeżenia o skokach nie odróżniają błędu danych od prawdziwego krachu. Człowiek musi je obejrzeć.
4. Program pobierający Forex nie ma jeszcze wznawiania ani zamka zgody; chroni go brak pliku uruchamiającego i brak sekretu.
5. Identyczne odtworzenie sprawdzono na tej samej wersji Node. Metryka zapisuje wersję i wykryje jej zmianę.
6. Ograniczenia z `WALIDACJA_WYNIKI.md` pozostają w mocy.

## 7. Odtworzenie
```
node badania/przyklad26.js raport.md
node badania/badanie26.js licz raport.md krypto.json forex.json
node badania/badanie26.js odtworz raport.metryka.json krypto.json forex.json
node badania/walidacja/uzupelnienie-okresy.js 5000
```
