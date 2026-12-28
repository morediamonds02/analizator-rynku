"""Niezależna, celowo prosta wersja reguł P1–P4 + E3 w innym języku. Pisana z treści zasad, bez użycia kodu JS.
Użycie: python3 referencja26.py katalog  -> wypisuje JSON {test: {okres: [[t, s], ...]}}"""
import sys, json, math, array
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo
K = sys.argv[1]; UTC = timezone.utc; Q = timedelta(minutes=15); H = timedelta(hours=1)
T0 = datetime(2022, 1, 1, tzinfo=UTC); KON = datetime(2026, 7, 1, tzinfo=UTC)
OKR = {"S": (T0, datetime(2024, 1, 1, tzinfo=UTC)), "A": (datetime(2024, 1, 1, tzinfo=UTC), datetime(2025, 7, 1, tzinfo=UTC)), "B": (datetime(2025, 7, 1, tzinfo=UTC), KON)}
KR = ["BTC", "ETH", "SOL", "BNB", "XRP"]; FX = ["EUR", "GBP", "USD"]
def wez(m):
    r = {}
    for p in "ohlc":
        a = array.array("d"); a.frombytes(open(f"{K}/{m}.{p}", "rb").read()); r[p] = a
    return r
D = {m: wez(m) for m in KR + FX}
idx = lambda t: int((t - T0) / Q)                 # numer świecy zaczynającej się w t
def jest(m, a, b): return a >= T0 and b <= KON and all(D[m]["c"][i] == D[m]["c"][i] for i in range(idx(a), idx(b)))
C = lambda m, t: D[m]["c"][idx(t) - 1]            # zamknięcie świecy kończącej się w t
def sigma1(m):
    zm, wyn, t = [], {}, T0 + H
    while t < KON:
        if t - 2 * H >= T0 and jest(m, t - 2 * H, t): zm.append(math.log(C(m, t) / C(m, t - H)) ** 2)
        if len(zm) >= 120: wyn[t] = math.sqrt(math.fsum(zm[-120:]) / 120)
        t += H
    return wyn
SG = {m: sigma1(m) for m in KR + FX}
W, L, N = ZoneInfo("Europe/Warsaw"), ZoneInfo("Europe/London"), ZoneInfo("America/New_York")
def godziny(a, b):
    t = a
    while t < b: yield t; t += H
def dobry(m, t, h, b): return t + h <= b and jest(m, t, t + h)
wyn = {}
def zapisz(n, o, l): wyn.setdefault(n, {})[o] = [[idx(t), s] for t, s in l]
for o, (a, b) in OKR.items():
    for m in KR + FX:
        l, wolne = [], a
        for t in godziny(a, b):
            if m in FX:
                w = t.astimezone(W)
                if w.weekday() > 4 or not (8 <= w.hour <= 20): continue
            if t < wolne or t not in SG[m] or not jest(m, t - 4 * H - Q, t): continue
            x = math.log(C(m, t) / C(m, t - 4 * H)) / (SG[m][t] * 2)
            s = -1 if x >= 2 else 1 if x <= -2 else 0
            if s and dobry(m, t, 4 * H, b): l.append((t, s)); wolne = t + 4 * H
        zapisz("P1 " + m, o, l)
        l, wolne = [], a
        for t in godziny(a, b):
            w = t.astimezone(L)
            if w.hour != 8 or (m in FX and w.weekday() not in (1, 2, 3)) or t < wolne or t not in SG[m] or not jest(m, t - 24 * H - Q, t): continue
            x = math.log(C(m, t) / C(m, t - 24 * H)) / (SG[m][t] * math.sqrt(24))
            if abs(x) >= 1 and dobry(m, t, 24 * H, b): l.append((t, 1 if x > 0 else -1)); wolne = t + 24 * H
        zapisz("P4 " + m, o, l)
    for m in FX:
        for n, z, zak in (("Londyn", L, 0), ("Nowy Jork", N, 3)):
            l, d = [], a.date()
            while d <= b.date():
                od = datetime(d.year, d.month, d.day, zak, tzinfo=z).astimezone(UTC); otw = datetime(d.year, d.month, d.day, 8, tzinfo=z).astimezone(UTC)
                if d.weekday() < 5 and a <= otw < b and jest(m, od, otw + 2 * H):
                    G = max(D[m]["h"][idx(od):idx(otw)]); dol = min(D[m]["l"][idx(od):idx(otw)])
                    for k in range(1, 9):
                        t = otw + k * Q; s = 1 if C(m, t) > G else -1 if C(m, t) < dol else 0
                        if s:
                            if dobry(m, t, 4 * H, b): l.append((t, s))
                            break
                d += timedelta(days=1)
            zapisz(f"P2 {m} {n}", o, l)
# P3: pełne okno 480 liczone od zera dla każdej świecy, tylko okres B i pierwsze 60 dni S i A
def zmiana(m, t): return math.log(C(m, t) / C(m, t - Q))
RZ = {m: [float("nan")] * len(D[m]["c"]) for m in KR}
for m in KR:
    c = D[m]["c"]
    for i in range(1, len(c)):
        if c[i] == c[i] and c[i - 1] == c[i - 1]: RZ[m][i] = math.log(c[i] / c[i - 1])
B = RZ["BTC"]
for o, (a, b) in OKR.items():
    for m in KR[1:]:
        l, wolne, A = [], idx(a), RZ[m]; kon = idx(b); stop = min(kon, idx(a) + 60 * 96) if o != "B" else kon
        i = max(idx(a), 481)
        if o == "S": i = max(i, 480)
        while i < stop:                              # świeca i właśnie się zamknęła, t = początek świecy i+1
            j = i + 1; rb, ra = B[i], A[i]
            if j - 1 >= wolne and rb == rb and ra == ra and j + 4 <= kon and abs(rb) > 0:
                ob, oa = B[i - 480:i], A[i - 480:i]; bb = sum(v * v for v in ob)
                if bb == bb and abs(rb) >= 2.5 * math.sqrt(bb / 480):
                    ab = sum(u * v for u, v in zip(oa, ob)); be = ab / bb; s = 1 if rb > 0 else -1
                    t = T0 + j * Q
                    if ab == ab and be > 0 and s * ra <= .5 * be * abs(rb) and jest(m, t, t + H) and jest("BTC", t, t + H): l.append((t, s)); wolne = j - 1 + 4
            i += 1
        zapisz("P3 " + m, o, l)
print(json.dumps(wyn))
