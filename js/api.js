/* Pi-Learn – couche d'accès aux données. Mode « local » aujourd'hui ; pour Supabase, renseigner config et implémenter les branches signalées (mêmes signatures, résultats en Promise). */
const Api={
 mode:"local",
 config:{url:"",anonKey:""},
 async list(table){return({ue:UES,chapitres:CH,qcm:QCM,flashcards:FC,notes:N,utilisateurs:USERS})[table]||[]},
 async sync(){
  if(Api.mode!=="local")throw new Error("Supabase non configuré");
  S.lastSync=Date.now();save();return{ok:true,pushed:N.length,mode:"local"}; // Supabase : upsert des notes et de la progression ici
 }
};
