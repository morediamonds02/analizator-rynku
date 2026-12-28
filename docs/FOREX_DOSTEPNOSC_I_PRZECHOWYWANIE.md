# Forex: dostępność danych, licencja i prywatne przechowywanie

2026-12-28. Nie pobrano żadnej ceny Forex, nie dodano klucza, zamki zamknięte, zasady i statusy bez zmian.

## 1. Rzeczywisty zakres w API
Zapytania `earliest_timestamp` zwracają wyłącznie datę pierwszej świecy. Użyto publicznego klucza `demo` z dokumentacji dostawcy.

| Para | M15 od (UTC) | H1 od (UTC) | Potwierdzenie |
|---|---|---|---|
| EUR/USD | 2020-01-30 07:00 | 2020-01-30 07:00 | odpowiedź API |
| USD/JPY | 2020-01-29 03:00 | 2020-01-29 03:00 | odpowiedź API |
| GBP/USD | – | – | **niepotwierdzone**: klucz demo odmawia (401); para jest na liście API |

Czego to nie dowodzi: że w latach 2022–2026 nie ma luk, że dane kończą się po 30.06.2026 i że darmowy klucz widzi tę samą głębokość co demo. EUR/USD był wcześniej pobierany kluczem demo od października 2023.

## 2. Limity i plan
- Basic: 0 USD, 8 kredytów na minutę, 800 na dobę; 1 kredyt za parę w zapytaniu, do 5000 świec w odpowiedzi.
- Potrzeba: 120 zapytań, najwyżej ok. 240 z powtórkami. Wystarczy jeden dzień i plan darmowy.

## 3. Licencja
Regulamin (aktualizacja 28.11.2026) i artykuł „How you can use the data”:
- Basic: wyłącznie użytek wewnętrzny. Dane surowe widzisz tylko Ty i Twoje systemy; bez redystrybucji i pokazywania osobom trzecim.
- Świece, średnie i wykresy z poziomami cen to nadal dane. Wyniki, z których nie da się odtworzyć cen, są Twoje, ale pokazywanie na zewnątrz sygnałów i wskaźników zbudowanych z danych artykuł przewiduje dopiero od planu Venture.
- Dane wolno przekazać usłudze AI, która przechowuje je tylko do działania.
- **Sprzeczność:** artykuł pozwala zachować dane po zakończeniu planu, a regulamin (12.5, 16.2) każe je usunąć w 30 dni. Regulamin (2.3g) zakazuje też przechowywania dłużej, niż przewiduje dokumentacja, a terminu nie znaleziono.

Pytania do wsparcia przed pobraniem: czy plan Basic pozwala trzymać świece M15 z 2022–2026 lokalnie do prywatnych badań i jak długo; czy zbiorcze wyniki badania (średnie, przedziały, statusy) można publikować w publicznym repozytorium.
To opis dokumentów, nie porada prawna.

## 4. Problemy znalezione w obecnym projekcie
1. `pobranie-forex.yml` zapisuje surowe dane w pamięci podręcznej Actions. W publicznym repozytorium może ją odczytać każdy przez pull request z kopii. Proces jest zamknięty dwoma zamkami, ale **w tej postaci nie wolno go użyć**.
2. Stare badanie Etapu 2 zapisało EUR/USD (od października 2023) w tej samej pamięci. Nie da się stąd sprawdzić, czy wpis jeszcze istnieje. Logi trzech przebiegów zawierają też po cztery linie z pojedynczą ceną EUR/USD. Właściciel może usunąć wpis (Actions → Caches) i logi tych przebiegów.

## 5. Możliwe rozwiązania
| | A. Prywatne repozytorium na dane | B. Zaszyfrowane archiwum w publicznym | C. Własny komputer lub dysk |
|---|---|---|---|
| Dane surowe | widzi tylko właściciel i zaproszeni | szyfrogram jest publiczny | tylko u właściciela |
| Klucz API | sekret prywatnego repozytorium | sekret chronionego środowiska | plik lub zmienna na komputerze |
| Ręczne zatwierdzenie przez GitHuba | nie: w prywatnych wymaga Enterprise | tak | zbędne |
| Koszt | 0 zł w limitach (2000 minut, 500 MB) | 0 zł | 0 zł |
| Główne ryzyko | przypadkowe upublicznienie repozytorium | wyciek hasła ujawnia dane; licencyjnie wątpliwe | brak automatycznej powtarzalności, trudne na telefonie |

**Rekomendacja: A**, z kopią zapasową u właściciela.

### Układ A
- Repozytorium publiczne: kod, zasady, wyniki bez poziomów cen. Bez klucza, danych, pamięci podręcznej i artefaktów Forex.
- Prywatne, np. `analizator-dane`: klucz jako sekret, surowe archiwum z sumą SHA-256, dane po filtracji, pełne raporty. Kod pobierany z publicznego w dokładnej wersji.
- Start wyłącznie ręczny (Run workflow) z wpisanym słowem START; do tego zgoda w pliku. Bez harmonogramu i bez startu po zmianie plików.
- Klucz dostaje jeden krok, tylko w nagłówku; komunikaty czyszczone; po pracy sprawdzenie, że nie ma go w danych i logach. Wyciek: natychmiastowe unieważnienie klucza na koncie.
- Przed zapisem program sprawdza, że repozytorium jest prywatne, i inaczej odmawia.
- Do wyników publicznych trafiają tylko pozycje dopuszczone po odpowiedzi dostawcy.

### Kolejność, każdy krok za osobną zgodą
1. Pytanie do wsparcia Twelve Data.
2. Prywatne repozytorium i dostęp dla Claude; zmiana procesu, testy na atrapach.
3. Klucz jako sekret; tylko 6 zapytań o daty początku (potwierdzenie GBP/USD). Jeśli któraś data jest późniejsza niż 2022-01-01, stop.
4. Pobranie, kontrola jakości według obecnych zasad, raport.
