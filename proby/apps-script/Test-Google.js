/* TEST NA KONCIE GOOGLE. Tylko sztuczne świece liczone wzorem. Bez internetu, kluczy, plików, poczty i Telegrama.
   1. SPRAWDZ   2. START   3. po dobie RAPORT   (STOP kończy wcześniej, WYCZYSC usuwa zapisy testu) */
var T = { czas: 24 * 36e5, wzorzec: "@@WZORZEC@@" }, T_START = Date.now();
var ATRAPA_ZEGAR = function () { return Date.now() };
function T_szum(n) { n = Math.imul(n ^ n >>> 15, 2246822519); n = Math.imul(n ^ n >>> 13, 3266489917); return ((n ^ n >>> 16) >>> 0) / 4294967296 - .5 }
function T_cena(r, k) { var x = 0, m = k % 1e6 | 0; for (var j = 1; j <= 6; j++) x += .004 * Math.sin(k / (7 * j * j + r) + r * j); return (r === 7 ? 150 : r > 4 ? 1.1 : 100) * Math.exp(x + .001 * T_szum(m * 8 + r)) }
var ATRAPA_DANYCH = function (rynek, ile, teraz) { var Q = USTAWIENIA.krok, r = USTAWIENIA.rynki.indexOf(rynek), n = Math.floor(teraz / Q), l = [];
  for (var k = n; l.length < ile; k--) { var t = k * Q; if (r > 4 && !AF.fxOpen(t)) continue; var o = T_cena(r, k - 1), c = T_cena(r, k), z = .0004 * (1 + T_szum(k % 1e6 * 8 + r + 77)); l.push({ t: t, o: o, h: Math.max(o, c) * (1 + z), l: Math.min(o, c) * (1 - z), c: c }) }
  return JSON.stringify(l.reverse()) };
// Prawdziwe obliczenie silnika dla czasu, sztuczny kierunek dla sprawdzenia wiadomości
var ATRAPA_OCENY = function (rynek, sw) { var f = AF.forecast(sw, rynek), n = Math.floor(sw[sw.length - 1].t / USTAWIENIA.krok) + USTAWIENIA.rynki.indexOf(rynek) * 3; return { side: n % 9 === 0 ? 1 : n % 9 === 4 ? -1 : 0, w: Math.max(f.w, .003) } };
function T_pam() { return PropertiesService.getScriptProperties() }
var T_nr = 0, T_przerwij = "", T_martwy = false, T_zapisy = 0;
var ATRAPA_PAMIEC = function () { var p = T_pam(); return { getProperty: function (k) { return p.getProperty(k) }, setProperty: function (k, v) { if (T_martwy) throw new Error("PRZERWANO"); p.setProperty(k, v); if (T_przerwij === "zapis" && ++T_zapisy === 4) { T_martwy = true; throw new Error("PRZERWANO") } } } };
var ATRAPA_TELEGRAM = function (tekst) { if (T_martwy) throw new Error("PRZERWANO"); if (Math.random() < .1) throw new Error("udawana awaria"); // zamiast wysyłki: ślad w pamięci testu
  var l = tekst.split("\n"); T_pam().setProperty("t_w_" + Date.now().toString(36) + "_" + (T_nr++) + Math.random().toString(36).slice(2, 6), l[l.length - 1].slice(3) + (tekst.indexOf("WYJŚCIE") > 0 ? "|K" : "|W")); if (T_przerwij === "wysylka") { T_martwy = true; throw new Error("PRZERWANO") } return true };
function T_bieg(kto) { var p = T_pam(), od = +p.getProperty("t_od"); if (!od) return; if (T_START > od + T.czas) { T_usun(); return }
  USTAWIENIA.dopuszczone = true; var los = Math.random(); if (kto === "A") T_przerwij = los < .1 ? "zapis" : los < .2 ? "wysylka" : ""; // udawane nagłe wyłączenia
  var w; try { w = uruchom() } catch (e) { w = "wyjątek" } if (T_martwy) w = "wyłączenie-" + T_przerwij; // dwa rodzaje
  p.setProperty("t_r_" + T_START.toString(36) + "_" + kto + Math.random().toString(36).slice(2, 5), [kto, T_START, Date.now() - T_START, w].join("|")) }
