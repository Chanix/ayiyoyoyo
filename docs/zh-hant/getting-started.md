---
layout: doc
title: "快速開始"
description: "下載、啟動 ayiyoyoyo，認識小應用管理員，並創建你的第一個小應用。"
---

# 快速開始 {#getting-started}

## 下載

最新版本統一發佈在 GitHub Releases：

<https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

目前提供三平台綠色壓縮包（解壓即用）：

| 平台 | 下載檔案 | 說明 |
|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | 已實測 Windows 11 |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | 已實測 macOS 12.7 Intel；`.app` / DMG 後續提供 |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | 已實測 deepin 23 |

- 每個發佈資產旁都有 `.sha256` 校驗檔案；完整平台說明與校驗方法見[下載頁](/zh-hant/download)。
- 目前為未簽名的預覽版壓縮包；安裝包與程式碼簽名將在後續版本提供。首次啟動可能會遇到系統安全提示，屬正常現象。
- ARM64 暫未正式支援。

::: tip 目錄命名
解壓到任意目錄即可，例如 `C:\ayiyoyoyo`、`/home/user/ayiyoyoyo`。目錄名建議只用英文字母、數字、下劃線 `_` 和連字符 `-`。
:::

## 運行相依性

ayiyoyoyo 已盡量打包好運行環境；如果啟動異常，可以檢查以下系統相依性：

### Windows

需要 Windows 10 及以上，相依於系統自帶的 WebView2。少數精簡版系統可能需要額外安裝，請參閱 [分發應用程式和 WebView2 運行時器](https://learn.microsoft.com/zh-cn/microsoft-edge/webview2/concepts/distribution?tabs=dotnetcsharp) 以及 [下載 Microsoft Edge WebView2](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/consumer/)。

### Linux

需要系統內建 WebKit2 2.22 或以上版本的 GTK。例如 Debian/Ubuntu 系列：

```bash
sudo apt install gir1.2-gtk-3.0 gir1.2-webkit2-4.1
```

其他發行版使用各自的包管理程式，具體請參閱相關文件。

### macOS

使用系統自帶的 WKWebView，無額外相依性；目前發行的套件為 Intel x86_64 版本，在 macOS 12.7 實測可運行。

## 啟動

- **Windows**：雙擊頂層目錄的 `ayiyoyoyo.exe`（啟動器，會自動呼叫 `bin/` 中的主程式）。
- **Linux**：雙擊 `ayiyoyoyo.desktop`，或在終端執行 `bin/ayiyoyoyo`。
- **macOS**：在終端執行 `bin/ayiyoyoyo`（目前尚未提供 `.app` 雙擊套件）。

::: tip Linux / macOS 的 bin 目錄
`bin/ayiyoyoyo` 是啟動指令檔，真正的主程式是 `bin/ayiyoyoyo.bin`；請從頂層目錄啟動，以便正確找到語言套件和資源。
:::

除了圖形介面，也可以透過指令列指定小應用啟動，請參見[指令列參數](/zh-hant/cli-args)。

## 認識小應用管理員

首次啟動會開啟「小應用管理員」，它是內置小應用，用來管理其他小應用：

26.12.31 起預設不預裝任何小應用；首次開啟管理員會看到空狀態，可點「新建小應用 / 安裝小應用 / 查看文件」開始。

- **頂欄**：搜尋方塊、排序（名稱 / 最近使用 / 標識；遞增 / 遞減）、刷新、主題切換、`设置`、`＋ 添加`。
  - 點擊 `＋ 添加` 會展開選單：`安装小应用`（從連結或 zip 安裝）和 `新建小应用`（開啟建立浮層）。
- **分類條**：`全部`、`固定` 和各個標籤分類（帶有數量）。滑鼠滾輪在分類條上可以橫向滾動；一行顯示不完時會顯示左右箭頭。
  - 搜尋方塊只會在當前分類範圍內篩選，各分類的數量會隨搜尋條件變化。
- **小應用卡片**：點擊開啟；右鍵可以固定/取消固定、編輯屬性、檢查更新、卸載等。
- **屬性彈窗**：可以查看資訊，並為普通小應用編輯標籤（最多 16 個，每個不超過 12 個字，按回車或點「添加」來儲存）。內置小應用沒有獨立的清單檔案，標籤不可編輯。

## 創建第一個小應用

1. 開啟管理員 → `＋ 添加` → `新建小应用`，開啟建立浮層；
2. 選擇「包裝遠端網站」，貼上一個公開網址；
3. 等待自動辨識網站名稱、描述和圖示候選；可以修改名稱、appchip id、圖示和視窗尺寸；
4. 點擊建立，新小應用會自動開啟；關閉後從管理員重新開啟，登入狀態和資料仍會保留。

亦可選擇「包裝本地網站」或「從空白開始」。建立完成後，可在管理員右鍵 →「屬性」中編輯標籤；需要長期沿用之標籤建議寫入 `appchip.json` 的 `tags` 欄位（小應用升級時會以新包清單為準）。

## 安裝與更新小應用

- **安裝**：`＋ 添加` → `安装小应用`，貼上 `update.json` 地址或 zip 直鏈，或選擇本地 zip。
- **更新**：在管理員中右鍵小應用 →「檢查更新」（只升不降，替換程式檔案並保留使用者資料）。
- 批量更新在管理員「設定 → 小應用」中進行；單一小應用可在右鍵「更多...」→「檢查更新」中更新。

詳見[發佈與升級](/zh-hant/appchip-update)。

## 遷移與備份

遷移只需複製目錄：

1. 關閉 ayiyoyoyo；
2. 複製整個頂層目錄到新位置；
3. 在新位置執行可執行檔案。

備份直接備份整個 `ayiyoyoyo/` 目錄即可；不需要安裝、不寫登錄表、不清理系統目錄。詳見[檔案與目錄](/zh-hant/dirs-and-files)。

## 卸載與清理

- 卸載某個小應用：在管理器中卸載，或關閉後刪除對應的 `appdata/appchips/<id>`、`appdata/data/<id>`、`appdata/wvdata/<id>`。
- 徹底卸載 ayiyoyoyo：刪除整個頂層目錄即可。

