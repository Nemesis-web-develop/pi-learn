/* Pi-Learn – gamification : niveau, missions, défis, récompenses, badges, historique des succès */
V.quests=()=>{const L=Math.floor(ST.xp/500)+1,pc=([n,p,g,x])=>`<div class="card"><div class="row"><b class="fx">${n}</b><span class="t ${p>=g?"g":""}">+${x} XP</span></div>${bar(Math.min(100,Math.round(p/g*100)),"var(--g)")}<div class="mu">${Math.min(p,g)}/${g}</div></div>`;
return `<h1>Défis et récompenses</h1><div class="card"><div class="row"><div class="big fx">Niveau ${L}</div><span class="t o">${ST.streak} jours</span></div>${bar(ST.xp%500/5)}<div class="mu">${ST.xp} XP</div></div>
<h2>Missions du jour</h2>${MISSIONS.map(pc).join("")}<h2>Défis de la semaine</h2>${CHALLENGES.map(pc).join("")}
<h2>Récompenses par palier</h2>${REWARDS.map(([n,c],i)=>{const ok=S.claimed.includes(i);return `<div class="card row"><span class="fx">${n}<div class="mu">${c} XP</div></span><button class="btn ${ok?"s":""}" data-a="claim" data-v="${i}" ${ST.xp<c||ok?"disabled":""}>${ok?"Obtenue":ST.xp>=c?"Réclamer":"Verrouillée"}</button></div>`}).join("")}
<h2>Badges (${BADGES.filter(b=>b[2]).length}/${BADGES.length})</h2><div class="grid">${BADGES.map(b=>`<div class="card" style="text-align:center;opacity:${b[2]?1:.4}"><div style="font-size:2rem">${b[0]}</div><div class="mu">${b[1]}</div></div>`).join("")}</div>
<h2>Historique des succès</h2>${SUCCESS.map(([t,d])=>`<div class="card row"><span class="fx">${t}</span><span class="mu">${d}</span></div>`).join("")}`};
Object.assign(A,{claim(d){S.claimed.push(+d.v);save();toast("Récompense obtenue !");Sound.play("success");draw()}});
