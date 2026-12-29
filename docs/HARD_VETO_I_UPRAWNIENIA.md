# Test bez trybu produkcyjnego, Hard Veto i test uprawnień (29.12.2026)
**Stan: nic nie uruchomiono na koncie Google. Każde rzeczywiste wejście jest zablokowane. 26 testów badania nie uruchamiano.**

| Część | Plik | Co robi |
|---|---|---|
| Rdzeń testu | `proby/apps-script/Rdzen.js` | `RDZEN_TESTU.cykl()` bez parametrów, tylko stały zestaw `ATRAPY` i zapis `AFTEST_stan`; zawsze `[TEST]` i `TEST-` |
| Hard Veto | `produkcja/HardVeto.js` | jedyna możliwa odpowiedź to `blokada: true`; nic nie jest podłączone |
| Test uprawnień | `proby/uprawnienia/` | tylko `PropertiesService` i `LockService` |

`Produkcja.js` usunięto. Poprzednia wersja miała lukę: rdzeń wywołany wprost z `testy26: true` dawał wejścia (5 w próbie). Teraz odmawia.

## Hard Veto
Decyzja właściciela z 29.12.2026: niepowodzenie globalne blokuje wszystko, niepowodzenie testu pary blokuje tylko tę parę, a żaden rynek nie omija kontroli globalnej.

**Wszystkie 26 zatwierdzonych testów dotyczy pojedynczych rynków.** Testu globalnego wśród nich nie ma i żadnego nie dopisano. Globalna jest kontrola całego zestawu.

| Poziom | Co blokuje |
|---|---|
| Globalny: wszystkie rynki | brak któregoś z 26 wyników, wynik podwójny, uszkodzony, niekompletny lub sprzeczny, nieznany status, złe pochodzenie, naruszona korekta Holma (obejmuje wszystkie 26 naraz) |
| Rynkowy: tylko ten rynek | NIEZALICZONA, STRATA POTWIERDZONA, BRAK DANYCH lub NIEWYSTARCZAJĄCE DANE w którymkolwiek teście tego rynku |

Testy na rynek: BTC 2, ETH, SOL, BNB i XRP po 3, EUR/USD, GBP/USD i USD/JPY po 4. Wejście musi też wskazać test swojego rynku.
Skutek ścisłego odczytania: jeden niezaliczony test pary zatrzymuje także inne, zaliczone hipotezy na tej parze.

Nawet komplet zaliczonych testów niczego nie odblokowuje: potrzebna jest zmiana pliku za osobną zgodą właściciela.

Granice:
- Pole `pochodzenie` to deklaracja, nie dowód. Przed ewentualnym odblokowaniem wyniki trzeba powiązać z sumą SHA-256 raportu badania.
- Blokady nie obejdzie inny kod ani parametr, ale zmieni ją każdy, kto ma prawo edycji pliku.
- Hard Veto działa tylko tam, gdzie zostanie wywołane. Przyszła ścieżka wejść musi je wywoływać i przyjmować wyłącznie `blokada === false`.
- Weta rynkowe (dane, sesja, spread, wiadomości) to nadal Etap 3.

## Uprawnienia
| Usługa | Zakres | Podstawa |
|---|---|---|
| `ScriptApp`: `newTrigger`, `getProjectTriggers`, `deleteTrigger` | `script.scriptapp` | dokumentacja Google, przy każdej z tych funkcji |
| `PropertiesService` | niepotwierdzone | opis metod nie podaje zakresu, ale kurs Google dla dodatku Gmail każe dodać `script.storage` |
| `LockService` | niepotwierdzone | opis metod nie podaje zakresu |

**Zakresów wykrytych przez Google jeszcze nie ma.** Pokaże je tylko Google. Kolejność po zgodzie właściciela, w nowym pustym projekcie:
1. Manifest A (bez `oauthScopes`) i kod. Bez uruchamiania: Przegląd → zakresy OAuth projektu.
2. Manifest B (`oauthScopes: []`) i `SPRAWDZ_UPRAWNIENIA`. Obie usługi działają: zakres niepotrzebny. Błąd wskaże usługę. Dokumentacja nie opisuje pustej listy, więc Google może ją odrzucić.
`script.storage` nie został nigdzie dodany.
