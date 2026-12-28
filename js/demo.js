"use strict";
/* Konto demo: zapis, kopie, pozycje, stop loss, limity ryzyka */
const equity=()=>acc.bal+acc.pos.reduce((a,o)=>a+val(o),0);
const riskLimit=()=>RISK.pct*Math.max(0,Math.min(RISK.cap,equity()));
const usedMargin=()=>acc.pos.reduce((a,o)=>a+(o.u?o.m:0),0);
// wielkość pozycji liczy silnik; tu dochodzi stan konta
const sizing=(p,sd,mid,dist,lev,limit=riskLimit(),room=RISK.cap-usedMargin())=>AF.sizing(p,sd,mid,dist,lev,limit,room);
const stopDist=()=>last?+$("sl").value*last.atr:0;
const planFor=(side,mid)=>sizing(last.p,side,mid,stopDist(),+$("lev").value);
const blank=c=>({w:2,start:c,bal:c,pos:[],hist:[],id:1});
function read(){try{const a=JSON.parse(store.get("rynek_demo"));if(a&&isFinite(a.bal)&&Array.isArray(a.pos)&&Array.isArray(a.hist))return a}catch(e){}if(!keepCopy("uszkodzone"))frozen=true;return blank(10000)}
// Kopia to dokładny zapis starego konta. Wynik true tylko wtedy, gdy po ponownym odczytaniu jest identyczna.
const DEMO="rynek_demo",COPY="rynek_demo_kopia_";
function keepCopy(name,raw=store.get(DEMO)){return !raw||store.set(COPY+name,raw)&&store.get(COPY+name)===raw}
// Przed pierwszą zmianą: konto bez znacznika w:2 pochodzi ze starej wersji. Istniejącej kopii nie nadpisuje.
function backupOld(){const raw=store.get(DEMO);if(!raw)return true;let w;try{w=JSON.parse(raw).w}catch(e){}
  if(w===2)return true;const old=store.get(COPY+"v1");return old===raw||keepCopy(old?"v1_"+Date.now():"v1",raw)}
// Bez sprawdzonej kopii program niczego nie zapisuje, więc stare dane zostają nietknięte.
let frozen=!backupOld();
dropOldKey();
let acc=read(),saved=true;acc.w=2;
// pozycje ze starej wersji: sprawdź SL/TP jeszcze raz od otwarcia, bo tamta mogła pominąć świece
const upgrade=a=>{a.w=2;a.pos.forEach(o=>{if(!o.v){o.chk=first(o);o.v=2}});return a};
upgrade(acc);
function exportDemo(){return JSON.stringify({format:"analizator-rynku-demo",wersja:1,data:new Date().toISOString(),konto:acc,kopiaV1:JSON.parse(store.get(COPY+"v1")||"null")},null,1)}
function parseDemo(txt){let j;try{j=JSON.parse(txt)}catch(e){throw Error("To nie jest plik kopii demo.")}
  return upgrade(checkAccount(j&&j.format==="analizator-rynku-demo"&&j.konto))}
// pełne sprawdzenie, czy z zapisu da się odtworzyć konto
function checkAccount(a){const n=(...x)=>x.every(v=>typeof v==="number"&&isFinite(v)),known=p=>isFx(p)||CR.includes(p);
  if(!a||!n(a.start,a.bal,a.id)||a.start<=0||a.bal<0||!Array.isArray(a.pos)||!Array.isArray(a.hist))throw Error("To nie jest poprawna kopia demo.");
  if(!a.pos.every(o=>o&&known(o.p)&&Math.abs(o.side)===1&&n(o.id,o.m,o.lev,o.e,o.px,o.sl,o.tp,o.t,o.chk)&&[o.u,o.lots,o.risk].every(x=>x===undefined||n(x))&&o.m>0&&o.lev>0&&o.e>0)||new Set(a.pos.map(o=>o.id)).size!==a.pos.length||
     !a.hist.every(x=>x&&known(x.p)&&Math.abs(x.side)===1&&n(x.m,x.lev,x.r,x.t)&&typeof x.why==="string"))throw Error("Kopia demo jest uszkodzona. Niczego nie zmieniłem.");
  return a}
