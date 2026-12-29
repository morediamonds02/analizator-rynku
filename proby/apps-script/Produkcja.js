/* WŁAŚCIWY PROGRAM. Tego pliku NIE MA w kodzie testu. Nic nie jest podłączone.
   Blokada 26 testów: zmieni ją tylko osobna zmiana w tym miejscu po wynikach i zgodzie właściciela. Żaden argument ani inny plik jej nie przestawi. */
const PROGRAM = (function () {
  "use strict";
  const DOPUSZCZENIE = Object.freeze({ testy26: false });
  function uruchom(polaczenia) { return RDZEN.cykl(Object.assign({}, polaczenia, { tryb: "produkcja", klucz: RDZEN.PRODUKCJA, testy26: DOPUSZCZENIE.testy26 })) }
  return Object.freeze({ uruchom: uruchom, dopuszczony: function () { return DOPUSZCZENIE.testy26 } });
})();
