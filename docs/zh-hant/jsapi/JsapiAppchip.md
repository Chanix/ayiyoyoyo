---
layout: doc
---

# ayiyoyoyo.api.appchip <Badge type="tip" text="Since 26.11.11.1" />

管理小應用，包括運行、安裝、卸載、打包等。

::: warning 警告
本模組僅供 ayiyoyoyo 專用，如非必要請不要使用。
:::

## checkUpdate(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#checkUpdate}

檢查指定小應用是否有新版本（只檢查，不下載、不安裝）。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 檢查流程是否已完成（若網路或格式錯誤則為 false）。 |
| appchip_id | string \| null | 小應用程式識別碼。 |
| current | string \| null | 本地版本。 |
| latest | string \| null | 更新源上的版本。 |
| has_update | boolean | 是否可以升級。 |
| source | string \| null | 更新源域名，供界面顯示。 |
| msg | string | 說明文字。 |

```javascript
const r = await __A.appchip.checkUpdate('calc');
if (r.has_update) {
    // r.current -> r.latest，来源 r.source
}
```

## createBlank(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createBlank}

建立新的小應用（從空白骨架開始）。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| config | object | 小應用配置，必須包含 id 和 name。 |

| 返回值 | 說明 |
|:---|:---|
| object | 建立結果，包含 ok / id / msg / path / icon。 |

```javascript
const res = await __A.appchip.createBlank({
    id: 'my-app',
    name: '我的应用',
    win_width: 1024,
    win_height: 768,
});
```

## createLocalhost(config, src_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#createLocalhost}

建立新的小應用（包裝本地網站）。

將指定的本地網站目錄整體複製到新小應用的 webroot/ 下，入口固定為 index.html。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| config | object | 小應用配置，欄位見下方 @example。 |
| src_dir | string | 本地網站目錄的完整路徑。 |

| 返回值 | 說明 |
|:---|:---|
| object | 建立結果，包含 ok / id / msg / path / icon。 |

```javascript
const res = await __A.appchip.createLocalhost({ name: '我的应用' }, 'path');
```

## createRemote(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createRemote}

建立新的小應用（包裝遠端網站）。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| config | object | 小應用配置，欄位見下方 @example。 |

| 返回值 | 說明 |
|:---|:---|
| object | 建立結果，包含 ok / id / msg / path / icon。 |

```javascript
const res = await __A.appchip.createRemote({
    name: '我的应用',
    url: 'https://example.com',
    win_width: 1280,
    win_height: 800,
});
```

## exist(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#exist}

判斷指定的小應用是否已安裝。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | 小應用識別碼 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 小應用是否存在。 |

```javascript
await __A.appchip.exist('default');
```

## getDirAppchip(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirAppchip}

取得指定小應用的程式目錄。

::: info 注意
僅依規範拼接路徑，不檢查指定的小應用是否真實存在。
內建小應用無磁碟目錄，返回 None。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |

| 返回值 | 說明 |
|:---|:---|
| string \| null | 小應用程式目錄的絕對路徑；內建小應用返回 null。 |

```javascript
const dir = await __A.appchip.getDirAppchip('default');
const currentDir = await __A.appchip.getDirAppchip(); // 默认为当前小应用
```

## getDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirData}

取得指定小應用程式嘅資料目錄。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |

| 返回值 | 說明 |
|:---|:---|
| string | 小應用程式資料目錄嘅絕對路徑。 |

```javascript
await __A.appchip.getDirData();
await __A.appchip.getDirData('default');
```

## getDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirWebview}

取得指定小應用程式的瀏覽器控制項資料目錄。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |

| 返回值 | 說明 |
|:---|:---|
| string | 小應用程式瀏覽器控制項資料目錄嘅絕對路徑。 |

```javascript
await __A.appchip.getDirWebview();
await __A.appchip.getDirWebview('default');
```

## inspectWebsite(url) <Badge type="tip" text="Since 26.12.26.1" /> {#inspectWebsite}

偵測遠端網站的標題、描述與圖示候選（只讀，不寫檔案）。

