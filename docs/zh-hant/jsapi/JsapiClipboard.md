---
layout: doc
---

# ayiyoyoyo.api.clipboard <Badge type="tip" text="Since 26.11.11.1" />

提供系統剪貼簿讀寫能力，支援文字與圖片。
圖片以 base64 編碼的 PNG 格式傳輸。

## clear() <Badge type="tip" text="Since 26.11.11.1" /> {#clear}

清空剪貼簿。

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 失敗原因，成功時為空字串 |

```javascript
const r = await __A.clipboard.clear();
```

## getImage() <Badge type="tip" text="Since 26.11.11.1" /> {#getImage}

從剪貼簿讀取圖片，返回 base64 編碼的 PNG。

| 返回值 | 說明 |
|:---|:---|
| string | base64 編碼的 PNG 圖片資料；若剪貼簿中無圖片或讀取失敗，返回空字串 |

```javascript
const b64 = await __A.clipboard.getImage();
if (b64) document.querySelector('#preview').src =
    `data:image/png;base64,${b64}`;
```

## getText() <Badge type="tip" text="Since 26.11.11.1" /> {#getText}

取得剪貼簿中的文字。

| 返回值 | 說明 |
|:---|:---|
| string | 剪貼簿文字；若剪貼簿為空或讀取失敗，返回空字串 |

```javascript
text = await __A.clipboard.getText();
```

## setImage(base64_data) <Badge type="tip" text="Since 26.11.11.1" /> {#setImage}

將 base64 編碼的圖片寫入剪貼簿。

::: info 注意
兼容 \`data:image/png;base64,...\` 前綴（會自動移除）；base64 以嚴格模式驗證，
非法資料返回 ok=false。空白字串返回 ok=false（msg='Empty image data.'）。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| base64_data | string | base64 編碼的圖片資料（PNG/JPG 均可，內部會統一轉為 RGBA 像素） |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 失敗原因，成功時為空字串 |

```javascript
const r = await __A.clipboard.setImage(base64String);
if (!r.ok) console.warn(r.msg);
```

## setText(text) <Badge type="tip" text="Since 26.11.11.1" /> {#setText}

將文字寫入剪貼簿。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| text | string | 要複製的文字，預設為空字串 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 失敗原因，成功時為空字串 |

```javascript
const r = await __A.clipboard.setText("this is a text");
if (!r.ok) console.warn(r.msg);
```

