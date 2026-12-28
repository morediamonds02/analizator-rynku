# Raport końcowy: dane krypto

2026-12-28. Bez sygnałów, bez 26 testów, bez zmian zasad i `main`. Weryfikacja archiwów nie łączyła się z Binance i nie wymagała otwarcia żadnego zamka.

## 1. Zasada H: 39 406 z 39 407
- Jedyna niepoliczona godzina to **2023-03-24 12:00 UTC**, ta sama u pięciu walut. To nie jest różnica cen.
- H1 z 12:00 istnieje, ale brakuje M15 z 12:45, bo giełda nie działała. Zasada H porównuje tylko godziny z kompletem czterech M15, więc tej nie ma w podstawie.
- Podstawa zasady H: 39 406 godzin, zgodnych 39 406, czyli 100%. Gdyby tę godzinę liczyć jako niezgodną, byłoby 99,997%, nadal powyżej 99,9%.
- Obecne trzy M15 i ta świeca H1 mają tę samą stałą cenę i zerowy obrót, więc nic nie wskazuje na sprzeczność.
- Błąd był w opisie tabeli: porównywała zgodne godziny ze wszystkimi świecami H1, zamiast z porównywalnymi. Nagłówki poprawiono.
- Godzina 13:00 nie ma ani H1, ani żadnej M15.

## 2. Niezależność sum SHA-256
| Kontrola | Poprzednio | Teraz |
|---|---|---|
| Suma archiwum i manifestu | program systemowy `sha256sum`, w tym samym procesie co pobranie | policzona od nowa z zapisanego archiwum |
| Sumy 990 części | zapisane przez program pobierający i sprawdzane jego kodem | policzone od nowa z zawartości, w Pythonie |
| Suma złożonych danych | plik złożony kodem projektu | plik odtworzony własnym kodem w Pythonie, suma ta sama |
| Porównanie | kod projektu, świeca po świecy | bajt po bajcie i świeca po świecy, w Pythonie |

Program `tests/weryfikacja_archiwow.py` używa tylko biblioteki standardowej, nie korzysta z kodu projektu i działał z odciętą siecią. Testy na podmienionej świecy, brakującej części i złej sumie potwierdzają, że zgłasza niezgodność.

**Granice niezależności:** oba programy napisał ten sam autor. Archiwa powstały w procesach pobierania, więc weryfikacja potwierdza ich zawartość, a nie to, co dokładnie wysłał serwer. Zgodność dwóch osobnych pobrań to wspiera, ale nie zastępuje niezależnego źródła cen.

## 3. Stan danych
- Pięć walut dopuszczonych. Na walutę brakuje 5 świec M15 i 1 świecy H1, wszystko z 24 marca 2023.
- Nadal nie wiadomo, czy Binance poprawi historię później.

---

## Niezależna weryfikacja archiwów

### Archiwum 1

- SHA-256 pliku: `0eb56dfa14c424096b15805727f533b8845eda4c3b477076948d7b8bb7cfe966`, oczekiwana: zgodne
- SHA-256 manifestu: `1e221fb2ea28bc799db4adb8dbd4b16c7c909099596736c0fc54cfca88cfdb03`
- Pliki: 991 (manifest i 990 części); plan: 990 części: zgodne
- Sumy części policzone od nowa z zawartości i zgodne z manifestem: 990 z 990
- Świece: 985170
- SHA-256 złożonych danych, odtworzona: `5d3878f7e1455591d3ea0389e3548570d65613ed534aa210c99e0c0a942249eb`

### Archiwum 2

- SHA-256 pliku: `6a544cfce6d40bd0c2138debc758612e4c7cb4010493ca972daee55e30f354b7`, oczekiwana: zgodne
- SHA-256 manifestu: `1e221fb2ea28bc799db4adb8dbd4b16c7c909099596736c0fc54cfca88cfdb03`
- Pliki: 991 (manifest i 990 części); plan: 990 części: zgodne
- Sumy części policzone od nowa z zawartości i zgodne z manifestem: 990 z 990
- Świece: 985170
- SHA-256 złożonych danych, odtworzona: `5d3878f7e1455591d3ea0389e3548570d65613ed534aa210c99e0c0a942249eb`

### Porównanie zawartości

- Pliki identyczne bajt po bajcie: 991 z 991; łącznie 105778034 bajtów po rozpakowaniu
- Świece porównane pole po polu (OHLCV i czas zamknięcia): 985170, różnych: 0

### Zasada H: każda godzina osobno, arytmetyka dziesiętna

