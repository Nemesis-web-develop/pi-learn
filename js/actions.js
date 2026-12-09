/* ===== 9. ACTIONS (délégation d’événements data-a) ===== */
const cyc=(k,l)=>{S[k]=l[(l.indexOf(S[k])+1)%l.length]};
const A={
 th(){S.theme=S.theme==="dark"?"light":"dark";theme();save()},
 fav(d){const i=+d.id;S.fav.has(i)?S.fav.delete(i):S.fav.add(i);save();draw()},
 dl(d){const i=+d.id;S.dl.has(i)?S.dl.delete(i):S.dl.add(i);toast(S.dl.has(i)?"Téléchargé (simulé)":"Retiré des téléchargements");save();draw()},
 favn(d){const n=N.find(x=>x.id===+d.id);n.fav=!n.fav;save();draw()},
 sc(d){document.getElementById(d.id).scrollIntoView({behavior:"smooth"})},
 flip(){X.flip=!X.flip;draw()},
 nx(){X.i++;X.flip=false;draw()},
 pv(){X.i=Math.max(0,X.i-1);X.flip=false;draw()},
 kn(){X.known++;A.nx()},
 ans(d){if(X.pick===null){X.pick=+d.k;{const qq=QCM.filter(q=>q.ch===cur.a)[X.qi];if(X.pick===qq.a)X.sc++;else S.err[cur.a]=(S.err[cur.a]||0)+1}draw()}},
 nq(){X.qi++;X.pick=null;draw()},
 rt(){X.qi=0;X.sc=0;X.pick=null;draw()},
 pp(){X.play=!X.play;clearInterval(tm);if(X.play)tm=setInterval(tick,500);draw()},
 sp(){cyc("speed",[0.75,1,1.25,1.5]);save();draw()},vc(){cyc("voice",["Amina","Paul"]);save();draw()},la(){cyc("alang",["FR","EN"]);save();draw()},
 adl(){toast("Audio téléchargé (simulé)")},
 pvc(){location.hash="#/audio/"+(cur.a+39)%40},nxc(){location.hash="#/audio/"+(cur.a+1)%40},
 ne(){X.ed="new";draw()},ned(d){X.ed=+d.id;draw()},nc(){X.ed=null;draw()},
 ns(){const t=$("#nt").value.trim()||"Sans titre",b=$("#nb").value;
  if(X.ed==="new")N.unshift({id:Date.now(),ch:cur.a??S.last,t,b,d:"Aujourd’hui",fav:false});else Object.assign(N.find(n=>n.id===X.ed),{t,b});
  X.ed=null;save();draw();toast("Note enregistrée")},
 nd(d){Modal.confirm("Supprimer cette note ?",()=>{N=N.filter(n=>n.id!==+d.id);save();draw();toast("Note supprimée")})},
 nex(){const u=URL.createObjectURL(new Blob([N.map(n=>`${n.t}\n${n.b}\n`).join("\n")],{type:"text/plain"})),a=document.createElement("a");a.href=u;a.download="notes-pi-learn.txt";a.click();URL.revokeObjectURL(u);toast("Export lancé")},
 plan(d){X.plan=d.k;draw()},
 tab(d){X.tab=d.k;draw()},
 add(){if((X.tab||"UE")==="Utilisateurs")Modal.open({title:"Ajouter un utilisateur",body:'<input id="mi" aria-label="Nom de l’utilisateur" placeholder="Nom">',actions:[{label:"Annuler",cls:"s"},{label:"Ajouter",fn:v=>{if(v.trim()){USERS.push([v.trim(),"Étudiant",0]);draw();toast("Utilisateur ajouté")}}}]});else toast("Disponible avec le backend (Supabase)")},
 tg(d){if(d.k==="dark")return A.th();if(d.k==="notif")return Notif.toggle();S[d.k]=!S[d.k];theme();save();draw()}
};
document.addEventListener("click",e=>{const a=e.target.closest("[data-a]");if(a){A[a.dataset.a](a.dataset);return}const g=e.target.closest("[data-go]");if(g)location.hash=g.dataset.go});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.dataset.go)location.hash=e.target.dataset.go});
document.addEventListener("input",e=>{const t=e.target;
 if(t.id==="nq"){X.nq=t.value;$("#nl").innerHTML=nList()}
 if(t.id==="sq")$("#res").innerHTML=sRes(t.value);
 if(t.id==="sk")X.t=t.value/100*CH[cur.a].min*40});
