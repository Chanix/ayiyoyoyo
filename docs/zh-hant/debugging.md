---
layout: doc
---

# 調試方法 {#debugging}

ayiyoyoyo 提供了與 Web 開發一致的調試體驗。

## 調試模式

調試功能只在 **ayiyoyoyoKit.exe** 下可用。用 `ayiyoyoyo.exe` 啟動時是生產模式，不提供調試工具。

用 ayiyoyoyoKit 啟動小應用，會自動開啟：

- 一個終端視窗，顯示運行日誌、錯誤訊息
- 瀏覽器開發工具（DevTools）

## 終端視窗

終端視窗顯示 ayiyoyoyo 的底層除錯資訊。

## DevTools

DevTools 是除錯前端程式碼的主要工具，與 Chrome 的開發者工具一致。

### 開啟方式

- **自動開啟**：用 ayiyoyoyoKit 啟動時
- **手動開啟**：用 ayiyoyoyoKit 執行小應用，在頁面上按右鍵，選擇「檢查」

### 常用功能

- **Console**：查看 `console.log`、執行 JS
- **Elements**：查看和修改 DOM
- **Network**：查看網路請求
- **Sources**：斷點除錯

更多技巧請參閱 [Chrome DevTools 文件](https://developer.chrome.com/docs/devtools?hl=zh-cn)。

## 遠端除錯

在 `appchip.json` 裡設定 `wv_remote_debugging_port`，可以開啟一個遠端除錯端口：

```json
{
  "wv_remote_debugging_port": 9222
}
```

該欄位**兩種 exe 都會生效**（程式碼裡沒有按除錯模式做判斷），指定端口後除錯方法和除錯普通 Web 應用完全一樣。

::: warning 生產版不要留這個欄位
`ayiyoyoyoKit.exe` 與 `ayiyoyoyo.exe` 用的是同一套程式碼，都會開啟 WebView2 的除錯端口。
除錯完記得把這個欄位刪掉，否則等於給外部程式一個接管頁面的入口。
:::

這個功能適合：

- 撰寫自動化測試（Playwright、Selenium）
- 用外部工具連接除錯

## 刷新與重啟

- **刷新頁面**：在頁面上右鍵，選「刷新」
- **重新啟動小應用**：修改 `appchip.json`，或做大面積程式碼改動後，關閉視窗重新啟動

