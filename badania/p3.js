"use strict";
// Reguła P3 i test randomizacyjny K3. Tablice świec M15: rA, rB (zmiany log.), y (wynik monety od wejścia do końca horyzontu), g (tydzień).
const {losowe}=require("./statystyka"),OK=480,HZ=4;
// γ i σA tylko z 480 poprzednich świec
function przeszle(rA,rB){const n=rA.length,gam=new Float64Array(n),sA=new Float64Array(n);let aa=0,ab=0;for(let i=0;i<n;i++){if(i>=OK){gam[i]=aa>0?ab/aa:0;sA[i]=Math.sqrt(aa/OK)}aa+=rA[i]*rA[i];ab+=rA[i]*rB[i];if(i>=OK){const j=i-OK;aa-=rA[j]*rA[j];ab-=rA[j]*rB[j]}}return{gam,sA}}
// studentyzowana średnia s·y po sygnałach; błąd liczony tygodniami
function statystyka(rA,rB,y,g,od,lista){const n=rA.length;let bb=0,ab=0,blok=-1,N=0,S=0,cur=-1,ws=0,wn=0;const W=[],C=[];
  for(let i=0;i<n;i++){if(i>=OK){const b=ab/bb,r=rB[i],a=Math.abs(r);if(i>=od&&i>blok&&b>0&&a*a*OK>=6.25*bb){const s=r>0?1:-1;if(s*rA[i]<=.5*b*a&&y[i]===y[i]){const v=s*y[i];if(g[i]!==cur){if(wn){W.push(ws);C.push(wn)}cur=g[i];ws=0;wn=0}ws+=v;wn++;S+=v;N++;blok=i+HZ-1;if(lista)lista.push(i)}}}
    bb+=rB[i]*rB[i];ab+=rA[i]*rB[i];if(i>=OK){const j=i-OK;bb-=rB[j]*rB[j];ab-=rA[j]*rB[j]}}
  if(wn){W.push(ws);C.push(wn)}if(N<30||W.length<10)return{n:N,T:0,za:true};const m=S/N;let v=0;for(let k=0;k<W.length;k++)v+=(W[k]-m*C[k])**2;return{n:N,sr:m,T:S/Math.sqrt(v*W.length/(W.length-1))}}
// klasy: tablica [klasa bloku]; bloki tej samej klasy wymieniają się miejscami
function K3(rA,rB,y,g,{od=OK,B=10000,ziarno=1,dlugosc=96,klasa}){const n=rA.length,{gam,sA}=przeszle(rA,rB),v=new Float64Array(n);for(let i=OK;i<n;i++)v[i]=sA[i]>0?(rB[i]-gam[i]*rA[i])/sA[i]:0;
  const T0=statystyka(rA,rB,y,g,od),r=losowe(ziarno),nb=Math.floor(n/dlugosc),gr=new Map();for(let b=0;b<nb;b++){if(b*dlugosc<OK)continue;const k=klasa(b);if(!gr.has(k))gr.set(k,[]);gr.get(k).push(b)}
  const x=new Float64Array(rB);let ile=0,puste=0,sumN=0;const Ts=[];for(let p=0;p<B;p++){for(const l of gr.values()){const q=l.slice();for(let i=q.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=q[i];q[i]=q[j];q[j]=t}
      for(let z=0;z<l.length;z++){const a=l[z]*dlugosc,b=q[z]*dlugosc;for(let i=0;i<dlugosc;i++)x[a+i]=gam[a+i]*rA[a+i]+v[b+i]*sA[a+i]}}
    const t=statystyka(rA,x,y,g,od);if(t.za)puste++;sumN+=t.n;Ts.push(t.T);if(t.T>=T0.T)ile++}return{...T0,p:(1+ile)/(B+1),puste,srN:sumN/B,Ts}}
module.exports={przeszle,statystyka,K3,OK,HZ};
