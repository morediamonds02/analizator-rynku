"use strict";
// Uruchamia skrypt z index.html bez przeglądarki. Let/const strony są dostępne przez run("...").
const fs=require("fs"),path=require("path"),vm=require("vm");
const FILE=process.env.APP_FILE||path.join(__dirname,"..","index.html");
// wszystkie skrypty strony w kolejności wczytywania (osobne pliki albo jeden wbudowany)
function scripts(){const html=fs.readFileSync(FILE,"utf8"),src=[...html.matchAll(/<script src="([^"?]+)[^"]*">/g)].map(m=>fs.readFileSync(path.join(path.dirname(FILE),m[1]),"utf8"));
  return src.length?src:[html.slice(html.lastIndexOf("<script>")+8,html.lastIndexOf("</script>"))]}
function app({storage={},full=()=>false,now=Date.parse("2026-12-28T10:00:00Z"),fetch}={}){
  const codes=scripts();
  const els={},vals={sl:"2",tp:"3",lev:"1",pair:"BTC/USDT",tf:"1h",stake:"100",cap:"10000",key:""};
  const mk=id=>{const o={value:vals[id]||"",textContent:"",className:"",style:{},dataset:{},files:[],hidden:false,children:[],lastChild:{},width:0,clientWidth:0,clientHeight:0,
    append(...a){o.children.push(...a)},replaceChildren(...a){o.children=a},setAttribute(){},scrollIntoView(){},click(){},remove(){},insertRow(){return mk()},insertCell(){return mk()},
    getContext:()=>new Proxy({},{get:()=>()=>{},set:()=>true})};return o};
  const clock={now};class D extends Date{constructor(...a){a.length?super(...a):super(clock.now)}static now(){return clock.now}}
  const log=[],data=new Map(Object.entries(storage)),dom=id=>els[id]||(els[id]=mk(id));
  const ctx=vm.createContext({console,URL,URLSearchParams,Blob,Intl,Date:D,isFinite,alert(){},confirm:()=>true,Option:function(t,v){return{t,value:v}},
    localStorage:{getItem:k=>data.has(k)?data.get(k):null,setItem:(k,v)=>{log.push(["set",k]);if(full(k))throw Error("QuotaExceeded");data.set(k,String(v))},removeItem:k=>{if(data.has(k))log.push(["del",k]);data.delete(k)}},
    document:{hidden:false,body:mk(),getElementById:dom,createElement:()=>mk(),querySelector:()=>mk(),querySelectorAll:()=>[],addEventListener(){}},
    addEventListener(){},scrollTo(){},devicePixelRatio:1,setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,fetch:fetch||(async()=>{throw Error("offline")})});
  for(const c of codes)vm.runInContext(c,ctx);
  return{log,run:c=>vm.runInContext(c,ctx),ctx,clock,data,dom}}
module.exports={app,scripts,FILE};
