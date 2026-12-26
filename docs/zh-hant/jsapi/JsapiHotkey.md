---
layout: doc
---

# ayiyoyoyo.api.hotkey <Badge type="tip" text="Since 26.12.12.1" />

系統級全域熱鍵。

三個平台都使用一般使用者權限，不需要管理員 / root。Windows 與 Linux(X11) 已實現；
Linux(Wayland) 與 macOS 目前不支持，\`isAvailable()\` 會提供原因。

觸發分發與佇列一致，三層優先順序：

1. \`action\`：內建動作（show / hide / toggle / quit / reload），Python 側執行，0 延遲；
2. \`onClick\`：函數回調，基座推回頁面（頁面上的函數會自動換成 id 傳給基座）；
3. 都不給：事件進佇列，前端用 \`pollEvents()\` 取。

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

查詢目前環境能否註冊全域熱鍵。

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 呼叫是否成功，固定為 true。 |
| supported | boolean | 目前環境能否註冊全域熱鍵。 |
| backend | string | 後端標識，win32 / x11 / unsupported。 |
| reason | string | 不可用時的原因（Wayland、無 DISPLAY、macOS 未實現等）；可用時為空字串。 |

```javascript
const info = await __A.hotkey.isAvailable();
if (!info.supported) console.warn('热键不可用:', info.reason);
```

## list() <Badge type="tip" text="Since 26.12.12.1" /> {#list}

列出目前已註冊的熱鍵。

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 呼叫是否成功，固定為 true。 |
| items | array | 每項含 id、combo、action、hasCallback 四個欄位。 |

```javascript
const { items } = await __A.hotkey.list();
console.table(items);
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

取出尚未傳遞的觸發事件（只用 id，沒有 action/onClick 時使用）。

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 呼叫是否成功，固定為 true。 |
| events | array | 每項含 type（固定熱鍵）、id、combo、action、timestamp（毫秒）。 |

```javascript
setInterval(async () => {
  const { events } = await __A.hotkey.pollEvents();
  for (const e of events) console.log('触发', e.id, e.combo);
}, 300);
```

## register(options) <Badge type="tip" text="Since 26.12.12.1" /> {#register}

註冊一個全域熱鍵。

::: info 注意
options 欄位：
- \`id\` (str)：熱鍵識別，重複註冊同一個 id 會先取消舊的。
- \`combo\` (str)：組合鍵，如 \`Ctrl+Alt+K\`，修飾鍵 + 一個主鍵。
- \`action\` (str, optional)：內建動作，show / hide / toggle / quit / reload，在 Python 側執行。
- \`onClick\` (function, 選用)：觸發時呼叫的頁面函數；與 action 同時提供時，action 優先。
- \`callback\` (str, 選用)：內部使用，頁面函數過橋後產生的回調 id。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| options | object | 設定項目，欄位請參見下方說明。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否註冊成功。 |
| id | string | 熱鍵識別碼，原樣返回。 |
| combo | string | 成功時為規範化後的組合鍵寫法（如 Ctrl+Alt+K）。 |
| reason | string | 失敗原因：conflict / unsupported / invalid_combo / unknown action。 |

```javascript
await __A.hotkey.register({ id: 'toggle', combo: 'Ctrl+Alt+K', action: 'toggle' });
await __A.hotkey.register({ id: 'shot', combo: 'Ctrl+Alt+S', onClick: () => capture() });
```

## unregister(rid) <Badge type="tip" text="Since 26.12.12.1" /> {#unregister}

取消一個熱鍵。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| rid | string | 註冊時使用的 id；若不存在則視為成功。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 呼叫是否成功，固定為 true。 |
| removed | boolean | 是否真的已登出一個已存在的熱鍵；若不存在則為 false。 |

```javascript
await __A.hotkey.unregister('toggle');
```

