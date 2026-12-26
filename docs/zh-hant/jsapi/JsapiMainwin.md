---
layout: doc
---

# ayiyoyoyo.api.mainwin <Badge type="tip" text="Since 26.11.11.1" />

提供對主視窗的操作，包括顯示、隱藏、移動、縮放、標題、置頂等。

## getHeight() <Badge type="tip" text="Since 26.11.11.1" /> {#getHeight}

取得視窗高度。

| 返回值 | 說明 |
|:---|:---|
| number | 高度（像素）。 |

```javascript
const h = await __A.mainwin.getHeight();
```

## getOnTop() <Badge type="tip" text="Since 26.11.11.1" /> {#getOnTop}

取得視窗是否置頂。

| 返回值 | 說明 |
|:---|:---|
| boolean | 是否置頂。 |

```javascript
const onTop = await __A.mainwin.getOnTop();
```

## getState() <Badge type="tip" text="Since 26.11.11.1" /> {#getState}

取得視窗當前狀態。

| 返回值 | 說明 |
|:---|:---|
| number | 視窗狀態： -1 未知, 0 最小化, 1 普通, 2 最大化 |

```javascript
const state = await __A.mainwin.getState();
if (state === 2) console.log('窗口已最大化');
```

## getStatus() <Badge type="tip" text="Since 26.11.11.1" /> {#getStatus}

取得視窗的綜合狀態。

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| x | number | 視窗左上角 X 座標 |
| y | number | 視窗左上角 Y 座標 |
| width | number | 視窗寬度 |
| height | number | 視窗高度 |
| title | string | 視窗標題 |
| ontop | boolean | 是否置頂 |
| state | number | 視窗狀態： -1 未知, 0 最小化, 1 普通, 2 最大化 |

```javascript
const s = await __A.mainwin.getStatus();
console.log(s.x, s.y, s.width, s.height, s.state);
```

## getTitle() <Badge type="tip" text="Since 26.11.11.1" /> {#getTitle}

取得視窗標題。

| 返回值 | 說明 |
|:---|:---|
| string | 目前視窗標題。 |

```javascript
const title = await __A.mainwin.getTitle();
```

## getWidth() <Badge type="tip" text="Since 26.11.11.1" /> {#getWidth}

取得視窗寬度。

| 返回值 | 說明 |
|:---|:---|
| number | 寬度（像素）。 |

```javascript
const w = await __A.mainwin.getWidth();
```

## getX() <Badge type="tip" text="Since 26.11.11.1" /> {#getX}

取得視窗左上角的 X 座標。

| 返回值 | 說明 |
|:---|:---|
| number | X 座標。 |

```javascript
const x = await __A.mainwin.getX();
```

## getY() <Badge type="tip" text="Since 26.11.11.1" /> {#getY}

取得視窗左上角的 Y 座標。

| 返回值 | 說明 |
|:---|:---|
| number | Y 座標。 |

```javascript
const y = await __A.mainwin.getY();
```

## hide() <Badge type="tip" text="Since 26.11.11.1" /> {#hide}

隱藏主視窗。

```javascript
await __A.mainwin.hide();
```

## loadCss(css) <Badge type="tip" text="Since 26.11.11.1" /> {#loadCss}

注入 CSS。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| css | string | CSS 原始碼。 |

```javascript
await __A.mainwin.loadCss('body { background: #000; }');
```

## loadHtml(htmlcode) <Badge type="tip" text="Since 26.11.11.1" /> {#loadHtml}

載入 HTML 原始碼。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| htmlcode | string | HTML 原始碼。 |

```javascript
await __A.mainwin.loadHtml('<h1>Hello</h1>');
```

## loadUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#loadUrl}

載入指定 URL。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| url | string | 目標 URL。 |

```javascript
await __A.mainwin.loadUrl('https://example.com');
```

## maximize() <Badge type="tip" text="Since 26.11.11.1" /> {#maximize}

最大化視窗。

```javascript
await __A.mainwin.maximize();
```

## minimize() <Badge type="tip" text="Since 26.11.11.1" /> {#minimize}

最小化視窗。

```javascript
await __A.mainwin.minimize();
```

## move(x, y) <Badge type="tip" text="Since 26.11.11.1" /> {#move}

將視窗移動到指定座標。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| x | number | X 座標。 |
| y | number | Y 座標。 |

```javascript
await __A.mainwin.move(100, 100);
```

## reload() <Badge type="tip" text="Since 26.11.11.1" /> {#reload}

更新目前頁面。

```javascript
await __A.mainwin.reload();
```

## resize(width, height) <Badge type="tip" text="Since 26.11.11.1" /> {#resize}

調整視窗尺寸。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| width | number | 新寬度。 |
| height | number | 新高度。 |

```javascript
await __A.mainwin.resize(800, 600);
```

## restore() <Badge type="tip" text="Since 26.11.11.1" /> {#restore}

從最大化 / 最小化狀態恢復到一般狀態。

```javascript
await __A.mainwin.restore();
```

## setOnTop(on_top) <Badge type="tip" text="Since 26.11.11.1" /> {#setOnTop}

設定視窗是否置頂。

::: info 注意
同步生效並返回結果（平台層已做線程安全處理：WinForms 跨線程時 Invoke 到 UI 線程，GTK 走 idle\_add），
不再使用後台線程 fire-and-forget，連續呼叫順序與返回值都可靠。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| on_top | boolean | 是否置頂，預設 true。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 失敗原因，成功時為空字串 |

```javascript
const r = await __A.mainwin.setOnTop(true);
if (!r.ok) console.warn(r.msg);
```

## setTitle(title) <Badge type="tip" text="Since 26.11.11.1" /> {#setTitle}

設定視窗標題。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| title | string | 新標題。 |

```javascript
await __A.mainwin.setTitle('我的应用');
```

## show() <Badge type="tip" text="Since 26.11.11.1" /> {#show}

顯示主視窗。

```javascript
await __A.mainwin.show();
```

## toggleFullscreen() <Badge type="tip" text="Since 26.11.11.1" /> {#toggleFullscreen}

切換全螢幕狀態。

```javascript
await __A.mainwin.toggleFullscreen();
```

