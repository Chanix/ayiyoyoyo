---
layout: doc
---

# Processus de développement {#workflow}

Cet article présente le processus de développement complet allant de la création à la distribution des mini-applications.

## Aperçu

```
创建 → 编写 → 调试 → 打包 → 分发
```

## 1. Créer une mini-application

Il est recommandé d’utiliser l’assistant **新建小应用** du gestionnaire pour créer. L’assistant génère automatiquement :

- l'identifiant unique de la mini-application (appchip id)
- le fichier de configuration `appchip.json`
- la structure de répertoire de base
- un fichier de traitement d'événements vide

Ouvrez le gestionnaire, cliquez sur `＋ 添加` → `新建小应用`, choisissez « Emballer site distant », « Emballer site local » ou « Partir de zéro », puis remplissez les informations.

- **Emballer site distant** : collez l'adresse web et le système détectera automatiquement le nom de site, la description et les icônes candidates ; vous pouvez modifier le nom, l'appchip id, changer les icônes candidates ou télécharger une icône locale. Lorsqu'une icône n'est pas trouvée, elle utilise un placeholder textuel ; après confirmation, créez-la et lancez-la automatiquement.
- **Emballer site local / Commencer à partir de zéro** : suivez le processus de sélection de répertoire ou de squelette vide.
- La boîte de création regroupe toutes les options appchip dans « Informations de base », « Fenêtre », « Navigateur », « Service local », « Avancé » et « Publication et données » (taille/comportement de fenêtre, navigation privée, proxy, User Agent, port/SSL, étiquettes, URL de mise à jour, etc.).
- Le gestionnaire est l’entrée pour la création (`＋ 添加` → `新建小应用`) ; DevKit gère l’exécution, le débogage, l’emballage et la suppression des données, tandis que le gestionnaire gère la présentation, l’ouverture, l’installation, la mise à jour et l’édition des étiquettes.

Voir [Démarrage rapide](/fr/getting-started).

## 2. Écrire du code

Le contenu de la mini-application se trouve dans le répertoire `webroot/`. Vous pouvez :

- écrire du HTML / CSS / JavaScript natif
- Construire avec des frameworks comme Vue / React, puis placer le produit dans `webroot/`
- Emballer directement un site existant

L'entrée est déterminée par le champ `url` de `appchip.json`. Quatre modes d'exécution sont pris en charge, voir [Modes d'exécution](/fr/run-modes).

## 3. Appeler les extensions

Dans le JS de la page, appeler les capacités d'extension fournies par la base via `__A` :

```javascript
// 读取本地文件信息
const info = await __A.fs.stat('data.json');
console.log(info);

// 读写剪贴板
const text = await __A.clipboard.getText();
await __A.clipboard.setText('Hello');
```

Toutes les méthodes d'extension sont asynchrones et nécessitent `await`.

Voir [Extensions JS et API](/fr/jsapi)

## 4. Traiter les événements

La mini-application peut répondre aux événements de fenêtre. Règle de nommage : `js/mainwin_on_<事件名>.js`

Par exemple, exécuter lorsque la chargement de la page est terminé :

```javascript
// js/mainwin_on_loaded.js
console.log('mainwin_on_loaded');
```

Ces scripts sont injectés dans la page par le framework lorsqu'un événement se déclenche et peuvent accéder à `window`, pour manipuler directement le DOM.

Les événements pris en charge sont décrits dans [Qu'est-ce qu'une mini-application](/fr/what-is-appchip#js).

## 5. Débogage

Lancez avec `--debug` (`ayiyoyoyo.exe --debug` sous Windows, `bin/ayiyoyoyo --debug` sous Linux/macOS) pour entrer en mode débogage :

- Ouvre automatiquement les DevTools du navigateur
- Affiche les journaux d'exécution et les erreurs dans le terminal/console (`--debug` sous Windows ouvre ou s'attache à une console)
- Active le menu contextuel par défaut et les raccourcis de débogage

La méthode de débogage est identique au développement front-end d'applications Web :

- **Voir les journaux** : dans le terminal/console (niveau contrôlé par `AYIYOYOYO_LOG`)
- **Ouvrir DevTools** : s'ouvre automatiquement au démarrage ; vous pouvez aussi faire un clic droit sur la page et choisir « Inspecter »
- **Rafraîchir la page** : clic droit sur la page puis « Recharger »
- **Redémarrer la mini-application** : après modification de `appchip.json` ou de changements importants, fermez la fenêtre et relancez

## 6. Compression

Utiliser la fonction « Compresser la mini-application » du DevKit pour compresser `appchips/<id>/` en zip.

Le nom de fichier du produit est fixé à `<appchip-id>.zip`.

Voir [Compression et distribution](/fr/packaging).

## 7. Distribution

Distribuer le zip ; les utilisateurs installent via deux méthodes :

- **Installation depuis un fichier** : l'utilisateur sélectionne le zip local
- **Installation depuis un lien** : l'utilisateur colle l'adresse de `update.json` (liste mise à jour) ou le lien direct du zip

Si `update_url` est configuré, le même lien peut également être utilisé pour une mise à jour ultérieure dans le menu contextuel droit du gestionnaire : « Vérifier les mises à jour » (remplacement des fichiers de programme, conservation des données de l'application), voir [Publication et mise à niveau](/fr/appchip-update).

## 8. Étiquettes et catégories

Dans le gestionnaire, menu contextuel droit sur la mini-application → « Propriétés », vous pouvez modifier les étiquettes (jusqu'à 16 maximum, chacune ne dépassant pas 12 caractères), puis sauvegarder et réécrire dans `appchip.json`. Pour des étiquettes distribuées à long terme, écrivez-les directement dans le champ `tags` de `appchip.json` du code source de la mini-application, afin d'éviter qu'elles ne soient remplacées lors de la mise à niveau.


