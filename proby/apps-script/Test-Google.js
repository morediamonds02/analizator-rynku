/* TEST MECHANIZMU, NIE STRATEGII. Sztuczne świece liczone wzorem i sztuczne kierunki. Bez internetu, kluczy, plików, poczty i komunikatorów.
   Kolejność: SPRAWDZ, START, po dobie RAPORT. STOP kończy wcześniej. WYCZYSC usuwa zapisy testu po zakończeniu.
   Test rusza wyłącznie zapisy AFTEST_… i harmonogramy funkcji AFTEST_…. W tym pliku nie ma żadnego kodu prawdziwych wejść. */
const T = Object.freeze({ czas: 24 * 36e5, p: "AFTEST_", wzorzec: "@@WZORZEC@@", zadania: Object.freeze(["AFTEST_zadanieA", "AFTEST_zadanieB", "AFTEST_kolizja"]) }), T_START = Date.now(), T_ID = T_START.toString(36) + "_" + Math.random().toString(36).slice(2, 7);
function T_pam() { return PropertiesService.getScriptProperties() }
function T_zap(k, v) { T_pam().setProperty(T.p + k, String(v)) }
function T_od(k) { return T_pam().getProperty(T.p + k) }
function T_szum(n) { n = Math.imul(n ^ n >>> 15, 2246822519); n = Math.imul(n ^ n >>> 13, 3266489917); return ((n ^ n >>> 16) >>> 0) / 4294967296 - .5 }
function T_cena(r, k) { let x = 0; for (let j = 1; j <= 6; j++) x += .004 * Math.sin(k / (7 * j * j + r) + r * j); return (r === 7 ? 150 : r > 4 ? 1.1 : 100) * Math.exp(x + .001 * T_szum(k % 1e6 * 8 + r)) }
function T_dane(rynek, ile, teraz) { const Q = RDZEN_TESTU.USTAWIENIA.krok, r = RDZEN_TESTU.USTAWIENIA.rynki.indexOf(rynek), l = [];
  for (let k = Math.floor(teraz / Q); l.length < ile; k--) { const t = k * Q; if (r > 4 && !AF.fxOpen(t)) continue; const o = T_cena(r, k - 1), c = T_cena(r, k), z = .0004 * (1 + T_szum(k % 1e6 * 8 + r + 77)); l.push({ t: t, o: o, h: Math.max(o, c) * (1 + z), l: Math.min(o, c) * (1 - z), c: c }) }
  return JSON.stringify(l.reverse()) }
// SZTUCZNY KIERUNEK z numeru świecy, bez związku z analizą. Silnik liczy się obok tylko po to, żeby zmierzyć czas; jego kierunek jest odrzucany.
function T_sztucznyKierunek(rynek, sw) { AF.forecast(sw, rynek); const n = Math.floor(sw[sw.length - 1].t / RDZEN_TESTU.USTAWIENIA.krok) + RDZEN_TESTU.USTAWIENIA.rynki.indexOf(rynek) * 3; return { side: n % 9 === 0 ? 1 : n % 9 === 4 ? -1 : 0, w: .004 } }
let T_przerwij = "", T_martwy = false, T_zapisy = 0, T_nr = 0;
function T_wylacz(rodzaj) { T_zap("p_" + T_ID, rodzaj); T_martwy = true; throw new Error("PRZERWANO") } // od tej chwili to uruchomienie nic już nie zapisuje
function T_zyje() { if (T_martwy) throw new Error("PRZERWANO") }
// JEDYNY zestaw, na którym pracuje rdzeń testu: sztuczne dane, sztuczny kierunek, udawana wysyłka do pamięci projektu.
const ATRAPY = Object.freeze({ zegar: function () { return Date.now() }, spij: function (ms) { Utilities.sleep(ms) }, ocena: T_sztucznyKierunek, blokada: Object.freeze({ tryLock: function (ms) { return LockService.getScriptLock().tryLock(ms) }, releaseLock: function () { LockService.getScriptLock().releaseLock() } }),
  pamiec: Object.freeze({ getProperty: function (k) { T_zyje(); return T_pam().getProperty(k) }, setProperty: function (k, v) { T_zyje(); T_pam().setProperty(k, v); if (T_przerwij === "zapis" && ++T_zapisy === 4) T_wylacz("zapis") } }),
  dane: function (r, ile, teraz) { T_zyje(); const a = "a_" + Math.floor(teraz / RDZEN_TESTU.USTAWIENIA.krok); if (!T_od(a)) T_zap(a, teraz); return T_dane(r, ile, teraz) }, // chwila pierwszej analizy świecy
  probneWeto: function (r, b, x) { const stop = Math.floor(x.t / RDZEN_TESTU.USTAWIENIA.krok) % 5 === 0; if (stop) T_zap("v_" + x.id, 1); return { blokada: stop } }, // próbne weto: sprawdza, czy blokada działa
  wyslij: function (tekst) { T_zyje(); if (Math.random() < .1) throw new Error("udawana awaria"); // nic nie wychodzi: zostaje tylko ślad „dotarło”
    T_zap("w_" + T_ID + "_" + T_nr++, tekst.split("\n").pop().slice(3) + (tekst.indexOf("WYJŚCIE") > 0 ? "|K" : "|W")); if (T_przerwij === "wysylka") T_wylacz("wysylka"); return true } });
