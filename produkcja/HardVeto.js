/* HARD VETO, stan na etap badań: BLOKUJE KAŻDE rzeczywiste wejście, bez wyjątku i bez przełącznika.
   Nic nie jest podłączone. Nie ma tu pobierania, wysyłania, pamięci ani kodu testów na atrapach.
   Zgodę na wejście oznaczałoby wyłącznie blokada === false, a ten plik nigdzie takiej odpowiedzi nie tworzy.
   Warunki 26 testów są już sprawdzane, ale nawet komplet zaliczonych niczego nie odblokuje: do tego trzeba zmienić ten plik, za osobną zgodą właściciela. */
const HARD_VETO = (function () {
  "use strict";
  const TESTY = Object.freeze([
    "P1 BTC/USDT", "P1 ETH/USDT", "P1 SOL/USDT", "P1 BNB/USDT", "P1 XRP/USDT", "P1 EUR/USD", "P1 GBP/USD", "P1 USD/JPY",
    "P2 EUR/USD Londyn", "P2 EUR/USD Nowy Jork", "P2 GBP/USD Londyn", "P2 GBP/USD Nowy Jork", "P2 USD/JPY Londyn", "P2 USD/JPY Nowy Jork",
    "P3 ETH/USDT", "P3 SOL/USDT", "P3 BNB/USDT", "P3 XRP/USDT",
    "P4 BTC/USDT", "P4 ETH/USDT", "P4 SOL/USDT", "P4 BNB/USDT", "P4 XRP/USDT", "P4 EUR/USD", "P4 GBP/USD", "P4 USD/JPY"]);
  const WARUNKI = Object.freeze(["liczebnosc", "holm", "A", "B", "AB", "pesym"]);
  function pola(o, nazwy) { return !!o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).sort().join() === nazwy.slice().sort().join() }

  // Co jest nie tak z wynikami 26 testów. Pusta lista oznacza tylko „wyniki są kompletne i jednoznaczne”, NIE zgodę na wejście.
  // Przyjmuje wyłącznie tekst JSON, bo obiekt mógłby za każdym odczytem odpowiadać inaczej.
  function braki(tekst) {
    if (typeof tekst !== "string") return ["brak wyników 26 testów"];
    let d; try { d = JSON.parse(tekst) } catch (e) { return ["wyniki są uszkodzone"] }
    if (JSON.stringify(d) !== tekst) return ["zapis wyników jest niejednoznaczny"]; // np. to samo pole podane dwa razy
    if (!pola(d, ["pochodzenie", "wyniki"]) || !Array.isArray(d.wyniki)) return ["wyniki mają nieznany układ"];
    const l = []; if (d.pochodzenie !== "BADANIE") l.push("wyniki nie pochodzą z właściwego badania");
    if (d.wyniki.length !== TESTY.length) l.push("liczba testów inna niż " + TESTY.length);
    d.wyniki.forEach(function (w) { if (!w || TESTY.indexOf(w.id) < 0) l.push("nieznany test") });
    TESTY.forEach(function (id) {
      const m = d.wyniki.filter(function (w) { return w && w.id === id }), w = m[0], zle = function (t) { l.push(id + ": " + t) };
      if (!m.length) return zle("brak wyniku"); if (m.length > 1) return zle("wynik podany więcej niż raz");
      if (!pola(w, ["id", "status", "p", "warunki"])) return zle("wynik niekompletny");
      if (w.status !== "ZALICZONA" && w.status !== "NIEZALICZONA" && w.status !== "STRATA POTWIERDZONA") return zle("test nierozstrzygnięty"); // także BRAK DANYCH i NIEWYSTARCZAJĄCE DANE
      if (typeof w.p !== "number" || !(w.p >= 0 && w.p <= 1)) return zle("błędna wartość p");
      const nazwy = id.slice(0, 2) === "P3" ? WARUNKI.concat("K") : WARUNKI;
      if (!pola(w.warunki, nazwy) || nazwy.some(function (n) { return typeof w.warunki[n] !== "boolean" })) return zle("warunki niekompletne");
      if (!w.warunki.liczebnosc) return zle("za mało danych");
      const wszystkie = nazwy.every(function (n) { return w.warunki[n] });
      if (wszystkie !== (w.status === "ZALICZONA")) return zle("status sprzeczny z warunkami");
    });
    if (l.length) return l;
    // Korekta Holma liczona od nowa: zaliczony test nie może jej przeczyć
    const k = d.wyniki.slice().sort(function (a, b) { return a.p - b.p }); let stop = false;
    k.forEach(function (w, i) { if (!(w.p < .05 / (TESTY.length - i))) stop = true; if (stop && w.warunki.holm) l.push(w.id + ": sprzeczny z korektą Holma") });
    return l;
  }

  // idTestu: na którym z 26 testów opiera się wejście. Odpowiedź ma zawsze blokada: true, cokolwiek zostanie podane.
  function sprawdz(idTestu, tekst) {
    let powody = ["Etap badań: wszystkie rzeczywiste wejścia są zablokowane"];
    try {
      const b = braki(tekst); powody = powody.concat(b);
      if (TESTY.indexOf(idTestu) < 0) powody.push("wejście nie wskazuje żadnego z 26 testów");
      else if (!b.length && JSON.parse(tekst).wyniki.filter(function (w) { return w.id === idTestu })[0].status !== "ZALICZONA") powody.push(idTestu + ": test niezaliczony");
    } catch (e) { powody = ["Etap badań: wszystkie rzeczywiste wejścia są zablokowane", "błąd sprawdzania"] }
    return { blokada: true, powody: powody };
  }
  return Object.freeze({ sprawdz: sprawdz, braki: braki, TESTY: TESTY });
})();
