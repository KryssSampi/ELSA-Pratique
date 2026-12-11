# ELSA - Test de pratique

Site statique d'entraînement indépendant, en français, pour les parties Reading et Writing. Il s'ouvre directement dans un navigateur et ne nécessite ni installation, ni dépendance, ni compilation.

**[Visiter le site](https://krysssampi.github.io/ELSA-Pratique/)**

[![GitHub Pages](https://img.shields.io/github/deployments/KryssSampi/ELSA-Pratique/github-pages?label=GitHub%20Pages&logo=github)](https://krysssampi.github.io/ELSA-Pratique/)
[![Dernière version](https://img.shields.io/github/v/release/KryssSampi/ELSA-Pratique?label=version)](https://github.com/KryssSampi/ELSA-Pratique/releases)
[![Site statique](https://img.shields.io/badge/site-statique-blue)](https://github.com/KryssSampi/ELSA-Pratique)

## Présentation

- **Reading** : 20 questions réparties en quatre catégories (texte littéraire, paire de textes et deux séries de textes courts).
- **Writing** : 25 questions réparties en cinq catégories.
- Textes, questions et choix mélangés à chaque essai.
- Navigation entre les catégories d'une même partie ; le Reading n'est plus accessible une fois le Writing commencé.
- Chronomètre indicatif de deux heures, sans soumission automatique ni effet sur le score.
- Correction détaillée, explications et score estimé sur 400 pour chaque partie.
- Essais recommençables ; aucun historique n'est conservé.

## Utilisation

Ouvrir [`index.html`](./index.html) dans un navigateur moderne. Le site peut aussi être servi depuis n'importe quel hébergement statique.

## Modifier les questions

Les textes, questions, choix de réponse et explications se trouvent dans [`assets/data.js`](./assets/data.js). L'application et sa logique de notation sont dans [`assets/app.js`](./assets/app.js) ; les styles sont dans [`assets/style.css`](./assets/style.css).

## Notation

Chaque partie est notée séparément sur 400 ; le seuil de réussite de cet outil est de 300 sur 400 dans chacune. Les poids estimés sont ×1 (facile), ×1,5 (moyenne) et ×2 (difficile). Le chronomètre n'influence pas le score.

**Important :** cet outil est indépendant et n'est affilié ni à Algonquin College ni au College Board. Il ne reproduit pas le test ELSA officiel : celui-ci est adaptatif et sa pondération n'est pas publique. Les difficultés, poids et seuil de réussite de ce site sont des estimations propres à l'outil d'entraînement et ne sont pas officiels.
