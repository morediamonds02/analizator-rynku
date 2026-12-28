# Plan: dane Forex i realistyczne koszty

## Dane GBP/USD i USD/JPY
1. Właściciel dodaje sekret repozytorium `TD_KEY`. Klucz idzie w nagłówku zapytania, nigdy w adresie, i nie trafia do kodu ani logów.
2. Pobieranie M15 i H1 od 2022-01-01 do 2026-06-30 dla trzech par: 40 zapytań na parę, razem 120, ok. 17 minut. Limit to 8 na minutę i 800 na dobę.
3. Krypto z Binance bez klucza, w tym nowy XRP.
4. Skrypt twardo odcina wszystko od 2026-07-01.
5. Kontrola jakości: luki, święta, duplikaty, sprzeczne świece, zmiana relacji zamknięć do ATR w kwartałach (jak dla EUR/USD).
6. Te same zapisane zasady i te same tabele wyników. Bez dobierania parametrów pod nowe pary.
7. Surowych danych nie publikujemy w repozytorium.

Warunek użycia pary: brakuje mniej niż 2% świec w godzinach pracy rynku, a święta są opisane.

## Koszty
Aktualne koszty dla 8 instrumentów, ich źródła i metoda: `ETAP2_HIPOTEZY.md`, punkt 5.
