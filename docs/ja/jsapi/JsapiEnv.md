---
layout: doc
---

# ayiyoyoyo.api.env <Badge type="tip" text="Since 26.11.11.1" />

環境変数の読み書き機能を提供する。

::: info 注意
作用域は現在のプロセスおよびそれによって起動された子プロセス（例：\_\_A.processで起動したプログラム）である；
変更はオペレーティングシステム（Windowsレジストリ / Linuxシェル設定）に永続化されません。プロセスが終了すると即座に無効になります。
Windowsでは変数名は大文字小文字を区別せず、書き込み後は全て大文字で保存される。Linuxでは大文字小文字が区別される。
非文字列値はすべて str() に変換した後書き込まれる（注：JS の true は 'true' ではなく 'True' になる）。
:::
::: danger 危険
items()/values()はすべての環境変数をエクスポートします（キーなどの機密情報を含む可能性があります）；
set()はPATHなどの変数を変更でき、子プロセスの動作に影響を与える。リスクは使用者が負うものとする。
:::

## get(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#get}

環境変数を読み取ります。

::: info 注意
デフォルトでは、None でない場合は str() に変換された後に返されます（例えば 42 を渡すと '42' が得られます）。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| name | string | 変数名。 |
| default | any | （オプション）変数が存在しない場合のデフォルト値。デフォルトは null。 |

| 戻り値 | 説明 |
|:---|:---|
| string \| null | 変数値（str）、または str(default）；default が null の場合は null を返す。 |

```javascript
const v = await __A.env.get('PATH');
const v2 = await __A.env.get('NOT_EXIST', 'fallback');
```

## has(name) <Badge type="tip" text="Since 26.12.12.1" /> {#has}

環境変数の存在を判断する。

::: info 注意
Windowsでは大文字小文字を区別せずにマッチ；空文字列値も存在と見なされる。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| name | string | 変数名。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | 存在なら true、それ以外は false。 |

```javascript
if (await __A.env.has('PATH')) { /* ... */ }
```

## items() <Badge type="tip" text="Since 26.11.11.1" /> {#items}

すべての環境変数（キー値ペア）のスナップショットを取得する。

::: danger 危険
すべての環境変数をエクスポートする。キーなどの機密情報を含む可能性がある。リスクは自己負担。
:::

| 戻り値 | 説明 |
|:---|:---|
| dict[str, str] | 環境変数のキー値ペアの辞書。Windowsではキーが大文字形態。 |

```javascript
const all = await __A.env.items();
```

## keys() <Badge type="tip" text="Since 26.11.11.1" /> {#keys}

すべての環境変数のキーのスナップショットを取得する。

| 戻り値 | 説明 |
|:---|:---|
| array | 環境変数名リスト。Windowsでは大文字形態。 |

```javascript
const names = await __A.env.keys();
```

## pop(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#pop}

環境変数を削除して元の値に戻す。

::: info 注意
デフォルト：Noneでない場合、str()に変換された後に返される。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| name | string | 変数名。 |
| default | any | （オプション）変数が存在しない場合に返されるデフォルト値。デフォルトはnull。 |

| 戻り値 | 説明 |
|:---|:---|
| string \| null | 削除された変数の元の値（str）、またはstr(default)；defaultがnullの場合はnullを返す。 |

```javascript
const old = await __A.env.pop('MY_VAR');
```

## set(name, value) <Badge type="tip" text="Since 26.11.11.1" /> {#set}

環境変数を設定する。valueがNoneの場合、その変数を削除するのと同等である。

::: info 注意
Noneでないvalueはstr()によって文字列に変換された後書き込まれる（true → 'True'）。
現在のプロセスおよびその子プロセスにのみ作用し、システムに永続化されない。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| name | string | 変数名。空ではならず、「=」や空文字を含んではならない。 |
| value | any | （オプション）変数値。デフォルトはnull（その変数を削除する場合）。 |

| 戻り値 | 説明 |
|:---|:---|
| null | 返値なし。 |

```javascript
await __A.env.set('MY_VAR', 'hello');
await __A.env.set('MY_VAR', 42);       // 写入 '42'
await __A.env.set('MY_VAR');           // 删除 MY_VAR
```

## unset(name) <Badge type="tip" text="Since 26.11.11.1" /> {#unset}

環境変数を削除する。変数が存在しない場合は静かに成功する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| name | string | 変数名。 |

| 戻り値 | 説明 |
|:---|:---|
| null | 返値なし。 |

```javascript
await __A.env.unset('MY_VAR');
```

## update(mapping) <Badge type="tip" text="Since 26.12.12.1" /> {#update}

一括環境変数の設定。

::: info 注意
set の意味と一致：値は str() で変換される；値が None のキーは削除される。
一括でこのモジュールロック内で順番に実行される；不正な変数名はエラーを発生させる（以前に書き込まれたキーはロールバックされない）。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| mapping | dict[str, any] | 変数名から値へのマッピング。 |

| 戻り値 | 説明 |
|:---|:---|
| null | 返値なし。 |

```javascript
await __A.env.update({ MY_VAR: 'hello', OTHER: 42, TO_REMOVE: null });
```

## values() <Badge type="tip" text="Since 26.11.11.1" /> {#values}

すべての環境変数の値スナップショットを取得する。

::: danger 危険
すべての環境変数値をエクスポートする。キーなどの機密情報を含む可能性がある。リスクは自己負担。
:::

| 戻り値 | 説明 |
|:---|:---|
| array | 環境変数値のリスト。 |

```javascript
const vals = await __A.env.values();
```

