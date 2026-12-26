---
layout: doc
---

# Méthodes de débogage {#debugging}

ayiyoyoyo offre une expérience de débogage identique à celle du développement web.

## Mode débogage

La fonctionnalité de débogage n’est disponible que dans **ayiyoyoyoKit.exe**. Lors de l’exécution avec `ayiyoyoyo.exe`, c’est le mode production ; aucun outil de débogage n’est fourni.

Lancer une mini-application avec ayiyoyoyoKit ouvre automatiquement :

- Une fenêtre terminal affichant les journaux d’exécution et les erreurs
- Les outils de développement du navigateur (DevTools)

## Fenêtre de terminal

La fenêtre de terminal affiche les informations de débogage de base de ayiyoyoyo.

## DevTools

DevTools est l'outil principal pour le débogage du code front-end, identique aux outils développeurs de Chrome.

### Ouverture

- **Ouverture automatique** : lors de l'initialisation avec ayiyoyoyoKit
- **Ouverture manuelle** : exécutez la mini-application avec ayiyoyoyoKit, cliquez droit sur la page et sélectionnez « Vérifier »

### Fonctions courantes

- **Console** : consulter `console.log`, exécuter du JS
- **Elements** : consulter et modifier le DOM
- **Network** : consulter les requêtes réseau
- **Sources** : débogage par points d'arrêt

Pour plus de conseils, veuillez consulter la [documentation de Chrome DevTools](https://developer.chrome.com/docs/devtools?hl=zh-cn).

## la mise à jour et la redémarrage

- **Mettre à jour la page** : clic droit sur la page, sélectionner « Mettre à jour »
- **Redémarrer la mini-application** : modifier `appchip.json`, ou apporter des modifications importantes au code, puis fermer la fenêtre et redémarrer

