# ELSA - Test de pratique (Algonquin College)

Site statique sans dependance : ouvrir index.html suffit. Aucun build, aucun serveur.

## Deploiement GitHub Pages
1. Creer un depot, y envoyer le contenu du zip a la racine.
2. Settings > Pages > Source : "Deploy from a branch", branche main, dossier / (root).
3. Le questionnaire est disponible sur https://<utilisateur>.github.io/<depot>/

## Fonctionnement
- Reading : 4 categories (texte litteraire, paire de textes, deux series de textes courts).
- Writing : 5 categories (un texte chacune). Navigation libre entre categories d'une partie ; pas de retour au Reading une fois le Writing commence.
- Chronometre 0 a 2 h, orange a partir de 1 h 45, rouge au-dela de 2 h. Indicatif : pas de soumission automatique, aucun effet sur le score. Reporte dans le recapitulatif.
- Textes, questions et choix melanges a chaque fois.
- Avis en pop-up apres "Commencer" (bouton "J'ai lu et compris") ; le chronometre demarre apres.
- Avertissement rouge entre les deux parties, et note de bas de recapitulatif.
- Test recommencable a volonte, sans historique ni numerotation des essais.

## Modifier les questions
Tout est dans assets/data.js (stimuli + questions rattachees par `s`).

## Notation
Chaque partie (Reading, Writing) est notee sur 400. Chaque question a une difficulte (1 facile, 2 moyenne, 3 difficile,
table DIFF en bas de assets/data.js, estimation de l'auteur, modifiable) et un poids (x1, x1.5, x2, constante WEIGHTS
dans assets/app.js). Score = poids des bonnes reponses / poids total x 400. Note de passage : 300 sur 400 dans chacune
des deux parties, sans addition (constantes MAX et PASS). Ce seuil et ces poids sont propres a cet outil
d'entrainement, ils ne sont pas officiels. Le vrai ELSA est adaptatif et sa ponderation n'est pas publique.
