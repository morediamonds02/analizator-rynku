# Dwa pobrania krypto tego samego dnia: raport porównawczy

Data: 2026-12-28. Zgoda właściciela: 21:28 i 21:30. Cel: powtarzalność API, integralność transmisji i zgodność danych. **Zgodność nie dowodzi, że Binance nie poprawi później danych historycznych.** Nie liczono sygnałów ani 26 testów.

| | Pierwsze | Drugie |
|---|---|---|
| Proces GitHuba | 52375469071 | 52379779192 |
| SHA-256 archiwum | `0eb56dfa14c424096b15805727f533b8845eda4c3b477076948d7b8bb7cfe966` | `6a544cfce6d40bd0c2138debc758612e4c7cb4010493ca972daee55e30f354b7` |
| SHA-256 manifestu (sumy 990 części) | `1e221fb2ea28bc799db4adb8dbd4b16c7c909099596736c0fc54cfca88cfdb03` | ta sama |
| SHA-256 złożonych danych | `5d3878f7e1455591d3ea0389e3548570d65613ed534aa210c99e0c0a942249eb` | ta sama |

Sumy archiwów różnią się, bo plik `.tar.gz` zapisuje też nazwę folderu i czas utworzenia. Zawartość jest identyczna.

## 1. Zgodność obu pobrań
985 170 świec (M15 i H1, pięć walut), wszystkie identyczne: Open, High, Low, Close, Volume i czas zamknięcia. W każdym pobraniu wszystkie godziny z kompletem M15 zgadzają się z H1, także w obrocie.

## 2. Niestabilność API lub transmisji
- Różnic między pobraniami: 0. Odpowiedzi niestabilnych (ponad 2 odczyty): 0 w obu.
- W drugim pobraniu nie było ani jednego ponowienia po błędzie. W pierwszym program jeszcze nie zapisywał ponowień, więc tego nie wiadomo.
- Wcześniejsza, zatrzymana próba nie była niestabilnością: program źle traktował świecę urwaną przez awarię giełdy.

## 3. Braki i zmiany w danych historycznych
- Zmiany między pobraniami: 0 korekt, 0 świec znikających lub nowych, 0 zmian technicznych, 0 rozbieżności nierozstrzygniętych.
- Braki, takie same w obu: 5 świec M15 (12:45–13:45) i 1 świeca H1 (13:00) na walutę, 24 marca 2023.

## 4. Czego nie da się jeszcze zweryfikować
- Czy Binance poprawi historię w kolejnych dniach lub miesiącach.
- Czy dane były poprawiane przed 28 grudnia 2026; mamy tylko wersję z tego dnia.
- Czy ceny są zgodne z niezależnym źródłem; oba pobrania i oba interwały pochodzą z Binance.

Trzecia kontrola: po kilku dniach, za osobną zgodą.

---

## Porównanie dwóch pobrań krypto

### Wynik

**Oba zestawy są identyczne: każda świeca, każde pole OHLCV i każdy czas zamknięcia.**

| Kategoria | Świece |
|---|---|
| Rzeczywista korekta historyczna | 0 |
| Brak danych w jednym z pobrań | 0 |
| Zmiana techniczna | 0 |
| Rozbieżność nierozstrzygnięta | 0 |

| Suma SHA-256 treści (wszystkie części po kolei) | |
|---|---|
| Pierwsze | `7706c63888c03ee58324f3e2525458bc457534483148714b607aa1bab56dcfb3` |
| Drugie | `7706c63888c03ee58324f3e2525458bc457534483148714b607aa1bab56dcfb3` |

### Świeca po świecy

