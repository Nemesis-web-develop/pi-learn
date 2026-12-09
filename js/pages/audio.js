/* Pi-Learn – écran « audio » */
V.audio=i=>{const c=CH[i],D=c.min*40;
return `${back("#/chapter/"+i,c.t)}<h1>Audio</h1><div class="card" style="text-align:center"><div class="ic" style="margin:0 auto .6rem;background:var(--ps);width:80px;height:80px;font-size:2.4rem">🎧</div><b>${esc(c.t)}</b><div class="mu">Voix ${S.voice} – ${S.alang}</div>
<input type="range" id="sk" min="0" max="100" value="${X.t/D*100}" aria-label="Position"><div class="row"><span id="tm" class="mu">${fmt(X.t)}</span><span class="fx"></span><span class="mu">${fmt(D)}</span></div>
<div class="row g8" style="justify-content:center"><button class="ib" data-a="pvc" aria-label="Précédent">⏮</button><button class="btn" data-a="pp">${X.play?"⏸ Pause":"▶ Lecture"}</button><button class="ib" data-a="nxc" aria-label="Suivant">⏭</button></div>
<div class="row g8" style="justify-content:center"><button class="btn s" data-a="sp">Vitesse ${S.speed}×</button><button class="btn s" data-a="vc">Voix : ${S.voice}</button><button class="btn s" data-a="la">Langue : ${S.alang}</button><button class="btn s" data-a="adl">Télécharger</button></div></div>`};
