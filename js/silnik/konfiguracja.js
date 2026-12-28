"use strict";
/* Silnik: rynki, interwały, parametry sygnałów i ryzyka */
(AF=>{
// Forex: [wielkość pipsa, spread w pipsach, maks. dźwignia]
const FX={"EUR/USD":[.0001,1,30],"GBP/USD":[.0001,1.5,30],"USD/JPY":[.01,1.5,30],"USD/CHF":[.0001,1.5,30],"AUD/USD":[.0001,1.5,20],"USD/PLN":[.0001,25,20]};
const CR=["BTC","ETH","SOL","XRP","BNB","ADA","DOGE","LINK"].map(x=>x+"/USDT");
const isFx=p=>p in FX, sym=p=>p.replace("/","");
const MS={"1min":6e4,"15min":9e5,"1h":36e5,"4h":144e5,"1day":864e5}, BI={"1min":"1m","15min":"15m","1h":"1h","4h":"4h","1day":"1d"};
const HOLD=12,NEED=3,WARM=200;
const half=(p,x)=>isFx(p)?FX[p][0]*FX[p][1]/2:x*.001;
// Kapitał referencyjny 110 USD, ryzyko 0,5% = najwyżej 0,55 USD na transakcję, razem z kosztami
const RISK={cap:110,pct:.005,lot:1e5,step:.01,min:.01,minCrypto:1};
const nf=(x,a,b=a)=>x.toLocaleString("pl-PL",{minimumFractionDigits:a,maximumFractionDigits:b});
const usd=x=>nf(x,2)+" USD";
Object.assign(AF,{FX,CR,isFx,sym,MS,BI,HOLD,NEED,WARM,half,RISK,nf,usd});
})(globalThis.AF=globalThis.AF||{});
