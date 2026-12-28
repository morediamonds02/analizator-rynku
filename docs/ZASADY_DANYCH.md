# Zatwierdzone zasady kontroli danych: H, S, F1, F2, F3

**Zatwierdzone przez właściciela i zamrożone 2026-12-28, przed pobraniem danych.** Zmieniają wyłącznie punkt 11 zasad v3 (`ETAP2_HIPOTEZY.md`, treść nietknięta). P1–P4, koszty, okresy, Holm, E1, E2 i E3 bez zmian. Kod: `badania/bramka.js` i `badania/zdarzenia.js`; dawna kontrola `jakosc26.js` zostaje nietknięta, tylko do porównań. Sum kontrolnych pilnuje test.

| Nr | Zasada | Granica |
|---|---|---|
| **H** | Krypto: w porównywanych godzinach otwarcie i zamknięcie H1 identyczne ze złożonymi z M15. Różnice maksimum i minimum tylko opisane | co najmniej 99,9% przechodzi |
| **S** | Rynki jednej grupy muszą poruszać się w tej samej świecy. Inaczej nie liczymy żadnego z 26 testów | przesunięcie 0 |
| **F1** | Forex: świece z czasu zamkniętego rynku usuwane przed obliczeniami, policzone, zapisane osobno; nie odrzucają pary | zamknięcie piątek 17:00 – niedziela 17:00 Nowego Jorku |
| **F2** | Forex: ciąg braków dotykający otwarcia lub zamknięcia tygodnia opisany osobno, poza limitem 2% i poza jego podstawą | do 4 godzin (16 świec) włącznie; dłuższy liczy się w całości |
| **F3** | Forex: strefa czasowa sprawdzana godziną otwarcia i zamknięcia tygodnia, osobno latem i zimą, z danych **przed** filtracją | patrz niżej |

Bez zmian z punktu 11: braki poniżej 2%, sprzeczne duplikaty 0, błędne świece do 0,01%, świece poza siatką 0, Forex H1 zgodne w 99% do 0,2 pipsa (cztery ceny).

## Szczegóły S
- Rynki dopuszczone, osobno krypto (względem BTC) i Forex (względem EUR/USD). Przesunięcia od −2 h do +2 h co 15 minut.
- Okres S, A i B: najsilniejszy związek przy 0 i co najmniej 0,1. Słabszy oznacza „nie da się potwierdzić” i też zatrzymuje badanie.
- Każdy miesiąc: żadne inne przesunięcie nie może być silniejsze od 0 o więcej niż 0,08.
- Raport podaje tylko przesunięcie, nigdy siłę związku, żeby nie zdradzać wyniku P3.
- Rynek odrzucony z innego powodu nie bierze udziału i nie zatrzymuje pozostałych.

## Szczegóły F3
Otwarcie tygodnia to pierwsza świeca po najdłuższej przerwie między piątkiem 12:00 a poniedziałkiem 12:00 Nowego Jorku; przerwa co najmniej 12 h. Bierzemy medianę, osobno lato i zima. Para nie przechodzi, gdy:
- otwarcie wypada co najmniej 30 minut przed 17:00 albo ponad 4 godziny po;
- otwarcie i zamknięcie są opóźnione o tyle samo, co najmniej 30 minut;
- lato i zima różnią się co najmniej o 30 minut;
- przerwy nie widać w ponad 20% tygodni albo w którejś porze roku jest mniej niż 20 tygodni.

Te szczegóły liczbowe S i F3 ustalił program przed zobaczeniem danych. Po ich zobaczeniu nie wolno ich zmieniać bez zgody i wpisu w erracie.

## Dane surowe i po filtracji
| Plik | Rola |
|---|---|
| katalog części i plik ze `zloz` | **surowe**: plik tylko do odczytu, istniejącego nie nadpisujemy |
| `po-filtracji.json` | dane do obliczeń |
| `usuniete.json` | każda usunięta świeca z jednym powodem |
| `filtracja.metryka.json` | sumy SHA-256 surowych, przefiltrowanych, usuniętych i kodu |
| `RAPORT_FILTRACJI.md` | liczby przed i po |

Program sprawdza bilans: surowe = po filtracji + usunięte, świeca po świecy.