function zadanieA() { T_bieg("A") }
function zadanieB() { T_bieg("B") }
// Kolizja: kilka zadań naraz. W środku blokady nikt inny nie może podmienić znacznika.
function kolizja() { var p = T_pam(), od = +p.getProperty("t_od"); if (!od) return; var b = LockService.getScriptLock(), ja = Math.random().toString(36).slice(2), w;
  if (!b.tryLock(20000)) w = "bez blokady"; else { var a = Date.now(); p.setProperty("t_kto", ja); Utilities.sleep(3000); w = p.getProperty("t_kto") === ja ? "ok" : "KOLIZJA"; w += "~" + a + "~" + Date.now(); if (Math.random() < .5) b.releaseLock() } // co druga blokada celowo porzucona
  p.setProperty("t_k_" + T_START.toString(36) + Math.random().toString(36).slice(2, 5), T_START + "|" + w) }
function T_usun() { ScriptApp.getProjectTriggers().forEach(function (x) { if (["zadanieA", "zadanieB", "kolizja"].indexOf(x.getHandlerFunction()) >= 0) ScriptApp.deleteTrigger(x) }) }
function T_wypisz(l) { var t = l.join("\n"); console.log(t); return t }
function SPRAWDZ() { var l = ["SPRAWDZ " + new Date().toISOString()], t = Date.UTC(2030, 2, 5), a, c = [];
  var x = AF.forecast(JSON.parse(ATRAPA_DANYCH("BTC/USDT", 1000, t)), "BTC/USDT"), y = AF.forecast(JSON.parse(ATRAPA_DANYCH("EUR/USD", 1000, t)), "EUR/USD"), s = [x.pr, x.avg, x.w, y.pr, y.avg, y.w].map(function (v) { return v.toFixed(9) }).join(";") + ";" + x.N + ";" + y.N;
  l.push("Silnik: " + (s === T.wzorzec ? "identyczny z wzorcem" : "RÓŻNY " + s));
  for (var i = 0; i < 5; i++) { a = Date.now(); USTAWIENIA.rynki.forEach(function (r) { AF.forecast(JSON.parse(ATRAPA_DANYCH(r, 1000, t + i * 9e5)), r) }); c.push(Date.now() - a) } l.push("Obliczenia 8 rynków, ms: " + c.join(", "));
  a = Date.now(); for (i = 0; i < 20; i++) { T_pam().setProperty("t_x", "" + i); T_pam().getProperty("t_x") } T_pam().deleteProperty("t_x"); l.push("Zapis i odczyt pamięci, średnio ms: " + Math.round((Date.now() - a) / 20));
  a = Date.now(); var b = LockService.getScriptLock(); b.tryLock(1000); b.releaseLock(); l.push("Blokada, ms: " + (Date.now() - a)); l.push("Sieć w kodzie: brak. Pozwolenie dotyczy tylko harmonogramu."); return T_wypisz(l) }
function START() { var p = T_pam(); if (p.getProperty("t_od") && Date.now() < +p.getProperty("t_od") + T.czas) return T_wypisz(["Test już trwa. Najpierw STOP albo poczekaj na RAPORT."]); T_usun(); WYCZYSC(); p.setProperty("t_od", "" + Date.now());
  ScriptApp.newTrigger("zadanieA").timeBased().everyMinutes(5).create(); ScriptApp.newTrigger("zadanieB").timeBased().everyMinutes(5).create();
  for (var i = 0; i < 9; i++) ScriptApp.newTrigger("kolizja").timeBased().after((1 + 20 * Math.floor(i / 3)) * 6e4).create();
  return T_wypisz(["Start " + new Date().toISOString() + ". Możesz zamknąć stronę. Za dobę uruchom RAPORT."]) }
