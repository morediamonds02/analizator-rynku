# K3: opis matematyczny i zależności czasowe

Oznaczenia: i – numer świecy M15; a = rA (moneta), b = rB (BTC); y – wynik monety od wejścia do końca godziny; J = {i−480,…,i−1}.

## 1. Sztuczny BTC (zasady v3, obowiązujące)
1. γ_i = Σ_J a·b / Σ_J a² oraz σA_i = √( Σ_J a² / 480 ). Tylko przeszłość.
2. Reszta: u_i = b_i − γ_i·a_i. Skalowana: v_i = u_i / σA_i.
3. Doba d ma 96 świec. Klasa doby: (kwartał, dzień roboczy albo weekend). π to losowa zamiana dób wewnątrz klasy.
4. Dla świecy i = 96·d + k: **b*_i = γ_i·a_i + σA_i · v_(96·π(d)+k)**.
5. σB*_i = √( Σ_J b*² / 480 ), β*_i = Σ_J a·b* / Σ_J b*². Reguła P3 działa od nowa na (a, b*).
6. T* = średnia(s*·y) / błąd liczony tygodniami. p = (1 + #{T* ≥ T}) / (B + 1).

**Co zachowuje:** ruch monety, jej przyszłość, wspólną część γ·a, porę doby, układ reszt w dobie.
**Co psuje:** jednoczesną burzliwość monety i reszty BTC, czyli związek |v_i| z |a_i|. Duża reszta trafia na spokojną świecę monety i sztucznie spełnia warunek „moneta zareagowała słabo”. Stąd ok. 2,4 raza więcej sygnałów niż naprawdę. Test porównuje więc prawdziwy wynik z wynikami w innych warunkach rynku.

## 2. E1: bez sztucznego BTC (eksperymentalnie)
Sygnały (i, s_i) są prawdziwe i stałe. Losujemy tylko to, czego nie wyjaśnia własny ruch monety:
1. q_i = a_i / σA_i, regresja na świecach okresu: y_i/σA_i = b0 + b1·q_i + b2·q_i·min(|q_i|, 5) + **e_i**.
2. Tydzień w ma 672 świece. Klasa: półrocze. π zamienia tygodnie wewnątrz klasy.
3. Dla i = 672·w + k: **y*_i = σA_i · ( b0 + b1·q_i + b2·q_i·min(|q_i|, 5) + e_(672·π(w)+k) )**.
4. T* z tych samych sygnałów i y*. Wzór na p bez zmian.

**Hipoteza zerowa:** przy danym ruchu monety reszta e nie zależy od ruchu BTC, a tygodnie jednego półrocza są wymienne.

## 3. Dlaczego blok zachowuje zależności czasowe
Wewnątrz bloku kolejność się nie zmienia, więc cały rozkład łączny (e_t, …, e_(t+L−1)) pozostaje prawdziwy. Zrywają się tylko pary po dwóch stronach granicy bloków. Dla opóźnienia k i bloku L świec to dokładnie **k / L** par (dla k < L).

| Opóźnienie | Doba (L = 96) | Tydzień (L = 672) | 4 tygodnie (L = 2688) |
|---|---|---|---|
| 1 godzina | 4% | 0,6% | 0,1% |
| 12 godzin | 50% | 7% | 2% |
| 1 doba | 100% | 14% | 4% |
| 3 doby | 100% | 43% | 11% |

Zachowana autokorelacja jest więc w przybliżeniu (1 − k/L)·ρ(k) + (k/L)·ρ̄, gdzie ρ̄ to przeciętny związek różnych bloków jednej klasy.

**Czego E1 nie zachowuje:** zależności dłuższych niż tydzień oraz związku między siłą ruchu BTC a zmiennością monety w następnej godzinie. Drugi przypadek sprawdza scenariusz 0g, a metodą kontrolną, która go zachowuje, jest odwracanie znaku całych tygodni.

## 4. Metody porównawcze
| Metoda | y* | Po co |
|---|---|---|
| bloki 1, 3, 7, 14, 28 dób | jak E1 | wpływ długości bloku |
| przesunięcie w czasie | cała seria e przesunięta kołowo o losową liczbę dób w półroczu | zachowuje prawie całą zależność |
| odwracanie znaku tygodni | e zostaje na miejscu, znak ± losowany dla tygodnia | zachowuje burzliwość chwili sygnału |
| pojedyncze świece | e losowane niezależnie | metoda naiwna, punkt odniesienia |
