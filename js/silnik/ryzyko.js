"use strict";
/* Silnik: wynik pozycji i wielkość z ryzyka */
(AF=>{
const {FX,RISK,isFx,half,nf,usd}=AF;
// wynik w USD; dla par USD/XXX zysk powstaje w drugiej walucie i jest przeliczany
function pnl(o,mid){const x=mid-o.side*half(o.p,mid),d=o.side*(x-o.e);return o.m*o.lev*d/(o.p.startsWith("USD/")?x:o.e)}
function liqMid(o){const r=.5/o.lev,x=o.p.startsWith("USD/")?o.e/(1+o.side*r):o.e*(1-o.side*r);return x+o.side*half(o.p,x)}
// strata = odległość SL + spread lub prowizja, przeliczona na USD; wielkość zawsze zaokrąglana w dół
function sizing(p,side,mid,dist,lev,limit,room){
  const no=(short,why,x={})=>({ok:false,short,why,limit,...x});
  if(!(mid>0&&lev>0&&limit>0))return no("brak danych","Brak danych do policzenia ryzyka.");
  if(!(dist>0)||!isFinite(dist))return no("brak stop lossa","Bez stop lossa nie da się ograniczyć ryzyka. Wybierz stop loss.");
  const sl=mid-side*dist;if(!(sl>0))return no("zły stop loss","Stop loss wypada poniżej zera.");
  const e=mid+side*half(p,mid),usdBase=p.startsWith("USD/"),one=-pnl({p,side,e,m:usdBase?1:e,lev:1},sl); // strata na 1 jednostce waluty
  if(!(one>0)||!isFinite(one))return no("błąd obliczeń","Nie udało się policzyć ryzyka.");
  const fx=isFx(p),info=fx?{pips:dist/FX[p][0],spread:FX[p][1],pip:RISK.min*RISK.lot*FX[p][0]/(usdBase?sl:1),minRisk:one*RISK.min*RISK.lot}:{};
  let lots=0,units;
  if(fx){lots=Math.floor(limit/(one*RISK.lot)/RISK.step+1e-9)*RISK.step;lots=Math.round(lots*100)/100;units=Math.round(lots*RISK.lot);
    if(lots<RISK.min)return no("za duże ryzyko","Najmniejsza pozycja 0,01 lota ryzykuje "+usd(info.minRisk)+" (stop loss "+nf(info.pips,1)+" pipsa + koszt "+nf(info.spread,1)+" pipsa), a limit to "+usd(limit)+".",info)}
  else units=limit/one;
  const N=units*(usdBase?1:e),m=N/lev;
  if(!fx&&N<RISK.minCrypto)return no("za duże ryzyko","Dozwolona pozycja jest mniejsza niż 1 USD.",info);
  if(m>room+1e-9)return no("za mały kapitał","Wkład "+usd(m)+" przekracza wolną część kapitału "+usd(Math.max(0,room))+". Większa dźwignia zmniejsza wkład, a ryzyko przy stop lossie zostaje takie samo.",info);
  return{ok:true,units,lots,N,m,risk:one*units,limit,sl,...info}}
Object.assign(AF,{pnl,liqMid,sizing});
})(globalThis.AF=globalThis.AF||{});
