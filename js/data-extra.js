/* Pi-Learn – données complémentaires : examens, gamification, citations */
const EXAMS=()=>[[0,12],[1,19],[2,26]].map(([ue,d])=>({ue,days:Math.max(0,d-Math.floor((Date.now()-S.t0)/864e5)),date:new Date(S.t0+d*864e5)}));
const QUOTES=["Un petit effort chaque jour vaut mieux qu’une longue nuit de révision.","Ce que vous répétez aujourd’hui, vous le saurez demain.","La régularité bat l’intensité.","Chaque chapitre terminé est une victoire.","Commencez par cinq minutes : le reste suivra."];
const BADGES=[["🔥","Série de 7 jours",1],["🎯","QCM parfait",1],["📚","10 chapitres",1],["🏆","UE terminée",1],["🌙","Révision de nuit",0],["⚡","5 révisions express",0],["🧠","100 flashcards",1],["📝","10 notes",1],["🎧","Écoute 1 h",0],["🗓","Série de 30 jours",0],["🥇","Top 10",0],["🚀","Premier examen blanc",0],["💡","Question à l’IA",1],["⭐","10 favoris",0],["📈","Progression 50 %",0],["🎓","Niveau 5",0],["🤝","Entraide",0],["🔍","50 recherches",1],["🧩","Toutes les UE ouvertes",1],["💎","Niveau 10",0]];
/* [nom, progression, objectif, XP] */
const MISSIONS=[["Étudier 30 minutes",30,30,50],["Réussir 1 QCM",1,1,30],["Réviser 10 flashcards",6,10,40]];
const CHALLENGES=[["Série de 5 jours",4,5,150],["3 QCM parfaits",1,3,200],["Terminer 2 chapitres",1,2,120]];
/* [nom, XP requis] : récompenses par palier */
const REWARDS=[["Thème « Nuit étoilée »",500],["Avatar Pi doré",1000],["Badge Mentor",3000]];
const SUCCESS=[["Série de 12 jours","Aujourd’hui"],["Badge QCM parfait","Hier"],["Niveau 3 atteint","Lundi"],["UE INF101 terminée","Dimanche"]];
