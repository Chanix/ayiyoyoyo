---
layout: doc
---

# ayiyoyoyo.api.notification <Badge type="tip" text="Since 26.12.12.1" />

桌面通知。

介面覆蓋全功能（urgency / icon / sound / actions / timeout），
目前平台不支持的特性會由 getCapabilities() 報告，notify 會降級處理。

設計要點：
- 介面是契約，後端可替換。未來換 desktop-notifier / win11toast 只改後端。
- 通知是「盡力而為」的能力。ok=True 表示已提交給系統通知服務，
不代表用戶一定會看到（系統免打擾、權限拒絕等無法感知）。
- actions 目前所有後端都不支援，notify 會忽略該參數，getCapabilities 會回報 false。
- 後端依平台原生實作：Windows 使用 Win10/11 原生 Toast（WinRT），macOS 使用通知中心（NSUserNotificationCenter），Linux 使用 libnotify（缺庫時回退 notify-send）。

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

取得目前後端的通知能力。

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| backend | string | 'linux' / 'macos' / 'windows' / '' |
| urgency | boolean | 是否支援 low/normal/critical |
| icon | boolean | 是否支援自訂圖示 |
| sound | boolean | 是否支援通知聲音 |
| actions | boolean | 是否支援動作按鈕 |
| timeout | boolean | 是否支援自訂顯示時間 |

```javascript
const caps = await __A.notification.getCapabilities();
if (caps.sound) { /* 可以播放声音 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

目前環境是否支援桌面通知。

| 返回值 | 說明 |
|:---|:---|
| boolean | 目前環境是否支援桌面通知（始終回傳 true / false，不擲異常）。 |

```javascript
const ok = await __A.notification.isAvailable();
```

## notify(title, body, urgency, icon, sound, actions, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#notify}

發送一條桌面通知，立即回傳，不阻塞等待使用者互動。

::: info 注意
- ok=True 表示已提交給系統通知服務，不代表使用者一定會看到。
- 目前後端不支持的特性會降級忽略，不導致整體失敗。
例如 actions 在目前的所有後端都不支援，傳入的資料也會被忽略。
- urgency 取值 low / normal / critical，非法值按 normal 處理。
- icon 為圖示路徑，Linux 與 Windows 支援（Windows 還會自動使用目前小應用圖示）；macOS 忽略。
- sound 在 Linux 目前的後端不支持，忽略；macOS/Windows 播放預設提示音。
- timeout 為建議顯示秒數，僅 Linux 後端支援。
- Windows 後端直接呼叫系統 WinRT Toast，不啟動 PowerShell；通知立即提交並回傳。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| title | string | 通知標題，必填。 |
| body | string | (可選) 通知正文。 |
| urgency | string | (可選) 優先順序 low / normal / critical。預設 normal。 |
| icon | string | (可選) 圖示路徑，僅 Linux 支援。 |
| sound | boolean | (可選) 是否播放提示音。預設 false。 |
| actions | array | (可選) 動作按鈕清單。目前後端均不支持，忽略。 |
| timeout | number | (可選) 建議顯示秒數，僅 Linux 支援。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已提交給系統通知服務 |
| backend | string | 實際使用的後端 |
| error | string | 錯誤訊息，成功時為空字串 |

```javascript
await __A.notification.notify('下载完成', '文件已保存到 Downloads');
await __A.notification.notify('警告', '磁盘空间不足',
    'critical', '', true);
```

