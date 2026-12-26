---
layout: doc
title: "選型與對比：Pake vs ayiyoyoyo"
description: "ayiyoyoyo 同 Pake / PakePlus / Nativefier / WebCatalog 有什麼區別，何時應該選擇哪一個？"
---

# 選型與比較 {#compare}

ayiyoyoyo 不是「更小的 Pake」。兩者解決的問題有重疊，但重心不同：

- **Pake / PakePlus / Nativefier**：將網頁編譯成一個獨立的桌面應用外殼；重點是快速包裝、體積小。
- **ayiyoyoyo**：本地小應用基座；除了包裝網頁，還讓小應用呼叫本地檔案、Python、SQLite，並提供安裝、更新、回滾、DevKit 建立以及（開發中的）AI 建立通道。

當只需要最小的網頁外殼時，Pake / PakePlus 往往更合適；當需要本地能力或長期管理小應用時，ayiyoyoyo 更合適。

## 快速判斷

| 你的需求 | 更合適的選擇 |
|---|---|
| 只需要最小網頁外殼，追求最小體積 | Pake / PakePlus |
| 需要多帳號、多空間的 Web 工作台 | WebCatalog 等 |
| 需要本地檔案、Python、SQLite 能力 | **ayiyoyoyo** |
| 需要小應用安裝、更新、回滾 | **ayiyoyoyo** |
| 想將網頁或 AI 工具變成可管理的桌面應用 | **ayiyoyoyo** |
| 系統很舊（例如 macOS 12 Intel）或需要離線綠色便攜 | **ayiyoyoyo**（在支援清單內實測） |

## 核心差異

| 維度 | Pake 類包裝工具 | ayiyoyoyo |
|---|---|---|
| 定位 | 編譯時網頁包裝器 | 本地小應用運行時 + 管理平台 |
| 創建產物 | 一個獨立桌面應用 | 基座 + 可安裝的小應用程式 (appchip) |
| 本地功能 | 主要是 WebView 殼與瀏覽器選項 | JSAPI 直接連通 Python、檔案、SQLite、進程、剪貼簿、佇列、熱鍵等 |
| 安裝與升級 | 重新構建/替換應用程式 | 管理器中安裝、檢查更新、回滾，保留資料 |
| 建立方式 | 指令列 / 桌面端設定 | DevKit 智慧包裝；AI 建立通道（开发中） |
| 執行模式 | 以遠端 URL 為主 | 遠端 / 本地伺服器 / 檔案 / 內嵌 HTML |
| 專案性質 | Pake CLI 為 GPL-3.0 開源，桌面端為付費產品；PakePlus 為 MIT | MIT 開源，平台免費；獨立應用交付等選用服務 |
| 適合情境 | 只需一個輕量級網頁入口 | 需要本地邏輯、資料、更新管理或 AI 生成的小工具 |

> Pake / PakePlus / WebCatalog 的功能與價格會變化，具體以各自官網和儲存庫為準。

## 與其他方案的關係

- **Nativefier**：經典網頁轉桌面工具，儲存庫已歸檔；需要維護中的替代方案時可考慮 Pake 或 ayiyoyoyo。
- **WebCatalog**：偏多帳號、多空間的工作台與訂閱制桌面用戶端；如果需要本地 Python/檔案能力，它不覆蓋。
- **Electron / Tauri**：是開發框架，不是終端產品。ayiyoyoyo 使用系統 WebView；Electron 內建 Chromium，Tauri 用系統 WebView + Rust。選擇框架和選擇小應用平台不是同一層問題。
- **Chrome / Edge 的 PWA / 應用模式**：免費、零安裝，適合純網頁入口；但不能讀寫本地檔案、運行 Python 或統一管理小應用更新。

## 何時選擇 ayiyoyoyo

- 小工具需要讀寫本地檔案、SQLite、CSV 或調用 Python/PyPI；
- 需要把多個小應用裝進一個管理器，能安裝、更新、回滾並保留資料；
- 想用 DevKit 從網址快速創建，或未來讓 AI 直接創建小應用；
- 需要綠色便攜、舊系統相容或離線內網使用（在支援的系統/架構範圍內）。

## 什麼時候不選 ayiyoyoyo

- 只要一個儘可能小的網頁桌面殼；
- 需要多帳號工作台、團隊空間、雲同步等 SaaS 能力；
- 需要 ARM64 正式支援、正式程式碼簽名或一鍵安裝包（目前仍在規劃/後續版本中）。

相關：[ayiyoyoyo 是什麼](/zh-hant/what-is-ayiyoyoyo) · [快速開始](/zh-hant/getting-started) · [AI 創建通道（开发中）](/zh-hant/ai-create)

