---
layout: doc
---

# ayiyoyoyo.api.sqlite3 <Badge type="tip" text="Since 26.11.11.1" />

SQLite 데이터베이스 작업.

SQLite 데이터베이스에 대한 연결, 쿼리, 실행, 트랜잭션 제어 등의 기능을 제공합니다.

연결은 정수 ID로 식별되며, 프론트엔드에서 이 ID를 저장해 두면 이후 호출 시 사용할 수 있습니다.
모든 메서드는 구조화된 결과를 반환하며, 실패 시 ok 필드를 통해 구분하고 예외를 발생시키지 않습니다.

쿼리 결과의 BLOB(\`bytes\`)는 base64 문자열 형태로 반환되며 (\`fs.writeBase64\`를 사용하면 파일로 복원 가능),
전체 호출 시 오류를 발생시키지 않습니다.

동일 연결에서의 동시 호출은 베이스 내에서 자동으로 순차적으로 실행됩니다 (각 연결마다 잠금이 하나씩 생성됨), 서로 다른 연결들은 서로 영향을 주지 않습니다.

::: info 주의
SQL 표준 트랜잭션 모델을 따름: 연결은 autocommit 모드(\`isolation\_level=None\`)에 있습니다,
`execute\` / `executeMany\` 기본값(\`auto\_commit=False\`)은 먼저 트랜잭션(\`BEGIN\`)을 시작한 후 실행합니다.
명시적으로 \`commit\`를 호출해야 파일에 저장되며, \`rollback\`는 취소됩니다; DDL(테이블 생성 등)도 트랜잭션 내에서 이루어집니다.
단일 SQL 실행이 완료된 직후에 커밋하려면 \`auto\_commit=True\`를 전달할 수 있습니다(이 경우 트랜잭션은 자동으로 시작되지 않으며, 문장 자체가 자동으로 커밋됩니다).
주의: \`VACUUM\`, \`PRAGMA journal\_mode=WAL\` 등 트랜잭션 내에서 실행할 수 없는 문장은 반드시 \`auto\_commit=True\`로 전달해야 합니다.
:::

## begin(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#begin}

명시적 트랜잭션 시작.

::: info 주의
\`execute\` / \`executeMany\`(\`auto\_commit=False\`)는 자동으로 트랜잭션을 시작하며, 보통 수동 호출이 필요하지 않습니다.
이 방법은 트랜잭션 경계를 명확히 표현하는 데 사용됩니다; 트랜잭션 중일 때 다시 호출하면 실패하고 ok=false를 반환합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |

| 반환값 | 설명 |
|:---|:---|
| object | 작업 결과. |

```javascript
await __A.sqlite3.begin(connId);
```

## close(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#close}

지정된 연결을 닫습니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
await __A.sqlite3.close(connId);
```

## closeAll() <Badge type="tip" text="Since 26.11.11.1" /> {#closeAll}

모든 연결을 닫습니다.

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 전부 성공했는가? |
| msg | string | 결과 설명 |

```javascript
await __A.sqlite3.closeAll();
```

## commit(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#commit}

트랜잭션을 커밋합니다.

::: info 주의
커밋되는 것은 "모든 미커밋된 작업"이며, 단일 SQL 문이 아닙니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |

| 반환값 | 설명 |
|:---|:---|
| object | 작업 결과. |

```javascript
await __A.sqlite3.commit(connId);
```

## connect(database, timeout, uri) <Badge type="tip" text="Since 26.11.11.1" /> {#connect}

SQLite 데이터베이스 연결을 여는다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| database | string | 데이터베이스 파일 경로 또는 ':memory:'. |
| timeout | number | (선택 사항) 잠금 대기 시간 초. 기본값 5.0. |
| uri | boolean | (선택 사항) database를 URI로 해석할지 여부. 기본값 false. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| connId | number \| null | 연결 ID, 이후 호출에 사용됨 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.sqlite3.connect('C:/data/my.db');
if (res.ok) console.log(res.connId);
```

## execute(conn_id, sql, params, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

쿼리이 아닌 SQL(INSERT / UPDATE / DELETE / DDL)을 실행한다.

::: info 주의
기본값(\`auto\_commit=False\`)은 먼저 \`BEGIN\`로 트랜잭션을 시작한 후 실행하며, commit를 호출해야 데이터베이스에 저장된다;
현재 트랜잭션 내에 있다면 바로 실행한다. \`auto\_commit=True\`를 전달할 때는 트랜잭션을 시작하지 않고, 실행 즉시 커밋한다
(\`VACUUM\`, \`PRAGMA journal\_mode=WAL\` 등과 같은 트랜잭션 내에 넣을 수 없는 문장은 이를 사용해야 한다).
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |
| sql | string | SQL 문. |
| params | array | (선택) 매개변수 목록, 파라미터화 쿼리에 사용됨. |
| auto_commit | boolean | (선택) 자동 커밋 여부. 기본값은 false. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| rowcount | number \| null | 영향받은 행 수 |
| lastrowid | number \| null | 마지막으로 삽입된 증가형 ID |
| msg | string | 결과 설명 |

```javascript
// 默认：执行后未提交，需要手动 commit
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom']);
await __A.sqlite3.commit(connId);

// 显式要求立即提交
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom'], true);
```

## executeMany(conn_id, sql, params_list, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#executeMany}

동일한 SQL을 일괄 실행.

::: info 주의
기본값(\`auto\_commit=False\`)은 먼저 \`BEGIN\`로 트랜잭션을 시작한 후 실행함(트랜잭션 내에 이미 있으면 바로 실행됨),
파일에 저장하려면 commit을 호출해야 함; \`auto\_commit=True\`를 전달할 때는 트랜잭션을 시작하지 않고, 실행 즉시 커밋됨.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |
| sql | string | SQL 문. |
| params_list | array | 매개변수 목록의 목록. |
| auto_commit | boolean | (선택) 자동 커밋 여부. 기본값은 false. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| rowcount | number \| null | 영향받은 행 수 |
| msg | string | 결과 설명 |

```javascript
await __A.sqlite3.executeMany(connId,
    'INSERT INTO users (name) VALUES (?)',
    [['Tom'], ['Jerry']]);
await __A.sqlite3.commit(connId);
```

## getTableList(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getTableList}

데이터베이스의 모든 테이블 이름을 가져오기.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| tables | array \| null | 테이블 이름 목록 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.sqlite3.getTableList(connId);
console.log(res.tables);
```

## isConnected(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#isConnected}

지정된 연결이 존재하는지 확인하기.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 연결이 존재하는지 여부. |

```javascript
const ok = await __A.sqlite3.isConnected(connId);
```

## queryDicts(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryDicts}

SELECT 쿼리를 실행하여 모든 결과 행을 반환 (객체 형식).

각 행은 사전이며, 키는 열 이름이다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |
| sql | string | SELECT 문. |
| params | array | (선택) 매개변수 목록, 파라미터화 쿼리에 사용됨. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| rows | array \| null | 결과 행, 각 행은 사전 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.sqlite3.queryDicts(connId, 'SELECT * FROM users');
// res.rows = [{id: 1, name: 'Tom'}, {id: 2, name: 'Jerry'}]
```

## queryOne(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryOne}

SELECT 쿼리를 실행하여 첫 번째 행을 반환한다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |
| sql | string | SELECT 문. |
| params | array | (선택) 매개변수 목록, 파라미터화 쿼리에 사용됨. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| row | object \| null | 첫 번째 행 데이터, 결과가 없을 경우 null |
| msg | string | 결과 설명 |

```javascript
const res = await __A.sqlite3.queryOne(connId, 'SELECT * FROM users WHERE id = ?', [1]);
if (res.ok && res.row) console.log(res.row.name);
```

## queryRows(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryRows}

SELECT 쿼리를 실행하여 모든 결과 행(목록 형식)을 반환한다.

각 행은 값 목록이며 columns과 함께 사용된다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |
| sql | string | SELECT 문. |
| params | array | (선택) 매개변수 목록, 파라미터화 쿼리에 사용됨. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| columns | array \| null | 열 이름 목록 |
| rows | array \| null | 결과 행, 각 행은 값 목록 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.sqlite3.queryRows(connId, 'SELECT id, name FROM users');
// res.columns = ['id', 'name']
// res.rows    = [[1, 'Tom'], [2, 'Jerry']]
```

## rollback(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#rollback}

트랜잭션을 롤백한다.

::: info 주의
롤백되는 것은 "모든 미승인 작업"이다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| conn_id | number | 연결 ID. |

| 반환값 | 설명 |
|:---|:---|
| object | 작업 결과. |

```javascript
await __A.sqlite3.rollback(connId);
```

