"use strict";
// Stałe dane i skrót wyników analizy: pilnuje, żeby wskaźniki, sygnały i prognoza się nie zmieniły.
const {app}=require("./harness");
function market(n=2200){let s=12345;const r=()=>((s=Math.imul(s,1103515245)+12345&0x7fffffff)/0x7fffffff);const b=[];let p=1.07;
  for(let i=0;i<n;i++){const o=p;let h=p,l=p;for(let j=0;j<4;j++){p*=1+(r()-.5)*.0012;h=Math.max(h,p);l=Math.min(l,p)}b.push({t:1.7e12-1.7e12%36e5+i*36e5,o,h,l,c:p})}return b}
function golden(){const a=app();a.ctx.B=market();const r=JSON.parse(a.run(`(()=>{const k=calc(B),i=B.length-1;const f=forecast(B,"EUR/USD");
  return JSON.stringify({e20:k.e20[i],e50:k.e50[i],e200:k.e200[i],rsi:k.rsi[i],macd:k.macd[i],atr:k.atr[i],punkty:B.map((_,j)=>j%97?0:score(k,j)),bt:backtest(B,k,"EUR/USD"),btc:backtest(B,k,"BTC/USDT"),pr:f.pr,N:f.N,win:f.win,avg:f.avg,cov:f.cov,w:f.w,
    pnl:[pnl({p:"EUR/USD",side:1,m:100,lev:5,e:1.07},1.08),pnl({p:"USD/JPY",side:-1,m:100,lev:5,e:150},151),pnl({p:"BTC/USDT",side:1,m:100,lev:2,e:5e4},49000)]})})()`));
  return JSON.parse(JSON.stringify(r,(k,v)=>typeof v==="number"?+v.toPrecision(10):v))}
module.exports={golden};
if(require.main===module)console.log(JSON.stringify(golden()));
