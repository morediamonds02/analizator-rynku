# Wybór darmowych dostawców: Forex i krypto (29.12.2026)
Tylko regulaminy, dokumentacja i opisy. Nie pobrano danych, nie zmieniono kodu, nie użyto kluczy, niczego nie podpisano ani nie zaakceptowano. Zastępuje rekomendacje z obu wcześniejszych audytów. Żaden kandydat nie był faworyzowany.

## Rekomendacja
- **Krypto: Binance.**
- **Forex: Twelve Data Basic.** Wygrywa warunkami, nie dlatego, że był w planie: jako jedyny z porównanych ma naraz historię od 2020, bieżące świece, wystarczający limit i zapisane w regulaminie prawo do przechowywania na użytek wewnętrzny.
- **Rezerwa Forex: cTrader Open API z kontem demo.** Nie wdrażać teraz.
- Nigdy nie łączyć dwóch dostawców w jednej serii ani w jednym sygnale.

## Forex
| Źródło | Historia M15/H1 | Na żywo | Limit darmowy | Prywatne archiwum | Automat | Wynik |
|---|---|---|---|---|---|---|
| **Twelve Data Basic** | EUR/USD i USD/JPY od 01.2020 (metadane); GBP/USD niepotwierdzone | tak | 8/min, 800/dzień | **tak**, §2.2(a), użytek wewnętrzny; usunąć do 30 dni po zakończeniu | tak, w limicie | **główne** |
| **cTrader Open API** | M15 i H1; głębokość zależy od brokera, niesprawdzona | tak, bid i ask | 5/s historia, 50/s reszta | regulamin milczy | tak | rezerwa; aplikację zatwierdza Spotware |
| Tiingo Starter | od 2020 | tak, bid i ask | 50/h, 1000/dzień | **zakaz**, §1.6(a), także wyników pochodnych | tak | odpada |
| Deriv | tak, głębokość niepotwierdzona | tak, bez klucza | nieustalony | nie znaleziono zapisu | tak | odpada: brak podstaw do archiwum |
| Capital.com demo | tak, głębokość niepotwierdzona | tak | 10/s | nie ustalono | tak | odpada: demo ma się zamykać po 2 tygodniach bez handlu |
| OANDA | od 2005 | tak | wysoki | licencja wewnętrzna | tak | odpada: oddział dla UE nie ma tego API |
| FXCM | luki, m.in. 2026 | nie | – | **zakaz kopiowania i prac pochodnych**; po zakończeniu zniszczyć kopie | EULA milczy | odpada |
| Massive (Polygon) | 2 lata | koniec dnia | 5/min | niesprawdzone | tak | odpada |
| Alpha Vantage | intraday płatny | – | 25/dzień | niesprawdzone | tak | odpada |
| Dukascopy, TrueFX, HistData, Stooq, Forex Tester, Kraken | patrz `AUDYT_FOREX_2.md` | | | | | odpadają |

## Krypto
Binance: archiwum na licencji CC BY-NC-SA 4.0 z dodatkowymi warunkami. FAQ dostawcy pozwala na automatyczne pobieranie w limitach, prywatne archiwum z kopiami bez określonego terminu oraz własne strategie na własnym kapitale. Zakazane: przekazywanie danych lub wyników strategii innym, użytek komercyjny. Dane z API na żywo mają osobny regulamin, przeczytany tylko we fragmentach. Mamy już dwa zgodne archiwa pięciu par od 2022.

## Limity Twelve Data
3 pary, M15 i H1 przez całą dobę: 3×96 + 3×24 = 360 zapytań dziennie z 800. W godzinach 8–20: 3×48 + 3×12 = 180. Historia: 120–240 zapytań jednorazowo.

## Ustalenia o FXCM
Link z opisu danych prowadzi do „FXCM Software End User License Agreement (LTD)”, z formularzem akceptacji. Przeczytano bez wypełniania i akceptacji. Zakaz m.in. ponownego użycia, kopiowania poza wyraźnie dozwolonym i tworzenia prac pochodnych; informacje w oprogramowaniu są własnością FXCM; licencję można zakończyć w każdej chwili bez powodu, a kopie trzeba zniszczyć. Wersja EULA na australijskiej stronie FXCM wlicza do „Software” także powiązane dane. Opis danych mówi zarazem o użytku osobistym, więc dokument nie jest jednoznaczny, ale **nie daje potrzebnego prawa do archiwum i sygnałów**.
Obecności plików tygodniowych nie sprawdzono: wymagałoby to dodania kodu, czego właściciel w międzyczasie zabronił, a wynik nie zmieniłby decyzji.

## Otwarte ryzyka
1. §2.3(g) Twelve Data zakazuje przechowywania ponad czas podany w dokumentacji; takiego terminu nie znaleziono.
2. Zewnętrzne źródło podaje, że Basic jest „non-display”. Sygnały wyłącznie do właściciela, bez publicznej strony, wykresów i grup. Czy poziom ceny w prywatnej wiadomości jest wyświetlaniem danych, nie jest rozstrzygnięte.
3. Darmowy plan można odebrać lub zmienić w każdej chwili.
4. Świece bez bid i ask: spread osobno, jak dotąd wpisywany z XTB.
5. Jakości, braków i początku GBP/USD nie potwierdzono. Kontrole H, S, F1–F3 bez zmian.
6. To ocena regulaminów, nie porada prawna.

## Praca bez pilnowania wykresów
Android usypia programy w tle, więc sygnały powinien liczyć proces poza telefonem, a telefon tylko odbierać Telegram. Darmowe prywatne repozytorium ma 2000 minut miesięcznie: praca co 15 minut całą dobę to ok. 2880 uruchomień po co najmniej minucie, za dużo; co godzinę ok. 720. Uruchomienia według harmonogramu bywają opóźnione. Wybór miejsca pracy to osobny etap.
Dotychczasowe badanie nie wykazało przewagi sygnału. Do zaliczenia 26 testów poprawną odpowiedzią pozostaje CZEKAJ.

## Źródła
twelvedata.com/terms · app.tiingo.com/tos · github.com/binance/binance-public-data (FAQ, TERMS) · help.ctrader.com/open-api (terms-of-use, faq) · developer.oanda.com/rest-live-v20/introduction · developers.deriv.com/docs · open-api.capital.com · fxcm.com/uk/forms/eula · fxcm.com/au/legal/website-terms-and-conditions · exchangerate.dev/best-forex-apis
