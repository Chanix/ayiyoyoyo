---
layout: doc
---

# Mode d'exécution {#run-modes}

ayiyoyoyo prend en charge quatre modes, qui diffèrent par « source de page », « besoin de service local » et « capacités navigateurs disponibles ». Cela est déterminé par `url` de `appchip.json`
Le champ `html` le détermine.

## Aperçu des modes

| Mode       | Syntaxe de liste                        | Source de page                | Service local | Scénarios typiques                         |
|:-----------|:--------------------------------|:------------------------|:--------:|:---------------------------------|
| Serveur distant | `"url": "https://example.com/"` | Site distant                |    non    | Transformer le site web en application de bureau               |
| Serveur local | `"url": "/"` ou `"index.html"`  | Dossier `webroot/`         |  **Oui**  | Produits de build Vue / React, site web multi-fichiers |
| Fichier       | `"url": "file://index.html"`    | Fichier unique dans `webroot/` |    non    | Petite application à un seul fichier, intégrée en inline           |
| Inline       | `"html": "HTML code..."`        | Chaîne de code HTML         |    non    | Application intégrée au framework ou très petite application               |

## I. Mode serveur distant {#remote-mode}

```json
{
  "url": "https://ayiyoyoyo.pages.dev/"
}
```

Page entièrement provenant d'un site distant, ayiyoyoyo ne s'occupe que de fournir la fenêtre et les capacités locales.

- L'authentification, les cookies et IndexedDB sont stockés dans `appdata/wvdata/<小应用id>/`, un exemplaire par petite application, sans interférence — installer deux copies du même site crée deux comptes distincts.
- Pour ajouter des fonctionnalités au site, insérez un script via `js/mainwin_on_loaded.js` : les opérations DOM et l'appel à `__A` sont possibles.
- Il n'est pas nécessaire de utiliser `webroot/`.

C'est le mode le plus pratique et la façon d'utilisation la plus courante.

### Les sites lents ne sont pas considérés comme bloqués.

Si le serveur distant répond lentement, le noyau du navigateur ne peut dessiner que le fond avant que la première octet arrive ; l'utilisateur verra un bloc de vide immobile, identique à un blocage.
Donc, dans ce mode, la base devient :

