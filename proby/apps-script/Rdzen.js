/* RDZEŃ: kolejność pracy, kolejka wiadomości i pilnowanie wyjść. Sam niczego nie pobiera, nie wysyła i nie zna sieci: wszystko dostaje z zewnątrz.
   Wejście wychodzi tylko wtedy, gdy: tryb na to pozwala, dane są dobre i weto odpowie wyraźnie „nie blokuję”. Brak weta blokuje. */
const RDZEN = (function () {
  "use strict";
  const U = Object.freeze({ rynki: Object.freeze(["BTC/USDT", "ETH/USDT", "SOL/USDT", "BNB/USDT", "XRP/USDT", "EUR/USD", "GBP/USD", "USD/JPY"]), ile: 1000, krok: 9e5, spoznienie: 6e5, budzet: 5e4, pamietane: 80 });
  const TEST = "AFTEST_stan", PRODUKCJA = "AF_stan";
  function wczytaj(p) { const s = p.pamiec.getProperty(p.klucz); return s ? JSON.parse(s) : { swieca: {}, otwarte: [], kolejka: [], wyslane: [], puls: 0, spoznione: 0, bledy: 0, weto: 0 } }
  function zapisz(p, s) { s.wyslane = s.wyslane.slice(-U.pamietane); p.pamiec.setProperty(p.klucz, JSON.stringify(s)) }
  function dodaj(p, s, id, tekst, wejscie, doKiedy) { if (s.wyslane.indexOf(id) >= 0 || s.kolejka.some(function (k) { return k.id === id })) return; s.kolejka.push({ id: id, tekst: (p.tryb === "test" ? "[TEST] " : "") + tekst, wejscie: wejscie, doKiedy: doKiedy, wTrakcie: false }) }
  function koniecPrognozy(p, sw, teraz) { // w jednej świecy liczy się wynik gorszy
    const s = p.decyzja === "KUPUJ" ? 1 : -1, kres = p.t + p.horyzont * 6e4;
    for (let i = 0; i < sw.length; i++) { const c = sw[i]; if (c.t < p.t) continue; if (c.t >= kres) break;
      if (s * ((s > 0 ? c.l : c.h) - p.uniewaznienie) <= 0) return "uniewaznienie"; if (s * ((s > 0 ? c.h : c.l) - p.poziomOceny) >= 0) return "cel" }
    return teraz >= kres ? "czas" : null }
  // Przed próbą wysyłki zapisujemy „w trakcie”. Jeśli praca urwie się przed potwierdzeniem, wiadomość MOGŁA dotrzeć.
  function wyslijKolejke(p, s) { for (let i = 0; i < s.kolejka.length;) { const k = s.kolejka[i];
      if (k.wejscie && p.zegar() > k.doKiedy) { // spóźnione wejście
        s.kolejka.splice(i, 1); if (k.wTrakcie) s.wyslane.push(k.id); // mogło dotrzeć: prognoza zostaje i dostanie wyjście
        else { s.spoznione++; s.otwarte = s.otwarte.filter(function (x) { return x.id !== k.id }) } zapisz(p, s); continue }
      let ok = false; k.wTrakcie = true; zapisz(p, s);
      for (let j = 0; j < 3 && !ok; j++) { if (j) p.spij(2000); try { ok = p.wyslij(k.tekst) === true } catch (e) { s.bledy++ } }
      if (ok) { s.wyslane.push(k.id); s.kolejka.splice(i, 1) } else { k.wTrakcie = false; i++ } zapisz(p, s) } } // wyjście nigdy się nie przedawnia
  function rynek(p, s, r, wejscia) {
    const oczek = Math.floor(p.zegar() / U.krok) * U.krok - U.krok; if (s.swieca[r] >= oczek) return; // nic nowego się nie zamknęło
    if (AF.isFx(r) && !AF.fxOpen(oczek) && !s.otwarte.some(function (x) { return x.rynek === r })) return;
    const teraz = p.zegar(), k = AF.kontrola(r, "15min", JSON.parse(p.dane(r, U.ile, teraz)), teraz), b = k.swiece;
    s.otwarte = s.otwarte.filter(function (x) { if (x.rynek !== r) return true; const powod = koniecPrognozy(x, b, teraz); if (!powod) return true;
      const c = s.kolejka.findIndex(function (q) { return q.id === x.id });
      if (c >= 0) { const mogloDotrzec = s.kolejka[c].wTrakcie; s.kolejka.splice(c, 1); if (!mogloDotrzec) { s.spoznione++; return false } s.wyslane.push(x.id) } // wejście na pewno nie dotarło: wyjście byłoby niezrozumiałe
      dodaj(p, s, x.id + "-K", WIADOMOSC.wyjscie(x, powod), false, 0); return false });
    if (!k.ok || b.length < 500) return; // wątpliwe dane: bez nowego sygnału
    const c = b[b.length - 1], t = c.t + U.krok; if (s.swieca[r] >= c.t) return; s.swieca[r] = c.t;
    if (!wejscia || s.otwarte.some(function (x) { return x.rynek === r }) || s.kolejka.some(function (q) { return !q.wejscie })) return; // zaległe wyjście wstrzymuje nowe wejścia
    const f = p.ocena(r, b); if (!f || f.side !== 1 && f.side !== -1 || !(f.w > 0)) return;
    const x = { id: (p.tryb === "test" ? "TEST-" : "") + r.replace("/", "") + "-" + t.toString(36), rynek: r, t: t, cena: c.c, wejscie: c.c, horyzont: 240, decyzja: f.side > 0 ? "KUPUJ" : "SPRZEDAJ", poziomOceny: c.c * (1 + f.side * f.w), uniewaznienie: c.c * (1 - f.side * f.w) };
    const v = p.veto(r, b, x); if (!v || v.blokada !== false) { s.weto++; return }
    if (teraz - t > U.spoznienie) { s.spoznione++; return }
    const tekst = WIADOMOSC.wejscie(x); s.otwarte.push(x); dodaj(p, s, x.id, tekst, true, t + U.spoznienie) }
  function cykl(p) {
    if (p.tryb === "test" ? p.klucz !== TEST : p.tryb !== "produkcja" || p.klucz !== PRODUKCJA) throw new Error("Tryb i pamięć nie pasują do siebie");
    const wejscia = (p.tryb === "test" || p.testy26 === true) && typeof p.veto === "function";
    if (!p.blokada.tryLock(1000)) return "zajęte";
    try { const s = wczytaj(p), start = Date.now(); let pominiete = 0;
      U.rynki.forEach(function (r) { if (Date.now() - start > U.budzet) { pominiete++; return } const przed = JSON.stringify(s); try { rynek(p, s, r, wejscia) } catch (e) { s.bledy++ } if (JSON.stringify(s) !== przed) zapisz(p, s) });
      wyslijKolejke(p, s); s.puls = p.zegar(); zapisz(p, s); return pominiete ? "niepełne" : "ok" }
    finally { p.blokada.releaseLock() } }
  return Object.freeze({ cykl: cykl, USTAWIENIA: U, TEST: TEST, PRODUKCJA: PRODUKCJA });
})();
