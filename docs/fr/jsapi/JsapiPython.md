---
layout: doc
---

# ayiyoyoyo.api.python <Badge type="tip" text="Since 26.11.11.1" />

Support Python

Permet au frontend JS d'exécuter du code source/fichiers Python.

Contraintes et restrictions :
- L'environnement entre les scripts est isolé mutuellement ; chaque exécution crée un espace de noms nouveau ;
- La base ne injecte pas activement des objets hôtes (l'espace de noms contient uniquement \_\_name\_\_ / \_\_file\_\_ / \_\_builtins\_\_),
mais \_\_builtins\_\_ est complet ; les scripts peuvent toujours importer des modules hôtes, la source doit être confiée par eux-mêmes ;
- Les scripts peuvent importer librement n'importe quel paquet PyPI installé ;
- Aucun délai d'exécution : un cycle infini dans le script empêchera cette appel de ne jamais retourner (ne bloque pas la thread principale de la base) ;
- Les appels concurrents sont exécutés en série côté base — la redirection stdout est au niveau du processus et globale, la parallélisation provoquera des conflits ;
- La rétroaction des résultats vers JS se fait via \_\_result\_\_.

Structure de retour (toutes les méthodes sont uniformes) :
\`\`\`
{'ok': True,  'result': <\_\_result\_\_>, 'error': '', 'traceback': '', 'stdout': '...'}
{'ok': False, 'result': None, 'error': '...', 'traceback': '...', 'stdout': '...'}
\`\`\`

::: info Remarque
\_\_result\_\_ sera converti de Python → JavaScript, ne prend en charge que certains types :
|   Python   | JavaScript     |
|:------:|:-------|
| bool | boolean |
| int / float | number |
| str | string |
| list / tuple | Array |
| dict | Object |
:::
::: danger Danger
Grâce à ce module, vous pouvez exploiter les puissantes capacités de Python ; les risques sont à votre charge.
:::

## exec(pysrc) <Badge type="tip" text="Since 26.11.11.1" /> {#exec}

Exécuter un bloc de code Python et retourner des résultats structurés.

| Paramètres | Type | Description |
|:---|:---|:---|
| pysrc | string | source Python |

| Retour de valeur | Description |
|:---|:---|
| dict[str, any] | Voir la structure de retour \_\_ ci-dessus\_\_ |

```javascript
await __A.python.exec("__result__ = 12345");
```

## execFile(py_filepath) <Badge type="tip" text="Since 26.11.11.1" /> {#execFile}

Exécuter le fichier Python spécifié.

::: info Remarque
Les chemins relatifs sont analysés selon le répertoire actif du processus (appdata) ; il est recommandé de fournir un chemin absolu.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| py_filepath | string | Chemin du fichier Python |

| Retour de valeur | Description |
|:---|:---|
| dict[str, any] | Voir la structure de retour \_\_ ci-dessus\_\_ |

```javascript
await __A.python.execFile("D:/appchips/hello/plugins/hello.py");
```

