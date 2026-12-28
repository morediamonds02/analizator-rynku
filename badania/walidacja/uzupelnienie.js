"use strict";
// UZUPEŁNIENIE dodane PO końcowej symulacji (nie zmienia jej wyników ani kryteriów).
// 1. P3: w zamrożonym scenariuszu cała przewaga mieściła się w pierwszych 15 minutach, więc wariant pesymistyczny słusznie ją odrzucał.
//    Tu ta sama łączna wielkość rozkłada się równo na 4 świece. 2. Za mało danych: duża przewaga P4, ale tylko pierwsze 35% każdego okresu.
const Z=require("./parametry"),T=require("../testy26"),R=require("../reguly26"),M=require("../rynek-caly"),ile=+process.argv[2]||200,w={};const dodaj=(o,k,v=1)=>o[k]=(o[k]||0)+ +v;
const licz=(nm,hip,rynek)=>{const o=w[nm]={n:ile,t:{}};for(let i=0;i<ile;i++){const d=rynek(i);for(const met of["v3","E2k"])for(const x of T.badanie(d,{metoda:met,B:Z.calosc.B,ziarno:i+1,K:"potrzeba",k3:met==="v3"?"v3":"E1"})){if(x.test.hip!==hip)continue;const t=o.t[x.test.id]??={};dodaj(t,met+"/zal",x.wynik.status==="ZALICZONA");dodaj(t,met+"/holm",x.wynik.war.holm);dodaj(t,met+"/malo",x.wynik.status==="NIEWYSTARCZAJĄCE DANE");if(x.k)dodaj(t,met+"/K",x.k.zdane),dodaj(t,met+"/Kn");if(met==="v3"){dodaj(t,"nS",x.o.S.n);dodaj(t,"nR",x.o.R.n);dodaj(t,"netto",x.o.R.netto.sr);dodaj(t,"ujemnyPesym",x.o.R.pesym.sr<0)}}}};
const z=(n,i)=>Z.calosc.ziarno+3e7+n*1e5+i;
Z.calosc.przewaga.P3.forEach((l,n)=>licz("P3 rozłożone/"+l,"P3",i=>{const b=M.zmiany(z(n,i)),B=b.x["BTC/USDT"];for(const m of R.KRYPTO.slice(1)){const x=b.x[m];for(let j=R.N-1;j>=4;j--)x[j]+=l/4*(B[j-1]+B[j-2]+B[j-3]+B[j-4])}return M.ceny(b)}));
licz("P3 w 15 minut/1","P3",i=>M.ceny(M.zmiany(z(5,i),{lag:1})));
licz("P4 0,6 ale 35% danych","P4",i=>{const d=M.zPrzewaga(M.zmiany(z(6,i)),"P4",.6);for(const m in d){const g=d[m];for(const o in R.OKRESY){const[a,b]=R.zakres(o);for(const k of"ohlc")g[k].fill(NaN,Math.floor(a+.35*(b-a)),b)}R.przygotuj(g)}return d});
console.log(JSON.stringify(w));
