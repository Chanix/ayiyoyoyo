---
layout: doc
---

# ayiyoyoyo.api.dialog <Badge type="tip" text="Since 25.5.1.1" />

提供對原生系統對話框的支持

支援以下幾種：
- 開啟檔案
- 儲存檔案
- 選擇資料夾
- 確認方塊

參數中檔案延伸名的定義：

類型1 (\*.ext11;\*.ext12;\*.ext13...) \| 類型2 (\*.ext21;\*.ext22;\*.ext23...) ...

例如：
文字檔案 (\*.txt;\*.md) \| 程式原始碼 (\*.c;\*.py;\*.java;\*.cpp)

## confirm(message, title) <Badge type="tip" text="Since 25.5.1.1" /> {#confirm}

確認對話框

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| message | string | (可選) 對話框內容，預設為 ''。 |
| title | string | (可選) 對話框標題，預設為 ''。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 選擇 確認 返回 true，其他返回 false。 |

```javascript
await __A.dialog.confirm('真的确认下一步操作吗？', '请确认');
```

## openDir(目錄, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openDir}

選擇資料夾（目錄）對話框

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| directory | string | (可選) 開啟的目錄路徑，預設為 null。 |
| allow_multiple | boolean | (可選) 是否允許多選擇，預設為 false。 |

| 返回值 | 說明 |
|:---|:---|
| array \| null | 選擇的所有檔案清單，取消或其他退出返回 null。 |

```javascript
await __A.dialog.openDir();

await __A.dialog.openDir(null, true);

await __A.dialog.openDir('', false);
```

## openFile(directory, file_types_in_str, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openFile}

打開檔案對話方塊

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| directory | string | (可選) 開啟的目錄路徑，預設為 null。 |
| file_types_in_str | string | (可選) 檔案延伸名，預設為 " (\*.\*)"。請參閱本模組的檔案延伸名定義說明。 |
| allow_multiple | boolean | (可選) 是否允許多選擇，預設為 false。 |

| 返回值 | 說明 |
|:---|:---|
| array \| null | 選擇的所有檔案清單，取消或其他退出返回 null。 |

```javascript
await __A.dialog.openFile();

await __A.dialog.openFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)', true);
```

## saveFile(directory, file_types_in_str) <Badge type="tip" text="Since 25.5.1.1" /> {#saveFile}

另存為對話方塊

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| directory | string | (可選) 開啟的目錄路徑，預設為 null。 |
| file_types_in_str | string | (可選) 檔案延伸名，預設為 " (\*.\*)"。請參閱本模組的檔案延伸名定義說明。 |

| 返回值 | 說明 |
|:---|:---|
| array \| null | 選擇的所有檔案清單，取消或其他退出返回 null。 |

```javascript
await __A.dialog.saveFile();

await __A.dialog.saveFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)');
```

