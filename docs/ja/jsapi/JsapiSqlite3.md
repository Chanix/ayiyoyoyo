---
layout: doc
---

# ayiyoyoyo.api.sqlite3 <Badge type="tip" text="Since 26.11.11.1" />

SQLiteデータベース操作。

SQLiteデータベースへの接続、クエリ、実行、トランザクション制御などの機能を提供する。

整数IDで識別される接続、フロントエンドではこのIDを保存することで後続の呼び出しで使用できる。
すべてのメソッドは構造化結果を返し、失敗時はokフィールドによって区別され、例外はスローされない。

クエリ結果内のBLOB（\`bytes\`）はbase64文字列として返される（\`fs.writeBase64\`でファイルに復元可能），
一度の呼び出し全体でエラーになることはない。

同一接続上での並行呼び出しはベース内で自動的にシリアル実行される（各接続ごとにロックを1つ使用）、異なる接続同士は互いに影響しない。

::: info 注意
SQL標準トランザクションモデルに従う：接続はautocommitモード（\`isolation\_level=None\`）である，
\`execute\` / \`executeMany\` デフォルト（\`auto\_commit=False\`）はまずトランザクションを開始（\`BEGIN\`）してから実行する，
ディスクに書き込むには明示的に\`commit\`を呼び出す必要があり、\`rollback\`は取り消し；DDL（テーブルの作成など）も同様にトランザクション内で行われる。
単一SQLの実行後すぐにコミットしたい場合は\`auto\_commit=True\`を渡すことができる（このとき自動的にトランザクションは開始されず、文自体が自動的にコミットされる）。
注意：\`VACUUM\`、\`PRAGMA journal\_mode=WAL\`などトランザクション内で実行できない文は必ず\`auto\_commit=True\`を渡す必要がある。
:::

## begin(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#begin}

明示的にトランザクションを開始する。

::: info 注意
\`execute\` / \`executeMany\`（\`auto\_commit=False\`）は自動的にトランザクションを開始しており、通常は手動で呼び出す必要はない。
この方法はトランザクション境界を明確に表現するために使用される；既にトランザクション内にある場合に再度呼び出すと失敗し、ok=falseを返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 操作結果。 |

```javascript
await __A.sqlite3.begin(connId);
```

## close(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#close}

指定した接続を閉じる。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
await __A.sqlite3.close(connId);
```

## closeAll() <Badge type="tip" text="Since 26.11.11.1" /> {#closeAll}

すべての接続を閉じる。

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | すべて成功か？ |
| msg | string | 結果説明 |

```javascript
await __A.sqlite3.closeAll();
```

## commit(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#commit}

トランザクションをコミットする。

::: info 注意
コミットされるのは「未コミットの操作全般」であり、単一の SQL ではない。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 操作結果。 |

```javascript
await __A.sqlite3.commit(connId);
```

## connect(database, timeout, uri) <Badge type="tip" text="Since 26.11.11.1" /> {#connect}

SQLite データベース接続を開く。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| database | string | データベースファイルパス、または ':memory:'。 |
| timeout | number | （オプション）ロック待機タイムアウト（秒）。デフォルト 5.0。 |
| uri | boolean | （オプション）database を URI で解析するかどうか。デフォルト false。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| connId | number \| null | 接続 ID、後続の呼び出しで使用 |
| msg | string | 結果説明 |

```javascript
const res = await __A.sqlite3.connect('C:/data/my.db');
if (res.ok) console.log(res.connId);
```

## execute(conn_id, sql, params, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

非クエリ SQL（INSERT / UPDATE / DELETE / DDL）を実行する。

