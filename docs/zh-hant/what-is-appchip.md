---
layout: doc
---

# 什麼是小應用 {#what-is-appchip}

小應用（Appchip）是 ayiyoyoyo 上的運行單元，每个小應用都是一個獨立的應用。

## 小應用的構成

一個小應用程式就是一個目錄，包含以下檔案：

```
<appchip-id>/
    ├─ appchip.json     小应用配置
    ├─ appchip.ico      Window 图标（可选）
    ├─ appchip.png      Linux  图标（可选）
    ├─ appchip.icns     MacOS  图标（可选）
    ├─ js/              事件处理脚本（可选）
    └─ webroot/         网站根目录（可选）
```

### appchip.json {#appchip-json}

小應用程式的設定檔，定義小應用程式的元資訊和設定參數。格式如下：

```
{
  "id": "a3f17f3a9c2e8b1d4f6a9c2e5a8b7f3a9c2e",
  "name": "我的应用",
  ... ...
}
```

欄位說明：

| 欄位                                | 類型   | 預設值           | 說明                                                    | 版本       |
|-------------------------------------|--------|------------------|---------------------------------------------------------|------------|
| `id`                                | string |                  | 小應用程式唯一識別碼                                          | 26.11.11.1 |
| `name`                              | string | $id              | 小應用程式名稱                                              | 26.11.11.1 |
| `version`                           | string | "0.0.0.1"        | 版本號                                                  | 26.11.11.1 |
| `description`                       | string | ""               | 小應用程式的描述                                              | 26.11.11.1 |
| `tags`                              | array  | []               | 標籤清單（最多 8 個，每個不超過 12 個字）；管理員按標籤分類篩選；亦可透過 `__A.appchip.setTags` 寫回 | 26.12.27   |
| `author`                            | string | ""               | 作者                                                    | 26.11.11.1 |
| `update_url`                        | string | null             | 更新源地址（update.json），右鍵菜單出現「檢查更新」     | 26.12.12.2 |
| `url`                               | string | "/"              | 入口地址                                                | 26.11.11.1 |
| `html`                              | string | null             | HTML 代碼，優先於 `url`                                 | 26.11.11.1 |
| `win_title`                         | string | "$name $version" | 視窗標題                                                | 26.11.11.1 |
| `win_width`                         | number | 800              | 視窗寬度                                                | 26.11.11.1 |
| `win_height`                        | number | 600              | 視窗高度                                                | 26.11.11.1 |
| `win_x`                             | number | null             | 視窗左上角的 X 座標，null 表示居中                        | 26.11.11.1 |
| `win_y`                             | number | null             | 視窗左上角的 Y 座標，null 表示居中                        | 26.11.11.1 |
| `win_min_width`                     | number | 0                | 最小視窗寬度，0 表示不限制                              | 26.11.11.1 |
| `win_min_height`                    | number | 0                | 最小視窗高度，0 表示不限制                              | 26.11.11.1 |
| `win_hidden`                        | bool   | false            | 啟動時隱藏視窗                                          | 26.11.11.1 |
| `win_confirm_close`                 | bool   | false            | 關閉時彈出確認框                                          | 26.11.11.1 |
| `win_on_top`                        | bool   | false            | 將視窗置頂                                                | 26.11.11.1 |
| `win_resizable`                     | bool   | true             | 視窗可調整大小                                          | 26.11.11.1 |
| `win_fullscreen`                    | bool   | false            | 全螢幕啟動                                                | 26.11.11.1 |
| `win_close_to_tray`                 | bool   | false            | 關閉視窗時隱藏至佇列（需 `__A.tray`）                   | 26.12.12.1 |
| `win_transparent`                   | bool   | false            | 視窗透明（背景透明，需頁面自行設定透明背景）            | 26.12.12.1 |
| `win_frameless`                     | bool   | false            | 視窗無邊框（沒有標題欄和邊框，拖動/關閉需頁面自行處理） | 26.12.12.1 |
| `win_easy_drag`                     | bool   | false            | 整頁可拖動視窗（配合 `win_frameless` 使用）             | 26.12.12.1 |
| `win_url_timeout`                   | number | 30               | 遠端網站等待頁超時秒數，0 關閉直接導航                  | 26.12.12.1 |
| `wv_open_external_links_in_browser` | bool   | true             | 用瀏覽器開啟外部連結                                    | 26.11.11.1 |
| `wv_allow_downloads`                | bool   | true             | 允許下載                                                | 26.11.11.1 |
| `wv_allow_file_urls`                | bool   | true             | 允許檔案連結                                            | 26.11.11.1 |
| `wv_open_devtools_in_debug`         | bool   | true             | 除錯模式時自動開啟除錯視窗                              | 26.11.11.1 |
| `wv_remote_debugging_port`          | int    | null             | 遠端除錯端口                                            | 26.11.11.1 |
| `wv_drag_region_direct_target_only` | bool   | false            | 拖曳區域匹配模式                                        | 26.11.11.1 |
| `wv_webview2_runtime_path`          | string | null             | webview2 組件路徑                                       | 26.11.11.1 |
| `port`                              | int    | 0                | 本地服務使用的端口號                                    | 26.11.11.1 |
| `ssl`                               | bool   | false            | 本地服務使用 ssl                                        | 26.11.11.1 |
| `user_agent`                        | string | 系統預設         | 指定 UserAgent                                          | 26.11.11.1 |
| `private_mode`                      | bool   | false            | 訪客模式：不保留本地儲存等瀏覽器資料                    | 26.11.11.1 |
| `proxy_server`                      | string | null             | 代理伺服器地址，僅適用於 Windows                         | 26.11.11.1 |
| `text_select`                       | bool   | true             | 允許選定頁面字元                                        | 26.11.11.1 |
| `dataless`                          | bool   | false            | 不建立資料目錄，視窗位置等屬性不會儲存至檔案系統                    | 26.12.12.2 |

