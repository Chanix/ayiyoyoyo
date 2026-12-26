---
layout: doc
---

# ayiyoyoyo.api.mainwin <Badge type="tip" text="Since 26.11.11.1" />

Provides operations on the main window, including display, hide, move, zoom, title, bring to top, etc.

## getHeight() <Badge type="tip" text="Since 26.11.11.1" /> {#getHeight}

Get window height.

| Return value | Description |
|:---|:---|
| number | Height (pixels). |

```javascript
const h = await __A.mainwin.getHeight();
```

## getOnTop() <Badge type="tip" text="Since 26.11.11.1" /> {#getOnTop}

Get whether the window is brought to top.

| Return value | Description |
|:---|:---|
| boolean | Whether brought to top. |

```javascript
const onTop = await __A.mainwin.getOnTop();
```

## getState() <Badge type="tip" text="Since 26.11.11.1" /> {#getState}

Get the current state of the window.

| Return value | Description |
|:---|:---|
| number | Window state: -1 Unknown, 0 Minimized, 1 Normal, 2 Maximized |

```javascript
const state = await __A.mainwin.getState();
if (state === 2) console.log('窗口已最大化');
```

## getStatus() <Badge type="tip" text="Since 26.11.11.1" /> {#getStatus}

Get the comprehensive status of the window.

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| x | number | X coordinate of the top-left corner of the window |
| y | number | Y coordinate of the top-left corner of the window |
| width | number | Width of the window |
| height | number | Height of the window |
| title | string | Window title |
| ontop | boolean | Is the window pinned to the top? |
| state | number | Window state: -1 Unknown, 0 Minimized, 1 Normal, 2 Maximized |

```javascript
const s = await __A.mainwin.getStatus();
console.log(s.x, s.y, s.width, s.height, s.state);
```

## getTitle() <Badge type="tip" text="Since 26.11.11.1" /> {#getTitle}

Get window title.

| Return value | Description |
|:---|:---|
| string | Current window title. |

```javascript
const title = await __A.mainwin.getTitle();
```

## getWidth() <Badge type="tip" text="Since 26.11.11.1" /> {#getWidth}

Get window width.

| Return value | Description |
|:---|:---|
| number | Width (pixels). |

```javascript
const w = await __A.mainwin.getWidth();
```

## getX() <Badge type="tip" text="Since 26.11.11.1" /> {#getX}

Get the X coordinate of the upper-left corner of the window.

| Return value | Description |
|:---|:---|
| number | X coordinate. |

```javascript
const x = await __A.mainwin.getX();
```

## getY() <Badge type="tip" text="Since 26.11.11.1" /> {#getY}

Get the Y coordinate of the upper-left corner of the window.

| Return value | Description |
|:---|:---|
| number | Y coordinate. |

```javascript
const y = await __A.mainwin.getY();
```

## hide() <Badge type="tip" text="Since 26.11.11.1" /> {#hide}

Hide the main window.

```javascript
await __A.mainwin.hide();
```

## loadCss(css) <Badge type="tip" text="Since 26.11.11.1" /> {#loadCss}

Inject CSS.

| Parameters | Type | Description |
|:---|:---|:---|
| css | string | CSS source code. |

```javascript
await __A.mainwin.loadCss('body { background: #000; }');
```

## loadHtml(htmlcode) <Badge type="tip" text="Since 26.11.11.1" /> {#loadHtml}

Load HTML source code.

| Parameters | Type | Description |
|:---|:---|:---|
| htmlcode | string | HTML source code. |

```javascript
await __A.mainwin.loadHtml('<h1>Hello</h1>');
```

## loadUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#loadUrl}

Load specified URL.

| Parameters | Type | Description |
|:---|:---|:---|
| url | string | Target URL. |

```javascript
await __A.mainwin.loadUrl('https://example.com');
```

## maximize() <Badge type="tip" text="Since 26.11.11.1" /> {#maximize}

Maximize window.

```javascript
await __A.mainwin.maximize();
```

## minimize() <Badge type="tip" text="Since 26.11.11.1" /> {#minimize}

Minimize window.

```javascript
await __A.mainwin.minimize();
```

## move(x, y) <Badge type="tip" text="Since 26.11.11.1" /> {#move}

Move the window to the specified coordinates.

| Parameters | Type | Description |
|:---|:---|:---|
| x | number | X coordinate. |
| y | number | Y coordinate. |

```javascript
await __A.mainwin.move(100, 100);
```

## reload() <Badge type="tip" text="Since 26.11.11.1" /> {#reload}

Refresh the current page.

```javascript
await __A.mainwin.reload();
```

## resize(width, height) <Badge type="tip" text="Since 26.11.11.1" /> {#resize}

Adjust the window size.

| Parameters | Type | Description |
|:---|:---|:---|
| width | number | New width. |
| height | number | New height. |

```javascript
await __A.mainwin.resize(800, 600);
```

## restore() <Badge type="tip" text="Since 26.11.11.1" /> {#restore}

Return from maximized/minimized state to normal state.

```javascript
await __A.mainwin.restore();
```

## setOnTop(on_top) <Badge type="tip" text="Since 26.11.11.1" /> {#setOnTop}

Set whether the window is on top.

::: info Note
Synchronize to take effect and return the result (the platform layer has thread safety handled: for WinForms, Invoke goes to the UI thread when cross-thread; for GTK, it goes through idle\_add),
No longer using background threads in a fire-and-forget manner; the sequence of consecutive calls and return values are reliable.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| on_top | boolean | Whether to set as top, default is true. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Reason for failure; empty string when successful |

```javascript
const r = await __A.mainwin.setOnTop(true);
if (!r.ok) console.warn(r.msg);
```

## setTitle(title) <Badge type="tip" text="Since 26.11.11.1" /> {#setTitle}

Set window title.

| Parameters | Type | Description |
|:---|:---|:---|
| title | string | New title. |

```javascript
await __A.mainwin.setTitle('我的应用');
```

## show() <Badge type="tip" text="Since 26.11.11.1" /> {#show}

Display main window.

```javascript
await __A.mainwin.show();
```

## toggleFullscreen() <Badge type="tip" text="Since 26.11.11.1" /> {#toggleFullscreen}

Toggle fullscreen state.

```javascript
await __A.mainwin.toggleFullscreen();
```

