---
layout: doc
---

# ayiyoyoyo.api.clipboard <Badge type="tip" text="Since 26.11.11.1" />

Provide system clipboard read/write capabilities, supporting text and images.
Images are transmitted in PNG format encoded as base64.

## clear() <Badge type="tip" text="Since 26.11.11.1" /> {#clear}

Clear the clipboard.

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Reason for failure; empty string when successful |

```javascript
const r = await __A.clipboard.clear();
```

## getImage() <Badge type="tip" text="Since 26.11.11.1" /> {#getImage}

Reads an image from the clipboard and returns a PNG encoded in base64.

| Return value | Description |
|:---|:---|
| string | Base64-encoded PNG image data; if there is no image in the clipboard or reading fails, returns an empty string |

```javascript
const b64 = await __A.clipboard.getImage();
if (b64) document.querySelector('#preview').src =
    `data:image/png;base64,${b64}`;
```

## getText() <Badge type="tip" text="Since 26.11.11.1" /> {#getText}

Gets the text in the clipboard.

| Return value | Description |
|:---|:---|
| string | Clipboard text; if the clipboard is empty or reading fails, returns an empty string |

```javascript
text = await __A.clipboard.getText();
```

## setImage(base64_data) <Badge type="tip" text="Since 26.11.11.1" /> {#setImage}

Writes a base64-encoded image to the clipboard.

::: info Note
Compatible with \`data:image/png;base64,...\` prefix (will automatically strip); base64 is validated in strict mode,
Illegal data returns ok=false. Blank string returns ok=false (msg='Empty image data.').
:::

| Parameters | Type | Description |
|:---|:---|:---|
| base64_data | string | Base64-encoded image data (PNG/JPG are both supported; internally it will be converted to RGBA pixels) |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Reason for failure; empty string when successful |

```javascript
const r = await __A.clipboard.setImage(base64String);
if (!r.ok) console.warn(r.msg);
```

## setText(text) <Badge type="tip" text="Since 26.11.11.1" /> {#setText}

Write text to the clipboard.

| Parameters | Type | Description |
|:---|:---|:---|
| text | string | Text to be copied, default empty string |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Reason for failure; empty string when successful |

```javascript
const r = await __A.clipboard.setText("this is a text");
if (!r.ok) console.warn(r.msg);
```