1. Elle affiche d'abord une page d'attente intégrée (nom de l'application + `正在连接 <域名>` + cercle tournant), la fenêtre contient immédiatement du contenu ;
2. En arrière-plan, elle vérifie si le site est connectable (requête HEAD, timeout de 5 secondes) :
   - Si c'est connectable → navigation automatique vers le vrai site, la barre de titre affiche temporairement « Chargement en cours… » ;
   - Erreur de résolution DNS / refus de connexion / timeout de connexion → la page d'attente devient une version échouée, indique la raison et propose un bouton « Réessayer » ;
   - Seulement si la chaîne de certificats ne correspond pas (les bases de certificats utilisées par Python et le noyau du navigateur sont différentes) → la navigation continue, le noyau décide lui-même.

Si la navigation dépasse `win_url_timeout` secondes (par défaut 30) sans aboutir, elle passe à une page d'erreur et cesse de attendre indéfiniment.
Définir ce champ sur `0` permet d'arrêter l'ensemble des pages de rétention et de revenir à l'ancienne fonctionnalité « navigation directe ».

::: tip La mini-application n'a rien à faire
Les pages de rétention, les détections et les temps d'expiration sont traités par la base elle-même ; la mini-application n'a qu'à écrire `"url": "https://..."` pour être automatiquement prête.
Voir la description du champ dans [Introduction à la mini-application - appchip.json](/fr/what-is-appchip#appchip-json).
:::

## 2. Mode serveur local

```json
{
  "url": "/"
}
```

La base lance un service HTTP local (bottle) pour diffuser le répertoire `webroot/`, et les pages sont accessibles via `http://127.0.0.1:<端口>/`.

`url` prend en charge des sous-routes :

| Manière de saisir                           | Chargement effectif                                       |
|:-------------------------------|:-----------------------------------------------|
| Utiliser `"/"` ou ne pas écrire                   | `webroot/index.html` (l'accès au répertoire trouve automatiquement le document par défaut) |
| `"index.html"`                 | `webroot/index.html`                           |
| `"sub/"` ou `"sub/index.html"` | Contenu sous `webroot/sub/`                        |

**Point clé : il y a ici une véritable source HTTP (origin)**, donc toutes les capacités de navigateur nécessaires aux produits frontaux modernes sont disponibles :

- `<script type="module" src="./assets/index-xxxx.js">`
- `import()` dynamique, déploiement de code
- `fetch('./data.json')` Lecture des ressources locales
- Web Worker, WASM
- Service Worker

**Les produits de build de frameworks comme Vue / React / Svelte doivent utiliser ce mode.**

Le port est contrôlé par le champ `port` ; par défaut, `0` signifie une allocation aléatoire à chaque démarrage ; le champ `ssl` contrôle l'utilisation de https.

::: warning Le port est aléatoire
Le port peut varier à chaque démarrage, ce qui signifie que l'origine de la page change. Par conséquent, **toute mémoire du navigateur liée à l'origin devient invalide** :

- `localStorage`, `sessionStorage`, `IndexedDB`, `Cookie`

Lorsque vous avez besoin de données persistantes, utilisez uniformément [`__A.storage`](/fr/jsapi/JsapiStorage), qui est isolé par mini-application et indépendant du port.
:::

::: tip Les applications SPA doivent utiliser la routage par hash
Le mode serveur local ne renvoie actuellement pas les chemins non trouvés vers `index.html`, donc :

- Utilisez `createWebHashHistory()` avec `vue-router`, ne pas utiliser `createWebHistory()`
- Utilisez `HashRouter` avec `react-router`, ne pas utiliser `BrowserRouter`

Sinon, une mise à jour sur le chemin secondaire donnera 404.
:::

## III. Mode fichier

```json
{
  "url": "file://index.html"
}
```

`file://`, chemin par rapport à `webroot/` : la base le convertit en `file:///...` pour un chargement direct, **sans fournir aucun service local**.

Avantages : démarrage plus rapide, ne consomme pas de port, pas de processus de service.

Le prix à payer est les restrictions du navigateur sur la source `file://`. Mesures réelles (noyau de même origine Chromium / WebView2) :

| Capacités                                       | Dans file://                          |
|:-------------------------------------------|:------------------------------------|
| Inline `<script>`                            | ✅ Disponible                             |
| Inline `<script type="module">`              | ✅ Disponible                             |
| `<script type="module" src="./x.js">` externe | ❌ Non exécuté (source `null`, interceptée)    |
| `fetch('./data.json')`                     | ❌ Échec                             |
| `new Worker('./w.js')`                     | ❌ Refus (source `null`)              |
| Appel des capacités locales via `__A`                    | ✅ Disponible (passage par la passerelle de base, indépendant de la source de la page) |

Donc **le mode fichier convient uniquement aux petites applications où « tout se trouve dans un seul fichier »** : CSS et JS inline, sans référence à aucun fichier externe.

::: danger file:// Ne pas stocker avec le navigateur
Toutes les pages `file://` partagent la même source `null` ; `localStorage` n'est ni fiable, ni sûr, et transmet des données entre plusieurs mini-applications. Pour la persistance, utilisez `__A.storage`.
:::

## 4. Mode inline

```json
{
  "html": "<!DOCTYPE HTML><html><body><h1>Hello World</h1></body></html>"
}
```

Écrivez directement la chaîne HTML dans la liste ; sa priorité est supérieure à celle de `url`. Pas besoin de dossier `webroot/`, ni de services.

Idéal pour : les pages propres de la base (gestionnaire de mini-applications, page d'erreur), des pages fixes avec peu de contenu et qui ne nécessitent pas de modifications.

Comme il s'agit de chaînes écrites une fois dans la liste, elles ne conviennent pas pour contenir de gros code frontend — plus le code est volumineux, moins la liste peut être maintenue.

## Comment choisir

Choisissez selon la forme de la page, et non selon vos préférences personnelles :

| Votre produit                                 | Quel mode choisir                                 |
|:-----------------------------------------|:-------------------------------------------|
| Un site, emballé tel quel                       | Mode serveur distant                             |
| Un site, à enrichir                     | Mode serveur distant + `js/mainwin_on_loaded.js` |
| Produit `dist/` de Vue / React / Svelte     | Mode serveur local                             |
| Plusieurs fichiers JS / CSS, ressources statiques telles que des polices d'image, etc. | Mode serveur local                             |
| Un fichier HTML, avec styles et scripts intégrés en ligne         | Mode de fichier                                   |
| Une ou deux lignes d'HTML, contenu fixe                    | Mode intégré                                   |

## Règles et recommandations unifiées

Quel que soit le mode choisi, les trois points suivants s'appliquent :

1. **L'objet d'extension JS `__A` se comporte de manière identique dans les quatre modes** — l'injection a lieu après le chargement de la page, indépendamment du fait que la page provienne de quel endroit.
2. **Le script d'injection d'événements (`js/mainwin_on_*.js`) est disponible dans les quatre modes**, avec une syntaxe et un timing identiques.
3. **La persistance des données utilise uniformément [`__A.storage`](/fr/jsapi/JsapiStorage)**, sans dépendre de la sauvegarde du navigateur.

