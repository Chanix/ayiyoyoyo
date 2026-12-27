---
layout: doc
title: "Sélection et comparaison : Pake vs ayiyoyoyo"
description: "ayiyoyoyo et Pake / PakePlus / Nativefier / WebCatalog : quelle est la différence, et quand choisir l’un ou l’autre ?"
---

# Choix et comparaison {#compare}

ayiyoyoyo n’est pas un « Pake plus petit ». Les problèmes qu’ils résolvent se chevauchent, mais leur orientation est différente :

- **Pake / PakePlus / Nativefier** : compiler une page web en un environnement de bureau indépendant ; l’accent est mis sur la packaging rapide et la petite taille.
- **ayiyoyoyo** : base de petites applications locales ; en plus d'envelopper des pages web, elle permet également aux petites applications de lire et d'écrire des fichiers locaux, de se connecter à SQLite, et fournit des fonctionnalités d'installation, de mise à jour, de rollback, d’assistant de création du gestionnaire et de création par IA (en cours de développement).

Lorsqu’il suffit d’une petite coque web minimale, Pake / PakePlus sont souvent plus adaptés ; lorsqu’on a besoin de capacités locales ou de gestion à long terme de petites applications, ayiyoyoyo est plus approprié.

## Jugement rapide

| Vos besoins | Choix le plus adapté |
|---|---|
| Besoin uniquement d’une coque web minimale, recherche de petite taille | Pake / PakePlus |
| Besoin d’un bureau web avec plusieurs comptes et espaces | WebCatalog, etc. |
| Nécessite des capacités locales telles que des fichiers locaux, SQLite, etc. | **ayiyoyoyo** |
| Nécessite l’installation, la mise à jour et le rollback de mini- applications | **ayiyoyoyo** |
| Vouloir transformer des pages web ou des outils IA en applications de bureau gérées | **ayiyoyoyo** |
| Le système est très ancien (par exemple macOS 12 Intel) ou nécessite une version verte hors ligne et portable | **ayiyoyoyo** (testé dans la liste des fonctionnalités) |

## Différence fondamentale

| Dimensions | Outils de packaging de type Pake | ayiyoyoyo |
|---|---|---|
| Positionnement | Wrapper web à compilation | Lancement local des mini- applications + gestionnaire de plateforme |
| Produit créé | Une application de bureau indépendante | Base + mini-application installable (appchip) |
| Capacités locales | Principalement coquille WebView et options navigateur | JSAPI permet d'accéder directement à des capacités locales comme fichiers, SQLite, processus, clavier, barre de titre, raccourcis rapides, etc. |
| Installation et mise à jour | Reconstruction/remplacement de l'application | Installation dans le gestionnaire, vérification des mises à jour, rollback, conservation des données |
| Méthode de création | Commande linéaire / configuration bureau | Assistant de création du gestionnaire ; canal de création par IA (en développement) |
| Mode d'exécution | Principalement via URL distante | Serveur distant / serveur local / fichiers / HTML intégré |
| Nature du projet | CLI de Pake est open source sous GPL-3.0, version bureau payante ; PakePlus est open source sous MIT | Open source sous MIT, plateforme gratuite ; services optionnels comme livraison d'applications indépendantes |
| Scénarios adaptés | Un seul point d'accès web léger suffit | Outils miniatures nécessitant une logique locale, des données, la gestion des mises à jour ou la génération par IA |

> Les fonctionnalités et tarifs de Pake / PakePlus / WebCatalog peuvent varier ; se référer aux sites officiels respectifs et aux dépôts pour plus de précisions.

## Relation avec d'autres solutions

- **Nativefier** : outil classique de conversion web vers bureau, dépôt archivé ; si vous avez besoin d'une alternative en maintenance, Pake ou ayiyoyoyo peuvent être envisagés.
- **WebCatalog** : une station de travail orientée multi-comptes et multi-espace avec un client de bureau par abonnement ; s'il faut des capacités de fichiers/database locaux, il ne les couvre pas.
- **Electron / Tauri** : ce sont des frameworks de développement, pas des produits terminaux. ayiyoyoyo utilise la WebView du système ; Electron intègre Chromium, Tauri utilise la WebView du système + Rust. Le choix du framework et le choix de la plateforme pour les mini-applications ne sont pas la même question.
- **Mode PWA/Application de Chrome / Edge** : gratuit, sans installation, idéal pour une entrée purement web ; mais il ne permet pas de lire ou d'écrire des fichiers locaux, d'accéder à des bases de données locales ou de gérer centralement les mises à jour des petites applications.

