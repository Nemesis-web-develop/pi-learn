/* Pi-Learn – cartes de graphiques du tableau de statistiques */
const ChartCard={
 progress:()=>`<div class="card"><b>Progression sur 8 semaines</b>${Charts.line([12,18,22,25,29,33,36,38],["S1","S2","S3","S4","S5","S6","S7","S8"])}</div>`,
 qcm:()=>`<div class="card"><b>Résultats aux QCM</b><div style="margin-top:.8rem">${Charts.bars([2,5,9,14],["0–49 %","50–69 %","70–89 %","90 %+"])}</div></div>`
};
