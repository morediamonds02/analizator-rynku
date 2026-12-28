"use strict";
/* Interfejs: widok, wykres, zakładki, przyciski */
const num=x=>nf(x,x>=1000?2:x>=20?3:x>=.5?4:5,x>=1000?2:x>=20?3:5);
const sg=x=>(x>0?"+":"")+usd(x),cls=x=>x>0?"up":x<0?"down":"dim";
const dt=t=>new Date(t).toLocaleString("pl-PL",{dateStyle:"short",timeStyle:"short"});
const word=s=>s>0?["▲ Przewaga kupna","up"]:s<0?["▼ Przewaga sprzedaży","down"]:["● Brak wyraźnego sygnału","dim"];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const kv=(a,b,c)=>{const e=el("div","kv");e.append(el("span","dim",a),el("span",c||"",b));return e};
const size=o=>o.lots?nf(o.lots,2)+" lota":nf(o.u,0,6)+" "+o.p.split("/")[0];
const val=o=>pnl(o,o.px||o.e),freeCash=()=>Math.max(0,acc.bal+Math.min(0,acc.pos.reduce((a,o)=>a+val(o),0))-acc.pos.reduce((a,o)=>a+o.m,0));
const fill=x=>"Poziom zlecenia "+num(x.lvl)+", przyjęta cena "+num(x.x)+" (symulacja)"+(x.det-x.t>18e4?". Wykryto "+dt(x.det):"")+(x.iv&&x.iv!=="1min"?". Policzone ze świecy "+({"15min":"M15","4h":"H4"}[x.iv])+", więc mniej dokładnie":"")+".";
let sigPos="";
function account(force){const eq=acc.bal+acc.pos.reduce((a,o)=>a+val(o),0),d=eq-acc.start,h=acc.hist;
  $("eq").textContent=usd(eq);$("eqd").textContent=sg(d)+" ("+(d>0?"+":"")+nf(100*d/acc.start,2)+"%) od startu";$("eqd").className=cls(d);
  $("free").textContent=usd(freeCash());$("cnt").textContent=h.length;
  $("wr").textContent=h.length?h.filter(x=>x.r>0).length+" z "+h.length:"–";$("avg").textContent=h.length?sg(h.reduce((a,x)=>a+x.r,0)/h.length):"–";
  const key=acc.pos.map(o=>o.id).join()+"|"+h.length;
  if(force||key!==sigPos){sigPos=key;
    $("poss").replaceChildren(...(acc.pos.length?acc.pos.map(o=>{const e=el("div","pos"),t=el("div","kv"),r=el("b");r.id="r"+o.id;
      t.append(el("b","",(o.side>0?"Kupno ":"Sprzedaż ")+o.p),r);const now=kv("Kurs teraz","");now.lastChild.id="n"+o.id;
      const b=el("button","sec","Zamknij pozycję");b.onclick=()=>closeIt(o,b);
      e.append(t,kv("Wkład × dźwignia",usd(o.m)+" × "+o.lev),...(o.u>0&&o.risk>0?[kv("Wielkość",size(o)),kv("Planowana strata przy stop lossie",usd(o.risk))]:[]),kv("Kurs wejścia",num(o.e)),now,kv("Stop loss",o.sl?num(o.sl):"brak"),kv("Take profit",o.tp?num(o.tp):"brak"),kv("Strata połowy wkładu przy",num(liqMid(o))),b);return e}):[el("p","dim","Brak. Otwórz pierwszą transakcję w zakładce Analiza.")]));
    $("hist").replaceChildren(...(h.length?h.slice(0,50).map(x=>{const e=el("div","pos");e.append(kv((x.side>0?"Kupno ":"Sprzedaż ")+x.p,sg(x.r),cls(x.r)),el("div","small",dt(x.t)+" · "+x.why+" · "+usd(x.m)+" × "+x.lev),...(x.lvl?[el("div","small",fill(x))]:[]));return e}):[el("p","dim","Tu pojawią się zamknięte transakcje.")]))}
  acc.pos.forEach(o=>{const r=$("r"+o.id),v=val(o);if(r){r.textContent=sg(v);r.className=cls(v);$("n"+o.id).textContent=num(o.px||o.e)}})}
