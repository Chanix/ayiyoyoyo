---
layout: doc
---

# 開發流程 {#workflow}

本篇介紹小應用從創建到分發的完整開發流程。

## 總覽

```
创建 → 编写 → 调试 → 打包 → 分发
```

## 1. 建立小應用

建議使用管理員內的「新建小应用」精靈來建立。精靈會自動產生：

- 唯一的小應用識別碼 (appchip id)
- `appchip.json` 設定檔
- 基本的目錄結構
- 空的事件處理檔案

開啟管理員，點擊 `＋ 添加` → `新建小应用`，選擇「包裝遠端網站」「包裝本地網站」或「從空白開始」，依照提示填寫資訊即可。

- **包裝遠端網站**：貼上網址後會自動偵測站點名稱、描述與圖示候選；可以修改名稱、appchip id，切換候選圖示或上傳本地圖示，若未找到圖示則使用文字占位；確認後即可建立並自動啟動。
- **包裝本地網站 / 從空白開始**：沿用目錄選擇或空白骨架流程。
- 建立介面按「基礎資訊」「視窗」「瀏覽器」「本機服務」「進階」「發佈與資料」分組，可設定全部小應用選項（視窗尺寸與行為、無痕瀏覽、代理、User Agent、連接埠/SSL、標籤、更新來源等）。
- 管理員是建立入口（`＋ 添加` → `新建小应用`）；DevKit 負責執行、除錯、打包和清除資料，管理員同時負責展示、開啟、安裝、更新和編輯標籤。

詳見[快速開始](/zh-hant/getting-started)。

## 2. 撰寫程式碼

小應用的內容都放在 `webroot/` 目錄下。你可以：

- 寫原生 HTML / CSS / JavaScript
- 使用 Vue / React 等框架，構建後把產物放入 `webroot/`
- 直接包裝已有的網站

入口由 `appchip.json` 的 `url` 欄位決定。支援四種運行模式，詳見[運行模式](/zh-hant/run-modes)。

## 3. 呼叫擴展

在頁面 JS 裡，透過 `__A` 呼叫基座提供的擴展能力：

```javascript
// 读取本地文件信息
const info = await __A.fs.stat('data.json');
console.log(info);

// 读写剪贴板
const text = await __A.clipboard.getText();
await __A.clipboard.setText('Hello');
```

所有擴展方法都是非同步的，需要 `await`。

詳見[JS 擴展與 API](/zh-hant/jsapi)

## 4. 處理事件

小應用可以回應視窗事件。命名規則：`js/mainwin_on_<事件名>.js`

例如，頁面載入完成時執行：

```javascript
// js/mainwin_on_loaded.js
console.log('mainwin_on_loaded');
```

這些腳本在事件觸發時由框架注入頁面執行，可以存取 `window`，直接操作 DOM。

支援的事件見[什麼是小應用](/zh-hant/what-is-appchip#js)。

## 5. 除錯

以 `--debug` 啟動（Windows 為 `ayiyoyoyo.exe --debug`，Linux/macOS 為 `bin/ayiyoyoyo --debug`），會進入除錯模式：

- 自動開啟瀏覽器開發工具 (DevTools)
- 在終端/主控台顯示執行日誌、錯誤訊息（Windows 上 `--debug` 會開啟或附加主控台）
- 啟用預設右鍵選單與除錯快捷鍵

除錯方式與前端程式設計師開發 Web 應用程式完全一致：

- **查看日誌**：在終端/主控台檢視（級別由 `AYIYOYOYO_LOG` 控制）
- **開啟 DevTools**：啟動時自動開啟；也可以在頁面上按右鍵，選擇「檢查」
- **刷新頁面**：在頁面上按右鍵，選擇「重新整理」
- **重新啟動小應用程式**：如果修改了 `appchip.json`，或做了大面積程式碼改動，需要關閉視窗並重新啟動

## 6. 打包

使用 DevKit 的「打包小應用程式」功能，將 `appchips/<id>/` 打包成 zip。

產品檔案名稱固定為 `<appchip-id>.zip`。

詳見[打包與分發](/zh-hant/packaging)。

## 7. 分發

將 zip 分發出去，使用者透過兩種方式安裝：

- **從檔案安裝**：使用者選擇本地 zip
- **從連結安裝**：使用者貼上 `update.json`（更新清單）地址或 zip 直鏈

如果已設定 `update_url`，同一個連結還可用於後續在管理員右鍵選單「檢查更新」升級（替換程式檔案，保留應用程式資料），詳見[發佈與升級](/zh-hant/appchip-update)。

## 8. 標籤與分類

在管理員右鍵小應用 →「屬性」可以編輯標籤（最多 16 個，每個不超過 12 個字），儲存後寫回 `appchip.json`。長期分發的標籤請直接寫入小應用程式碼源的 `appchip.json` 的 `tags` 欄位，避免升級時被覆蓋。


