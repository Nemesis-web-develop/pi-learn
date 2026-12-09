/* Pi-Learn – cartes réutilisables */
// Carte de chapitre (listes, favoris, historique)
const chRow=c=>{const[s,k]=st(c),u=UES[c.ue];return `<div class="card row" ${lk("#/chapter/"+c.id)}><div class="ic" style="background:${u[3]}22">${u[4]}</div><div class="fx"><b>${esc(c.t)}</b><div class="row g8" style="margin:0"><span class="mu">${c.min} min</span><span class="mu">${dots(c.df)}</span>${c.au?'<span class="mu">🔊</span>':""}${S.dl.has(c.id)?'<span class="mu">⬇ hors ligne</span>':""}</div>${bar(c.pg,u[3])}</div><span class="t ${k}">${s}</span><button class="ib" style="color:var(--o)" data-a="fav" data-id="${c.id}" aria-label="Favori">${S.fav.has(c.id)?"★":"☆"}</button><button class="ib" data-a="dl" data-id="${c.id}" aria-label="Télécharger">${S.dl.has(c.id)?"✅":"⬇️"}</button></div>`};
// État vide illustré
const empty=m=>`<div class="card" style="text-align:center"><img src="assets/illustrations/empty.svg" alt="" width="120" height="120"><p class="mu">${m}</p></div>`;