## Pourquoi pas Tauri, et comment il diffère de Tauri {#why-not-tauri}

À la fois l'édition Rust d'ayiyoyoyo et Tauri utilisent Rust avec le WebView système (WebView2 sur Windows, WebKitGTK sur Linux, WKWebView sur macOS), donc la couche de shell de fenêtre est techniquement similaire. Elles résolvent des problèmes différents : Tauri est un framework de développement d'applications, tandis qu'ayiyoyoyo est une plateforme de runtime et de gestion pour les appchips locaux.

- **Tauri** : pour « construire une seule application de bureau ». Chaque application est un projet Rust avec sa propre chaîne de compilation, configuration Tauri, commandes/plugins, ainsi que le build, le packaging, la signature et la distribution par application.
- **ayiyoyoyo** : pour « installer la base une fois, puis installer dynamiquement et gérer de petites applications ». Un appchip est un répertoire HTML/JS — aucune compilation, aucun Rust requis. La base fournit un JSAPI `__A`/`__C` partagé, un gestionnaire, un DevKit, l'installation/désinstallation/mise à jour/rollback et des applications préinstallées.

| Dimension | Tauri | ayiyoyoyo |
|---|---|---|
| Rôle | Framework de développement d'applications de bureau | Runtime + plateforme de gestion d'appchips locaux |
| Développement d'application | Un projet Rust par application ; compilé et packagé | Appchips HTML/JS ; zéro compilation, pas de Rust |
| Capacités locales | Commandes ou plugins définis par l'application, avec permissions configurées | JSAPI unifiée intégrée (fichiers, stockage, téléchargement, HTTP, processus, barre d'outils, raccourcis rapides, etc.) avec un comportement cohérent multiplateforme |
| Installation & mise à jour | Gérées par application ou via Tauri Updater | Le gestionnaire gère l'installation, la désinstallation, la mise à jour, le rollback et la préservation des données ; la base se met à jour automatiquement |
| Distribution | Chaque application est construite, signée et distribuée séparément | Une base portable + appchips installés dynamiquement |
| Dépendances runtime | WebView système (Tauri peut l'initialiser) | WebView système ; la base elle-même est un exécutable unique sans dépendance à un runtime Python ou VC++ |

Choisissez Tauri lorsque vous souhaitez construire et livrer une seule application de bureau complète et êtes prêts à maintenir son projet Rust ainsi que son système de permissions/plugins. ayiyoyoyo ne cherche pas à être un autre Tauri ; il donne aux appchips web/HTML des capacités locales et la gestion du cycle de vie sous une seule interface. Pour un simple wrapper web, Tauri ou Pake suffisent déjà — réécrire cette base pour cet usage n'aurait aucun sens. Nous conservons le shell WebView wry/tao léger afin de pouvoir contrôler pleinement la disposition portable, le protocole d'automatisation des mises à jour, la compatibilité JSAPI et les caractéristiques de taille/démarrage.

## Quand choisir ayiyoyoyo

- Les petits outils doivent pouvoir lire et écrire des fichiers locaux, SQLite, CSV ou appeler des capacités système locales ;
- Il faut intégrer plusieurs mini-applications dans un gestionnaire capable de les installer, mettre à jour, rétrograder et conserver les données ;
- Créer rapidement depuis un URL dans le gestionnaire, ou permettre à l’IA de les créer directement à l’avenir ;
- Besoin d’une version verte et portable, compatible avec les anciens systèmes ou utilisable hors ligne sur le réseau interne (dans la plage des systèmes/architecture prises en charge).

## Quand ne pas choisir ayiyoyoyo

- Un seul shell de bureau web aussi petit que possible ;
- Besoin de capacités SaaS telles que un bureau multi-comptes, espace d’équipe, synchronisation cloud, etc. ;
- Besoin d’un support officiel pour ARM64, d’une signature de code officielle ou d’un pack d’installation en un clic (actuellement encore en planification/version ultérieure).

Références : [Qu’est-ce que ayiyoyoyo](/fr/what-is-ayiyoyoyo) · [Démarrage rapide](/fr/getting-started) · [Canal de création par l’IA (en développement)](/fr/ai-create)

