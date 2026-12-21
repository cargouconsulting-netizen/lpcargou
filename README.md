# Site Cargou Consulting

Site statique de 12 pages, sans framework ni étape de build. Un push sur `main` met le site en production sur Vercel.

## Pages

| Fichier | URL |
|---|---|
| `index.html` | `/` |
| `creer-mon-entreprise.html` | `/creer-mon-entreprise` |
| `piloter-mon-entreprise.html` | `/piloter-mon-entreprise` |
| `restaurateurs.html`, `artisans-prestataires.html`, `coiffure.html` | pages secteur |
| `mon-travail.html`, `autres-prestations.html`, `formations.html`, `qui-je-suis.html` | idem |
| `mentions-legales.html`, `confidentialite.html` | idem |
| `merci.html`, `404.html` | après envoi du formulaire, page introuvable |
| `diagnostic-gratuit.html` | ancienne landing page VSL, réglages dans son bloc `CONFIG` |

Les URL sans `.html` viennent de `cleanUrls` dans `vercel.json`. L'en-tête et le pied de page sont répétés dans chaque fichier.

## Formulaires

À l'envoi, `assets/formulaire.js` transmet une copie par e-mail (FormSubmit) puis redirige vers WhatsApp avec un message prérempli ; le numéro est en haut du fichier. Sans JavaScript, FormSubmit redirige vers `/merci`. Au premier envoi depuis le domaine, FormSubmit envoie un e-mail d'activation à valider. La landing `/diagnostic-gratuit` utilise Web3Forms.

## Médias

- `assets/video.js` : ouvre tout lien YouTube dans un lecteur intégré (youtube-nocookie.com). Pour ajouter une vidéo, il suffit d'un lien YouTube normal et du script dans le `<head>`.
- `assets/site/` : images WebP. `assets/fonts/` : Inter auto-hébergée (licence SIL OFL 1.1).
- `video/` (ignoré par Git) : sources de la VSL, hébergée sur YouTube.
