"use strict";
/* Silnik: punkty, kierunek i sprawdzenie na historii */
(AF=>{
const {HOLD,NEED,WARM,half}=AF;
/* Punkty: dodatnie = za kupnem, ujemne = za sprzedażą. Zakres od -5 do 5. */
function parts(k,i){const c=k.c[i],r=k.rsi[i],out=[];
  out.push([c>k.e200[i]?1:-1,"Trend długi: cena "+(c>k.e200[i]?"powyżej":"poniżej")+" średniej EMA 200"]);
  out.push([k.e20[i]>k.e50[i]?1:-1,"Trend krótki: EMA 20 "+(k.e20[i]>k.e50[i]?"powyżej":"poniżej")+" EMA 50"]);
  out.push([k.macd[i]>k.ms[i]?1:-1,"Impet: MACD "+(k.macd[i]>k.ms[i]?"powyżej":"poniżej")+" linii sygnału"]);
  out.push([c>k.e20[i]?1:-1,"Cena "+(c>k.e20[i]?"powyżej":"poniżej")+" EMA 20"]);
  const t=r.toFixed(0);
  out.push(r>=70?[-1,"RSI "+t+": rynek mocno wykupiony, większe ryzyko cofnięcia"]:r<=30?[1,"RSI "+t+": rynek mocno wyprzedany, możliwe odbicie"]:[0,"RSI "+t+": neutralnie"]);
  return out}
const score=(k,i)=>parts(k,i).reduce((s,p)=>s+p[0],0);
const side=s=>s>=NEED?1:s<=-NEED?-1:0;

/* Historia: wejście na otwarciu następnej świecy, wyjście po HOLD świecach, wynik w % po kosztach */
function backtest(b,k,p){const r=[];let prev=side(score(k,WARM-1));
  for(let i=WARM;i<b.length;i++){const s=side(score(k,i));
    if(s&&s!==prev&&i+HOLD<b.length){const e=b[i+1].o;r.push(100*(s*(b[i+HOLD].c-e)-2*half(p,e))/e);i+=HOLD-1;prev=side(score(k,i));continue}
    prev=s}
  return{n:r.length,win:r.filter(x=>x>0).length,avg:r.length?r.reduce((a,x)=>a+x,0)/r.length:0}}
Object.assign(AF,{parts,score,side,backtest});
})(globalThis.AF=globalThis.AF||{});
