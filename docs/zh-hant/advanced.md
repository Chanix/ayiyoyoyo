---
layout: doc
title: "進階使用"
description: "ayiyoyoyo 效能建議、樣式與 JS 注入、快捷鍵、拖曳及腳本開發說明。"
---

# 進階使用 {#advanced}

## 效能與跨程式呼叫

ayiyoyoyo 在系統 WebView + Python 上運行，適合開發效率工具、內部工具及本地小應用；不適合對即時性有極致要求的系統。

WebView（JavaScript）與基座（Python）之間的呼叫有成本（一次跨界呼叫約 1.5–2 毫秒）。追求效率時，盡量減少往返：

- 要讀 20 個小檔案：不要循環調用 20 次 `__A.fs.readText`，而是一次 `__A.python.exec` 在 Python 側讀完再返回；
- 要跟隨視窗尺寸佈局：不要用 `setInterval` 輪詢，而寫 `js/mainwin_on_resized.js`，由基座在動作結束後通知一次；
- 能合併到一次呼叫的操作就合併，重計算放在 Python 或子程式中。

## 改寫頁面樣式

可以在注入的 JS 中操作 DOM 和 CSS，移除原站廣告、不需要的模組，甚至重新設計介面。

頁面載入完成後的事件可寫在 `js/mainwin_on_loaded.js` 中；注意 `__A` 是頁面載入完成後才注入的，必要時監聽 `ayiyoyoyoReady` 或輪詢 `window.__A`（見[常見問題](/zh-hant/faq)）。

## 快捷鍵與注入 JS

- **頁面內快捷鍵**（只在視窗獲得焦點時生效）：直接用 `document.addEventListener('keydown', ...)`；
- **全域快捷鍵**（應用不在前台也能觸發）：用 [`__A.hotkey`](/zh-hant/jsapi/JsapiHotkey)，純使用者權限，不需要管理員；支援內置動作（`toggle` / `show` / `hide` / `quit` / `reload`）和頁面回調兩種寫法；
- 事件腳本可以注入頁面並存取 `window`，適合用來監聽頁面事件、處理鍵盤快捷鍵等。

## 拖曳與系統級輸入

Web 的拖曳、捲動、特殊點擊可以用 JS 控制即可（`dragstart` / `wheel` / `pointerdown` 等瀏覽器事件在 WebView 裡都正常）。

當需要模擬「操作其他軟體」這類系統級輸入時，基座目前**沒有**內置自動化模組；可以先用 `__A.process` 調用外部工具，或在 `__A.python` 裡呼叫系統 API。

## 腳本開發

小應用程式裡的注入腳本可以操作頁面 DOM、呼叫 `__A` 擴充；瀏覽器擴充能做的很多事在這裡都能做，而且還能呼叫本地系統 API。

請只在你信任的小應用程式/網站中使用這些能力，並遵守目標網站的使用條款。

## 學習資料

- [小應用程式簡介](/zh-hant/what-is-appchip)：清單欄位、目錄結構、事件腳本
- [運行模式](/zh-hant/run-modes)：遠端 / 本地伺服器 / 檔案 / 內嵌 HTML
- [開發流程](/zh-hant/workflow)：從建立到分發
- [JS 擴充與 API](/zh-hant/jsapi)：19 組 JSAPI 參考
- [調試方法](/zh-hant/debugging)：日誌、DevTools、遠端調試

