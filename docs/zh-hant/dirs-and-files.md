---
layout: doc
title: "檔案與目錄"
description: "ayiyoyoyo 頂層目錄、bin 運行時與小應用資料目錄說明。"
---

# 檔案與目錄 {#dirs-and-files}

ayiyoyoyo 是綠色軟體，所有檔案都在同一個目錄下，大致結構如下：

```text
ayiyoyoyo/                top-level directory (name can be anything)
    ├─ ayiyoyoyo.exe      Windows launcher (double-click this)
    ├─ ayiyoyoyo.desktop  Linux launcher entry
    ├─ ayiyoyoyo.icns     macOS icon
    ├─ ayiyoyoyo.png      fallback icon (Linux/other)
    ├─ bin/               runtime binaries and metadata
    │   ├─ ayiyoyoyo.exe  Windows runtime (single Rust exe, includes debug mode)
    │   ├─ ayiyoyoyo      Linux/macOS launcher script
    │   ├─ ayiyoyoyo.bin  Linux/macOS runtime (single Rust exe, includes debug mode)
    │   ├─ version.json   version and platform info
    │   └─ LICENSE / THIRD_PARTY_NOTICES.txt  license and third-party notices
    └─ appdata/           runtime data
        ├─ appchips/      installed mini-apps
        ├─ data/          mini-app data
        └─ wvdata/        per-app WebView data
```

頂層目錄可以放在任意位置，例如 `C:\ayiyoyoyo`。文件裡用 `ayiyoyoyo/` 代指這個頂層目錄。

::: tip 啟動器
Windows 頂層的 `ayiyoyoyo.exe` 是很小的啟動器，它把工作目錄設為頂層目錄，再啟動 `bin/` 裡的主程式。

Linux / macOS 的 `bin/ayiyoyoyo` 是啟動腳本，真正的主程式是 `bin/ayiyoyoyo.bin`；請從頂層目錄或腳本啟動，以便正確找到 `bin/` 中的執行檔。
:::

## ayiyoyoyo/bin/

存放程式本體與執行時中繼資料。升級基座時更新 `bin/`（更新器會先下載校驗，失敗會回滾）。

ayiyoyoyo 只有一個執行入口（Rust 單 exe）：

- 正式模式：直接啟動 `ayiyoyoyo` / `ayiyoyoyo.exe`
- 除錯模式：加上 `--debug`，啟用除錯日誌、DevTools、預設右鍵選單與除錯快捷鍵
- Windows 執行檔為 `bin/ayiyoyoyo.exe`；Linux/macOS 為 `bin/ayiyoyoyo` 啟動腳本 + `bin/ayiyoyoyo.bin`

### ayiyoyoyo/bin/version.json

目前基座版本、平台與建置指紋 runtime_id 等資訊，啟動和更新時會讀取。`bin/` 下同時包含 `LICENSE`、`THIRD_PARTY_NOTICES.txt` 等授權與第三方聲明檔案。

## ayiyoyoyo/appdata/

儲存所有運行時資料。

### ayiyoyoyo/appdata/appchips/

儲存所有已安裝的小應用，每個小應用一個子目錄，目錄名稱就是小應用的識別（appchip id）。

```text
appchips/
    ├─ ayiyoyoyo-devkit/    预装：开发者工具（DevKit）
    ├─ ayiyoyoyo-doc/       预装：文档入口
    ├─ <appchip-id-1>/      自己装的或预装的
    ├─ <appchip-id-2>/
    └─ ...
```

::: tip 預設小應用不會在這個目錄裡
「小應用管理員」（`__default__`）是編譯進程內的小應用，**不會**在 `appchips/` 下生成目錄。你只會看到 `data/__default__/` 和 `wvdata/__default__/`，那是它的資料與快取。
:::

### ayiyoyoyo/appdata/data/

儲存每個小應用的資料，每個小應用一個子目錄。

```text
data/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

### ayiyoyoyo/appdata/wvdata/

儲存每個小應用的 webview 資料（快取、Cookie、localStorage 等），每個小應用一個子目錄。

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

## 遷移、備份與清理

- 備份/遷移：關閉 ayiyoyoyo 後複製整個頂層目錄即可；
- 卸載小應用：刪除對應的 `appchips/<id>`、`data/<id>`、`wvdata/<id>`；
- 徹底卸載：刪除整個頂層目錄，不寫登錄表、不留系統垃圾。

