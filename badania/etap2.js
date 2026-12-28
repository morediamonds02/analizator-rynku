"use strict";
// Badanie według docs/ETAP2_PROTOKOL.md
const fs=require("fs"),AF=require("./silnik"),{OKRES}=require("./dane");
const HZ=16,TYDZ=6048e5,sr=a=>a.reduce((x,y)=>x+y,0)/a.length;
const f=(x,n=3)=>x===null||x===undefined||!isFinite(x)?"–":(x>0?"+":"")+x.toFixed(n);
function serie(rynek,d){const q={},K=(iv,b)=>{q[iv]=AF.kontrola(rynek,iv,b,OKRES.koniec);return q[iv].swiece};const o={};
  if(d["5min"]){o["5min"]=K("5min",d["5min"]);o["15min"]=AF.zloz(rynek,o["5min"],"5min","15min");o["1h"]=AF.zloz(rynek,o["5min"],"5min","1h")}else{o["15min"]=K("15min",d["15min"]);o["1h"]=K("1h",d["1h"])}
  o["4h"]=AF.zloz(rynek,o["1h"],"1h","4h");const S={};for(const k in o)S[k]=AF.przygotuj(o[k],k);return{S,q}}
// sygnały starego silnika na M15 wraz z oceną nowych elementów w tej samej chwili
function zdarzenia(rynek,S,pub){const M=S["15min"],H1=S["1h"],H4=S["4h"],M5=S["5min"],o=[];let nast=0;
  for(let i=300;i+HZ<M.b.length;i++){const t=M.b[i].t+M.ms;if(t<OKRES.rozwoj||i<nast)continue;const s=AF.side(AF.score(M.k,i));if(!s)continue;
    if(M.b[i+HZ].t-M.b[i].t!==HZ*M.ms)continue; // luka lub weekend w oknie oceny
    const a=AF.indeks(H1,t),b=AF.indeks(H4,t);if(a<250||b<210)continue;nast=i+HZ;
    const h=AF.stan(H1,a),k4=AF.side(AF.score(H4.k,b)),op=s>0?h.opor:h.wsparcie,we=M.b[i+1].o,brutto=s*(M.b[i+HZ].c/we-1),atr=M.k.atr[i]/M.k.c[i];let fw=true;for(let j=i-2;j<=i;j++)if(AF.falszyweWybicie(M,j)===-s)fw=false;
    const c5=M5?AF.indeks(M5,t):-1,v=AF.wolumen(M,i);
    o.push({rynek,t,s,okres:t<OKRES.spr?0:1,r:brutto/atr,netto:100*(brutto-2*AF.half(rynek,we)/we),brutto:100*brutto,
      F:{H1:h.kierunek===s,H4:k4===s,ADX:h.adx>=AF.PQ.brakTrendu,MOMENTUM:s*h.momentum>0,STRUKTURA:h.struktura===s,POZIOM:!op||Math.abs(op.p-M.k.c[i])>=h.atr,"REŻIM":!["konsolidacja","niska aktywność"].includes(h.rezim),WYBICIE:fw,M5:M5?s*AF.momentum(M5,c5)>0:null,WOLUMEN:v===null?null:v>1}})}return o}
// różnica przepuszczone minus odrzucone; błąd liczony tygodniami, wszystkie rynki razem
function roznica(z,g){const A=z.filter(e=>g(e)===true),B=z.filter(e=>g(e)===false);if(A.length<100||B.length<100)return{na:A.length,nb:B.length};const a=sr(A.map(e=>e.r)),b=sr(B.map(e=>e.r)),W={};
  for(const e of A)W[Math.floor(e.t/TYDZ)]=(W[Math.floor(e.t/TYDZ)]||0)+(e.r-a)/A.length;for(const e of B)W[Math.floor(e.t/TYDZ)]=(W[Math.floor(e.t/TYDZ)]||0)-(e.r-b)/B.length;
  const se=Math.sqrt(Object.values(W).reduce((s,x)=>s+x*x,0));return{na:A.length,nb:B.length,a,b,d:a-b,z:(a-b)/se}}
function podsum(z){if(!z.length)return"brak";const W={},m=sr(z.map(e=>e.r));for(const e of z)W[Math.floor(e.t/TYDZ)]=(W[Math.floor(e.t/TYDZ)]||0)+(e.r-m)/z.length;const se=Math.sqrt(Object.values(W).reduce((s,x)=>s+x*x,0));
  return`n=${z.length} trafne=${(100*z.filter(e=>e.brutto>0).length/z.length).toFixed(1)}% ATR=${f(m)} (z=${f(m/se,2)}) brutto=${f(sr(z.map(e=>e.brutto)),4)}% netto=${f(sr(z.map(e=>e.netto)),4)}%`}
function zakres(rynek,S){const M=S["15min"],H1=S["1h"],z=[];for(let i=300;i+HZ<M.b.length;i+=HZ){const t=M.b[i].t+M.ms;if(t<OKRES.rozwoj||M.b[i+HZ].t-M.b[i].t!==HZ*M.ms)continue;const a=AF.indeks(H1,t);if(a<50)continue;const c=M.k.c[i];z.push({t,h:new Date(t).getUTCHours(),y:Math.abs(M.b[i+HZ].c/c-1),A:M.k.atr[i]/c,H:H1.k.atr[a]/H1.k.c[a]/2})}return z}
const q90=a=>{const b=[...a].sort((x,y)=>x-y);return b[Math.floor(.9*b.length)]},pin=(y,q)=>y>q?.9*(y-q):.1*(q-y);
function porZakres(ucz,spr){const tr=x=>x.reduce((o,e)=>((o[e.h]=o[e.h]||[]).push(e.y/e.A),o),{}),wsz=sr(ucz.map(e=>e.y/e.A)),g=tr(ucz),godz=h=>g[h]&&g[h].length>=20?sr(g[h])/wsz:1;
  const m={baza:e=>e.A,"PORA DNIA":e=>e.A*godz(e.h),"ATR WIELU INTERWAŁÓW":e=>(e.A+e.H)/2},o={};for(const k in m){const q=q90(ucz.map(e=>e.y/m[k](e)));o[k]=spr.map(e=>({t:e.t,s:pin(e.y,q*m[k](e)),w:e.y<=q*m[k](e)}))}return o}
