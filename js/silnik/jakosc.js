"use strict";
/* Silnik: kontrola jakości świec i składanie wyższych interwałów */
(AF=>{
const {isFx,fxOpen,MS}=AF;
// Zwraca poprawne, zamknięte świece i listę problemów. Świec nie dorabia ani nie poprawia.
function kontrola(rynek,iv,surowe,teraz){
  const ms=MS[iv],czynny=t=>!isFx(rynek)||fxOpen(t),licz={zle:0,krzywyCzas:0,przyszle:0,niezamkniete:0,pozaSesja:0,duplikaty:0,sprzeczne:0,nieposortowane:0,skoki:0,zastoje:0,brakujace:0,najdluzszaLuka:0,przyZamknieciu:0};
  const m=new Map();let pop=-Infinity;
  for(const x of surowe){
    if(!x||![x.t,x.o,x.h,x.l,x.c].every(v=>typeof v==="number"&&isFinite(v))||x.l<=0||x.h<Math.max(x.o,x.c)||x.l>Math.min(x.o,x.c)||x.v!==undefined&&!(x.v>=0)){licz.zle++;continue}
    if(x.t%ms){licz.krzywyCzas++;continue}
    if(x.t>teraz){licz.przyszle++;continue}
    if(x.t+ms>teraz){licz.niezamkniete++;continue}
    if(ms<MS["4h"]&&!czynny(x.t)){licz.pozaSesja++;continue}
    if(x.t<pop)licz.nieposortowane++;pop=x.t;
    const y=m.get(x.t);if(y){if(y.o===x.o&&y.h===x.h&&y.l===x.l&&y.c===x.c)licz.duplikaty++;else{licz.sprzeczne++;y.sprzeczna=true}continue}
    m.set(x.t,{...x})}
  const swiece=[...m.values()].filter(x=>!x.sprzeczna).sort((a,b)=>a.t-b.t),luki=[];
  swiece.forEach(x=>delete x.sprzeczna);
  // luka: brakujące świece w czasie, gdy rynek działał
  for(let i=1;i<swiece.length;i++){let n=0,zam=false;if(swiece[i].t-swiece[i-1].t>ms)for(let t=swiece[i-1].t+ms;t<swiece[i].t;t+=ms)czynny(t)?n++:zam=true;
    if(n&&zam&&n*ms<=4*MS["1h"]){licz.przyZamknieciu+=n;continue} // dostawca zamyka Forex do 4 h przed weekendem lub otwiera później
    if(n){luki.push({od:swiece[i-1].t+ms,ile:n});licz.brakujace+=n;licz.najdluzszaLuka=Math.max(licz.najdluzszaLuka,n)}}
  // skok: świeca ponad 20 razy większa niż mediana z 50 poprzednich; zastój: 6 i więcej identycznych świec
  let stoi=0;for(let i=1;i<swiece.length;i++){const a=swiece[i],b=swiece[i-1];
    if(i>=50){const z=swiece.slice(i-50,i).map(x=>x.h-x.l).sort((p,q)=>p-q)[25];if(z>0&&Math.max(a.h,b.c)-Math.min(a.l,b.c)>20*z)licz.skoki++}
    stoi=a.o===b.o&&a.h===b.h&&a.l===b.l&&a.c===b.c?stoi+1:0;if(stoi===5)licz.zastoje++}
  let wiek=null;if(swiece.length){wiek=0;for(let t=swiece.at(-1).t+ms;t+ms<=teraz&&wiek<1000;t+=ms)if(czynny(t))wiek++}
  const swiezaLuka=luki.some(l=>l.od>=(swiece.at(-60)||swiece[0]).t),problemy=[];
  if(!swiece.length)problemy.push("brak świec");else{if(wiek>1)problemy.push("dane nieaktualne: brakuje "+wiek+" ostatnich świec");if(swiezaLuka)problemy.push("luka w ostatnich 60 świecach")}
  if(licz.sprzeczne)problemy.push("sprzeczne wersje tej samej świecy");if(licz.zle)problemy.push("błędne ceny");if(licz.przyszle)problemy.push("świece z przyszłości");if(licz.zastoje)problemy.push("kurs stoi w miejscu");
  return{ok:!problemy.length,problemy,licz,luki,wiek,swiece}}
// Składa np. M15 z M5. Niepełnej świecy nie tworzy, chyba że brakujący czas to zamknięty rynek Forex.
function zloz(rynek,swiece,zIv,naIv){const a=MS[zIv],b=MS[naIv],out=[];if(b%a||b<=a)throw Error("Nie da się złożyć "+naIv+" z "+zIv);
  for(let i=0;i<swiece.length;){const t=Math.floor(swiece[i].t/b)*b;let j=i;while(j<swiece.length&&swiece[j].t<t+b)j++;const g=swiece.slice(i,j),jest=new Set(g.map(x=>x.t));let pelna=true;
    for(let u=t;u<t+b;u+=a)if(!jest.has(u)&&(!isFx(rynek)||fxOpen(u))){pelna=false;break}
    if(pelna)out.push({t,o:g[0].o,h:Math.max(...g.map(x=>x.h)),l:Math.min(...g.map(x=>x.l)),c:g.at(-1).c,...(g[0].v===undefined?{}:{v:g.reduce((s,x)=>s+x.v,0)})});i=j}
  return out}
Object.assign(AF,{kontrola,zloz});
})(globalThis.AF=globalThis.AF||{});