function T_trwa() { return !!T_od("od") && !T_od("koniec") && Date.now() < +T_od("od") + T.czas }
function T_bieg(kto) { if (!T_od("od") || T_od("koniec")) return; if (!T_trwa()) { T_zap("koniec", +T_od("od") + T.czas); T_usun(); return }
  T_zap("s_" + T_ID, kto + "|" + T_START); // ślad startu PRZED pracą: zatrzymane uruchomienie nie znika z raportu
  const los = Math.random(); if (kto === "A") T_przerwij = los < .1 ? "zapis" : los < .2 ? "wysylka" : "";
  let w; try { w = RDZEN_TESTU.cykl() } catch (e) { w = "błąd " + String(e && e.message).slice(0, 60).replace(/\|/g, "/") }
  if (!T_martwy) T_zap("e_" + T_ID, (Date.now() - T_START) + "|" + w) } // udawane wyłączenie nie zostawia śladu końca, jak prawdziwe
function AFTEST_zadanieA() { T_bieg("A") }
function AFTEST_zadanieB() { T_bieg("B") }
function AFTEST_kolizja() { if (!T_trwa()) return; const b = LockService.getScriptLock(); let w; T_zap("ks_" + T_ID, T_START);
  if (!b.tryLock(20000)) w = "bez blokady"; else { const a = Date.now(); T_zap("kto", T_ID); Utilities.sleep(3000); w = (T_od("kto") === T_ID ? "ok" : "KOLIZJA") + "~" + a + "~" + Date.now(); if (Math.random() < .5) b.releaseLock() } // co druga blokada celowo porzucona
  T_zap("ke_" + T_ID, w) }
function T_moje() { return ScriptApp.getProjectTriggers().filter(function (x) { return T.zadania.indexOf(x.getHandlerFunction()) >= 0 }) }
function T_usun() { T_moje().forEach(function (x) { ScriptApp.deleteTrigger(x) }) }
function T_klucze() { return T_pam().getKeys().filter(function (k) { return k.indexOf(T.p) === 0 }) }
function T_wypisz(l) { const t = l.join("\n"); console.log(t); return t }
function SPRAWDZ() { if (T_trwa()) return T_wypisz(["Test trwa, więc SPRAWDZ nic nie robi."]); const l = ["SPRAWDZ " + new Date().toISOString()], t = Date.UTC(2030, 2, 5), c = []; let a;
  const x = AF.forecast(JSON.parse(T_dane("BTC/USDT", 1000, t)), "BTC/USDT"), y = AF.forecast(JSON.parse(T_dane("EUR/USD", 1000, t)), "EUR/USD"), s = [x.pr, x.avg, x.w, y.pr, y.avg, y.w].map(function (v) { return v.toFixed(9) }).join(";") + ";" + x.N + ";" + y.N;
  l.push("Silnik: " + (s === T.wzorzec ? "identyczny z wzorcem" : "RÓŻNY " + s));
  for (let i = 0; i < 5; i++) { a = Date.now(); RDZEN_TESTU.USTAWIENIA.rynki.forEach(function (r) { AF.forecast(JSON.parse(T_dane(r, 1000, t + i * 9e5)), r) }); c.push(Date.now() - a) } l.push("Obliczenia 8 rynków, ms: " + c.join(", "));
  try { a = Date.now(); for (let i = 0; i < 20; i++) { T_zap("x", i); T_od("x") } l.push("Zapis i odczyt pamięci, średnio ms: " + Math.round((Date.now() - a) / 20)) } finally { T_pam().deleteProperty(T.p + "x") }
  a = Date.now(); const b = LockService.getScriptLock(); if (b.tryLock(1000)) b.releaseLock(); l.push("Blokada, ms: " + (Date.now() - a)); l.push("Inne harmonogramy w projekcie: " + (ScriptApp.getProjectTriggers().length - T_moje().length) + " (nie ruszam)"); return T_wypisz(l) }
