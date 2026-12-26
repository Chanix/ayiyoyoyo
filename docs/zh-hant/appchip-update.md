---
layout: doc
---

# 發佈與升級 {#appchip-update}

小應用程式開發、打包完成後，需要將其交給使用者，並在之後發佈新版本。本文說明 ayiyoyoyo 的小應用程式分發與升級協議：設定更新源、產生更新清單、托管檔案，以及使用者端如何安裝和升級。

> 一句話：**一個 `update.json` 連結，既是升級源，也是安裝連結。**

## 整體流程

1. 在 `appchip.json` 中寫明版本號 `version` 和更新地址 `update_url`；
2. 打包得到 zip；
3. 產生更新清單 `update.json`（版本、zip 地址、sha256、大小）；
4. 將 zip 和 `update.json` 上傳到任何支援 http/https 存取的位置；
5. 將 `update_url` 發給使用者——使用者首次可以用它「從連結安裝」；安裝完成後右鍵「檢查更新」即可升級到後續版本。

## 1. 在 appchip.json 中聲明版本與更新源

欄位說明見[小應用程式簡介 - appchip.json](/zh-hant/what-is-appchip#appchip-json)。與發佈、升級相關的是這兩個欄位：

```json
{
  "id": "myapp",
  "version": "1.0.1",
  "update_url": "https://example.com/appchip/myapp/update.json"
}
```

| 欄位 | 說明 |
|---|---|
| `version` | 版本號，只能為**數字和點**（如 `1.0.1`、`26.12.12.2`），預設為 `0.0.0.1`；預發布請使用第四段數字（如 `1.0.0.1`），不要寫 `-beta`、`v1.0` 這類後綴或前綴 |
| `update_url` | 更新清單 `update.json` 的地址，只支援 `http` / `https`；建議使用長期不變（固定）的地址 |

- 不要寫 `update_url` = 該小應用不提供更新，管理員右鍵菜單裡不會出現「檢查更新」；
- 升級只能升不能降：清單中的版本號必須高於本地版本，才算有更新；
- 每次發版，`appchip.json` 裡的 `version` 必須與 `update.json` 裡聲明的 `version` 一致（協議會校驗）；
- 修改 `update_url` 後需要重新打包發布，使用者安裝新版後才會改用新地址。

## 2. 打包

按[打包分發](/zh-hant/packaging)裡的方式打包（DevKit 的「打包小應用」或 `__A.appchip.pack`）。zip 檔名建議帶上版本號（如 `myapp-1.0.1.zip`），並且**這份 zip 就是最終上傳的那一個檔案**。

::: warning
`update.json` 裡的 `sha256` 是對最終上傳的 zip 檔案計算的。zip 內記錄了檔案時間戳，同一目錄重新打包會得到不同位元組、哈希就不對上了。不要在算出哈希或上傳之後再重新打包。
:::

## 3. 生成更新清單 update.json

```json
{
  "version": "1.0.1",
  "url": "myapp-1.0.1.zip",
  "sha256": "d1c4bb39cb369ba4103f2c6e2306700316d41495a9f0068556a02979e05638f6",
  "size": 324
}
```

| 欄位 | 必填 | 說明 |
|---|---|---|
| `version` | 是 | 新版本號，必須匹配 `^\d+(\.\d+)*$`（數字和點），否則整份清單失效 |
| `url` | 是 | zip 的下載地址，`http` / `https`；**支援相對地址**（相對 `update.json` 自身地址解析），也可以寫其他主機上的絕對地址（如 CDN） |
| `sha256` | 是 | zip 檔案的 SHA-256，64 位十六進制；缺失或格式不正確直接拒絕更新 |
| `size` | 否 | zip 的字節數；有則校驗，不匹配即中止 |

清單中其他不認識的欄位會被用戶端忽略。

生成方式二選一：

- **使用基座儲存庫提供的工具**（推薦）：在 ayiyoyoyo-core 儲存庫根目錄執行

  ```
  uv run tools/make_update_json.py myapp-1.0.1.zip --version 1.0.1
  ```

腳本會讀取你手上的這個 zip 計算 `sha256` / `size`，並在 `update.json` 裡把 `url` 寫成 zip 的檔名（相對地址，適合 zip 與 `update.json` 放在同一目錄）。zip 在其他地址時加 `--url https://...`。它還會自檢包內清單能否解析、包內 `version` 是否等於 `--version`、是否有 `id`。
- **自己生成**：按上表填寫即可，`sha256` 用 `sha256sum myapp-1.0.1.zip`（Linux）或 `certutil -hashfile myapp-1.0.1.zip SHA256`（Windows）計算。

## 4. 托管

任何能透過 http/https 訪問的靜態托管都可以：自己的伺服器、物件儲存、GitHub Release 資產等。注意這幾點：

- `update.json` 要**短快取**（`Cache-Control: no-cache` 或 `max-age=60`），否則伺服器或 CDN 快取住舊清單，用戶會一直檢查不到新版本；
- zip 檔名帶版本號（如 `myapp-1.0.1.zip`），同一個 URL 不要替換成不同內容——內容變了就換檔名；
- 清單中的 zip `url` 可以指向其他主機（例如將 zip 放在 CDN 或物件儲存空間），用戶端會按 `update.json` 解析；
- 建議全站使用 HTTPS：`sha256` 只防傳輸損壞與混版本，防不了能同時篡改清單和 zip 的中間人。

## 5. 用戶端側：安裝與檢查更新

### 首次安裝（從連結安裝）

1. 開啟「小應用管理器」→「＋ 添加」→「安裝小應用…」；
2. 在「從連結安裝」輸入框貼上 `update_url`（`update.json` 的地址）或 zip 直鏈；
3. 點「安裝」。基座會讀取清單、按 `sha256` / `size` 校驗下載的 zip 後安裝；安裝完成後小應用的清單裡已帶有 `update_url`，之後即可檢查更新。

### 升級（檢查更新）

1. 在「小應用管理器」裡右鍵小應用 →「檢查更新」；
2. 有新版本時，確認框會顯示版本號和來源域名，確認後下載、校驗並替換程式檔案；
3. 重新開啟小應用生效（開著的視窗保持舊內容）。

### 安裝與升級的行為約定

- 兩種方式都只替換程式目錄，用戶數據目錄 `appdata/data/<id>/` 與瀏覽器數據目錄 `appdata/wvdata/<id>/` 保留不動；
- 下載、哈希校驗、解壓縮、包內清單校驗任何一步失敗，現有程式目錄一個字節都不改；
- 檢查更新只升不降；「從連結安裝」是明確的安裝動作，允許重裝或裝回舊版本；
- 失敗時會給出錯誤提示，不影響已安裝的小應用；
- 使用者在管理員裡編輯的標籤寫回 `appchip.json`；升級會替換清單檔案，以新包裡的 `tags` 為準。長期分發的標籤請寫進小應用原始碼的 `appchip.json`。

## 6. 協議硬規則

- 版本號只能為數字和點；`1.1.0-beta`、`v1.1`、`1.1.0+2` 一律非法；
- 檢查更新時只升不降：清單版本 ≤ 本地版本視為「已是最新」；
- `sha256` 必填（64 位十六進制），`size` 若有必須匹配；
- zip 內必須有 `appchip.json`（在根目錄或一層子目錄裡）：其 `id` 必須等於實際安裝的小應用 id，其 `version` 必須等於 `update.json` 聲明的 `version`；
- 只接受 zip 包，不接受目錄；
- 以 `ayiyoyoyo` 或 `_` 開頭的 id 為保留用途，不能使用。

## 7. 常見問題

**改了 update.json，使用者檢查更新還是舊版本？**
先檢查托管側快取：`update.json` 需要短快取；用戶端每次都會重新請求清單，但伺服器或 CDN 快取著舊清單就會「靜默失敗」。

**可以先傳 zip 再更新 update.json 嗎？**
建議先上傳 zip，再更新 `update.json`，以避免用戶拿到清單時 zip 還沒有就位（404）。

**可以直接給目錄或網頁地址嗎？**
不行，協議只接受 zip 包。

**相關 API**

- [`__A.appchip`](/zh-hant/jsapi/JsapiAppchip)：`pack`、`checkUpdate`、`installUpdate`、`installFromUrl`

