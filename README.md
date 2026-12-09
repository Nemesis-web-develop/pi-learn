# Pi-Learn – prototype frontend
Ouvrez `index.html` (dossier extrait) ou `Pi-Learn.html` (version tout-en-un, idéale sur téléphone). Aucune dépendance.
21 écrans : splash, accueil, UE, chapitres, lecture, notes, flashcards, QCM, audio, recherche, historique, favoris, statistiques, calendrier, coach IA, révision express, mode examen, défis et récompenses, profil, paramètres, administration.
Voir `docs/`. PWA : `manifest.json` + `sw.js` (actifs en HTTPS ou sur localhost uniquement).

## Mise en ligne (5 minutes, gratuit)
1. **Netlify** : netlify.com/drop → glissez le dossier `Pi-Learn`. **Cloudflare Pages** ou **GitHub Pages** fonctionnent aussi (aucun build).
2. HTTPS est fourni automatiquement : la PWA et le mode hors ligne s'activent.
3. Fichier `_headers` : en-têtes de sécurité (Netlify, Cloudflare Pages). Sur GitHub Pages, ils sont ignorés sans effet néfaste.
4. Après déploiement, remplacez `og:image` dans `index.html` par l'URL absolue de votre site pour les aperçus de partage.
# pi-learn