::: danger 注意
小應用程式識別請使用工具產生，以避免重複。以 `ayiyoyoyo` 或 `_` 開頭的為保留用途，請勿使用。
:::

### js/ {#js}

儲存事件處理腳本。

命名規則：`mainwin_on_<事件名>.js`

當對應事件觸發時，會讀取此檔案並注入頁面以執行。

支援的事件：

| 事件      | 檔名                    | 觸發時機                    | 版本       |
|-----------|---------------------------|-----------------------------|------------|
| loaded    | `mainwin_on_loaded.js`    | 主視窗載入完成後            | 26.11.11.1 |
| 顯示     | `mainwin_on_shown.js`     | 主視窗顯示後                | 26.11.11.1 |
| 最大化 | `mainwin_on_maximized.js` | 主視窗最大化後              | 26.11.11.1 |
| 最小化 | `mainwin_on_minimized.js` | 主視窗最小化後              | 26.11.11.1 |
| 恢復  | `mainwin_on_restored.js`  | 主視窗從最大化/最小化狀態恢復後 | 26.11.11.1 |
| 移動     | `mainwin_on_moved.js`     | 主視窗移動後                | 26.11.11.1 |
| 調整大小   | `mainwin_on_resized.js`   | 主視窗縮放後                | 26.11.11.1 |

事件腳本可以存取頁面的 `window`，因此可以直接操作 DOM、呼叫擴展。

::: tip 提示
moved 同 resized 事件已進行防抖處理。

若需對無法控制原始碼的網頁進行注入，可寫入 mainwin_on_loaded.js 中。
:::

### webroot/

網站根目錄，存放前端資源（HTML / CSS / JS / 圖片等）。

- **包裝本地網站**時：`webroot/` 裡是網站檔案，`url` 通常是 `index.html`
- **包裝遠端網站**時：沒有 `webroot/`，`url` 直接是遠端地址

### appchip.ico

小應用圖示，可選。放在 `appchip.json` 同目錄下即可，無需在設定中聲明。

