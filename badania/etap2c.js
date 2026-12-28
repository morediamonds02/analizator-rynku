"use strict";
// Trzeci przebieg: diagnoza zakresu i wyniki statystyczne osobno dla każdego rynku. Niczego nie dobiera.
const fs=require("fs"),AF=require("./silnik"),{OKRES}=require("./dane"),{serie,zdarzenia,HZ}=require("./etap2");
const TY=6048e5,sr=a=>a.reduce((x,y)=>x+y,0)/a.length,kw=(a,p)=>Float64Array.from(a).sort()[Math.floor(p*(a.length-1))],p1=x=>(100*x).toFixed(1),zn=(x,n=3)=>(x>0?"+":"")+x.toFixed(n);
const W=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));delete W["BTC/USDT"].kontrolne;
function ci(v,t){const m=sr(v),D={};v.forEach((x,i)=>{const k=Math.floor(t[i]/TY);D[k]=(D[k]||0)+(x-m)/v.length});const se=Math.sqrt(Object.values(D).reduce((s,x)=>s+x*x,0));return{m,se,a:m-1.96*se,b:m+1.96*se,ty:Object.keys(D).length}}
const kwartal=t=>{const d=new Date(t);return d.getUTCFullYear()+"K"+(1+Math.floor(d.getUTCMonth()/3))};
const nyLato=t=>new Date(t).toLocaleString("en-US",{timeZone:"America/New_York",timeZoneName:"short"}).includes("EDT");
const nyH=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",hourCycle:"h23"}),godzNY=t=>+nyH.format(t);
const S0={};for(const r in W)S0[r]=serie(r,W[r]).S;
console.log("### DIAGNOZA");
for(const r in S0){const M=S0[r]["15min"],b=M.b,z=[],rr=b.map((x,i)=>i?Math.log(x.c/b[i-1].c)**2:0);let sum=0;
  for(let i=1;i<b.length;i++){sum+=rr[i];if(i>56)sum-=rr[i-56];if(i<300||i+HZ>=b.length)continue;const t=b[i].t+M.ms;if(t<OKRES.rozwoj||b[i+HZ].t-b[i].t!==HZ*M.ms)continue;const c=M.k.c[i];z.push({t,h:new Date(t).getUTCHours(),ny:godzNY(t),y:Math.abs(b[i+HZ].c/c-1),A:M.k.atr[i]/c,s:Math.sqrt(Math.max(sum,1e-14)/56),plaska:b[i].h===b[i].l,zam:(b[i].h-b[i].l)/c})}
  const d=z.filter(e=>e.t+HZ*9e5<OKRES.spr),v=z.filter(e=>e.t>=OKRES.spr);const ucz=(z,g)=>{const s={},n={};let a=0;for(const e of z){const h=e[g];s[h]=(s[h]||0)+e.y/e.A;n[h]=(n[h]||0)+1;a+=e.y/e.A}a/=z.length;const f=h=>n[h]>=100?s[h]/n[h]/a:1;return{f,q:kw(z.map(e=>e.y/(e.A*f(e[g]))),.9)}};
  const u=ucz(d,"h"),n=ucz(d,"ny"),q0=kw(d.map(e=>e.y/e.A),.9),T=(e)=>e.y<=u.q*e.A*u.f(e.h)?1:0,N=e=>e.y<=n.q*e.A*n.f(e.ny)?1:0,B=e=>e.y<=q0*e.A?1:0,C=(z,f)=>ci(z.map(f),z.map(e=>e.t));
  const a=C(v,T),bb=C(v,B),ny=C(v,N);console.log(`\n${r}: próby ${d.length}/${v.length}`);console.log(` A trafność spr. ${p1(a.m)}% [${p1(a.a)}–${p1(a.b)}], sam ATR ${p1(bb.m)}% [${p1(bb.a)}–${p1(bb.b)}], godziny nowojorskie ${p1(ny.m)}% [${p1(ny.a)}–${p1(ny.b)}]`);
  const op=x=>({y:sr(x.map(e=>e.y))*1e4,A:sr(x.map(e=>e.A))*1e4,s:sr(x.map(e=>e.s))*1e4,yA:sr(x.map(e=>e.y/e.A)),ys:sr(x.map(e=>e.y/(4*e.s))),sA:sr(x.map(e=>e.s/e.A)),q:kw(x.map(e=>e.y/(e.A*u.f(e.h))),.9)}),D=op(d),V=op(v);
  console.log(` B ruch/ATR ${D.yA.toFixed(3)}→${V.yA.toFixed(3)} (${zn(100*(V.yA/D.yA-1),1)}%) = ruch/zmienność zamknięć ${D.ys.toFixed(3)}→${V.ys.toFixed(3)} (${zn(100*(V.ys/D.ys-1),1)}%) × zmienność zamknięć/ATR ${D.sA.toFixed(3)}→${V.sA.toFixed(3)} (${zn(100*(V.sA/D.sA-1),1)}%); ATR ${D.A.toFixed(2)}→${V.A.toFixed(2)} pb, ruch ${D.y.toFixed(2)}→${V.y.toFixed(2)} pb; mnożnik uczony ${u.q.toFixed(2)}, w spr. byłby ${V.q.toFixed(2)}`);
  console.log(` C świece bez ruchu ${p1(sr(d.map(e=>+e.plaska)))}%→${p1(sr(v.map(e=>+e.plaska)))}%`);
  const la=v.filter(e=>nyLato(e.t)),zi=v.filter(e=>!nyLato(e.t)),dl=d.filter(e=>nyLato(e.t)),dz=d.filter(e=>!nyLato(e.t));console.log(` D UTC: lato ${p1(C(la,T).m)}% zima ${p1(C(zi,T).m)}% | rozwojowy lato ${p1(C(dl,T).m)}% zima ${p1(C(dz,T).m)}%`);
  const Q={};for(const e of z){const k=kwartal(e.t);(Q[k]=Q[k]||[]).push(e)}console.log(" kwartały trafność(godz.)/sam ATR/ruch:ATR/zmienność:ATR "+Object.entries(Q).map(([k,x])=>`${k} ${p1(sr(x.map(T)))}/${p1(sr(x.map(B)))}/${sr(x.map(e=>e.y/e.A)).toFixed(2)}/${sr(x.map(e=>e.s/e.A)).toFixed(3)}`).join("; "));
  const We={};for(const e of v){const k=Math.floor(e.t/TY);We[k]=We[k]||{n:0,m:0,t:e.t};We[k].n++;We[k].m+=1-T(e)}const w=Object.values(We).sort((x,y)=>y.m-x.m),suma=w.reduce((s,x)=>s+x.m,0);console.log(` F tygodni ${w.length}; 5 najgorszych ma ${p1(w.slice(0,5).reduce((s,x)=>s+x.m,0)/suma)}% pudeł; bez nich trafność ${p1(1-w.slice(5).reduce((s,x)=>s+x.m,0)/w.slice(5).reduce((s,x)=>s+x.n,0))}%; tygodnie z trafnością <80%: ${w.filter(x=>x.m/x.n>.2).length}`);
  console.log(" godziny UTC spr.: "+[...Array(24).keys()].map(h=>{const x=v.filter(e=>e.h===h);return x.length?h+":"+p1(sr(x.map(T))):""}).filter(Boolean).join(" "));
  // kwartał po kwartale: uczenie tylko na przeszłości, bez dopasowania do przyszłości
  const kl=Object.keys(Q),wf=[];for(let i=2;i<kl.length;i++){const pr=kl.slice(0,i).flatMap(k=>Q[k]),x=ucz(pr.filter(e=>e.t+HZ*9e5<Q[kl[i]][0].t),"h");wf.push(kl[i]+" "+p1(sr(Q[kl[i]].map(e=>e.y<=x.q*e.A*x.f(e.h)?1:0))))}console.log(" uczenie krok po kroku: "+wf.join("; "))}
