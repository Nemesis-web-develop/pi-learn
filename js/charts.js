/* Pi-Learn – graphiques SVG/CSS sans dépendance */
const Charts={
 line(v,l){const W=300,H=110,mx=Math.max(...v),p=v.map((y,i)=>[10+i*(W-20)/(v.length-1),H-10-y/mx*(H-30)]);
  return `<svg viewBox="0 0 ${W} ${H+16}" class="line" role="img" aria-label="Courbe de progression"><polyline fill="none" stroke="var(--p)" stroke-width="3" stroke-linejoin="round" points="${p.map(x=>x.join(",")).join(" ")}"/>${p.map((x,i)=>`<circle cx="${x[0]}" cy="${x[1]}" r="4" fill="var(--p)"/><text x="${x[0]}" y="${H+12}" font-size="9" text-anchor="middle" fill="var(--mu)">${l[i]}</text>`).join("")}</svg>`},
 bars(v,l){const mx=Math.max(...v);return `<div class="chart">${v.map((x,i)=>`<div><i style="height:${x/mx*100}%"></i>${l[i]}</div>`).join("")}</div>`}
};
