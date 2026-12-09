/* Pi-Learn – écran Accueil / tableau de bord */
V.home=()=>{const l=CH[S.last],f=[...S.fav].slice(0,3).map(i=>CH[i]),r=Engine.recommend(15)[0],L=Math.floor(ST.xp/500)+1,ex=EXAMS().sort((a,b)=>a.days-b.days)[0],hi=new Date().getHours()<18?"Bonjour":"Bonsoir";
return `<h1>${hi}, Étudiant</h1><p class="mu">${esc(QUOTES[Math.floor(Date.now()/864e5)%QUOTES.length])}</p>
<div class="grid" style="margin-top:.8rem"><div class="card"><div class="mu">Niveau ${L}</div><div class="big">${ST.xp} XP</div>${bar(ST.xp%500/5)}</div>
<div class="card"><div class="mu">Série quotidienne</div><div class="big">${ST.streak} j</div><div class="mu">Prochain examen : ${UES[ex.ue][1]} dans ${ex.days} j</div></div>
<div class="card"><div class="mu">Progression globale</div><div class="big">${gp()} %</div>${bar(gp())}</div>
<div class="card"><div class="mu">Temps étudié aujourd’hui</div><div class="big">${ST.today} min</div>${bar(Math.round(ST.today/ST.goal*100),"var(--g)")}<div class="mu">Objectif quotidien : ${ST.goal} min</div></div></div>
<h2>Recommandation intelligente</h2><div class="card row" ${lk("#/chapter/"+r.c.id)}><div class="ic" style="background:var(--ps)">✎</div><div class="fx"><b>${esc(r.c.t)}</b><div class="mu">${r.why} – ${UES[r.c.ue][1]}</div></div><button class="btn s" data-go="#/flash/${r.c.id}">Réviser</button></div>
<h2>Continuer la dernière révision</h2>${chRow(l)}
<div class="row g8"><button class="btn" data-go="#/express">Révision Express</button><button class="btn s" data-go="#/exam">Mode examen</button><button class="btn s" data-go="#/coach">Coach IA</button></div>
<h2>Activité récente</h2>${HIST.qcm.slice(0,2).map(([i,s,t,d])=>`<div class="card row" ${lk("#/quiz/"+i)}><div class="fx"><b>QCM – ${esc(CH[i].t)}</b><div class="mu">${d}</div></div><span class="t ${s===t?"g":"o"}">${s}/${t}</span></div>`).join("")}
<h2>Calendrier</h2>${EXAMS().map(e=>`<div class="card row" ${lk("#/calendar")}><div class="ic" style="background:var(--ps)">▦</div><div class="fx"><b>Examen – ${UES[e.ue][1]}</b><div class="mu">${e.date.toLocaleDateString("fr-FR",{day:"numeric",month:"long"})}</div></div><span class="t r">J-${e.days}</span></div>`).join("")}
<h2>Badges</h2><div class="row g8">${BADGES.filter(b=>b[2]).slice(0,5).map(b=>`<span class="t" title="${b[1]}" style="font-size:1.4rem">${b[0]}</span>`).join("")}<button class="btn s" data-go="#/quests">Voir tout</button></div>
<h2>Favoris</h2>${f.map(chRow).join("")||'<p class="mu">Aucun favori pour l’instant.</p>'}`};
