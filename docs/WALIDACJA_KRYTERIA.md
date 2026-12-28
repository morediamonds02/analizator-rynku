# Walidacja programu 26 testów: parametry i kryteria

**Zamrożone 2026-12-28, przed końcową symulacją.** Liczby scenariuszy, prób i ziarna: `badania/walidacja/parametry.js`. Sumy kontrolnej obu plików pilnuje test. Próby robocze używały innych ziaren. Po zobaczeniu wyników nic tu nie zmieniamy; niespełnione kryterium zostaje w raporcie jako niespełnione.

## Metody
| Nazwa | Opis | Stan |
|---|---|---|
| **v3** | błąd liczony tygodniami, rozkład t | obowiązująca |
| **E2k** | patrz niżej | eksperymentalna, zastępuje propozycję E2 |
| **K3 v3** | sztuczny BTC, mieszane doby | obowiązująca |
| **K3 E1** | mieszane tygodnie reszt przyszłego wyniku monety, w półroczu | eksperymentalna |

### E2k: reguła ustalona z góry
1. Okres dzielimy na równe części po ok. 13 tygodni (S: 8 części). Z każdej bierzemy średnią. Wartość p: test t na tych średnich, stopnie swobody = liczba części − 1 (Ibragimov i Müller, 2010).
2. To samo liczymy dla części po ok. 17 tygodni (S: 6) i ok. 26 tygodni (S: 4), o ile części jest co najmniej 4.
3. Podawany przedział 95% to **zawsze najszerszy** z trzech. Obok pokazujemy przedział z kwartałów.
4. Holm używa **zawsze p z kwartałów**. Dodatkowo cały podawany przedział w S musi leżeć powyżej zera.
Wyboru nie robi człowiek i nie zależy on od wyniku.

## Kryteria
| Nr | Kryterium |
|---|---|
| C1 | E2k: pokrycie co najmniej 95,0% w każdym scenariuszu typowym, z długą zależnością i z rzadkimi stratami (20 000 prób każdy). Scenariusze skrajne tylko pokazujemy. |
| C2 | E2k: fałszywe zaliczenie przy progu 0,0019 najwyżej 0,25% w scenariuszach typowych i 0,38% w pozostałych (bez skrajnych) |
| C3 | Brak nadmiernej ostrożności w typowych: pokrycie E2k najwyżej 97,5%, a utrata czułości względem v3 najwyżej 15 punktów (przewaga 4,5 błędu średniej) |
| C4 | K3 E1: fałszywe odrzucenia przy 5% najwyżej 6,5% w każdym scenariuszu 0a–0n (2000 prób) |
| C5 | K3 E1: wyniki dla bloków 1, 3, 7 i 14 dób różnią się najwyżej o 3 punkty w każdym scenariuszu. Blok 28 dób pokazujemy. |
| C6 | Cały program, prawdziwy wynik netto = 0: szansa jakiegokolwiek zdania Holma w S najwyżej 6,4%, jakiejkolwiek ZALICZONEJ najwyżej 5% (1000 zestawów rynków, 3 typy) |
| C7 | Żadna ZALICZONA przy mniej niż 60 sygnałach w S lub 150 łącznie |
| C8 | Bardzo duża przewaga (0,6 rozrzutu wyniku ponad koszt; P3: 100% ruchu BTC z opóźnieniem jednej świecy): każdy z 26 testów zaliczony w co najmniej 80% prób, w metodzie v3 i E2k |

## Jak program odczytuje miejsca niedopowiedziane w zasadach v3
Zapisane przed danymi. Nie zmieniają definicji.
- σ1: 120 ostatnich zmian H1 między świecami bezpośrednio po sobie; świeca H1 wymaga czterech świec M15.
- Okno P1 i P4: komplet świec ruchu 4h lub 24h. Okno P3: komplet 480 poprzednich zmian monety i BTC. Po każdej luce P3 milczy więc 5 dób.
- Forex 8:00–20:00 czasu polskiego: obie granice włącznie.
- P4: w dniu, w którym zegar przesuwa się do przodu, poprzedni horyzont jeszcze trwa, więc sygnału nie ma.
- E3: t + horyzont nie może przekroczyć końca okresu. Nakładanie sygnałów liczymy w każdym okresie od nowa.
- Tydzień: kalendarzowy, od poniedziałku.
- „Dodatni znak” K3 w A i B: T większe od średniej T* z powtórzeń.
- K3 v3: rozkład dób na dni robocze i weekendy według UTC.
