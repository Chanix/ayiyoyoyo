---
layout: doc
---

# ayiyoyoyo.api.sqlite3 <Badge type="tip" text="Since 26.11.11.1" />

Opérations de base de données SQLite.

Fournit des capacités de connexion, de requêtes, d'exécution, de contrôle des transactions, etc., à la base de données SQLite.

La connexion est identifiée par un ID entier ; le frontend enregistre cet ID pour pouvoir l'utiliser lors des appels ultérieurs.
Toutes les méthodes retournent des résultats structurés ; en cas d'échec, la différence est indiquée par le champ ok, sans levée d'exception.

Les BLOB (\\`bytes\`) dans les résultats de requête sont retournés sous forme de chaînes base64 (récupérables avec \\`fs.writeBase64\` en fichiers),
Cela ne provoque pas d'erreur lors de l'appel complet.

Les appels concurrents sur la même connexion sont exécutés automatiquement en série au niveau du backend (un verrou par connexion), les différentes connexions n'interfèrent pas entre elles.

::: info Remarque
Respecte le modèle de transaction standard SQL : la connexion est dans le mode autocommit (\`isolation\_level=None\`),
\\`execute\` / \\`executeMany\` par défaut (\`auto\_commit=False\`) ouvrent d'abord une transaction (\`BEGIN\`) avant l'exécution,
Il faut appeler explicitement \\`commit\` pour que les données soient enregistrées, \\`rollback\` annule ; les DDL (création de tables, etc.) se font également au sein de la transaction.
Si vous souhaitez valider immédiatement après l'exécution d'une seule instruction SQL, vous pouvez passer \\`auto\_commit=True\` (dans ce cas, aucune transaction n'est ouverte automatiquement, l'instruction elle-même valide automatiquement).
Remarque : les instructions qui ne peuvent pas être exécutées au sein de la transaction, comme \\`VACUUM\`, \\`PRAGMA journal\_mode=WAL\`, etc., doivent être passées avec \\`auto\_commit=True\`.
:::

## begin(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#begin}

Démarrage explicite de la transaction.

::: info Remarque
\`execute\` / \`executeMany\`（\`auto\_commit=False\`）ouvre automatiquement la transaction ; il n'est généralement pas nécessaire d'appeler manuellement.
Cette méthode sert à exprimer clairement les limites de la transaction ; appeler à nouveau lorsqu'une transaction est active entraînera une erreur et renverra ok=false.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de l'opération. |

```javascript
await __A.sqlite3.begin(connId);
```

## close(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#close}

Fermer la connexion spécifiée.

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
await __A.sqlite3.close(connId);
```

## closeAll() <Badge type="tip" text="Since 26.11.11.1" /> {#closeAll}

Fermer toutes les connexions.

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Toutes ont-elles réussi ? |
| msg | string | Description du résultat |

```javascript
await __A.sqlite3.closeAll();
```

## commit(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#commit}

Approuver la transaction.

::: info Remarque
L'approuvée sont « toutes les opérations non approuvées », et non une seule requête SQL.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de l'opération. |

```javascript
await __A.sqlite3.commit(connId);
```

## connect(database, timeout, uri) <Badge type="tip" text="Since 26.11.11.1" /> {#connect}

Ouvrir une connexion à la base de données SQLite.

| Paramètres | Type | Description |
|:---|:---|:---|
| database | string | Chemin du fichier de la base de données, ou ':memory:'. |
| timeout | number | (Optionnel) Délai d'attente du verrou (secondes). Par défaut 5.0. |
| uri | boolean | (Optionnel) Déterminer si database est analysé selon URI. Par défaut false. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| connId | number \| null | Identifiant de connexion, utilisé dans les appels ultérieurs. |
| msg | string | Description du résultat |

```javascript
const res = await __A.sqlite3.connect('C:/data/my.db');
if (res.ok) console.log(res.connId);
```

## execute(conn_id, sql, params, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

Exécuter des requêtes SQL non de type requête (INSERT / UPDATE / DELETE / DDL).

::: info Remarque
Par défaut (\`auto\_commit=False\`), la transaction est d'abord lancée avec \`BEGIN\` avant l'exécution ; il faut appeler commit pour que les modifications soient enregistrées ;
Si la transaction est déjà active, l'exécution se fait directement. En passant \`auto\_commit=True\`, la transaction n'est pas lancée ; l'exécution est immédiatement validée.
(Des instructions comme \`VACUUM\`, \`PRAGMA journal\_mode=WAL\`, etc., qui ne peuvent pas être incluses dans une transaction doivent l'utiliser).
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |
| sql | string | Instruction SQL. |
| params | array | (Optionnel) Liste de paramètres, utilisée pour les requêtes paramétrées. |
| auto_commit | boolean | (Optionnel) Automatique ou non. Par défaut : false. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| rowcount | number \| null | Nombre de lignes affectées |
| lastrowid | number \| null | ID croissant inséré en dernier |
| msg | string | Description du résultat |

```javascript
// 默认：执行后未提交，需要手动 commit
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom']);
await __A.sqlite3.commit(connId);

// 显式要求立即提交
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom'], true);
```

## executeMany(conn_id, sql, params_list, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#executeMany}

Exécution en masse de la même instruction SQL.

::: info Remarque
Par défaut (\`auto\_commit=False\`), on commence par activer la transaction avec \`BEGIN\` avant l'exécution (si déjà dans une transaction, l'exécution se fait directement),
la sauvegarde n'est possible qu'après appel de commit ; en passant \`auto\_commit=True\`, la transaction n'est pas activée, et l'exécution est immédiatement confirmée.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |
| sql | string | Instruction SQL. |
| params_list | array | Liste des paramètres. |
| auto_commit | boolean | (Optionnel) Automatique ou non. Par défaut : false. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| rowcount | number \| null | Nombre de lignes affectées |
| msg | string | Description du résultat |

```javascript
await __A.sqlite3.executeMany(connId,
    'INSERT INTO users (name) VALUES (?)',
    [['Tom'], ['Jerry']]);
await __A.sqlite3.commit(connId);
```

## getTableList(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getTableList}

Obtenir tous les noms de tables dans la base de données.

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| tables | array \| null | Liste des noms de tables |
| msg | string | Description du résultat |

```javascript
const res = await __A.sqlite3.getTableList(connId);
console.log(res.tables);
```

## isConnected(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#isConnected}

Vérifier si la connexion spécifiée existe.

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |

| Retour de valeur | Description |
|:---|:---|
| boolean | Existence de la connexion. |

```javascript
const ok = await __A.sqlite3.isConnected(connId);
```

## queryDicts(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryDicts}

Exécuter une requête SELECT, retourner toutes les lignes de résultats (en forme d'objets).

Chaque ligne est un dictionnaire, la clé étant le nom de colonne.

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |
| sql | string | Instruction SELECT. |
| params | array | (Optionnel) Liste de paramètres, utilisée pour les requêtes paramétrées. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| rows | array \| null | Lignes de résultats, chaque ligne étant un dictionnaire |
| msg | string | Description du résultat |

```javascript
const res = await __A.sqlite3.queryDicts(connId, 'SELECT * FROM users');
// res.rows = [{id: 1, name: 'Tom'}, {id: 2, name: 'Jerry'}]
```

## queryOne(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryOne}

Exécuter une requête SELECT et retourner la première ligne.

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |
| sql | string | Instruction SELECT. |
| params | array | (Optionnel) Liste de paramètres, utilisée pour les requêtes paramétrées. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| row | object \| null | Première ligne de données ; null si aucun résultat n’est obtenu. |
| msg | string | Description du résultat |

```javascript
const res = await __A.sqlite3.queryOne(connId, 'SELECT * FROM users WHERE id = ?', [1]);
if (res.ok && res.row) console.log(res.row.name);
```

## queryRows(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryRows}

Exécuter une requête SELECT et retourner toutes les lignes de résultats (en liste).

Chaque ligne est une liste de valeurs, utilisée avec columns.

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |
| sql | string | Instruction SELECT. |
| params | array | (Optionnel) Liste de paramètres, utilisée pour les requêtes paramétrées. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| columns | array \| null | Liste des noms de colonnes. |
| rows | array \| null | Lignes de résultats ; chaque ligne est une liste de valeurs. |
| msg | string | Description du résultat |

```javascript
const res = await __A.sqlite3.queryRows(connId, 'SELECT id, name FROM users');
// res.columns = ['id', 'name']
// res.rows    = [[1, 'Tom'], [2, 'Jerry']]
```

## rollback(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#rollback}

Rétablir la transaction.

::: info Remarque
La transaction est rétrogradée pour « toutes les opérations non approuvées ».
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| conn_id | number | Identifiant de connexion. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de l'opération. |

```javascript
await __A.sqlite3.rollback(connId);
```

