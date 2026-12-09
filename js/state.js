/* ===== 5. ÉTAT + PERSISTANCE LOCALE ===== */
const S={theme:matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light",fs:16,lang:"Français",notif:true,sync:true,voice:"Amina",alang:"FR",speed:1,fav:new Set([0,5,14,21,28]),dl:new Set([0,4,8,12]),last:2,claimed:[],err:{},motion:true,avatar:1,lastSync:0,t0:Date.now()};
let X={},cur={n:"splash"},tm=null; // X = état temporaire de l’écran courant
