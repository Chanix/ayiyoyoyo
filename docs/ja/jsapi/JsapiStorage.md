---
layout: doc
---

# ayiyoyoyo.api.storage <Badge type="tip" text="Since 26.12.12.1" />

ミニアプリレベルの key-value ストレージ

本モジュールの目的は localStorage を迅速に置き換え、簡易な KV ストレージを実現すること。

::: info 注意
- 本モジュールのインターフェースは localStorage と1対1に対応するが、非同期呼び出しとなる；
- storage イベントは提供されない。複数ウィンドウでの同時書き込みは最終的に書き込んだ者が優先される；
- データは appdata/data/<appchip\_id>/\_storage.json に保存される；
- データの一貫性を確保するため、読み書きのたびにファイル操作を行う。大量かつ頻繁な操作はパフォーマンス問題を引き起こす可能性がある；
- \`\_storage.json\` が破損している場合（JSONではない／オブジェクトではない）は、空ストレージとして続けて書き込まれることはない：まず元のファイルを
\`\_storage.json.corrupt.bak\` にバックアップし、今回の呼び出しでエラーを発生させる；その後の呼び出しは空ストレージから続行する（旧データはバックアップファイル内にある）。
:::

## clear() <Badge type="tip" text="Since 26.12.12.1" /> {#clear}

すべてのキー値ペアを空にする。

```javascript
await __A.storage.clear();
```

## getItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#getItem}

指定されたキーの値を読み取る。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| key | string | キー。 |

| 戻り値 | 説明 |
|:---|:---|
| string \| null | 値；キーが存在しない場合は null を返す。 |

```javascript
const v = await __A.storage.getItem('theme');
```

## key(index) <Badge type="tip" text="Since 26.12.12.1" /> {#key}

挿入順に従って、指定されたインデックスのキーを返す。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| index | number | インデックス、0から始まる。 |

| 戻り値 | 説明 |
|:---|:---|
| string \| null | キー；境界外の場合は null を返す。 |

```javascript
const k = await __A.storage.key(0);
```

## length() <Badge type="tip" text="Since 26.12.12.1" /> {#length}

キーの数を取得する。

::: info 注意
localStorage の length はプロパティであるが、ここでは jsapi が非同期呼び出しであるため、メソッドとして実装している。
:::

| 戻り値 | 説明 |
|:---|:---|
| number | キーの数。 |

```javascript
const n = await __A.storage.length();
```

## removeItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#removeItem}

指定キーを削除する。

::: info 注意
キーが存在しない場合は成功とみなす。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| key | string | キー。 |

```javascript
await __A.storage.removeItem('theme');
```

## setItem(key, value) <Badge type="tip" text="Since 26.12.12.1" /> {#setItem}

キー値ペアを設定する。

::: info 注意
value は文字列に変換して保存される：文字列そのまま、\`null\` は \`'null'\` として保存され、ブール値は \`'true'\` / \`'false'\` として保存される、
その他のタイプは \`str()\` に変換される。保存構造については先に JSON.stringify を行ってください。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| key | string | キー。 |
| value |  | 値、任意のタイプ、上記説明参照。 |

```javascript
await __A.storage.setItem('theme', 'dark');
await __A.storage.setItem('count', 42);       // 存为 '42'
await __A.storage.setItem('user', JSON.stringify({name: '张三'}));
```

