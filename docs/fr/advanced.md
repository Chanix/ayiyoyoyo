---
layout: doc
title: "Utilisation avancée"
description: "ayiyoyoyo conseils de performance, style et injection JS, raccourcis clavier, déplacement et instructions pour le développement de scripts."
---

# Utilisation avancée {#advanced}

## Performance et appels inter-processus

ayiyoyoyo fonctionne sur WebView système + hôte natif, idéal pour des outils de productivité, des outils internes et des petites applications locales ; il n'est pas adapté aux systèmes exigeant une réactivité extrême.

Les appels entre le WebView (JavaScript) et la base ont un coût (un appel transversal d'environ 1,5–2 millisecondes). Pour maximiser l'efficacité, minimisez autant que possible les allers-retours :

- Pour lire 20 petits fichiers : essayez de les regrouper en opérations par lots pour réduire les appels transversaux dans les boucles ;
- Pour suivre la disposition selon la taille de la fenêtre : ne utilisez pas `setInterval` pour le polling, mais écrivez `js/mainwin_on_resized.js`, la base en informe une fois à la fin de l'action ;
- Regroupez les opérations qui peuvent être fusionnées en une seule appel ; le calcul redondant est placé dans un processus secondaire (`__A.process`).

## Modifier le style du page

Il est possible d'interagir avec le DOM et CSS dans le JS injecté, de retirer les publicités originales du site, les modules inutiles, voire de redessiner l'interface.

Les événements après le chargement de la page peuvent être écrits dans `js/mainwin_on_loaded.js` ; notez que `__A` est injecté uniquement après le chargement de la page, surveillez `ayiyoyoyoReady` si nécessaire ou effectuez un polling sur `window.__A` (voir [Questions fréquentes](/fr/faq)).

## Raccourcis clavier et JS injecté

- **Raccourcis clavier intégrés à la page** (s'appliquent uniquement lorsque la fenêtre obtient le focus) : utilisez directement `document.addEventListener('keydown', ...)` ;
- **Raccourcis clavier globaux** (pouvant déclencher même si l'application n'est pas en première ligne) : utilisez [`__A.hotkey`](/fr/jsapi/JsapiHotkey), avec des droits purement utilisateurs, sans besoin d'administrateur ; supportent les actions intégrées (`toggle` / `show` / `hide` / `quit` / `reload`) et les appels de page en deux formats ;
- Script d'événements peut être injecté dans la page et accéder à `window`, idéal pour surveiller les événements de la page, traiter les raccourcis clavier, etc.

## Déplacement et entrées au niveau système

Le déplacement, le défilement et les clics spéciaux du Web peuvent être contrôlés par JS (les événements de navigateur tels que `dragstart` / `wheel` / `pointerdown` fonctionnent normalement dans WebView).

Lorsque vous avez besoin de simuler des entrées au niveau système comme « manipuler d'autres logiciels », la base ne dispose actuellement **pas** de modules automatisés intégrés ; vous pouvez d'abord utiliser `__A.process` pour appeler des outils externes ou des commandes système.

## Développement de script

Les scripts d'injection dans les mini-applications peuvent manipuler le DOM de la page, appeler l'extension `__A` ; de nombreuses fonctionnalités que les extensions de navigateur peuvent faire sont possibles ici, et elles peuvent également appeler les API système locales.

Utilisez ces capacités uniquement sur des mini-applications/sites que vous confiez et respectez les conditions d'utilisation du site cible.

## Ressources pédagogiques

- [Présentation de la mini-application](/fr/what-is-appchip) : champs de liste, structure de dossiers, scripts d'événements
- [Mode de fonctionnement](/fr/run-modes) : serveur distant / serveur local / fichier / HTML inline
- [Processus de développement](/fr/workflow) : de la création à la distribution
- [Extensions JS et API](/fr/jsapi) : 19 groupes de références JSAPI
- [Méthodes de débogage](/fr/debugging) : logs, DevTools, débogage distant

