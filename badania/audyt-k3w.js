"use strict";
const {losowe,klastry}=require("./statystyka"),{K3w}=require("./k3-wynik"),{rynek,SC,kw}=require("./rynki-sztuczne");
const [,,czesc,RR,BB]=process.argv,R=+RR,B=+BB,MET={"tygodnie":{dlugosc:672,klasa:b=>Math.floor(b*7/182.5)}};
for(const s in SC){const o={};for(const m in MET)o[m]=[0,0,0];for(let k=0;k<R;k++){const d=rynek(1000*(+czesc+1)+k*7+Object.keys(SC).indexOf(s)*1e5,SC[s]);for(const m in MET){const w=K3w(d.rA,d.rB,d.y,d.g,{B,ziarno:k+1,...MET[m]});o[m][0]+=w.p<=.05;o[m][1]+=w.p<=.01;o[m][2]+=w.n}}console.log(JSON.stringify({s,R,...o}))}
