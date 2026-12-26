---
layout: doc
---

# ayiyoyoyo.api.storage <Badge type="tip" text="Since 26.12.12.1" />

Stockage clé-valeur au niveau de la mini-application.

Le but de ce module est de remplacer rapidement localStorage et de réaliser un stockage KV simple.

::: info Remarque
- L'interface de ce module correspond exactement à celle de localStorage, mais les appels sont asynchrones ;
- Aucun événement storage n'est fourni ; les écritures concurrentes dans plusieurs fenêtres sont basées sur le dernier écrivain ;
- Les données sont stockées dans appdata/data/<appchip\_id>/\_storage.json ;
- Pour garantir la cohérence des données, chaque lecture et écriture implique une opération de fichier ; de grandes quantités d'opérations fréquentes peuvent entraîner des problèmes de performance ;
- En cas de corruption de \`\_storage.json\` (non JSON / non objet), il ne continuera pas à écrire comme un stockage vide : il copiera d'abord le fichier original en
\`\_storage.json.corrupt.bak\`, et signalera une erreur lors de cette appel ; les appels ultérieurs reprendront depuis un stockage vide (les données anciennes sont conservées dans le fichier de sauvegarde).
:::

## clear() <Badge type="tip" text="Since 26.12.12.1" /> {#clear}

Vider tous les paires clé-valeur.

```javascript
await __A.storage.clear();
```

## getItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#getItem}

Lire la valeur de la clé spécifiée.

| Paramètres | Type | Description |
|:---|:---|:---|
| key | string | Clé. |

| Retour de valeur | Description |
|:---|:---|
| string \| null | Valeur ; retourne null si la clé n'existe pas. |

```javascript
const v = await __A.storage.getItem('theme');
```

## key(index) <Badge type="tip" text="Since 26.12.12.1" /> {#key}

Retourner la clé à l'index spécifié selon l'ordre d'insertion.

| Paramètres | Type | Description |
|:---|:---|:---|
| index | number | Index, à partir de 0. |

| Retour de valeur | Description |
|:---|:---|
| string \| null | Clé ; retourne null en cas de débordement. |

```javascript
const k = await __A.storage.key(0);
```

## length() <Badge type="tip" text="Since 26.12.12.1" /> {#length}

Obtenir le nombre de clés.

::: info Remarque
length est un attribut de localStorage ; ici, comme jsapi est une appel asynchrone, il est rendu en méthode.
:::

| Retour de valeur | Description |
|:---|:---|
| number | Nombre de clés. |

```javascript
const n = await __A.storage.length();
```

## removeItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#removeItem}

Supprimer la clé spécifiée.

::: info Remarque
Si la clé n'existe pas, on considère que l'opération a réussi.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| key | string | Clé. |

```javascript
await __A.storage.removeItem('theme');
```

## setItem(key, value) <Badge type="tip" text="Since 26.12.12.1" /> {#setItem}

Définir une paire clé-valeur.

::: info Remarque
value sera converti en chaîne de caractères et stocké : la chaîne de caractères est conservée telle quelle, \`null\` est stocké sous \`'null'\`, les valeurs booléennes sont stockées sous \`'true'\` / \`'false'\`,
Les autres types sont convertis selon \`str()\`. Pour la structure de stockage, utilisez d'abord JSON.stringify.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| key | string | Clé. |
| value |  | Valeur, de tout type, voir les explications ci-dessus. |

```javascript
await __A.storage.setItem('theme', 'dark');
await __A.storage.setItem('count', 42);       // 存为 '42'
await __A.storage.setItem('user', JSON.stringify({name: '张三'}));
```

