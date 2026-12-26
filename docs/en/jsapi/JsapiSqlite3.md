---
layout: doc
---

# ayiyoyoyo.api.sqlite3 <Badge type="tip" text="Since 26.11.11.1" />

SQLite database operations.

Provides capabilities for connecting to, querying, executing, and controlling transactions in the SQLite database.

Connection is identified by an integer ID; the frontend can store this ID for use in subsequent calls.
All methods return structured results; failure is distinguished via the ok field without throwing exceptions.

BLOBs (\\`bytes\`) in query results are returned as base64 strings (\`fs.writeBase64\` can be used to restore them to files),
This does not cause an error for the entire call.

Concurrent calls on the same connection are automatically serialized within the base (with a lock per connection); different connections do not interfere with each other.

::: info Note
Follows the SQL standard transaction model: the connection is in autocommit mode (\`isolation\_level=None\`),
\\`execute\` / \\`executeMany\` by default (\`auto\_commit=False\`) first opens a transaction (\`BEGIN\`) before execution,
Explicit invocation of \\`commit\` is required to write to disk; \\`rollback\` undoes it; DDL (table creation, etc.) also occurs within the transaction.
If you want a single SQL statement to be committed immediately after execution, pass \\`auto\_commit=True\` (this does not automatically open a transaction; the statement itself commits automatically).
Note: Statements that are not allowed to be executed within a transaction, such as \`VACUUM\`, \`PRAGMA journal\_mode=WAL\`, etc., must pass \`auto\_commit=True\`.
:::

## begin(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#begin}

Explicitly start the transaction.

::: info Note
\`execute\` / \`executeMany\` (\\`auto\_commit=False\`) will automatically start the transaction; usually, manual invocation is not required.
This method is used to explicitly define transaction boundaries; calling it again while already in a transaction will fail and return ok=false.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |

| Return value | Description |
|:---|:---|
| object | Operation result. |

```javascript
await __A.sqlite3.begin(connId);
```

## close(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#close}

Close the specified connection.

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
await __A.sqlite3.close(connId);
```

## closeAll() <Badge type="tip" text="Since 26.11.11.1" /> {#closeAll}

Close all connections.

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Are they all successful? |
| msg | string | Result description |

```javascript
await __A.sqlite3.closeAll();
```

## commit(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#commit}

Submit transaction.

::: info Note
The submitted item is "all pending operations," not a single SQL statement.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |

| Return value | Description |
|:---|:---|
| object | Operation result. |

```javascript
await __A.sqlite3.commit(connId);
```

## connect(database, timeout, uri) <Badge type="tip" text="Since 26.11.11.1" /> {#connect}

Open a SQLite database connection.

| Parameters | Type | Description |
|:---|:---|:---|
| database | string | Database file path, or ':memory:'. |
| timeout | number | (Optional) Lock wait timeout (seconds). Default 5.0. |
| uri | boolean | (Optional) Whether to parse database by URI. Default false. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| connId | number \| null | Connection ID, used in subsequent calls |
| msg | string | Result description |

```javascript
const res = await __A.sqlite3.connect('C:/data/my.db');
if (res.ok) console.log(res.connId);
```

## execute(conn_id, sql, params, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

Execute non-query SQL (INSERT / UPDATE / DELETE / DDL).

::: info Note
Default (\`auto\_commit=False\`) first opens transaction with \`BEGIN\` before execution; it needs commit to be written to disk;
If already in a transaction, execute directly. When passing \`auto\_commit=True\`, do not start a transaction; commit immediately after execution
Statements such as \`VACUUM\` and \`PRAGMA journal\_mode=WAL\` cannot be placed within a transaction; use it instead.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |
| sql | string | SQL statements. |
| params | array | (Optional) Parameter list for parameterized queries. |
| auto_commit | boolean | (Optional) Whether to auto-commit. Default is false. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| rowcount | number \| null | Number of affected rows |
| lastrowid | number \| null | The last inserted auto-increment ID |
| msg | string | Result description |

```javascript
// 默认：执行后未提交，需要手动 commit
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom']);
await __A.sqlite3.commit(connId);

// 显式要求立即提交
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom'], true);
```

## executeMany(conn_id, sql, params_list, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#executeMany}

Execute the same SQL statement in batches.

::: info Note
Default (\`auto\_commit=False\`): first \`BEGIN\` starts a transaction and then executes (if already in a transaction, execute directly),
Requires commit to write to disk; when passing \`auto\_commit=True\`, no transaction is enabled; commit immediately after execution.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |
| sql | string | SQL statements. |
| params_list | array | List of parameters. |
| auto_commit | boolean | (Optional) Whether to auto-commit. Default is false. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| rowcount | number \| null | Number of affected rows |
| msg | string | Result description |

```javascript
await __A.sqlite3.executeMany(connId,
    'INSERT INTO users (name) VALUES (?)',
    [['Tom'], ['Jerry']]);
await __A.sqlite3.commit(connId);
```

## getTableList(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getTableList}

Get all table names in the database.

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| tables | array \| null | List of table names |
| msg | string | Result description |

```javascript
const res = await __A.sqlite3.getTableList(connId);
console.log(res.tables);
```

## isConnected(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#isConnected}

Check whether the specified connection exists.

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |

| Return value | Description |
|:---|:---|
| boolean | Whether the connection exists. |

```javascript
const ok = await __A.sqlite3.isConnected(connId);
```

## queryDicts(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryDicts}

Execute a SELECT query and return all result rows (in object form).

Each row is a dictionary, with keys being column names.

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |
| sql | string | SELECT statement. |
| params | array | (Optional) Parameter list for parameterized queries. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| rows | array \| null | Result rows, each row is a dictionary |
| msg | string | Result description |

```javascript
const res = await __A.sqlite3.queryDicts(connId, 'SELECT * FROM users');
// res.rows = [{id: 1, name: 'Tom'}, {id: 2, name: 'Jerry'}]
```

## queryOne(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryOne}

Execute a SELECT query and return the first row.

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |
| sql | string | SELECT statement. |
| params | array | (Optional) Parameter list for parameterized queries. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| row | object \| null | First row of data; null when no results are returned |
| msg | string | Result description |

```javascript
const res = await __A.sqlite3.queryOne(connId, 'SELECT * FROM users WHERE id = ?', [1]);
if (res.ok && res.row) console.log(res.row.name);
```

## queryRows(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryRows}

Execute a SELECT query and return all result rows (in list form).

Each row is a list of values, used in conjunction with columns.

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |
| sql | string | SELECT statement. |
| params | array | (Optional) Parameter list for parameterized queries. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| columns | array \| null | List of column names |
| rows | array \| null | Result rows, each row is a list of values |
| msg | string | Result description |

```javascript
const res = await __A.sqlite3.queryRows(connId, 'SELECT id, name FROM users');
// res.columns = ['id', 'name']
// res.rows    = [[1, 'Tom'], [2, 'Jerry']]
```

## rollback(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#rollback}

Rollback the transaction.

::: info Note
Rollback applies to "all uncommitted operations".
:::

| Parameters | Type | Description |
|:---|:---|:---|
| conn_id | number | Connection ID. |

| Return value | Description |
|:---|:---|
| object | Operation result. |

```javascript
await __A.sqlite3.rollback(connId);
```

