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

Il est recommandé d'utiliser **DevKit** pour la création. DevKit est un ensemble d'outils pour développeurs qui génère automatiquement :

- l'identifiant unique de la mini-application (appchip id)
- le fichier de configuration `appchip.json`
- la structure de répertoire de base
- un fichier de traitement d'événements vide

Ouvrez DevKit, sélectionnez « Emballer site distant » ou « Emballer site local », puis remplissez les informations selon les instructions.

- **Emballer site distant** : collez l'adresse web et le système détectera automatiquement le nom de site, la description et les icônes candidates ; vous pouvez modifier le nom, l'appchip id, changer les icônes candidates ou télécharger une icône locale. Lorsqu'une icône n'est pas trouvée, elle utilise un placeholder textuel ; après confirmation, créez-la et lancez-la automatiquement.
- **Emballer site local / Commencer à partir de zéro** : suivez le processus de sélection de répertoire ou de squelette vide.
- DevKit est l'unique entrée pour la création (gestionnaire `＋ 添加` → `新建小应用…`) ; le gestionnaire s'occupe de la présentation, de l'ouverture, de l'installation, de la mise à jour et de l'édition des étiquettes.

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
// 调用 Python
const r = await __A.python.exec('__result__ = 1 + 1');
console.log(r.result);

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

Lancer avec **ayiyoyoyoKit** (`bin/ayiyoyoyoKit.exe` pour Windows, `bin/ayiyoyoyoKit.bin` pour Linux/macOS, ne pas utiliser l'entrée officielle), ce qui entraîne le mode de débogage :

- Ouvrir automatiquement les outils de développement du navigateur (DevTools)
- Ouvrir une fenêtre de terminal pour afficher le journal d'exécution et les erreurs

Les méthodes de débogage sont identiques à celles des développeurs front-end pour créer des applications Web :

- **Voir le journal** : dans la fenêtre de terminal
- **Ouvrir les outils DevTools** : ils s'ouvrent automatiquement au démarrage ; on peut également faire un clic droit sur la page de la mini-application et choisir « Vérifier »
- **Mettre à jour la page** : clic droit sur la page, sélectionner « Mettre à jour »
- **Redémarrer la mini-application** : si vous avez modifié `appchip.json` ou apporté des modifications importantes au code, il faut fermer la fenêtre et redémarrer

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

Dans le gestionnaire, menu contextuel droit sur la mini-application → « Propriétés », vous pouvez modifier les étiquettes (jusqu'à 8 maximum, chacune ne dépassant pas 12 caractères), puis sauvegarder et réécrire dans `appchip.json`. Pour des étiquettes distribuées à long terme, écrivez-les directement dans le champ `tags` de `appchip.json` du code source de la mini-application, afin d'éviter qu'elles ne soient remplacées lors de la mise à niveau.


