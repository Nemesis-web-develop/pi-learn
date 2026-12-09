/* Pi-Learn – écran « cours » */
V.chapter=i=>{const c=CH[i],u=UES[c.ue],[s,k]=st(c);
return `${back("#/ue/"+c.ue,u[1])}<h1>${esc(c.t)}</h1><div class="row g8"><span class="t ${k}">${s}</span><span class="mu">${c.min} min</span><span class="mu">${dots(c.df)}</span></div>${bar(c.pg,u[3])}
<div class="card"><b>Sommaire</b><div class="row g8">${[["s1","Introduction"],["s2","Notions clés"],["s3","Exemple"],["s4","Résumé"]].map(x=>`<button class="btn s" data-a="sc" data-id="${x[0]}">${x[1]}</button>`).join("")}</div></div>
<h2 id="s1">Introduction</h2><p>Ce chapitre présente <b>${esc(c.t)}</b> dans l’UE ${u[1]}. Prenez ${c.min} minutes pour le lire calmement.</p>
<h2 id="s2">Notions clés</h2><div class="box v"><b>Point important</b><br>${esc(c.d)}</div><div class="box"><b>Encadré</b><br>Relisez la définition à voix haute avant de passer aux exercices.</div>
<p>Formule de référence de l’UE :</p><code>${esc(u[5])}</code>
<h2 id="s3">Exemple</h2><p>Appliquez « ${esc(c.t)} » à un cas concret de l’UE ${u[0]} et vérifiez chaque étape.</p>
<h2 id="s4">Résumé</h2><ul style="padding-left:1.2rem"><li>${esc(c.d)}</li><li>Rattaché à l’UE ${u[0]}.</li><li>Durée de révision estimée : ${c.min} min.</li></ul>
<div class="row g8"><button class="btn" data-go="#/flash/${i}">Flashcards</button><button class="btn" data-go="#/quiz/${i}">QCM</button>${c.au?`<button class="btn s" data-go="#/audio/${i}">Audio</button>`:""}<button class="btn s" data-go="#/notes/${i}">Notes</button></div>`};