const about=a=>"zamkniętych "+a.hist.length+", otwartych "+a.pos.length+", saldo "+usd(a.bal);
function copyInfo(){const raw=store.get(COPY+"v1");$("old").hidden=!raw;
  if(frozen)return "✗ Nie udało się zapisać kopii starego konta. Program niczego w nim nie zmienia ani nie zapisuje. Zwolnij miejsce w telefonie i odśwież stronę.";
  if(!raw)return "Nie znalazłem konta ze starej wersji w tej przeglądarce.";
  try{return "✓ Kopia sprzed aktualizacji jest zapisana i sprawdzona, da się ją odtworzyć: "+about(checkAccount(JSON.parse(raw)))+"."}catch(e){return "Kopia sprzed aktualizacji jest zapisana bez zmian, ale nie przeszła sprawdzenia. Nie czyść danych przeglądarki i daj znać."}}
// podmiana konta zawsze po sprawdzonej kopii obecnego
function swap(a,name){if(frozen||!keepCopy(name))return false;acc=a;persist();account(true);risk();return true}
function persist(){if(frozen){$("dmsg").textContent="Zapis konta jest wstrzymany, bo nie powstała kopia starej historii. Szczegóły w Ustawieniach.";saved=false;return}
  saved=store.set("rynek_demo",JSON.stringify(acc));if(!saved)$("dmsg").textContent="Ta przeglądarka nie pozwala zapisać konta. Po zamknięciu strony demo zniknie."}
function shut(o,mid,why,t,lvl,iv){ // lvl: poziom zlecenia, x: cena przyjęta w symulacji (ze spreadem), t: czas świecy, det: chwila wykrycia
  const r=Math.max(pnl(o,mid),-acc.bal);acc.bal+=r;acc.pos=acc.pos.filter(x=>x!==o);
  acc.hist.unshift({p:o.p,side:o.side,lev:o.lev,m:o.m,r,why,t,t0:o.t,e:o.e,x:mid-o.side*half(o.p,mid),lvl,iv,det:Date.now(),sl:o.sl,tp:o.tp,u:o.u,lots:o.lots,risk:o.risk});persist()}
// sprawdza świecę: najpierw gorszy poziom
function hit(o,c){const s=o.side,lq=liqMid(o),useSl=o.sl&&s*(o.sl-lq)>0,stop=useSl?o.sl:lq;
  const bad=s>0?c.l:c.h,good=s>0?c.h:c.l;
  if(s*(bad-stop)<=0){shut(o,s*(c.o-stop)<0?c.o:stop,useSl?"stop loss":"strata połowy wkładu",c.t,stop,c.iv);return true}
  if(o.tp&&s*(good-o.tp)>=0){shut(o,o.tp,"take profit",c.t,o.tp,c.iv);return true}return false}
// Sprawdza świece od ostatniej OTRZYMANEJ, a nie od bieżącej godziny: spóźnione dane nie mogą ukryć stop lossa.
// Cofa się też o 10 minut, bo dostawca może dosłać lub poprawić brakującą świecę.
const LOOK=10*6e4;
function first(o){return Math.ceil(o.t/6e4)*6e4} // pierwsza pełna minuta po otwarciu
async function catchUp(o){const n=isFx(o.p)?5000:1000,t0=first(o),from=Math.max(t0,o.chk-LOOK);let cur=from,seen=0;
  for(const iv of["1min","15min","4h"]){if(iv!=="1min")cur=Math.floor(cur/MS[iv])*MS[iv];
    const cs=(await candles(o.p,iv,cur,n)).filter(c=>c.t>=cur&&c.t>=t0);
    if(!acc.pos.includes(o))return;
    for(const c of cs)if(hit(o,{...c,iv}))return;
    if(cs.length){o.px=cs.at(-1).c;cur=seen=cs.at(-1).t}
    else if(!isFx(o.p))break;
    if(isFx(o.p)&&Date.now()-from<n*MS[iv]||Date.now()-cur<=2*MS[iv])break}
  if(seen>o.chk)o.chk=seen;o.at=Date.now();persist()}
