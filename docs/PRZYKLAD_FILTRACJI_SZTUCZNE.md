# Filtracja danych (dane SZTUCZNE)

| Plik | Rola | SHA-256 |
|---|---|---|
| surowe-sztuczne.json | **surowy, niezmieniony** | `103e26435659a9d664b6c90dfb3588c5c91c7ee3b562b88743391162da817608` |
| po-filtracji.json | po filtracji | `642d7373ecd20769c4df99efbf485c6de58ab1945996a05fe8916c741f628c8c` |
| usuniete.json | usunięte świece z powodem | `74aad20aa9cde313b348f0c10016a56f736ecdf390568de545e6576169be4ed4` |

## Świece przed i po

| Rynek | Interwał | Przed | Po | Usunięte | Poza okresem lub siatką | Rynek zamknięty | Błędna świeca | Duplikat identyczny | Duplikat sprzeczny |
|---|---|---|---|---|---|---|---|---|---|
| BTC/USDT | M15 | 157626 | 157626 | 0 | – | – | – | – | – |
| BTC/USDT | H1 | 39405 | 39405 | 0 | – | – | – | – | – |
| ETH/USDT | M15 | 157562 | 157561 | 1 | – | – | – | 1 | – |
| ETH/USDT | H1 | 39393 | 39393 | 0 | – | – | – | – | – |
| SOL/USDT | M15 | 153617 | 153617 | 0 | – | – | – | – | – |
| SOL/USDT | H1 | 39403 | 39403 | 0 | – | – | – | – | – |
| BNB/USDT | M15 | 157581 | 157580 | 1 | – | – | 1 | – | – |
| BNB/USDT | H1 | 39388 | 39388 | 0 | – | – | – | – | – |
| XRP/USDT | M15 | 157596 | 157596 | 0 | – | – | – | – | – |
| XRP/USDT | H1 | 39397 | 39397 | 0 | – | – | – | – | – |
| EUR/USD | M15 | 120940 | 112516 | 8424 | – | 8424 | – | – | – |
| EUR/USD | H1 | 28127 | 28127 | 0 | – | – | – | – | – |
| GBP/USD | M15 | 119064 | 110640 | 8424 | – | 8424 | – | – | – |
| GBP/USD | H1 | 28126 | 28126 | 0 | – | – | – | – | – |
| USD/JPY | M15 | 120943 | 112519 | 8424 | – | 8424 | – | – | – |
| USD/JPY | H1 | 28129 | 28129 | 0 | – | – | – | – | – |

Bilans zgodny: każda surowa świeca jest dokładnie raz po filtracji albo wśród usuniętych.

## Decyzje

- BTC/USDT: dopuszczony
- ETH/USDT: dopuszczony
- SOL/USDT: **odrzucony**: brakuje 2,55% świec
- BNB/USDT: dopuszczony
- XRP/USDT: dopuszczony
- EUR/USD: dopuszczony
- GBP/USD: dopuszczony
- USD/JPY: dopuszczony

**Synchronizacja:** zgodna.