| Waluta | Interwał | Pierwsze | Drugie | Porównane | Identyczne | Open | High | Low | Close | Volume | Czas zamknięcia |
|---|---|---|---|---|---|---|---|---|---|---|---|
| BTC/USDT | M15 | 157627 | 157627 | 157627 | 157627 | 0 | 0 | 0 | 0 | 0 | 0 |
| BTC/USDT | H1 | 39407 | 39407 | 39407 | 39407 | 0 | 0 | 0 | 0 | 0 | 0 |
| ETH/USDT | M15 | 157627 | 157627 | 157627 | 157627 | 0 | 0 | 0 | 0 | 0 | 0 |
| ETH/USDT | H1 | 39407 | 39407 | 39407 | 39407 | 0 | 0 | 0 | 0 | 0 | 0 |
| SOL/USDT | M15 | 157627 | 157627 | 157627 | 157627 | 0 | 0 | 0 | 0 | 0 | 0 |
| SOL/USDT | H1 | 39407 | 39407 | 39407 | 39407 | 0 | 0 | 0 | 0 | 0 | 0 |
| BNB/USDT | M15 | 157627 | 157627 | 157627 | 157627 | 0 | 0 | 0 | 0 | 0 | 0 |
| BNB/USDT | H1 | 39407 | 39407 | 39407 | 39407 | 0 | 0 | 0 | 0 | 0 | 0 |
| XRP/USDT | M15 | 157627 | 157627 | 157627 | 157627 | 0 | 0 | 0 | 0 | 0 | 0 |
| XRP/USDT | H1 | 39407 | 39407 | 39407 | 39407 | 0 | 0 | 0 | 0 | 0 | 0 |

Kolumny Open do czasu zamknięcia: liczba świec z różnicą w tym polu.

### Stabilność odpowiedzi

Część krótsza niż zamówiona jest czytana ponownie. Dokładnie 2 odczyty oznaczają, że powtórka była identyczna. Więcej odczytów to niestabilna odpowiedź.

| Pobranie | Części | Krótsze, potwierdzone 2 odczytami | Niestabilne (ponad 2 odczyty) |
|---|---|---|---|
| Pierwsze | 990 | 10 | 0 |
| Drugie | 990 | 10 | 0 |

### Przerwa Binance, 24 marca 2023, świece M15 (UTC)

| Otwarcie | BTC/USDT | ETH/USDT | SOL/USDT | BNB/USDT | XRP/USDT |
|---|---|---|---|---|---|
| 11:00 | zwykła | zwykła | zwykła | zwykła | zwykła |
| 11:15 | zwykła | zwykła | zwykła | zwykła | zwykła |
| 11:30 | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena |
| 11:45 | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena |
| 12:00 | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena |
| 12:15 | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena | bez obrotu, stała cena |
| 12:30 | bez obrotu, 9,7 min, stała cena | bez obrotu, 9,7 min, stała cena | bez obrotu, 9,8 min, stała cena | bez obrotu, 9,7 min, stała cena | bez obrotu, 9,8 min, stała cena |
| 12:45 | **brak** | **brak** | **brak** | **brak** | **brak** |
| 13:00 | **brak** | **brak** | **brak** | **brak** | **brak** |
| 13:15 | **brak** | **brak** | **brak** | **brak** | **brak** |
| 13:30 | **brak** | **brak** | **brak** | **brak** | **brak** |
| 13:45 | **brak** | **brak** | **brak** | **brak** | **brak** |
| 14:00 | zwykła | zwykła | zwykła | zwykła | zwykła |
| 14:15 | zwykła | zwykła | zwykła | zwykła | zwykła |
| 14:30 | zwykła | zwykła | zwykła | zwykła | zwykła |
| 14:45 | zwykła | zwykła | zwykła | zwykła | zwykła |

Wszystkie te świece i braki są w obu pobraniach takie same.

### Zgodność M15 i H1 w obu pobraniach, z obrotem

| Waluta | Świece H1 | Porównywalne (komplet M15) | Zgodne w pierwszym | Zgodne w drugim |
|---|---|---|---|---|
| BTC/USDT | 39407 | 39406 | 39406 | 39406 |
| ETH/USDT | 39407 | 39406 | 39406 | 39406 |
| SOL/USDT | 39407 | 39406 | 39406 | 39406 |
| BNB/USDT | 39407 | 39406 | 39406 | 39406 |
| XRP/USDT | 39407 | 39406 | 39406 | 39406 |

Jedyna nieporównywalna godzina to 2023-03-24 12:00 UTC: brakuje M15 z 12:45. Szczegóły: `RAPORT_KONCOWY_KRYPTO.md`.
