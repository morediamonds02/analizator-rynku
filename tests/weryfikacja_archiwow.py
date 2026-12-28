"""Niezależna weryfikacja dwóch archiwów krypto. Tylko biblioteka standardowa Pythona, bez żadnego kodu z badania/.
Czyta pliki .tar.gz bezpośrednio, niczego nie zapisuje i nie łączy się z siecią.
Użycie: python3 weryfikacja_archiwow.py pierwsze.tar.gz drugie.tar.gz [oczekiwana_suma_1 oczekiwana_suma_2]"""
import sys, tarfile, hashlib, json
from decimal import Decimal as D
from datetime import datetime, timezone
Q, H = 900_000, 3_600_000; IV = {"15m": Q, "1h": H}; POLA = ["Open", "High", "Low", "Close", "Volume"]
sha = lambda b: hashlib.sha256(b).hexdigest(); czas = lambda t: datetime.fromtimestamp(t / 1000, timezone.utc).strftime("%Y-%m-%d %H:%M")
bledy = []
def wymagaj(w, opis):
    if not w: bledy.append(opis)
    return "zgodne" if w else "NIEZGODNE"
def wczytaj(p):
    pl = {}
    with tarfile.open(p, "r:gz") as t:
        for m in t:
            if m.isfile():
                n = m.name.split("/", 1)[1]
                if n in pl: bledy.append("powtórzony plik w archiwum: " + n)
                pl[n] = t.extractfile(m).read()
    return pl
def liczba(s):                                        # zapis liczby taki jak w JavaScript
    x = float(s)
    if x == int(x) and abs(x) < 1e21: return str(int(x))
    r = repr(x)
    return format(D(r), "f") if "e" in r else r
def plan(par):
    o = []
    for para in par["pary"]:
        for iv, ms in IV.items():
            t, n = par["start"], 0
            while t < par["koniec"]: k = min(t + 1000 * ms, par["koniec"]); o.append((f"{para.replace('/', '')}-{iv}/{n:04d}.json", para, iv, t, k)); t = k; n += 1
    return o
def sprawdz(nr, sciezka, oczek):
    s = sha(open(sciezka, "rb").read()); print(f"\n## Archiwum {nr}\n\n- SHA-256 pliku: `{s}`" + (f", oczekiwana: {wymagaj(s == oczek, f'suma archiwum {nr}')}" if oczek else ""))
    pl = wczytaj(sciezka); man = json.loads(pl["manifest.json"]); P = plan(man["parametry"])
    print(f"- SHA-256 manifestu: `{sha(pl['manifest.json'])}`")
    nazwy = {x[0] for x in P}; print(f"- Pliki: {len(pl)} (manifest i {len(pl) - 1} części); plan: {len(P)} części: {wymagaj(set(pl) - {'manifest.json'} == nazwy and {k + '.json' for k in man['czesci']} == nazwy, f'zestaw części {nr}')}")
    zgodne = sum(sha(pl[n]) == man["czesci"][n[:-5]]["sha256"] for n in nazwy if n in pl)
    print(f"- Sumy części policzone od nowa z zawartości i zgodne z manifestem: {zgodne} z {len(P)}"); wymagaj(zgodne == len(P), f"sumy części {nr}")
    W, tekst, razem = {}, [], 0
    for n, para, iv, a, b in P:
        l = json.loads(pl[n]); razem += len(l); ms = IV[iv]; m = W.setdefault(para, {}).setdefault(iv, {})
        for w in l:
            if not (a <= w[0] < b and w[0] % ms == 0 and w[0] not in m): bledy.append(f"zła świeca {nr} {n} {w[0]}")
            m[w[0]] = w
        wymagaj(len(l) == man["czesci"][n[:-5]]["swiec"], f"liczba świec {nr} {n}")
    for para in W:                                    # złożony plik odtworzony własnym kodem
        cz = []
        for iv, nz in (("15m", "15min"), ("1h", "1h")):
            w = ",".join("{" + f'"t":{x[0]},' + ",".join(f'"{p}":{liczba(v)}' for p, v in zip("ohlcv", x[1:6])) + (f',"koniec":{x[6]}' if x[6] != x[0] + IV[iv] - 1 else "") + "}" for _, x in sorted(W[para][iv].items())); cz.append(f'"{nz}":[{w}]')
        tekst.append(f'"{para}":' + "{" + ",".join(cz) + "}")
    print(f"- Świece: {razem}\n- SHA-256 złożonych danych, odtworzona: `{sha(('{' + ','.join(tekst) + '}').encode())}`")
    return pl, W, man["parametry"]
