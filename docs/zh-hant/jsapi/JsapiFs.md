---
layout: doc
---

# ayiyoyoyo.api.fs <Badge type="tip" text="Since 26.11.11.1" />

檔案系統操作。

提供讀寫文字、二進位、目錄操作等功能，以當前使用者權限運行。

## basename(path) <Badge type="tip" text="Since 26.11.11.1" /> {#basename}

獲取路徑的檔名部分。

::: info 注意
發生異常時返回空字串。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 路徑。 |

| 返回值 | 說明 |
|:---|:---|
| string | 檔名，失敗時為空字串。 |

```javascript
const name = await __A.fs.basename('C:/a/b.txt');  // name === 'b.txt'
```

## 複製(src, dst, overwrite) <Badge type="tip" text="Since 26.11.11.1" /> {#copy}

複製檔案或目錄。

::: info 注意
檔案使用shutil.copy2（保留元資料）；目錄使用shutil.copytree。
預設overwrite=False，若目標已存在則失敗。
當目錄的overwrite=True時，會整體替換目標目錄（不合併）：先完整拷到暫存目錄，
成功後再轉入；失敗時原目標目錄保持原狀，不會出現半截內容。
來源和目標重疊（相同路徑 / 目標在來源內 / 來源在目標內）會被拒絕。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| src | string | 來源路徑。 |
| dst | string | 目標路徑。 |
| overwrite | boolean | （可選）目標已存在時是否覆寫。預設false。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
await __A.fs.copy('C:/a.txt', 'C:/a.bak');
await __A.fs.copy('C:/dir', 'C:/dir2', true);
```

## dirname(path) <Badge type="tip" text="Since 26.11.11.1" /> {#dirname}

取得路徑的父目錄部分。

::: info 注意
發生異常時返回空字串。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 路徑。 |

| 返回值 | 說明 |
|:---|:---|
| string | 父目錄，失敗時為空字串。 |

```javascript
const dir = await __A.fs.dirname('C:/a/b.txt');  // dir === 'C:/a'
```

## exists(path) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

判斷路徑是否存在。

::: info 注意
內部吞掉 OSError，權限不足、路徑非法等情況也返回 False；path 為 None 等非路徑值同樣返回 False。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 路徑。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 路徑是否存在。 |

```javascript
const ok = await __A.fs.exists('C:/a.txt');
if (ok) console.log('存在');
```

## extract(archive, dest, strip_top) <Badge type="tip" text="Since 26.12.12.2" /> {#extract}

解壓縮封存檔案（zip 或 tar.gz）。

- 支援 \`.zip\` / \`.tar.gz\` / \`.tgz\` / \`.tar\`；成員路徑中的反斜線統一按 \`/\` 處理，
\`strip\_top=True\` 時丟棄第一層目錄（zip 與 tar 都生效）
- 先完整校驗再解壓縮（絕對路徑 / \`..\` 穿越 / 成員類型：只接受普通檔案與目錄；
tar 另拒絕所有符號連結與硬連結；zip 解壓縮後按外部屬性還原權限位）
- 防 zip bomb：條目數超過 100000 或聲明的解壓總大小超過 2 GiB 時直接拒絕，不創建任何檔案
- 先解到目標目錄旁的臨時目錄，全部成功後才提交：目標不存在時整體改名；
目標已存在時按檔案合併（覆蓋同名檔案，保留其它已有檔案）。
校驗或解壓縮失敗不會留下半截內容，也不會改變已存在的目標目錄

::: info 注意
按擴展名自動選擇實現，\*\*Windows 的 zip 與 Unix 的 tar.gz 都支援\*>：
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| archive | string | 封存路徑。 |
| dest | string | 目標目錄（若不存在會自動建立）。 |
| strip_top | boolean | (可選) 是否丟棄第一層目錄。預設 false。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| files | number | 解出的檔案數 |
| dest | string | 目標目錄 |
| msg | string | 結果描述 |

```javascript
const r = await __A.fs.extract('C:/dl/payload.zip', 'C:/app/bin_1.2.3');
if (!r.ok) console.error(r.msg);
```

## isDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isDir}

判斷路徑是否為目錄。

::: info 注意
內部吞掉 OSError，權限不足、路徑非法等情況也返回 False。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 路徑。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 路徑是否為目錄。 |

```javascript
const ok = await __A.fs.isDir('C:/dir');
if (ok) console.log('是目录');
```

## isFile(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isFile}

判斷路徑是否為檔案。

::: info 注意
內部吞掉 OSError，權限不足、路徑非法等情況也返回 False。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 路徑。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 路徑是否為檔案。 |

```javascript
const ok = await __A.fs.isFile('C:/a.txt');
if (ok) console.log('是文件');
```

## join(parts) <Badge type="tip" text="Since 26.11.11.1" /> {#join}

拼接路徑。

::: info 注意
使用系統分隔符進行拼接，自動處理多餘的分隔符。
無參數或發生異常時返回空字串。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| parts | string | 路徑片段，可變參數。 |

| 返回值 | 說明 |
|:---|:---|
| string | 拼接結果，失敗時為空字串。 |

```javascript
const p = await __A.fs.join('C:/a', 'b', 'c.txt');
// p === 'C:/a/b/c.txt'（Windows 下为 C:\a\b\c.txt）
```

## listDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#listDir}

列出目錄內容（不重複搜尋）。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 目錄路徑。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |
| entries | array \| null | 條目清單，每項含： |
| name | string | 名稱 |
| path | string | 完整路徑 |
|  |  | is_file (布林值) |
|  |  | is_dir (布林值) |
| size | number | 位元數量（目錄為 0） |
| mtime | number | 修改時間戳 |

```javascript
const res = await __A.fs.listDir('C:/dir');
if (res.ok) for (const e of res.entries) console.log(e.name, e.is_dir);
```

## mkdirs(路徑) <Badge type="tip" text="Since 26.11.11.1" /> {#mkdirs}

重複建立目錄（包含所有所需的父目錄）。

::: info 注意
若目錄已存在則不報錯。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 目錄路徑。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |
| created | boolean | 本次是否新建（已存在為 false） |

```javascript
await __A.fs.mkdirs('C:/a/b/c');
```

## readBase64(path) <Badge type="tip" text="Since 26.11.11.1" /> {#readBase64}

讀取二進位檔並返回 base64。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 檔案路徑。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |
| base64 | string \| null | base64 內容（成功時） |
| size | number \| null | 字節數（成功時） |

```javascript
const res = await __A.fs.readBase64('C:/a.png');
if (res.ok) img.src = 'data:image/png;base64,' + res.base64;
```

## readText(path, encoding) <Badge type="tip" text="Since 26.11.11.1" /> {#readText}

讀取文字檔。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 檔案路徑。 |
| encoding | string | (可選) 編碼，預設為 'utf-8-sig'。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |
| text | string \| null | 檔案內容（成功時） |

```javascript
const res = await __A.fs.readText('C:/a.txt');
if (res.ok) console.log(res.text);
```

## remove(path) <Badge type="tip" text="Since 26.11.11.1" /> {#remove}

刪除檔案或空目錄。

::: info 注意
當路徑不存在時視為已刪除，返回成功。
目錄非空時會失敗，請使用 rmtree。
符號連結（包括指向目錄的、懸空的）只刪除連結本身，不碰連結目標。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 路徑。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
await __A.fs.remove('C:/a.txt');
```

