/* Pi-Learn – écran « favoris » */
V.favs=()=>`<h1>Favoris</h1><h2>Chapitres</h2>${[...S.fav].map(i=>chRow(CH[i])).join("")||empty("Aucun chapitre favori.")}<h2>Notes</h2>${N.filter(n=>n.fav).map(noteRow).join("")||empty("Aucune note favorite.")}`;
