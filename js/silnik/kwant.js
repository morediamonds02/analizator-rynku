"use strict";
/* Silnik ilościowy: ADX, momentum, struktura, poziomy, reżim. Wartość dla świecy i korzysta tylko ze świec 0..i. */
(AF=>{
const {MS,calc,score,side,isFx,kontrola,zloz,zakres4h}=AF;
const P={adx:14,mom:12,pivot:3,pamiec:150,klaster:.5,dotkniecia:2,trend:25,brakTrendu:20,okno:200,duza:2,mala:.5,wol:96};
// ADX Wildera; pierwsze pełne wartości po 2*n świecach, wcześniej null
function adx(b,n=P.adx){const a=Array(b.length).fill(null),pdi=a.slice(),mdi=a.slice();let tr=0,pl=0,mi=0,s=0,v=0;
  for(let i=1;i<b.length;i++){const x=b[i],y=b[i-1],up=x.h-y.h,dn=y.l-x.l,p=up>dn&&up>0?up:0,m=dn>up&&dn>0?dn:0,t=Math.max(x.h-x.l,Math.abs(x.h-y.c),Math.abs(x.l-y.c));
    if(i<=n){tr+=t;pl+=p;mi+=m;if(i<n)continue}else{tr+=t-tr/n;pl+=p-pl/n;mi+=m-mi/n}
    pdi[i]=tr?100*pl/tr:0;mdi[i]=tr?100*mi/tr:0;const z=pdi[i]+mdi[i],dx=z?100*Math.abs(pdi[i]-mdi[i])/z:0;
    if(i<2*n){s+=dx;if(i===2*n-1){v=s/n;a[i]=v}}else{v=(v*(n-1)+dx)/n;a[i]=v}}
  return{adx:a,pdi,mdi}}
// Szczyt lub dołek w świecy i znany jest dopiero po k następnych świecach (pole znane)
function pivoty(b,k=P.pivot){const o=[];for(let i=k;i+k<b.length;i++){let g=true,d=true;for(let j=1;j<=k;j++){if(b[i].h<=b[i-j].h||b[i].h<b[i+j].h)g=false;if(b[i].l>=b[i-j].l||b[i].l>b[i+j].l)d=false}
    if(g)o.push({i,znane:i+k,typ:1,p:b[i].h});if(d)o.push({i,znane:i+k,typ:-1,p:b[i].l})}return o}
function przygotuj(b,iv){const k=calc(b),x=adx(b),piv=pivoty(b),ost=Array(b.length).fill(-1);let j=0;for(let i=0;i<b.length;i++){while(j<piv.length&&piv[j].znane<=i)j++;ost[i]=j-1}
  return{b,iv,ms:MS[iv],k,x,piv,ost}}
// ostatnia świeca zamknięta w chwili t
function indeks(S,t){let a=0,z=S.b.length;while(a<z){const m=a+z>>1;if(S.b[m].t+S.ms<=t)a=m+1;else z=m}return a-1}
const atrOk=(S,i)=>Math.max(S.k.atr[i],S.k.c[i]*1e-6);
const momentum=(S,i,n=P.mom)=>i<n?0:(S.k.c[i]-S.k.c[i-n])/(atrOk(S,i)*Math.sqrt(n));
// 1: wyższe szczyty i dołki, -1: niższe, 0: mieszane lub za mało danych
function struktura(S,i){const g=[],d=[];for(let j=S.ost[i];j>=0&&(g.length<2||d.length<2);j--){const p=S.piv[j];if(p.typ>0){if(g.length<2)g.push(p.p)}else if(d.length<2)d.push(p.p)}
  return g.length<2||d.length<2?0:g[0]>g[1]&&d[0]>d[1]?1:g[0]<g[1]&&d[0]<d[1]?-1:0}
// Poziomy: co najmniej 2 potwierdzone zwroty w odległości do pół ATR
function poziomy(S,i){const a=atrOk(S,i),c=S.k.c[i],l=[];for(let j=S.ost[i];j>=0&&S.piv[j].i>=i-P.pamiec;j--)l.push(S.piv[j].p);l.sort((x,y)=>x-y);
  const gr=[];for(const p of l){const g=gr.at(-1);if(g&&p-g.min<=P.klaster*a){g.n++;g.s+=p}else gr.push({min:p,s:p,n:1})}
  let wsparcie=null,opor=null;for(const g of gr){if(g.n<P.dotkniecia)continue;const p=g.s/g.n;if(p<c)wsparcie={p,n:g.n};else if(!opor)opor={p,n:g.n}}
  return{wsparcie,opor}}
// Cena wyszła za znany wcześniej poziom i zamknęła się z powrotem: 1 to odrzucony spadek, -1 odrzucony wzrost
function falszyweWybicie(S,i){if(i<1)return 0;const z=poziomy(S,i-1),x=S.b[i];return z.opor&&x.h>z.opor.p&&x.c<z.opor.p?-1:z.wsparcie&&x.l<z.wsparcie.p&&x.c>z.wsparcie.p?1:0}
const mediana=a=>{const b=[...a].sort((x,y)=>x-y);return b[b.length>>1]};
function rezim(S,i){const a=S.x.adx[i];if(a===null||i<P.okno)return"za mało danych";const r=S.k.atr[i]/(mediana(S.k.atr.slice(i-P.okno,i))||Infinity);
  if(r>P.duza)return"wysoka zmienność";if(r<P.mala)return"niska aktywność";if(a<P.brakTrendu)return"konsolidacja";
  if(a>=P.trend){if(S.x.pdi[i]>S.x.mdi[i]&&S.k.e20[i]>S.k.e50[i])return"trend wzrostowy";if(S.x.pdi[i]<S.x.mdi[i]&&S.k.e20[i]<S.k.e50[i])return"trend spadkowy"}return"przejście"}
const wolumen=(S,i)=>i<P.wol||S.b[i].v===undefined?null:S.b[i].v/(mediana(S.b.slice(i-P.wol,i).map(x=>x.v))||Infinity);
function stan(S,i){const pkt=score(S.k,i);return{t:S.b[i].t,zamkniecie:S.b[i].t+S.ms,cena:S.k.c[i],atr:S.k.atr[i],punkty:pkt,kierunek:side(pkt),adx:S.x.adx[i],momentum:momentum(S,i),struktura:struktura(S,i),...poziomy(S,i),rezim:rezim(S,i),falszyweWybicie:falszyweWybicie(S,i),wolumen:wolumen(S,i)}}
// Pełna analiza w chwili "teraz". Przyjmuje surowe świece M15 i H1 (oraz M5, jeśli są). H4 składa z H1.
// Bez wiarygodnych danych nie podaje kierunku. Kierunek to nadal stary sygnał M15: żaden filtr nie zdał badania Etapu 2.
const MINIMUM={"5min":100,"15min":300,"1h":250,"4h":210},BADANIE={przyjete:["pora dnia w zakresie ceny"],tylkoOpis:["zgodność H1 i H4","ADX","momentum","struktura","poziomy","reżim","fałszywe wybicie","M5","wolumen"]};
function kwant(rynek,surowe,teraz){const problemy=[],jakosc={},S={},dodaj=(iv,sw)=>{if(sw.length<MINIMUM[iv])problemy.push(iv+": za mało świec ("+sw.length+" z "+MINIMUM[iv]+")");if(sw.length)S[iv]=przygotuj(sw,iv)};
  for(const iv of["5min","15min","1h"]){if(!surowe[iv]){if(iv!=="5min")problemy.push(iv+": brak danych");continue}const k=kontrola(rynek,iv,surowe[iv],teraz);jakosc[iv]={ok:k.ok,problemy:k.problemy,licz:k.licz,wiek:k.wiek};k.problemy.forEach(p=>problemy.push(iv+": "+p));dodaj(iv,k.swiece);if(iv==="1h")dodaj("4h",zloz(rynek,k.swiece,"1h","4h"))}
  const interwaly={};for(const iv in S)interwaly[iv]=stan(S[iv],S[iv].b.length-1);
  const m=interwaly["15min"],wiar=!problemy.length&&!!m,kier=wiar?m.kierunek:null,wyz=["1h","4h"].map(x=>interwaly[x]&&interwaly[x].kierunek);
  return{wersja:"kwant-1",rynek,teraz,wiarygodne:wiar,problemy,jakosc,kierunek:kier,zgodne:kier?wyz.filter(x=>x===kier).length:0,sprzeczne:kier?wyz.filter(x=>x===-kier).length:0,interwaly,
    zakres:wiar?zakres4h(rynek,S["15min"],S["15min"].b.length-1):{ok:false,powod:"dane niewiarygodne"},przewagaPotwierdzona:false,badanie:BADANIE}}
Object.assign(AF,{kwant,PQ:P,adx,pivoty,przygotuj,indeks,momentum,struktura,poziomy,falszyweWybicie,rezim,wolumen,stan});
})(globalThis.AF=globalThis.AF||{});
