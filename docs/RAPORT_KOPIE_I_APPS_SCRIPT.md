# Kopie archiwów, sygnały bez cen i próba Apps Script (29.12.2026)
Bez kluczy, sekretów, nowych notowań i zmian w `main`. Okresy, zasady i wcześniejsze wyniki nietknięte. 26 testów nieuruchomionych. Publicznych kopii nie usunięto.

## 1. Kopie archiwów Binance
Miejsce: prywatne `analizator-dane`, wydanie `krypto-2022-2026`. Przebieg 52486026328: jedno zadanie kopiuje, drugie pobiera od nowa oryginały i kopie i porównuje je niezależnym programem przy odciętej sieci.

| | krypto-surowe | krypto-surowe-2 |
|---|---|---|
| SHA-256 | `0eb56dfa…7cfe966` | `6a544cfc…30f354b7` |
| Bajty, oryginał / kopia | 23 116 358 / 23 116 358 | 23 116 113 / 23 116 113 |
| Pliki, oryginał / kopia | 991 / 991 | 991 / 991 |
| Po rozpakowaniu | 105 778 034 / 105 778 034 | 105 778 034 / 105 778 034 |
| Bajt po bajcie, suma każdego pliku, manifest | zgodne | zgodne |

Prywatność sprawdzona przed zapisem i po nim. Wydania nie mają daty wygaśnięcia, artefakty publiczne wygasają 28.03.2027. Oba miejsca są na GitHubie, więc nie zastępuje to kopii poza nim. Kopie nie są zaszyfrowane.
Do skopiowania dodano proces i narzędzie na osobnej gałęzi `kopia-krypto` prywatnego repozytorium.

## 2. Sygnały bez cen
`proby/apps-script/Wiadomosc.js`: para, LONG/SHORT, odległości w %, termin ważności, numer. Zapora odrzuca wiadomość, w której znajdzie cenę prognozy. Ten sam format obejmuje na razie także krypto. CZEKAJ nie daje wiadomości. Niczego nie wysyłano, bota nie utworzono.

## 3. Próba Google Apps Script
Wykonana w **naśladowanym środowisku** na komputerze roboczym, nie na serwerach Google: do tego potrzebne byłoby konto właściciela.

Potwierdzone na sztucznych świecach:
- silnik działa bez zmian i daje identyczne wyniki;
- 8 rynków po 1000 świec: mediana 0,64 s, najdłużej 0,73 s. Przy 96 uruchomieniach ok. 1,2 min z 90 dziennie;
- podwójne, opóźnione i pominięte uruchomienia nie powielają sygnałów; wejście spóźnione ponad 10 minut nie wychodzi;
- awaria Telegrama: wyjście ponawiane przez dobę; złe dane jednego rynku nie zatrzymują pozostałych;
- po nagłym wyłączeniu praca jest kończona przy następnym uruchomieniu. Wyłączenie tuż po wysłaniu może dać jedną powtórkę z tym samym numerem;
- program milczy, dopóki `dopuszczone` jest wyłączone.

Znaleziony i poprawiony błąd: przy dłuższej awarii Telegrama wiadomość o wyjściu mogła przepaść.

**Niesprawdzone:** prawdziwa szybkość i opóźnienia Google, dostęp stamtąd do Binance i Twelve Data, prawdziwy Telegram. Poziomy w próbie są sztuczne i nie są propozycją strategii.

## 4. Darmowa praca bez nadzoru
| Miejsce | Ocena |
|---|---|
| **Google Apps Script** | najlepszy kandydat: bez karty i serwera, minimalna obsługa. Bez gwarancji punktualności |
| Oracle Cloud, Google Cloud (darmowa maszyna) | wymagają karty; Oracle może odebrać bezczynną maszynę; trzeba utrzymywać system |
| Supabase | 2 projekty za darmo, usypiane po tygodniu bezczynności; bardziej złożone |
| Vercel | harmonogram najwyżej raz dziennie |
| Deno Deploy | pełny darmowy limit po podpięciu karty; według zewnętrznego zestawienia usługa ma być wygaszana |
| Cloudflare Workers | 10 ms procesora |
| GitHub Actions | warunki i limit minut |

Czego wymaga brak nadzoru:
1. **Strażnik spoza Google.** Program, który stanął, sam o tym nie powie. Healthchecks.io ma darmowy plan z 20 kontrolami i powiadomieniami przez Telegram; alarmuje, gdy przestanie dostawać puls. Wymaga osobnego konta.
2. **E-mail Google o błędach** ustawiony na „od razu”. Zewnętrzne źródło podaje, że po ok. 15 kolejnych błędach Google wyłącza harmonogram.
3. **Samonaprawa** po przerwie: jest w próbie.

Żadne darmowe rozwiązanie nie daje gwarancji. Opóźnienie kilku lub kilkunastu minut trzeba uwzględnić w regułach. Brak wiadomości o wyjściu nie może być jedynym zabezpieczeniem pozycji: ustaw zlecenie obronne u brokera.

## 5. Do decyzji właściciela
1. Usunięcie publicznych kopii archiwów krypto.
2. Próba na prawdziwym koncie Google, nadal na atrapach.
3. Konto strażnika.
4. Miejsce kluczy: obecna zasada wyklucza Apps Script, więc bez jej zmiany nie pobierze on danych Twelve Data ani nie wyśle Telegrama.
