---
layout: doc
---

# ayiyoyoyo.api.tray <Badge type="tip" text="Since 26.12.12.1" />

系統佇列。

每個小應用獨立持有自己的佇列，按 appchip_id 隔離，互不干擾。
同一個小應用同一時刻只有一個佇列；remove 後需要重新 create。

左鍵單擊（Windows 上雙擊亦然）佇列圖示會執行菜單中的預設項目；
菜單未指定 default 時，基座自動補充一個「顯示主視窗」。

配合 appchip.json 的 win_close_to_tray 使用：關閉視窗時隱藏到佇列，
行程繼續運作，使用者從佇列恢復視窗或退出。開啟該欄位的小應用啟動時，
基座會先建立一個兜底佇列（顯示主視窗 / 退出），所以不調用 create() 也能關窗
到佇列；調用了 create() 就重複使用同一個佇列，換成自己的圖示和菜單。

後端：Windows 用 pystray；Linux 用 StatusNotifierItem（org.kde.StatusNotifierItem）
+ DBusMenu（com.canonical.dbusmenu），純粹 D-Bus 實作，不依賴 X11/AppIndicator typelib，
X11 與 Wayland 工作階段皆可使用（deepin 23、KDE、帶 AppIndicator 擴充的 Ubuntu GNOME 等）。
當兩者皆無法滿足（例如 macOS、或 Linux 上沒有 StatusNotifier 宿主）時，isAvailable 會返回 False，
各方法均返回「不支持」。介面按全功能固定，後端可替換。

事件回傳有三種方式，優先順序由高至低：
1. 將項目寫入 \`action: 'show'\|'hide'\|'quit'\|'reload'\` —— 基座直接在 Python 端執行，
0 延遲，即使頁面出現問題也能使用；
2. 將項目寫入 \`onClick: function\` —— 點擊時基座會立即推回頁面執行，不經過輪詢；
3. 都不寫入 —— 事件點擊會進入佇列，由前端 pollEvents 輪詢取得
（{type: 'menu\_click', itemId, timestamp(毫秒)}）。

## create(options) <Badge type="tip" text="Since 26.12.12.1" /> {#create}

為當前小應用程式建立佇列。若已存在則更新圖示和菜單。

::: info 注意
- options.iconBase64 可選：base64 編碼的圖片（兼容 data URL 前置詞），
統一縮放到 32×32；預設時會嘗試使用小應用程式自身的圖示。
- options.menu 是菜單項組数组，schema 請參見 updateMenu。
- 當菜單中沒有 default 項時，基座會自動補充一個「顯示主視窗」。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| options | object | {iconBase64?, title?, menu?} |

| 返回值 | 說明 |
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

取得目前後端的托盤能力。

::: info 注意
click 表示「左鍵單擊會觸發菜單預設項」，沒有獨立的雙擊事件；
在 Windows 上雙擊的第一下同樣會觸發預設項。
action 表示菜單項可用內建動作（show/hide/quit/reload）；
callback 表示菜單項可以直接寫 onClick 函數（點擊由基座推回頁面，不走輪詢）。
:::

| 返回值 | 說明 |
|:---|:---|
| object | {tray, menu, icon, click, action, callback, backend} |

```javascript
const caps = await __A.tray.getCapabilities();
if (caps.menu) { /* 可以设置右键菜单 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

目前平台是否支援系統托盤。

| 返回值 | 說明 |
|:---|:---|
| boolean | 支援返回 true，否則為 false。 |

```javascript
const ok = await __A.tray.isAvailable();
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

取出目前小應用托盤自上次呼叫以來的所有事件，並清空佇列。

::: info 注意
事件結構：{type: 'menu\_click', itemId, timestamp(毫秒)}。
建議前端每 500ms 輪詢一次。
:::

| 返回值 | 說明 |
|:---|:---|
| array | 事件陣列；沒有事件時返回空陣列。 |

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

移除目前的小應用程式佇列。remove 後需要重新 create。

| 返回值 | 說明 |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.remove();
```

## setIcon(icon) <Badge type="tip" text="Since 26.12.12.1" /> {#setIcon}

設定佇列圖示，或讓圖示在幾張圖之間閃爍。

::: info 注意
- 傳遞字串：靜態圖示，同時停止正在進行的閃爍。
- 傳遞物件 \`{icons: \[图1, 图2\], interval: 500}\`：基座在後台執行緒中輪流切換這些圖，
用於「收到訊息時換成對方頭像並閃爍」，使用者處理完再傳一次靜態圖示即可恢復。
- 閃爍跑在基座側，視窗隱藏到佇列後依然有效（前端定時器會被節流）。
- 圖像統一縮放為 32×32，支援 PNG/JPEG 等 PIL 能開啟的格式，允許帶
\`data:image/png;base64,\` 前綴。
- \`icons\` 需要 2\~8 張；\`interval\` 100\~5000 毫秒，預設 500。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| icon | string \| object | base64 圖像，或 {icons, interval} 物件。 |

| 返回值 | 說明 |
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

更新目前小應用的佈景板菜單。

點擊後的回應方式（優先順序由高到低）：
1. \`action\`：內建動作，Python 端直接執行，0 延遲，即使頁面出問題也能使用。
可選 'show' \| 'hide' \| 'quit' \| 'reload'。
2. \`onClick\`：寫一個函數，點擊時由基座立刻推回頁面執行（不走輪詢）。
頁面刷新後的回調會自動失效並退回事件佇列。
3. 都不寫：點擊結果進入 pollEvents 佇列，由前端輪詢取得。
checkbox 的 checked 在重建菜單時生效，點擊本身不會自動切換。

::: info 注意
菜單項目 schema：
{id, label, enabled=True, checked=False, default=False,
type: 'normal'\|'checkbox'\|'separator', submenu: \[\], action, onClick}
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| items | array | 菜單項目陣列。 |

| 返回值 | 說明 |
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

