# Analizator rynku (AI Forex 2.0, w budowie)

Analizator rynku Forex i krypto. Nie ma konta, salda ani transakcji. Nie składa zleceń i nie łączy się z brokerem.

| Miejsce | Zawartość |
|---|---|
| `index.html`, `css/app.css` | strona i wygląd |
| `js/silnik/` | czyste obliczenia: wskaźniki, sygnały, prognoza, godziny rynku, ocena prognoz. Bez strony, sieci i zapisu |
| `js/dane.js` | kursy z Twelve Data i Binance |
| `js/app.js` | widok i przyciski |
| `kopia.html` | odczyt i pobranie danych dawnego konta demo |
| `docs/WYNIKI_BADAN.md` | czy sygnały mają wartość na rynku |
| `docs/TESTY_KODU.md` | czy program liczy poprawnie |
| `docs/PLAN_DANYCH_I_KOSZTOW.md` | brakujące dane Forex i koszty |
| `docs/PAMIEC_PROGNOZ.md` | zasady zapisu i oceny prognoz (Etap 6) |
| `tests/` | testy: `node --test tests/*.test.js` oraz `python3 tests/przegladarka.py` |

Po każdej zmianie w `css/` lub `js/` zwiększ numer `?v=` we wszystkich odnośnikach w `index.html`, żeby telefon nie mieszał starych i nowych plików.

Klucza API nie wolno wpisywać do plików. Powrót do poprzedniej wersji: `POWROT.md`.
