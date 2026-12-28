"use strict";
// Poprawiony K3: sygnały (rA, rB, chwile, kierunki) zostają prawdziwe. Miesza się całe doby reszt PRZYSZŁEGO WYNIKU monety.
const {losowe}=require("./statystyka"),{przeszle,statystyka,OK}=require("./p3");
function student(ev,s,y,g){let S=0,cur=-1,ws=0,wn=0;const W=[],C=[],n=ev.length;for(let k=0;k<n;k++){const v=s[k]*y[k];if(g[k]!==cur){if(wn){W.push(ws);C.push(wn)}cur=g[k];ws=0;wn=0}ws+=v;wn++;S+=v}if(wn){W.push(ws);C.push(wn)}const m=S/n;let v=0;for(let k=0;k<W.length;k++)v+=(W[k]-m*C[k])**2;return v>0?S/Math.sqrt(v*W.length/(W.length-1)):0}
function K3w(rA,rB,y,g,{od=OK,B=10000,ziarno=1,dlugosc=96,klasa}){const n=rA.length,{sA}=przeszle(rA,rB),L=[],T0=statystyka(rA,rB,y,g,od,L);if(T0.za)return{...T0,p:1};
  // wpływ własnego ruchu monety: y/σA = b0 + b1·q + b2·q|q| + e, gdzie q = rA/σA
  // Składnik a|a| obejmuje przypadek, gdy moneta zawraca dopiero po dużych własnych ruchach.
  const M=[[0,0,0,0],[0,0,0,0],[0,0,0,0]];for(let i=od;i<n;i++){if(!(sA[i]>0)||y[i]!==y[i])continue;const q=rA[i]/sA[i],x=[1,q,q*Math.min(Math.abs(q),5)],z=y[i]/sA[i];for(let u=0;u<3;u++){for(let w=0;w<3;w++)M[u][w]+=x[u]*x[w];M[u][3]+=x[u]*z}}
  for(let u=0;u<3;u++){for(let w=u+1;w<3;w++){const c=M[w][u]/M[u][u];for(let j=u;j<4;j++)M[w][j]-=c*M[u][j]}}const B0=[0,0,0];for(let u=2;u>=0;u--){let c=M[u][3];for(let w=u+1;w<3;w++)c-=M[u][w]*B0[w];B0[u]=c/M[u][u]}
  const wl=i=>{const q=rA[i]/sA[i];return B0[0]+B0[1]*q+B0[2]*q*Math.min(Math.abs(q),5)},e=new Float64Array(n).fill(NaN);
  for(let i=od;i<n;i++)if(sA[i]>0&&y[i]===y[i])e[i]=y[i]/sA[i]-wl(i);
  const nb=Math.floor(n/dlugosc),gr=new Map(),mapa=new Int32Array(nb);for(let q=0;q<nb;q++){mapa[q]=q;if(q*dlugosc<od)continue;const c=klasa(q);if(!gr.has(c))gr.set(c,[]);gr.get(c).push(q)}
  const ev=L.filter(i=>Math.floor(i/dlugosc)<nb),s=ev.map(i=>rB[i]>0?1:-1),gg=ev.map(i=>g[i]),Y=new Float64Array(ev.length),r=losowe(ziarno);let ile=0;const Ts=[];const T=student(ev,s,ev.map(i=>y[i]),gg);
  for(let p=0;p<B;p++){for(const l of gr.values())for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=mapa[l[i]];mapa[l[i]]=mapa[l[j]];mapa[l[j]]=t}
    for(let q=0;q<ev.length;q++){const i=ev[q],z=Math.floor(i/dlugosc);let x=e[mapa[z]*dlugosc+i-z*dlugosc];if(x!==x)x=0;Y[q]=sA[i]*(wl(i)+x)}
    const t=student(ev,s,Y,gg);Ts.push(t);if(t>=T)ile++}return{n:ev.length,T,b:B0,p:(1+ile)/(B+1),Ts}}
module.exports={K3w,student};
