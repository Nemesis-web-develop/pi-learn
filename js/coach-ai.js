/* Pi-Learn – assistant IA simulé : détecte l’intention et le chapitre, répond à partir des données du cours */
const Coach={
 find(t){t=t.toLowerCase();return CH.find(c=>t.includes(c.t.toLowerCase()))||CH[S.last]},
 reply(text){
  const t=text.toLowerCase(),c=this.find(text),u=UES[c.ue],e=esc;
  if(/qcm|quiz/.test(t)){const q=QCM.find(x=>x.ch===c.id);return `<b>QCM – ${e(c.t)}</b><br>${e(q.q)}<ol>${q.o.map(o=>`<li>${e(o)}</li>`).join("")}</ol><span class="mu">Réponse : ${q.a+1}. ${e(q.e)}</span>`}
  if(/flash|carte/.test(t))return `<b>Flashcards – ${e(c.t)}</b><ul>${FC.filter(x=>x.ch===c.id).map(f=>`<li>${e(f.f)} → ${e(f.b)}</li>`).join("")}</ul>`;
  if(/r[ée]sum/.test(t))return `<b>Résumé – ${e(c.t)}</b><ul><li>${e(c.d)}</li><li>UE ${u[0]} – ${u[1]}</li><li>Formule : ${e(u[5])}</li></ul>`;
  if(/s[ée]ance|r[ée]viser|plan/.test(t)){const m=+(t.match(/\d+/)||[20])[0];return `<b>Séance de ${m} min</b><ol>${Engine.recommend(m).map(x=>`<li>${e(x.c.t)} – ${x.why}</li>`).join("")}</ol>`}
  if(/explique|quoi|d[ée]fini|qu.est/.test(t))return `<b>${e(c.t)}</b><br>${e(c.d)}<br><span class="mu">Astuce : reformulez la définition avec vos mots, puis faites le QCM du chapitre.</span>`;
  return `Voici ce que je sais sur « ${e(c.t)} » : ${e(c.d)}<br><span class="mu">Essayez : expliquer, résumer, créer un QCM, générer des flashcards ou proposer une séance.</span>`}
};