const lateMin=o=>isFx(o.p)&&fxOpen(Date.now())?Math.floor((Date.now()-Math.max(o.chk,first(o)))/6e4):0;
let fxNext=0;
async function poll(){if(polling||document.hidden)return;polling=true;
  try{const sel=$("pair").value;
    if(!isFx(sel)||acc.pos.some(o=>!isFx(o.p))){await cryptoPrices();
      for(const o of acc.pos.filter(o=>!isFx(o.p))){
        if(Date.now()-o.chk>9e4)await catchUp(o);
        if(!acc.pos.includes(o))continue;
        const v=px[o.p].v;o.px=v;hit(o,{t:Date.now(),o:v,h:v,l:v,c:v})}
      persist()}
    const f=acc.pos.filter(o=>isFx(o.p));
    if(f.length&&getKey()&&Date.now()>fxNext&&(fxOpen(Date.now())||f.some(o=>!o.at||fxOpen(o.at-9e5)))){fxNext=Date.now()+12e4;for(const o of f)await catchUp(o)}
    if(last&&px[last.p]&&!isFx(last.p)){last.price=px[last.p].v;head()}
    const fl=acc.pos.filter(o=>isFx(o.p)),late=Math.max(0,...fl.map(lateMin));
    if(saved)$("dmsg").textContent=fl.length&&!getKey()?"Wklej klucz w Ustawieniach. Bez niego program nie sprawdza stop lossów na Forex.":late>5?"Kursy Forex są spóźnione o "+late+" min. Stop loss sprawdzę, gdy dotrą.":""}
  catch(e){$("dmsg").textContent=e.message+" Wartość konta może być nieaktualna."}
  polling=false;account();risk()}
async function open(side){if(ordering)return;const d=last,lev=+$("lev").value;
  if(!d||d.p!==$("pair").value)return say("Najpierw poczekaj na analizę tego rynku.");
  const s=+$("sl").value,t=+$("tp").value;ordering=true;setBtn();
  try{const v=await fresh(d.p),z=sizing(d.p,side,v,s*d.atr,lev); // liczone jeszcze raz na świeżym kursie
    if(!z.ok)throw Error("Transakcja demo zablokowana: "+z.short+". "+z.why);
    const m=z.m;if(m>freeCash())throw Error("Za mało wolnych środków. Masz "+usd(freeCash())+".");
    const o={id:acc.id++,p:d.p,side,m,lev,e:v+side*half(d.p,v),px:v,sl:s?v-side*s*d.atr:0,tp:t?v+side*t*d.atr:0,t:Date.now(),chk:Math.ceil(Date.now()/6e4)*6e4,v:2,u:z.units,lots:z.lots,risk:z.risk};
    if(o.sl<0)o.sl=0;if(o.tp<0)o.tp=0;
    acc.pos.push(o);persist();account();say((side>0?"Kupiono ":"Sprzedano ")+d.p+" po "+num(o.e)+", "+size(o)+". Pozycja jest w zakładce Demo.")}
  catch(e){say(e.message)}ordering=false;setBtn()}
async function closeIt(o,b){b.disabled=true;try{if(Date.now()>=first(o))await catchUp(o);if(!acc.pos.includes(o)){$("dmsg").textContent="Ta pozycja zamknęła się wcześniej na stop lossie, take proficie lub po stracie połowy wkładu.";return account(true)}
  const v=await fresh(o.p);if(acc.pos.includes(o))shut(o,v,"zamknięta ręcznie",Date.now());$("dmsg").textContent=""}catch(e){$("dmsg").textContent=e.message}account(true)}
const say=t=>{$("omsg").textContent=t};
const setBtn=()=>{[["buy",1],["sell",-1]].forEach(([i,s])=>$(i).disabled=ordering||!last||!planFor(s,last.price).ok)};
