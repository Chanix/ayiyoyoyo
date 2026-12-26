---
layout: doc
---

# Méthodes de débogage {#debugging}

ayiyoyoyo propose une expérience de débogage cohérente avec le développement web.

## Mode débogage

Lancez avec `--debug` pour entrer en mode débogage (sans ce paramètre, le mode production est utilisé) :

```shell
ayiyoyoyo --appchip __default__ --debug
```

Le mode débogage active automatiquement :

- La sortie terminal/console avec les journaux et erreurs
- Les outils de développement du navigateur (DevTools)

Lors d'un lancement depuis un terminal, les journaux y sont affichés ; sous Windows, `--debug` se rattache à une console existante ou en ouvre une nouvelle. Sans `--debug`, le menu contextuel par défaut est désactivé et les journaux sont coupés par défaut.

## Fenêtre de terminal

Le niveau de journal est contrôlé par la variable d'environnement `AYIYOYOYO_LOG` (off / error / warn / info / debug) ; les journaux sont désactivés par défaut en production.

## DevTools

DevTools est l'outil principal pour déboguer le code frontend, identique aux outils de développement de Chrome.

### Ouverture

- **Ouverture automatique** : lors du lancement avec `--debug` (désactivable via `wv_open_devtools_in_debug: false` dans `appchip.json`)
- **Ouverture manuelle** : pendant l'exécution avec `--debug`, faire un clic droit sur la page et choisir « Inspecter »

### Fonctions courantes

- **Console** : voir `console.log`, exécuter du JS
- **Elements** : voir et modifier le DOM
- **Network** : voir les requêtes réseau
- **Sources** : débogage avec points d'arrêt

Pour plus d'astuces, voir la [documentation Chrome DevTools](https://developer.chrome.com/docs/devtools?hl=zh-cn).

## Débogage à distance

Pris en charge uniquement sous Windows (WebView2), comme dans la version Python (Linux/macOS ignorent ce champ). Dans `appchip.json`, définissez `wv_remote_debugging_port` pour ouvrir un port de débogage distant :

```json
{
  "wv_remote_debugging_port": 9222
}
```

Ce champ est actif en mode production comme en mode débogage ; après avoir défini le port, connectez-vous à `http://127.0.0.1:9222/json` pour déboguer comme une application web classique.

::: warning Ne laissez pas ce champ en production
Le port s'ouvre aussi en mode production. Supprimez ce champ après le débogage, sinon vous donnez à un programme externe un accès pour contrôler la page.
:::

Ce mécanisme convient pour :

- Écrire des tests automatisés (Playwright, Selenium)
- Se connecter et déboguer avec des outils externes

## la mise à jour et la redémarrage

- **Rafraîchir la page** : en mode débogage, clic droit sur la page puis « Recharger »
- **Redémarrer la mini-application** : après modification de `appchip.json` ou de changements de code importants, fermez la fenêtre et relancez