只抓取靜態 HTML/圖示，不執行頁面 JS；請求與重新導向會經過公網位址校驗，
限制超時與回應大小。偵測失敗不會擲異常，返回值中 ok 為 false；呼叫方
仍可用 suggested_name 與 suggested_id 繼續建立。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| url | string | 要偵測的網站地址，必須以 http:// 或 https:// 開頭。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
|  |  | site_name、icons、suggested_name、suggested_id、warnings、msg； |
|  |  | 圖示 每項包含 url、source、sizes、preview_png（64px PNG 的 data URL）。 |

```javascript
const info = await __A.appchip.inspectWebsite('https://example.com');
if (info.ok) {
    console.log(info.suggested_name, info.icons[0]?.url);
}
```

## installFromUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromUrl}

從指定網址安裝小應用（覆蓋安裝）。連結可以是 zip 直鏈，也可以是更新清單 update.json。

::: info 注意
- 自動辨識連結內容：下載到的內容是合法更新清單（含 version / url / sha256）時，
依照清單流程處理——下載清單中 url 指向的 zip，校驗 sha256（以及 size，若清單提供），
並核對包內 appchip.json 的 version 與清單一致；否則按 zip 直鏈安裝。
- 更新清單地址就是 appchip.json 的 \`update\_url\`：同一個連結既可用於首次安裝，
也可用於「檢查更新」。
- 這是顯式的安裝動作：已安裝時允許覆蓋重裝或裝回舊版本（checkUpdate 才只升不降）。
- 只替換程式目錄，小應用的資料目錄與 webview 資料目錄保留；任何一步失敗都不動現有程式目錄。
- GitHub 地址直連失敗時會自動嘗試加速節點重試。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| url | string | zip 檔案的下載地址，或 update.json（更新清單）的地址。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| version | string \| null | 實際安裝的版本（包內 appchip.json 的 version）。 |
| previous | string \| null | 已安裝前的版本；首次安裝為 null。 |

```javascript
// zip 直链
const r1 = await __A.appchip.installFromUrl('https://example.com/myapp-1.0.1.zip');
// 更新清单链接（与 appchip.json 的 update_url 相同）：首次安装 / 重装 / 降级
const r2 = await __A.appchip.installFromUrl('https://example.com/appchip/myapp/update.json');
```

## installFromZip(zip_file) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromZip}

從 zip 檔案安裝小應用（覆蓋安裝）。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| zip_file | string | zip 檔案路徑。 |

| 返回值 | 說明 |
|:---|:---|
| object | 安裝結果，包含 ok / id / msg。 |

```javascript
const res = await __A.appchip.installFromZip('C:/downloads/myapp.zip');
```

## installUpdate(appchip_id, expect_version) <Badge type="tip" text="Since 26.12.12.1" /> {#installUpdate}

下載並安裝指定小應用的新版本（覆蓋程式目錄，保留資料目錄）。

::: info 注意
整個過程在暫存目錄完成，任何一步失敗都不動現有程式目錄：
取得 update.json → 下載 zip → 校驗 sha256 / 大小 → 校驗包內 id 與版本
→ 覆蓋安裝（舊目錄移開、失敗回滾）。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |
| expect_version | string | (可選) 使用者確認過的目標版本。傳入時會與更新源 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否安裝成功。 |
| appchip_id | string \| null | 小應用程式識別碼。 |
| previous | string \| null | 升級前的版本。 |
| version | string \| null | 實際安裝的版本。 |
| msg | string | 說明文字。 |

```javascript
const r = await __A.appchip.installUpdate('calc', '26.12.12.2');
```

## isKitAvailable() <Badge type="tip" text="Since 26.11.11.1" /> {#isKitAvailable}

判斷同一目錄中是否存在 DEBUG 版（Kit）執行檔。

| 返回值 | 說明 |
|:---|:---|
| boolean | Kit 版是否可用。 |

```javascript
const ok = await __A.appchip.isKitAvailable();
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

