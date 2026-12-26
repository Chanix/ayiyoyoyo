---
layout: doc
---

# ayiyoyoyo.api.autostart <Badge type="tip" text="Since 26.12.12.1" />

開機自啟動管理。

為指定小應用程式的設定、取消、查詢開機自啟動。

支援：
- Windows：啟動目錄下的 .lnk 快捷方式
- Linux：\~/.config/autostart/ 下的 .desktop 檔案
- macOS：\~/Library/LaunchAgents/ 下的 plist

## disable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#disable}

取消指定小應用程式的開機自啟動。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 是否已取消成功。 |

```javascript
await __A.autostart.disable();
await __A.autostart.disable('myapp');
```

## enable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#enable}

設定指定小應用程式自啟動。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 是否已設定成功。 |

```javascript
await __A.autostart.enable();
await __A.autostart.enable('myapp');
```

## isEnabled(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#isEnabled}

查詢指定小應用程式是否已設定自啟動。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 是否已設定。 |

```javascript
const on = await __A.autostart.isEnabled();
```

