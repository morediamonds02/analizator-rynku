"use strict";
// Atrapa środowiska Google Apps Script: tylko to, co tam jest. Nie jest to serwer Google; czasu ani opóźnień Google nie mierzy.
const fs=require("fs"),path=require("path"),vm=require("vm"),RT=path.join(__dirname,"../..");
const SILNIK=["konfiguracja","wskazniki","sygnaly","prognoza","sesja","ocena","jakosc","zakres","kwant"].map(n=>"js/silnik/"+n+".js"),PLIKI=[...SILNIK,"proby/apps-script/Wiadomosc.js","proby/apps-script/Kod.js"];
function srodowisko(atrapy={},pamiec=new Map()){let zajete=false;const zywy=()=>{if(o.martwy)throw Error("PRZERWANO")};const o={martwy:false,pamiec,zapisy:0,awariaPoZapisie:null};
  const props={getProperty:k=>{zywy();return pamiec.has(k)?pamiec.get(k):null},setProperty(k,v){zywy();v=String(v);if(Buffer.byteLength(v)>9*1024)throw Error("Właściwość ponad 9 KB");pamiec.set(k,v);if([...pamiec].reduce((a,[x,y])=>a+x.length+Buffer.byteLength(y),0)>500*1024)throw Error("Właściwości ponad 500 KB");o.zapisy++;if(o.awariaPoZapisie===o.zapisy){o.martwy=true;zywy()}return props},getProperties:()=>Object.fromEntries(pamiec),deleteProperty(k){pamiec.delete(k);return props}};
  const c=vm.createContext({PropertiesService:{getScriptProperties:()=>props},LockService:{getScriptLock:()=>({tryLock:()=>zajete?false:zajete=true,releaseLock:()=>{zajete=false}})},console:{log(){}},Utilities:{sleep(){}},...atrapy});
  for(const p of PLIKI)vm.runInContext(fs.readFileSync(path.join(RT,p),"utf8"),c,{filename:p});o.c=c;o.run=k=>vm.runInContext(k,c);o.zajmij=x=>{zajete=x};o.nowe=()=>{o.martwy=false;zajete=false};o.stan=()=>JSON.parse(pamiec.get("stan"));return o}
module.exports={srodowisko,PLIKI,SILNIK};
