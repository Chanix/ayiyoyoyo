---
layout: doc
---

# ayiyoyoyo.api.clipboard <Badge type="tip" text="Since 26.11.11.1" />

システムのクリップボード読み書き機能を提供し、テキストと画像をサポートする。
画像はbase64エンコードされたPNG形式で転送される。

## clear() <Badge type="tip" text="Since 26.11.11.1" /> {#clear}

クリップボードを空にする。

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 失敗原因、成功時は空文字列 |

```javascript
const r = await __A.clipboard.clear();
```

## getImage() <Badge type="tip" text="Since 26.11.11.1" /> {#getImage}

クリップボードから画像を読み取り、base64エンコードされたPNGを返す。

| 戻り値 | 説明 |
|:---|:---|
| string | base64エンコードされたPNG画像データ；クリップボードに画像がない場合や読み取りに失敗した場合は、空文字列を返す |

```javascript
const b64 = await __A.clipboard.getImage();
if (b64) document.querySelector('#preview').src =
    `data:image/png;base64,${b64}`;
```

## getText() <Badge type="tip" text="Since 26.11.11.1" /> {#getText}

クリップボード内のテキストを取得する。

| 戻り値 | 説明 |
|:---|:---|
| string | クリップボードのテキスト；クリップボードが空である場合や読み取りに失敗した場合は、空文字列を返す |

```javascript
text = await __A.clipboard.getText();
```

## setImage(base64_data) <Badge type="tip" text="Since 26.11.11.1" /> {#setImage}

base64エンコードされた画像をクリップボードに書き込む。

::: info 注意
兼容 \`data:image/png;base64,...\` プレフィックス（自動的に剥がされる）；base64 は厳格モードでチェックする、
不正なデータは ok=false を返す。空白文字列は ok=false を返す（msg='Empty image data.'）。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| base64_data | string | base64エンコードされた画像データ（PNG/JPG どちらも可、内部では統一して RGBA ピクセルに変換される） |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 失敗原因、成功時は空文字列 |

```javascript
const r = await __A.clipboard.setImage(base64String);
if (!r.ok) console.warn(r.msg);
```

## setText(text) <Badge type="tip" text="Since 26.11.11.1" /> {#setText}

テキストをクリップボードに書き込む。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| text | string | コピーするテキスト、デフォルトは空文字列 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 失敗原因、成功時は空文字列 |

```javascript
const r = await __A.clipboard.setText("this is a text");
if (!r.ok) console.warn(r.msg);
```