| Waluta | Godziny w okresie | Świece H1 | Pełne, porównane | Zgodne Open i Close | Zgodne całe OHLCV | Nieporównane | Bez H1 |
|---|---|---|---|---|---|---|---|
| BTC/USDT | 39408 | 39407 | 39406 | 39406 | 39406 | 1 | 1 |
| ETH/USDT | 39408 | 39407 | 39406 | 39406 | 39406 | 1 | 1 |
| SOL/USDT | 39408 | 39407 | 39406 | 39406 | 39406 | 1 | 1 |
| BNB/USDT | 39408 | 39407 | 39406 | 39406 | 39406 | 1 | 1 |
| XRP/USDT | 39408 | 39407 | 39406 | 39406 | 39406 | 1 | 1 |

#### Godziny inne niż pełne i zgodne

- **BTC/USDT, godzina 2023-03-24 12:00:** H1 jest, M15 3 z 4, brakuje 12:45. H1: Open 28080.00000000, High 28080.00000000, Low 28080.00000000, Close 28080.00000000, Volume 0.00000000, trwa 39.7 min. Obecne M15: 12:00 O 28080.00000000 H 28080.00000000 L 28080.00000000 C 28080.00000000 V 0.00000000, 15.0 min; 12:15 O 28080.00000000 H 28080.00000000 L 28080.00000000 C 28080.00000000 V 0.00000000, 15.0 min; 12:30 O 28080.00000000 H 28080.00000000 L 28080.00000000 C 28080.00000000 V 0.00000000, 9.7 min
- BTC/USDT, godzina 2023-03-24 13:00: nie ma świecy H1, świec M15: 0 z 4
- **ETH/USDT, godzina 2023-03-24 12:00:** H1 jest, M15 3 z 4, brakuje 12:45. H1: Open 1789.52000000, High 1789.52000000, Low 1789.52000000, Close 1789.52000000, Volume 0.00000000, trwa 39.7 min. Obecne M15: 12:00 O 1789.52000000 H 1789.52000000 L 1789.52000000 C 1789.52000000 V 0.00000000, 15.0 min; 12:15 O 1789.52000000 H 1789.52000000 L 1789.52000000 C 1789.52000000 V 0.00000000, 15.0 min; 12:30 O 1789.52000000 H 1789.52000000 L 1789.52000000 C 1789.52000000 V 0.00000000, 9.7 min
- ETH/USDT, godzina 2023-03-24 13:00: nie ma świecy H1, świec M15: 0 z 4
- **SOL/USDT, godzina 2023-03-24 12:00:** H1 jest, M15 3 z 4, brakuje 12:45. H1: Open 21.73000000, High 21.73000000, Low 21.73000000, Close 21.73000000, Volume 0.00000000, trwa 39.8 min. Obecne M15: 12:00 O 21.73000000 H 21.73000000 L 21.73000000 C 21.73000000 V 0.00000000, 15.0 min; 12:15 O 21.73000000 H 21.73000000 L 21.73000000 C 21.73000000 V 0.00000000, 15.0 min; 12:30 O 21.73000000 H 21.73000000 L 21.73000000 C 21.73000000 V 0.00000000, 9.8 min
- SOL/USDT, godzina 2023-03-24 13:00: nie ma świecy H1, świec M15: 0 z 4
- **BNB/USDT, godzina 2023-03-24 12:00:** H1 jest, M15 3 z 4, brakuje 12:45. H1: Open 323.80000000, High 323.80000000, Low 323.80000000, Close 323.80000000, Volume 0.00000000, trwa 39.7 min. Obecne M15: 12:00 O 323.80000000 H 323.80000000 L 323.80000000 C 323.80000000 V 0.00000000, 15.0 min; 12:15 O 323.80000000 H 323.80000000 L 323.80000000 C 323.80000000 V 0.00000000, 15.0 min; 12:30 O 323.80000000 H 323.80000000 L 323.80000000 C 323.80000000 V 0.00000000, 9.7 min
- BNB/USDT, godzina 2023-03-24 13:00: nie ma świecy H1, świec M15: 0 z 4
- **XRP/USDT, godzina 2023-03-24 12:00:** H1 jest, M15 3 z 4, brakuje 12:45. H1: Open 0.42920000, High 0.42920000, Low 0.42920000, Close 0.42920000, Volume 0.00000000, trwa 39.8 min. Obecne M15: 12:00 O 0.42920000 H 0.42920000 L 0.42920000 C 0.42920000 V 0.00000000, 15.0 min; 12:15 O 0.42920000 H 0.42920000 L 0.42920000 C 0.42920000 V 0.00000000, 15.0 min; 12:30 O 0.42920000 H 0.42920000 L 0.42920000 C 0.42920000 V 0.00000000, 9.8 min
- XRP/USDT, godzina 2023-03-24 13:00: nie ma świecy H1, świec M15: 0 z 4

**Wynik: wszystkie kontrole zgodne.**
