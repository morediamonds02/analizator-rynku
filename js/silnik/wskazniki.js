"use strict";
/* Silnik: wskaźniki techniczne */
(AF=>{
function ema(a,n){const k=2/(n+1),o=[];let p=a[0];for(let i=0;i<a.length;i++){p=i?a[i]*k+p*(1-k):a[0];o.push(p)}return o}
function rsi(c,n=14){const o=Array(c.length).fill(50);let g=0,l=0;
  for(let i=1;i<c.length;i++){const d=c[i]-c[i-1],u=Math.max(d,0),w=Math.max(-d,0);
    if(i<=n){g+=u/n;l+=w/n}else{g=(g*(n-1)+u)/n;l=(l*(n-1)+w)/n}
    if(i>=n)o[i]=g+l===0?50:100*g/(g+l)}return o}
function atr(b,n=14){const o=[];let p=0;b.forEach((x,i)=>{const t=i?Math.max(x.h-x.l,Math.abs(x.h-b[i-1].c),Math.abs(x.l-b[i-1].c)):x.h-x.l;
  p=i<n?(p*i+t)/(i+1):(p*(n-1)+t)/n;o.push(p)});return o}
function calc(b){const c=b.map(x=>x.c),e12=ema(c,12),e26=ema(c,26),macd=c.map((_,i)=>e12[i]-e26[i]);
  return{c,e20:ema(c,20),e50:ema(c,50),e200:ema(c,200),rsi:rsi(c),macd,ms:ema(macd,9),atr:atr(b)}}
Object.assign(AF,{ema,rsi,atr,calc});
})(globalThis.AF=globalThis.AF||{});
