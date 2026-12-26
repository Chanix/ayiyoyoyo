---
layout: doc
---

# ayiyoyoyo.api.tray <Badge type="tip" text="Since 26.12.12.1" />

システムトレイ。

各ミニアプリは独自のトレイを保持し、appchip_id で隔離され、互いに干渉しない。
同一ミニアプリにおいて、同一時刻には1つのトレイのみ存在する；remove 後は再作成が必要。

左クリック（Windows上ではダブルクリックも同様）トレイアイコンをクリックすると、メニュー内のデフォルト項目が実行される；
メニュー未指定のデフォルト時、ベースは自動的に「メインウィンドウを表示」を追加する。

appchip.json の win\_close\_to\_tray と併用：ウィンドウを閉じるとトレイに隠れる、
プロセスは継続して実行され、ユーザーはトレイからウィンドウを復元するか退出する。このフィールドが有効な小アプリの起動時、
ベースはまず保険用トレイを作成する（メインウィンドウ表示 / 退出）、そのため create() を呼び出さなくてもウィンドウをトレイに閉じることができる
; create() を呼び出すと、同じトレイを再利用し、自分のアイコンとメニューに変更する。

バックエンド：Windowsではpystray、LinuxではStatusNotifierItem（org.kde.StatusNotifierItem）
+ DBusMenu（com.canonical.dbusmenu）、純D-Bus実装、X11/AppIndicator typelibに依存しない、
X11およびWaylandセッションの両方で使用可能（deepin 23、KDE、AppIndicator拡張機能付きUbuntu GNOMEなど）。
両者とも満たされない場合（例：macOS、またはLinux上にStatusNotifierホストが存在しない場合）isAvailableはFalseを返す、
各メソッドは「サポート不可」を返す。インターフェースは全機能固定で、バックエンドは交換可能。

イベントのリトリーブには3つの方法があり、優先順位は高い方から低い方へ：
1. メニュー項目をz`action: 'show'\|'hide'\|'quit'\|'reload'\`に書く —— ベースはPython側で直接実行する、
0 遅延、ページに問題が発生しても使用可能；
2. メニュー項目をz`onClick: function\`に書く —— クリック時にベースは即座にページへリトリーブして実行し、プッシュ pollingを行わない；
3. 書かない —— クリックイベントをキューに入れ、フロントエンドのpollEventsでポーリング取得
（{type: 'menu\_click', itemId, timestamp(ミリ秒)}）。

## create(options) <Badge type="tip" text="Since 26.12.12.1" /> {#create}

現在のミニアプリ用にトレイを作成。既に存在する場合はアイコンとメニューを更新する。

::: info 注意
- options.iconBase64 オプション：base64エンコードされた画像（data URLプレフィックスに対応）、
32×32に統一縮小；デフォルトではミニアプリ自身のアイコンを使用しようとする。
- options.menu はメニュー項目の配列で、スキーマはupdateMenuを参照。
- メニューにdefault項目がない場合、ベースは自動的に「メインウィンドウを表示」を追加する。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| options | object | {iconBase64?, title?, menu?} |

| 戻り値 | 説明 |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.create({
    title: '我的应用',
    menu: [
        {label: '显示主窗口', action: 'show', default: true},
        {label: '打开设置', onClick: () => showSettings()},
        {label: '退出', action: 'quit'},
    ],
});
```

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

現在のバックエンドのトレイ機能を取得する。

::: info 注意
clickは「左クリックでメニューのデフォルト項目が呼び出される」ことを意味し、独立したダブルクリックイベントは存在しない；
Windows上では、最初のダブルクリックも同様にデフォルト項目を呼び出す。
actionはメニュー項目が内蔵アクション（show/hide/quit/reload）を使用可能であることを示す；
callback メニュー項目は onClick 関数を直接記述できる（クリックはベースがページに戻し、ポーリングは行われない）。
:::

| 戻り値 | 説明 |
|:---|:---|
| object | {tray, menu, icon, click, action, callback, backend} |

