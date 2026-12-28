"use strict";
// Jedyne miejsce w folderze badania/, które daje dostęp do sieci. Bez dokładnego true w ZGODA.json odmawia.
const fs=require("fs"),PLIK=__dirname+"/ZGODA.json",RODZAJE=["pobieranie_krypto","pobieranie_forex","wlasciwe_badanie","stare_badanie"];
function zgoda(r,plik=PLIK){if(!RODZAJE.includes(r))throw Error("Nieznany zamek: "+r);try{return JSON.parse(fs.readFileSync(plik,"utf8"))[r]===true}catch{return false}}
function wymagaj(r,plik){if(!zgoda(r,plik))throw Error(`Zablokowane: brak zgody właściciela (${r}) w badania/ZGODA.json`)}
function siec(r,plik){wymagaj(r,plik);return globalThis.fetch}
module.exports={zgoda,wymagaj,siec,RODZAJE};
if(require.main===module)try{wymagaj(process.argv[2]);console.log("Zgoda jest: "+process.argv[2])}catch(e){console.error("Przerwano. "+e.message);process.exit(1)}
