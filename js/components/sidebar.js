/* Pi-Learn – barre latérale (desktop). Définit aussi la liste des entrées de navigation. */
const NAV=[["home","Accueil","🏠"],["ues","UE","📚"],["express","Express","⚡"],["coach","Coach IA","🤖"],["profile","Profil","👤"]];
const MORE=[["notes","Notes","📝"],["search","Recherche","🔍"],["calendar","Calendrier","🗓"],["exam","Examen","🎓"],["quests","Défis","🏆"],["favs","Favoris","⭐"],["history","Historique","🕘"],["stats","Statistiques","📊"],["settings","Paramètres","⚙️"],["admin","Administration","🛠"]];
const nv=x=>`<button class="nv" data-nv="${x[0]}" data-go="#/${x[0]}"><span aria-hidden="true">${x[2]}</span><span>${x[1]}</span></button>`;
const Sidebar={render(){$("#side").innerHTML=`<div class="logo"><img src="assets/logo/logo.png" alt="" width="36" height="36" style="border-radius:10px">Pi-Learn</div>`+NAV.concat(MORE).map(nv).join("")}};
