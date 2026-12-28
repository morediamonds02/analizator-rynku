"use strict";
// Program 26 testów: koszty, trzy okresy, K1–K3, korekta Holma, statusy. Zasady: docs/ETAP2_HIPOTEZY.md v3 + E3.
// metoda "E2k" (z K3 według E1): zatwierdzona 2026-12-28, decyduje o statusie. "v3": tylko do porównań. Zasady: docs/ZASADY_E1_E2.md.
const R=require("./reguly26"),{klastry,ogonT,kwantylT}=require("./statystyka"),P=require("./przedzialy"),{K3,OK}=require("./p3"),{K3e}=require("./randomizacje");
const KOSZTY={"EUR/USD":{pips:[1.38,2.76],pip:1e-4},"GBP/USD":{pips:[2.05,4.10],pip:1e-4},"USD/JPY":{pips:[1.85,3.70],pip:.01},"BTC/USDT":{proc:[.241,.282]},"ETH/USDT":{proc:[.241,.282]},"SOL/USDT":{proc:[.26,.32]},"BNB/USDT":{proc:[.26,.32]},"XRP/USDT":{proc:[.29,.38]}};
const NOC={fx:[.01,.02],krypto:[.03,.06]},ALFA=.05,LICZBA=26,MIN_S=60,MIN_RAZEM=150;
const koszt=(test,cena,w)=>{const k=KOSZTY[test.rynek];return(k.pips?k.pips[w]*k.pip/cena:k.proc[w]/100)+(test.hip==="P4"?NOC[R.fx(test.rynek)?"fx":"krypto"][w]/100:0)};
function transakcje(test,g,syg,mnoznik=1){return syg.map(({j,s})=>{const wy=g.c[j+test.h-1],b=s*(wy/g.o[j]-1),bp=s*(wy/g.o[j+1]-1);return{j,s,tydz:R.tydzien(j),brutto:b,netto:b-mnoznik*koszt(test,g.o[j],0),pesym:bp-mnoznik*koszt(test,g.o[j+1],1)}})}
// Średnia, przedział 95% i jednostronne p. od, tyg: pierwszy tydzień i liczba tygodni okresu
function srednia(x,g,od,tyg,metoda="E2k"){const n=x.length;if(!n)return{n:0,sr:NaN,dol:-Infinity,gora:Infinity,p:1};const d=P.tygodnie(x,g.map(v=>v-od),tyg);if(metoda==="v3")return{n,...P.bloki(d,1)};
  const k=P.im(d,Math.round(tyg/13)),q=[k];for(const l of[52/3,26]){const c=Math.round(tyg/l);if(c>=4)q.push(P.im(d,c))}const s=P.najszerzej(...q);return{n,sr:d.m,p:k.p,dol:s.dol,gora:s.gora,kw:[k.dol,k.gora],df:k.df}}
