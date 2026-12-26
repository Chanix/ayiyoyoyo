---
layout: doc
---

# Aperçu des objets JS extensibles

Après le chargement de la fenêtre, le système ajoute l'objet `window.ayiyoyoyo` pour qu'il soit appelé par JavaScript.
La mini-application peut y accéder pour obtenir des fonctionnalités améliorées telles que l'opération des ressources locales (par exemple, l'écriture et la lecture de fichiers locaux, les rappels de messages locaux), etc.

Après création réussie de `window.ayiyoyoyo`, l'événement `ayiyoyoyoReady` sera déclenché.
Une fois cet événement déclenché, il est possible d'utiliser cet objet dans JavaScript. Sinon, une erreur se produira ; cette question peut être résolue en écoutant les événements.

```javascript
window.addEventListener('ayiyoyoyoReady', function () {
    alert('ayiyoyoyo 已就绪。');
})
```

Après le déclenchement de l'événement `ayiyoyoyoReady`, l'événement onloaded sera également déclenché, et l'on appellera le fichier js/mainwin_on_loaded.js (si il existe) situé dans le répertoire des mini-applications.

## Attributs

| Nom               | Type   | Description                 | Version   |
|--------------------|--------|----------------------|------------|
| `api`              | object | Objet d'extension JS          | 26.11.11.1 |
| `appchip_dir_data` | string | Répertoire de sauvegarde des données de la mini-application | 26.11.11.1 |
| `appchip_id`       | string | Identifiant de la mini-application         | 26.11.11.1 |
| `cwd`              | string | Répertoire de travail             | 26.11.11.1 |
| `debug`            | bool   | État de débogage             | 26.11.11.1 |
| `dir_home`         | string | Répertoire principal de l'utilisateur           | 26.11.11.1 |
| `dir_temp`         | string | Dossier temporaire du système actuel     | 26.11.11.1 |
| `pid`              | number | Numéro de processus actuel           | 26.11.11.1 |
| `platform`         | string | Plateforme webview         | 26.11.11.1 |
| `sep_env`          | string | Séparateur d'environnements variables       | 26.11.11.1 |
| `sep_path`         | string | Séparateur de chemin de dossier       | 26.11.11.1 |
| `token`            | string | Jeton                 | 26.11.11.1 |
| `version_ayiyoyoyo` | string | Version du support          | 26.12.12.1 |
| `version_python`   | string | Version Python intégrée     | 26.12.12.1 |

[//]: # (\| `os_type`            \| chaîne \| système d'exploitation \| en plan \|)

[//]: # (\| `os_arch`            \| chaîne \| architecture matérielle \| en plan \|)

## Appel et retour de l'API

Pour faciliter l'utilisation, `ayiyoyoyo` a divisé les extensions par fonction en plusieurs modules, accessibles via `window.ayiyoyoyo.api`. L'appel se fait par
la méthode telle que `window.ayiyoyoyo.api.<模块名>.<函数名>`.
Toutes les fonctions d'appel étendues retournent un Promise ; pour faciliter la compréhension, les retours de valeur dans le document sont écrits selon une approche classique.

::: info Remarque
Concernant la programmation asynchrone (par exemple : callback, then, await, async...),
Veuillez vous référer à [Documentation JavaScript](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript).
:::

ayiyoyoyo ajoute des modules et des fonctionnalités avec une attitude de non-choix ni excessivité, et les extensions existantes répondent à la plupart des scénarios d'application courants.

Si le module dont vous avez besoin n'est pas disponible, vous pouvez [formuler votre demande ici](https://github.com/Chanix/ayiyoyoyo/issues).
Nous procéderons à des mises à jour régulières pour déterminer si des ajouts sont nécessaires, et nous établirons une priorité afin de progresser progressivement vers l'amélioration.

- Correction des défauts des API existantes, priorité renforcée
- Demande importante, soulevée par plusieurs personnes, priorité renforcée
- Proposé par les contributeurs du projet, priorité renforcée

Je vous prie de m'excuser pour les limites de temps et d'énergie ; toutes les demandes seront planifiées pour être réalisées dans la mesure du possible, mais il n'est pas possible de garantir qu'elles seront effectivement exécutées ou à quel moment.

::: warning Compatibilité système
En raison des différences entre les systèmes d'exploitation, certains modules et fonctionnalités présentent des variations ou ne sont pris en charge que par des systèmes d'exploitation spécifiques.

Nous veillerons autant que possible à garantir une cohérence multiplateforme, mais les développeurs doivent tout de même prêter attention aux différences et **effectuer des tests adéquats**.
:::

## mnémotechnique

Pour simplifier la rédaction (éviter d'appuyer plusieurs fois sur les touches), on définit quelques variables prédéfinies :

```javascript
__C = window.ayiyoyoyo
__A = window.ayiyoyoyo.api
__T = window.ayiyoyoyo.token
```

Par exemple, les appels suivants sont équivalents :

```javascript
window.ayiyoyoyo.api.runtime.exit();
ayiyoyoyo.api.runtime.exit();
__A.runtime.exit();
```

