---
layout: doc
---

# ayiyoyoyo.api.shell <Badge type="tip" text="Since 26.11.11.1" />

系統 Shell 互動。

## open(target) <Badge type="tip" text="Since 26.11.11.1" /> {#open}

以系統預設方式開啟路徑或 URL。

根據目標類型，交由操作系統的預設處理方式：
- 資料夾：在檔案管理器中開啟
- 檔案：用註冊的預設程式開啟
- URL：用預設瀏覽器開啟

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| target | string | 本地路徑或 URL。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 成功發起開啟動作返回 true，其他返回 false |

```javascript
await __A.shell.open('C:/myapp');              // 打开目录
await __A.shell.open('C:/doc.pdf');            // 打开文件
await __A.shell.open('https://example.com');   // 打开网页
```

