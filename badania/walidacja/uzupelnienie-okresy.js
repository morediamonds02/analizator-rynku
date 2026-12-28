"use strict";
// UZUPEŁNIENIE po zatwierdzeniu E2: pokrycie w pozostałych okresach raportu i sprawdzenie linijki "Czułość". Nie zmienia kryteriów ani reguł.
const Z=require("./parametry"),T=require("../testy26"),{probka}=require("../scenariusze-sygnalow"),{kwantylT}=require("../statystyka"),n=+process.argv[2]||5000,o={};
const SC=["niezależne, więcej sygnałów w burzliwych tygodniach","niezależne, równa liczba sygnałów","ok. 100 sygnałów","pamięć ok. 3 tygodni (0,7)","pamięć ok. 10 tygodni (0,9)","strata 1,5% sygnałów"];let nr=0;
for(const s of SC){o[s]={};for(const[nm,W]of[["S",105],["A",79],["B",53],["A+B",131],["Razem",235]]){nr++;let e=0,v=0,mde=0,sd=0;const P=[];for(let k=0;k<n;k++){const a=probka(990000000+nr*1e5+k,Z.przedzialy.sc[s][1],W);if(!a.x.length)continue;const q=T.srednia(a.x,a.g,0,W),w=T.srednia(a.x,a.g,0,W,"v3");e+=q.dol<=0&&q.gora>=0;v+=w.dol<=0&&w.gora>=0;if(nm==="S"){const c=(q.kw[1]-q.kw[0])/2/kwantylT(.975,q.df)*(kwantylT(1-.05/26,q.df)+kwantylT(.8,q.df));mde+=c;P.push([a,c])}}
  o[s][nm]={E2:100*e/n,v3:100*v/n};if(nm==="S"){mde/=P.length;let m=0;for(const[a]of P){const q=T.srednia(a.x.map(x=>x+mde),a.g,0,W);m+=q.p<.05/26&&q.dol>0}o[s].czulosc=100*m/P.length}}}
console.log(JSON.stringify(o,null,1));
