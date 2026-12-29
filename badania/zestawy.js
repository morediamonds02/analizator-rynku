"use strict";
// Dopuszczenie danych do badania. Typ zestawu wynika ze sprawdzenia zawartości, nigdy z samego znacznika.
//   SZTUCZNY:    każdy plik ma przepis i jest co do bajtu taki, jaki generator z repozytorium tworzy z tego przepisu.
//   RZECZYWISTY: żaden plik nie ma znacznika, zamek jest otwarty, a zestaw jest co do bajtu wpisany w ZESTAWY.json.
// Wszystko inne jest odrzucane. Zestaw mieszany odrzuca już wczytaj() w badanie26.js.
const fs=require("fs"),crypto=require("crypto"),R=require("./reguly26"),{wymagaj}=require("./zgoda");
const PLIK=__dirname+"/ZESTAWY.json",ZRODLA={"Binance":R.KRYPTO,"Twelve Data":R.FOREX},NUMER=/^D-\d{3}$/,SUMA=/^[0-9a-f]{64}$/;
const sha=t=>crypto.createHash("sha256").update(t).digest("hex"),stop=t=>{throw Error("Dane odrzucone: "+t)};
const obiekt=o=>!!o&&typeof o==="object"&&!Array.isArray(o),pola=(o,n)=>obiekt(o)&&Object.keys(o).join()===n.join(),podzbior=(l,z)=>Array.isArray(l)&&l.length>0&&z.filter(r=>l.includes(r)).join()===l.join();
// Suma zestawu danych powstaje z listy nazw, rozmiarów i sum plików; numer jest tylko nazwą.
const sumaZestawu=lista=>sha(JSON.stringify(lista));
// Przepis: {generator, ziarno, przewaga: null | {hip, sila}, rynki}, dokładnie w tej kolejności pól
function sprawdzPrzepis(p){if(!pola(p,["generator","ziarno","przewaga","rynki"]))stop("znacznik _sztuczne bez pełnego przepisu");if(p.generator!=="rynek-caly")stop("nieznany generator sztucznych danych");if(!Number.isInteger(p.ziarno)||p.ziarno<0||p.ziarno>2**31-1)stop("błędne ziarno przepisu");
  if(p.przewaga!==null&&!(pola(p.przewaga,["hip","sila"])&&["P1","P2","P3","P4"].includes(p.przewaga.hip)&&Number.isFinite(p.przewaga.sila)&&Math.abs(p.przewaga.sila)<=1))stop("błędna przewaga w przepisie");if(!podzbior(p.rynki,R.RYNKI))stop("błędna lista rynków w przepisie")}
function sztucznyPlik(p){sprawdzPrzepis(p);const M=require("./rynek-caly"),{plik}=require("./przyklad26"),z=M.zmiany(p.ziarno),W=plik(p.przewaga?M.zPrzewaga(z,p.przewaga.hip,p.przewaga.sila):M.ceny(z));return JSON.stringify({_sztuczne:p,...Object.fromEntries(p.rynki.map(r=>[r,W[r]]))})}
function sztuczny(pliki){for(const f of pliki){sprawdzPrzepis(f.znacznik);if(sha(sztucznyPlik(f.znacznik))!==f.sha256)stop(`plik ${f.nazwa} ma znacznik _sztuczne, ale nie powstał z podanego przepisu`)}}
// Bajty rejestru czyta się raz: te same służą do sprawdzenia zestawu i do sumy w metryce.
function bajtyRejestru(plik=PLIK){let b;try{b=fs.readFileSync(plik)}catch{stop("nie można odczytać listy zatwierdzonych zestawów")}rejestr(b);return b}
const opisRejestru=b=>({plik:"ZESTAWY.json",rozmiar:b.length,sha256:sha(b)});
function rejestr(bajty){let t,j;try{t=bajty.toString("utf8");j=JSON.parse(t)}catch{stop("nie można odczytać listy zatwierdzonych zestawów")}if(JSON.stringify(j,null,2)+"\n"!==t||!pola(j,["opis","zestawy"])||!obiekt(j.zestawy))stop("lista zatwierdzonych zestawów ma nieznany układ");return j.zestawy}
function rzeczywisty(pliki,numer,{zgoda,zestawy=PLIK,bajty}={}){wymagaj("wlasciwe_badanie",zgoda);if(!numer)stop("podaj numer zatwierdzonego zestawu, np. zestaw=D-001");if(typeof numer!=="string"||!NUMER.test(numer))stop("nieznany numer zestawu");const w=rejestr(bajty||bajtyRejestru(zestawy));if(!Object.hasOwn(w,numer))stop(`zestaw ${numer} nie jest zatwierdzony`);const z=w[numer];
  if(!pola(z,["sha256","pliki"])||!Array.isArray(z.pliki)||!z.pliki.length)stop(`wpis zestawu ${numer} ma nieznany układ`);const nazwy=new Set(),rynki=new Set();
  for(const p of z.pliki){if(!pola(p,["nazwa","rozmiar","sha256","zrodlo","rynki"])||typeof p.nazwa!=="string"||!p.nazwa||!Number.isInteger(p.rozmiar)||p.rozmiar<1||typeof p.sha256!=="string"||!SUMA.test(p.sha256))stop(`wpis zestawu ${numer} ma błędny plik`);if(typeof p.zrodlo!=="string"||!Object.hasOwn(ZRODLA,p.zrodlo))stop(`nieznane pochodzenie pliku ${p.nazwa}`);if(!podzbior(p.rynki,ZRODLA[p.zrodlo]))stop(`rynki pliku ${p.nazwa} nie pasują do pochodzenia`);
    if(nazwy.has(p.nazwa))stop("plik wpisany dwa razy: "+p.nazwa);nazwy.add(p.nazwa);for(const r of p.rynki){if(rynki.has(r))stop("rynek wpisany dwa razy: "+r);rynki.add(r)}}
  const lista=z.pliki.map(({nazwa,rozmiar,sha256})=>({nazwa,rozmiar,sha256}));if(z.sha256!==sumaZestawu(lista))stop(`suma zestawu ${numer} nie zgadza się z listą plików`);if(pliki.length!==z.pliki.length)stop(`zestaw ${numer} ma inną liczbę plików`);
  for(const f of pliki){const p=z.pliki.find(q=>q.nazwa===f.nazwa);if(!p)stop(`pliku ${f.nazwa} nie ma w zestawie ${numer}`);if(p.rozmiar!==f.rozmiar||p.sha256!==f.sha256)stop(`plik ${f.nazwa} różni się od zatwierdzonego`);if([...f.rynki].sort().join()!==[...p.rynki].sort().join())stop(`plik ${f.nazwa} ma inne rynki niż zatwierdzone`)}}
// pliki: [{nazwa, rozmiar, sha256, znacznik, rynki}] z wczytaj(); znacznik undefined = brak pola _sztuczne
function dopusc(pliki,numer=null,opcje={}){if(!Array.isArray(pliki)||!pliki.length)stop("brak plików");const ile=pliki.filter(f=>f.znacznik!==undefined).length;if(ile&&ile!==pliki.length)stop("zestaw miesza dane sztuczne i rzeczywiste");
  if(!ile){rzeczywisty(pliki,numer,opcje);return{typ:"RZECZYWISTY",sztuczne:false,numer}}if(numer)stop("numer zestawu dotyczy tylko danych rzeczywistych");sztuczny(pliki);return{typ:"SZTUCZNY",sztuczne:true,numer:null}}
module.exports={dopusc,bajtyRejestru,opisRejestru,sztucznyPlik,sumaZestawu,ZRODLA};
