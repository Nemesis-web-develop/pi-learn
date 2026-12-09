/* Pi-Learn – lecteur audio simulé */
// Lecteur audio simulé : avance la position toutes les 500 ms
function tick(){const D=CH[cur.a].min*40;X.t=Math.min(D,X.t+.5*S.speed);
 if(X.t>=D){A.pp();return}
 const s=$("#sk"),m=$("#tm");if(s)s.value=X.t/D*100;if(m)m.textContent=fmt(X.t)}
