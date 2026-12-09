/* Pi-Learn – propositions de QCM (utilisées par QCM et Mode examen) ; reveal = affiche la correction */
const qcmOptions=(q,{pick,reveal,act})=>q.o.map((o,k)=>{const c=reveal?(k===q.a?"ok":k===pick?"ko":""):(k===pick?"sel":""),m=reveal?(k===q.a?"✓ ":k===pick?"✗ ":""):"";return `<button class="op ${c}" data-a="${act}" data-k="${k}" aria-pressed="${k===pick}">${m}${esc(o)}</button>`}).join("");
