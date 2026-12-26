---
layout: doc
---

# ayiyoyoyo.api.sqlite3 <Badge type="tip" text="Since 26.11.11.1" />

SQLite 資料庫操作。

提供對 SQLite 資料庫的連接、查詢、執行、事務控制等能力。

連接以整數 ID 識別，前端儲存這個 ID 即可在後續呼叫中使用。
所有方法返回結構化結果，失敗時透過 ok 欄位區分，不擲異常。

查詢結果中的 BLOB（\`bytes\`）以 base64 字串返回（可用 \`fs.writeBase64\` 還原為檔案），
不會讓整次呼叫報錯。

同一連接上的並發呼叫會在基座內自動串行執行（每連接一把鎖），不同連接互不相影響。

::: info 注意
遵循 SQL 標準事務模型：連接處於 autocommit 模式（\`isolation\_level=None\`），
\`execute\` / \`executeMany\` 預設（\`auto\_commit=False\`）會先開啟事務（\`BEGIN\`）再執行，
需要明確呼叫 \`commit\` 才會落盤，\`rollback\` 撤銷；DDL（建立表等）同樣在事務內。
如果希望單條 SQL 執行後立即提交，可傳 \`auto\_commit=True\`（此時不自動開事務，語句本身自動提交）。
注意：\`VACUUM\`、\`PRAGMA journal\_mode=WAL\` 等不允許在事務內執行的語句必須傳 \`auto\_commit=True\`。
:::

## begin(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#begin}

明確開始交易。

::: info 注意
\`execute\` / \`executeMany\`（\`auto\_commit=False\`）已會自動開啟交易，通常不需要手動呼叫。
此方法用於明確表示交易邊界；已在交易中時再次呼叫會失敗並返回 ok=false。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |

| 返回值 | 說明 |
|:---|:---|
| object | 操作結果。 |

```javascript
await __A.sqlite3.begin(connId);
```

## close(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#close}

關閉指定連接。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
await __A.sqlite3.close(connId);
```

## closeAll() <Badge type="tip" text="Since 26.11.11.1" /> {#closeAll}

關閉所有連接。

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否全部成功 |
| msg | string | 結果描述 |

```javascript
await __A.sqlite3.closeAll();
```

## commit(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#commit}

提交交易。

::: info 注意
提交的為「所有未提交的操作」，不是單條 SQL。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |

| 返回值 | 說明 |
|:---|:---|
| object | 操作結果。 |

```javascript
await __A.sqlite3.commit(connId);
```

## connect(database, timeout, uri) <Badge type="tip" text="Since 26.11.11.1" /> {#connect}

開啟一個 SQLite 資料庫連線。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| database | string | 資料庫路徑，或 ':memory:'。 |
| timeout | number | (可選) 鎖等待超時（秒）。預設 5.0。 |
| uri | boolean | (可選) 是否依 URI 解析 database。預設 false。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| connId | number \| null | 連線 ID，後續呼叫使用 |
| msg | string | 結果描述 |

```javascript
const res = await __A.sqlite3.connect('C:/data/my.db');
if (res.ok) console.log(res.connId);
```

## execute(conn_id, sql, params, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

執行非查詢 SQL（INSERT / UPDATE / DELETE / DDL）。

::: info 注意
預設（\`auto\_commit=False\`）先 \`BEGIN\` 開啟事務再執行，需要呼叫 commit 才會落存；
如果目前已在事務中則直接執行。傳 \`auto\_commit=True\` 時不開啟事務、執行後立即提交
（\`VACUUM\`、\`PRAGMA journal\_mode=WAL\` 等不能放在事務內的語句需用它）。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |
| sql | string | SQL 陳述式。 |
| params | array | (可選) 參數清單，用於參數化查詢。 |
| auto_commit | boolean | (可選) 是否自動提交。預設為 false。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| rowcount | number \| null | 受影響行數 |
| lastrowid | number \| null | 最後插入的自增 ID |
| msg | string | 結果描述 |

```javascript
// 默认：执行后未提交，需要手动 commit
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom']);
await __A.sqlite3.commit(connId);

// 显式要求立即提交
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom'], true);
```

## executeMany(conn_id, sql, params_list, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#executeMany}

批量執行同一條 SQL。

::: info 注意
預設（\`auto\_commit=False\`）先 \`BEGIN\` 開啟事務再執行（已在事務中則直接執行），
需要呼叫 commit 才會落存；傳 \`auto\_commit=True\` 時不開啟事務、執行後立即提交。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |
| sql | string | SQL 陳述式。 |
| params_list | array | 參數清單的清單。 |
| auto_commit | boolean | (可選) 是否自動提交。預設為 false。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| rowcount | number \| null | 受影響行數 |
| msg | string | 結果描述 |

```javascript
await __A.sqlite3.executeMany(connId,
    'INSERT INTO users (name) VALUES (?)',
    [['Tom'], ['Jerry']]);
await __A.sqlite3.commit(connId);
```

## getTableList(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getTableList}

取得資料庫中所有表名。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| tables | array \| null | 表名清單 |
| msg | string | 結果描述 |

```javascript
const res = await __A.sqlite3.getTableList(connId);
console.log(res.tables);
```

## isConnected(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#isConnected}

檢查指定連線是否存在。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 連線是否存在。 |

```javascript
const ok = await __A.sqlite3.isConnected(connId);
```

## queryDicts(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryDicts}

執行 SELECT 查詢，返回所有結果行（物件形式）。

每行是一個字典，鍵為欄位名稱。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |
| sql | string | SELECT 陳述式。 |
| params | array | (可選) 參數清單，用於參數化查詢。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| rows | array \| null | 結果行，每行是一個字典 |
| msg | string | 結果描述 |

```javascript
const res = await __A.sqlite3.queryDicts(connId, 'SELECT * FROM users');
// res.rows = [{id: 1, name: 'Tom'}, {id: 2, name: 'Jerry'}]
```

## queryOne(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryOne}

執行 SELECT 查詢，返回第一行。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |
| sql | string | SELECT 陳述式。 |
| params | array | (可選) 參數清單，用於參數化查詢。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| row | object \| null | 第一行資料，無結果時為 null |
| msg | string | 結果描述 |

```javascript
const res = await __A.sqlite3.queryOne(connId, 'SELECT * FROM users WHERE id = ?', [1]);
if (res.ok && res.row) console.log(res.row.name);
```

## queryRows(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryRows}

執行 SELECT 查詢，返回所有結果行（列表形式）。

每行是一個值列表，配合 columns 使用。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |
| sql | string | SELECT 陳述式。 |
| params | array | (可選) 參數清單，用於參數化查詢。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| columns | array \| null | 列名列表 |
| rows | array \| null | 結果行，每行是一個值列表 |
| msg | string | 結果描述 |

```javascript
const res = await __A.sqlite3.queryRows(connId, 'SELECT id, name FROM users');
// res.columns = ['id', 'name']
// res.rows    = [[1, 'Tom'], [2, 'Jerry']]
```

## rollback(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#rollback}

回滾事務。

::: info 注意
回滾的是「所有未提交的操作」。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| conn_id | number | 連接 ID。 |

| 返回值 | 說明 |
|:---|:---|
| object | 操作結果。 |

```javascript
await __A.sqlite3.rollback(connId);
```

