"""Niezależne sprawdzenie E1, E2, K1, K2 i Holma. Pisane z opisów matematycznych (docs/K3_OPIS_MATEMATYCZNY.md, docs/WALIDACJA_KRYTERIA.md),
inną drogą niż program w JS: rozkład t ze wzoru zamkniętego, sumy dokładne (fsum), regresja przez wyznaczniki.
Użycie: python3 niezalezne_e1_e2.py plik.json -> JSON z wynikami albo opisem różnic."""
import sys, json, math, random
D = json.load(open(sys.argv[1])); roznice = []; ile = 0; maks = 0.0
def zgodne(nazwa, a, b, tol=1e-9):
    global ile, maks
    ile += 1
    if a is None or b is None:
        if a is not b: roznice.append([nazwa, a, b])
        return
    d = abs(a - b) / max(1e-12, abs(a), abs(b)) if a != b else 0
    maks = max(maks, d)
    if d > tol and abs(a - b) > 1e-13: roznice.append([nazwa, a, b])
# dystrybuanta t dla całkowitej liczby stopni swobody: skończona suma trygonometryczna (Abramowitz i Stegun 26.7.3–4)
def ogon(t, v):
    th = math.atan(abs(t) / math.sqrt(v)); c, s = math.cos(th), math.sin(th)
    if v % 2:
        suma, w = 0.0, c
        for k in range(1, (v - 1) // 2 + 1):
            suma += w; w *= c * c * (2 * k) / (2 * k + 1)
        A = 2 / math.pi * (th + s * suma)
    else:
        suma, w = 0.0, 1.0
        for k in range(1, v // 2 + 1):
            suma += w; w *= c * c * (2 * k - 1) / (2 * k)
        A = s * suma
    return (1 - A) / 2 if t > 0 else (1 + A) / 2
def kwantyl(v):
    a, b = 0.0, 50.0
    for _ in range(200):
        m = (a + b) / 2
        if ogon(m, v) > .025: a = m
        else: b = m
    return (a + b) / 2
KW = {}
def kw(v):
    if v not in KW: KW[v] = kwantyl(v)
    return KW[v]
def czesci(x, g, od, tyg, q):
    k = {}
    for xi, gi in zip(x, g): k.setdefault((gi - od) * q // tyg, []).append(xi)
    sr = [math.fsum(v) / len(v) for v in k.values()]; n = len(sr)
    if n < 2: return None
    m = math.fsum(sr) / n; se = math.sqrt(math.fsum((v - m) ** 2 for v in sr) / (n - 1) / n)
    return m - kw(n - 1) * se, m + kw(n - 1) * se, ogon(m / se, n - 1)
def e2(x, g, od, tyg):
    if not x: return None
    zaok = lambda v: math.floor(v + .5)
    P = [czesci(x, g, od, tyg, zaok(tyg / 13))]
    for l in (52 / 3, 26):
        q = zaok(tyg / l)
        if q >= 4: P.append(czesci(x, g, od, tyg, q))
    if any(p is None for p in P): return math.fsum(x) / len(x), None, None, 1.0
    return math.fsum(x) / len(x), min(p[0] for p in P), max(p[1] for p in P), P[0][2]
for z in D["e2"]:
    w = e2(z["x"], z["g"], z["od"], z["tyg"]); n = "E2 " + z["nazwa"]
    if w is None: continue
    for a, b, c in zip(w, (z["sr"], z["dol"], z["gora"], z["p"]), ("średnia", "dół", "góra", "p")): zgodne(n + " " + c, a, b, 1e-8)
# K1, K2, E1
def tygodniami(x, g):
    s = math.fsum(x) / len(x); m = {}
    for xi, gi in zip(x, g): m.setdefault(gi, []).append(xi - s)
    G = len(m); v = math.fsum(math.fsum(e) ** 2 for e in m.values())
    return s, (math.sqrt(v * G / (G - 1)) / len(x) if v > 0 else 0), G
def det(m): return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
def cramer(M, b):
    d = det(M); o = []
    for k in range(3): o.append(det([[b[i] if j == k else M[i][j] for j in range(3)] for i in range(3)]) / d)
    return o
def rozwiaz(X, y):
    M = [[math.fsum(r[i] * r[j] for r in X) for j in range(3)] for i in range(3)]
    return M, cramer(M, [math.fsum(r[i] * v for r, v in zip(X, y)) for i in range(3)])
def mulberry(z):
    s = [z & 0xffffffff]; imul = lambda a, b: (a * b) & 0xffffffff
    def r():
        s[0] = (s[0] + 0x6D2B79F5) & 0xffffffff; t = s[0]; t = imul(t ^ t >> 15, 1 | t); t = ((t + imul(t ^ t >> 7, 61 | t)) & 0xffffffff) ^ t
        return ((t ^ t >> 14) & 0xffffffff) / 4294967296
    return r
for z in D["e1"]:
    a, b, y, yB, g = z["rA"], z["rB"], z["y"], z["yB"], z["g"]; n = len(a); nz = z["nazwa"]; O = 480
    aa = [0.0]; ab = [0.0]; bb = [0.0]
    for u, v in zip(a, b): aa.append(aa[-1] + u * u); ab.append(ab[-1] + u * v); bb.append(bb[-1] + v * v)
    sA = [0.0] * n; beta = [0.0] * n; syg = []; wolne = 0
    for i in range(O, n):
        sA[i] = math.sqrt((aa[i] - aa[i - O]) / O); B2 = bb[i] - bb[i - O]; beta[i] = (ab[i] - ab[i - O]) / B2 if B2 > 0 else 0
        if y[i] is not None and i >= wolne and beta[i] > 0 and abs(b[i]) >= 2.5 * math.sqrt(B2 / O):
            s = 1 if b[i] > 0 else -1
            if s * a[i] <= .5 * beta[i] * abs(b[i]): syg.append((i, s)); wolne = i + 4
    zgodne(nz + " liczba sygnałów", len(syg), z["n"])
    gg = [g[i] for i, _ in syg]
    m, se, G = tygodniami([s * (y[i] - beta[i] * yB[i]) for i, s in syg], gg); zgodne(nz + " K1 średnia", m, z["K1"]["sr"], 1e-7); zgodne(nz + " K1 p", ogon(m / se, G - 1), z["K1"]["p"], 1e-6)
    ok = [i for i in range(O, n) if y[i] is not None]
    H = [i for i in ok if (z["pocz"] + i + 1) % 4 == 0]; X = [(1.0, b[i] * 100, a[i] * 100) for i in H]; Y = [y[i] * 100 for i in H]; M, w = rozwiaz(X, Y)
    zgodne(nz + " K2 b1", w[1], z["K2"]["b1"], 1e-6); sc = {}
    for r, v, i in zip(X, Y, H):
        e = v - sum(p * q for p, q in zip(w, r)); q = sc.setdefault(g[i], [0.0] * 3)
        for k in range(3): q[k] += r[k] * e
    wier = [cramer(M, [1.0 if k == j else 0.0 for k in range(3)])[1] for j in range(3)]
    G = len(sc); se = math.sqrt(math.fsum(sum(p * q for p, q in zip(wier, v)) ** 2 for v in sc.values()) * G / (G - 1)); zgodne(nz + " K2 p", ogon(w[1] / se, G - 1), z["K2"]["p"], 1e-5)
    # E1
    ok = [i for i in ok if sA[i] > 0]; wek = lambda i: (1.0, a[i] / sA[i], a[i] / sA[i] * min(abs(a[i] / sA[i]), 5))
    X = [wek(i) for i in ok]; _, w = rozwiaz(X, [y[i] / sA[i] for i in ok]); wl = lambda i: sum(p * q for p, q in zip(w, wek(i)))
    for k in range(3): zgodne(f"{nz} E1 b{k}", w[k], z["b"][k], 1e-6)
    e = {i: y[i] / sA[i] - wl(i) for i in ok}
    def T(yy):
        m, se, _ = tygodniami([s * v for (_, s), v in zip(syg, yy)], gg); return m / se if se else 0
    t0 = T([y[i] for i, _ in syg]); zgodne(nz + " E1 T", t0, z["T"], 1e-7)
    L = 672; nb = n // L; kl = {}
    for t in range(nb):
        if t * L >= O: kl.setdefault(z["polrocze"][t], []).append(t)
    stale = sum(1 for i, _ in syg if i // L >= nb or i // L * L < O); przygot = [(i // L, i % L, sA[i], wl(i), i) for i, _ in syg]
    def proba(los, B):
        poz = {k: v[:] for k, v in kl.items()}; ile_ = 0; suma = 0.0
        for _ in range(B):
            mp = list(range(nb))
            for k, v in poz.items():
                for i in range(len(v) - 1, 0, -1): j = int(los() * (i + 1)); v[i], v[j] = v[j], v[i]
                for cel, zr in zip(kl[k], v): mp[cel] = zr
            t = T([sg * (wp + e.get(mp[t] * L + k if t < nb else i, 0.0)) for t, k, sg, wp, i in przygot]); suma += t; ile_ += t >= t0
        return (1 + ile_) / (B + 1), suma / B
    p, sr = proba(mulberry(z["ziarno"]), z["B"]); zgodne(nz + " E1 p", p, z["p"]); zgodne(nz + " E1 średnie T*", sr, z["srT"], 1e-5)
    # drugi raz z całkiem innym generatorem: p może się różnić tylko o błąd losowania
    B2 = 1500; p2, _ = proba(random.Random(20261228).random, B2); bl = math.sqrt(max(p * (1 - p), .002) * (1 / B2 + 1 / z["B"])); ile += 1
    if abs(p2 - p) > 5 * bl: roznice.append([nz + " E1 inny generator", p, p2])
    zgodne(nz + " sygnały w stałych blokach", stale, z["stale"])
for z in D["holm"]:
    r = sorted(range(26), key=lambda i: (z["p"][i], i)); zd = [False] * 26
    for k, i in enumerate(r):
        if z["p"][i] < .05 / (26 - k): zd[i] = True
        else: break
    ile += 1
    if zd != z["zdany"]: roznice.append(["Holm", zd, z["zdany"]])
print(json.dumps({"porownan": ile, "najwieksza_roznica_wzgledna": maks, "roznice": roznice[:20]}, ensure_ascii=False))
