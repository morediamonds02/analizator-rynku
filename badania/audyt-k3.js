"use strict";
// Audyt K3 z zasad v3 (sztuczny BTC). Wielkość testu: odsetek odrzuceń przy prawdziwej hipotezie zerowej, cel 5%.
const {K3}=require("./p3"),{rynek,SC,kw}=require("./rynki-sztuczne");
const MET={"doby":{dlugosc:96,klasa:b=>kw(b)+"-"+(b%7>=5)},"tygodnie":{dlugosc:672,klasa:b=>Math.floor(b*7/182.5)}};
const [,,czesc,RR,BB]=process.argv,R=+RR,B=+BB;for(const s in SC){const o={};for(const m in MET)o[m]=[0,0,0,0];for(let k=0;k<R;k++){const d=rynek(1000*(+czesc+1)+k*7+Object.keys(SC).indexOf(s)*1e5,SC[s]);for(const m in MET){const w=K3(d.rA,d.rB,d.y,d.g,{B,ziarno:k+1,...MET[m]});o[m][0]+=w.p<=.05;o[m][1]+=w.p<=.01;o[m][2]+=w.n;o[m][3]+=w.srN}}
  console.log(JSON.stringify({s,R,...Object.fromEntries(Object.entries(o).map(([m,v])=>[m,v]))}))}
