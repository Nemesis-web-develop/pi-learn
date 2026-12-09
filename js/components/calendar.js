/* Pi-Learn – composant calendrier : événements du jour (examens, séances proposées) et grille du mois */
const Calendar={
 events(d){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),dt=new Date(y,m,d),o=Math.round((dt-new Date(y,m,n.getDate()))/864e5),k=[];
  EXAMS().forEach(e=>{if(e.date.toDateString()===dt.toDateString())k.push(["r","Examen : "+UES[e.ue][1]])});
  if(o>=0&&o<7)k.push(["p","Révision : "+Engine.recommend(60)[o%4].c.t]);return k},
 grid(sel){const n=new Date(),y=n.getFullYear(),m=n.getMonth(),off=(new Date(y,m,1).getDay()+6)%7,nd=new Date(y,m+1,0).getDate();
  let g=["L","M","M","J","V","S","D"].map(x=>`<b>${x}</b>`).join("")+"<span></span>".repeat(off);
  for(let d=1;d<=nd;d++)g+=`<button class="${d===n.getDate()?"td ":""}${d===sel?"sel":""}" data-a="day" data-v="${d}" aria-label="Jour ${d}">${d}<br>${Calendar.events(d).map(x=>`<i style="background:${x[0]==="r"?"var(--r)":"var(--p)"}"></i>`).join("")}</button>`;
  return `<div class="cal">${g}</div>`}
};
