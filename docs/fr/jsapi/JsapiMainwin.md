---
layout: doc
---

# ayiyoyoyo.api.mainwin <Badge type="tip" text="Since 26.11.11.1" />

Fournir des opérations sur la fenêtre principale, notamment l'affichage, le masquage, le déplacement, la zoom, le titre, le placement en haut de l'écran, etc.

## getHeight() <Badge type="tip" text="Since 26.11.11.1" /> {#getHeight}

Hauteur de la fenêtre d'accès.

| Retour de valeur | Description |
|:---|:---|
| number | Hauteur (pixels). |

```javascript
const h = await __A.mainwin.getHeight();
```

## getOnTop() <Badge type="tip" text="Since 26.11.11.1" /> {#getOnTop}

Vérifier si la fenêtre est en haut de l'écran.

| Retour de valeur | Description |
|:---|:---|
| boolean | Positionner en haut de la liste. |

```javascript
const onTop = await __A.mainwin.getOnTop();
```

## getState() <Badge type="tip" text="Since 26.11.11.1" /> {#getState}

Obtenir l'état actuel de la fenêtre.

| Retour de valeur | Description |
|:---|:---|
| number | État de la fenêtre : -1 Inconnu, 0 Minimisé, 1 Normal, 2 Maximisé |

```javascript
const state = await __A.mainwin.getState();
if (state === 2) console.log('窗口已最大化');
```

## getStatus() <Badge type="tip" text="Since 26.11.11.1" /> {#getStatus}

Obtenir l'état global de la fenêtre.

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| x | number | Coordonnée X de l'angle supérieur gauche de la fenêtre |
| y | number | Coordonnée Y de l'angle supérieur gauche de la fenêtre |
| width | number | Largeur de la fenêtre |
| height | number | Hauteur de la fenêtre |
| title | string | Titre de la fenêtre |
| ontop | boolean | Positionné en haut de l'écran |
| state | number | État de la fenêtre : -1 Inconnu, 0 Minimisé, 1 Normal, 2 Maximisé |

```javascript
const s = await __A.mainwin.getStatus();
console.log(s.x, s.y, s.width, s.height, s.state);
```

## getTitle() <Badge type="tip" text="Since 26.11.11.1" /> {#getTitle}

Obtenir le titre de la fenêtre.

| Retour de valeur | Description |
|:---|:---|
| string | Titre de la fenêtre actuelle. |

```javascript
const title = await __A.mainwin.getTitle();
```

## getWidth() <Badge type="tip" text="Since 26.11.11.1" /> {#getWidth}

Obtenir la largeur de la fenêtre.

| Retour de valeur | Description |
|:---|:---|
| number | Largeur (en pixels). |

```javascript
const w = await __A.mainwin.getWidth();
```

## getX() <Badge type="tip" text="Since 26.11.11.1" /> {#getX}

Obtenir l’axe X du coin supérieur gauche de la fenêtre.

| Retour de valeur | Description |
|:---|:---|
| number | Axes X. |

```javascript
const x = await __A.mainwin.getX();
```

## getY() <Badge type="tip" text="Since 26.11.11.1" /> {#getY}

Obtenir l’axe Y du coin supérieur gauche de la fenêtre.

| Retour de valeur | Description |
|:---|:---|
| number | Axes Y. |

```javascript
const y = await __A.mainwin.getY();
```

## hide() <Badge type="tip" text="Since 26.11.11.1" /> {#hide}

Masquer la fenêtre principale.

```javascript
await __A.mainwin.hide();
```

## loadCss(css) <Badge type="tip" text="Since 26.11.11.1" /> {#loadCss}

Injecter CSS.

| Paramètres | Type | Description |
|:---|:---|:---|
| css | string | Code CSS. |

```javascript
await __A.mainwin.loadCss('body { background: #000; }');
```

## loadHtml(htmlcode) <Badge type="tip" text="Since 26.11.11.1" /> {#loadHtml}

Charger le code HTML.

| Paramètres | Type | Description |
|:---|:---|:---|
| htmlcode | string | Code HTML. |

```javascript
await __A.mainwin.loadHtml('<h1>Hello</h1>');
```

## loadUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#loadUrl}

Charger une URL spécifique.

| Paramètres | Type | Description |
|:---|:---|:---|
| url | string | URL cible. |

```javascript
await __A.mainwin.loadUrl('https://example.com');
```

## maximize() <Badge type="tip" text="Since 26.11.11.1" /> {#maximize}

Maximiser la fenêtre.

```javascript
await __A.mainwin.maximize();
```

## minimize() <Badge type="tip" text="Since 26.11.11.1" /> {#minimize}

Minimiser la fenêtre.

```javascript
await __A.mainwin.minimize();
```

## move(x, y) <Badge type="tip" text="Since 26.11.11.1" /> {#move}

Déplacer la fenêtre vers les coordonnées spécifiées.

| Paramètres | Type | Description |
|:---|:---|:---|
| x | number | Axes X. |
| y | number | Axes Y. |

```javascript
await __A.mainwin.move(100, 100);
```

## reload() <Badge type="tip" text="Since 26.11.11.1" /> {#reload}

Actualiser la page actuelle.

```javascript
await __A.mainwin.reload();
```

## resize(width, height) <Badge type="tip" text="Since 26.11.11.1" /> {#resize}

Ajuster la taille de la fenêtre.

| Paramètres | Type | Description |
|:---|:---|:---|
| width | number | Nouvelle largeur. |
| height | number | Nouvelle hauteur. |

```javascript
await __A.mainwin.resize(800, 600);
```

## restore() <Badge type="tip" text="Since 26.11.11.1" /> {#restore}

Revenir à l'état normal depuis l'état maximisé/minimisé.

```javascript
await __A.mainwin.restore();
```

## setOnTop(on_top) <Badge type="tip" text="Since 26.11.11.1" /> {#setOnTop}

Définir si la fenêtre doit être en haut de l'écran.

::: info Remarque
Synchroniser pour appliquer et retourner le résultat (la couche plateforme a été traitée de manière thread-safe : dans WinForms, lors de la communication entre threads, Invoke se fait sur le thread UI ; dans GTK, c'est idle\_add),
Plus d'appels fire-and-forget avec des threads de fond ; l'ordre et les retours de valeur sont fiables.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| on_top | boolean | Positionner en haut de la liste, par défaut true. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Cause de l'échec, vide lors d'une réussite |

```javascript
const r = await __A.mainwin.setOnTop(true);
if (!r.ok) console.warn(r.msg);
```

## setTitle(title) <Badge type="tip" text="Since 26.11.11.1" /> {#setTitle}

Définir le titre de la fenêtre.

| Paramètres | Type | Description |
|:---|:---|:---|
| title | string | Nouveau titre. |

```javascript
await __A.mainwin.setTitle('我的应用');
```

## show() <Badge type="tip" text="Since 26.11.11.1" /> {#show}

Afficher la fenêtre principale.

```javascript
await __A.mainwin.show();
```

## toggleFullscreen() <Badge type="tip" text="Since 26.11.11.1" /> {#toggleFullscreen}

Passer en mode plein écran.

```javascript
await __A.mainwin.toggleFullscreen();
```

