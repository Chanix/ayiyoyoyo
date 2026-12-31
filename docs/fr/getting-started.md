---
layout: doc
title: "Démarrage rapide"
description: "Téléchargez et lancez ayiyoyoyo, découvrez le gestionnaire de mini-applications, et créez votre première mini-application."
---

# Démarrage rapide {#getting-started}

## Téléchargement

La version la plus récente est publiée uniformément sur GitHub Releases :

<https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

Actuellement disponible sous forme de fichier compressé vert pour trois plateformes (à décompresser immédiatement) :

| Plateforme | Fichier à télécharger | Description |
|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Testé sur Windows 11 |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | Testé sur macOS 12.7 Intel ; `.app` / DMG seront proposés ultérieurement |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | Testé sur deepin 23 |

- À côté de chaque asset publié figure un fichier de vérification `.sha256` ; les informations complètes sur la plateforme et les méthodes de vérification se trouvent sur [page de téléchargement](/fr/download).
- Actuellement, il s’agit d’un fichier compressé version préliminaire non signée ; les installateurs et les signatures de code seront proposés dans les versions ultérieures. Lors du premier démarrage, vous pourriez rencontrer des messages de sécurité système, ce qui est normal.
- ARM64 n’est pas encore officiellement pris en charge.

::: tip Nommage des dossiers
Décompressez dans n’importe quel dossier, par exemple `C:\ayiyoyoyo`, `/home/user/ayiyoyoyo`. Il est conseillé de ne utiliser que des lettres, des chiffres, des sous-flèches `_` et des tirets `-` pour les noms de dossiers.
:::

## Dépendances de démarrage

ayiyoyoyo a tenté de packer l'environnement de démarrage ; si le démarrage échoue, vous pouvez vérifier les dépendances système suivantes :

### Windows

