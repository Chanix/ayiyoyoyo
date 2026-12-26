---
layout: doc
title: "選型與對比：Pake vs ayiyoyoyo"
description: "ayiyoyoyo 同 Pake / PakePlus / Nativefier / WebCatalog 有什麼區別，何時應該選擇哪一個？"
---

# 選型與比較 {#compare}

ayiyoyoyo 不是「更小的 Pake」。兩者解決的問題有重疊，但重心不同：

- **Pake / PakePlus / Nativefier**：將網頁編譯成一個獨立的桌面應用外殼；重點是快速包裝、體積小。
- **ayiyoyoyo**：本地小應用基座；除了包裝網頁，還讓小應用讀寫本地檔案、連接 SQLite，並提供安裝、更新、回滾、DevKit 創建和（開發中的）AI 創建通道。

當只需要最小的網頁外殼時，Pake / PakePlus 往往更合適；當需要本地能力或長期管理小應用時，ayiyoyoyo 更合適。

## 快速判斷

| 你的需求 | 更合適的選擇 |
|---|---|
| 只需要最小網頁外殼，追求最小體積 | Pake / PakePlus |
| 需要多帳號、多空間的 Web 工作台 | WebCatalog 等 |
| 需要本地檔案、SQLite 等本地能力 | **ayiyoyoyo** |
| 需要小應用安裝、更新、回滾 | **ayiyoyoyo** |
| 想將網頁或 AI 工具變成可管理的桌面應用 | **ayiyoyoyo** |
| 系統很舊（例如 macOS 12 Intel）或需要離線綠色便攜 | **ayiyoyoyo**（在支援清單內實測） |

## 核心差異

| 維度 | Pake 類包裝工具 | ayiyoyoyo |
|---|---|---|
| 定位 | 編譯時網頁包裝器 | 本地小應用運行時 + 管理平台 |
| 創建產物 | 一個獨立桌面應用 | 基座 + 可安裝的小應用程式 (appchip) |
| 本地功能 | 主要是 WebView 殼與瀏覽器選項 | JSAPI 直通檔案、SQLite、進程、剪貼簿、佇列、熱鍵等本地能力 |
| 安裝與升級 | 重新構建/替換應用程式 | 管理器中安裝、檢查更新、回滾，保留資料 |
| 建立方式 | 指令列 / 桌面端設定 | DevKit 智慧包裝；AI 建立通道（开发中） |
| 執行模式 | 以遠端 URL 為主 | 遠端 / 本地伺服器 / 檔案 / 內嵌 HTML |
| 專案性質 | Pake CLI 為 GPL-3.0 開源，桌面端為付費產品；PakePlus 為 MIT | MIT 開源，平台免費；獨立應用交付等選用服務 |
| 適合情境 | 只需一個輕量級網頁入口 | 需要本地邏輯、資料、更新管理或 AI 生成的小工具 |

> Pake / PakePlus / WebCatalog 的功能與價格會變化，具體以各自官網和儲存庫為準。

## 與其他方案的關係

- **Nativefier**：經典網頁轉桌面工具，儲存庫已歸檔；需要維護中的替代方案時可考慮 Pake 或 ayiyoyoyo。
- **WebCatalog**：偏多帳號、多空間的工作台與訂閱制桌面用戶端；如果需要本地檔案/資料庫能力，它不覆蓋。
- **Electron / Tauri**：是開發框架，不是終端產品。ayiyoyoyo 使用系統 WebView；Electron 內建 Chromium，Tauri 用系統 WebView + Rust。選擇框架和選擇小應用平台不是同一層問題。
- **Chrome / Edge 的 PWA / 應用模式**：免費、零安裝，適合純網頁入口；但不能讀寫本地檔案、存取本地資料庫或統一管理小應用更新。

## 為何不用 Tauri、與 Tauri 的差異 {#why-not-tauri}

ayiyoyoyo 的 Rust 版和 Tauri 都使用 Rust + 系統 WebView（Windows WebView2 / Linux WebKitGTK / macOS WKWebView），窗口殼這一層技術相近。但二者解決的問題不同：Tauri 是開發框架，ayiyoyoyo 是小應用運行基座（平台）。

- **Tauri**：面向「開發一個桌面應用」。每個應用是一個 Rust 工程，需要 Rust 工具鏈、Tauri 配置、命令/插件，再逐一編譯、打包、簽名和分發。
- **ayiyoyoyo**：面向「裝一次基座，動態安裝和管理小應用」。小應用（appchip）就是 HTML/JS 目錄，不需要編譯，也不接觸 Rust；基座統一提供 `__A`/`__C` JSAPI、管理器、DevKit、安裝/卸載/更新/回滾和預裝應用。

| 維度 | Tauri | ayiyoyoyo |
|---|---|---|
| 定位 | 桌面應用開發框架 | 本地小應用運行時器 + 管理平台 |
| 應用開發 | 每個應用一個 Rust 工程，需編譯打包 | 小應用為 HTML/JS，零編譯、零 Rust |
| 本地能力 | 由應用自行撰寫命令或接入插件，並配置權限 | 基座內置統一 JSAPI（檔案、儲存、下載、HTTP、進程、佇列、熱鍵等），行為跨平台一致 |
| 安裝與升級 | 各應用自行實現或使用 Tauri Updater | 管理器統一安裝、卸載、更新、回滾並保留數據；基座可自動升級 |
| 分發形態 | 每個應用單獨構建、簽名、分發 | 一個綠色基座 + 可動態安裝的小應用 |
| 運行時依賴 | 系統 WebView（Tauri 可引導安裝） | 系統 WebView；基座自身單 exe，無 Python / VC++ 運行庫依賴 |

選擇 Tauri 的前提是你想開發並發佈「一個完整桌面軟體」，且願意維護 Rust 工程和它的權限/插件體系。ayiyoyoyo 的重點不是再造一個 Tauri，而是讓網頁/HTML 小應用以統一契約獲得本地能力和長期管理能力；如果只做單一網頁殼，Tauri 或 Pake 已經足夠，我們也不建議為此重寫基座。我們保留 wry/tao 這一層輕量 WebView 殼，是為了完全控制目錄佈局、自動升級協議、JSAPI 相容性和體積/啟動表現。

## 何時選擇 ayiyoyoyo

- 小工具需要讀寫本地檔案、SQLite、CSV 或調用本地系統能力；
- 需要把多個小應用裝進一個管理器，能安裝、更新、回滾並保留資料；
- 想用 DevKit 從網址快速創建，或未來讓 AI 直接創建小應用；
- 需要綠色便攜、舊系統相容或離線內網使用（在支援的系統/架構範圍內）。

## 什麼時候不選 ayiyoyoyo

- 只要一個儘可能小的網頁桌面殼；
- 需要多帳號工作台、團隊空間、雲同步等 SaaS 能力；
- 需要 ARM64 正式支援、正式程式碼簽名或一鍵安裝包（目前仍在規劃/後續版本中）。

相關：[ayiyoyoyo 是什麼](/zh-hant/what-is-ayiyoyoyo) · [快速開始](/zh-hant/getting-started) · [AI 創建通道（开发中）](/zh-hant/ai-create)

