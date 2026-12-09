/* Pi-Learn – écran « flashcards » */
V.flash=i=>{const d=FC.filter(x=>x.ch===i),c=d[X.i%d.length];
return `${back("#/chapter/"+i,CH[i].t)}<h1>Flashcards</h1><p class="mu">Carte ${X.i%d.length+1}/${d.length} – connues : ${X.known}</p>${bar(Math.round((X.i%d.length+1)/d.length*100))}
${flashCard(c,X.flip)}
<div class="row g8"><button class="btn s" data-a="pv">Précédent</button><button class="btn s" data-a="flip">Retourner</button><button class="btn s" data-a="nx">Suivant</button></div>
<div class="row g8"><button class="btn" data-a="kn">✓ Marquer comme connue</button><button class="btn d" data-a="nx">À revoir</button></div>`};
