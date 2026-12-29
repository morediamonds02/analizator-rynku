# Test na koncie Google i kontrola prywatnych archiwów (29.12.2026)
> **Częściowo nieaktualne.** `Produkcja.js` usunięto, a „jednego uprawnienia” nie potwierdzono. Aktualny opis: `HARD_VETO_I_UPRAWNIENIA.md`.

**Stan: test przygotowany i sprawdzony w symulacji. Na koncie Google jeszcze się nie odbył**, więc nie ma jeszcze żadnych prawdziwych pomiarów Google.
Claude nie loguje się na konto właściciela: sesja Google dałaby dostęp także do poczty i plików. Właściciel wkleja jeden plik i sam udziela jednego pozwolenia.

## Uruchomienie (dopiero po zgodzie właściciela)
1. Nowy, osobny projekt na script.google.com.
2. Ustawienia projektu → „Pokaż plik manifestu appsscript.json w edytorze”; wkleić treść `proby/apps-script/appsscript.json`.
3. W pliku z kodem zastąpić przykładową funkcję treścią `proby/apps-script/DO-WKLEJENIA.txt`, zapisać.
4. `SPRAWDZ`, zgoda, `START`, po dobie `RAPORT`. Na końcu `WYCZYSC`.

## Poprawki po uwagach właściciela
| Uwaga | Było | Jest |
|---|---|---|
| 1. Blokada 26 testów | test ustawiał wspólny przełącznik na „dopuszczone” | przełącznika nie ma. `Produkcja.js` ma stałą, zamrożoną blokadę i nie wchodzi do pliku testu. Test ma osobny tryb, osobną pamięć i wiadomości „[TEST]” |
| 1. Hard Veto | w próbie nie było go wcale | rdzeń wymaga weta: brak, błąd lub niejasna odpowiedź blokuje wejście. Test ma próbne weto. Właściwe Hard Veto 2.0 powstanie w Etapie 3 |
| 2. Sztuczne kierunki | nazwa `ATRAPA_OCENY` | `T_sztucznyKierunek`: z numeru świecy; wynik silnika odrzucany; raport nie podaje skuteczności |
| 3. Raport po przerwaniu | zapis dopiero na końcu: prawdziwe zatrzymanie znikało i wyglądało jak opóźnienie harmonogramu | ślad startu przed pracą, osobny ślad końca; raport pokazuje rozpoczęte bez zakończenia, osobno udawane i niewyjaśnione |
| 4. Wyjście po niepotwierdzonym wejściu | poprawione wcześniej; wyjście przepadało jednak po dobie bez łączności | wyjście nigdy się nie przedawnia, a zaległe wstrzymuje nowe wejścia |
| 6. Cudze dane | `WYCZYSC` kasował też klucz `stan`; harmonogramy rozpoznawane po zwykłych nazwach | tylko klucze i funkcje `AFTEST_…`; `WYCZYSC` nie działa w trakcie testu; `START` nie kasuje starego raportu, a nieudany cofa się w całości; czas testu nie rośnie po `STOP` |

Granice: uruchomienie zatrzymane jeszcze przed pierwszym zapisem nie zostawia śladu i wygląda jak pominięte. Po przerwaniu tuż po wysłaniu wiadomość może dojść dwa razy z tym samym numerem albo, rzadko, wyjście może dojść bez wejścia: to celowy wybór zamiast zgubienia wyjścia.

## Uprawnienia Google
W manifeście jedno (czy wystarczy, jeszcze nie potwierdzono): `https://www.googleapis.com/auth/script.scriptapp` (harmonogramy tego projektu). Manifest podaje je wprost, więc Google nie dobiera uprawnień sam. Używane usługi: `ScriptApp` (tworzenie, lista i usuwanie harmonogramów), `PropertiesService` (pamięć projektu), `LockService`, `Utilities.sleep`. Bez poczty, Dysku, Arkuszy i połączeń z siecią. Google może sam wysłać właścicielowi e-mail o błędzie zadania.

## Kontrola bezpieczeństwa
| Sprawdzenie | Wynik |
|---|---|
| `analizator-dane` | prywatne, bez kopii (fork), bez strony; niezalogowany dostaje 404, także dla wydania z archiwami |
| Archiwa | tylko w wydaniu; nie ma ich w historii Git żadnej gałęzi |
| Historia Git | wszystkie pliki ze wszystkich zmian: 8 w prywatnym, 277 w publicznym. Kluczy i tokenów brak; znaleziono tylko sztuczne klucze testowe |
| Zapisane logi do 28.12 | tokenów GitHub i Telegram brak |
| E-mail właściciela | tylko w pierwszym zapisie prywatnego repozytorium; w publicznym go nie ma |
| Procesy | przypięte wersje akcji, domyślnie tylko odczyt; prawo zapisu mają tylko zadania tworzące wydania |
| Klucze | żaden proces nie jest w stanie ich użyć przy zamkniętych zamkach; niczego nie dodano |

**Niewidoczne dla Claude, do sprawdzenia przez właściciela w Settings prywatnego repozytorium:** Collaborators (powinno być 0 osób), Deploy keys i Webhooks (puste), Secrets and variables → Actions (puste).

Słabe punkty:
1. Claude ma w obu repozytoriach pełne prawa przez aplikację GitHub. Może technicznie zmienić zamki i wydania.
2. Archiwa nie są zaszyfrowane i można je usunąć lub podmienić z prawem zapisu. Chronią je zapisane sumy SHA-256, nie blokada.
3. Darmowe prywatne repozytorium nie ma ochrony gałęzi.
4. W publicznym wyłączone jest wykrywanie sekretów i blokada ich wysłania. Są darmowe dla publicznych: warto włączyć (Settings → Advanced Security).
5. Wszystko zależy od jednego konta GitHub: potrzebne logowanie dwuskładnikowe. Kopii poza GitHubem nadal nie ma.
6. Publiczne kopie archiwów istnieją do decyzji właściciela, najdłużej do 28.03.2027.
