"use strict";
// Pobiera świece M15 i H1 trzech par Forex. Klucz bierze ze zmiennej TD_KEY i wysyła tylko w nagłówku.
// Komunikaty zawierają wyłącznie parę, interwał i kod błędu: nigdy klucza, nagłówków ani treści odpowiedzi.
const fs=require("fs"),PARY=["EUR/USD","GBP/USD","USD/JPY"],IV={"15min":9e5,"1h":36e5},START=Date.UTC(2022,0,1),KONIEC=Date.UTC(2026,6,1); // od 2026-07-01 zbiór zamknięty
const f=t=>new Date(t).toISOString().slice(0,19);
async function pobierz(para,iv,{klucz=process.env.TD_KEY,start=START,koniec=KONIEC,przerwa=8500,siec=fetch,spij=ms=>new Promise(r=>setTimeout(r,ms))}={}){
  klucz=String(klucz||"").trim();if(!klucz)throw Error("Brak sekretu TD_KEY");if(!/^[A-Za-z0-9]{16,64}$/.test(klucz))throw Error("Sekret TD_KEY ma nieprawidłowy format");if(koniec>KONIEC)throw Error("Okres od 2026-07-01 jest zamknięty");const ms=IV[iv],o=[];
  for(let t=start;t<koniec;t+=5000*ms){const k=Math.min(t+5000*ms,koniec)-1000,u=`https://api.twelvedata.com/time_series?symbol=${para}&interval=${iv}&outputsize=5000&start_date=${f(t)}&end_date=${f(k)}&timezone=UTC&order=asc`;let kod=0,j=null;
    for(let i=0;i<4&&!j;i++){if(i)await spij(kod===429?61e3:3000*i);try{const r=await siec(u,{headers:{Authorization:"apikey "+klucz},redirect:"error"});const x=await r.json();kod=x.code||r.status;if(Array.isArray(x.values))j=x.values;else if(kod===400)j=[];else if(kod===401||kod===403)break}catch(e){kod=kod||-1}}
    if(!j)throw Error(`${para} ${iv}: błąd ${kod}`);
    for(const v of j){const c=Date.parse(v.datetime.replace(" ","T")+"Z");if(c<KONIEC)o.push({t:c,o:+v.open,h:+v.high,l:+v.low,c:+v.close})}await spij(przerwa)}return o}
module.exports={pobierz,PARY,IV,START,KONIEC};
// Ostatnia zapora: cokolwiek program wypisuje, przechodzi przez usunięcie klucza
const czysc=t=>{const k=String(process.env.TD_KEY||"").trim();return k?String(t).split(k).join("***"):String(t)},pisz=t=>console.log(czysc(t));
if(require.main===module){const koniec=e=>{pisz("Pobieranie przerwane. "+(e&&e.message));process.exit(1)};process.on("uncaughtException",koniec);process.on("unhandledRejection",koniec);
  (async()=>{const W={};for(const p of PARY){W[p]={};for(const iv in IV){W[p][iv]=await pobierz(p,iv);pisz(p+" "+iv+" świec "+W[p][iv].length)}}const t=JSON.stringify(W);if(czysc(t)!==t)throw Error("Klucz znalazł się w danych, pliku nie zapisano");fs.writeFileSync(process.argv[2],t)})().catch(koniec)}
