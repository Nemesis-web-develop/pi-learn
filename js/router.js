/* Pi-Learn – routeur (hash #/ecran/id) */
const TT={home:"Accueil",ues:"Mes UE",ue:"UE",chapter:"Chapitre",flash:"Flashcards",quiz:"QCM",audio:"Audio",notes:"Notes",express:"Révision Express",search:"Recherche",stats:"Statistiques",history:"Historique",favs:"Favoris",profile:"Profil",settings:"Paramètres",admin:"Administration",coach:"Coach IA",calendar:"Calendrier",exam:"Mode examen",quests:"Défis et récompenses"};
const GRP={ue:"ues",chapter:"ues",flash:"ues",quiz:"ues",audio:"ues"};
function draw(){
 const{n,a}=cur;document.body.classList.toggle("splash",n==="splash");
 $("#main").innerHTML=`<section class="screen">${V[n](a)}</section>`;$("#ttl").textContent=TT[n]||"";
 document.querySelectorAll(".nv").forEach(b=>b.classList.toggle("on",b.dataset.nv===(GRP[n]||n)));
}
function route(){
 const[n,a]=location.hash.slice(2).split("/");
 cur={n:V[n]?n:"splash",a:a===undefined?undefined:+a};
 X={i:0,qi:0,sc:0,pick:null,flip:false,known:0,t:0,play:false,ed:null,plan:null,nq:""};
 clearInterval(tm);draw();Anim.run();window.scrollTo(0,0);
}
