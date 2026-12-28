# Testy poprawności kodu

Ten dokument mówi, **czy program liczy to, co powinien**. Nie mówi nic o skuteczności sygnałów (`WYNIKI_BADAN.md`).

| Obszar | Plik | Co sprawdza |
|---|---|---|
| Brak podglądu przyszłości | `tests/kwant.test.js` | wynik nie zmienia się po ucięciu i podmianie późniejszych świec; H1 i H4 widoczne po zamknięciu |
| Jakość danych | `tests/kwant.test.js` | luki, duplikaty, sprzeczne, błędne i nieaktualne świece, weekendy |
| Wskaźniki | `tests/kwant.test.js`, `tests/silnik.test.js` | ADX według niezależnego wzoru, stare wskaźniki identyczne z wersją v1 |
| **Przyjęte zasady** | `tests/kwant.test.js` | odrzucone elementy, H1, H4 i M5 nie zmieniają kierunku; pora dnia zmienia tylko szerokość zakresu |
| Ocena prognoz | `tests/ocena.test.js` | niezmienność zapisu, trzy oceny, CZEKAJ |
| Klucz i dawne dane demo | `tests/klucz-i-dane.test.js` | klucz tylko w pamięci, dane demo nietknięte |
| Aplikacja | `tests/przegladarka.py` | działanie w Chrome na ekranie telefonu, kursy symulowane |

Uruchomienie: `node --test tests/*.test.js` oraz `python3 tests/przegladarka.py`.

Samo badanie też ma próbę kontrolną: na losowym rynku nie przyjmuje żadnego elementu, a na rynku z ukrytym trendem go wykrywa.
