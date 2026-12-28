"use strict";
/* Silnik: prawdopodobny zakres ceny za 4 godziny. ATR z M15 poprawiony o typową zmienność danej godziny (UTC).
   Tabele wyliczone w badania/etap2b.js z danych 2024-01-01 – 2026-06-30. Opis: docs/ETAP2_RAPORT.md */
(AF=>{
const TABELE={
  "BTC/USDT":{q:4.806,g:[0.928,0.853,0.753,0.765,0.836,0.893,0.951,0.962,0.942,0.996,1.211,1.497,1.667,1.615,1.288,0.985,0.875,0.791,0.773,0.819,0.859,0.895,0.916,0.93]},
  "ETH/USDT":{q:4.662,g:[0.951,0.861,0.796,0.807,0.868,0.934,0.971,0.958,0.944,0.978,1.176,1.403,1.547,1.525,1.278,1.004,0.893,0.825,0.823,0.856,0.837,0.893,0.924,0.947]},
  "SOL/USDT":{q:4.443,g:[0.973,0.902,0.836,0.845,0.872,0.896,0.93,0.942,0.916,0.972,1.108,1.332,1.498,1.469,1.254,1.022,0.901,0.849,0.836,0.862,0.896,0.936,0.97,0.983]},
  "BNB/USDT":{q:4.594,g:[1.046,0.959,0.896,0.912,0.958,0.987,0.993,0.957,0.971,0.986,1.079,1.215,1.389,1.364,1.165,0.954,0.846,0.779,0.776,0.821,0.886,0.964,1.04,1.058]},
  "EUR/USD":{q:4.397,g:[0.831,0.748,0.731,0.926,1.299,1.562,1.585,1.306,1.087,1.193,1.343,1.459,1.412,1.218,0.966,0.781,0.657,0.629,0.549,0.482,0.504,0.635,0.795,0.84]}};
const HZ=16; // świec M15
function zakres4h(rynek,S15,i){const u=TABELE[rynek];if(!u)return{ok:false,powod:"dla tego rynku zakres nie był jeszcze badany"};
  const c=S15.k.c[i],h=new Date(S15.b[i].t+S15.ms).getUTCHours(),w=u.q*(S15.k.atr[i]/c)*(u.g[h]??1);
  return{ok:true,dol:c*(1-w),gora:c*(1+w),szerokosc:w,wspolczynnikGodziny:u.g[h],swiec:HZ}}
Object.assign(AF,{zakres4h});
})(globalThis.AF=globalThis.AF||{});
