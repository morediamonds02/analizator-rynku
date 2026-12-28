"use strict";
/* Silnik: niezmienny zapis prognozy i jej późniejsza ocena. Tu są tylko obliczenia; zapis w telefonie powstanie w Etapie 6. */
(AF=>{
const {isFx,fxOpen}=AF;
const MIN=6e4,LUKA=10,BRAKI=.1,ZAPAS=15*MIN; // dopuszczalna luka (min), udział braków, czas na dosłanie świec
const POWODY=["brak sygnału","niska jakość","Hard Veto"],STRONA={KUPUJ:1,SPRZEDAJ:-1};
const zamroz=o=>{if(o&&typeof o==="object"){Object.values(o).forEach(zamroz);Object.freeze(o)}return o};
const kanon=o=>Array.isArray(o)?"["+o.map(kanon).join()+"]":o&&typeof o==="object"?"{"+Object.keys(o).sort().map(k=>JSON.stringify(k)+":"+kanon(o[k])).join()+"}":JSON.stringify(o);
// suma kontrolna: wykrywa zmianę zapisu, nie jest podpisem kryptograficznym
function suma(o){const s=kanon(o);let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
  a=Math.imul(a^a>>>16,2246822507)^Math.imul(b^b>>>13,3266489909);b=Math.imul(b^b>>>16,2246822507)^Math.imul(a^a>>>13,3266489909);return(4294967296*(2097151&b)+(a>>>0)).toString(36)}
// Sprawdza kompletność i zwraca zamrożoną kopię. Brak poziomu to błąd: nie ma wartości domyślnych do uzupełnienia później.
function utrwalPrognoze(x){const p=JSON.parse(JSON.stringify(x)),num=(...v)=>v.every(a=>typeof a==="number"&&isFinite(a)),tak=(w,t)=>{if(!w)throw Error("Niepełna prognoza: "+t)};
  tak(p.id&&p.rynek&&p.reguly,"id, rynek lub wersja reguł");tak(num(p.t,p.cena,p.horyzont,p.koszt)&&p.cena>0&&p.horyzont>0&&p.koszt>=0,"czas, cena, horyzont lub koszt");
  tak(p.ocena===null||num(p.ocena)&&p.ocena>=0&&p.ocena<=100,"ocena jakości");tak(p.dane&&p.dane.zrodlo&&num(p.dane.ostatniaSwieca)&&p.dane.ostatniaSwieca<=p.t,"źródło i czas danych");
  tak(Array.isArray(p.agenci),"oceny agentów");tak(p.veto&&typeof p.veto.blokada==="boolean"&&Array.isArray(p.veto.powody),"Hard Veto");
  const s=STRONA[p.decyzja];
  if(s){tak(num(p.wejscie,p.uniewaznienie,p.poziomOceny)&&p.wejscie>0,"poziomy");tak(s*(p.poziomOceny-p.wejscie)>0,"poziom oceny po złej stronie");tak(s*(p.wejscie-p.uniewaznienie)>0,"unieważnienie po złej stronie");tak(!p.veto.blokada,"kierunek mimo Hard Veto")}
  else{tak(p.decyzja==="CZEKAJ","decyzja");tak(POWODY.includes(p.powod),"powód CZEKAJ");tak(p.kandydat===null||STRONA[p.kandydat],"kandydat");tak(p.powod!=="brak sygnału"||p.kandydat===null,"kandydat bez sygnału");
    tak((p.powod==="Hard Veto")===p.veto.blokada,"powód niezgodny z Hard Veto");tak(num(p.ruch,p.obrona)&&p.ruch>0&&p.obrona>0&&p.obrona<=p.ruch,"odległości do oceny CZEKAJ")}
  delete p.suma;p.suma=suma(p);return zamroz(p)}
const nienaruszona=p=>{const {suma:s,...r}=p;return s===suma(r)};
// Kompletność świec w całym horyzoncie. Zamknięty rynek Forex nie jest brakiem.
function braki(rynek,sw,od,doT,krok){const czynny=t=>!isFx(rynek)||fxOpen(t);let i=0,raz=0,max=0,suma=0,ile=0;
  for(let t=od;t+krok<=doT;t+=krok){if(!czynny(t))continue;ile++;while(i<sw.length&&sw[i].t<t)i++;if(i<sw.length&&sw[i].t===t)raz=0;else{raz++;suma++;max=Math.max(max,raz)}}
  return{ile,suma,max:max*krok/MIN}}
// Co stało się najpierw? W jednej świecy kolejności nie znamy, więc liczy się wynik gorszy.
function sciezka(s,wej,uni,poz,cena,sw){let akt=wej===cena;
  for(const c of sw){const zle=s>0?c.l:c.h,dobrze=s>0?c.h:c.l,uH=s*(zle-uni)<=0,pH=s*(dobrze-poz)>=0;
    if(!akt){if(c.l<=wej&&c.h>=wej){if(uH)return{wynik:"unieważniony",x:uni,t:c.t,niejednoznaczny:true};akt=true;continue}
      if(uH)return{wynik:"unieważniony przed wejściem",x:null,t:c.t};if(pH)return{wynik:"ruch bez wejścia",x:null,t:c.t};continue}
    if(uH)return{wynik:"unieważniony",x:s*(c.o-uni)<0?c.o:uni,t:c.t,niejednoznaczny:pH}; // luka: pierwsza dostępna cena
    if(pH)return{wynik:"zrealizowany",x:poz,t:c.t,niejednoznaczny:false}}
  return akt?{wynik:"nierozstrzygnięty",x:sw.at(-1).c,t:null}:{wynik:"brak wejścia",x:null,t:null}}
const oplacalnosc=(s,wej,r,koszt)=>r.x===null?null:(w=>({wynikProc:100*w,oplacalny:w>0}))(s*(r.x/wej-1)-koszt);
// p: utrwalona prognoza, sw: świece M1 (lub krok), teraz: chwila oceny. Prognozy nigdy nie zmienia.
function ocenPrognoze(p,sw,teraz,krok=MIN){
  if(!nienaruszona(p))return zamroz({id:p.id,stan:"nie do oceny",powod:"zapis prognozy został zmieniony"});
  const od=Math.ceil(p.t/krok)*krok,doT=p.t+p.horyzont*MIN;if(teraz<doT+ZAPAS)return zamroz({id:p.id,stan:"w toku"});
  const m=new Map();sw.forEach(c=>{if(c.t>=od&&c.t+krok<=doT)m.set(c.t,c)});const cs=[...m.values()].sort((a,b)=>a.t-b.t),b=braki(p.rynek,cs,od,doT,krok);
  const baza={id:p.id,suma:p.suma,oceniono:teraz};
  if(!cs.length||b.max>LUKA||b.suma>b.ile*BRAKI)return zamroz({...baza,stan:"nie do oceny",powod:"brakuje świec",braki:b});
  const koniec=cs.at(-1).c,zmiana=koniec/p.cena-1;
  if(p.decyzja!=="CZEKAJ"){const s=STRONA[p.decyzja],r=sciezka(s,p.wejscie,p.uniewaznienie,p.poziomOceny,p.cena,cs);
    return zamroz({...baza,stan:"oceniona",kierunek:{wynik:zmiana===0?"bez zmian":s*zmiana>0?"trafny":"nietrafny",zmianaProc:100*zmiana},ruch:{wynik:r.wynik,t:r.t,niejednoznaczny:!!r.niejednoznaczny},oplacalnosc:oplacalnosc(s,p.wejscie,r,p.koszt),braki:b})}
  const sc={};for(const k in STRONA){const s=STRONA[k],r=sciezka(s,p.cena,p.cena-s*p.obrona,p.cena+s*p.ruch,p.cena,cs),o=oplacalnosc(s,p.cena,r,p.koszt);sc[k]={ruch:r.wynik,...o,okazja:r.wynik==="zrealizowany"&&o.oplacalny}}
  const wynik=p.kandydat?(sc[p.kandydat].okazja?"zatrzymano dobry scenariusz":"słusznie zatrzymano"):sc.KUPUJ.okazja||sc.SPRZEDAJ.okazja?"była okazja":"nie było okazji";
  return zamroz({...baza,stan:"oceniona",czekaj:{wynik,powod:p.powod,scenariusze:sc},braki:b})}
Object.assign(AF,{utrwalPrognoze,nienaruszona,ocenPrognoze});
})(globalThis.AF=globalThis.AF||{});
