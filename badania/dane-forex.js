"use strict";
// Pobieranie świec M15 i H1 trzech par Forex z Twelve Data, 2022-01-01 – 2026-06-30. Klucz tylko ze zmiennej TD_KEY i tylko w nagłówku.
// Komunikaty zawierają wyłącznie parę, interwał, numer części i kod błędu: nigdy klucza, nagłówków ani treści odpowiedzi.
//   node dane-forex.js pobierz katalog | sprawdz katalog | zloz katalog plik.json | porownaj katalog1 katalog2
const R=require("./reguly26"),{START,KONIEC}=R,{Stop,zrodlo,polecenia}=require("./pobieranie");
const ADRES="https://api.twelvedata.com/time_series",PARY=R.FOREX,IV={"15min":9e5,"1h":36e5},LIMIT=5000,PROBY=5,f=t=>new Date(t).toISOString().slice(0,19);
function klucz(k){k=String(k||"").trim();if(!k)throw new Stop("Brak sekretu TD_KEY");if(!/^[A-Za-z0-9]{16,64}$/.test(k))throw new Stop("Sekret TD_KEY ma nieprawidłowy format");return k}
const otwarty=t=>{const l=R.lokalnie("America/New_York",t);return!(l.dzien===6||l.dzien===5&&l.godz>=17||l.dzien===0&&l.godz<17)};
function plan({pary=PARY,start=START,koniec=KONIEC}={}){if(koniec>KONIEC)throw new Stop("Okres od 2026-07-01 jest zamknięty");const o=[];for(const p of pary)for(const iv in IV){const ms=IV[iv];if((koniec-start)%ms||start%ms)throw new Stop("Zakres nie pasuje do świec "+iv);for(let t=start,n=0;t<koniec;t+=LIMIT*ms,n++){const k=Math.min(t+LIMIT*ms,koniec);let ile=0;for(let x=t;x<k;x+=ms)ile+=otwarty(x);o.push({id:`${p.replace("/","")}-${iv}/${String(n).padStart(4,"0")}`,para:p,iv,od:t,do:k,ile})}}return o}
const adres=c=>`${ADRES}?symbol=${c.para}&interval=${c.iv}&outputsize=${LIMIT}&start_date=${f(c.od)}&end_date=${f(c.do-1000)}&timezone=UTC&order=asc`;
function sprawdzOdpowiedz(j,c){if(!j||!Array.isArray(j.values))throw Error("odpowiedź nie jest listą świec");if(j.meta&&(j.meta.symbol&&j.meta.symbol!==c.para||j.meta.interval&&j.meta.interval!==c.iv))throw Error("odpowiedź dotyczy innej pary");if(j.values.length>LIMIT)throw Error("za dużo świec");const ms=IV[c.iv];let pop=-1;
  return j.values.map(v=>{if(!v||!/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(v.datetime))throw Error("zły zapis czasu");const t=Date.parse(v.datetime.replace(" ","T")+"Z");if(!(t%ms===0))throw Error("czas świecy poza siatką");if(t>=KONIEC)throw new Stop("Serwer zwrócił świecę z zamkniętego okresu; niczego nie zapisano");if(t<c.od||t>=c.do)throw Error("świeca spoza zamówionego zakresu");if(t<pop)throw Error("świece nie po kolei");pop=t;const w=[v.open,v.high,v.low,v.close];for(const x of w)if(typeof x!=="string"||!/^\d+(\.\d+)?$/.test(x))throw Error("cena nie jest liczbą");return[t,...w]})}
async function zapytaj(c,{siec,spij,pisz,tajne}){const k=klucz(tajne);let kod="";for(let n=0;n<PROBY;n++){if(n)await spij(3000*2**n);let j,s;try{const r=await siec(adres(c),{headers:{Authorization:"apikey "+k},redirect:"error",signal:AbortSignal.timeout(6e4)});s=r.status;j=await r.json()}catch{kod=s&&s!==200?"błąd serwera "+s:s?"uszkodzona odpowiedź":"brak połączenia";continue}
    if(j&&Number.isInteger(j.code)&&j.code>=400)s=j.code; // Twelve Data podaje błąd także w treści
    if(s===429){if(/\b(day|daily)\b/i.test(String(j?.message)))throw new Stop("Wyczerpany dzienny limit Twelve Data. Wznów jutro.");kod="limit zapytań";pisz(`${c.id}: limit zapytań, czekam 61 s`);await spij(61e3);continue}
    if(s===401||s===403)throw new Stop(`Twelve Data odrzuciło dostęp (${s})`);if(s===400||s===404){if(/no data/i.test(String(j?.message)))return[];throw new Stop(`Zapytanie odrzucone (${s}) przy ${c.id}`)}if(s!==200){kod="błąd serwera "+s;continue}
    try{return sprawdzOdpowiedz(j,c)}catch(e){if(e instanceof Stop)throw e;kod=e.message}}throw Error(`${c.id}: ${kod} po ${PROBY} próbach`)}
// Forex ma święta, więc krótsza część bywa prawdziwa: przyjmujemy ją po dwóch identycznych odczytach z rzędu
async function czesc(c,o){let a=await zapytaj(c,o),odczyty=1;const pelna=x=>new Set(x.filter(w=>otwarty(w[0])).map(w=>w[0])).size===c.ile;while(!pelna(a)){if(odczyty>=5)throw Error(`${c.id}: kolejne odczyty dają różne wyniki`);await o.spij(o.przerwa);const b=await zapytaj(c,o);odczyty++;if(JSON.stringify(a)===JSON.stringify(b))break;a=b}return{sw:a,odczyty}}
const parametry=z=>({wersja:1,adres:ADRES,start:z.start??START,koniec:z.koniec??KONIEC,pary:z.pary??PARY,limit:LIMIT}); // bez klucza
const Z=zrodlo({parametry,plan,czesc,nazwa:iv=>iv,swieca:w=>({t:w[0],o:+w[1],h:+w[2],l:+w[3],c:+w[4]}),przerwa:8500});
const pobierz=async(kat,op={})=>Z.pobierz(kat,{...op,tajne:klucz(op.tajne)});
module.exports={ADRES,plan,adres,sprawdzOdpowiedz,Stop,...Z,pobierz};
// Ostatnia zapora: cokolwiek program wypisuje, przechodzi przez usunięcie klucza
if(require.main===module){const czysc=t=>{const k=String(process.env.TD_KEY||"").trim();return k?String(t).split(k).join("***"):String(t)},koniec=e=>{console.error(czysc("Przerwano. "+(e&&e.message)));process.exit(1)},log=console.log;console.log=(...a)=>log(czysc(a.map(x=>typeof x==="string"?x:JSON.stringify(x)).join(" ")));process.on("uncaughtException",koniec);process.on("unhandledRejection",koniec);
  polecenia({...Z,pobierz},"pobieranie_forex",()=>({tajne:process.env.TD_KEY}),process.argv.slice(2)).catch(koniec)}
