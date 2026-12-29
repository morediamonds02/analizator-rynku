"use strict";
// Składa jeden plik do wklejenia w Google Apps Script i manifest z jednym pozwoleniem. Wzorzec wyniku silnika liczy lokalnie.
const fs=require("fs"),path=require("path"),{srodowisko,PLIKI}=require("./srodowisko"),RT=path.join(__dirname,"../.."),cz=p=>fs.readFileSync(path.join(RT,p),"utf8").replace(/^"use strict";\n/,"");
const test=cz("proby/apps-script/Test-Google.js"),potrzebne=PLIKI.filter(p=>!/(ocena|zakres|kwant)\.js$/.test(p));
function zloz(w){return["/* Plik złożony automatycznie. Tylko atrapy: bez sieci, kluczy i prawdziwych notowań. */",test.replace("@@WZORZEC@@",()=>w),...potrzebne.map(p=>"// ==== "+p+"\n"+cz(p))].join("\n")}
function wzorzec(){const s=srodowisko();s.run(zloz("x"));const l=s.run("SPRAWDZ()");return l.match(/RÓŻNY (\S+)/)[1]}
module.exports={zloz,wzorzec,CEL:path.join(__dirname,"DO-WKLEJENIA.txt")};
if(require.main===module){const t=zloz(wzorzec());fs.writeFileSync(module.exports.CEL,t);fs.writeFileSync(path.join(__dirname,"appsscript.json"),JSON.stringify({timeZone:"Europe/Warsaw",exceptionLogging:"STACKDRIVER",runtimeVersion:"V8",oauthScopes:["https://www.googleapis.com/auth/script.scriptapp"]},null,2)+"\n");console.log("Złożono, bajtów "+Buffer.byteLength(t))}
