"use strict";
// Klasyfikacja różnic między H1 od dostawcy a H1 złożonym z M15. Tylko opis: decyzję podejmuje jakosc26.js według zamrożonego punktu 11.
const R=require("./reguly26"),{Q,H}=R;
const OPIS={
 "przesunięcie czasu":"H1 pasuje do sąsiedniej godziny: inna strefa albo znacznik końca świecy",
 "zaokrąglenie":"różnica najwyżej jednego kroku ceny",
 "otwarcie lub zamknięcie":"M15 i H1 zaczynają albo kończą się na innej transakcji; wpływa na wyniki",
 "H1 szersza":"w M15 brakuje skrajnej ceny, którą ma H1; tylko maksimum lub minimum",
 "M15 szersza":"M15 ma skrajną cenę, której nie ma H1; tylko maksimum lub minimum",
 "H1 i M15 rozbieżne po obu stronach":"jedna strona szersza w H1, druga w M15; tylko maksimum i minimum",
 "brak M15 w godzinie":"godzina niepełna: obecna zasada jej nie porównuje",
 "brak H1":"M15 kompletne, a H1 nie ma: obecna zasada tego nie liczy"};
const krok=s=>{let m=0;for(let i=0;i<s.length;i+=Math.max(1,Math.floor(s.length/2000)))for(const p of"ohlc"){const t=String(s[i][p]);m=Math.max(m,t.includes("e")?8:(t.split(".")[1]||"").length)}return 10**-Math.min(8,m)};
function roznice(rynek,sw,h1){const f=R.fx(rynek),tol=f?.2*(rynek==="USD/JPY"?.01:1e-4)+1e-9:null,m=new Map(sw.map(s=>[s.t,s])),H1=new Map(h1.map(s=>[s.t,s])),kr=krok(sw),zl=t=>{const c=[0,1,2,3].map(k=>m.get(t+k*Q)),n=c.filter(Boolean);return{n:n.length,s:n.length===4?{o:c[0].o,h:Math.max(...c.map(x=>x.h)),l:Math.min(...c.map(x=>x.l)),c:c[3].c}:null}};
  const dl=(a,b)=>Math.max(...["o","h","l","c"].map(p=>Math.abs(a[p]-b[p]))),ok=(a,b)=>dl(a,b)<=(tol??1e-9*b.c),o=[],godz=[...new Set([...H1.keys(),...sw.map(s=>s.t-s.t%H)])].sort((a,b)=>a-b);let por=0;
  for(const t of godz){const a=H1.get(t),{n,s}=zl(t);if(!a){if(s)o.push({t,klasa:"brak H1",liczona:false});continue}if(!s){o.push({t,klasa:"brak M15 w godzinie",liczona:false,m15:n});continue}por++;if(ok(s,a))continue;
    const pola=["o","h","l","c"].filter(p=>Math.abs(s[p]-a[p])>(tol??1e-9*a.c)),wzgl=dl(s,a)/a.c,e=kr*1.0001;let klasa;const sas=[-H,H].some(d=>{const z=zl(t+d).s;return z&&ok(z,a)});
    if(sas)klasa="przesunięcie czasu";else if(dl(s,a)<=e)klasa="zaokrąglenie";else if(pola.includes("o")||pola.includes("c"))klasa="otwarcie lub zamknięcie";else{const w=pola.some(p=>p==="h"?a.h>s.h:a.l<s.l),z=pola.some(p=>p==="h"?s.h>a.h:s.l<a.l);klasa=w&&z?"H1 i M15 rozbieżne po obu stronach":w?"H1 szersza":"M15 szersza"}
    const luka=[-1,1].some(d=>zl(t+d*H).n<4);o.push({t,klasa,liczona:true,pola,wzgl,przyLuce:luka})}
  const g={};for(const x of o){const q=g[x.klasa]??={ile:0,liczona:x.liczona,maks:0,przyLuce:0,okresy:{S:0,A:0,B:0}};q.ile++;q.maks=Math.max(q.maks,x.wzgl||0);q.przyLuce+=!!x.przyLuce;for(const k in R.OKRESY)if(x.t>=R.OKRESY[k][0]&&x.t<R.OKRESY[k][1])q.okresy[k]++}
  return{rynek,porownane:por,rozne:o.filter(x=>x.liczona).length,wplywowe:o.filter(x=>x.liczona&&(x.pola.includes("o")||x.pola.includes("c")||f)).length,klasy:g,lista:o}}
module.exports={roznice,OPIS};
