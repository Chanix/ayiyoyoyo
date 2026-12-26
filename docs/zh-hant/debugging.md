---
layout: doc
---

# 調試方法 {#debugging}

ayiyoyoyo 提供了與 Web 開發一致的調試體驗。

## 調試模式

加上 `--debug` 啟動即可進入調試模式（不加參數為正式模式）：

```shell
ayiyoyoyo --appchip __default__ --debug
```

調試模式會自動開啟：

- 終端/主控台輸出，顯示執行日誌、錯誤訊息
- 瀏覽器開發者工具（DevTools）

從終端直接啟動時日誌會輸出到該終端；Windows 上 `--debug` 會附加到現有主控台或新開主控台視窗。未開啟 `--debug` 時預設右鍵選單會被停用，日誌預設關閉。

## 終端視窗

日誌級別由環境變數 `AYIYOYOYO_LOG` 控制（off / error / warn / info / debug），正式模式預設關閉日誌。

## DevTools

DevTools 是調試前端程式碼的主要工具，與 Chrome 的開發者工具一致。

### 開啟方式

- **自動開啟**：用 `--debug` 啟動時（可在 `appchip.json` 中以 `wv_open_devtools_in_debug: false` 關閉）
- **手動開啟**：`--debug` 執行時在頁面上按右鍵，選擇「檢查」

### 常用功能

- **Console**：查看 `console.log`、執行 JS
- **Elements**：查看和修改 DOM
- **Network**：查看網路請求
- **Sources**：中斷點除錯

更多技巧請參閱 [Chrome DevTools 文件](https://developer.chrome.com/docs/devtools?hl=zh-cn)。

## 遠端除錯

僅 Windows（WebView2）支援（與 Python 版一致；Linux/macOS 不支援此欄位）。在 `appchip.json` 裡設定 `wv_remote_debugging_port`，可以開啟遠端除錯端口：

```json
{
  "wv_remote_debugging_port": 9222
}
```

此欄位在正式模式和除錯模式下都會生效；指定端口後，可用 `http://127.0.0.1:9222/json` 連接除錯，方法與除錯一般 Web 應用相同。

::: warning 正式版不要留此欄位
這個端口在正式模式下同樣會開啟。除錯完記得刪除此欄位，否則等於給了外部程式接管頁面的入口。
:::

這個功能適合：

- 撰寫自動化測試（Playwright、Selenium）
- 用外部工具連接除錯

## 刷新與重啟

- **刷新頁面**：除錯模式下在頁面按右鍵，選擇「重新整理」
- **重新啟動小應用**：修改 `appchip.json`，或大幅修改程式碼後，關閉視窗重新啟動