A = sys.argv; print("# Niezależna weryfikacja archiwów")
p1, W1, par = sprawdz(1, A[1], A[3] if len(A) > 3 else None); p2, W2, par2 = sprawdz(2, A[2], A[4] if len(A) > 4 else None)
wymagaj(par == par2, "różne zakresy lub waluty")
baj = sum(p1[n] == p2.get(n) for n in p1); print(f"\n## Porównanie zawartości\n\n- Pliki identyczne bajt po bajcie: {baj} z {len(p1)}; łącznie {sum(map(len, p1.values()))} bajtów po rozpakowaniu"); wymagaj(baj == len(p1) == len(p2), "pliki różne")
ile = rozne = 0
for r in W1:
    for iv in W1[r]:
        for t in set(W1[r][iv]) | set(W2[r][iv]):
            ile += 1; u, v = W1[r][iv].get(t), W2[r][iv].get(t)
            if not u or not v or u[6] != v[6] or any(D(u[i]) != D(v[i]) for i in range(1, 6)): rozne += 1
print(f"- Świece porównane pole po polu (OHLCV i czas zamknięcia): {ile}, różnych: {rozne}"); wymagaj(rozne == 0, "świece różne")
print("\n## Zasada H: każda godzina osobno, arytmetyka dziesiętna\n\n| Waluta | Godziny w okresie | Świece H1 | Pełne, porównane | Zgodne Open i Close | Zgodne całe OHLCV | Nieporównane | Bez H1 |\n|---|---|---|---|---|---|---|---|")
szcz = []
for r in W1:
    m, h = W1[r]["15m"], W1[r]["1h"]; por = oc = pel = 0; niepor, bez = [], []
    for t in range(par["start"], par["koniec"], H):
        c = [m.get(t + k * Q) for k in range(4)]; g = h.get(t)
        if g is None: bez.append((t, sum(x is not None for x in c))); continue
        if None in c: niepor.append(t); continue
        por += 1; z = [D(c[0][1]), max(D(x[2]) for x in c), min(D(x[3]) for x in c), D(c[3][4]), sum(D(x[5]) for x in c)]; zg = [a == D(b) for a, b in zip(z, g[1:6])]; oc += zg[0] and zg[3]; pel += all(zg)
        if not all(zg): szcz.append(f"- {r} {czas(t)}: różne {', '.join(p for p, q in zip(POLA, zg) if not q)}")
    print(f"| {r} | {(par['koniec'] - par['start']) // H} | {len(h)} | {por} | {oc} | {pel} | {len(niepor)} | {len(bez)} |")
    for t in niepor[:5]:
        jest = [(k, m[t + k * Q]) for k in range(4) if t + k * Q in m]; g = h[t]
        szcz.append(f"- **{r}, godzina {czas(t)}:** H1 jest, M15 {len(jest)} z 4, brakuje {', '.join(czas(t + k * Q)[11:] for k in range(4) if t + k * Q not in m)}. H1: Open {g[1]}, High {g[2]}, Low {g[3]}, Close {g[4]}, Volume {g[5]}, trwa {(g[6] + 1 - t) / 60000:.1f} min. Obecne M15: " + "; ".join(f"{czas(x[0])[11:]} O {x[1]} H {x[2]} L {x[3]} C {x[4]} V {x[5]}, {(x[6] + 1 - x[0]) / 60000:.1f} min" for _, x in jest))
    for t, n in bez[:5]: szcz.append(f"- {r}, godzina {czas(t)}: nie ma świecy H1, świec M15: {n} z 4")
print("\n### Godziny inne niż pełne i zgodne\n\n" + ("\n".join(szcz) or "brak"))
print("\n**Wynik: " + ("wszystkie kontrole zgodne.**" if not bledy else "NIEZGODNOŚCI: " + "; ".join(bledy[:20]) + "**")); sys.exit(bool(bledy))
