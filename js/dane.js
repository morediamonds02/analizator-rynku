"use strict";
/* Pobieranie kursów: Twelve Data (Forex) i Binance (krypto). Klucz tylko w pamięci. */
const {FX,CR,isFx,sym,MS,BI,HOLD,NEED,WARM,half,RISK,nf,usd,ema,rsi,atr,calc,parts,score,side,backtest,H,EDGE,Z,MINN,forecast,fxOpen,pnl,liqMid}=AF;
const $=id=>document.getElementById(id);
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v);return true}catch(e){return false}}};
let memKey="",last=null,token=0,polling=false,ordering=false,scanning=false,px={};
// Klucz tylko w pamięci: localStorage widzą wszystkie strony z tego samego adresu github.io
const getKey=()=>memKey;
let keyMoved=false;
function dropOldKey(){const k=store.get("td_key");if(k){memKey=k;keyMoved=true}store.set("td_key",null)}
const clean=t=>memKey?String(t).split(memKey).join("***"):String(t); // komunikaty błędów nigdy nie pokazują klucza
let used=[];
async function td(params){const key=getKey();if(!key)throw Error("Do kursów Forex potrzebny jest darmowy klucz. Dodaj go w zakładce Ustawienia. Krypto działa bez klucza.");
  used=used.filter(t=>Date.now()-t<61e3);if(used.length>=8)throw Error("Limit 8 zapytań Forex na minutę. Odczekaj chwilę.");used.push(Date.now());
  let j;try{j=await(await fetch("https://api.twelvedata.com/time_series?"+new URLSearchParams({...params,timezone:"UTC",order:"asc",apikey:key}),{cache:"no-store",referrerPolicy:"no-referrer"})).json()}
  catch(e){throw Error("Brak połączenia z Twelve Data. Sprawdź internet.")}
  if(j.code===401)throw Error("Twelve Data odrzuciło klucz. Sprawdź go w Ustawieniach.");
  if(j.code===429)throw Error("Wykorzystany limit Twelve Data (8 na minutę, 800 na dobę).");
  if(!Array.isArray(j.values))throw Error("Twelve Data: "+clean(j.message||"brak danych."));
  return j.values.map(v=>({t:Date.parse(v.datetime.replace(" ","T")+(v.datetime.length>10?"Z":"T00:00:00Z")),o:+v.open,h:+v.high,l:+v.low,c:+v.close}))
    .filter(x=>isFinite(x.t+x.o+x.h+x.l+x.c)&&fxOpen(x.t)).sort((a,b)=>a.t-b.t)}
async function bn(path,params){let r;for(const h of["https://data-api.binance.vision","https://api.binance.com"]){try{r=await fetch(h+path+"?"+new URLSearchParams(params));if(r.ok)return await r.json()}catch(e){}}
  throw Error(r&&(r.status===429||r.status===418)?"Binance chwilowo ogranicza zapytania. Odczekaj minutę.":"Brak połączenia z Binance. Sprawdź internet.")}
async function candles(p,iv,start,n){
  if(isFx(p)){const q={symbol:p,interval:iv,outputsize:n};if(start){const f=t=>new Date(t).toISOString().slice(0,19).replace("T"," ");q.start_date=f(start);q.end_date=f(Math.min(start+n*MS[iv],Date.now()+6e4))}return td(q)}
  const q={symbol:sym(p),interval:BI[iv],limit:Math.min(n,1000)};if(start)q.startTime=start;
  return(await bn("/api/v3/klines",q)).map(k=>({t:k[0],o:+k[1],h:+k[2],l:+k[3],c:+k[4]}))}
async function cryptoPrices(){const j=await bn("/api/v3/ticker/price",{symbols:JSON.stringify(CR.map(sym))});
  j.forEach(x=>{const p=CR.find(c=>sym(c)===x.symbol);if(p&&+x.price>0)px[p]={v:+x.price,at:Date.now()}})}
async function fresh(p){ // świeży kurs do zlecenia
  if(!isFx(p)){await cryptoPrices();return px[p].v}
  if(!fxOpen(Date.now()))throw Error("Rynek Forex jest teraz zamknięty. Otwiera się w niedzielę wieczorem.");
  if(px[p]&&Date.now()-px[p].at<15e3)return px[p].v;
  const c=(await candles(p,"1min",0,5)).at(-1);if(!c||Date.now()-c.t>10*6e4)throw Error("Brak świeżego kursu "+p+". Rynek może być zamknięty (święto).");
  px[p]={v:c.c,at:Date.now()};return c.c}
async function longHist(p,tf){let a=[];if(isFx(p))a=await candles(p,tf,0,5000);else{let cur=Date.now()-10000*MS[tf];
    for(let q=0;q<11;q++){const c=await candles(p,tf,cur,1000);a.push(...c);if(c.length<1000)break;cur=c.at(-1).t+MS[tf]}}
  return a.filter(x=>x.t+MS[tf]<=Date.now())}