```javascript
const caps = await __A.tray.getCapabilities();
if (caps.menu) { /* 可以设置右键菜单 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

現在のプラットフォームはシステムトレイをサポートしているか。

| 戻り値 | 説明 |
|:---|:---|
| boolean | true を返すことをサポート、それ以外は false。 |

```javascript
const ok = await __A.tray.isAvailable();
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

前回呼び出し以降の現在のミニアプリトレイのすべてのイベントを取得し、キューを空にする。

::: info 注意
イベント構造：{type: 'menu\_click', itemId, timestamp(ミリ秒)}。
フロントエンドは500msごとにポーリングすることを推奨。
:::

| 戻り値 | 説明 |
|:---|:---|
| array | イベント配列；イベントがない場合は空配列を返す。 |

```javascript
setInterval(async () => {
    const events = await __A.tray.pollEvents();
    for (const e of events) {
        if (e.type === 'menu_click' && e.itemId === 'quit') {
            await __A.runtime.exit();
        }
    }
}, 500);
```

## remove() <Badge type="tip" text="Since 26.12.12.1" /> {#remove}

現在のミニアプリのトレイを削除する。remove 後は再び create する必要がある。

| 戻り値 | 説明 |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.remove();
```

## setIcon(icon) <Badge type="tip" text="Since 26.12.12.1" /> {#setIcon}

トレイアイコンを設定するか、アイコンがいくつかの画像の間で点滅するようにする。

::: info 注意
- 文字列を渡す：静的なアイコン、同時に進行中の点滅を停止する。
- オブジェクト \`{icons: \[图1, 图2\], interval: 500}\` を渡す：ベースはバックエンドスレッド内でこれらの画像を順番に切り替える。
「メッセージを受信した際に相手のアイコンに切り替えて点滅する」機能で、ユーザーが処理を完了した後に静的なアイコンを再度送信すれば復旧できます。
- 点滅はベース側で動作し、ウィンドウがトレイに隠れても有効です（フロントエンドタイマーは制限されます）。
- 画像は統一して32×32に縮小し、PNG/JPEGなどのPILで開ける形式をサポートし、添付
`data:image/png;base64,\`プレフィックスを許可します。
- \`icons\`には2～8枚が必要です；\`interval\`は100～5000ミリ秒で、デフォルトは500です。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| icon | string \| object | base64画像、または{icons, interval}オブジェクト。 |

| 戻り値 | 説明 |
|:---|:---|
| object | {ok, error} |

```javascript
// 静态图标
await __A.tray.setIcon(myIconB64);

// 收到消息：换成对方头像并闪烁，用户读完后恢复
await __A.tray.setIcon({ icons: [avatarB64, normalB64], interval: 500 });
await __A.tray.setIcon(normalB64);
```

## updateMenu(items) <Badge type="tip" text="Since 26.12.12.1" /> {#updateMenu}

現在のミニアプリのトレイメニューを更新します。

クリック後の応答方式（優先順位は高い方から低い方へ）：
1. \`action\`：内蔵アクションで、Python側で直接実行され、遅延は0、ページに問題が発生しても使用できます。
選択可能な値：'show' \| 'hide' \| 'quit' \| 'reload'。
2. \`onClick\`：クリック時にベース側で即座にページへ戻して実行する関数を作成します（プーリングは走らない）。
ページが更新された後、コールバックは自動的に無効になりイベントキューに戻されます。
3. 書かない場合：クリック結果はpollEventsキューに入り、フロントエンドがプーリングで取得します。
チェックボックスのcheckedは再構築メニュー時に有効になり、クリック自体では自動的に切り替わらない。

::: info 注意
メニュー項目スキーマ：
{id, label, enabled=True, checked=False, default=False,
type: 'normal'\|'checkbox'\|'separator', submenu: \[\], action, onClick}
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| items | array | メニュー項目配列。 |

| 戻り値 | 説明 |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.updateMenu([
    {label: '显示主窗口', action: 'show', default: true},
    {type: 'separator'},
    {label: '打开设置', onClick: () => showSettings()},
    {label: '退出', action: 'quit'},
]);

// 也可以完全不用上面两种，走轮询：
await __A.tray.updateMenu([{id: 'about', label: '关于'}]);
```

