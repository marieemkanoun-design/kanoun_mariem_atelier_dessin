# Atelier de Dessin (Canvas HTML5 / JS)

## Description du projet
Application web interactive de dessin réalisée sur une seule page (`index.html`) en **HTML5, CSS3 et JavaScript pur** (sans framework), dans le cadre du module Développement Web à l'École Supérieure de Commerce de Sfax (ESCS).

## Fonctionnalités principales
- **Outils de dessin** : Pinceau fluide (`lineCap = "round"`) et gomme.
- **Choix des couleurs** : Palette de 5 couleurs rapides et sélecteur de couleur libre (`<input type="color">`).
- **Taille réglable** : Curseur de 2 à 40 px avec affichage dynamique de la valeur.
- **Nettoyage et sauvegarde** : Bouton pour effacer toute la toile et bouton pour télécharger le dessin en image `.png`.
- **Raccourcis clavier et animations CSS** : Touches `B` (Pinceau), `E` (Gomme), `+` / `-` (Taille), `S` (Sauvegarder), avec animation d'apparition et effets au survol des boutons.

## Lien vers le rendu final (GitHub Pages)
👉 [Accéder à l'application en ligne](https://marieemkanoun-design.github.io/kanoun_mariem_atelier_dessin/)

## Nouveautés explorées
- Utilisation de la balise `<canvas>` et de son contexte graphique 2D (`getContext("2d")`).
- Récupération des coordonnées de la souris dans la zone de dessin avec `e.offsetX` et `e.offsetY`.
- Exportation du dessin en fichier image téléchargeable grâce à `canvas.toDataURL("image/png")`.

## Difficultés rencontrées
1. **Fond transparent lors de la sauvegarde** : Au départ, l'image PNG téléchargée avait un fond transparent au lieu d'être blanche.
2. **Tracé saccadé** : Les traits rapides présentaient de légers espaces entre les points.

## Solutions apportées
1. **Initialisation d'un fond blanc** : Création de la fonction `remplirFondBlanc()` avec `fillRect()` au démarrage et lors de l'effacement.
2. **Lissage du trait** : Ajout de `ctx.lineCap = "round"` pour relier les segments de façon fluide et arrondie.