::: info 注意
デフォルトでは（\`auto\_commit=False\`）、まず \`BEGIN\` でトランザクションを開始してから実行し、commit を呼び出すとデータベースに書き込まれる；
現在トランザクション内にある場合は直接実行する。\`auto\_commit=True\` を渡してもトランザクションは開始せず、実行後すぐにコミットされる
（\`VACUUM\`、\`PRAGMA journal\_mode=WAL\` などのトランザクション内に配置できないステートメントはこれを使用する）
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |
| sql | string | SQL ステートメント。 |
| params | array | （オプション）パラメータリスト、パラメータ化クエリに使用する。 |
| auto_commit | boolean | （オプション）自動コミットの有無。デフォルトは false。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| rowcount | number \| null | 影響を受けた行数 |
| lastrowid | number \| null | 最終挿入の自増 ID |
| msg | string | 結果説明 |

```javascript
// 默认：执行后未提交，需要手动 commit
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom']);
await __A.sqlite3.commit(connId);

// 显式要求立即提交
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom'], true);
```

## executeMany(conn_id, sql, params_list, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#executeMany}

同じ SQL を一括実行する。

::: info 注意
デフォルト（\`auto\_commit=False\`）まず \`BEGIN\` でトランザクションを開始してから実行する（既にトランザクション内の場合は直接実行する），
ログに落とすには commit を呼び出す必要がある；\`auto\_commit=True\` を渡すときはトランザクションを開始せず、実行後すぐにコミットする。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |
| sql | string | SQL ステートメント。 |
| params_list | array | パラメータリストのリスト。 |
| auto_commit | boolean | （オプション）自動コミットの有無。デフォルトは false。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| rowcount | number \| null | 影響を受けた行数 |
| msg | string | 結果説明 |

```javascript
await __A.sqlite3.executeMany(connId,
    'INSERT INTO users (name) VALUES (?)',
    [['Tom'], ['Jerry']]);
await __A.sqlite3.commit(connId);
```

## getTableList(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getTableList}

データベース内のすべてのテーブル名を取得する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| tables | array \| null | テーブル名のリスト |
| msg | string | 結果説明 |

```javascript
const res = await __A.sqlite3.getTableList(connId);
console.log(res.tables);
```

## isConnected(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#isConnected}

指定した接続が存在するかをチェックする。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | 接続が存在するか。 |

```javascript
const ok = await __A.sqlite3.isConnected(connId);
```

## queryDicts(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryDicts}

SELECTクエリを実行し、すべての結果行を返す（オブジェクト形式）。

各行は辞書であり、キーは列名である。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |
| sql | string | SELECT文。 |
| params | array | （オプション）パラメータリスト、パラメータ化クエリに使用する。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| rows | array \| null | 結果行、各行は辞書である |
| msg | string | 結果説明 |

```javascript
const res = await __A.sqlite3.queryDicts(connId, 'SELECT * FROM users');
// res.rows = [{id: 1, name: 'Tom'}, {id: 2, name: 'Jerry'}]
```

## queryOne(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryOne}

SELECTクエリを実行し、最初の行を返す。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |
| sql | string | SELECT文。 |
| params | array | （オプション）パラメータリスト、パラメータ化クエリに使用する。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| row | object \| null | 最初の行データ、結果なしの場合はnull |
| msg | string | 結果説明 |

```javascript
const res = await __A.sqlite3.queryOne(connId, 'SELECT * FROM users WHERE id = ?', [1]);
if (res.ok && res.row) console.log(res.row.name);
```

## queryRows(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryRows}

SELECTクエリを実行し、すべての結果行を返す（リスト形式）。

各行は値のリストであり、columnsと組み合わせて使用する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |
| sql | string | SELECT文。 |
| params | array | （オプション）パラメータリスト、パラメータ化クエリに使用する。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| columns | array \| null | 列名リスト |
| rows | array \| null | 結果行、各行は値のリスト |
| msg | string | 結果説明 |

```javascript
const res = await __A.sqlite3.queryRows(connId, 'SELECT id, name FROM users');
// res.columns = ['id', 'name']
// res.rows    = [[1, 'Tom'], [2, 'Jerry']]
```

## rollback(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#rollback}

トランザクションをロールバックする。

::: info 注意
ロールバック対象は「すべて未承認の操作」
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| conn_id | number | 接続ID。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 操作結果。 |

```javascript
await __A.sqlite3.rollback(connId);
```

