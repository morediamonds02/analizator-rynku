"use strict";
// Czy skok albo szpilka to błąd danych, czy ruch rynku? Trzy odpowiedzi; przy braku dowodu: "nierozstrzygnięte".
// Progi zapisane przed oceną na próbie końcowej. Niczego nie usuwa i nie wpływa na dopuszczenie rynku.
const R=require("./reguly26"),{Q,H}=R,PROG={inne:8,obrot:3,cofniecie:.8,spokojnyObrot:1.5};
const med=a=>{const b=a.filter(v=>v===v).sort((x,y)=>x-y);return b.length?b[b.length>>1]:NaN};
function indeks(W){const o={};for(const r in W){const s=[...(W[r]["15min"]||[])].sort((a,b)=>a.t-b.t),m=new Map(s.map((x,i)=>[x.t,i]));o[r]={s,m,h1:new Map((W[r]["1h"]||[]).map(x=>[x.t,x]))}}return o}
const typ=(I,i)=>{const a=[];for(let k=Math.max(1,i-96);k<i;k++)a.push(Math.abs(Math.log(I.s[k].c/I.s[k-1].c)));return med(a)||1e-9};
function dowody(IX,rynek,t){const I=IX[rynek],i=I.m.get(t),b=I.s[i],a=I.s[i-1],n=I.s[i+1],r=Math.log(b.c/a.c),t0=t-t%H,c=[0,1,2,3].map(k=>I.s[I.m.get(t0+k*Q)]),h=I.h1.get(t0),f=R.fx(rynek);
  const h1=h&&c.every(Boolean)?Math.max(Math.abs(c[0].o-h.o),Math.abs(c[3].c-h.c),Math.abs(Math.max(...c.map(x=>x.h))-h.h),Math.abs(Math.min(...c.map(x=>x.l))-h.l))>1e-4*h.c:false;
  let inne=0;for(const q of f?R.FOREX:R.KRYPTO){if(q===rynek||!IX[q])continue;const J=IX[q];for(const d of[-1,0,1]){const j=J.m.get(t+d*Q);if(j>96){const x=J.s[j],y=J.s[j-1];if(Math.max(Math.abs(Math.log(x.c/y.c)),Math.log(x.h/x.l))>PROG.inne*typ(J,j)){inne++;break}}}}
  const vs=[];for(let k=Math.max(0,i-96);k<i;k++)vs.push(I.s[k].v);const mv=med(vs),obrot=b.v===undefined||!(mv>0)||vs.every(v=>v===mv)?null:b.v/mv,szpilka=Math.abs(r)<typ(I,i)*8,cof=szpilka?1:n&&n.t===t+Q?-Math.log(n.c/b.c)/r:0;return{h1,inne,obrot,cofniecie:cof}}
function ocen(d){if(d.h1)return["prawdopodobnie błąd danych","H1 od dostawcy pokazuje inną cenę"];if(d.inne)return["prawdopodobnie ruch rynku",`w tej samej chwili ruszyły też inne rynki (${d.inne})`];if(d.obrot!==null&&d.obrot>=PROG.obrot)return["prawdopodobnie ruch rynku",`obrót ${d.obrot.toFixed(1)}× większy niż zwykle`];if(d.cofniecie>=PROG.cofniecie&&(d.obrot===null?false:d.obrot<PROG.spokojnyObrot))return["prawdopodobnie błąd danych","cena wróciła od razu, przy zwykłym obrocie i spokojnych innych rynkach"];return["nierozstrzygnięte",d.cofniecie>=PROG.cofniecie?"cena wróciła od razu, brak danych o obrocie":"brak potwierdzenia z innych rynków, obrotu i H1"]}
// Synchronizacja: ruchy rynków jednej grupy muszą być najsilniej powiązane w tej samej świecy. Podajemy tylko przesunięcie, bez wartości powiązania,
// żeby kontrola danych nie zdradzała wyniku hipotezy P3.
function synchronizacja(W){const o=[];for(const gr of[R.KRYPTO,R.FOREX]){const z=gr.filter(r=>W[r]?.["15min"]?.length>5000),X={};for(const r of z){const m=new Map(),s=W[r]["15min"];for(let i=1;i<s.length;i++)if(s[i].t-s[i-1].t===Q)m.set(s[i].t,Math.max(-.02,Math.min(.02,Math.log(s[i].c/s[i-1].c))));X[r]=m}
  for(const r of z.slice(1))for(const k in R.OKRESY){const[a,b]=R.OKRESY[k],w=[];for(let d=-8;d<=8;d++){let s=0,p=0,q=0;for(const[t,v]of X[z[0]]){if(t<a||t>=b)continue;const y=X[r].get(t+d*Q);if(y===undefined)continue;s+=v*y;p+=v*v;q+=y*y}w.push([d,Math.abs(s/Math.sqrt(p*q||1))])}const n=w.sort((x,y)=>y[1]-x[1])[0][0];o.push({rynek:r,wzgledem:z[0],okres:k,przesuniecie:n*15,ok:n===0})}}return o}
module.exports={PROG,indeks,dowody,ocen,synchronizacja};
