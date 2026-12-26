---
layout: doc
title: "Fichiers et dossiers"
description: "Explication concernant le répertoire racine de ayiyoyoyo, le répertoire de exécution bin et le répertoire des données de la mini-application."
---

# Fichiers et dossiers {#dirs-and-files}

ayiyoyoyo est un logiciel vert ; tous les fichiers se trouvent dans le même répertoire, la structure générale est la suivante :

```text
ayiyoyoyo/                顶层目录（名字随意）
    ├─ ayiyoyoyo.exe      Windows 启动器（双击这个）
    ├─ ayiyoyoyo.desktop  Linux 启动入口
    ├─ ayiyoyoyo.icns     macOS 图标
    ├─ ayiyoyoyo.png      其他平台图标
    ├─ bin/               程序本体、启动脚本与运行时资源
    │   ├─ ayiyoyoyo / ayiyoyoyo.exe / ayiyoyoyo.bin
    │   ├─ ayiyoyoyoKit...
    │   ├─ locales/       语言包
    │   ├─ assets/        兜底图标
    │   └─ version.json   版本信息
    └─ appdata/           程序运行数据
        ├─ appchips/      小应用程序
        ├─ data/          小应用数据
        └─ wvdata/        小应用 webview 数据
```

Dossier racine peut être placé à n'importe quel endroit, par exemple `C:\ayiyoyoyo`. Dans les documents, `ayiyoyoyo/` désigne ce dossier racine.

::: tip Lanceur
Le `ayiyoyoyo.exe` au niveau du Windows racine est un très petit lanceur ; il définit le dossier de travail comme étant le dossier racine, puis lance le programme principal dans `bin/`.

Le `bin/ayiyoyoyo` sur Linux / macOS est un script de démarrage ; le véritable programme principal est `bin/ayiyoyoyo.bin` ; lancez-le depuis le dossier racine ou depuis le script afin de trouver correctement `bin/locales/` et `bin/assets/`.
:::

## ayiyoyoyo/bin/

Stockage du corps du programme et des fichiers de support en temps réel. Pour mettre à jour la base, remplacez simplement `bin/` (l'updater télécharge d'abord le checksum, et en cas d'échec, un rollback est effectué).

ayiyoyoyo dispose de deux points d'accès exécutables : **ayiyoyoyo** et **ayiyoyoyoKit** (= ayiyoyoyo + outils de débogage).

::: code-group

```text [Windows]
ayiyoyoyo.exe
ayiyoyoyoKit.exe
```

```text [Linux]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

```text [macOS]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

:::

Les fonctionnalités des deux sont identiques ; ayiyoyoyoKit ajoute quelques outils de débogage :

- Dans la fenêtre terminal, affiche des informations de débogage de bas niveau telles que les journaux d'exécution et les erreurs.
- Permet d'ouvrir les outils de développement du navigateur (DevTools).
- En cliquant avec le bouton droit dans la fenêtre principale de la petite application, un menu contextuel s'ouvre.
- Prend en charge les raccourcis du navigateur, par exemple Ctrl + page précédente/ suivante.

### ayiyoyoyo/bin/assets/

Ressources de remplacement pour les icônes des fenêtres et celles de la barre d'état :

```text
assets/
    ├─ ayiyoyoyo.ico     Windows 图标（窗口 + 托盘兜底）
    └─ ayiyoyoyo.png     其他平台的图标
```

Mini-application : lorsqu'une mini-application n'a pas son propre icône, l'icône de la barre des tâches utilise celle-ci comme fallback. **Ne supprimez pas ce dossier.**

### ayiyoyoyo/bin/locales/

Packaging linguistique intégré à l'interface : `en.json` (fallback anglais, non inclus dans le package de distribution) et `zh_hans.json` (chinois simplifié). Lors du démarrage du programme, cherchez `locales/` dans **le répertoire de travail** ; ne copiez donc pas séparément le programme principal contenu dans `bin/` pour l'exécuter, sinon les textes d'interface reviendront tous au anglais.

### ayiyoyoyo/bin/version.json

Version actuelle du framework et informations de build, lues lors du démarrage et des mises à jour.

## ayiyoyoyo/appdata/

Stockage de toutes les données en temps réel.

### ayiyoyoyo/appdata/appchips/

Stockage de toutes les mini- applications installées, chaque mini-application dans un sous-répertoire dont le nom correspond à son identifiant appchip.

```text
appchips/
    ├─ ayiyoyoyo-devkit/    预装：开发者工具（DevKit）
    ├─ ayiyoyoyo-doc/       预装：文档入口
    ├─ <appchip-id-1>/      自己装的或预装的
    ├─ <appchip-id-2>/
    └─ ...
```

::: tip Les mini- applications par défaut ne se trouvent pas dans ce dossier.
« Gestionnaire de mini-applications » (`__default__`) est une mini-application intégrée au programme, **ne** génère pas de répertoire sous `appchips/`. Vous ne verrez que `data/__default__/` et `wvdata/__default__/`, qui contiennent ses données et ses caches.
:::

### ayiyoyoyo/appdata/data/

Stockage des données de chaque mini-application, chaque mini-application dans un sous-répertoire.

```text
data/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

### ayiyoyoyo/appdata/wvdata/

Données webview de chaque mini-application (cache, cookies, localStorage, etc.), un sous-dossier par mini-application.

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

## Migration, sauvegarde et nettoyage

- Sauvegarde/migration : après avoir fermé ayiyoyoyo, copiez tout le répertoire principal ;
- Désinstaller une mini-application : supprimez `appchips/<id>`, `data/<id>`, `wvdata/<id>` ;
- Désinstallation complète : supprimez tout le répertoire principal, sans écrire dans le registre ni laisser de déchets système.

