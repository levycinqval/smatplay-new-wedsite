# Smart Play – version corrigée du site (prototype)

Projet R3.12 « Mon composant vitrine » – BUT MMI, parcours B.
Prototype étudiant **non officiel**, réalisé par Lévy CINQ-VAL à partir de la page d’accueil de https://www.smartplay.fr/.

Le prototype reprend la structure, les textes, le logo et les images du site actuel, puis corrige ses problèmes. **La réutilisation des logos et des photos doit être validée par Smart Play** (et par les clients cités).

## Ce qui est conservé du site actuel

En-tête (logo Smartplay, logos UE / FEDER, menu Accueil / Nos Activités / Nos réalisations / Contact/Devis, Facebook), bandeau photo « SMART PLAY est le leader de la publicité sur bus », présentation, sections Publicité sur bus et Impression numérique, Nos engagements, formulaire « Nous contacter » (mêmes champs), pied de page (mentions légales, politique de confidentialité, Suivez-nous, slogan).

## Corrections apportées

| Problème sur le site actuel | Correction |
|---|---|
| Réalisations : une image et une légende, sans histoire ni page détail | Réalisations intégrées à l’accueil, avec filtres et **une page détail par projet** : photos, client, besoin, solution, étapes, projets similaires |
| Contact en blanc sur blanc | Section contact sur fond bleu-vert et formulaire sur carte blanche, libellés visibles, contrastes AA |
| Pas de mode sombre | Bouton « Mode sombre » (préférence du système respectée, choix mémorisé, logo blanc en mode sombre) |
| Bouton Contact/Devis : blanc sur #00879D (4,2:1) | Bleu-vert assombri #00778B (5,2:1) |
| Lien actif « Accueil » en orange clair sur blanc (2,1:1) | Texte foncé et soulignement orange |
| Images sans texte alternatif | Chaque photo de réalisation est décrite |
| Menu mobile qui restait figé sur la moitié de l’écran | Panneau latéral pleine hauteur : bouton ×, touche Échap, toucher le fond, défilement bloqué, focus gardé dans le panneau |
| Formulaire sans aide ni gestion d’erreurs | Champs obligatoires signalés, exemples de format, erreurs en texte sous chaque champ, récapitulatif cliquable, choix du type de demande, confirmation |
| Pas de lien entre une réalisation et le contact | « Demander un devis similaire » préremplit le type de demande et le message |

Autres améliorations : lien d’évitement, focus visible, zones cliquables de 44 px minimum, `prefers-reduced-motion`, navigation interne gérée en JavaScript (fonctionne aussi dans un aperçu protégé), emplacement lisible si une image manque.

## Technique

HTML, CSS et JavaScript natifs, **sans framework ni bibliothèque**. Site statique, compatible GitHub Pages.

```
index.html
css/style.css
js/data.js        ← réalisations, photos et textes alternatifs
js/app.js         ← thème, menus, galerie, page détail, formulaire
images/           ← logos, photo d’accueil, illustration, pictogrammes, photos des réalisations
```

## Images

Les images viennent de smartplay.fr (captures faites dans le navigateur, puis recadrées) :

- logo Smartplay (version couleur et version blanche recréée pour le mode sombre), logos UE / FEDER ;
- photo d’accueil : bus Air Belgium (déjà assombrie par le site d’origine) ;
- illustration des bus et pictogrammes de la page Impression numérique ;
- **la première photo de 9 réalisations sur 11**. Il manque RCI et Granola, ainsi que les photos supplémentaires de chaque projet (le site en compte jusqu’à 5). Pour les ajouter : déposer le fichier dans `images/realisations/` et compléter la liste `photos` du projet dans `js/data.js`.

L’illustration « ville » et la photo de bandeau du site d’origine n’ont pas été récupérées : la section Impression utilise à la place les pictogrammes de la page Impression du site.

## À compléter avec Smart Play

- Accord pour réutiliser logos et photos, et accord des clients cités.
- Textes entre [crochets] : histoire du client, besoin, solution.
- Photos manquantes (voir ci-dessus).
- Envoi réel du formulaire : pour l’instant, aucune donnée n’est envoyée.

## Évaluation (à faire)

| Indicateur | Site actuel | Prototype |
|---|---|---|
| Score accessibilité Lighthouse | à mesurer | à mesurer |
| Erreurs WAVE | à mesurer | à mesurer |
| Contraste du formulaire | à mesurer | à mesurer |
| Navigation clavier complète | à vérifier | à vérifier |
