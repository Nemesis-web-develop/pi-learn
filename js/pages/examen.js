/* Pi-Learn – mode examen : 10 questions, minuteur, correction finale */
V.exam=()=>{const E=X.ex;
 if(!E)return `<h1>Mode Examen</h1><p class="mu">10 questions, 10 minutes, correction à la fin.</p><div class="grid" style="margin-top:.8rem">${UES.map((u,i)=>`<div class="card"><b>${u[1]}</b><div class="mu">${u[0]}</div><button class="btn" style="margin-top:.6rem" data-a="exs" data-v="${i}">Lancer</button></div>`).join("")}</div>`;
 if(E.done){const s=E.qs.reduce((n,q,i)=>n+(E.ans[i]===q.a?1:0),0);
  return `<h1>Résultat</h1><div class="card" style="text-align:center"><img src="assets/illustrations/trophy.svg" alt="" width="96" height="96"><div class="big">${s}/${E.qs.length}</div><p>${s>=7?"Excellent travail !":s>=5?"Bon niveau, révisez les erreurs.":"Revoyez les chapitres concernés."}</p><button class="btn" data-a="exr">Nouvel examen</button></div><h2>Correction</h2>${E.qs.map((q,i)=>`<div class="card"><b>${esc(q.q)}</b><p>${E.ans[i]===q.a?"✓":"✗"} Votre réponse : ${E.ans[i]==null?"aucune":esc(q.o[E.ans[i]])}</p><p>Bonne réponse : ${esc(q.o[q.a])}</p><p class="mu">${esc(q.e)}</p></div>`).join("")}`}
 const q=E.qs[E.i];
 return `<div class="row"><h1 class="fx">Examen – ${UES[E.ue][1]}</h1><span class="t" id="tm" role="timer">${fmt(E.left)}</span></div><p class="mu">Question ${E.i+1}/${E.qs.length}</p>${bar(Math.round(E.i/E.qs.length*100))}<div class="card"><b>${esc(q.q)}</b>${qcmOptions(q,{pick:E.ans[E.i],reveal:false,act:"exa"})}</div><div class="row g8"><button class="btn s" data-a="exp"${E.i?"":" disabled"}>Précédent</button><button class="btn" data-a="exn">${E.i+1<E.qs.length?"Suivant":"Terminer"}</button></div>`};
Object.assign(A,{
 exs(d){const ue=+d.v;X.ex={ue,qs:QCM.filter(q=>CH[q.ch].ue===ue).sort(()=>Math.random()-.5).slice(0,10),i:0,ans:[],left:600,done:false};
  clearInterval(tm);tm=setInterval(()=>{X.ex.left--;const e=$("#tm");if(e)e.textContent=fmt(X.ex.left);if(X.ex.left<=0)A.exf()},1000);draw()},
 exa(d){X.ex.ans[X.ex.i]=+d.k;draw()},
 exn(){X.ex.i+1<X.ex.qs.length?(X.ex.i++,draw()):A.exf()},
 exp(){X.ex.i=Math.max(0,X.ex.i-1);draw()},
 exf(){clearInterval(tm);X.ex.done=true;Sound.play("success");X.ex.qs.forEach((q,i)=>{if(X.ex.ans[i]!==q.a)S.err[q.ch]=(S.err[q.ch]||0)+1});save();draw()},
 exr(){X.ex=null;draw()}
});
