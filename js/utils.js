/* ===== 6. OUTILS ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const st=c=>c.pg>=100?["Terminé","g"]:c.pg>0?["En cours","o"]:["Non commencé","n"];
const dots=n=>"●".repeat(n)+"○".repeat(3-n);
const lk=h=>`data-go="${h}" role="link" tabindex="0"`;
const fmt=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
const gp=()=>Math.round(CH.reduce((a,c)=>a+c.pg,0)/CH.length);
const back=(h,l)=>`<button class="back" data-go="${h}">← ${esc(l)}</button>`;


/* Registre des écrans : chaque fichier de js/pages/ y ajoute V.nom */
const V={};
