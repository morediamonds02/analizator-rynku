"use strict";
// Sztuczne pary BTC + moneta do sprawdzania K3: 2 lata świec M15. Scenariusze 0*: BTC NIE wyprzedza. 1*: wyprzedza.
const {losowe}=require("./statystyka"),HZ=4,N=730*96;
function rynek(z,o){const r=losowe(z);let zap=null;const G=()=>{if(zap!==null){const q=zap;zap=null;return q}const a=Math.sqrt(-2*Math.log(1-r())),b=6.283185307179586*r();zap=a*Math.sin(b);return a*Math.cos(b)},t5=()=>{let c=0;for(let i=0;i<5;i++){const a=G();c+=a*a}return G()/Math.sqrt(c/5)*.7746};
  const rA=new Float64Array(N),rB=new Float64Array(N);let w=0,f=0,q=0,pA=0,pB=0,ht=1,be=.9,ar=1,dl=0;const sg=.004,pd=o.dluga?.99995:.9995,sd=Math.sqrt(1-pd*pd);
  for(let i=0;i<N;i++){w=pd*w+sd*(o.dluga?.8:.5)*G();f=.93*f+.3676*.5*G();q=.9992*q+.04*.5*G();const h=(i%96)/96;let vol=sg*Math.exp(w+f+.35*Math.sin(6.283*(h-.3)));
    if(o.garch){ht=.03+.1*(pB/sg)**2*(pB<0?1.4:.6)+.87*ht;vol=sg*Math.sqrt(Math.min(ht,60))}
    if(o.korel&&i%2016===0)be=.3+1.2*r();if(o.fazyAr&&i%4032===0)ar=r()<.5?1:-1;
    let eb=vol*t5()*(o.wlasna?Math.exp(q):1);if(o.skoki&&r()<.002)eb+=(r()<.5?-1:1)*vol*(5+5*r());
    const b=o.nielin&&Math.abs(eb)>2*vol?.45:(o.korel?be:.9);rB[i]=eb+(o.arB||0)*pB;
    const va=o.volLag&&i>3?Math.exp(.25*Math.min(3,Math.max(Math.abs(rB[i-1]),Math.abs(rB[i-2]),Math.abs(rB[i-3]))/vol)):1;
    rA[i]=b*eb+(o.arA||0)*(o.fazyAr?ar:1)*pA+(o.duzy&&Math.abs(pA)>2*vol?o.duzy*pA:0)+(o.lag||0)*pB+.6*vol*va*t5();pA=rA[i];pB=rB[i]}
  const y=new Float64Array(N).fill(NaN);for(let i=0;i+HZ<N;i++){let s=0;for(let k=1;k<=HZ;k++)s+=rA[i+k];y[i]=s}const g=new Int32Array(N);for(let i=0;i<N;i++)g[i]=Math.floor(i/672);return{rA,rB,y,g}}
module.exports={rynek,N};
