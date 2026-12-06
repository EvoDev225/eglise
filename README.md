# Site 10 — Église / ONG : Notre-Dame des Flamboyants (démo)

Outil : prompt maître (skill MotionSites Web Builder). Paroisse catholique fictive, Allée des Flamboyants, Riviera 4, Cocody, Abidjan. Structure inspirée de la maquette fournie (bandeau suspendu, bloc horaires, trois cartes, mot du curé), sans rien en reprendre.
Palette « humain et chaleureux : tons terre » : ébène `#22180f`, terre `#4a3324`, brun `#6b5443`, argile `#8f5a2e`, caramel `#c08a55`, sable `#ead9bf`, crème `#f7f0e4`, lin `#fbf8f2`, olive `#4f5a30`, braise `#a6461f`, or `#e0a84a`. Titres en Fraunces (italique dorée pour la deuxième ligne), formes en arche partout (photos, dates, logo).
Action mise en avant : **les dons et les demandes de messe**, puis la participation aux événements.
Spec complète : `textes/spec.md`.

## Lancer en local

```
cd site
npm install
npm run dev        # http://localhost:4394
```

Ou depuis l'appli : aperçu `site-eglise` (.claude/launch.json).
Build statique (pour Vercel à la demande) : `npm run build` → `site/dist/`.

## Adapter à un client (1 à 2 h)

1. Modifier **`site/src/config.js`** uniquement : nom, couleurs, numéro et WhatsApp, adresse et repère, planning des messes (il alimente la carte « Prochaine messe »), blocs d'horaires, événements de l'agenda, causes de dons et avancement du chantier, intentions, sacrements, mot du curé, horaires du secrétariat.
2. Remplacer les photos dans `site/public/images/` (mêmes noms, ou changer les chemins dans config.js).
3. Pour une ONG ou une association : renommer les onglets de `config.dons` (« Faire un don » / « Devenir bénévole » par exemple) et retirer les sections `Horaires` et `Sacrements` dans `App.jsx`.

## Ce que contient la page

- **Hero, moment signature « l'arche de lumière » (0 → 2,5 s)** : la photo de la nef s'ouvre depuis une arche étroite jusqu'au plein écran, des rais de lumière dorée glissent lentement dessus, puis l'enseigne argile « Notre-Dame des Flamboyants » tombe du haut avec un léger ressort et le titre monte ligne par ligne. La carte « Prochaine messe » calcule l'heure en direct d'après le planning (« Aujourd'hui · 18 h 00 »).
- **Horaires** : bloc argile avec la statue en fondu, 4 blocs (semaine, dimanche, confessions, adoration) ; les lignes du jour sont surlignées avec la pastille « Aujourd'hui ». Boutons « Demander une intention de messe » (ouvre le formulaire sur le bon onglet) et « Rencontrer un prêtre » (WhatsApp).
- **La paroisse** : 3 cartes en arche (sacrements, catéchèse, chorale et mouvements), 4 compteurs.
- **Agenda** : filtres (liturgie, jeunes, chorale, solidarité), un événement « À la une » en grande carte photo, les autres en accordéon ; chaque événement a « Je participe » et, si besoin, « Je donne un coup de main » (message WhatsApp pré-rempli).
- **Dons & intentions** : deux onglets. Don : cause (avec jauge d'avancement du chantier) → rythme → moyen (Mobile Money, virement, sacristie) → prénom. Messe : intention → pour qui → quand → prénom. Récapitulatif sombre qui reste visible, barre de progression, puis **un seul message WhatsApp** qui reprend tout. Montant toujours libre, jamais affiché.
- Mot du curé avec la « Parole du jour », sacrements en accordéon, infos pratiques (secrétariat avec le jour en cours et « ouvert / fermé », carte adresse argile, itinéraire), bloc final « Venez comme vous êtes », pied de page avec le nom sur toute la largeur.
- Badge « Site de démonstration » : barre utilitaire (ordinateur), menu mobile, barre du bas sur téléphone, pied de page. Barre « Appeler » + « Faire un don » en bas sur téléphone.

Contrôles faits : 320, 360, 390, 768, 1024, 1280 et 1440 px sans défilement horizontal, enseigne qui ne recouvre jamais le menu, aucune erreur console, aucun prix chiffré, badge démo visible, aucun visage reconnaissable ni logo de marque, parcours don et demande de messe testés jusqu'au lien WhatsApp, prefers-reduced-motion respecté (MotionConfig « user », rais de lumière coupés), `npm run build` sans erreur.

## Captures

`node outils/capture.mjs http://localhost:4394 "eglise/captures/brut" outils/vues-eglise.json` (serveur lancé avant, depuis le dossier `10 SITES INTERNET`).
Les 7 captures du programme + 11 extras sont dans `captures/brut/`.

TikTok (carrousel, pas de vidéo pour ce site) : 7 images 1080×1920 dans `captures/tiktok/` (non versionnées), textes dans `textes/description-tiktok-ordi.md`.
Refaire : `CARROUSEL=1 node outils/laptop-video.mjs eglise/textes/video-tiktok.json`.

Crédits photos : `site/CREDITS.md`.
# eglise
