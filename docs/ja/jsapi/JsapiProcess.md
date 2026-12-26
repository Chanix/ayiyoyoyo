---
layout: doc
---

# ayiyoyoyo.api.process <Badge type="tip" text="Since 26.11.11.1" />

プロセス管理と操作。

外部プログラムの実行、クエリ、および制御プロセスのシステムを調整する機能を提供する。

::: info 注意
プロセスの終了に関わるインターフェース（kill / terminate / suspend）は破壊的であり、
呼び出し側は対象プロセスを自己で確認する必要がある。すべてのメソッドは統一された構造を返し、失敗した場合
例外を投げるのではなく ok=False を返す。
:::
::: danger 危険
このモジュールを通じて任意のプロセスを終了可能（ユーザー権限内）、リスクは自己負担。
:::

## execute(bin_name, params) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

指定された実行ファイルを実行する（待ち合わせなし）、プロセス番号を返す。

::: info 注意
bin\_name がコマンド名（絶対パスではなく）の場合、PATH 内に含まれている必要がある；
cmd の組み込みコマンド（dir、echo など）は \`cmd /c\` 経由で自己で呼び出す必要がある。
params は POSIX shell 規則に従って解析され、Windows パスにスペースが含まれる場合は自己で引用符を付ける必要がある。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| bin_name | string | 実行ファイルのパスまたはコマンド名。 |
| params | string \| 配列 | （オプション）追加のコマンドライン引数。文字列はシェル規則に従って解析される |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| pid | number \| null | プロセス番号 |
| msg | string | 結果説明 |

```javascript
const res = await __A.process.execute('notepad.exe');
if (res.ok) console.log('pid:', res.pid);
```

## executeWait(bin_name, params, timeout) <Badge type="tip" text="Since 26.11.11.1" /> {#executeWait}

指定の実行ファイルを実行し、終了するまで待ってから、実行結果を返す。

::: info 注意
bin\_name がコマンド名（絶対パスではなく）の場合、PATH 内に含まれている必要がある；
cmd の組み込みコマンド（dir、echo など）は \`cmd /c\` 経由で自己で呼び出す必要がある。
params 文字列はシェル規則に従って解析される（Windows上では反斜線はパス文字として保持され、スペースが含まれる場合は引用符を付ける必要がある）。
文字列配列を直接渡することも可能です（分割せず、推奨）。
出力は本機コード/UTF-8によって自動認識・復号化される（もはやutf-8をハードコーディングしない）。
タイムアウトを超えるとサブプロセスを終了し、ok=false（msgは'Timeout'で始まる）を返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| bin_name | string | 実行ファイルのパスまたはコマンド名。 |
| params | string \| 配列 | （オプション）追加のコマンドライン引数。デフォルトは ""。 |
| timeout | number | （オプション）待機タイムアウト（秒）。デフォルトのnullは常に待機することを意味する。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 実行に成功したか（終了コードが0であることを意味しない） |
| retcode | number \| null | プロセス返却コード |
| stdout | string | 標準出力 |
| stderr | string | 標準エラー |
| msg | string | 結果説明 |

```javascript
const res = await __A.process.executeWait('python', '--version');
console.log(res.retcode, res.stdout, res.stderr);
const res2 = await __A.process.executeWait('git', ['status', '-s'], 10);
```

## exists(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

指定プロセスが存在するかを確認する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| pid | number | プロセス番号。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | プロセスが存在するか。 |

```javascript
const alive = await __A.process.exists(1234);
```

## getInformation(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#getInformation}

指定プロセスの詳細情報を取得する。

::: info 注意
info は psutil.Process.as\_dict() の結果であり、フィールド名は psutil ドキュメントに記載されており、バージョンによって変更される場合がある。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| pid | number | プロセス番号。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| info | object \| null | プロセス情報辞書（psutil の as\_dict 結果） |
| msg | string | 結果説明 |

```javascript
const res = await __A.process.getInformation(1234);
if (res.ok) console.log(res.info.name, res.info.cpu_percent);
```

## kill(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#kill}

指定プロセスを強制終了する。

::: info 注意
UNIX下でSIGKILLを送信；Windows下ではTerminateProcessを使用。
:::
::: danger 危険
プロセスはデータを保存する機会を与えずに即座に終了される。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| pid | number | プロセス番号。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
const res = await __A.process.kill(1234);
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

現在の全プロセスのPIDリストを取得。

| 戻り値 | 説明 |
|:---|:---|
| array | プロセス番号リスト。 |

```javascript
const pids = await __A.process.list();
```

## resume(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#resume}

指定されたプロセスを再開する。

::: info 注意
UNIX下でSIGCONTを送信；Windows下では全スレッドを復旧する。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| pid | number | プロセス番号。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
const res = await __A.process.resume(1234);
```

## sendSignal(pid, signal) <Badge type="tip" text="Since 26.11.11.1" /> {#sendSignal}

指定されたプロセスにシグナルを送信。

::: info 注意
UNIX下ではos.kill(pid, sig)と同等。
Windows下ではSIGTERM、CTRL\_C\_EVENT、CTRL\_BREAK\_EVENTのみがサポートされ、
そのうちSIGTERMはkill()の別名として扱われる。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| pid | number | プロセス番号。 |
| signal | number | シグナル値（signalモジュールの定数を参照）。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
const res = await __A.process.sendSignal(1234, 15);  // SIGTERM
```

## suspend(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#suspend}

指定プロセスを一時停止する。

::: info 注意
UNIXではSIGSTOPを送信；Windowsではすべてのスレッドを一時停止する。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| pid | number | プロセス番号。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
const res = await __A.process.suspend(1234);
```

## terminate(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#terminate}

指定プロセスを終了する。

::: info 注意
UNIXではSIGTERMを送信；Windowsではkill()と同等。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| pid | number | プロセス番号。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
const res = await __A.process.terminate(1234);
```

