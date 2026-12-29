"use strict";
// Pomiar czasu obliczeń na sztucznych świecach, na zwykłym komputerze. To nie jest pomiar serwerów Google.
const {kontekst,SILNIK}=require("./srodowisko"),vm=require("vm");let s=3;const x=()=>((s=Math.imul(s,1103515245)+12345&0x7fffffff)/0x7fffffff),Q=9e5,T=Date.parse("2030-03-06T00:00:00Z"),sw=[];let p=100;for(let t=T-1000*Q;t<T;t+=Q){const o=p;p*=1+(x()-.5)*.003;sw.push({t,o,h:Math.max(o,p)*1.001,l:Math.min(o,p)*.999,c:p})}
const c=[],k=kontekst(SILNIK);k.D=JSON.stringify(sw);for(let i=0;i<10;i++){const a=performance.now();for(let r=0;r<8;r++)vm.runInContext('AF.forecast(JSON.parse(D),"BTC/USDT")',k);c.push(performance.now()-a)}
c.sort((a,b)=>a-b);console.log(`8 rynków po 1000 świec, 10 powtórzeń: mediana ${(c[5]/1000).toFixed(2)} s, najdłużej ${(c[9]/1000).toFixed(2)} s`)
