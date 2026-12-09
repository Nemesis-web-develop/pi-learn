/* Pi-Learn – écran « notes » */
V.notes=a=>{const e=X.ed==="new"?{t:"",b:""}:N.find(n=>n.id===X.ed);
return `${a!==undefined?back("#/chapter/"+a,CH[a].t):""}<h1>Notes</h1>
<div class="row g8"><button class="btn" data-a="ne">＋ Nouvelle note</button><button class="btn s" data-a="nex">Exporter (.txt)</button></div>
${e?noteEditor(e):""}
<input id="nq" type="search" placeholder="Rechercher une note…" value="${esc(X.nq||"")}" aria-label="Rechercher" style="margin:.6rem 0"><div id="nl">${nList()}</div>`};
