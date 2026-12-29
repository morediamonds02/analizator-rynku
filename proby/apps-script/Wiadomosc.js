/* Treść sygnału. Poziomów cen nie ma w wiadomości: tylko odległości w procentach. Program niczego sam nie wysyła. */
var WIADOMOSC = (function () {
  "use strict";
  var FOREX = ["EUR/USD", "GBP/USD", "USD/JPY"], POLA = ["cena", "wejscie", "uniewaznienie", "poziomOceny"];
  function godzina(t) { return new Date(t).toLocaleString("pl-PL", { timeZone: "Europe/Warsaw", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) }
  function proc(x) { return (100 * Math.abs(x)).toFixed(2).replace(".", ",") + "%" }
  // Ostatnia zapora: żadna cena prognozy, w żadnym zaokrągleniu, nie może znaleźć się w tekście
  function bezCen(tekst, p) {
    var liczby = (tekst.replace(/\d+,\d\d%/g, "").match(/\d+(?:[.,]\d+)?/g) || []).map(function (x) { return x.replace(",", ".") });
    POLA.forEach(function (n) {
      var c = p[n]; if (typeof c !== "number") return;
      for (var d = 2; d <= 6; d++) if (liczby.indexOf(c.toFixed(d)) >= 0) throw new Error("Cena w treści wiadomości: nie wysyłam");
      if (liczby.indexOf(String(c)) >= 0) throw new Error("Cena w treści wiadomości: nie wysyłam");
    });
    return tekst;
  }
  function wejscie(p) {
    var s = p.decyzja === "KUPUJ" ? 1 : p.decyzja === "SPRZEDAJ" ? -1 : 0; if (!s) return null; // CZEKAJ: cisza
    return bezCen([
      p.rynek + ": " + (s > 0 ? "LONG" : "SHORT"),
      "Cel: " + proc(p.poziomOceny / p.wejscie - 1) + " od wejścia",
      "Unieważnienie: " + proc(p.uniewaznienie / p.wejscie - 1) + " od wejścia",
      "Ważny do: " + godzina(p.t + p.horyzont * 6e4),
      "Kurs sprawdź u swojego brokera.",
      "Nr " + p.id].join("\n"), p);
  }
  var KONIEC = { cel: "osiągnięty cel", uniewaznienie: "scenariusz unieważniony", czas: "minął czas ważności" };
  function wyjscie(p, powod) { if (!KONIEC[powod]) throw new Error("Nieznany powód wyjścia"); return bezCen([p.rynek + ": WYJŚCIE", "Powód: " + KONIEC[powod], "Nr " + p.id].join("\n"), p) }
  return { wejscie: wejscie, wyjscie: wyjscie, bezCen: bezCen, FOREX: FOREX };
})();
