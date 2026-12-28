"use strict";
/* Silnik: prognoza kierunku i zakresu ze sprawdzianem na niewidzianych danych */
(AF=>{
const {WARM,MS,half,ema,calc}=AF;
const H=12,EDGE=.04,Z=2.33,MINN=40; // horyzont, minimalna przewaga, surowość testu (99%), minimum prób
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const quant=(a,q)=>{const b=[...a].sort((x,y)=>x-y);return b[Math.min(b.length-1,Math.floor(q*b.length))]};
function feats(b,k){const A=k.atr.map((a,i)=>Math.max(a,k.c[i]*1e-6)),slow=ema(A,100);
  return b.map((x,i)=>{if(i<WARM)return null;const a=A[i],c=k.c,h=new Date(x.t).getUTCHours()/24*2*Math.PI;
    return[(c[i]-k.e20[i])/a,(k.e20[i]-k.e50[i])/a,(c[i]-k.e200[i])/a/3,(k.rsi[i]-50)/15,(k.macd[i]-k.ms[i])/a*3,(c[i]-c[i-1])/a,(c[i]-c[i-3])/a/1.7,(c[i]-c[i-12])/a/3.5,Math.log(a/slow[i])*3,Math.sin(h),Math.cos(h)]
      .map(v=>Math.max(-4,Math.min(4,v)))})}
// regresja logistyczna z silnym hamulcem, żeby model nie był zbyt pewny siebie
function fit(X,y,l2=.05){const n=X.length,d=X[0].length,mu=Array(d).fill(0),sd=Array(d).fill(0);
  X.forEach(x=>x.forEach((v,j)=>mu[j]+=v/n));X.forEach(x=>x.forEach((v,j)=>sd[j]+=(v-mu[j])**2/n));for(let j=0;j<d;j++)sd[j]=Math.sqrt(sd[j])||1;
  const M=new Float64Array(n*d);X.forEach((x,i)=>x.forEach((v,j)=>M[i*d+j]=(v-mu[j])/sd[j]));
  const w=new Float64Array(d),g=new Float64Array(d);
  for(let it=0;it<150;it++){g.fill(0);for(let i=0;i<n;i++){let z=0;for(let j=0;j<d;j++)z+=w[j]*M[i*d+j];const e=1/(1+Math.exp(-z))-y[i];for(let j=0;j<d;j++)g[j]+=e*M[i*d+j]}
    for(let j=0;j<d;j++)w[j]-=.4*(g[j]/n+l2*w[j])}
  return x=>{let z=0;for(let j=0;j<d;j++)z+=w[j]*(x[j]-mu[j])/sd[j];return 1/(1+Math.exp(-z))}}
function forecast(b,p){const k=calc(b),F=feats(b,k),n=b.length,lastY=n-1-H;
  const mv=i=>b[i+H].c/b[i+1].o-1,A=i=>Math.max(k.atr[i],k.c[i]*1e-6)/k.c[i];
  const train=e=>{const X=[],y=[],r=[];for(let i=WARM;i<=e-H;i++){X.push(F[i]);y.push(mv(i)>0?1:0);r.push(Math.abs(b[i+H].c/b[i].c-1)/A(i))}return{f:fit(X,y),q:quant(r,.9)}};
  // średnia z 3 świec: prognoza nie skacze przy każdej nowej
  const smooth=(f,i)=>(f(F[i])+f(F[i-1])+f(F[i-2]))/3;
  const from=Math.floor(WARM+(n-WARM)*.5),step=Math.ceil((lastY-from+1)/5),T=[];let cov=0,cn=0;
  for(let s=from;s<=lastY;s+=step){const m=train(s-1);
    for(let i=s;i<Math.min(s+step,lastY+1);i++){if((i-from)%H)continue; // próby nie nachodzą na siebie
      const pr=smooth(m.f,i),e=b[i+1].o;cn++;if(Math.abs(b[i+H].c/b[i].c-1)<=m.q*A(i))cov++;
      if(Math.abs(pr-.5)>=EDGE){const sd=pr>.5?1:-1;T.push({ok:sd*mv(i)>0,r:100*(sd*mv(i)-2*half(p,e)/e)})}}}
  const N=T.length,win=T.filter(t=>t.ok).length,hr=N?win/N:0,avg=N?mean(T.map(t=>t.r)):0,sd=N>1?Math.sqrt(T.reduce((a,t)=>a+(t.r-avg)**2,0)/(N-1)):0;
  const lowH=N?hr-Z*Math.sqrt(.25/N):0,lowR=N>1?avg-Z*sd/Math.sqrt(N):-1;
  const m=train(n-1),pr=smooth(m.f,n-1),pass=[N>=MINN,lowH>.5,lowR>0];
  return{pr,N,win,hr,avg,pass,ok:pass.every(Boolean),side:pass.every(Boolean)&&Math.abs(pr-.5)>=EDGE?(pr>.5?1:-1):0,w:m.q*A(n-1),cov:cov/cn,cn,c:k.c[n-1],end:b[n-1].t,total:n}}
Object.assign(AF,{H,EDGE,Z,MINN,forecast});
})(globalThis.AF=globalThis.AF||{});
