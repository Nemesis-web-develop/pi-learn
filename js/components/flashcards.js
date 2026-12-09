/* Pi-Learn – carte recto/verso */
const flashCard=(c,flip)=>`<button class="fc ${flip?"bk":""}" data-a="flip" aria-label="Retourner la carte">${esc(flip?c.b:c.f)}</button>`;
