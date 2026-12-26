---
layout: doc
title: "檔案與目錄"
description: "ayiyoyoyo 頂層目錄、bin 運行時與小應用資料目錄說明。"
---

# 檔案與目錄 {#dirs-and-files}

ayiyoyoyo 是綠色軟體，所有檔案都在同一個目錄下，大致結構如下：

```text
ayiyoyoyo/                顶层目录（名字随意）
    ├─ ayiyoyoyo.exe      Windows 启动器（双击这个）
    ├─ ayiyoyoyo.desktop  Linux 启动入口
    ├─ ayiyoyoyo.icns     macOS 图标
    ├─ ayiyoyoyo.png      其他平台图标
    ├─ bin/               程序本体、启动脚本与运行时资源
    │   ├─ ayiyoyoyo / ayiyoyoyo.exe / ayiyoyoyo.bin
    │   ├─ ayiyoyoyoKit...
    │   ├─ locales/       语言包
    │   ├─ assets/        兜底图标
    │   └─ version.json   版本信息
    └─ appdata/           程序运行数据
        ├─ appchips/      小应用程序
        ├─ data/          小应用数据
        └─ wvdata/        小应用 webview 数据
```

頂層目錄可以放在任意位置，例如 `C:\ayiyoyoyo`。文件裡用 `ayiyoyoyo/` 代指這個頂層目錄。

::: tip 啟動器
Windows 頂層的 `ayiyoyoyo.exe` 是很小的啟動器，它把工作目錄設為頂層目錄，再啟動 `bin/` 裡的主程式。

Linux / macOS 的 `bin/ayiyoyoyo` 是啟動腳本，真正的主程式是 `bin/ayiyoyoyo.bin`；請從頂層目錄或腳本啟動，以便正確找到 `bin/locales/` 和 `bin/assets/`。
:::

## ayiyoyoyo/bin/

存放程式本體和運行時支援檔案。升級基座時替換 `bin/` 即可（更新器會先下載校驗，失敗會回滾）。

ayiyoyoyo 有兩個可執行入口：**ayiyoyoyo** 與 **ayiyoyoyoKit**（= ayiyoyoyo + 除錯工具）。

::: code-group

```text [Windows]
ayiyoyoyo.exe
ayiyoyoyoKit.exe
```

```text [Linux]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

```text [macOS]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

:::

兩者功能特性一致，ayiyoyoyoKit 增加了一些除錯工具：

- 在終端視窗中，顯示運行日誌、錯誤訊息等底層除錯資訊；
- 可打開瀏覽器開發工具（DevTools）；
- 在小應用主視窗點擊右鍵，會打開上下文選單；
- 支援瀏覽器的快捷鍵，例如 Ctrl + 上一頁/下一頁。

### ayiyoyoyo/bin/assets/

視窗圖示與佇列圖示的兜底資源：

```text
assets/
    ├─ ayiyoyoyo.ico     Windows 图标（窗口 + 托盘兜底）
    └─ ayiyoyoyo.png     其他平台的图标
```

當小應用無獨立的圖示時，佇列圖示會使用這裡的兜底圖。**不要刪除這個目錄。**

### ayiyoyoyo/bin/locales/

介面內建文案的語言包，`en.json`（英文兜底，發行包中不包含）與 `zh_hans.json`（簡體中文）。程式啟動時按**工作目錄**查找 `locales/`，所以別把 `bin/` 裡的主程式單獨拷出來運行，否則介面文案會全部回退為英文。

### ayiyoyoyo/bin/version.json

當前基座版本與建構資訊，啟動和更新時會讀取。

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

