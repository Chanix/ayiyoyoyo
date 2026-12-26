---
layout: doc
---

# ayiyoyoyo.api.mainwin <Badge type="tip" text="Since 26.11.11.1" />

メインウィンドウの操作を提供する、表示、非表示、移動、拡大縮小、タイトル、トップに配置などを含む。

## getHeight() <Badge type="tip" text="Since 26.11.11.1" /> {#getHeight}

ウィンドウの高さを取得する。

| 戻り値 | 説明 |
|:---|:---|
| number | 高さ（ピクセル）。 |

```javascript
const h = await __A.mainwin.getHeight();
```

## getOnTop() <Badge type="tip" text="Since 26.11.11.1" /> {#getOnTop}

ウィンドウがトップに配置されているかどうかを取得する。

| 戻り値 | 説明 |
|:---|:---|
| boolean | トップに表示するかどうか。 |

```javascript
const onTop = await __A.mainwin.getOnTop();
```

## getState() <Badge type="tip" text="Since 26.11.11.1" /> {#getState}

ウィンドウの現在状態を取得する。

| 戻り値 | 説明 |
|:---|:---|
| number | ウィンドウ状態： -1 不明, 0 最小化, 1 通常, 2 最大化 |

```javascript
const state = await __A.mainwin.getState();
if (state === 2) console.log('窗口已最大化');
```

## getStatus() <Badge type="tip" text="Since 26.11.11.1" /> {#getStatus}

ウィンドウの総合状態を取得する。

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| x | number | ウィンドウ左上角のX座標 |
| y | number | ウィンドウ左上角のY座標 |
| width | number | ウィンドウ幅 |
| height | number | ウィンドウ高さ |
| title | string | ウィンドウタイトル |
| ontop | boolean | トップに表示 |
| state | number | ウィンドウ状態： -1 不明, 0 最小化, 1 通常, 2 最大化 |

```javascript
const s = await __A.mainwin.getStatus();
console.log(s.x, s.y, s.width, s.height, s.state);
```

## getTitle() <Badge type="tip" text="Since 26.11.11.1" /> {#getTitle}

ウィンドウタイトルを取得。

| 戻り値 | 説明 |
|:---|:---|
| string | 現在のウィンドウタイトル。 |

```javascript
const title = await __A.mainwin.getTitle();
```

## getWidth() <Badge type="tip" text="Since 26.11.11.1" /> {#getWidth}

ウィンドウ幅を取得。

| 戻り値 | 説明 |
|:---|:---|
| number | 幅（ピクセル）。 |

```javascript
const w = await __A.mainwin.getWidth();
```

## getX() <Badge type="tip" text="Since 26.11.11.1" /> {#getX}

ウィンドウの左上角 X 座標を取得。

| 戻り値 | 説明 |
|:---|:---|
| number | X 座標。 |

```javascript
const x = await __A.mainwin.getX();
```

## getY() <Badge type="tip" text="Since 26.11.11.1" /> {#getY}

ウィンドウの左上隅の Y 座標を取得する。

| 戻り値 | 説明 |
|:---|:---|
| number | Y 座標。 |

```javascript
const y = await __A.mainwin.getY();
```

## hide() <Badge type="tip" text="Since 26.11.11.1" /> {#hide}

メインウィンドウを非表示にする。

```javascript
await __A.mainwin.hide();
```

## loadCss(css) <Badge type="tip" text="Since 26.11.11.1" /> {#loadCss}

CSS を注入する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| css | string | CSS ソースコード。 |

```javascript
await __A.mainwin.loadCss('body { background: #000; }');
```

## loadHtml(htmlcode) <Badge type="tip" text="Since 26.11.11.1" /> {#loadHtml}

HTML ソースコードを読み込む。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| htmlcode | string | HTML ソースコード。 |

```javascript
await __A.mainwin.loadHtml('<h1>Hello</h1>');
```

## loadUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#loadUrl}

指定 URL を読み込む。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| url | string | 目標 URL。 |

```javascript
await __A.mainwin.loadUrl('https://example.com');
```

## maximize() <Badge type="tip" text="Since 26.11.11.1" /> {#maximize}

最大化ウィンドウ。

```javascript
await __A.mainwin.maximize();
```

## minimize() <Badge type="tip" text="Since 26.11.11.1" /> {#minimize}

最小化ウィンドウ。

```javascript
await __A.mainwin.minimize();
```

## move(x, y) <Badge type="tip" text="Since 26.11.11.1" /> {#move}

指定座標にウィンドウを移動する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| x | number | X 座標。 |
| y | number | Y 座標。 |

```javascript
await __A.mainwin.move(100, 100);
```

## reload() <Badge type="tip" text="Since 26.11.11.1" /> {#reload}

現在のページを更新する。

```javascript
await __A.mainwin.reload();
```

## resize(width, height) <Badge type="tip" text="Since 26.11.11.1" /> {#resize}

ウィンドウサイズを調整する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| width | number | 新しい幅。 |
| height | number | 新しい高さ。 |

```javascript
await __A.mainwin.resize(800, 600);
```

## restore() <Badge type="tip" text="Since 26.11.11.1" /> {#restore}

最大化／最小化状態から通常状態に復帰する。

```javascript
await __A.mainwin.restore();
```

## setOnTop(on_top) <Badge type="tip" text="Since 26.11.11.1" /> {#setOnTop}

ウィンドウをトップに配置するかどうかを設定する。

::: info 注意
同期して有効化し、結果を返す（プラットフォーム層ではスレッドセーフ処理が行われている：WinFormsはスレッド間でInvokeがUIスレッドに、GTKはidle\_add経由で実行される），
バックグラウンドスレッドによるfire-and-forgetは使用しない。連続呼び出しの順序と戻り値はどちらも信頼できる。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| on_top | boolean | トップに配置するかどうか、デフォルトはtrue。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 失敗原因、成功時は空文字列 |

```javascript
const r = await __A.mainwin.setOnTop(true);
if (!r.ok) console.warn(r.msg);
```

## setTitle(title) <Badge type="tip" text="Since 26.11.11.1" /> {#setTitle}

ウィンドウのタイトルを設定する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| title | string | 新しいタイトル。 |

```javascript
await __A.mainwin.setTitle('我的应用');
```

## show() <Badge type="tip" text="Since 26.11.11.1" /> {#show}

メインウィンドウを表示する。

```javascript
await __A.mainwin.show();
```

## toggleFullscreen() <Badge type="tip" text="Since 26.11.11.1" /> {#toggleFullscreen}

フルスクリーン状態を切り替える。

```javascript
await __A.mainwin.toggleFullscreen();
```

