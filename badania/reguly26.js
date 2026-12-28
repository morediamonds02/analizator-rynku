"use strict";
// Reguły P1–P4 dokładnie według docs/ETAP2_HIPOTEZY.md (v3, zamrożone) oraz przyjęta poprawka E3. Nie zna sieci, kosztów ani klucza.
const {statystyka,OK}=require("./p3");
const Q=9e5,H=36e5,D=864e5,U=Date.UTC;
const START=U(2022,0,1),KONIEC=U(2026,6,1),N=(KONIEC-START)/Q;
const OKRESY={S:[START,U(2024,0,1)],A:[U(2024,0,1),U(2025,6,1)],B:[U(2025,6,1),KONIEC]};
const KRYPTO=["BTC/USDT","ETH/USDT","SOL/USDT","BNB/USDT","XRP/USDT"],FOREX=["EUR/USD","GBP/USD","USD/JPY"],RYNKI=[...KRYPTO,...FOREX],fx=r=>FOREX.includes(r);
const TESTY=[...RYNKI.map(r=>({id:"P1 "+r,hip:"P1",rynek:r,h:16})),...FOREX.flatMap(r=>["Londyn","Nowy Jork"].map(s=>({id:`P2 ${r} ${s}`,hip:"P2",rynek:r,sesja:s,h:16}))),...KRYPTO.slice(1).map(r=>({id:"P3 "+r,hip:"P3",rynek:r,h:4})),...RYNKI.map(r=>({id:"P4 "+r,hip:"P4",rynek:r,h:96}))];
// Przesunięcie strefy względem UTC w godzinach, dla każdej pełnej godziny okresu, z bazy IANA
const strefy={};function strefa(z){if(strefy[z])return strefy[z];const f=new Intl.DateTimeFormat("en-US",{timeZone:z,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric"}),n=(KONIEC-START)/H+1,a=new Int8Array(n),nd=Math.ceil(n/24);
  const licz=k=>{const t=START+k*H,o={};for(const p of f.formatToParts(t))o[p.type]=+p.value;return(U(o.year,o.month-1,o.day,o.hour)-t)/H};
  let pop=licz(0);for(let d=0;d<nd;d++){const kon=Math.min(n-1,d*24+23),x=licz(kon);if(x===pop)a.fill(x,d*24,kon+1);else for(let k=d*24;k<=kon;k++)a[k]=licz(k);pop=x}return strefy[z]=a}
const przes=(z,t)=>strefa(z)[Math.floor((t-START)/H)];
const lokalnie=(z,t)=>{const l=t+przes(z,t)*H,d=Math.floor(l/D);return{godz:(l-d*D)/H,dzien:(d+4)%7,doba:d}}; // dzien: 0 niedziela
// Siatka świec M15: brak świecy = NaN. Świeca i trwa od START+i·15 min.
function siatka(sw){const g={o:new Float64Array(N).fill(NaN),h:new Float64Array(N).fill(NaN),l:new Float64Array(N).fill(NaN),c:new Float64Array(N).fill(NaN)};for(const s of sw){if(s.t>=KONIEC)throw Error("Dane od 2026-07-01 są zamknięte");const i=(s.t-START)/Q;if(i<0)continue;if(!Number.isInteger(i))throw Error("Świeca poza siatką 15 minut");g.o[i]=s.o;g.h[i]=s.h;g.l[i]=s.l;g.c[i]=s.c}return przygotuj(g)}
function przygotuj(g){if(g.c.length!==N)throw Error("Zła długość danych");const br=new Int32Array(N+1);for(let i=0;i<N;i++)br[i+1]=br[i]+(g.c[i]===g.c[i]?0:1);g.br=br;
  // σ1: średnia kwadratów 120 ostatnich zmian H1 między świecami bezpośrednio po sobie
  const nh=N/4,s1=new Float64Array(nh+1).fill(NaN),buf=[];let sum=0;for(let k=1;k<=nh;k++){const j=4*k;if(k>1&&br[j]===br[j-8]){const r=Math.log(g.c[j-1]/g.c[j-5]);buf.push(r*r);sum+=r*r;if(buf.length>120)sum-=buf[buf.length-121]}if(buf.length>=120)s1[k]=Math.sqrt(sum/120)}g.s1=s1;return g}
const pelne=(g,a,b)=>a>=0&&b<=N&&g.br[b]===g.br[a]; // świece a..b−1 bez luk
const nowe=()=>({syg:[],pom:{okno:0,horyzont:0,granica:0}});
// Wspólne przyjęcie sygnału: E3 (horyzont do końca okresu) i komplet świec. j: świeca zaczynająca się w chwili t
function przyjmij(w,g,j,s,h,jb){if(j+h>jb){w.pom.granica++;return false}if(!pelne(g,j,j+h)){w.pom.horyzont++;return false}w.syg.push({j,s});return true}
function P1(g,rynek,[ja,jb]){const w=nowe(),f=fx(rynek);let wolne=ja;for(let j=ja;j<jb;j+=4){const t=START+j*Q;if(f){const l=lokalnie("Europe/Warsaw",t);if(l.dzien===0||l.dzien===6||l.godz<8||l.godz>20)continue}if(j<wolne)continue;const s1=g.s1[j/4];if(!pelne(g,j-17,j)||!(s1>0)){w.pom.okno++;continue}
    const x=Math.log(g.c[j-1]/g.c[j-17])/(s1*2),s=x>=2?-1:x<=-2?1:0;if(s&&przyjmij(w,g,j,s,16,jb))wolne=j+16}return w}
const SESJE={"Londyn":{z:"Europe/London",ile:32},"Nowy Jork":{z:"America/New_York",ile:20}};
function P2(g,sesja,[ja,jb]){const w=nowe(),S=SESJE[sesja];for(let j=ja;j<jb;j+=4){const l=lokalnie(S.z,START+j*Q);if(l.godz!==8||l.dzien===0||l.dzien===6)continue;if(!pelne(g,j-S.ile,j+8)){w.pom.okno++;continue}let G=-Infinity,L=Infinity;for(let i=j-S.ile;i<j;i++){G=Math.max(G,g.h[i]);L=Math.min(L,g.l[i])}
    for(let i=j;i<j+8;i++){const s=g.c[i]>G?1:g.c[i]<L?-1:0;if(s){przyjmij(w,g,i+1,s,16,jb);break}}}return w}
function P4(g,rynek,[ja,jb]){const w=nowe(),f=fx(rynek);let wolne=ja;for(let j=ja;j<jb;j+=4){const l=lokalnie("Europe/London",START+j*Q);if(l.godz!==8||f&&(l.dzien<2||l.dzien>4)||j<wolne)continue;const s1=g.s1[j/4];if(!pelne(g,j-97,j)||!(s1>0)){w.pom.okno++;continue}
    const m=Math.log(g.c[j-1]/g.c[j-97])/(s1*Math.sqrt(24));if(Math.abs(m)>=1&&przyjmij(w,g,j,m>0?1:-1,96,jb))wolne=j+96}return w}
// P3: tablice okresu z 5 dobami rozbiegu (S zaczyna się razem z danymi, więc rozbieg jest w środku S)
function P3dane(gA,gB,[ja,jb]){const p=Math.max(0,ja-OK),n=jb-p,rA=new Float64Array(n),rB=new Float64Array(n),y=new Float64Array(n).fill(NaN),yB=new Float64Array(n).fill(NaN),g=new Int32Array(n),stan=new Uint8Array(n);
  for(let i=0;i<n;i++){const j=p+i;if(pelne(gA,j-1,j+1)&&pelne(gB,j-1,j+1)){rA[i]=Math.log(gA.c[j]/gA.c[j-1]);rB[i]=Math.log(gB.c[j]/gB.c[j-1])}g[i]=tydzien(j+1);
    // okno: 480 poprzednich zmian i bieżąca; horyzont: 4 świece od j+1
    const a=j-OK-1<0?0:j-OK-1;if(!pelne(gA,a,j+1)||!pelne(gB,a,j+1))stan[i]=1;else if(j+1+4>jb)stan[i]=3;else if(!pelne(gA,j+1,j+5)||!pelne(gB,j+1,j+5))stan[i]=2;else{y[i]=gA.c[j+4]/gA.o[j+1]-1;yB[i]=gB.c[j+4]/gB.o[j+1]-1}}
  return{p,rA,rB,y,yB,g,stan,od:OK}}
function P3(gA,gB,ok,d=P3dane(gA,gB,ok)){const w=nowe(),L=[];statystyka(d.rA,d.rB,d.y,d.g,d.od,L);for(const i of L)w.syg.push({j:d.p+i+1,s:d.rB[i]>0?1:-1,i});for(let i=d.od;i<d.stan.length;i++)if(d.stan[i]===1)w.pom.okno++;
  // sygnały odrzucone z powodu luki albo końca okresu
  const y0=d.y.map((v,i)=>d.stan[i]===2||d.stan[i]===3?0:v),M=[];statystyka(d.rA,d.rB,y0,d.g,d.od,M);for(const i of M){if(d.stan[i]===2)w.pom.horyzont++;if(d.stan[i]===3)w.pom.granica++}return w}
const tydzien=j=>Math.floor(((START+j*Q)/D+3)/7); // numer tygodnia kalendarzowego od poniedziałku
const zakres=o=>OKRESY[o].map(t=>(t-START)/Q);
function sygnaly(test,dane,okres,p3d){const g=dane[test.rynek],z=zakres(okres);return test.hip==="P1"?P1(g,test.rynek,z):test.hip==="P2"?P2(g,test.sesja,z):test.hip==="P4"?P4(g,test.rynek,z):P3(g,dane["BTC/USDT"],z,p3d)}
module.exports={Q,H,D,START,KONIEC,N,OKRESY,KRYPTO,FOREX,RYNKI,TESTY,fx,lokalnie,siatka,przygotuj,pelne,sygnaly,P3,P3dane,tydzien,zakres,SESJE};
