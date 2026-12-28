"use strict";
// wczytuje silnik w kolejności z index.html, bez strony
const fs=require("fs"),path=require("path"),R=path.join(__dirname,".."),h=fs.readFileSync(R+"/index.html","utf8");
for(const m of h.matchAll(/<script src="(js\/silnik\/[^"?]+)/g))require(path.join(R,m[1]));
module.exports=globalThis.AF;
