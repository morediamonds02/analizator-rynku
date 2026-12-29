/* PRÓBA Google Apps Script. Tylko atrapy: brak adresów, kluczy i zapytań do sieci. ATRAPA_* dostarcza test.
   Kolejność: blokada → stan → nowe zamknięte świece → wyjścia → wejścia → kolejka wiadomości → puls. */
var USTAWIENIA = { rynki: ["BTC/USDT", "ETH/USDT", "SOL/USDT", "BNB/USDT", "XRP/USDT", "EUR/USD", "GBP/USD", "USD/JPY"], ile: 1000, krok: 9e5, spoznienie: 10 * 6e4, budzet: 50000, wyjscieDo: 24 * 36e5,
  dopuszczone: false }; // zmieni się dopiero po zaliczeniu 26 testów; do tego czasu odpowiedź brzmi CZEKAJ
function wczytajStan(w) { var s = w.getProperty("stan"); return s ? JSON.parse(s) : { swieca: {}, otwarte: [], kolejka: [], wyslane: [], puls: 0, spoznione: 0, bledy: 0 } }
function zapiszStan(w, s) { s.wyslane = s.wyslane.slice(-200); w.setProperty("stan", JSON.stringify(s)) }
function dodaj(s, id, tekst, doKiedy, wejscie) { if (s.wyslane.indexOf(id) >= 0 || s.kolejka.some(function (k) { return k.id === id })) return; s.kolejka.push({ id: id, tekst: tekst, doKiedy: doKiedy, wejscie: wejscie }) }
function ocenRynek(rynek, sw) { // atrapa reguł: poziomy próbne, bez znaczenia dla badania
  var f = typeof ATRAPA_OCENY === "function" ? ATRAPA_OCENY(rynek, sw) : AF.forecast(sw, rynek), c = sw[sw.length - 1], t = c.t + USTAWIENIA.krok;
  if (!f.side) return null; var w = Math.max(f.w, 1e-4);
  return { id: rynek.replace("/", "") + "-" + t.toString(36), rynek: rynek, t: t, cena: c.c, wejscie: c.c, horyzont: 240, decyzja: f.side > 0 ? "KUPUJ" : "SPRZEDAJ", poziomOceny: c.c * (1 + f.side * w), uniewaznienie: c.c * (1 - f.side * w) } }
function koniecPrognozy(p, sw, teraz) { // w jednej świecy liczy się wynik gorszy
  var s = p.decyzja === "KUPUJ" ? 1 : -1, kres = p.t + p.horyzont * 6e4;
  for (var i = 0; i < sw.length; i++) { var c = sw[i]; if (c.t < p.t) continue; if (c.t >= kres) break;
    if (s * ((s > 0 ? c.l : c.h) - p.uniewaznienie) <= 0) return "uniewaznienie"; if (s * ((s > 0 ? c.h : c.l) - p.poziomOceny) >= 0) return "cel" }
  return teraz >= kres ? "czas" : null }
// Wejście traci sens po kilku minutach i wtedy znika razem z prognozą. Gdy praca urwała się w trakcie wysyłki, mogło dotrzeć: prognoza zostaje, żeby nie zabrakło wyjścia. Wyjście jest ponawiane przez dobę.
function wyslijKolejke(w, s) { for (var i = 0; i < s.kolejka.length;) { var k = s.kolejka[i], ok = false; if (ATRAPA_ZEGAR() > k.doKiedy) { s.kolejka.splice(i, 1); if (k.wejscie && k.wTrakcie) s.wyslane.push(k.id); else if (k.wejscie) { s.spoznione++; s.otwarte = s.otwarte.filter(function (p) { return p.id !== k.id }) } else s.utracone = (s.utracone || 0) + 1; zapiszStan(w, s); continue }
    k.wTrakcie = true; zapiszStan(w, s);
    for (var j = 0; j < 3 && !ok; j++) { if (j) Utilities.sleep(2000); try { ok = ATRAPA_TELEGRAM(k.tekst) === true } catch (e) { s.bledy++ } }
    if (ok) { s.wyslane.push(k.id); s.kolejka.splice(i, 1) } else { k.wTrakcie = false; i++ } zapiszStan(w, s) } }
function uruchom() {
  var blokada = LockService.getScriptLock(); if (!blokada.tryLock(1000)) return "zajęte";
  try { var w = typeof ATRAPA_PAMIEC === "function" ? ATRAPA_PAMIEC() : PropertiesService.getScriptProperties(), s = wczytajStan(w), start = Date.now(), pominiete = 0;
    USTAWIENIA.rynki.forEach(function (rynek) {
      try { if (Date.now() - start > USTAWIENIA.budzet) { pominiete++; return }
        // nic nowego się nie zamknęło: bez pobierania i liczenia. Dzięki temu można uruchamiać co 5 minut.
        var oczek = Math.floor(ATRAPA_ZEGAR() / USTAWIENIA.krok) * USTAWIENIA.krok - USTAWIENIA.krok; if (s.swieca[rynek] >= oczek) return;
        if (AF.isFx(rynek) && !AF.fxOpen(oczek) && !s.otwarte.some(function (p) { return p.rynek === rynek })) return;
        var teraz = ATRAPA_ZEGAR(), sw = JSON.parse(ATRAPA_DANYCH(rynek, USTAWIENIA.ile, teraz)), k = AF.kontrola(rynek, "15min", sw, teraz), b = k.swiece;
        s.otwarte = s.otwarte.filter(function (p) { if (p.rynek !== rynek) return true; var r = koniecPrognozy(p, b, teraz); if (!r) return true; var czeka = s.kolejka.findIndex(function (k) { return k.id === p.id }); if (czeka >= 0 && !s.kolejka[czeka].wTrakcie) { s.kolejka.splice(czeka, 1); s.spoznione++; return false } if (czeka >= 0) s.kolejka.splice(czeka, 1); // wejście nie dotarło, więc wyjście byłoby niezrozumiałe
          dodaj(s, p.id + "-K", WIADOMOSC.wyjscie(p, r), teraz + USTAWIENIA.wyjscieDo, false); return false });
        if (!k.ok || b.length < 500) return; // wątpliwe dane: bez nowego sygnału
        var ost = b[b.length - 1].t; if (s.swieca[rynek] >= ost) return; s.swieca[rynek] = ost;
        if (!USTAWIENIA.dopuszczone || s.otwarte.some(function (p) { return p.rynek === rynek })) return;
        var p = ocenRynek(rynek, b); if (!p) return; if (teraz - p.t > USTAWIENIA.spoznienie) { s.spoznione++; return }
        var tekst = WIADOMOSC.wejscie(p); s.otwarte.push(p); dodaj(s, p.id, tekst, p.t + USTAWIENIA.spoznienie, true);
      } catch (e) { s.bledy++ } zapiszStan(w, s) });
    zapiszStan(w, s); wyslijKolejke(w, s); s.puls = ATRAPA_ZEGAR(); zapiszStan(w, s); return pominiete ? "niepełne" : "ok" }
  finally { blokada.releaseLock() } }
