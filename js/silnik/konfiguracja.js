"use strict";
/* Silnik: rynki, interwały, parametry sygnałów i koszty rynku */
(AF=>{
// Forex: [wielkość pipsa, przyjęty spread w pipsach]
const FX={"EUR/USD":[.0001,1],"GBP/USD":[.0001,1.5],"USD/JPY":[.01,1.5],"USD/CHF":[.0001,1.5],"AUD/USD":[.0001,1.5],"USD/PLN":[.0001,25]};
const CR=["BTC","ETH","SOL","XRP","BNB","ADA","DOGE","LINK"].map(x=>x+"/USDT");
const isFx=p=>p in FX, sym=p=>p.replace("/","");
const MS={"1min":6e4,"5min":3e5,"15min":9e5,"1h":36e5,"4h":144e5,"1day":864e5}, BI={"1min":"1m","5min":"5m","15min":"15m","1h":"1h","4h":"4h","1day":"1d"};
const HOLD=12,NEED=3,WARM=200;
// połowa kosztu wejścia i wyjścia: spread Forex albo 0,1% na stronę dla krypto
const half=(p,x)=>isFx(p)?FX[p][0]*FX[p][1]/2:x*.001;
const nf=(x,a,b=a)=>x.toLocaleString("pl-PL",{minimumFractionDigits:a,maximumFractionDigits:b});
Object.assign(AF,{FX,CR,isFx,sym,MS,BI,HOLD,NEED,WARM,half,nf});
})(globalThis.AF=globalThis.AF||{});
