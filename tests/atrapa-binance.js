"use strict";
// Atrapa API Binance: działa w pamięci, bez sieci. usterka(nr, zapytanie, swiece) może zwrócić odpowiedź albo rzucić błąd.
const odp=(status,cialo,naglowki={})=>({status,headers:{get:n=>naglowki[n]??null},json:async()=>{if(typeof cialo==="string")return JSON.parse(cialo);return structuredClone(cialo)}});
// zrodlo(symbol, iv, od, do) → [[t,o,h,l,c,v,zamkniecie],…]
function atrapa(zrodlo,usterka=()=>undefined){const log=[];const siec=async(u,o)=>{const q=new URL(u),p=k=>q.searchParams.get(k),z={host:q.host,sciezka:q.pathname,symbol:p("symbol"),iv:p("interval"),od:+p("startTime"),do:+p("endTime"),limit:+p("limit"),opcje:o};log.push(z);const s=zrodlo(z.symbol,z.iv,z.od,z.do).slice(0,z.limit),x=usterka(log.length,z,s);return x===undefined?odp(200,s):x};return{siec,log}}
const MS={"15m":9e5,"1h":36e5};
// gładkie, powtarzalne ceny; H1 zawsze złożone z tych samych M15
const cena=k=>100+10*Math.sin(k/300)+Math.sin(k*1.7)*.2,f=v=>v.toFixed(8);
function m15(t){const k=t/9e5,o=cena(k),c=cena(k+1);return[t,o,Math.max(o,c)+.05,Math.min(o,c)-.05,c]}
function proste(_,iv,od,d){const ms=MS[iv],r=[];for(let t=Math.ceil(od/ms)*ms;t<=d;t+=ms){let w=m15(t);if(iv==="1h"){const q=[0,1,2,3].map(i=>m15(t+i*9e5));w=[t,q[0][1],Math.max(...q.map(x=>x[2])),Math.min(...q.map(x=>x[3])),q[3][4]]}r.push([t,...w.slice(1).map(f),"5.0",t+ms-1])}return r}
module.exports={atrapa,odp,proste,MS,f};
