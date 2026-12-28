"use strict";
const test=require("node:test"),assert=require("node:assert/strict"),{app}=require("./harness");
const M=6e4,T0=Date.parse("2026-12-28T10:00:00Z");
// Dostawca danych: o której świeca staje się widoczna (avail) i jakie ma ekstrema (wicks)
function setup({p="EUR/USD",px=1.1,side=1,sl=1.095,tp=0,wicks={},lag=0,avail,open=T0,lev=1}={}){
  const a=app({now:T0}),calls=[];
  a.ctx.C=async(pair,iv,start,n)=>{const ms={"1min":M,"15min":15*M,"4h":240*M}[iv],out=[];calls.push(iv);
    for(let t=Math.ceil(start/ms)*ms;t<=a.clock.now-lag&&out.length<n;t+=ms){const c={t,o:px,h:px*1.0001,l:px*.9999,c:px};let any=false;
      for(let u=t;u<t+ms;u+=M){if(u>a.clock.now-lag||avail&&avail(u)>a.clock.now)continue;any=true;const w=wicks[(u-T0)/M];if(w){c.l=Math.min(c.l,w.l??c.l);c.h=Math.max(c.h,w.h??c.h);if(w.o)c.o=w.o}}
      if(any)out.push(c)}return out};
  a.run("candles=C");a.run('memKey="test"');
  a.ctx.O={id:1,p,side,m:100,lev,e:px,px,sl,tp,t:open,chk:Math.ceil(open/M)*M,v:2};a.run("acc.pos=[O]");
  return{...a,calls,go:async(min)=>{a.clock.now+=min*M;if(a.run("acc.pos.length"))await a.run("catchUp(O)")},open:()=>a.run("acc.pos.length")===1,h:()=>JSON.parse(a.run("JSON.stringify(acc.hist)"))}}

test("REGRESJA: dane spóźnione o 3 min nie ukrywają stop lossa",async()=>{const s=setup({lag:3*M,wicks:{4:{l:1.09}}});for(let i=0;i<6;i++)await s.go(2);assert.equal(s.open(),false);assert.equal(s.h()[0].why,"stop loss")});
for(const lag of[1,5,15,45])test(`opóźnienie ${lag} min, sprawdzanie co 2 min`,async()=>{const s=setup({lag:lag*M,wicks:{7:{l:1.09}}});for(let i=0;i<40;i++)await s.go(2);assert.equal(s.h()[0]?.why,"stop loss")});
test("brak danych przez chwilę: stop loss wykryty po powrocie",async()=>{const s=setup({avail:u=>T0+30*M,wicks:{4:{l:1.09}}});for(let i=0;i<10;i++)await s.go(2);assert.equal(s.open(),true);await s.go(12);assert.equal(s.h()[0].why,"stop loss")});
test("jedna świeca dosłana później niż następne",async()=>{const s=setup({avail:u=>u===T0+4*M?T0+9*M:u,wicks:{4:{l:1.09}}});for(let i=0;i<8;i++)await s.go(2);assert.equal(s.h()[0]?.why,"stop loss")});
test("świeca niedokończona przy pierwszym odczycie jest czytana ponownie",async()=>{const s=setup();const w={};s.ctx.W=w;await s.go(2);const before=s.run("O.chk");assert.equal(before,T0+2*M);
  s.run(`{const old=candles;candles=async(...x)=>(await old(...x)).map(c=>c.t===${T0+2*M}?{...c,l:1.09}:c)}`);await s.go(2);assert.equal(s.h()[0].why,"stop loss")});
