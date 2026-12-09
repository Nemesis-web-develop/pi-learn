/* Pi-Learn – composant barre de progression (accessible) */
const bar=(p,c="var(--p)")=>`<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(p)}"><i style="width:${p}%;background:${c}"></i></div>`;
