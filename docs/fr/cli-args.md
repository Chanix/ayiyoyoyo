---
layout: doc
---

# Paramètres de ligne de commande {#cli-args}

ayiyoyoyo prend en charge la transmission de paramètres via les paramètres de ligne de commande pour contrôler le comportement.

## Aperçu des paramètres

| Paramètres                 | Description                                                    |
|:---------------------|:--------------------------------------------------------|
| `--appchip <id>`     | Application mini à exécuter spécifiée, par défaut `__default__` (gestionnaire de mini-applications)  |
| `--http-port <port>` | Port d'écoute du service HTTP local (1-65535), attribué aléatoirement si aucun n'est spécifié   |
| `--params <text>`   | Paramètres supplémentaires pour ce lancement, transmis tels quels (séparés par des espaces) |
| `--debug`            | Mode débogage : afficher les journaux, ouvrir DevTools automatiquement, activer le menu contextuel par défaut |
| `--help`             | Afficher les informations d'aide                                            |

Les paramètres sont tous formés sous la forme `--名字 值` (séparés par des espaces, et non `=`).

## Détails des paramètres

### --appchip

Mini-application spécifiée pour s'exécuter au démarrage.

```shell
ayiyoyoyo --appchip my_appchip
```

### --params

Paramètres supplémentaires pour ce lancement (séparés par des espaces), transmis tels quels à la base ; `appchip.run` / `appchip.runWait` transmettent aussi `params` tels quels lors du lancement d'une autre mini-application.

```shell
ayiyoyoyo --appchip my_appchip --params "foo bar"
```

### --debug

Lancer en mode débogage : afficher les journaux dans le terminal/console, ouvrir DevTools automatiquement et activer le menu contextuel par défaut ainsi que les raccourcis de débogage. Sans ce paramètre, le menu contextuel par défaut est désactivé et les journaux sont coupés par défaut. Voir [Méthodes de débogage](debugging).

```shell
ayiyoyoyo --appchip my_appchip --debug
```

### --http-port

Port sur lequel le service HTTP local écoute. **Utile uniquement en mode serveur local** (`url` n'est ni `http(s)://` ni `file://`) ;
Le mode site distant et le mode fichier n'initialisent pas les services locaux, ce paramètre n'a aucun effet sur eux.

```shell
ayiyoyoyo --appchip my_appchip --http-port 18099
```

Priorité :

```
appchip.json 的 port 字段  >  --http-port  >  随机端口
```

C'est-à-dire que lorsque la mini-application elle-même spécifie `port`, ce paramètre de ligne de commande est ignoré.

::: tip Seul un port fixe donne une origine fixe.
En mode serveur local, le port détermine l'origine de la page. Si vous souhaitez utiliser des outils de stockage comme `localStorage` dans une mini-application,
Il faut fixer le port (`port` ou `--http-port` pour `appchip.json`), sinon les données à chaque démarrage deviennent invalides.
Voir [Mode d'exécution](run-modes).
:::

### --aide

Afficher les informations d'aide.

```shell
ayiyoyoyo --help
```