function main(plik){const W=JSON.parse(fs.readFileSync(plik,"utf8")),Z=[],R={dev:{},val:{}};
  console.log("== JAKOŚĆ DANYCH");const kontr=W["BTC/USDT"].kontrolne;delete W["BTC/USDT"].kontrolne;
  for(const r in W){const {S,q}=serie(r,W[r]);for(const iv in q){const l=q[iv].licz;console.log(r,iv,"świec",q[iv].swiece.length,JSON.stringify(l))}
    if(r==="BTC/USDT")for(const iv in kontr){const m=new Map(S[iv].b.map(x=>[x.t,x]));let zg=0,ro=0,br=0;for(const x of kontr[iv]){const y=m.get(x.t);if(!y){br++;continue}["o","h","l","c"].every(k=>y[k]===x[k])?zg++:ro++}console.log("złożone z M5 kontra Binance",iv,"identyczne",zg,"różne",ro,"brak",br)}
    const z=zdarzenia(r,S);Z.push(...z);const k=zakres(r,S),d=k.filter(e=>e.t<OKRES.spr),v=k.filter(e=>e.t>=OKRES.spr),pol=Math.floor(d.length/2);R.dev[r]=porZakres(d.slice(0,pol),d.slice(pol));R.val[r]=porZakres(d,v)}
  const ry=Object.keys(W);console.log("\n== STARY SYGNAŁ M15 (co najmniej 3 punkty)");for(const o of[0,1]){console.log(o?"SPRAWDZAJĄCY":"ROZWOJOWY","wszystkie",podsum(Z.filter(e=>e.okres===o)));for(const r of ry)console.log("  ",r,podsum(Z.filter(e=>e.okres===o&&e.rynek===r)))}
  console.log("\n== HIPOTEZY KIERUNKU (różnica w ATR: przepuszczone minus odrzucone)");const ok=[];
  for(const h of Object.keys(Z[0].F)){const w=[0,1].map(o=>{const z=Z.filter(e=>e.okres===o),x=roznica(z,e=>e.F[h]),zn=ry.map(r=>{const y=z.filter(e=>e.rynek===r&&e.F[h]!==null);const a=y.filter(e=>e.F[h]),b=y.filter(e=>!e.F[h]);return a.length>9&&b.length>9?sr(a.map(e=>e.r))-sr(b.map(e=>e.r)):null}).filter(v=>v!==null);return{...x,plus:zn.filter(v=>v>0).length,ile:zn.length}});
    const p=w[0].z>=2&&w[1].z>=1.65&&w.every(x=>x.d>0&&x.plus>x.ile/2);if(p)ok.push(h);console.log(h.padEnd(10),w.map((x,i)=>`${i?"SPR":"ROZ"} n=${x.na}/${x.nb} przep=${f(x.a)} odrz=${f(x.b)} róż=${f(x.d)} z=${f(x.z,2)} rynki+ ${x.plus}/${x.ile}`).join(" | "),p?"PRZYJĘTY":"ODRZUCONY")}
  console.log("\n== HIPOTEZY ZAKRESU (błąd kwantylowy 90%, względem obecnego)");for(const h of["PORA DNIA","ATR WIELU INTERWAŁÓW"]){const w=["dev","val"].map(o=>{const W2={};let sb=0,sm=0,n=0,t=0,tb=0;for(const r of ry){const b=R[o][r].baza,m=R[o][r][h],s0=sr(b.map(x=>x.s));b.forEach((x,i)=>{const d=(x.s-m[i].s)/s0;sb+=1;sm+=d;n++;t+=m[i].w;tb+=x.w;const k=Math.floor(x.t/TYDZ);(W2[k]=W2[k]||[]).push(d)})}
      const m=sm/n,se=Math.sqrt(Object.values(W2).reduce((s,a)=>s+a.reduce((x,d)=>x+(d-m)/n,0)**2,0));return{m:100*m,z:m/se,p:100*t/n,pb:100*tb/n,ry:ry.map(r=>f(100*(1-sr(R[o][r][h].map(x=>x.s))/sr(R[o][r].baza.map(x=>x.s))),1)).join(" "),n}});
    const p=w.every(x=>x.m>=2&&x.z>=2);if(p)ok.push(h);console.log(h,w.map((x,i)=>`${i?"SPR":"ROZ"} n=${x.n} poprawa=${f(x.m,2)}% z=${f(x.z,2)} trafia w zakres ${x.p.toFixed(1)}% (obecny ${x.pb.toFixed(1)}%) rynki: ${x.ry}`).join(" | "),p?"PRZYJĘTY":"ODRZUCONY")}
  console.log("\nPRZYJĘTE:",ok.length?ok.join(", "):"żaden");return{Z,ok}}
module.exports={serie,zdarzenia,roznica,podsum,main,zakres,porZakres,HZ};
if(require.main===module)main(process.argv[2]);
