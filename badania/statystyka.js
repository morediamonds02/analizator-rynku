"use strict";
// Statystyka badań. x: wyniki sygnałów, g: numer tygodnia kalendarzowego sygnału.
function losowe(z){let s=z>>>0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function lgam(x){const c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.001208650973866179,-5.395239384953e-6];let y=x,t=x+5.5;t-=(x+.5)*Math.log(t);let s=1.000000000190015;for(const a of c)s+=a/++y;return-t+Math.log(2.5066282746310005*s/x)}
function betacf(a,b,x){let c=1,d=1-(a+b)*x/(a+1);d=1/(Math.abs(d)<1e-300?1e-300:d);let h=d;for(let m=1;m<300;m++){const n=2*m;let e=m*(b-m)*x/((a-1+n)*(a+n));d=1/(1+e*d||1e-300);c=1+e/c||1e-300;h*=d*c;e=-(a+m)*(a+b+m)*x/((a+n)*(a+1+n));d=1/(1+e*d||1e-300);c=1+e/c||1e-300;const q=d*c;h*=q;if(Math.abs(q-1)<1e-14)break}return h}
function ibeta(a,b,x){if(x<=0)return 0;if(x>=1)return 1;const f=Math.exp(lgam(a+b)-lgam(a)-lgam(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?f*betacf(a,b,x)/a:1-f*betacf(b,a,1-x)/b}
const ogonT=(t,df)=>{const p=.5*ibeta(df/2,.5,df/(df+t*t));return t>0?p:1-p}; // P(T > t)
function kwantylT(p,df){let a=0,b=400;for(let i=0;i<80;i++){const m=(a+b)/2;ogonT(m,df)>1-p?a=m:b=m}return(a+b)/2}
// Średnia z błędem liczonym blokami: suma odchyleń w bloku, więc zależność wewnątrz bloku jest uwzględniona
function bloki(x,g){const m=new Map();for(let i=0;i<x.length;i++){const b=m.get(g[i])||[0,0];b[0]+=x[i];b[1]++;m.set(g[i],b)}return m}
function klastry(x,g){const m=bloki(x,g),n=x.length,G=m.size;let s=0;for(const b of m.values())s+=b[0];const sr=s/n;let v=0;for(const b of m.values())v+=(b[0]-sr*b[1])**2;const se=G>1?Math.sqrt(v*G/(G-1))/n:Infinity;return{n,G,sr,se,t:sr/se,p:ogonT(sr/se,G-1)}}
// Kołowy bootstrap bloków kalendarzowych, studentyzowany. Tydzień bez sygnału też jest tygodniem.
function bootstrapT(x,g,{od,tyg,L=2,B=10000,ziarno=1,poziom=.95}){const S=new Float64Array(tyg),N=new Float64Array(tyg);for(let i=0;i<x.length;i++){S[g[i]-od]+=x[i];N[g[i]-od]++}
  const stat=(I)=>{let s=0,n=0;for(const i of I){s+=S[i];n+=N[i]}if(!n)return null;const m=s/n;let v=0;for(let j=0;j<I.length;j+=L){let e=0;for(let k=j;k<Math.min(j+L,I.length);k++)e+=S[I[k]]-m*N[I[k]];v+=e*e}return[m,Math.sqrt(v)/n]};
  const I0=Int32Array.from({length:tyg},(_,i)=>i),[m0,s0]=stat(I0),r=losowe(ziarno),T=[],I=new Int32Array(tyg);
  for(let b=0;b<B;b++){for(let j=0;j<tyg;j+=L){const a=Math.floor(r()*tyg);for(let k=0;k<L&&j+k<tyg;k++)I[j+k]=(a+k)%tyg}const q=stat(I);if(q&&q[1]>0)T.push((q[0]-m0)/q[1])}
  T.sort((a,b)=>a-b);const a=(1-poziom)/2,k=p=>T[Math.min(T.length-1,Math.max(0,Math.floor(p*T.length)))],t0=m0/s0;return{sr:m0,se:s0,dol:m0-k(1-a)*s0,gora:m0-k(a)*s0,p:(1+T.filter(t=>t>=t0).length)/(T.length+1)}}
// Wynik ostrożny: liczymy błąd trzema sposobami i bierzemy najszerszy przedział oraz największe p.
// tydzień: zależność do tygodnia; 4 tygodnie: dłuższe okresy; bootstrap bloków 4-tygodniowych: bez założenia rozkładu t.
function ostroznie(x,g,{od,tyg,B=10000,ziarno=1}){const a=klastry(x,g),b=klastry(x,g.map(v=>Math.floor((v-od)/4))),q=[a,b].map(c=>{const k=kwantylT(.975,c.G-1);return{dol:c.sr-k*c.se,gora:c.sr+k*c.se,p:c.p}});if(B){const w=bootstrapT(x,g,{od,tyg,L:4,B,ziarno});q.push({dol:w.dol,gora:w.gora,p:w.p})}
  return{n:x.length,tygodnie:a.G,sr:a.sr,dol:Math.min(...q.map(c=>c.dol)),gora:Math.max(...q.map(c=>c.gora)),p:Math.max(...q.map(c=>c.p)),skladowe:q}}
module.exports={ostroznie,losowe,ogonT,kwantylT,klastry,bootstrapT};
