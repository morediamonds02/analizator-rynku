"use strict";
// Całe badanie z pliku: node badanie26.js dane.json raport.md. Plik: {"BTC/USDT":{"15min":[{t,o,h,l,c}],"1h":[…]},…}.
// Program niczego nie pobiera. Kolejność: kontrola danych → 26 testów → raport. K3 v3 i wariant E1 po 10 000 powtórzeń.
const fs=require("fs"),R=require("./reguly26"),T=require("./testy26"),{kontrola}=require("./jakosc26"),{raport}=require("./raport26");
function calosc(W,{B=10000,ziarno=20261228,tytul,naglowek=""}={}){const dane={},jakosc={},kj=[];for(const r of R.RYNKI){const k=kontrola(r,W[r]?.["15min"]||[],W[r]?.["1h"]||[]);jakosc[r]=k.ok;dane[r]=R.siatka(k.swiece);delete k.swiece;kj.push(k)}
  const w=T.badanie(dane,{metoda:"v3",B,ziarno,jakosc}),e=T.badanie(dane,{metoda:"E2k",B:Math.min(B,999),ziarno,jakosc,K:"potrzeba",k3:"E1"}),pr=v=>(100*v).toFixed(2).replace(".",",")+"%";
  const tab=["## Kontrola danych","","| Rynek | Braki | Luki > 2 h | Duplikaty | Błędne | H1 zgodne | Wynik |","|---|---|---|---|---|---|---|",...kj.map(k=>`| ${k.rynek} | ${pr(k.braki)} | ${k.luki} | ${k.duplikaty} | ${k.bledne} | ${k.h1===null?"–":pr(k.h1)} | ${k.ok?"dopuszczony":"**odrzucony**: "+k.uwagi.join("; ")} |`)].join("\n");
  return{w,e,kj,md:raport(w,{tytul,naglowek:naglowek+"\n\n"+tab,eksp:e})}}
module.exports={calosc};
if(require.main===module){const[,,we,wy]=process.argv,o=calosc(JSON.parse(fs.readFileSync(we,"utf8")),{tytul:"Wyniki 26 testów"});fs.writeFileSync(wy,o.md);console.log("Zapisano raport; zaliczone: "+o.w.filter(x=>x.wynik.status==="ZALICZONA").length+" z 26")}
