# Powrót do poprzedniej wersji

Najszybciej, z telefonu:

1. Otwórz https://github.com/morediamonds02/analizator-rynku/settings/pages
2. W „Branch” zmień `main` na `backup/main-przed-ai-forex-2` i naciśnij **Save**.
3. Odczekaj 1–2 minuty i odśwież stronę.

Aby wrócić do nowej wersji, wybierz znowu `main`.

Konto demo zostaje w przeglądarce i obie wersje je odczytują. Stara wersja zapisuje klucz API w localStorage i ma błąd stop lossa przy spóźnionych danych.

Kopia historii sprzed aktualizacji jest też w przeglądarce pod nazwą `rynek_demo_kopia_v1`.

## Powrót do wersji z kontem demo

Wersja z demo to obecny `main` (`ea3637d`). Przed wdrożeniem Etapu 1B trzeba utworzyć z niego gałąź `backup/main-z-demo`. Powrót polega wtedy na wybraniu jej w ustawieniach Pages, tak jak wyżej.

Analizator nie rusza danych demo, więc konto pojawi się od razu. W innej przeglądarce wczytaj w wersji z demo plik z `kopia.html`: Ustawienia, potem **Wczytaj kopię**. Otwarte pozycje zostaną wtedy sprawdzone na kursach od chwili otwarcia, więc część może się zamknąć.