取得所有已安裝的小應用列表（不包含以 '\_' 開頭的小應用）。

| 返回值 | 說明 |
|:---|:---|
| array | 按小應用 ID 升序排列的物件列表。 |

```javascript
// 获取所有已安装的小应用列表（包括默认小应用）
const all_appchips = await __A.appchip.list();
```

## pack(appchip_id, out_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#pack}

將已安裝的小應用打包為可發布的 zip。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | 小應用程式識別碼。 |
| out_dir | string | 輸出目錄的完整路徑。 |

| 返回值 | 說明 |
|:---|:---|
| object | 打包結果，包含 ok / id / msg / path / size / overwritten。 |

```javascript
const res = await __A.appchip.pack('myapp', 'C:/out');
```

## resetDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirData}

清空指定小應用程式嘅資料目錄內容，保留目錄本身。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |

| 返回值 | 說明 |
|:---|:---|
| object | 結果，包含 ok / id / msg。 |

```javascript
const res = await __A.appchip.resetData('myapp');
```

## resetDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirWebview}

清空指定小應用程式的瀏覽器資料目錄內容，保留目錄本身。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |

| 返回值 | 說明 |
|:---|:---|
| object | 結果，包含 ok / id / msg。 |

```javascript
const res = await __A.appchip.resetWebview('myapp');
```

## run(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#run}

以獨立進程運行指定小應用程式（不等待其結束）。

根據 in_debug_mode 選擇生產版或 DEBUG 版（Kit）執行檔：
- in_debug_mode=True → 啟動同目錄的 xxxKit 版本；
- in_debug_mode=False → 啟動當前執行檔（生產版）；
- in_debug_mode=None → 取 ayiyoyoyo.is_debug（預設行為）。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |
| params | string | (可選) 附加命令列參數，按 shell 規則解析。預設為 ""。 |
| in_debug_mode | boolean | (可選) 是否以 DEBUG 模式運行。 |

| 返回值 | 說明 |
|:---|:---|
| number | 新運行小應用的進程號（PID）。 |

```javascript
const pid = await __A.appchip.run('myapp');
const pid2 = await __A.appchip.run('myapp', '--verbose', false);
const pid3 = await __A.appchip.run('myapp', '', true);
```

## runWait(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#runWait}

運行指定小應用並等待其執行完畢，返回運行結果。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | (可選) 小應用識別。預設為 null（即當前小應用）。 |
| params | string | (可選) 附加命令列參數，按 shell 規則解析。預設為 ""。 |
| in_debug_mode | boolean | (可選) 是否以 DEBUG 模式運行。 |

| 返回值 | 說明 |
|:---|:---|
| object | 執行結果，包含 retcode / stdout / stderr。 |

```javascript
const result = await __A.appchip.runWait('default');
console.log(result.retcode, result.stdout, result.stderr);
```

## setTags(appchip_id, tags) <Badge type="tip" text="Since 26.12.27" /> {#setTags}

設定小應用的標籤並寫回 appchip.json。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | 小應用識別碼 |
| tags | array | 標籤列表；自動去除空格、去重；最多 16 個，每個不超過 12 個字 |

| 返回值 | 說明 |
|:---|:---|
| object | 設定結果，包含 ok / id / tags / msg |

```javascript
await __A.appchip.setTags('myapp', ['AI', '阅读']);
```

## uninstall(appchip_id, purge) <Badge type="tip" text="Since 26.11.11.1" /> {#uninstall}

卸載指定小應用。

- 當 purge 為 True 時，刪除小應用的程式包、資料目錄與 Webview 資料目錄；
- 當 purge 為 False 時，僅刪除程式包，保留資料。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| appchip_id | string | 小應用程式識別碼。 |
| purge | boolean | (可選) 是否徹底刪除所有相關資料。預設為 false。 |

| 返回值 | 說明 |
|:---|:---|
| object | 卸載結果，包含 ok / id / msg。 |

```javascript
await __A.appchip.uninstall('myapp');
await __A.appchip.uninstall('myapp', true);
```

