# Plan — Activités réalisées du Master

## Objectif
Remplacer dans l’onglet « Activités réalisées » le QR code et le lien Padlet par les six activités du PDF, dans le même ordre et avec les textes exacts.

## Changements
- Extraire les six affiches dans `public/activites/` et créer les données typées séparément dans `src/data/activites.ts`.
- Présenter une carte par activité, avec affiches responsives, date/lieu et texte fidèle au PDF.
- Ajouter un agrandissement accessible des affiches (fermeture par bouton, clic extérieur et Échap), sans toucher aux autres onglets.
- Supprimer les références et fichiers du QR code propre à cet onglet.

## Détails techniques
- Réutiliser les composants de bouton et fenêtre modale déjà présents, ainsi que les couleurs et styles existants.
- Vérifier l’ordre des activités, les chargements d’affiches et l’affichage sur mobile/ordinateur.