Nécessite Windows 10 ou version ultérieure, avec WebView2 intégré au système. Certaines versions minimales peuvent nécessiter une installation supplémentaire ; veuillez consulter [Distribution d'applications et runtime WebView2](https://learn.microsoft.com/zh-cn/microsoft-edge/webview2/concepts/distribution?tabs=dotnetcsharp) et [Télécharger Microsoft Edge WebView2](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/consumer/).

### Linux

Nécessite WebKit2 2.22 ou version ultérieure intégrée au système sous GTK. Par exemple, sur Debian/Ubuntu :

```bash
sudo apt install gir1.2-gtk-3.0 gir1.2-webkit2-4.1
```

D'autres distributions utilisent leurs propres gestionnaires de paquets ; veuillez consulter les documents correspondants.

### macOS

Utilise WKWebView intégré au système, sans dépendances supplémentaires ; le paquet publié actuellement est la version Intel x86_64, testée fonctionnelle sur macOS 12.7.

## Démarrage

- **Windows** : double-cliquez sur `ayiyoyoyo.exe` dans le répertoire principal (lancement, qui appellera automatiquement le programme principal dans `bin/`).
- **Linux** : double-cliquez sur `ayiyoyoyo.desktop`, ou exécutez `bin/ayiyoyoyo` depuis la terminal.
- **macOS** : exécutez `bin/ayiyoyoyo` depuis la terminal (aucun paquet de double-clic pour `.app` n'est actuellement disponible).

::: tip Répertoire bin sur Linux / macOS
`bin/ayiyoyoyo` est le script de démarrage ; le programme principal réel est `bin/ayiyoyoyo.bin` ; démarrez depuis le dossier racine afin de trouver correctement les packs linguistiques et les ressources.
:::

En plus de l'interface graphique, vous pouvez également spécifier le démarrage de la mini-application via la ligne de commande, voir [paramètres de ligne de commande](/fr/cli-args).

## Présentation du gestionnaire de mini-applications

Au premier démarrage, le « gestionnaire de mini-applications » s’ouvre ; il s’agit d’une mini-application intégrée servant à gérer les autres mini-applications :

Depuis 26.12.31, aucune mini-application n’est préinstallée ; au premier lancement, le gestionnaire affiche un état vide avec Nouvelle mini-application / Installer une mini-application / Documentation.

- **Barre supérieure** : zone de recherche, tri (nom / dernière utilisation / identifiant ; croissant / décroissant), mise à jour, changement de thème, `设置`、`＋ 添加`.
  - Cliquez sur `＋ 添加` pour ouvrir le menu : `安装小应用` (installer depuis un lien ou un zip) et `新建小应用` (ouvrir l’interface de création).
- **Barre de catégories** : `全部`, `固定` et les catégories taguées (avec nombre). Vous pouvez faire défiler horizontalement la barre de catégories avec le curseur ; lorsqu'une ligne ne suffit pas, des flèches gauche/droite apparaissent.
  - La zone de recherche ne filtre que dans la catégorie actuelle ; le nombre de chaque catégorie varie selon les critères de recherche.
- **Carte de mini-application** : cliquez pour l'ouvrir ; avec le bouton droit, vous pouvez fixer/désfixer, modifier les propriétés, vérifier les mises à jour, désinstaller, etc.
- **Fenêtre des propriétés** : vous pouvez y consulter l'information et modifier les tags pour les mini-applications ordinaires (jusqu'à 16 tags, chacun ne dépassant pas 12 caractères ; appuyez sur Entrée ou cliquez sur « Ajouter » pour enregistrer). Les mini-applications intégrées n'ont pas de fichier liste indépendant ; les tags ne sont pas modifiables.

## Créer la première mini-application

1. Ouvrez le gestionnaire → `＋ 添加` → `新建小应用` pour ouvrir l’interface de création ;
2. Sélectionnez « Emballer site distant » et collez un URL publique ;
3. Attendez que l'identification automatique des nom, description et icônes candidats se termine ; vous pouvez modifier le nom, l'id appchip, l'icône et la taille de fenêtre ;
4. Cliquez pour créer : la nouvelle mini-application s'ouvrira automatiquement ; après fermeture, ouvrez-la à nouveau depuis le gestionnaire, l'état de connexion et les données restent inchangés.

Vous pouvez également choisir « Emballer le site local » ou « Commencer à partir de zéro ». Une fois créée, vous pouvez modifier les étiquettes dans le gestionnaire via le raccourci droit → « Propriétés » ; pour des étiquettes que vous souhaitez utiliser longtemps, il est conseillé d'inscrire celles-ci dans la zone `tags` de `appchip.json` (lors de l'upgrade de la mini-application, les nouvelles listes de paquets prévaudront).

## Installation et mise à jour des mini-applications

- **Installation** : `＋ 添加` → `安装小应用`, collez l'adresse `update.json` ou un lien direct zip, ou sélectionnez un zip local.
- **Mise à jour** : dans le gestionnaire, faites un raccourci droit sur la mini-application → « Vérifier les mises à jour » (upgrade uniquement, remplacement des fichiers du programme et conservation des données utilisateur).
- Les mises à jour groupées se font dans le gestionnaire, Paramètres → Mini-applications ; pour une seule mini-application : clic droit → Plus... → Vérifier les mises à jour.

Pour plus d'informations, consultez [Publication et upgrade](/fr/appchip-update).

## Migration et sauvegarde

La migration consiste simplement à copier le répertoire :

1. Fermez ayiyoyoyo ;
2. Copiez tout le répertoire principal vers un nouvel emplacement ;
3. Exécutez le fichier exécutable dans le nouvel emplacement.

Pour la sauvegarde, il suffit de sauvegarder l'intégralité du répertoire `ayiyoyoyo/` ; aucune installation n'est nécessaire, aucun enregistrement dans le registre n'est effectué, et aucun nettoyage des répertoires système n'est réalisé. Pour plus d'informations, consultez [Fichiers et répertoires](/fr/dirs-and-files).

## Désinstallation et nettoyage

- Désinstaller une mini-application : la désinstaller dans le gestionnaire, ou supprimer les correspondants `appdata/appchips/<id>`, `appdata/data/<id>`, `appdata/wvdata/<id>` après l'arrêt.
- Désinstaller complètement ayiyoyoyo : supprimez tout le répertoire racine.

