/* Pi-Learn – moteur de révision simulé : priorité = progression + erreurs + examens + temps disponible + historique */
const Engine={
 recommend(min=15){
  const soon=EXAMS().filter(e=>e.days<=21).map(e=>e.ue);
  return CH.filter(c=>c.pg<100).map(c=>{
   const f={progression:(100-c.pg)*.4,erreurs:(S.err[c.id]||0)*12,examen:soon.includes(c.ue)?25:0,temps:min<=15&&c.min<=15?10:0,historique:HIST.courses.includes(c.id)?-8:0};
   const top=Object.entries(f).sort((a,b)=>b[1]-a[1])[0][0];
   return{c,s:Object.values(f).reduce((a,b)=>a+b,0),why:{progression:"Chapitre peu avancé",erreurs:"Erreurs récentes aux QCM",examen:"Examen proche dans cette UE",temps:"Tient dans votre temps disponible",historique:"Révisé récemment"}[top]};
  }).sort((a,b)=>b.s-a.s).slice(0,min>=60?4:min>=30?3:min>=15?2:1);
 }
};
