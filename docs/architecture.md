# Architecture Pi-Learn
Scripts classiques (sans modules ni fetch) pour fonctionner en ouvrant `index.html`. Les `const` de haut niveau sont partagées entre fichiers : l'ordre de chargement dans `index.html` fait foi.

| Couche | Fichiers |
|---|---|
| Données | `data.js`, `data-extra.js` (+ copies JSON dans `data/`) |
| État | `state.js`, `storage.js`, `settings.js` |
| Accès données | `api.js` (mode local, prêt pour Supabase) |
| Moteurs | `revision-engine.js`, `coach-ai.js`, `search.js` |
| Effets | `animations.js`, `notifications.js` (sons + rappels) |
| Composants | `components/*.js` (progress, toast, cards, modal, notes, flashcards, qcm, charts, calendar, audio-player, sidebar, bottom-nav, navbar) |
| Écrans | `pages/*.js` : un écran = `V.nom = (arg) => html` + ses actions via `Object.assign(A, …)` |
| Noyau | `actions.js` (délégation `data-a`), `router.js` (hash `#/chapter/3`), `app.js` |

`pages/*.html` sont des points d'entrée (liens profonds, raccourcis PWA) qui redirigent vers `index.html#/…`.

Supabase : renseigner `Api.config`, passer `Api.mode` à `"supabase"` et implémenter `Api.list` / `Api.sync`.