const RAMY={S:["S"],A:["A"],B:["B"],AB:["A","B"],R:["S","A","B"]};
const rama=o=>{const a=R.zakres(RAMY[o][0])[0],b=R.zakres(RAMY[o].at(-1))[1]-1,od=R.tydzien(a);return[od,R.tydzien(b)-od+1]};
// tr: {S:[…],A:[…],B:[…]} → liczby jednego testu, jeszcze bez Holma
function policz(tr,metoda="E2k"){const o={};for(const k in RAMY){const t=RAMY[k].flatMap(q=>tr[q]),g=t.map(x=>x.tydz),[od,tyg]=rama(k);o[k]={n:t.length,tygodnie:new Set(g).size};for(const m of["brutto","netto","pesym"])o[k][m]=srednia(t.map(x=>x[m]),g,od,tyg,metoda);o[k].traf=srednia(t.map(x=>+(x.brutto>0)),g,od,tyg,metoda)}return o}
// Holm: p od najmniejszej; próg ALFA/(26−miejsce); po pierwszym niezdanym stop
function holm(p,m=LICZBA){if(p.length!==m)throw Error("Liczba testów musi wynosić "+m);const k=p.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),o=[];let stop=false;k.forEach(([v,i],n)=>{const prog=ALFA/(m-n);if(!(v<prog))stop=true;o[i]={miejsce:n+1,prog,zdany:!stop}});return o}
// w: [{o: wynik policz, jakosc, k: {K1,K2,K3} albo null}] w kolejności TESTY
const dosc=o=>o.S.n>=MIN_S&&o.R.n>=MIN_RAZEM;
function rozstrzygnij(w,{metoda="E2k",liczK}={}){const p=w.map(x=>x.jakosc===false||!dosc(x.o)?1:x.o.S.netto.p),h=holm(p);return w.map((x,i)=>{const o=x.o,war={};if(x.jakosc===false)return{status:"BRAK DANYCH",p:1,holm:h[i],war};
    war.liczebnosc=dosc(o);war.holm=h[i].zdany&&(metoda==="v3"||o.S.netto.dol>0);war.A=o.A.n>0&&o.A.netto.sr>0;war.B=o.B.n>0&&o.B.netto.sr>0;war.AB=o.AB.netto.p<ALFA;war.pesym=o.R.pesym.sr>=0;
    if(!war.liczebnosc)return{status:"NIEWYSTARCZAJĄCE DANE",p:1,holm:h[i],war};
    if(R.TESTY[i].hip==="P3"){const k=x.k||(Object.values(war).every(Boolean)&&liczK?liczK(i):null);x.k=k;war.K=!!k&&k.zdane}
    const z=Object.values(war).every(Boolean),strata=o.R.netto.gora<0;return{status:z?"ZALICZONA":strata?"STRATA POTWIERDZONA":"NIEZALICZONA",p:p[i],holm:h[i],war,szeroki:!z&&!strata&&o.R.netto.dol<=0&&o.R.netto.gora>=0}})}
// K1: nadrabianie po odjęciu ruchu BTC; K2: regresja na pełnych godzinach z błędem tygodniami; K3: randomizacja
function K12(d,syg){const e=[],g=[],n=d.rA.length;let bb=0,ab=0;const beta=new Float64Array(n);for(let i=0;i<n;i++){if(i>=OK)beta[i]=ab/bb;bb+=d.rB[i]**2;ab+=d.rA[i]*d.rB[i];if(i>=OK){bb-=d.rB[i-OK]**2;ab-=d.rA[i-OK]*d.rB[i-OK]}}
  for(const q of syg){e.push(q.s*(d.y[q.i]-beta[q.i]*d.yB[q.i]));g.push(d.g[q.i])}const k1=e.length>1?klastry(e,g):{sr:NaN,p:1};
  const X=[];for(let i=d.od;i<n;i++)if((d.p+i+1)%4===0&&d.y[i]===d.y[i])X.push([1,d.rB[i]*100,d.rA[i]*100,d.y[i]*100,d.g[i]]);const k2=regresja(X);return{K1:{n:e.length,sr:k1.sr,p:k1.p},K2:k2}}
function regresja(X){const A=[[0,0,0],[0,0,0],[0,0,0]],b=[0,0,0];for(const x of X)for(let u=0;u<3;u++){b[u]+=x[u]*x[3];for(let v=0;v<3;v++)A[u][v]+=x[u]*x[v]}const I=odwroc(A),w=I.map(r=>r[0]*b[0]+r[1]*b[1]+r[2]*b[2]),m=new Map();for(const x of X){const e=x[3]-w[0]-w[1]*x[1]-w[2]*x[2],q=m.get(x[4])||[0,0,0];for(let u=0;u<3;u++)q[u]+=x[u]*e;m.set(x[4],q)}
  let v=0;for(const q of m.values())v+=(I[1][0]*q[0]+I[1][1]*q[1]+I[1][2]*q[2])**2;const G=m.size,se=Math.sqrt(v*G/(G-1));return{n:X.length,b1:w[1],b2:w[2],se,p:ogonT(w[1]/se,G-1)}}
