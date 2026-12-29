/* HARD VETO, stan na etap badań: BLOKUJE KAŻDE rzeczywiste wejście, bez wyjątku i bez przełącznika.
   Nic nie jest podłączone. Nie ma tu pobierania, wysyłania, pamięci ani kodu testów na atrapach.
   Zgodę na wejście oznaczałoby wyłącznie blokada === false, a ten plik nigdzie takiej odpowiedzi nie tworzy.
   Kontrola globalna: jej błąd blokuje wszystkie rynki i żaden rynek jej nie omija. Test rynkowy: jego niepowodzenie blokuje tylko ten rynek.
   Nawet komplet zaliczonych testów niczego nie odblokuje: do tego trzeba zmienić ten plik, za osobną zgodą właściciela. */
const HARD_VETO = (function () {
  "use strict";
  // Każdy z 26 zatwierdzonych testów dotyczy jednego rynku. Testów globalnych w tym zestawie nie ma, więc lista jest pusta.
  const GLOBALNE = Object.freeze([]);
  const RYNKOWE = Object.freeze({
    "BTC/USDT": Object.freeze(["P1 BTC/USDT", "P4 BTC/USDT"]),
    "ETH/USDT": Object.freeze(["P1 ETH/USDT", "P3 ETH/USDT", "P4 ETH/USDT"]),
    "SOL/USDT": Object.freeze(["P1 SOL/USDT", "P3 SOL/USDT", "P4 SOL/USDT"]),
    "BNB/USDT": Object.freeze(["P1 BNB/USDT", "P3 BNB/USDT", "P4 BNB/USDT"]),
    "XRP/USDT": Object.freeze(["P1 XRP/USDT", "P3 XRP/USDT", "P4 XRP/USDT"]),
    "EUR/USD": Object.freeze(["P1 EUR/USD", "P2 EUR/USD Londyn", "P2 EUR/USD Nowy Jork", "P4 EUR/USD"]),
    "GBP/USD": Object.freeze(["P1 GBP/USD", "P2 GBP/USD Londyn", "P2 GBP/USD Nowy Jork", "P4 GBP/USD"]),
    "USD/JPY": Object.freeze(["P1 USD/JPY", "P2 USD/JPY Londyn", "P2 USD/JPY Nowy Jork", "P4 USD/JPY"])
  });
  const TESTY = Object.freeze(GLOBALNE.concat(Object.keys(RYNKOWE).reduce(function (a, r) { return a.concat(RYNKOWE[r]) }, [])));
  const ILE = 26, WARUNKI = Object.freeze(["liczebnosc", "holm", "A", "B", "AB", "pesym"]);
  const ROZSTRZYGNIETE = Object.freeze(["ZALICZONA", "NIEZALICZONA", "STRATA POTWIERDZONA"]), BEZ_ODPOWIEDZI = Object.freeze(["BRAK DANYCH", "NIEWYSTARCZAJĄCE DANE"]);
  function pola(o, nazwy) { return !!o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).sort().join() === nazwy.slice().sort().join() }

  // KONTROLA GLOBALNA. Zwraca powody blokady wszystkich rynków. Pusta lista NIE jest zgodą na wejście.
  // Przyjmuje wyłącznie tekst JSON, bo obiekt mógłby za każdym odczytem odpowiadać inaczej.
  function globalne(tekst) {
    if (typeof tekst !== "string") return ["brak wyników 26 testów"];
    let d; try { d = JSON.parse(tekst) } catch (e) { return ["wyniki są uszkodzone"] }
    if (JSON.stringify(d) !== tekst) return ["zapis wyników jest niejednoznaczny"]; // np. to samo pole podane dwa razy
    if (!pola(d, ["pochodzenie", "wyniki"]) || !Array.isArray(d.wyniki)) return ["wyniki mają nieznany układ"];
    const l = []; if (d.pochodzenie !== "BADANIE") l.push("wyniki nie pochodzą z właściwego badania");
    if (TESTY.length !== ILE || d.wyniki.length !== ILE) l.push("liczba testów inna niż " + ILE);
    d.wyniki.forEach(function (w) { if (!w || TESTY.indexOf(w.id) < 0) l.push("nieznany test") });
    TESTY.forEach(function (id) {
      const m = d.wyniki.filter(function (w) { return w && w.id === id }), w = m[0], zle = function (t) { l.push(id + ": " + t) };
      if (!m.length) return zle("brak wyniku"); if (m.length > 1) return zle("wynik podany więcej niż raz");
      if (!pola(w, ["id", "status", "p", "warunki"])) return zle("wynik niekompletny");
      if (typeof w.p !== "number" || !(w.p >= 0 && w.p <= 1)) return zle("błędna wartość p");
      if (BEZ_ODPOWIEDZI.indexOf(w.status) >= 0) { if (w.p !== 1) zle("test bez odpowiedzi musi mieć p równe 1"); return } // sam brak odpowiedzi blokuje rynek niżej
      if (ROZSTRZYGNIETE.indexOf(w.status) < 0) return zle("nieznany status");
      const nazwy = id.slice(0, 2) === "P3" ? WARUNKI.concat("K") : WARUNKI;
      if (!pola(w.warunki, nazwy) || nazwy.some(function (n) { return typeof w.warunki[n] !== "boolean" })) return zle("warunki niekompletne");
      if (!w.warunki.liczebnosc) return zle("status sprzeczny z liczbą sygnałów");
      if (nazwy.every(function (n) { return w.warunki[n] }) !== (w.status === "ZALICZONA")) return zle("status sprzeczny z warunkami");
    });
    if (l.length) return l;
    // Korekta Holma obejmuje wszystkie 26 testów naraz, więc jest liczona od nowa i jej naruszenie blokuje wszystko
    const k = d.wyniki.slice().sort(function (a, b) { return a.p - b.p }); let stop = false;
    k.forEach(function (w, i) { if (!(w.p < .05 / (ILE - i))) stop = true; if (stop && w.status === "ZALICZONA") l.push(w.id + ": sprzeczny z korektą Holma") });
    GLOBALNE.forEach(function (id) { const w = d.wyniki.filter(function (x) { return x.id === id })[0]; if (w.status !== "ZALICZONA") l.push(id + ": test globalny, " + w.status) });
    return l;
  }

  // KONTROLA RYNKU. Zawsze zaczyna od globalnej; dopiero gdy ta nie ma zastrzeżeń, sprawdza wszystkie testy tego rynku.
  function rynkowe(rynek, tekst) {
    const g = globalne(tekst); if (g.length) return g.map(function (t) { return "GLOBALNIE: " + t });
    if (typeof rynek !== "string" || Object.keys(RYNKOWE).indexOf(rynek) < 0) return ["nieznany rynek"];
    const l = []; JSON.parse(tekst).wyniki.forEach(function (w) { if (RYNKOWE[rynek].indexOf(w.id) >= 0 && w.status !== "ZALICZONA") l.push(rynek + ": " + w.id + ", " + w.status) });
    return l;
  }

  // idTestu: na którym teście tego rynku opiera się wejście. Odpowiedź ma zawsze blokada: true, cokolwiek zostanie podane.
  function sprawdz(rynek, idTestu, tekst) {
    let powody = ["Etap badań: wszystkie rzeczywiste wejścia są zablokowane"];
    try {
      powody = powody.concat(rynkowe(rynek, tekst));
      if (typeof rynek !== "string" || Object.keys(RYNKOWE).indexOf(rynek) < 0 || RYNKOWE[rynek].indexOf(idTestu) < 0) powody.push("wejście nie wskazuje testu tego rynku");
    } catch (e) { powody = ["Etap badań: wszystkie rzeczywiste wejścia są zablokowane", "błąd sprawdzania"] }
    return { blokada: true, powody: powody };
  }
  return Object.freeze({ sprawdz: sprawdz, globalne: globalne, rynkowe: rynkowe, TESTY: TESTY, GLOBALNE: GLOBALNE, RYNKOWE: RYNKOWE });
})();
