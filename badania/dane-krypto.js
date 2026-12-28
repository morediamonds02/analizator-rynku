"use strict";
// Pobieranie świec M15 i H1 z publicznego API Binance: BTC, ETH, SOL, BNB, XRP, 2022-01-01 – 2026-06-30. Bez klucza i bez konta.
// Funkcję sieciową podaje wywołujący; z wiersza poleceń daje ją tylko zgoda.js.
//   node dane-krypto.js pobierz katalog | sprawdz katalog | zloz katalog plik.json | porownaj katalog1 katalog2
const{START,KONIEC,KRYPTO}=require("./reguly26"),{Stop,zrodlo,polecenia}=require("./pobieranie");
const ADRES="https://data-api.binance.vision/api/v3/klines",IV={"15m":9e5,"1h":36e5},NAZWA={"15m":"15min","1h":"1h"},LIMIT=1000,PROBY=6;
function plan({pary=KRYPTO,start=START,koniec=KONIEC}={}){if(koniec>KONIEC)throw new Stop("Okres od 2026-07-01 jest zamknięty");const o=[];for(const p of pary)for(const iv in IV){const ms=IV[iv],s=p.replace("/","");if((koniec-start)%ms||start%ms)throw new Stop("Zakres nie pasuje do świec "+iv);for(let t=start,n=0;t<koniec;t+=LIMIT*ms,n++){const k=Math.min(t+LIMIT*ms,koniec);o.push({id:`${s}-${iv}/${String(n).padStart(4,"0")}`,para:p,symbol:s,iv,od:t,do:k,ile:(k-t)/ms})}}return o}
const adres=c=>`${ADRES}?symbol=${c.symbol}&interval=${c.iv}&startTime=${c.od}&endTime=${c.do-1}&limit=${LIMIT}`;
// Budowa odpowiedzi. Wartości cen ocenia dopiero raport jakości: podejrzanych świec nie poprawiamy ani nie ukrywamy.
function sprawdzOdpowiedz(j,c){if(!Array.isArray(j))throw Error("odpowiedź nie jest listą świec");if(j.length>LIMIT)throw Error("za dużo świec");const ms=IV[c.iv];let pop=-1;return j.map(w=>{if(!Array.isArray(w)||w.length<7)throw Error("niepełna świeca");const t=w[0];if(!Number.isInteger(t)||t%ms)throw Error("czas świecy poza siatką");if(t>=KONIEC)throw new Stop("Serwer zwrócił świecę z zamkniętego okresu; niczego nie zapisano");if(t<c.od||t>=c.do)throw Error("świeca spoza zamówionego zakresu");if(t<pop)throw Error("świece nie po kolei");pop=t;if(w[6]!==t+ms-1)throw Error("świeca niezamknięta");for(let i=1;i<6;i++)if(typeof w[i]!=="string"||!/^\d+(\.\d+)?$/.test(w[i]))throw Error("cena nie jest liczbą");return w.slice(0,6)})}
async function zapytaj(c,{siec,spij,pisz}){let kod="";for(let n=0;n<PROBY;n++){if(n)await spij(Math.min(60e3,1000*2**n));let r;try{r=await siec(adres(c),{redirect:"error",signal:AbortSignal.timeout(30e3)})}catch(e){if(e instanceof Stop)throw e;kod="brak połączenia";continue}
    const s=r.status;if(s===429){const w=+(r.headers.get("retry-after")||60);kod="limit zapytań";pisz(`${c.id}: limit zapytań, czekam ${w} s`);await spij(Math.min(600,Math.max(1,w||60))*1000);continue}
    if(s===418)throw new Stop("Binance czasowo zablokowało adres (418). Wznów za kilka godzin.");if(s===403||s===451)throw new Stop(`Binance nie obsługuje tej lokalizacji (${s}). Nie obchodzimy blokady.`);if(s>=400&&s<500)throw new Stop(`Zapytanie odrzucone (${s}) przy ${c.id}`);if(s!==200){kod="błąd serwera "+s;continue}
    try{const j=sprawdzOdpowiedz(await r.json(),c);if(+(r.headers.get("x-mbx-used-weight-1m")||0)>4000)await spij(60e3);return j}catch(e){if(e instanceof Stop)throw e;kod=e instanceof SyntaxError?"uszkodzona odpowiedź":e.message}}
  throw Error(`${c.id}: ${kod} po ${PROBY} próbach`)}
// Strona krótsza niż zamówiona może być luką giełdy albo uciętą odpowiedzią: przyjmujemy ją dopiero po dwóch identycznych odczytach z rzędu
async function czesc(c,o){let a=await zapytaj(c,o),odczyty=1;const pelna=x=>new Set(x.map(w=>w[0])).size===c.ile;while(!pelna(a)){if(odczyty>=5)throw Error(`${c.id}: kolejne odczyty dają różne wyniki`);await o.spij(1500);const b=await zapytaj(c,o);odczyty++;if(JSON.stringify(a)===JSON.stringify(b))break;a=b}return{sw:a,odczyty}}
const parametry=z=>({wersja:1,adres:ADRES,start:z.start??START,koniec:z.koniec??KONIEC,pary:z.pary??KRYPTO,limit:LIMIT});
const Z=zrodlo({parametry,plan,czesc,nazwa:iv=>NAZWA[iv],swieca:w=>({t:w[0],o:+w[1],h:+w[2],l:+w[3],c:+w[4],v:+w[5]}),przerwa:250});
module.exports={ADRES,plan,adres,sprawdzOdpowiedz,Stop,...Z};
if(require.main===module)polecenia(Z,"pobieranie_krypto",()=>({}),process.argv.slice(2)).catch(e=>{console.error("Przerwano. "+e.message);process.exit(1)});