function START() { if (T_moje().length || T_trwa()) return T_wypisz(["Test już trwa. Nic nie zmieniam."]); if (T_klucze().length) return T_wypisz(["Są zapisy poprzedniego testu. Najpierw RAPORT, potem WYCZYSC. Nic nie zmieniam."]);
  if (ScriptApp.getProjectTriggers().length > 9) return T_wypisz(["Za mało wolnych harmonogramów w projekcie. Nic nie zmieniam."]);
  try { T_zap("od", Date.now()); for (let i = 0; i < 2; i++) ScriptApp.newTrigger(T.zadania[i]).timeBased().everyMinutes(5).create(); for (let i = 0; i < 9; i++) ScriptApp.newTrigger(T.zadania[2]).timeBased().after((1 + 20 * Math.floor(i / 3)) * 6e4).create() }
  catch (e) { T_usun(); T_klucze().forEach(function (k) { T_pam().deleteProperty(k) }); return T_wypisz(["Start się nie udał, wszystko cofnięte: " + e.message]) }
  return T_wypisz(["Start " + new Date().toISOString() + ". Możesz zamknąć stronę. Za dobę uruchom RAPORT."]) }
function STOP() { const n = T_moje().length; if (T_od("od") && !T_od("koniec")) T_zap("koniec", Math.min(Date.now(), +T_od("od") + T.czas)); T_usun(); return T_wypisz(["Usunięte harmonogramy testu: " + n + ". Zapisy zostały, możesz uruchomić RAPORT."]) }
function WYCZYSC() { if (T_moje().length || T_trwa()) return T_wypisz(["Test trwa. Najpierw STOP. Nic nie usuwam."]); const b = LockService.getScriptLock(); if (!b.tryLock(5000)) return T_wypisz(["Ostatnie zadanie jeszcze pracuje. Spróbuj za chwilę. Nic nie usuwam."]);
  const k = T_klucze(); k.forEach(function (x) { T_pam().deleteProperty(x) }); b.releaseLock(); return T_wypisz(["Usunięte zapisy testu: " + k.length + "."]) }
