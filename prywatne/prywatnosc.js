"use strict";
// Potwierdza, że repozytorium jest prywatne. Każda wątpliwość, błąd lub brak odpowiedzi = przerwanie.
class Publiczne extends Error{}
const API="https://api.github.com/repos/";
// repo: "właściciel/nazwa" z bieżącego procesu; oczekiwane: dokładna nazwa wpisana w kodzie procesu
async function potwierdz({repo,oczekiwane,token,siec,anonimowo=true}){const stop=t=>{throw new Publiczne("Prywatność niepotwierdzona: "+t+". Nic nie zapisano.")};
  if(typeof repo!=="string"||!/^[\w.-]+\/[\w.-]+$/.test(repo)||repo!==oczekiwane)stop("inna nazwa repozytorium niż oczekiwana");if(!token)stop("brak dostępu do sprawdzenia");if(typeof siec!=="function")stop("brak połączenia");
  const pytaj=async h=>{try{const r=await siec(API+repo,{headers:{Accept:"application/vnd.github+json",...h},redirect:"error",cache:"no-store",signal:AbortSignal.timeout(3e4)});return{s:r.status,j:r.status===200?await r.json():null}}catch{return{s:0,j:null}}};
  const a=await pytaj({Authorization:"Bearer "+token});if(a.s!==200||!a.j)stop(`GitHub nie potwierdził (${a.s})`);if(a.j.full_name!==oczekiwane)stop("odpowiedź dotyczy innego repozytorium");if(a.j.private!==true||a.j.visibility!=="private")stop("repozytorium nie jest prywatne");if(a.j.fork!==false)stop("repozytorium jest kopią innego");
  // drugi, niezależny dowód: ktoś niezalogowany nie może go zobaczyć
  if(anonimowo){const b=await pytaj({});if(b.s!==404)stop(b.s===200?"repozytorium widać bez logowania":`nie udało się sprawdzić widoku publicznego (${b.s})`)}return true}
module.exports={potwierdz,Publiczne};
