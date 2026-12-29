"use strict";
// Składa plik do wklejenia i manifest. Hard Veto (produkcja/HardVeto.js) jest osobno: test go nie zawiera, nie zna i nie może zmienić.
const fs=require("fs"),path=require("path"),vm=require("vm"),{SILNIK,RDZEN}=require("./srodowisko"),RT=path.join(__dirname,"../.."),cz=p=>fs.readFileSync(path.join(RT,p),"utf8").replace(/^"use strict";\n/,"");
const pliki=[...SILNIK.filter(p=>!/(ocena|zakres|kwant)\.js$/.test(p)),...RDZEN];
const zloz=w=>["/* Plik złożony automatycznie. Tylko atrapy: bez sieci, kluczy i prawdziwych notowań. */",...[...pliki,"proby/apps-script/Test-Google.js"].map(p=>"// ==== "+p+"\n"+cz(p))].join("\n").replace("@@WZORZEC@@",()=>w);
function wzorzec(){const m=new Map(),{wlasciwosci}=require("./srodowisko"),c=vm.createContext({console:{log(){}},PropertiesService:{getScriptProperties:()=>wlasciwosci(m)},LockService:{getScriptLock:()=>({tryLock:()=>true,releaseLock(){}})},ScriptApp:{getProjectTriggers:()=>[]}});vm.runInContext(zloz("x"),c);return vm.runInContext("SPRAWDZ()",c).match(/RÓŻNY (\S+)/)[1]}
const MANIFEST=JSON.stringify({timeZone:"Europe/Warsaw",exceptionLogging:"STACKDRIVER",runtimeVersion:"V8",oauthScopes:["https://www.googleapis.com/auth/script.scriptapp"]},null,2)+"\n";
module.exports={zloz,wzorzec,MANIFEST,CEL:path.join(__dirname,"DO-WKLEJENIA.txt")};
if(require.main===module){const t=zloz(wzorzec());fs.writeFileSync(module.exports.CEL,t);fs.writeFileSync(path.join(__dirname,"appsscript.json"),MANIFEST);console.log("Złożono, bajtów "+Buffer.byteLength(t))}
