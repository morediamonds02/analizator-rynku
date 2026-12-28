# Plan: dane Forex i realistyczne koszty

## Dane GBP/USD i USD/JPY
1. Właściciel dodaje sekret repozytorium `TD_KEY`. Klucz nie trafia do kodu, a GitHub ukrywa go w logach. Nasze skrypty nie wypisują adresów z kluczem.
2. Pobieranie M15 i H1 od 2023-10-01 do 2026-06-30: 25 zapytań na parę, razem 50. Przerwa 8,5 s, bo limit to 8 na minutę i 800 na dobę.
3. Dane 2022-01 – 2023-09 dla trzech par: ok. 50 zapytań. To nieużywany okres do sprawdzania nowych pomysłów.
4. Skrypt twardo odcina wszystko od 2026-07-01.
5. Kontrola jakości: luki, święta, duplikaty, sprzeczne świece, zmiana relacji zamknięć do ATR w kwartałach (jak dla EUR/USD).
6. Te same zapisane zasady i te same tabele wyników. Bez dobierania parametrów pod nowe pary.
7. Surowych danych nie publikujemy w repozytorium.

Warunek użycia pary: brakuje mniej niż 2% świec w godzinach pracy rynku, a święta są opisane.

## Koszty w backteście
Koszt = spread + prowizja + poślizg, zawsze za **wejście i wyjście razem**.

| Składnik | Forex | Krypto |
|---|---|---|
| Spread | średni XTB z I kw. 2026: EUR/USD 0,98, GBP/USD 1,65, USD/JPY 1,45 pipsa | zmierzony bid/ask z Binance; wariant XTB po wpisaniu przez właściciela |
| Prowizja | brak osobnej w tym wariancie | 0,1% na stronę, razem 0,2% |
| Poślizg (założenie) | 0,2 pipsa na stronę | 0,02% na stronę |
| Późny wieczór i ważne dane (założenie) | spread × 2 | spread i poślizg × 2 |

Trzy warianty: podstawowy, pesymistyczny (spread i poślizg × 2) i zerowy, który pokazuje, czy sygnał ma jakąkolwiek treść. System musi zdać w podstawowym, a wynik pesymistyczny jest zawsze podawany. Założenia trzeba zastąpić pomiarami przed Etapem 4.

Obecne koszty w programie są zbliżone: 1,0, 1,5 i 1,5 pipsa.
