/* Pi-Learn – Coach IA (simulé) */
V.coach=()=>{const m=X.msgs||(X.msgs=[{a:1,h:"Bonjour ! Je peux expliquer une notion, résumer un chapitre, créer un QCM, générer des flashcards ou proposer une séance. Citez un chapitre (ex. « Dérivées »)."}]);
 return `<div class="row"><img src="assets/illustrations/coach.svg" alt="" width="64" height="64"><h1>Coach IA</h1></div><div id="chat">${m.map(x=>`<div class="msg ${x.a?"a":"u"}">${x.h}</div>`).join("")}</div>
<div class="chips">${["Explique les dérivées","Résume la récursivité","Crée un QCM sur l’ADN","Flashcards sur le DNS","Séance de 30 min"].map(c=>`<button class="btn s" data-a="chip" data-q="${esc(c)}">${esc(c)}</button>`).join("")}</div>
<div class="row"><input id="ci" aria-label="Votre message" placeholder="Posez une question…"><button class="btn" data-a="send">Envoyer</button></div>`};
function coachAsk(t){X.msgs.push({a:0,h:esc(t)},{a:1,h:Coach.reply(t)});draw();const i=$("#ci");if(i)i.focus();const c=$("#chat");if(c)c.lastElementChild.scrollIntoView()}
Object.assign(A,{send(){const t=$("#ci").value.trim();if(t)coachAsk(t)},chip(d){coachAsk(d.q)}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="ci")A.send()});
