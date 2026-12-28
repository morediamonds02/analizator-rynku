"use strict";
/* Silnik: godziny pracy rynku Forex */
(AF=>{
const nyF=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",weekday:"short",hour:"numeric",hourCycle:"h23"});
// Forex działa od niedzieli 17:00 do piątku 17:00 czasu Nowego Jorku
function fxOpen(t){const o={};nyF.formatToParts(t).forEach(x=>o[x.type]=x.value);const h=+o.hour,d=o.weekday;return !(d==="Sat"||d==="Fri"&&h>=17||d==="Sun"&&h<17)}
Object.assign(AF,{fxOpen});
})(globalThis.AF=globalThis.AF||{});
