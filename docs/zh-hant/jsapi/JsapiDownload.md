---
layout: doc
---

# ayiyoyoyo.api.download <Badge type="tip" text="Since 26.12.12.1" />

下載檔案，提供同步結果、可輪詢的進度，以及取消功能。

設計要點：
- download 會阻塞到下載結束，返回 {ok, path, size, error}，前端可直接 await。
- download 在 bridge 工作線程中執行，不觸碰任何 GUI，線程安全。
- progress() 只讀一個鎖定的字典，可在 download 阻塞期間被並發呼叫。
- cancel() 設定取消標記，下載線程在下一輪讀取循環檢查後中斷。
- 同一時間只能允許一個下載：並發呼叫 download 會立即返回 error='Another download is in progress.'。
- 支援指定 Referer。
- 檔名來源優先順序：明確 file_name > Content-Disposition > URL 路徑。
- overwrite=True（預設）時覆蓋同名檔案；overwrite=False 時自動加上 (1)、(2) 後綴。

## cancel() <Badge type="tip" text="Since 26.12.12.1" /> {#cancel}

取消請求以中止目前下載。

僅設定取消標記，實際中斷發生在下載執行緒下一次讀取循環檢查時。
read() 本身會阻塞在 socket 上，最多等待一個區塊讀取時間或超時。

| 返回值 | 說明 |
|:---|:---|
| object | {ok: bool, msg: str} |

```javascript
await __A.download.cancel();
```

## download(url, file_name, save_dir, referer, overwrite) <Badge type="tip" text="Since 26.12.12.1" /> {#download}

同步下載檔案，阻塞到結束才返回。

::: info 注意
檔名來源優先順序：明確 file_name > Content-Disposition > URL 路徑。
儲存目錄由 save_dir 決定，若為空則使用目前工作目錄。
下載過程中先寫臨時檔案，確定最終檔名後再原子重命名。
overwrite=True（預設）時覆蓋同名檔案；overwrite=False 時自動加上 (1)、(2) 後綴。
同一時間僅允許一個下載，已有下載正在進行時會立即返回 error='Another download is in progress.'
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| url | string | 下載地址，僅支援 http/https。 |
| file_name | string | (可選) 檔案名或絕對路徑。若為空則由伺服器或 URL 決定。 |
| save_dir | string | (可選) 儲存目錄。若為空則使用目前工作目錄。 |
| referer | string | (可選) Referer 標頭，若為空則不傳送。 |
| overwrite | boolean | (可選) 目標檔案已存在時是否覆寫。預設為 true。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| path | string \| null | 實際儲存的絕對路徑，失敗時為 null |
| size | number \| null | 檔案位元組數，失敗時為 null |
| error | string | 錯誤訊息，成功時為空字串；取消時為 'Cancelled by user.' |

```javascript
const res = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    'https://example.com/page.html');
// 不覆盖同名文件
const res2 = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    '', '', false);
```

## progress() <Badge type="tip" text="Since 26.12.12.1" /> {#progress}

取得目前下載進度。

可在 download 阻塞期間被並發呼叫。返回值為快照。

| 返回值 | 說明 |
|:---|:---|
| object | state / downloaded / total / speed / error / path |

```javascript
const p = await __A.download.progress();
if (p.total) bar.value = p.downloaded / p.total * 100;
```

