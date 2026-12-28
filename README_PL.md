# Analizator rynku (AI Forex 2.0, w budowie)

Analiza Forex i krypto z kontem demo. Program podpowiada, ale nie składa zleceń i nie łączy się z brokerem.

| Miejsce | Zawartość |
|---|---|
| `index.html`, `css/app.css` | strona i wygląd |
| `js/silnik/` | czyste obliczenia: wskaźniki, sygnały, prognoza, ryzyko, godziny rynku. Bez strony, sieci i zapisu |
| `js/dane.js` | kursy z Twelve Data i Binance |
| `js/demo.js` | konto demo, kopie, stop loss |
| `js/app.js` | widok i przyciski |
| `kopia.html` | ręczna kopia konta demo |
| `tests/` | testy: `node --test tests/*.test.js` oraz `python3 tests/przegladarka.py` |

Po każdej zmianie w `css/` lub `js/` zwiększ numer `?v=` we wszystkich odnośnikach w `index.html`, żeby telefon nie mieszał starych i nowych plików.

Klucza API nie wolno wpisywać do plików. Powrót do poprzedniej wersji: `POWROT.md`.
