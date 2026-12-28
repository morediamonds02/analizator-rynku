"use strict";
// Sztuczne rynki do audytu: grupowanie zmienności, grube ogony, pora dnia, opcjonalna zależność.
const {losowe}=require("./statystyka"),HZ=4,DNI=+process.env.DNI||730,N=DNI*96;
function rynek(z,o){const r=losowe(z),G=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.283185307*r()),t5=()=>{let c=0;for(let i=0;i<5;i++){const a=G();c+=a*a}return G()/Math.sqrt(c/5)*.7746};
  const rA=new Float64Array(N),rB=new Float64Array(N),op=new Float64Array(N);let w=0,f=0,q=0,pA=0,pB=0;const sg=.004;
  for(let i=0;i<N;i++){w=.9995*w+.0316*.5*G();f=.93*f+.3676*.5*G();q=.9992*q+.04*.5*G();const h=(i%96)/96,vol=sg*Math.exp(w+f+.35*Math.sin(6.283*(h-.3)));
    const eb=vol*t5()*Math.exp(o.wlasna?q:0),b=o.nielin&&Math.abs(eb)>2*vol?.45:.9;rB[i]=eb+(o.arB||0)*pB;const va=o.volLag&&i>3?Math.exp(.25*Math.min(3,Math.max(Math.abs(rB[i-1]),Math.abs(rB[i-2]),Math.abs(rB[i-3]))/vol)):1;rA[i]=b*eb+(o.arA||0)*pA+(o.duzy&&Math.abs(pA)>2*vol?o.duzy*pA:0)+(o.lag||0)*pB+.6*vol*va*t5();pA=rA[i];pB=rB[i]}
  const y=new Float64Array(N).fill(NaN);for(let i=0;i+HZ<N;i++){let s=0;for(let k=1;k<=HZ;k++)s+=rA[i+k];y[i]=s}const g=new Int32Array(N);for(let i=0;i<N;i++)g[i]=Math.floor(i/672);return{rA,rB,y,g}}
const SC0={"0a tylko korelacja":{},"0b własna zmienność BTC":{wlasna:true},"0c moneta z odwrotem":{arA:-.08,wlasna:true},"0d moneta z kontynuacją":{arA:.08,wlasna:true},"0e słabsza reakcja na duże ruchy":{nielin:true,arA:.08,wlasna:true},"0f odwrót tylko po dużych ruchach monety":{duzy:-.2,wlasna:true},"0g ruch BTC podnosi zmienność monety":{volLag:true,wlasna:true},"1a wyprzedzanie słabe":{lag:.05,wlasna:true},"1b wyprzedzanie wyraźne":{lag:.12,wlasna:true}};
const SC=process.env.SC?Object.fromEntries(Object.entries(SC0).filter(([k])=>process.env.SC.split(",").some(p=>k.startsWith(p)))):SC0;
const kw=b=>Math.floor(b/91.25);
module.exports={rynek,SC,kw,DNI,N};
