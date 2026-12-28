"use strict";
// Sztuczne sygnały o ZNANEJ średniej 0. Ile sygnałów na tydzień, jaki szum, jak długo trwa "dobra" i "zła" faza (perz: zależność z tygodnia na tydzień).
const {losowe}=require("./statystyka");
function probka(z,o,W=104){const r=losowe(z);let zap=null;const G=()=>{if(zap!==null){const q=zap;zap=null;return q}const a=Math.sqrt(-2*Math.log(1-r())),b=6.283185307179586*r();zap=a*Math.sin(b);return a*Math.cos(b)};
  const x=[],g=[],pr=o.perz||0,reg0=o.reg||0,ile=o.ile??3.6,vp=o.volPerz??.85,vs=o.vol??.6;let lv=vs*G(),f=G(),mar=0,stan=r()<.5?1:-1;
  for(let w=0;w<W;w++){lv=vp*lv+Math.sqrt(1-vp*vp)*vs*G();f=pr*f+Math.sqrt(1-pr*pr)*G();if(r()<1/(o.trwanie||1))stan=r()<.5?1:-1;
    const v=Math.exp(lv)*(o.zlam&&w>=W/2?o.zlam:1),lam=ile*(o.skupienie===false?1:Math.exp(lv-vs*vs/2));let n=0;if(o.dni){for(let k=0;k<o.dni;k++)n+=r()<o.szansa}else{let q=Math.exp(-lam),u=r(),P=q;while(u>P&&n<200){n++;q*=lam/n;P+=q}}
    const mu=o.trwanie?reg0*stan:reg0*f;
    for(let i=0;i<n;i++){let e;if(o.strata){e=r()<o.strata?-1:o.strata/(1-o.strata);e=e*1.5/Math.sqrt(o.strata/(1-o.strata))*.7+.5*G()}else if(o.skos)e=-(Math.exp(.8*G())-Math.exp(.32))/1.3;else{let c=0;const df=o.df||4;for(let j=0;j<df;j++){const a=G();c+=a*a}e=G()/Math.sqrt(c/df)*Math.sqrt((df-2||.4)/df)}
      if(o.ma){const q=e;e=(e+o.ma*mar)/Math.sqrt(1+o.ma*o.ma);mar=q}
      x.push(v*(e+mu));g.push(w)}}
  return{x,g}}
module.exports={probka};
