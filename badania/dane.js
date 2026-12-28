"use strict";
// Pobieranie historii do badań. Danych nie zapisujemy w repozytorium. Okresu od 2026-07-01 nie pobieramy.
const fs=require("fs"),AF=require("./silnik"),D=s=>Date.parse(s+"T00:00:00Z");
const OKRES={start:D("2023-10-01"),rozwoj:D("2024-01-01"),spr:D("2025-07-01"),koniec:D("2026-07-01")}; // start wcześniej tylko na rozgrzanie wskaźników
const spij=ms=>new Promise(r=>setTimeout(r,ms));
async function pobierz(u,naglowki={}){for(let i=0;i<5;i++){try{const r=await require("./zgoda").siec("stare_badanie")(u,{headers:naglowki});if(r.ok)return await r.json();if(r.status===429||r.status===418)await spij(3e4)}catch(e){}await spij(1500*(i+1))}throw Error("Nie udało się pobrać "+u)}
async function binance(p,iv="5m",ms=3e5){const o=[],st=[];for(let t=OKRES.start;t<OKRES.koniec;t+=1000*ms)st.push(t);let n=0;
  await Promise.all(Array.from({length:4},async()=>{while(n<st.length){const j=n++,k=await pobierz(`https://data-api.binance.vision/api/v3/klines?symbol=${p}USDT&interval=${iv}&limit=1000&startTime=${st[j]}&endTime=${Math.min(st[j]+1000*ms,OKRES.koniec)-1}`);o[j]=k.map(x=>({t:x[0],o:+x[1],h:+x[2],l:+x[3],c:+x[4],v:+x[5]}))}}));return o.flat()}
// Publiczny klucz demonstracyjny Twelve Data: mało zapytań (świece M15 i H1), z przerwami
async function twelve(sym,iv){const ms=AF.MS[iv],f=t=>new Date(t).toISOString().slice(0,19),o=[];
  for(let t=OKRES.start;t<OKRES.koniec;t+=5000*ms){const j=await pobierz(`https://api.twelvedata.com/time_series?symbol=${sym}&interval=${iv}&outputsize=5000&start_date=${f(t)}&end_date=${f(Math.min(t+5000*ms,OKRES.koniec)-1)}&timezone=UTC&order=asc`,{Authorization:"apikey "+(process.env.TD_KEY||"demo")});
    if(!Array.isArray(j.values)){if(j.code===400&&/No data/i.test(j.message||""))continue;throw Error("Twelve Data: "+j.code)}
    for(const v of j.values)o.push({t:Date.parse(v.datetime.replace(" ","T")+"Z"),o:+v.open,h:+v.high,l:+v.low,c:+v.close});await spij(8500)}return o}
async function wszystko(){const W={};for(const p of["BTC","ETH","SOL","BNB"]){W[p+"/USDT"]={"5min":await binance(p)}}
  W["BTC/USDT"].kontrolne={"15min":(await binance("BTC","15m",9e5)),"1h":(await binance("BTC","1h",36e5)),"4h":(await binance("BTC","4h",144e5))};
  try{W["EUR/USD"]={"15min":await twelve("EUR/USD","15min"),"1h":await twelve("EUR/USD","1h")}}catch(e){console.log("EUR/USD niedostępne: "+e.message)}return W}
module.exports={OKRES,wszystko};
if(require.main===module){require("./zgoda").wymagaj("stare_badanie");wszystko().then(w=>{fs.writeFileSync(process.argv[2],JSON.stringify(w));console.log("zapisano",Object.entries(w).map(([k,v])=>k+" "+Object.entries(v).map(([i,a])=>i+":"+(a.length??"-")).join(" ")).join(" | "))});}
