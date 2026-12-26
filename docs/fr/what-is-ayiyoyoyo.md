---
layout: doc
title: "Qu'est-ce qu'ayiyoyoyo ?"
description: "ayiyoyoyo est une base de mini-application locale : transforme des pages web et des outils IA en mini-applications de bureau capables de lire des fichiers, exécuter Python, se connecter à SQLite, pouvant être installées et mises à jour."
---

# Qu'est-ce qu'ayiyoyoyo ? {#what-is-ayiyoyoyo}

**ayiyoyoyo est une base de mini-application locale** : transforme des pages web et des outils IA en mini-applications de bureau capables de lire des fichiers locaux, d'exécuter Python, de se connecter à SQLite, pouvant être installées et mises à jour.

En une phrase : **Ce n'est pas seulement l'empaquetage de pages web, mais aussi une plateforme d'exécution, de création et de gestion de mini-applications locales.**

![Architecture logicielle ayiyoyoyo](/soft_arch.png "ayiyoyoyo 软件架构")

## Elle se compose de quoi ?

- **Base (en temps réel)** : Interface hébergée par WebView du système, intégrant 19 groupes de JSAPI (157 méthodes) permettant au frontend d'appeler directement des capacités locales telles que Python, fichiers, SQLite, processus, clavier, barre de tâches, raccourcis rapides, etc.
- **Appchip** : Unité de fonctionnement centrale sur la base. Chaque petite application possède ses propres `appchip.json`, répertoire programme, répertoire données et répertoire données navigateur.
- **Gestionnaire de mini-applications** : Petite application par défaut. Recherche, tri, fixation, classification par étiquettes, installation, vérification des mises à jour, modification des attributs se font ici.
- **DevKit** : Suite d'outils pour petites applications, permettant l'empaquetage intelligent depuis un URL, l'empaquetage de sites locaux ou la création de petites applications à partir de zéro.
- **Protocole de distribution et de mise à niveau** : Un lien `update.json` est à la fois source de mise à niveau et lien d'installation ; la mise à niveau remplace uniquement les fichiers du programme, conserve les données utilisateur et prend en charge le rollback de la base.

## Capacités principales

- **Capacités locales** : Le JavaScript appelle Python/PyPI via `__A`, lit et écrit des fichiers, accède à SQLite, exécute des sous-processus, appelle les API système ; il peut faire tout ce qu'une page web peut faire, ainsi que des tâches locales que la page web ne peut pas accomplir.
- **Quatre modes de fonctionnement** : Mode serveur distant, mode serveur local, mode fichier, mode HTML inline, voir [Modes de fonctionnement](/fr/run-modes).
- **Cycle de vie des petites applications** : Installation (zip / lien), vérification des mises à jour, tolérance aux pannes sans destruction des fichiers existants, mise à niveau conservant les données ; le protocole de mise à jour se trouve dans [Publication et mise à niveau](/fr/appchip-update).
- **Portabilité verte** : Décompresser et utiliser immédiatement, sans écrire dans le registre, sans dépendre d'un installateur ; la migration ou la sauvegarde nécessitent simplement de copier l'intégralité du répertoire.
- **Interopérabilité multiplateformes** : Windows / Linux / macOS ; validé en conditions réelles sur macOS 12.7 Intel, deepin 23 et Windows 11 (ARM64 n'est pas encore officiellement supporté).
- **Étiquettes et classification** : Champ `tags` de `appchip.json` (jusqu'à 8, chacun ne dépassant pas 12 caractères) ; les barres de classification du gestionnaire permettent de filtrer et compter par « Tous / Fixés / Par étiquettes ».
- **Canal de création par l'IA (en développement)** : Planifié via CLI, modèles, Agent Skill et MCP pour que l'IA crée, valide, installe et gère directement les petites applications ; voir [Canal de création par l'IA](/fr/ai-create).

## Pour qui est-ce adapté

- Mini-application pour encapsuler les sites web fréquemment utilisés, tout en conservant les données d'authentification et les données locales pour l'utilisateur ;
- Développeurs souhaitant transformer des outils locaux en HTML / Python en mini-application installables et évolutives ;
- Utilisateurs cherchant un outil efficace permettant de gérer plusieurs mini-applications et de contrôler l'installation et les mises à jour ;
- Personnes souhaitant générer des outils locaux avec l'IA plutôt qu'en ajoutant une nouvelle fenêtre web (développement du canal IA).

Si vous recherchez la coque de bureau la plus simple pour les pages web, Pake / PakePlus pourraient être plus adaptés ; un comparatif complet est disponible dans [Sélection et comparaison](/fr/compare).

## Risques de sécurité

ayiyoyoyo utilise des composants navigateur intégrés au système et offre une extension permettant d'interagir avec les ressources locales, de sorte que certains logiciels de sécurité peuvent signaler des comportements à risque ; cela est déterminé par la fonctionnalité et le mode de fonctionnement, et non par un virus ou un cheval de Troie.

Les mini-applications sont fournies par ayiyoyoyo ou des tiers, et ayiyoyoyo ne peut garantir les fonctionnalités ni les objectifs de chaque mini-application. La version actuelle n'a pas de sandbox d'autorisation : les mini-applications peuvent accéder aux ressources selon les droits du utilisateur actuel ; lors de l'encapsulation de sites web distants, les pages distantes peuvent également utiliser les capacités injectées par `__A`. **N'exécutez que les mini-applications et sites web dont vous avez confiance.**

## Licence et coûts

ayiyoyoyo utilise le protocole MIT, la plateforme est gratuite et open source. Vous êtes responsable de l'utilisation du logiciel et des conséquences possibles ; ayiyoyoyo ne fournit aucune garantie, explicite ou implicite.

Si vous souhaitez soutenir le projet, vous pouvez soumettre des issues dans le dépôt, partager votre expérience d'utilisation ou sponsoriser le développement. ayiyoyoyo ~

