---
layout: doc
title: "下載 ayiyoyoyo"
description: "下載 ayiyoyoyo 最新版：Windows、macOS、Linux 三平台綠色壓縮包，附 SHA256 驗證與系統要求。"
---

# 下載 ayiyoyoyo {#download}

ayiyoyoyo 所有版本都發佈在 GitHub Releases，目前提供綠色壓縮包（解壓即用）。

**最新版下載：** <https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

## 選擇你的平台

| 平台 | 下載檔案 | 系統要求 | 狀態 |
|---|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Windows 10 及以上 + WebView2 | 已驗證（Windows 11） |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | macOS 12 及以上 Intel | 已驗證（macOS 12.7） |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | WebKit2GTK 2.22+ | 已驗證（deepin 23） |
| Windows / Linux / macOS ARM64 | — | — | 暫未正式支援 |

> 目前發布為未簽名的預覽版壓縮包，尚未提供 Windows 安裝程式、macOS `.app` / DMG、Linux `.deb`；這些會在後續版本補充。

## 下載後

1. 下載對應平台的壓縮包和同名 `.sha256` 檔案；
2. SHA256 驗證（可選但推薦）：
   - Windows：`certutil -hashfile <文件名> SHA256`
   - Linux：`sha256sum <文件名>`
   - macOS：`shasum -a 256 <文件名>`
3. 解壓縮到任意目錄，例如 `C:\ayiyoyoyo` 或 `/home/user/ayiyoyoyo`；
4. 啟動：
   - Windows：雙擊最頂層的 `ayiyoyoyo.exe`
   - Linux：雙擊 `ayiyoyoyo.desktop` 或執行 `bin/ayiyoyoyo`
   - macOS：執行 `bin/ayiyoyoyo`

詳細步驟與系統相依性請見[快速開始](/zh-hant/getting-started)。

## 升級與回滾

- **小應用升級**：在管理員右鍵小應用 →「檢查更新」，只替換程式檔案，保留使用者資料。
- **基座升級**：在小應用管理員開啟「設定 → 關於」→「檢查更新」，再按提示點擊「基座升級」（單 payload 校驗、保留上一版本、支援回滾）；手動替換時請先關閉 ayiyoyoyo、備份 `appdata/`，只替換程式檔案/目錄，不要刪除 `appdata/`。
- **基座回滾**：Windows 頂層執行 `ayiyoyoyo.exe --rollback`；Linux/macOS 執行 `bin/ayiyoyoyo --rollback`，切回 `last-good-version.txt` 記錄或上一個可用版本（含舊 `bin/`）。
- 批量更新在管理員「設定 → 小應用」中進行；單一小應用可在右鍵「更多...」→「檢查更新」中更新。

## 版本與校驗

- GitHub 發行頁面會列出每個平台的完整套件、更新載荷、`sha256` 和發行說明。
- 校驗檔案內容為對應檔案的 SHA-256（64 位十六進制小寫）。
- 如果下載中斷或校驗不符，請重新下載，不要繼續解壓縮運行。

## 舊版本

在 GitHub Releases 的標籤清單中可以找到歷史版本：

<https://github.com/Chanix/ayiyoyoyo-release/releases>

## 相關連結

- [快速開始](/zh-hant/getting-started)
- [選型與對比](/zh-hant/compare)
- [常見問題](/zh-hant/faq)
- [專案原始碼（文件與網站）](https://github.com/Chanix/ayiyoyoyo)

