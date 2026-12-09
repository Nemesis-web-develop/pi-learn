/* Pi-Learn – écran « calendrier » */
V.calendar=()=>{const n=new Date(),sel=X.day||n.getDate();
 return `<h1>Calendrier</h1><p class="mu">${n.toLocaleDateString("fr-FR",{month:"long",year:"numeric"})}</p>${Calendar.grid(sel)}<h2>Le ${sel}</h2>${Calendar.events(sel).map(x=>`<div class="card"><span class="t ${x[0]==="r"?"r":""}">${x[0]==="r"?"Examen":"Séance"}</span> ${esc(x[1])}</div>`).join("")||'<p class="mu">Rien de prévu ce jour.</p>'}<h2>Examens à venir</h2>${EXAMS().map(e=>`<div class="card row"><span class="fx">${UES[e.ue][1]}</span><span class="t r">J-${e.days}</span></div>`).join("")}`};
Object.assign(A,{day(d){X.day=+d.v;draw()}});