function odwroc(m){const[a,b,c]=m[0],[d,e,f]=m[1],[g,h,i]=m[2],D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);return[[e*i-f*h,c*h-b*i,b*f-c*e],[f*g-d*i,a*i-c*g,c*d-a*f],[d*h-e*g,b*g-a*h,a*e-b*d]].map(r=>r.map(v=>v/D))}
// klasa doby z zasad v3: kwartał oraz dni robocze albo weekend
const klasaV3=p=>b=>{const t=new Date(R.START+(p+b*96)*R.Q),w=t.getUTCDay();return t.getUTCFullYear()*10+Math.floor(t.getUTCMonth()/3)+(w===0||w===6?.5:0)};
function K123(d,syg,{B,ziarno,k3="v3"}){const o=K12(d,syg),q={B,ziarno,od:d.od};if(k3!=="E1"){const v=K3(d.rA,d.rB,d.y,d.g,{...q,dlugosc:96,klasa:klasaV3(d.p)});o.K3={p:v.p,T:v.T,srT:v.Ts.reduce((a,b)=>a+b,0)/B,puste:v.puste,srN:v.srN}}
  if(k3!=="v3"){const pol=i=>{const t=new Date(R.START+(d.p+i)*R.Q);return t.getUTCFullYear()*2+(t.getUTCMonth()>5)},v=K3e(d.rA,d.rB,d.y,d.g,{...q,metody:{E1:{blok:7}},strefa:pol});o.K3e=v.za?{p:1,T:0,srT:0}:{p:v.m.E1.p,T:v.T,srT:v.m.E1.srT}}return o}
function warunkiK(k,ktory="K3"){const z=(o,q)=>o==="S"?q.p<ALFA:true,zn=o=>k[o].K1.sr>0&&k[o].K2.b1>0&&k[o][ktory].T>k[o][ktory].srT;return["S","A","B"].every(zn)&&z("S",k.S.K1)&&z("S",k.S.K2)&&z("S",k.S[ktory])}
// Całe badanie na przygotowanych siatkach świec
function badanie(dane,{metoda="E2k",B=10000,ziarno=20261228,mnoznikKosztu=1,jakosc={},K="zawsze",k3=metoda==="E2k"?"E1":"v3"}={}){if(!["E2k","v3"].includes(metoda))throw Error("Nieznana metoda");if(metoda==="E2k"&&k3==="v3")throw Error("Zatwierdzona metoda wymaga K3 według E1");const ktory=metoda==="E2k"||k3==="E1"?"K3e":"K3";if(R.TESTY.length!==LICZBA)throw Error("Lista testów została zmieniona");const p3={};const w=R.TESTY.map(test=>{const tr={},pom={},syg={};for(const o in R.OKRESY){const d=test.hip==="P3"?((p3[test.id]??={})[o]=R.P3dane(dane[test.rynek],dane["BTC/USDT"],R.zakres(o))):null,s=R.sygnaly(test,dane,o,d);syg[o]=s.syg;pom[o]=s.pom;tr[o]=transakcje(test,dane[test.rynek],s.syg,mnoznikKosztu)}return{test,tr,pom,syg,o:policz(tr,metoda),jakosc:jakosc[test.rynek]!==false&&(test.hip!=="P3"||jakosc["BTC/USDT"]!==false)}});
  const liczK=i=>{const x=w[i],k={};let nr=0;for(const o in R.OKRESY)k[o]=K123(p3[x.test.id][o],x.syg[o],{B,ziarno:ziarno+i*10+nr++,k3});k.zdane=warunkiK(k,ktory);return k};
  if(K==="zawsze")w.forEach((x,i)=>{if(x.test.hip==="P3"&&x.jakosc)x.k=liczK(i)});const r=rozstrzygnij(w,{metoda,liczK});w.forEach((x,i)=>x.wynik=r[i]);return w}
module.exports={KOSZTY,NOC,ALFA,LICZBA,MIN_S,MIN_RAZEM,koszt,transakcje,srednia,policz,holm,rozstrzygnij,regresja,K12,K123,warunkiK,badanie,rama};
