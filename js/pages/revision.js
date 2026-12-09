/* Pi-Learn – écran « revision » */
V.express=()=>`<h1>Révision Express</h1><p class="mu">Choisissez le temps dont vous disposez.</p><div class="row g8">${Object.keys(PL).map(k=>`<button class="btn ${X.plan===k?"":"s"}" data-a="plan" data-k="${k}">${k}</button>`).join("")}</div>
${X.plan?`<h2>Parcours : ${X.plan}</h2>${PL[X.plan].map(([k,m],n)=>`<div class="card row" ${lk(RT[k]+S.last)}><div class="ic" style="background:var(--ps);color:var(--p);font-weight:800">${n+1}</div><div class="fx"><b>${k}</b><div class="mu">${m} min – ${esc(CH[S.last].t)}</div></div></div>`).join("")}`:""}`;