function STOP() { T_usun(); return T_wypisz(["Harmonogram testu usunięty. Zapisy zostały, możesz uruchomić RAPORT."]) }
function WYCZYSC() { var p = T_pam(), w = p.getProperties(); Object.keys(w).forEach(function (k) { if (k === "stan" || k.indexOf("t_") === 0) p.deleteProperty(k) }) }
function T_roz(v) { if (!v.length) return "brak"; v = v.slice().sort(function (a, b) { return a - b }); var q = function (x) { return v[Math.min(v.length - 1, Math.floor(x * v.length))] }; return "min " + v[0] + ", mediana " + q(.5) + ", 95% " + q(.95) + ", maks " + v[v.length - 1] }
function RAPORT() { var w = T_pam().getProperties(), od = +w.t_od, l = ["RAPORT " + new Date().toISOString()]; if (!od) return T_wypisz(["Nie było testu."]); var ile = Math.min(Date.now() - od, T.czas), r = [], k = [], m = [];
  Object.keys(w).forEach(function (x) { if (x.indexOf("t_r_") === 0) { var a = w[x].split("|"); r.push({ kto: a[0], t: +a[1], d: +a[2], w: a[3] }) } else if (x.indexOf("t_k_") === 0) { var b = w[x].split("|"); k.push({ t: +b[0], w: b[1] }) } else if (x.indexOf("t_w_") === 0) m.push(w[x]) });
  r.sort(function (a, b) { return a.t - b.t }); l.push("Trwa godzin: " + (ile / 36e5).toFixed(1));
  ["A", "B"].forEach(function (z) { var v = r.filter(function (x) { return x.kto === z }), g = []; for (var i = 1; i < v.length; i++) g.push(Math.round((v[i].t - v[i - 1].t) / 1000)); l.push("Zadanie " + z + ": " + v.length + " uruchomień z ok. " + Math.floor(ile / 3e5) + "; odstęp s (powinno być 300): " + T_roz(g) + "; przerw ponad 10 min: " + g.filter(function (x) { return x > 600 }).length) });
  var lic = {}; r.forEach(function (x) { lic[x.w] = (lic[x.w] || 0) + 1 }); l.push("Wyniki: " + JSON.stringify(lic));
  var liczyl = {}, op = []; r.forEach(function (x) { if (x.w !== "ok" || x.d < 0) return; var s = Math.floor(x.t / 9e5); if (!liczyl[s]) { liczyl[s] = 1; op.push(Math.round((x.t - s * 9e5) / 1000)) } }); l.push("Od zamknięcia świecy do pierwszej analizy, s: " + T_roz(op) + "; świec bez analizy: " + Math.max(0, Math.floor(ile / 9e5) - op.length));
  l.push("Czas uruchomienia, ms: " + T_roz(r.map(function (x) { return x.d }))); var suma = r.reduce(function (a, x) { return a + x.d }, 0); l.push("Razem minut na dobę: " + (suma / 6e4 * 864e5 / ile).toFixed(1) + " z 90");
  var nak = 0; r.forEach(function (x, i) { if (r[i + 1] && r[i + 1].t < x.t + x.d) nak++ }); l.push("Uruchomienia nałożone w czasie: " + nak);
  var prz = k.map(function (x) { return x.w.split("~") }).filter(function (x) { return x.length === 3 }).sort(function (a, b) { return a[1] - b[1] }), zl = prz.filter(function (x) { return x[0] !== "ok" }).length; for (var j = 1; j < prz.length; j++) if (+prz[j][1] < +prz[j - 1][2]) zl++;
  l.push("Próby kolizji: " + k.length + " z 9; naruszenia blokady: " + zl + "; bez blokady: " + k.filter(function (x) { return x.w === "bez blokady" }).length + "; rozrzut startu trójek s: " + [0, 3, 6].map(function (i) { var v = k.map(function (x) { return x.t }).sort(function (a, b) { return a - b }).slice(i, i + 3); return v.length === 3 ? Math.round((v[2] - v[0]) / 1000) : "?" }).join(", "));
  var we = {}, wy = {}, pw = 0; m.forEach(function (x) { var a = x.split("|"), o = a[1] === "W" ? we : wy; if (o[a[0]]) pw++; o[a[0]] = 1 }); var st = w.stan ? JSON.parse(w.stan) : { otwarte: [], kolejka: [] }, cz = {}; st.otwarte.forEach(function (p) { cz[p.id] = 1 }); st.kolejka.forEach(function (q) { cz[q.id.replace(/-K$/, "")] = 1 });
  l.push("Sygnały próbne: wejść " + Object.keys(we).length + ", wyjść " + Object.keys(wy).length + ", powtórek " + pw + " (dopuszczalne: tyle co wyłączeń przy wysyłce: " + (lic["wyłączenie-wysylka"] || 0) + "), zgubionych wyjść " + Object.keys(we).filter(function (x) { return !wy[x] && !cz[x] }).length + ", wyjść bez wejścia (możliwe tylko po wyłączeniu) " + Object.keys(wy).filter(function (x) { return !we[x] }).length + ", spóźnionych wejść " + (st.spoznione || 0));
  l.push("Pamięć zajęta, bajty: " + JSON.stringify(w).length); return T_wypisz(l) }
