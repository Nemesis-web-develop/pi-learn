/* Pi-Learn – moteur de recherche instantanée (UE, chapitres, notes) */
// Recherche instantanée : UE, chapitres et notes
const sRes=q=>{q=q.toLowerCase().trim();if(!q)return '<p class="mu">Tapez pour chercher dans les UE, chapitres et notes.</p>';
 const u=UES.map((x,i)=>[x,i]).filter(([x])=>(x[0]+x[1]+x[2]).toLowerCase().includes(q)),c=CH.filter(x=>(x.t+x.d).toLowerCase().includes(q)),n=N.filter(x=>(x.t+x.b).toLowerCase().includes(q));
 return `${u.length?"<h2>UE</h2>":""}${u.slice(0,4).map(([x,i])=>`<div class="card row" ${lk("#/ue/"+i)}><div class="ic">${x[4]}</div><b>${x[1]}</b></div>`).join("")}${c.length?"<h2>Chapitres</h2>":""}${c.slice(0,6).map(chRow).join("")}${n.length?"<h2>Notes</h2>":""}${n.slice(0,4).map(x=>`<div class="card" ${lk("#/notes/"+x.ch)}><b>${esc(x.t)}</b></div>`).join("")}${u.length+c.length+n.length?"":'<p class="mu">Aucun résultat.</p>'}`};
