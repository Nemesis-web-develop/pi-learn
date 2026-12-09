/* Pi-Learn – écran « qcm » */
V.quiz=i=>{const qs=QCM.filter(q=>q.ch===i),q=qs[X.qi];
if(!q)return `${back("#/chapter/"+i,CH[i].t)}<h1>Résultat</h1><div class="card" style="text-align:center"><div class="big">${X.sc}/${qs.length}</div><p>${X.sc===qs.length?"Parfait !":X.sc>0?"Bon travail, continuez.":"Relisez le cours puis réessayez."}</p><button class="btn" data-a="rt">Recommencer</button></div>`;
return `${back("#/chapter/"+i,CH[i].t)}<h1>QCM</h1><p class="mu">Question ${X.qi+1}/${qs.length} – score : ${X.sc}</p>${bar(Math.round(X.qi/qs.length*100),"var(--g)")}
<div class="card"><b>${esc(q.q)}</b>${qcmOptions(q,{pick:X.pick,reveal:X.pick!==null,act:"ans"})}
${X.pick!==null?`<div class="box v"><b>${X.pick===q.a?"Bonne réponse":"Mauvaise réponse"}</b><br>${esc(q.e)}</div><button class="btn" data-a="nq">${X.qi+1<qs.length?"Suivant":"Voir le score"}</button>`:""}</div>`};