test("pozycja SHORT i spóźnione dane",async()=>{const s=setup({side:-1,sl:1.105,lag:4*M,wicks:{3:{h:1.11}}});for(let i=0;i<8;i++)await s.go(2);assert.equal(s.h()[0].why,"stop loss");assert.ok(s.h()[0].r<0)});
test("take profit przy spóźnionych danych",async()=>{const s=setup({tp:1.105,lag:3*M,wicks:{4:{h:1.106}}});for(let i=0;i<8;i++)await s.go(2);assert.equal(s.h()[0].why,"take profit");assert.ok(s.h()[0].r>0)});
test("SL i TP w jednej świecy: liczy się gorszy",async()=>{const s=setup({tp:1.105,wicks:{4:{h:1.106,l:1.09}}});for(let i=0;i<5;i++)await s.go(2);assert.equal(s.h()[0].why,"stop loss")});
test("luka cenowa: wyjście po cenie otwarcia, nie po stop lossie",async()=>{const s=setup({wicks:{4:{o:1.08,l:1.079}}});for(let i=0;i<5;i++)await s.go(2);{const h=s.h()[0];assert.ok(Math.abs(h.x-(1.08-.00005))<1e-9);assert.equal(h.lvl,1.095)}});
test("ruch sprzed otwarcia pozycji nie zamyka jej",async()=>{const s=setup({open:T0+10*M+3e4,wicks:{8:{l:1.09},9:{l:1.09}}});for(let i=0;i<12;i++)await s.go(2);assert.equal(s.open(),true)});
test("ruch sprzed otwarcia nie zamyka jej też na świecach M15",async()=>{const s=setup({p:"BTC/USDT",px:50000,sl:49000,open:T0+10*M,wicks:{8:{l:48000}}});await s.go(60*30);assert.equal(s.open(),true)});
test("strona zamknięta 30 h, stop loss po 25 h (krypto)",async()=>{const s=setup({p:"BTC/USDT",px:50000,sl:49000,wicks:{1500:{l:48900}}});await s.go(60*30);assert.equal(s.h()[0].why,"stop loss");assert.ok(s.calls.includes("15min"))});
test("bez trafienia pozycja zostaje otwarta",async()=>{const s=setup({lag:3*M});for(let i=0;i<30;i++)await s.go(2);assert.equal(s.open(),true);assert.equal(s.h().length,0)});
test("krypto: knot między odczytami kursu jest wykrywany ze świec",async()=>{const s=setup({p:"BTC/USDT",px:50000,sl:49000,wicks:{3:{l:48900}}});s.run('cryptoPrices=async()=>{px["BTC/USDT"]={v:50000,at:Date.now()}}');
  for(let i=0;i<72&&s.open();i++){s.clock.now+=5e3;await s.run("poll()")}assert.equal(s.h()[0]?.why,"stop loss")});
test("ręczne zamknięcie nie omija wcześniejszego stop lossa",async()=>{const s=setup({wicks:{4:{l:1.09}}});s.run("fresh=async()=>1.1");s.clock.now+=8*M;await s.run("closeIt(O,{})");assert.equal(s.h().length,1);assert.equal(s.h()[0].why,"stop loss")});
test("pozycja ze starej wersji jest sprawdzana od otwarcia",async()=>{const o={id:1,p:"EUR/USD",side:1,m:100,lev:1,e:1.1,px:1.1,sl:1.095,tp:0,t:T0-60*M,chk:T0};
  const a=app({now:T0,storage:{rynek_demo:JSON.stringify({start:1e4,bal:1e4,pos:[o],hist:[],id:2})}});assert.equal(a.run("acc.pos[0].chk"),T0-60*M)});
test("weekend: Forex nie zużywa zapytań po sprawdzeniu zamknięcia",async()=>{const s=setup();s.clock.now=Date.parse("2026-12-26T10:00:00Z");s.ctx.O.chk=Date.parse("2026-12-25T21:59:00Z");s.ctx.O.t=s.ctx.O.chk-M;s.run('document.getElementById("pair").value="EUR/USD"');
  for(let i=0;i<20;i++){s.clock.now+=3*M;await s.run("poll()")}assert.equal(s.calls.length,1)});
test("spóźnione dane zmieniają chwilę wykrycia, a nie cenę zamknięcia",async()=>{const r=[];for(const lag of[0,30]){const s=setup({lag:lag*M,wicks:{7:{l:1.09}}});for(let i=0;i<40;i++)await s.go(2);r.push(s.h()[0])}
  assert.equal(r[0].x,r[1].x);assert.equal(r[0].t,r[1].t);assert.equal(r[0].r,r[1].r);assert.ok(r[1].det-r[0].det>=28*M)});
test("luka: strata większa niż planowana jest zapisana uczciwie",async()=>{const s=setup({wicks:{4:{o:1.08,l:1.079}}});s.ctx.O.risk=.5;s.ctx.O.m=1100;s.ctx.O.sl=1.0996;for(let i=0;i<5;i++)await s.go(2);assert.ok(s.h()[0].r<-.55)});