## rename(src, dst) <Badge type="tip" text="Since 26.11.11.1" /> {#rename}

重新命名或移動檔案/目錄。

::: info 注意
底層是 os.replace：同名檔案直接覆蓋；移動目錄時目標必須不存在或為空目錄
（POSIX 可覆蓋空目錄，Windows 上目標目錄已存在會失敗）；非空目錄、檔案↔目錄、跨磁碟/卷
的移動都會失敗並返回 ok=false（不會自動變成複製+刪除）。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| src | string | 來源路徑。 |
| dst | string | 目標路徑。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
await __A.fs.rename('C:/a.txt', 'C:/b.txt');
```

## rmtree(path) <Badge type="tip" text="Since 26.11.11.1" /> {#rmtree}

遞歸刪除目錄及其內容。

::: info 注意
當路徑不存在時視為已刪除，返回成功。
符號連結（包括指向目錄的、懸空的）只刪除連結本身，不跟進去。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 目錄路徑。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
await __A.fs.rmtree('C:/dir');
```

## sha256(path, chunk_size) <Badge type="tip" text="Since 26.12.12.2" /> {#sha256}

計算檔案的 sha256（流式讀取，不把整個檔案讀進記憶體）。

::: info 注意
用於校驗下載的升級套件：先算哈希再和清單裡的值比對，一致才解壓縮。
預設每次讀 1 MB，25 MB 的套件也不會出現記憶體尖峰。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 檔案路徑。 |
| chunk_size | number | (可選) 每次讀取的位元數，預設 1 MB，範圍 4 KB \~ 16 MB。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| sha256 | string | 十六進制小寫摘要；失敗時為空字串 |
| size | number | 檔案位元數 |
| msg | string | 結果描述 |

```javascript
const r = await __A.fs.sha256('C:/dl/payload.zip');
r.ok && r.sha256 === item.sha256;
```

## stat(path) <Badge type="tip" text="Since 26.11.11.1" /> {#stat}

取得路徑的元資訊。

::: info 注意
一般路徑會追蹤符號連結（與 Python \`stat\` 一致）；懸空符號連結不視為「不存在」——
返回 ok=True，info 為該連結本身的資訊（is\_symlink=True、is\_file/is\_dir=False）。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 路徑。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |
| info | object \| null | 元資訊，含 size / mtime / ctime / is\_file / is\_dir / is\_symlink / mode |

```javascript
const res = await __A.fs.stat('C:/a.txt');
if (res.ok) console.log(res.info.size);
```

## writeBase64(path, b64, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeBase64}

將 base64 寫入二進位檔案（原子寫）。

::: info 注意
預設 mkdir=False，若父目錄不存在則會報錯。
相容 data URL 前置詞（data:image/png;base64,xxx）。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 檔案路徑。 |
| b64 | string | base64 字串。 |
| mkdir | boolean | (可選) 若父目錄不存在時是否自動建立。預設 false。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |
| size | number \| null | 寫入位元數（成功時） |

```javascript
await __A.fs.writeBase64('C:/a.png', base64Str);
```

## writeText(path, text, encoding, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeText}

寫入文字檔案（原子寫：暫存檔案 + 取代）。

::: info 注意
預設 mkdir=False，若父目錄不存在則會報錯。
一律使用 utf-8，不寫 BOM。原子寫（暫存檔案 + fsync + 取代），在 POSIX 上保留原檔案權限。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | 檔案路徑。 |
| text | string | 文字內容。 |
| encoding | string | (可選) 編碼，預設為 'utf-8'。 |
| mkdir | boolean | (可選) 若父目錄不存在時是否自動建立。預設 false。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |
| size | number \| null | 寫入位元數（成功時） |

```javascript
const res = await __A.fs.writeText('C:/a.txt', 'hello');
const res2 = await __A.fs.writeText('C:/new/dir/a.txt', 'hi', 'utf-8', true);
```

