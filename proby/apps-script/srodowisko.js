"use strict";
// Atrapa środowiska Google Apps Script: tylko to, co tam jest. Nie jest to serwer Google; czasu ani opóźnień Google nie mierzy.
const fs=require("fs"),path=require("path"),vm=require("vm"),RT=path.join(__dirname,"../..");
const SILNIK=["konfiguracja","wskazniki","sygnaly","prognoza","sesja","ocena","jakosc","zakres","kwant"].map(n=>"js/silnik/"+n+".js"),RDZEN=["proby/apps-script/Wiadomosc.js","proby/apps-script/Rdzen.js"],PRODUKCJA="proby/apps-script/Produkcja.js";
function wlasciwosci(pamiec,przed=()=>{}){const p={getProperty:k=>{przed("odczyt");return pamiec.has(k)?pamiec.get(k):null},setProperty(k,v){przed("zapis");v=String(v);if(Buffer.byteLength(v)>9*1024)throw Error("Właściwość ponad 9 KB");pamiec.set(k,v);if([...pamiec].reduce((a,[x,y])=>a+x.length+Buffer.byteLength(y),0)>500*1024)throw Error("Właściwości ponad 500 KB");przed("po zapisie");return p},deleteProperty(k){przed("zapis");pamiec.delete(k);return p},getProperties:()=>Object.fromEntries(pamiec),getKeys:()=>[...pamiec.keys()]};return p}
function kontekst(pliki,globalne={}){const c=vm.createContext({console:{log(){}},...globalne});for(const p of pliki)vm.runInContext(fs.readFileSync(path.join(RT,p),"utf8"),c,{filename:p});return c}
module.exports={kontekst,wlasciwosci,SILNIK,RDZEN,PRODUKCJA};
