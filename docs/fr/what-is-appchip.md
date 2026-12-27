---
layout: doc
---

# Qu'est-ce qu'une petite application {#what-is-appchip}

La petite application (Appchip) est l'unité d'exécution sur ayiyoyoyo ; chaque petite application est une application indépendante.

## Composition de la mini-application

Une mini-application est un répertoire contenant les fichiers suivants :

```
<appchip-id>/
    ├─ appchip.json     小应用配置
    ├─ appchip.ico      Window 图标（可选）
    ├─ appchip.png      Linux  图标（可选）
    ├─ appchip.icns     MacOS  图标（可选）
    ├─ js/              事件处理脚本（可选）
    └─ webroot/         网站根目录（可选）
```

### appchip.json {#appchip-json}

Configuration de la mini-application, définissant les métadonnées et les paramètres de configuration de la mini-application. Format comme suit :

```
{
  "id": "a3f17f3a9c2e8b1d4f6a9c2e5a8b7f3a9c2e",
  "name": "我的应用",
  ... ...
}
```

Description des champs :

| Champ                                | Type   | Valeur par défaut           | Description                                                    | Version       |
|-------------------------------------|--------|------------------|---------------------------------------------------------|------------|
| `id`                                | string |                  | Identifiant unique de la mini-application                                          | 26.11.11.1 |
| `name`                              | string | $id              | Nom de la mini-application                                              | 26.11.11.1 |
| `version`                           | string | "0.0.0.1"        | Numéro de version                                                  | 26.11.11.1 |
| `description`                       | string | ""               | Description de la mini-application                                              | 26.11.11.1 |
| `tags`                              | array  | []               | Liste des étiquettes (huit maximum, chaque étiquette ne dépassant pas 12 caractères) ; le gestionnaire filtre par étiquette ; également possible de réécrire via `__A.appchip.setTags` | 26.12.27   |
| `author`                            | string | ""               | Auteur                                                    | 26.11.11.1 |
| `update_url`                        | string | null             | Adresse source d'actualisation (update.json), le menu contextuel affiche « Vérifier les mises à jour »     | 26.12.12.2 |
| `url`                               | string | "/"              | Adresse d'accès                                                | 26.11.11.1 |
| `html`                              | string | null             | Code HTML, priorité sur `url`                                 | 26.11.11.1 |
| `win_title`                         | string | "$name $version" | Titre de la fenêtre                                                | 26.11.11.1 |
| `win_width`                         | number | 800              | Largeur de la fenêtre                                                | 26.11.11.1 |
| `win_height`                        | number | 600              | Hauteur de la fenêtre                                                | 26.11.11.1 |
| `win_x`                             | number | null             | Coordonnée X en coin supérieur gauche de la fenêtre, null signifie centrage                        | 26.11.11.1 |
| `win_y`                             | number | null             | Coordonnée Y en coin supérieur gauche de la fenêtre, null signifie centrage                        | 26.11.11.1 |
| `win_min_width`                     | number | 0                | Minimum largeur fenêtre, 0 signifie pas de limitation                              | 26.11.11.1 |
| `win_min_height`                    | number | 0                | Minimum hauteur fenêtre, 0 signifie pas de limitation                              | 26.11.11.1 |
| `win_hidden`                        | bool   | false            | Masquer la fenêtre au démarrage                                          | 26.11.11.1 |
| `win_confirm_close`                 | bool   | false            | Appeiller une boîte de confirmation à la fermeture                                          | 26.11.11.1 |
| `win_on_top`                        | bool   | false            | Placer la fenêtre en haut de l'écran                                                | 26.11.11.1 |
| `win_resizable`                     | bool   | true             | Fenêtre réglable en taille                                          | 26.11.11.1 |
| `win_fullscreen`                    | bool   | false            | Démarrer en plein écran                                                | 26.11.11.1 |
| `win_close_to_tray`                 | bool   | false            | Masquer la fenêtre dans la zone de notification à la fermeture (un tray par défaut est créé si absent) | 26.12.12.1 |
| `win_transparent`                   | bool   | false            | Fenêtre transparente (arrière-plan transparent, requiert que la page configure elle-même un arrière-plan transparent)            | 26.12.12.1 |
| `win_frameless`                     | bool   | false            | Fenêtre sans bordure (sans barre de titre et sans bordure, déplacement/fermeture à gérer par la page) | 26.12.12.1 |
| `win_easy_drag`                     | bool   | false            | Fenêtre pouvant être déplacée sur toute la page (à utiliser avec `win_frameless`)             | 26.12.12.1 |
| `win_url_timeout`                   | number | 30               | Nombre de secondes d'attente de la page de site distant, 0 : navigation directe désactivée                  | 26.12.12.1 |
| `wv_open_external_links_in_browser` | bool   | true             | Ouvrir les liens target="_blank" dans le navigateur système (false : fenêtre actuelle) | 26.11.11.1 |
| `wv_allow_downloads`                | bool   | true             | Autoriser le téléchargement                                                | 26.11.11.1 |
| `wv_allow_file_urls`                | bool   | true             | Autoriser les liens de fichiers                                            | 26.11.11.1 |
| `wv_open_devtools_in_debug`         | bool   | true             | Ouvrir la fenêtre de débogage automatiquement en mode débogage                              | 26.11.11.1 |
| `wv_remote_debugging_port`          | int    | null             | Port de débogage distant                                            | 26.11.11.1 |
| `wv_drag_region_direct_target_only` | bool   | false            | Mode de correspondance de zone par glissement                                        | 26.11.11.1 |
| `wv_webview2_runtime_path`          | string | null             | Chemin du composant webview2                                       | 26.11.11.1 |
| `port`                              | int    | 0                | Numéro de port utilisé par le service local                                    | 26.11.11.1 |
| `ssl`                               | bool   | false            | Le service local utilise SSL                                        | 26.11.11.1 |
| `user_agent`                        | string | Par défaut du système         | Spécifier UserAgent                                          | 26.11.11.1 |
| `private_mode`                      | bool   | false            | Mode visiteur : pas de stockage local ni autres données du navigateur conservées                    | 26.11.11.1 |
| `proxy_server`                      | string | null             | Adresse du serveur proxy, valable uniquement sur Windows                         | 26.11.11.1 |
| `text_select`                       | bool   | true             | Autorise les caractères de la page sélectionnée                                        | 26.11.11.1 |
| `dataless`                          | bool   | false            | Ne crée pas de répertoire de données ; les attributs tels que la position de la fenêtre ne sont pas enregistrés sur le disque                    | 26.12.12.2 |

