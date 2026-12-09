/* Pi-Learn – boîte de dialogue accessible (aria-modal, Échap, piégeage du focus) */
const Modal={
 open({title,body,actions=[]}){
  const el=$("#modal");Modal._a=actions;Modal._prev=document.activeElement;
  el.innerHTML=`<div class="mdl" role="dialog" aria-modal="true" aria-labelledby="mt"><h2 id="mt">${esc(title)}</h2><div>${body}</div><div class="row g8">${actions.map((a,i)=>`<button class="btn ${a.cls||""}" data-m="${i}">${esc(a.label)}</button>`).join("")}</div></div>`;
  el.hidden=false;const f=el.querySelector("input,button");if(f)f.focus()},
 close(){const el=$("#modal");el.hidden=true;el.innerHTML="";if(Modal._prev&&Modal._prev.focus)Modal._prev.focus()},
 confirm(t,fn){Modal.open({title:t,body:"",actions:[{label:"Annuler",cls:"s"},{label:"Confirmer",cls:"d",fn}]})}
};
document.addEventListener("click",e=>{const b=e.target.closest("[data-m]");
 if(b){const a=Modal._a[+b.dataset.m],i=$("#mi"),v=i?i.value:"";Modal.close();if(a.fn)a.fn(v);return}
 if(e.target.id==="modal")Modal.close()});
document.addEventListener("keydown",e=>{const m=$("#modal");if(!m||m.hidden)return;
 if(e.key==="Escape")Modal.close();
 if(e.key==="Tab"){const f=m.querySelectorAll("input,button");if(!f.length)return;const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
