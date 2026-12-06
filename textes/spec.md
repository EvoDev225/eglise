# Spec — Site 10 · Paroisse Notre-Dame des Flamboyants (démo)

## Brief
- **Quoi / pour qui** : paroisse catholique fictive de la Riviera 4 (Cocody, Abidjan). Visiteur : paroissien ou nouveau venu qui cherche l'heure de la messe, un événement, ou veut donner / faire dire une messe.
- **Ambiance** : chaleureuse, lumineuse, recueillie. Programme : « Humain et chaleureux : tons terre ».
- **Action** : **événements et dons** (agenda avec « Je participe », formulaire Don / Messe à une intention → WhatsApp). Aucun montant chiffré : « montant libre ».
- **Référence** : maquette fournie (site d'une église américaine). Repris : l'enseigne suspendue en haut à gauche, la grande photo de la nef, le panneau couleur argile des horaires avec une statue à droite et un liseré vert, les 3 cartes photo, le mot du curé, les liens utiles. Rien n'est copié (nom, textes, photos).
- **Sortie** : React + Vite + Tailwind v4 + Framer Motion, contenu dans `src/config.js`. Port 4394.

## Signature : « l'arche de lumière » (0 → 2,2 s)
1. 0,0 s : fond ébène. Trois rais de lumière dorés (dégradés linéaires inclinés −18°, `mix-blend-mode: screen`) apparaissent (opacité 0 → 0,55 en 1,2 s).
2. 0,15 s : la photo de la nef s'ouvre **dans une arche** : `clip-path: inset(24% 40% 0% 40% round 9999px 9999px 0 0)` → `inset(0% 0% 0% 0% round 0 0 0 0)` en 1,5 s, ease `[0.65, 0, 0.35, 1]` ; l'image dézoome 1,18 → 1,0 en 2,2 s. Sur téléphone : `inset(30% 30% 0% 30% …)`.
3. 0,9 s : **l'enseigne** (onglet argile au bas arrondi, nom de la paroisse) descend du haut (y −110 % → 0) avec un ressort (stiffness 140, damping 11) : elle se balance légèrement avant de se poser.
4. 1,15 s : le titre monte ligne par ligne derrière un masque (0,8 s, décalage 0,1 s), la 2e ligne en Fraunces italique couleur or.
5. 1,7 s : texte + boutons ; 1,9 s : carte « Prochaine messe » (calculée à partir des horaires et de l'heure réelle).
6. En continu : les rais glissent lentement (translateX −4 % ↔ 4 %, 14 s, aller-retour). Coupé si `prefers-reduced-motion`.

## Jetons
| Jeton | Valeur | Usage |
|---|---|---|
| ebene | `#22180f` | fond hero, pied de page, texte fort |
| terre | `#4a3324` | titres sur fond clair |
| brun | `#6b5443` | texte secondaire (6,2:1 sur crème) |
| argile | `#8f5a2e` | panneau horaires, enseigne (blanc 5,7:1) |
| caramel | `#c08a55` | décor, filets |
| sable | `#ead9bf` | cartes, séparateurs |
| creme | `#f7f0e4` | fond principal |
| lin | `#fbf8f2` | cartes claires |
| olive | `#4f5a30` | liseré, badges, boutons secondaires (blanc 7,4:1) |
| braise | `#a6461f` | bouton « Faire un don » (blanc 6:1) |
| or | `#e0a84a` | accents sur fond sombre uniquement |

Typo : **Fraunces** (titres, 400/500/600 + italique 400/500, `opsz` auto), **Nunito Sans** (texte 400–800).
Titres : `clamp(44px, 11vw, 64px)` mobile → `clamp(64px, 6.4vw, 104px)` desktop, interligne 0,95, `letter-spacing: -0.02em`. Libellés : 12 px, 800, `letter-spacing: 0.16em`, capitales.
Formes : arches (coins hauts `border-radius: 999px 999px 0 0`) pour les photos de cartes, rayons 18 px pour les cartes, boutons pilule 999 px. Ombres douces brunes `0 18px 40px -18px rgb(74 51 36 / .35)`.
Gouttière : 20 / 40 / 64 px. Contenu max 1280 px.

## Sections
1. **Navigation** : barre utilitaire fine (desktop) : Annonces · Horaires · Agenda · Contact + badge démo. Barre principale : enseigne suspendue à gauche (argile, bas arrondi 22 px, « Notre-Dame des Flamboyants » en Fraunces + « Paroisse catholique · Riviera 4 »), liens La paroisse · Horaires · Agenda · Dons · Contact, boutons « Demander une messe » (contour) et « Faire un don » (braise). Au défilement : fond crème, ombre, enseigne réduite. Menu plein écran argile sur téléphone.
2. **Hero** (signature) : titre « Une maison ouverte, / une famille qui prie. », texte, boutons « Faire un don » + « Voir l'agenda », carte « Prochaine messe ».
3. **Horaires** (panneau argile + statue à droite + liseré olive) : Messes en semaine / le dimanche, Confessions, Adoration & chapelet. Jour courant surligné. Boutons « Demander une messe à une intention », « Rencontrer un prêtre ».
4. **La vie de la paroisse** : 3 cartes à photo en arche (Sacrements, Catéchèse, Chorale & mouvements).
5. **Agenda** : événement à la une (grande carte photo) + liste filtrable (Tout · Liturgie · Jeunes · Chorale · Solidarité), date en bloc, « Je participe » → WhatsApp pré-rempli.
6. **Dons & intentions** (action principale) : 2 onglets. Don : cause (Chantier de la salle paroissiale avec jauge en %, Caritas, Entretien de l'église, Quête du dimanche) → fréquence → moyen (Mobile Money, virement, à la sacristie) → prénom. Messe : intention (Action de grâce, Repos de l'âme, Santé, Anniversaire, Autre) → pour qui → date souhaitée → prénom. Récapitulatif ébène collant, jauge de progression, un message WhatsApp.
7. **Le mot du curé** + **Parole du jour** (Louis Segond 1910, domaine public).
8. **Préparer un sacrement** : accordéon (Baptême, Mariage, Première communion, Confirmation, Funérailles).
9. **Infos pratiques** : secrétariat (horaires, ouvert maintenant), adresse et repère, itinéraire, téléphone.
10. **Fin** : bande crème « Venez comme vous êtes » + pied de page ébène avec le mot-symbole.
11. **Barre mobile** : Appeler + Faire un don, ligne « Site de démonstration ».

## Copie (extraits)
- Hero : « Une maison ouverte, une famille qui prie. » / « Paroisse catholique de la Riviera 4. Chaque jour, une messe ; chaque semaine, une communauté qui chante, partage et accueille. »
- Dons : « Donner, c'est faire vivre la paroisse » / « Montant libre : vous l'indiquez au secrétariat, jamais en public. »
- Mot du curé : « Ici, personne n'est de passage. »

## Qualité
WCAG AA, focus visibles, `prefers-reduced-motion`, 320–1440 px sans défilement horizontal, aucune erreur console, aucun prix, badge démo visible, aucun visage reconnaissable ni logo.
