---
layout: doc
title: "Fichiers et dossiers"
description: "Explication concernant le répertoire racine de ayiyoyoyo, le répertoire de exécution bin et le répertoire des données de la mini-application."
---

# Fichiers et dossiers {#dirs-and-files}

ayiyoyoyo est un logiciel vert ; tous les fichiers se trouvent dans le même répertoire, la structure générale est la suivante :

```text
ayiyoyoyo/                top-level directory (name can be anything)
    ├─ ayiyoyoyo.exe      Windows launcher (double-click this)
    ├─ ayiyoyoyo.desktop  Linux launcher entry
    ├─ ayiyoyoyo.icns     macOS icon
    ├─ ayiyoyoyo.png      fallback icon (Linux/other)
    ├─ bin/               runtime binaries and metadata
    │   ├─ ayiyoyoyo.exe  Windows runtime (single Rust exe, includes debug mode)
    │   ├─ ayiyoyoyo      Linux/macOS launcher script
    │   ├─ ayiyoyoyo.bin  Linux/macOS runtime (single Rust exe, includes debug mode)
    │   ├─ version.json   version and platform info
    │   └─ LICENSE / THIRD_PARTY_NOTICES.txt  license and third-party notices
    └─ appdata/           runtime data
        ├─ appchips/      installed mini-apps
        ├─ data/          mini-app data
        └─ wvdata/        per-app WebView data
```

Dossier racine peut être placé à n'importe quel endroit, par exemple `C:\ayiyoyoyo`. Dans les documents, `ayiyoyoyo/` désigne ce dossier racine.

::: tip Depuis 26.12.31, aucune mini-application n’est préinstallée ; `appchips/` est vide au départ et ne contient que les mini-applications installées ou créées par l’utilisateur.
:::

::: tip Lanceur
Le `ayiyoyoyo.exe` au niveau du Windows racine est un très petit lanceur ; il définit le dossier de travail comme étant le dossier racine, puis lance le programme principal dans `bin/`.

Sous Linux/macOS, `bin/ayiyoyoyo` est un script de lancement et le runtime réel est `bin/ayiyoyoyo.bin` ; lancez depuis le dossier racine ou le script pour que les fichiers de `bin/` soient trouvés correctement.
:::

## ayiyoyoyo/bin/

Contient les binaires d'exécution et les métadonnées. Lors d'une mise à jour de base, `bin/` est remplacé (l'updater télécharge et vérifie d'abord ; en cas d'échec il restaure).

ayiyoyoyo dispose d'une seule entrée d'exécution (un exécutable Rust unique) :

- Mode production : lancez `ayiyoyoyo` / `ayiyoyoyo.exe` directement
- Mode débogage : ajoutez `--debug` pour activer les journaux de débogage, DevTools, le menu contextuel par défaut et les raccourcis de débogage
- Sous Windows le runtime est `bin/ayiyoyoyo.exe` ; sous Linux/macOS `bin/ayiyoyoyo` est le script de lancement + `bin/ayiyoyoyo.bin`

### ayiyoyoyo/bin/version.json

Version actuelle de la base, plateforme et empreinte de build runtime_id, lues au démarrage et lors des mises à jour. `bin/` contient aussi `LICENSE`, `THIRD_PARTY_NOTICES.txt` et les mentions de licences tierces.

## ayiyoyoyo/appdata/

Stockage de toutes les données en temps réel.

### ayiyoyoyo/appdata/appchips/

Stockage de toutes les mini- applications installées, chaque mini-application dans un sous-répertoire dont le nom correspond à son identifiant appchip.

```text
appchips/
    ├─ <appchip-id-1>/      自己安装或新建的小应用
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