function risk(){setBtn();if(!last){$("risk").textContent="";$("stake").value="";return}
  const sd=side(last.s),z=planFor(sd||1,last.price);$("stake").value=z.ok?z.m.toFixed(2):"";
  $("risk").textContent=z.ok?"Wielkość: "+size({p:last.p,lots:z.lots,u:z.units})+" ("+usd(z.N)+"). Planowana strata przy stop lossie: ok. "+usd(z.risk)+" z kosztami, limit planu "+usd(z.limit)+". Przy luce lub poślizgu może być większa."+(isFx(last.p)?" Stop loss "+nf(z.pips,1)+" pipsa + spread "+nf(z.spread,1)+". Pips dla 0,01 lota: "+nf(z.pip,3)+" USD.":""):"Transakcja demo zablokowana: "+z.short+". "+z.why+" Sygnał powyżej nie zależy od wielkości konta.";
}
function levs(){const p=$("pair").value,mx=isFx(p)?FX[p][2]:2,old=+$("lev").value||1;$("lev").replaceChildren(...[1,2,5,10,20,30].filter(x=>x<=mx).map(x=>new Option("× "+x,x)));$("lev").value=isFx(p)?(old>=10&&old<=mx?old:20):(old<=mx?old:1); // na Forex 0,01 lota mieści się w 110 USD dopiero przy większej dźwigni
  $("scan").textContent=isFx(p)?"Skanuj Forex":"Skanuj krypto"}
function head(){$("price").textContent=last.p+"  "+num(last.price)+"  ·  punkty "+(last.s>0?"+":"")+last.s+" z 5"}
async function load(p,tf){const all=await candles(p,tf,0,1000);const b=all.filter(x=>x.t+MS[tf]<=Date.now());
  if(b.length<WARM+20)throw Error("Za mało historii "+p+" do analizy.");return{b,price:all.at(-1).c}}
function show(p,tf,d){const k=calc(d.b),i=d.b.length-1,P=parts(k,i),s=score(k,i),w=word(side(s)),end=d.b[i].t+MS[tf];
  last={p,tf,b:d.b,k,s,price:d.price,atr:k.atr[i]};
  $("sig").textContent=w[0];$("sig").className="sig "+w[1];head();
  $("when").textContent="Ostatnia zamknięta świeca: "+dt(end)+" · źródło: "+(isFx(p)?"Twelve Data":"Binance");
  $("warn").textContent=isFx(p)&&!fxOpen(Date.now())?"Rynek Forex jest zamknięty. Widzisz ostatnie kursy sprzed zamknięcia.":Date.now()-end>Math.max(3*MS[tf],36e5)&&tf!=="1day"?"Te dane nie są świeże.":"";
  $("why").replaceChildren(...P.map(([v,t])=>{const li=el("li");li.append(el("b",v>0?"up":v<0?"down":"dim",v>0?"+1":v<0?"−1":"0"),el("span","",t));return li}));
  $("atr").textContent="Typowy ruch jednej świecy to ok. "+(isFx(p)?nf(k.atr[i]/FX[p][0],0)+" pipsów":nf(100*k.atr[i]/d.price,2)+"% ceny")+". Bliższy stop loss łatwo zamknie zwykły szum.";
  const r=backtest(d.b,k,p);
  const box=$("test");box.replaceChildren();if(!r.n)box.textContent="Za mało sygnałów w tym okresie.";else{
    const q=el("p");q.style.marginTop=0;q.append("Trafione: ",el("b","",r.win+" z "+r.n)," ("+Math.round(100*r.win/r.n)+"%). Średni wynik: ",el("b",cls(r.avg),(r.avg>0?"+":"")+nf(r.avg,3)+"%")," na sygnał, bez dźwigni.");
    box.append(q,el("p","small","Wejście po sygnale, wyjście po "+HOLD+" świecach, po odjęciu kosztów. "+(r.n<30?"To mała próba, więc wynik może być przypadkiem. ":"")+"Przeszłość nie gwarantuje przyszłości."))}
  if(cur==="A")draw(d.b,k);risk()}