::: danger Remarque
Pour l'identifiant de la mini-application, utilisez un outil pour générer celui-ci afin d'éviter les doublons. Les identifiants commençant par `ayiyoyoyo` ou `_` sont conservés à des fins spécifiques ; ne les utilisez pas.
:::

### js/ {#js}

Stockage des scripts de traitement d'événements.

Règle de nommage : `mainwin_on_<事件名>.js`

Lorsqu'un événement correspondant est déclenché, ce fichier est lu et injecté dans la page pour exécution.

Événements pris en charge :

| Événements      | Nom de fichier                    | Moment de déclenchement                    | Version       |
|-----------|---------------------------|-----------------------------|------------|
| loaded    | `mainwin_on_loaded.js`    | Après le chargement de la fenêtre principale            | 26.11.11.1 |
| affiché     | `mainwin_on_shown.js`     | Après affichage de la fenêtre principale                | 26.11.11.1 |
| maximisé | `mainwin_on_maximized.js` | Après maximisation de la fenêtre principale              | 26.11.11.1 |
| minimisé | `mainwin_on_minimized.js` | Après minimisation de la fenêtre principale              | 26.11.11.1 |
| rétabli  | `mainwin_on_restored.js`  | Après rétablissement de la fenêtre principale depuis l'état maximisé/minimisé | 26.11.11.1 |
| déplacé     | `mainwin_on_moved.js`     | Après déplacement de la fenêtre principale                | 26.11.11.1 |
| réduit en taille   | `mainwin_on_resized.js`   | Après redimensionnement de la fenêtre principale                | 26.11.11.1 |

Le script d'événements peut accéder à `window` de la page, ce qui permet d'interagir directement avec le DOM et d'appeler les extensions.

::: tip Avertissement
L'événement moved et resized ont fait l'objet d'un anti-rollover.

Si vous devez injecter des éléments sur des pages web dont le code source est incontrôlable, cela peut être écrit dans mainwin_on_loaded.js.
:::

### webroot/

Répertoire racine du site web, où sont stockés les ressources frontales (HTML / CSS / JS / images, etc.).

- **Lors de l'empaquetage d'un site web local** : `webroot/` contient les fichiers du site, `url` est généralement `index.html`
- **Lors de l'empaquetage d'un site web distant** : il n'y a pas `webroot/`, `url` est directement l'adresse distante

### appchip.ico

Icône de mini-application, facultative. Placez-la dans le même dossier que `appchip.json`, sans avoir besoin de la déclarer dans les configurations.