function T_roz(v) { if (!v.length) return "brak"; v = v.slice().sort(function (a, b) { return a - b }); const q = function (x) { return v[Math.min(v.length - 1, Math.floor(x * v.length))] }; return "min " + v[0] + ", mediana " + q(.5) + ", 95% " + q(.95) + ", maks " + v[v.length - 1] }
// Tylko odczyt
function RAPORT() { const wsz = T_pam().getProperties(), w = {}, l = ["RAPORT " + new Date().toISOString() + " (mechanizm, nie jakość strategii)"]; Object.keys(wsz).forEach(function (k) { if (k.indexOf(T.p) === 0) w[k.slice(T.p.length)] = wsz[k] });
  const od = +w.od, teraz = Date.now(); if (!od) return T_wypisz(["Nie było testu."]); const kres = Math.min(+w.koniec || teraz, od + T.czas), ile = kres - od, grupa = function (p) { return Object.keys(w).filter(function (k) { return k.indexOf(p) === 0 }) };
  const r = grupa("s_").map(function (k) { const id = k.slice(2), a = w[k].split("|"), e = w["e_" + id] ? w["e_" + id].split("|") : null; return { kto: a[0], t: +a[1], d: e ? +e[0] : null, w: e ? e[1] : w["p_" + id] ? "udawane wyłączenie: " + w["p_" + id] : teraz - a[1] < 42e4 ? "jeszcze trwa" : "PRZERWANE PRZEZ GOOGLE" } }).sort(function (a, b) { return a.t - b.t });
  l.push("Czas testu, godzin: " + (ile / 36e5).toFixed(1) + (w.koniec ? " (zakończony)" : " (w toku)"));
  ["A", "B"].forEach(function (z) { const v = r.filter(function (x) { return x.kto === z }), g = []; for (let i = 1; i < v.length; i++) g.push(Math.round((v[i].t - v[i - 1].t) / 1000)); l.push("Zadanie " + z + ": rozpoczętych " + v.length + " z ok. " + Math.floor(ile / 3e5) + "; odstęp s (powinno być 300): " + T_roz(g) + "; przerw ponad 10 min: " + g.filter(function (x) { return x > 600 }).length) });
  const lic = {}; r.forEach(function (x) { lic[x.w] = (lic[x.w] || 0) + 1 }); l.push("Wyniki: " + JSON.stringify(lic)); l.push("Rozpoczęte bez zakończenia: " + r.filter(function (x) { return x.d === null }).length + ", w tym niewyjaśnione: " + (lic["PRZERWANE PRZEZ GOOGLE"] || 0));
  const Q = RDZEN_TESTU.USTAWIENIA.krok, op = grupa("a_").map(function (k) { return Math.round((+w[k] - +k.slice(2) * Q) / 1000) }); l.push("Od zamknięcia świecy do pierwszej analizy, s: " + T_roz(op) + "; świec bez analizy: " + Math.max(0, Math.floor(kres / Q) - Math.floor(od / Q) - op.length));
  const kon = r.filter(function (x) { return x.d !== null }); l.push("Czas uruchomienia (tylko zakończone), ms: " + T_roz(kon.map(function (x) { return x.d }))); l.push("Razem minut na dobę, zakończone: " + (kon.reduce(function (a, x) { return a + x.d }, 0) / 6e4 * 864e5 / ile).toFixed(1) + " z 90");
  let nak = 0; r.forEach(function (x, i) { if (x.d !== null && r[i + 1] && r[i + 1].t < x.t + x.d) nak++ }); l.push("Uruchomienia nałożone w czasie: " + nak);
  const ks = grupa("ks_"), ke = grupa("ke_").map(function (k) { return w[k].split("~") }), prz = ke.filter(function (x) { return x.length === 3 }).sort(function (a, b) { return a[1] - b[1] }); let zl = prz.filter(function (x) { return x[0] !== "ok" }).length; for (let j = 1; j < prz.length; j++) if (+prz[j][1] < +prz[j - 1][2]) zl++;
  const st = ks.map(function (k) { return +w[k] }).sort(function (a, b) { return a - b }); l.push("Próby kolizji: rozpoczęte " + ks.length + " z 9, zakończone " + ke.length + "; naruszenia blokady: " + zl + "; bez blokady: " + ke.filter(function (x) { return x[0] === "bez blokady" }).length + "; rozrzut startu trójek s: " + [0, 3, 6].map(function (i) { const v = st.slice(i, i + 3); return v.length === 3 ? Math.round((v[2] - v[0]) / 1000) : "?" }).join(", "));
  const we = {}, wy = {}, cz = {}, s = w.stan ? JSON.parse(w.stan) : { otwarte: [], kolejka: [] }; let pw = 0; grupa("w_").forEach(function (k) { const a = w[k].split("|"), o = a[1] === "W" ? we : wy; if (o[a[0]]) pw++; o[a[0]] = 1 }); s.otwarte.forEach(function (p) { cz[p.id] = 1 }); s.kolejka.forEach(function (q) { cz[q.id.replace(/-K$/, "")] = 1 });
  l.push("Sztuczne sygnały: wejść " + Object.keys(we).length + ", wyjść " + Object.keys(wy).length + ", otwartych lub w kolejce " + Object.keys(cz).length); l.push("ZGUBIONE WYJŚCIA: " + Object.keys(we).filter(function (x) { return !wy[x] && !cz[x] }).length);
  l.push("Powtórki: " + pw + " (najwyżej tyle, ile wyłączeń: " + r.filter(function (x) { return x.d === null }).length + "); wyjścia bez dotarcia wejścia: " + Object.keys(wy).filter(function (x) { return !we[x] }).length + "; spóźnione, niewysłane wejścia: " + (s.spoznione || 0));
  const v = grupa("v_"); l.push("Próbne weto: zablokowanych " + v.length + ", mimo to wysłanych " + v.filter(function (k) { return we[k.slice(2)] }).length); l.push("Błędy obsłużone (w tym udawane awarie wysyłki): " + (s.bledy || 0) + "; pamięć testu, bajty: " + JSON.stringify(w).length); return T_wypisz(l) }