function draw(b,k){const cv=$("chart"),W=cv.clientWidth,H=cv.clientHeight,R=devicePixelRatio||1;cv.width=W*R;cv.height=H*R;
  const g=cv.getContext("2d");g.scale(R,R);const n=Math.min(70,b.length),s=b.length-n,v=b.slice(s),right=56;
  let hi=Math.max(...v.map(x=>x.h)),lo=Math.min(...v.map(x=>x.l));
  for(let i=s;i<b.length;i++){hi=Math.max(hi,k.e20[i],k.e50[i]);lo=Math.min(lo,k.e20[i],k.e50[i])}
  const y=p=>12+(hi-p)/(hi-lo||1)*(H-24),step=(W-right)/n,x=i=>(i+.5)*step;
  g.font="11px system-ui";g.textBaseline="middle";
  for(let j=0;j<5;j++){const p=lo+(hi-lo)*j/4;g.strokeStyle="#2c3847";g.beginPath();g.moveTo(0,y(p));g.lineTo(W-right,y(p));g.stroke();g.fillStyle="#9dabbb";g.fillText(nf(p,hi>=1000?0:hi>20?2:hi>.5?4:5),W-right+6,y(p))}
  v.forEach((c,i)=>{g.strokeStyle=g.fillStyle=c.c>=c.o?"#3ecf9a":"#ff8066";g.beginPath();g.moveTo(x(i),y(c.h));g.lineTo(x(i),y(c.l));g.stroke();
    const t=y(Math.max(c.o,c.c));g.fillRect(x(i)-step*.33,t,step*.66,Math.max(1,y(Math.min(c.o,c.c))-t))});
  [["e20","#f2c14e"],["e50","#7db7ff"]].forEach(([e,col])=>{g.strokeStyle=col;g.lineWidth=1.8;g.beginPath();for(let i=0;i<n;i++)g.lineTo(x(i),y(k[e][s+i]));g.stroke()})}


function empty(msg){last=null;$("warn").textContent=msg;$("sig").textContent="Brak danych";$("sig").className="sig dim";["price","when","atr","risk","test"].forEach(i=>$(i).textContent="");$("why").replaceChildren();const c=$("chart");c.width=c.width;risk()}
const both=()=>{run();if(cur==="P")fore()};
let runAt=0;
async function run(){const my=++token,p=$("pair").value,tf=$("tf").value;runAt=Date.now();$("status").textContent="Pobieram kursy…";if(last&&(last.p!==p||last.tf!==tf))empty("");
  try{const d=await load(p,tf);if(my!==token)return;show(p,tf,d);$("status").textContent="Pobrano "+new Date().toLocaleTimeString("pl-PL")+". Analiza odświeża się co 5 min."}
  catch(e){if(my!==token)return;empty(e.message);$("status").textContent=""}}
async function scan(){if(scanning)return;scanning=true;$("scan").disabled=true;$("scanBox").hidden=false;$("scanT").replaceChildren();const tf=$("tf").value,list=isFx($("pair").value)?Object.keys(FX):CR;
  for(const p of list){const tr=$("scanT").insertRow();tr.insertCell().textContent=p;const a=tr.insertCell(),z=tr.insertCell();a.textContent="…";
    try{const d=await load(p,tf),k=calc(d.b),s=score(k,d.b.length-1),w=word(side(s));a.textContent=w[0];a.className=w[1];z.textContent=(s>0?"+":"")+s}
    catch(e){a.textContent=e.message;a.className="dim";z.textContent="–";if(/imit|klucz|połączenia|ogranicza/.test(e.message))break}}
  scanning=false;$("scan").disabled=false;$("scanBox").scrollIntoView({behavior:"smooth"})}