console.log("\n### WYNIKI RYNKÓW");
for(const r in S0){const z=zdarzenia(r,S0[r]);for(const o of[0,1])for(const s of[0,1,-1]){const x=z.filter(e=>e.okres===o&&(!s||e.s===s)),t=x.map(e=>e.t),g=ci(x.map(e=>e.brutto),t),n=ci(x.map(e=>e.netto),t),h=ci(x.map(e=>e.brutto>0?1:0),t),zy=x.filter(e=>e.netto>0).reduce((a,e)=>a+e.netto,0),st=-x.filter(e=>e.netto<0).reduce((a,e)=>a+e.netto,0);
  console.log(`| ${r} | ${o?"sprawdzający":"rozwojowy"} | ${s?s>0?"kupno":"sprzedaż":"razem"} | ${x.length} | ${p1(h.m)}% [${p1(h.a)}–${p1(h.b)}] | ${zn(g.m)}% [${zn(g.a)}; ${zn(g.b)}] | ${zn(n.m)}% [${zn(n.a)}; ${zn(n.b)}] | ${(zy/st).toFixed(2)} |`)}
  for(const o of[0,1]){const x=z.filter(e=>e.okres===o);console.log(`FILTRY ${r} ${o?"spr":"roz"} `+Object.keys(x[0].F).map(k=>{const a=x.filter(e=>e.F[k]===true),b=x.filter(e=>e.F[k]===false);return a.length>50&&b.length>50?k+" "+zn(sr(a.map(e=>e.r))-sr(b.map(e=>e.r)),2):k+" –"}).join(", "))}}
