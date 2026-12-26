---
layout: doc
title: "常見問題"
description: "ayiyoyoyo 產品與開發常見問題：與 Pake 的差異、系統支援、標籤、資料位置、AI 通道以及技術排查。"
---

# 常見問題 {#faq}

## 產品相關

### ayiyoyoyo 同 Pake / Nativefier 有什麼區別？

Pake、Nativefier 主要是將網頁編譯成桌面外殼；ayiyoyoyo 除了包裝網頁，還能讓小應用呼叫本地檔案、Python 和 SQLite，並管理系統安裝、更新和回滾。當只需要最小的網頁外殼時，Pake / PakePlus 更合適；需要本地能力與長期管理時選 ayiyoyoyo。完整對比請參見[選型與對比](/zh-hant/compare)。

### 一定要會寫程式嗎？

不一定。DevKit 可以從網址建立小應用，管理器可以安裝、更新、編輯屬性；若要使用本地 Python、檔案等進階能力，或讓 AI 代寫時可以再寫程式。

### 免費嗎？

ayiyoyoyo 基座與管理器使用 MIT 協議，平台免費開源。沒有按次創建收費、Pro 創建額度或付費壁壘；儲存庫歡迎 issue、回饋與贊助。

### 支援哪些系統？

目前支援 Windows 10/11 x64、macOS Intel（12.7 實測）、Linux x86_64（deepin 23 實測）。ARM64 暫未正式支援；Windows 安裝器、macOS `.app`/DMG、程式碼簽名在後續版本規劃中。

### 小應用的資料保存在哪裡？

保存在 ayiyoyoyo 目錄下的 `appdata/data/<appchip-id>/`；瀏覽器快取與登入狀態在 `appdata/wvdata/<appchip-id>/`。關閉再開資料仍會保留；升級小應用會保留資料；遷移或備份只需複製整個頂層目錄。

### 標籤怎麼用？

- 小應用可以在 `appchip.json` 裡寫 `tags`（字串陣列，最多 8 個，每個不超過 12 個字元）；
- 也可以在管理器右鍵 →「屬性」裡編輯標籤，保存後會寫回該小應用的 `appchip.json`；
- 分類條按「全部 / 固定 / 各標籤」篩選並顯示數量，搜尋在當前分類內生效；
- 內建小應用沒有獨立清單檔案，無法編輯標籤；
- 當小應用升級時，會以新包中的 `appchip.json` 為準；若想長期保留初始標籤，請寫入小應用的原始碼中的 `appchip.json`。

### AI 創建何時可以使用？

目前正於 Phase 1.5 開發中，計畫提供指令列、範本、Agent Skill 和 MCP；完成後首頁會從「開發中」切換為正式入口並附實際演示。計畫說明請見 [AI 創建通道](/zh-hant/ai-create)。

## 開發與排查

### localStorage IndexedDB Cookie

ayiyoyoyo 預設啟動本地伺服器時會使用隨機連接埠，瀏覽器核心（如 WebView2 或 WebKit）會認為這是一個全新的來源（Origin）。

由於瀏覽器的安全策略，localStorage、IndexedDB 和 Cookie 是基於「協議 + 網域名稱 + 連接埠」進行隔離，這導致本地持久化資料在下一次啟動時全部失效。

如何解決：

- 在 `appchip.json` 中透過 `port` 欄位指定連接埠；
- 放棄使用 localStorage、IndexedDB 和 Cookie；
- 使用 ayiyoyoyo 內建的資料儲存方案（`__A.storage`、`__A.fs`、`__A.sqlite3` 等）。

### Vue

Vue Router 主要有 Hash、HTML5 / History、Memory / Abstract 三種路由模式。注意在 `appchip.json` 的 `url` 欄位中輸入正確的值，例如 `"/"`。

### 視窗的位置、尺寸、標題寫了卻不生效

大概率是**欄位名寫錯了前置字元**。基座只認 `win_` / `wv_` 開頭的新欄位名，舊版本的 `main_win_*` 前置字元**已經被忽略**，而 `appchip.json` 裡未知的鍵不會報錯，只會靜默按預設值運行。

典型症狀：清單裡寫著 `"main_win_width": 1024`，實際視窗還是 800×600。

比照[小應用簡介 - appchip.json](/zh-hant/what-is-appchip#appchip-json)的欄位表改過來即可。

### 遠端網站打開很慢，一直白屏

基座已在遠端模式下內置了等待頁和超時兜底（域名解析失敗、連接超時都會給出原因和「重試」按鈕），不會無限白著。如果仍然覺得慢，那是站點自己的回應速度問題。

細節和 `win_url_timeout` 欄位見[運行模式 - 遠端伺服器模式](/zh-hant/run-modes#remote-mode)。

### 頁面裡的 `__A` 是 undefined

`__A`（`window.ayiyoyoyo.api`）是在頁面載入完成後才注入的。兩種情況會撞上：

- 腳本在注入之前就執行了 —— 監聽 `ayiyoyoyoReady` 事件，或輪詢 `window.__A`；
- 頁面在**子框架**裡（例如 `iframe srcdoc`）—— `__A` 只注入主框架，子框架裡天然沒有。

```javascript
// 稳妥的等待方式：事件 + 轮询兜底
function whenReady(fn) {
  if (window.__A) return fn();
  window.addEventListener('ayiyoyoyoReady', fn, { once: true });
  const t = setInterval(() => {
    if (window.__A) { clearInterval(t); fn(); }
  }, 100);
}
```

### 小應用的版本號要和基座版本對齊嗎？

**不需要，兩者完全獨立。** `appchip.json` 的 `version` 是小應用自己的版本，隨便定（例如 `1.0.0`）；基座版本（如 `26.12.27`）與之無關。內置的「小應用管理員」裡顯示的是基座版本，不是小應用版本。

### 為什麼沒有「全部更新」？

目前版本已移除批量更新按鈕，以避免在網路慢時長時間阻塞介面；請在管理員右鍵單一小應用 →「檢查更新」逐一更新。更新失敗不會影響其他小應用。