let cur="A";
function tab(x){cur=x;$("market").hidden=x!=="A"&&x!=="P";$("scan").hidden=x!=="A";["A","P","D","U"].forEach(t=>{$("tab"+t).hidden=t!==x;document.querySelector("[data-tab="+t+"]").setAttribute("aria-pressed",t===x)});scrollTo(0,0);if(x==="A"&&last)draw(last.b,last.k);if(x==="P")fore();if(x==="U")$("bold").textContent=copyInfo();keyInfo()}
const keyInfo=()=>{$("kst").textContent=keyMoved?"✓ Klucz działa do zamknięcia strony. Usunąłem jego starą kopię z przeglądarki, więc zapisz go w menedżerze haseł.":getKey()?"✓ Klucz działa do zamknięcia strony.":"Brak klucza. Forex jest wyłączony.";$("kst").className=getKey()?"up":"dim"};
let fTok=0,fCache={};
async function fore(){const my=++fTok,p=$("pair").value,tf=$("tf").value,key=p+tf;
  const clear=(t,d)=>{$("fsig").textContent=t;$("fsig").className="sig dim";$("fp").textContent=d;["fw","fnote"].forEach(i=>$(i).textContent="");$("frange").replaceChildren();$("ftest").replaceChildren()};
  let r=fCache[key];
  if(!r||Date.now()>=r.end+2*MS[tf]&&Date.now()-r.at>3e5){clear("Uczę się…","Pobieram kilka tysięcy świec i sprawdzam model.");
    try{const b=await longHist(p,tf);if(my!==fTok)return;if(b.length<1500)throw Error("Za mało historii tego rynku. Wybierz krótszą świecę.");
      await new Promise(q=>setTimeout(q,30));r=forecast(b,p);r.at=Date.now();fCache[key]=r}
    catch(e){if(my===fTok)clear("Brak danych",e.message);return}}
  if(my!==fTok)return;
  const up=Math.round(100*r.pr),dur={"15min":"3 godziny","1h":"12 godzin","4h":"2 dni","1day":"12 dni"}[tf]+(isFx(p)?" handlu":"");
  $("fsig").textContent=r.side>0?"▲ Lekka przewaga wzrostu":r.side<0?"▼ Lekka przewaga spadku":"● Brak wiarygodnej prognozy";$("fsig").className="sig "+(r.side>0?"up":r.side<0?"down":"dim");
  $("fp").textContent=r.side?"Szansa wzrostu "+up+"%, spadku "+(100-up)+"%. To nadal niepewne.":r.ok?"Model zdał sprawdzian, ale teraz nie widzi wyraźnego kierunku ("+up+"% na wzrost).":"Model nie zdał sprawdzianu, więc nie podaję kierunku. Jego niepotwierdzony wynik to "+up+"% na wzrost.";
  $("fw").textContent=p+", najbliższe 12 świec, czyli ok. "+dur+". Liczone od "+dt(r.end+MS[tf])+".";
  $("frange").replaceChildren(kv("Górna granica",num(r.c*(1+r.w))),kv("Cena przy liczeniu",num(r.c)),kv("Dolna granica",num(r.c*(1-r.w))),
    el("p","small","Cel: cena za 12 świec trafia w ten zakres 9 na 10 razy. W sprawdzianie trafiała w "+Math.round(100*r.cov)+"% z "+r.cn+" prób. Po drodze może wyjść poza zakres."));
  const li=(ok,t)=>{const e=el("li");e.append(el("b",ok?"up":"down",ok?"✓":"✗"),el("span","",t));return e};
  $("ftest").replaceChildren(li(r.pass[0],"Prób z wyraźnym kierunkiem: "+r.N+" (potrzeba co najmniej "+MINN+")"),
    li(r.pass[1],r.N?"Trafność: "+Math.round(100*r.hr)+"% ("+r.win+" z "+r.N+"). Musi być wyraźnie lepsza niż rzut monetą":"Trafność: brak prób"),
    li(r.pass[2],r.N?"Średni wynik po kosztach: "+(r.avg>0?"+":"")+nf(r.avg,2)+"%. Musi być wyraźnie powyżej zera":"Wynik po kosztach: brak prób"));
  $("fnote").textContent="Nauka i test na "+nf(r.total,0)+" świecach. „Wyraźnie” znaczy, że przypadek jest mało prawdopodobny (poziom 99%)."}
