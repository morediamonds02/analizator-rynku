/* HARD VETO, stan na etap badań: BLOKUJE KAŻDE rzeczywiste wejście, bez wyjątku i bez przełącznika.
   Nic nie jest podłączone. Nie ma tu pobierania, wysyłania, pamięci ani kodu testów na atrapach.
   Zgodę na wejście oznaczałoby wyłącznie blokada === false, a ten plik nigdzie takiej odpowiedzi nie tworzy.
   Kolejność, której nic nie omija:
   1. globalnie: brakujący, uszkodzony lub sprzeczny wynik blokuje wszystkie rynki;
   2. rynek: BRAK DANYCH lub NIEWYSTARCZAJĄCE DANE w dowolnym jego teście blokuje cały ten rynek;
   3. hipoteza: test NIEZALICZONY lub STRATA POTWIERDZONA blokuje tylko wejścia oparte na tym teście.
   CZEGO TEN PLIK NIE SPRAWDZA: skąd naprawdę pochodzą wyniki, jaka wersja badania je policzyła i czy użyto zamrożonych zasad.
   Pole „pochodzenie” to tylko etykieta wpisana w tekst: odrzuca pomyłkę, np. SZTUCZNE, ale każdy może ją wpisać.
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
  const ROZSTRZYGNIETE = Object.freeze(["ZALICZONA", "NIEZALICZONA", "STRATA POTWIERDZONA"]);
  function pola(o, nazwy) { return !!o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).sort().join() === nazwy.slice().sort().join() }

  // KONTROLA GLOBALNA. Zwraca powody blokady wszystkich rynków. Pusta lista NIE jest zgodą na wejście.
  // Przyjmuje wyłącznie tekst JSON, bo obiekt mógłby za każdym odczytem odpowiadać inaczej.
  function globalne(tekst) {
    if (typeof tekst !== "string") return ["brak wyników 26 testów"];
    let d; try { d = JSON.parse(tekst) } catch (e) { return ["wyniki są uszkodzone"] }
    if (JSON.stringify(d) !== tekst) return ["zapis wyników jest niejednoznaczny"]; // np. to samo pole podane dwa razy
    if (!pola(d, ["pochodzenie", "wyniki"]) || !Array.isArray(d.wyniki)) return ["wyniki mają nieznany układ"];
    const l = []; if (d.pochodzenie !== "BADANIE") l.push("brak etykiety pochodzenia BADANIE");
    if (TESTY.length !== ILE || d.wyniki.length !== ILE) l.push("liczba testów inna niż " + ILE);
    d.wyniki.forEach(function (w) { if (!w || TESTY.indexOf(w.id) < 0) l.push("nieznany test") });
    TESTY.forEach(function (id) {
      const m = d.wyniki.filter(function (w) { return w && w.id === id }), w = m[0], zle = function (t) { l.push(id + ": " + t) };
      if (!m.length) return zle("brak wyniku"); if (m.length > 1) return zle("wynik podany więcej niż raz");
      // Budowa wyniku jest sprawdzana tak samo dla każdego statusu, także przy braku danych
      if (!pola(w, ["id", "status", "p", "dolS", "warunki"])) return zle("wynik niekompletny");
      const brak = w.status === "BRAK DANYCH", malo = w.status === "NIEWYSTARCZAJĄCE DANE", nazwy = id.slice(0, 2) === "P3" ? WARUNKI.concat("K") : WARUNKI;
      if (!brak && !malo && ROZSTRZYGNIETE.indexOf(w.status) < 0) return zle("nieznany status");
      if (typeof w.p !== "number" || !(w.p >= 0 && w.p <= 1)) return zle("błędna wartość p");
      if ((brak || malo) && w.p !== 1) return zle("test bez odpowiedzi musi mieć p równe 1");
      // Test bez odpowiedzi: dokładnie null. Test rozstrzygnięty: liczba skończona, więc NaN, Infinity i -Infinity odpadają
      if (brak || malo ? w.dolS !== null : typeof w.dolS !== "number" || !Number.isFinite(w.dolS)) return zle("błędna dolna granica przedziału");
      if (!pola(w.warunki, nazwy)) return zle("warunki niekompletne");
      // null oznacza „nie liczono” i jest dozwolone tylko tam, gdzie badanie rzeczywiście nie liczy warunku
      if (nazwy.some(function (n) { const nieLiczono = brak && n !== "holm" || malo && n === "K"; return nieLiczono ? w.warunki[n] !== null : typeof w.warunki[n] !== "boolean" })) return zle("błędna wartość warunku");
      if (brak) return;
      if (w.warunki.liczebnosc === malo) return zle("status sprzeczny z liczbą sygnałów");
      if (malo) return;
      if (nazwy.every(function (n) { return w.warunki[n] }) !== (w.status === "ZALICZONA")) return zle("status sprzeczny z warunkami");
    });
    if (l.length) return l;
    // Korekta Holma obejmuje 26 testów naraz. Jest liczona od nowa z samych wartości p i porównywana z polem warunki.holm KAŻDEGO testu, w obie strony.
    // Według zamrożonych zasad warunek holm to: próg Holma zdany ORAZ dolna granica przedziału 95% w okresie S powyżej zera.
    const k = d.wyniki.slice().sort(function (a, b) { return a.p - b.p }); let stop = false;
    k.forEach(function (w, i) {
      if (!(w.p < .05 / (ILE - i))) stop = true;
      const powinno = !stop && Number.isFinite(w.dolS) && w.dolS > 0;
      if (w.warunki.holm !== powinno) l.push(w.id + ": warunki.holm = " + w.warunki.holm + ", a z przeliczenia wychodzi " + powinno);
    });
    GLOBALNE.forEach(function (id) { const w = d.wyniki.filter(function (x) { return x.id === id })[0]; if (w.status !== "ZALICZONA") l.push(id + ": test globalny, " + w.status) });
    return l;
  }

  // KONTROLA RYNKU. Zawsze zaczyna od globalnej. Potem: czy każdy test tego rynku ma odpowiedź.
  function rynkowe(rynek, tekst) {
    const g = globalne(tekst); if (g.length) return g.map(function (t) { return "GLOBALNIE: " + t });
    if (typeof rynek !== "string" || Object.keys(RYNKOWE).indexOf(rynek) < 0) return ["nieznany rynek"];
    const l = []; JSON.parse(tekst).wyniki.forEach(function (w) { if (RYNKOWE[rynek].indexOf(w.id) >= 0 && ROZSTRZYGNIETE.indexOf(w.status) < 0) l.push("RYNEK " + rynek + ": " + w.id + ", " + w.status) });
    return l;
  }

  // KONTROLA HIPOTEZY. Zawsze zaczyna od globalnej i rynku. Potem: czy zaliczono dokładnie ten test, na którym opiera się wejście.
  function hipotezy(rynek, idTestu, tekst) {
    const r = rynkowe(rynek, tekst); if (r.length) return r;
    if (typeof idTestu !== "string" || RYNKOWE[rynek].indexOf(idTestu) < 0) return ["wejście nie wskazuje testu tego rynku"];
    const w = JSON.parse(tekst).wyniki.filter(function (x) { return x.id === idTestu });
    if (w.length !== 1) return ["HIPOTEZA " + idTestu + ": nie ma dokładnie jednego wyniku"];
    return w[0].status === "ZALICZONA" ? [] : ["HIPOTEZA " + idTestu + ": " + w[0].status];
  }

  // idTestu: na którym teście tego rynku opiera się wejście. Odpowiedź ma zawsze blokada: true, cokolwiek zostanie podane.
  function sprawdz(rynek, idTestu, tekst) {
    let powody = ["Etap badań: wszystkie rzeczywiste wejścia są zablokowane"];
    try { powody = powody.concat(hipotezy(rynek, idTestu, tekst));
    } catch (e) { powody = ["Etap badań: wszystkie rzeczywiste wejścia są zablokowane", "błąd sprawdzania"] }
    return { blokada: true, powody: powody };
  }
  return Object.freeze({ sprawdz: sprawdz, globalne: globalne, rynkowe: rynkowe, hipotezy: hipotezy, TESTY: TESTY, GLOBALNE: GLOBALNE, RYNKOWE: RYNKOWE });
})();
