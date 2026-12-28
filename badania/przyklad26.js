"use strict";
// Przykładowy raport na SZTUCZNYCH rynkach: przewaga włożona tylko do P2. Przechodzi tę samą drogę co prawdziwe dane.
const fs=require("fs"),R=require("./reguly26"),M=require("./rynek-caly"),{calosc}=require("./badanie26");
function plik(d){const W={};for(const r in d){const g=d[r],a=[],h=[];for(let i=0;i<R.N;i++)if(g.c[i]===g.c[i])a.push({t:R.START+i*R.Q,o:g.o[i],h:g.h[i],l:g.l[i],c:g.c[i]});for(let i=0;i<R.N;i+=4)if(R.pelne(g,i,i+4))h.push({t:R.START+i*R.Q,o:g.o[i],h:Math.max(...g.h.subarray(i,i+4)),l:Math.min(...g.l.subarray(i,i+4)),c:g.c[i+3]});W[r]={"15min":a,"1h":h}}return W}
module.exports={plik};
if(require.main===module){const o=calosc(plik(M.zPrzewaga(M.zmiany(424242),"P2",.35)),{B:+process.argv[3]||1000,tytul:"PRZYKŁAD NA SZTUCZNYCH DANYCH: układ raportu 26 testów",naglowek:"> **To nie są wyniki rynku.** Ceny są wylosowane. Przewagę celowo dodano tylko do P2. K3 liczone 1000 razy zamiast 10 000."});fs.writeFileSync(process.argv[2],o.md);console.log(o.w.map(x=>x.wynik.status).join())}