/* ---------- start ---------- */
[["Krypto",CR],["Forex",Object.keys(FX)]].forEach(([n,l])=>{const g=document.createElement("optgroup");g.label=n;g.append(...l.map(p=>new Option(p,p)));$("pair").append(g)});
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>tab(b.dataset.tab));
$("go").onclick=both;$("scan").onclick=scan;$("tf").onchange=both;$("pair").onchange=()=>{levs();say("");both()};
["lev","sl","tp"].forEach(i=>$(i).oninput=risk);
$("buy").onclick=()=>open(1);$("sell").onclick=()=>open(-1);
$("save").onclick=()=>{const k=$("key").value.trim();if(!k)return;memKey=k;keyMoved=false;$("key").value="";fxNext=0;keyInfo();if(isFx($("pair").value))run()};
$("del").onclick=()=>{memKey="";keyMoved=false;store.set("td_key",null);keyInfo()};
$("reset").onclick=()=>{const c=+$("cap").value;if(!(c>=10))return alert("Wpisz co najmniej 10 USD.");if(!confirm("Usunąć pozycje i historię demo?"))return;if(!swap(blank(c),"przed_resetem"))return alert("Nie udało się zapisać kopii, więc niczego nie usunąłem.");tab("D")};
$("exp").onclick=()=>{const t=exportDemo();try{parseDemo(t)}catch(e){$("bmsg").textContent="Uwaga: "+e.message}
  const u=URL.createObjectURL(new Blob([t],{type:"application/json"})),a=el("a");a.href=u;a.download="demo-kopia-"+new Date().toISOString().slice(0,10)+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);$("bmsg").textContent="Kopia: "+about(acc)+". Znajdziesz ją w folderze Pobrane. Aby sprawdzić plik, wybierz Wczytaj kopię, a potem Anuluj."};
$("imp").onclick=()=>$("impf").click();
const ask=(a,done)=>{if(!confirm("Kopia jest poprawna: "+about(a)+". Zastąpić nią obecne konto demo? Anuluj niczego nie zmienia."))return "Kopia jest poprawna. Niczego nie zmieniłem.";return swap(a,"przed_wczytaniem")?done:"Nie udało się zabezpieczyć obecnego konta, więc niczego nie zmieniłem."};
$("impf").onchange=async()=>{const f=$("impf").files[0];if(!f)return;try{$("bmsg").textContent=ask(parseDemo(await f.text()),"Kopia wczytana.")}catch(e){$("bmsg").textContent=e.message}$("impf").value=""};
$("old").onclick=()=>{try{$("bmsg").textContent=ask(upgrade(checkAccount(JSON.parse(store.get(COPY+"v1")))),"Przywrócono konto sprzed aktualizacji.")}catch(e){$("bmsg").textContent=e.message}};
addEventListener("resize",()=>last&&!$("tabA").hidden&&draw(last.b,last.k));
addEventListener("storage",e=>{if(e.key==="rynek_demo"){acc=read();account(true)}});
document.addEventListener("visibilitychange",()=>{if(!document.hidden){poll();if(Date.now()-runAt>3e5)run()}});
// kurs krypto na ekranie co 5 s, niezależnie od reszty programu
let ticking=false;
async function tick(){if(ticking||document.hidden)return;ticking=true;
  try{if(!isFx($("pair").value)){await cryptoPrices();if(last&&!isFx(last.p)&&px[last.p]){last.price=px[last.p].v;head()}}}catch(e){}
  ticking=false}
setInterval(tick,5000);
levs();tab("A");account(true);run();poll();
setInterval(poll,5000);setInterval(()=>{if(!document.hidden&&Date.now()-runAt>3e5)both()},15e3);
