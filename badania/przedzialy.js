"use strict";
// Metody liczenia błędu średniej z zależnych sygnałów. x: wyniki, g: numer tygodnia od 0, W: liczba tygodni okresu.
const {ogonT,kwantylT,klastry}=require("./statystyka");
const kw={};const kwt=df=>kw[df]??=kwantylT(.975,df);
const zT=(sr,se,df)=>se>0&&df>=1?{sr,se,df,dol:sr-kwt(df)*se,gora:sr+kwt(df)*se,p:ogonT(sr/se,df)}:{sr,se:Infinity,df,dol:-Infinity,gora:Infinity,p:1};
// sumy tygodniowe; e = S − m·N to odchylenie tygodnia od średniej całości
function tygodnie(x,g,W){const S=new Float64Array(W),N=new Float64Array(W);let s=0;for(let i=0;i<x.length;i++){S[g[i]]+=x[i];N[g[i]]++;s+=x[i]}const m=s/x.length;return{S,N,m,n:x.length,e:S.map((v,i)=>v-m*N[i])}}
// T: błąd tygodniami (zasady v3). L: długość bloku w tygodniach
function bloki(d,L){const m=new Map(),e=[];const W=d.e.length;for(let i=0;i<W;i++){const b=Math.floor(i/L);if(!m.has(b))m.set(b,[0,0]);const q=m.get(b);q[0]+=d.e[i];q[1]+=d.N[i]}let v=0,G=0;for(const q of m.values())if(q[1]){v+=q[0]**2;G++}return zT(d.m,G>1?Math.sqrt(v*G/(G-1))/d.n:0,G-1)}
// EWC: v pierwszych fal cosinusowych odchyleń tygodniowych; rozkład t o v stopniach (Lazarus, Lewis, Stock, Watson 2018)
function ewc(d,v){const W=d.e.length;let o=0;for(let j=1;j<=v;j++){let a=0;for(let i=0;i<W;i++)a+=d.e[i]*Math.cos(Math.PI*j*(i+.5)/W);o+=2*a*a/W}return zT(d.m,Math.sqrt(o/v*W)/d.n,v)}
// IM: q równych części okresu, test t na średnich części (Ibragimov, Müller 2010)
function im(d,q){const W=d.e.length,s=Array(q).fill(0),n=Array(q).fill(0);for(let i=0;i<W;i++){const b=Math.floor(i*q/W);s[b]+=d.S[i];n[b]+=d.N[i]}const a=s.map((v,i)=>v/n[i]).filter((v,i)=>n[i]);const k=a.length;if(k<2)return zT(0,0,0);const m=a.reduce((x,y)=>x+y)/k,w=a.reduce((x,y)=>x+(y-m)**2,0)/(k-1);return zT(m,Math.sqrt(w/k),k-1)}
// najszerszy przedział i największe p z podanych wyników, wokół zwykłej średniej
const najszerzej=(...q)=>({sr:q[0].sr,dol:Math.min(...q.map(c=>c.dol)),gora:Math.max(...q.map(c=>c.gora)),p:Math.max(...q.map(c=>c.p))});
module.exports={tygodnie,bloki,ewc,im,najszerzej,zT};
