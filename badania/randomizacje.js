"use strict";
// Porównanie sposobów randomizacji K3. Sygnały P3 zawsze prawdziwe; losowana jest tylko niewyjaśniona część PRZYSZŁEGO wyniku monety.
const {losowe}=require("./statystyka"),{przeszle,statystyka,OK}=require("./p3");
// y/σA = b0 + b1·q + b2·q·min(|q|,5) + e, q = rA/σA; e: reszta, wl: wpływ własnego ruchu
function reszty(rA,rB,y,od){const n=rA.length,{sA}=przeszle(rA,rB),M=[[0,0,0,0],[0,0,0,0],[0,0,0,0]],Q=q=>[1,q,q*Math.min(Math.abs(q),5)];
  for(let i=od;i<n;i++){if(!(sA[i]>0)||y[i]!==y[i])continue;const q=rA[i]/sA[i],x1=q,x2=q*Math.min(Math.abs(q),5),z=y[i]/sA[i];M[0][0]++;M[0][1]+=x1;M[0][2]+=x2;M[0][3]+=z;M[1][1]+=x1*x1;M[1][2]+=x1*x2;M[1][3]+=x1*z;M[2][2]+=x2*x2;M[2][3]+=x2*z}
  M[1][0]=M[0][1];M[2][0]=M[0][2];M[2][1]=M[1][2];for(let u=0;u<3;u++)for(let w=u+1;w<3;w++){const c=M[w][u]/M[u][u];for(let j=u;j<4;j++)M[w][j]-=c*M[u][j]}
  const b=[0,0,0];for(let u=2;u>=0;u--){let c=M[u][3];for(let w=u+1;w<3;w++)c-=M[u][w]*b[w];b[u]=c/M[u][u]}
  const e=new Float64Array(n).fill(NaN),wl=i=>{const x=Q(rA[i]/sA[i]);return b[0]+b[1]*x[1]+b[2]*x[2]};for(let i=od;i<n;i++)if(sA[i]>0&&y[i]===y[i])e[i]=y[i]/sA[i]-wl(i);return{sA,e,wl,b}}
function T(s,y,g){let S=0,cur=-1,ws=0,wn=0,v=0,G=0;const n=s.length;for(let k=0;k<n;k++)S+=s[k]*y[k];const m=S/n;for(let k=0;k<=n;k++){if(k===n||g[k]!==cur){if(wn){v+=(ws-m*wn)**2;G++}if(k===n)break;cur=g[k];ws=0;wn=0}ws+=s[k]*y[k];wn++}return v>0?S/Math.sqrt(v*G/(G-1)):0}
const tasuj=(a,r)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}};
const DOBA=96;
// Metody: każda zwraca funkcję (r) → funkcja (i) → indeks świecy, z której bierzemy e, oraz znak
function plan(metoda,n,od,ev,strefa){const pol=i=>strefa?strefa(i):Math.floor(i/DOBA/182.5);
  if(metoda.blok){const L=metoda.blok*DOBA,nb=Math.floor(n/L),gr=new Map(),m=new Int32Array(nb);for(let b=0;b<nb;b++){m[b]=b;if(b*L<od)continue;const k=pol(b*L+(L>>1));if(!gr.has(k))gr.set(k,[]);gr.get(k).push(b)}const l=[...gr.values()].map(v=>[v,v.slice()]);
    return r=>{for(const[a,q]of l){tasuj(q,r);for(let i=0;i<a.length;i++)m[a[i]]=q[i]}return i=>{const b=Math.floor(i/L);return b<nb?m[b]*L+i-b*L:i}}}
  if(metoda.przesun){const gr=new Map();for(let d=Math.ceil(od/DOBA);d<Math.floor(n/DOBA);d++){const k=pol(d*DOBA);if(!gr.has(k))gr.set(k,[d,0]);gr.get(k)[1]++}return r=>{const p=new Map([...gr].map(([k,[,l]])=>[k,Math.floor(r()*l)]));return i=>{const d=Math.floor(i/DOBA),k=pol(d*DOBA),q=gr.get(k);if(!q||d<q[0]||d>=q[0]+q[1])return i;return(q[0]+(d-q[0]+p.get(k))%q[1])*DOBA+i%DOBA}}}
  if(metoda.swiece){const a=[];for(let i=od;i<n;i++)a.push(i);return r=>()=>a[Math.floor(r()*a.length)]}
  return()=>i=>i}
function K3e(rA,rB,y,g,{od=OK,B=10000,ziarno=1,metody,strefa}){const L=[],T0=statystyka(rA,rB,y,g,od,L);if(T0.za)return{n:T0.n,za:true};const R=reszty(rA,rB,y,od),n=rA.length,s=L.map(i=>rB[i]>0?1:-1),gg=L.map(i=>g[i]),t0=T(s,L.map(i=>y[i]),gg),w=L.map(R.wl),o={},Y=new Float64Array(L.length);
  for(const nm in metody){const M=metody[nm],r=losowe(ziarno),P=plan(M,n,od,L,strefa);let ile=0,sum=0;for(let b=0;b<B;b++){const f=P(r);let zn=1,cur=-1;for(let k=0;k<L.length;k++){const i=L[k];if(M.znak&&g[i]!==cur){cur=g[i];zn=r()<.5?-1:1}let e=R.e[f(i)];if(e!==e)e=0;Y[k]=R.sA[i]*(w[k]+zn*e)}const t=T(s,Y,gg);sum+=t;if(t>=t0)ile++}o[nm]={p:(1+ile)/(B+1),srT:sum/B}}
  return{n:L.length,T:t0,b:R.b,m:o,L}}
// E1 = całe tygodnie w obrębie półrocza; pozostałe tylko do porównania
const METODY={"doby":{blok:1},"3 doby":{blok:3},"tydzień (E1)":{blok:7},"2 tygodnie":{blok:14},"4 tygodnie":{blok:28},"przesunięcie w czasie":{przesun:1},"odwracanie znaku tygodni":{znak:1},"pojedyncze świece (naiwna)":{swiece:1}};
module.exports={K3e,METODY,reszty,T};
