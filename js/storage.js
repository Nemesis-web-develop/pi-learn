/* Pi-Learn – persistance locale versionnée (remplaçable par Supabase via api.js) */
const SCHEMA=1;
try{const j=JSON.parse(localStorage.getItem("pilearn:proto")||"null");
 if(j&&j.v===SCHEMA&&j.s){Object.assign(S,j.s,{fav:new Set(j.s.fav||[]),dl:new Set(j.s.dl||[])});if(Array.isArray(j.n))N=j.n}
}catch(e){console.warn("Pi-Learn : données locales illisibles, valeurs par défaut utilisées",e)}
const save=()=>{try{localStorage.setItem("pilearn:proto",JSON.stringify({v:SCHEMA,s:{...S,fav:[...S.fav],dl:[...S.dl]},n:N}))}catch(e){console.warn("Pi-Learn : sauvegarde impossible",e)}};
