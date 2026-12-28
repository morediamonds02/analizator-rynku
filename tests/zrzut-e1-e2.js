"use strict";
// Wejścia i wyniki programu JS do niezależnego sprawdzenia w Pythonie (tests/niezalezne_e1_e2.py). Tylko dane sztuczne.
const B=process.env.KATALOG_BADAN||__dirname+"/../badania",R=require(B+"/reguly26"),T=require(B+"/testy26"),M=require(B+"/rynek-caly"),{losowe}=require(B+"/statystyka"),{K3e}=require(B+"/randomizacje"),{probka}=require(B+"/scenariusze-sygnalow");
const tab=a=>Array.from(a,v=>v===v?v:null),sk=v=>Number.isFinite(v)?v:null;
function zrzut({B:pow=400,rynki=[[11,{}],[12,{lag:.5}]]}={}){const o={e2:[],e1:[],holm:[]},r=losowe(77);const e2=(nazwa,x,g,od,tyg)=>{const w=T.srednia(x,g,od,tyg,"E2k");o.e2.push({nazwa,x,g,od,tyg,sr:sk(w.sr),dol:sk(w.dol),gora:sk(w.gora),p:w.p})};
  for(const[z,par]of rynki){const d=M.ceny(M.zmiany(z,par));for(const t of R.TESTY){const tr={};for(const k in R.OKRESY)tr[k]=T.transakcje(t,d[t.rynek],R.sygnaly(t,d,k).syg);const ram={S:["S"],A:["A"],B:["B"],AB:["A","B"],R:["S","A","B"]};for(const k in ram){const l=ram[k].flatMap(q=>tr[q]),[od,tyg]=T.rama(k);for(const m of["netto","pesym"])e2(`${z} ${t.id} ${k} ${m}`,l.map(q=>q[m]),l.map(q=>q.tydz),od,tyg)}}
    for(const m of["ETH/USDT","XRP/USDT"])for(const k in R.OKRESY){const q=R.P3dane(d[m],d["BTC/USDT"],R.zakres(k)),syg=R.P3(d[m],d["BTC/USDT"],R.zakres(k),q).syg,w=T.K123(q,syg,{B:pow,ziarno:z+5,k3:"E1"}),pol=i=>{const t=new Date(R.START+(q.p+i)*R.Q);return t.getUTCFullYear()*2+(t.getUTCMonth()>5)},x=K3e(q.rA,q.rB,q.y,q.g,{B:1,metody:{E1:{blok:7}},strefa:pol}),nb=Math.floor(q.y.length/672);
      o.e1.push({nazwa:`${z} ${m} ${k}`,rA:tab(q.rA),rB:tab(q.rB),y:tab(q.y),yB:tab(q.yB),g:Array.from(q.g),pocz:q.p,polrocze:Array.from({length:nb},(_,b)=>{const t=new Date(R.START+(q.p+b*672+336)*R.Q);return t.getUTCFullYear()+(t.getUTCMonth()<6?"a":"b")}),n:syg.length,ziarno:z+5,B:pow,K1:w.K1,K2:w.K2,b:x.b,T:w.K3e.T,p:w.K3e.p,srT:w.K3e.srT,stale:syg.filter(s=>s.i<672||s.i>=nb*672).length})}}
  // trudne przypadki: puste kwartały, mało sygnałów, jeden kwartał, pojedyncze tygodnie
  for(let k=0;k<60;k++){const a=probka(5000+k,k%3?{dni:5,szansa:.05+.2*r()}:{ile:3,reg:.4,perz:.8});const g=a.g.map((v,i)=>[v,i]).filter(([v])=>k%4||v%26<13);if(g.length)e2("losowe "+k,g.map(([,i])=>a.x[i]),g.map(([v])=>v+900),900,104)}
  e2("jeden kwartał",[.1,.2,.3],[901,902,903],900,104);
  for(let k=0;k<300;k++){const p=Array.from({length:26},()=>k%3?r()**(1+k%5*3):r()*.004);if(k%7===0)p[3]=p[4];o.holm.push({p,zdany:T.holm(p).map(x=>x.zdany)})}return o}
module.exports={zrzut};if(require.main===module)require("fs").writeFileSync(process.argv[2],JSON.stringify(zrzut()));
