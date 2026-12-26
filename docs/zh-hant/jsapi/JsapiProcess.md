---
layout: doc
---

# ayiyoyoyo.api.process <Badge type="tip" text="Since 26.11.11.1" />

進程管理與操作。

提供執行外部程式、查詢及控制系統進程的能力。

::: info 注意
涉及進程終止的介面（kill / terminate / suspend）具有破壞性，
呼叫方需自行確認目標進程。所有方法返回統一結構，失敗時
返回 ok=False 而非擲異常。
:::
::: danger 危險
透過本模組可以終止任意行程（在使用者權限範圍內），使用風險自負。
:::

## execute(bin_name, params) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

執行指定可執行檔案（不等待），返回行程號。

::: info 注意
當 bin\_name 為命令名稱（而非絕對路徑）時，必須在 PATH 中；
cmd 內建命令（如 dir、echo）需自行經 \`cmd /c\` 呼叫。
params 依 POSIX shell 規則解析，Windows 路徑含空格需自行加引號。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| bin_name | string | 可執行檔案路徑或命令名稱。 |
| params | string \| array | （選用）附加命令行參數。字串依 shell 規則解析 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| pid | number \| null | 行程號 |
| msg | string | 結果描述 |

```javascript
const res = await __A.process.execute('notepad.exe');
if (res.ok) console.log('pid:', res.pid);
```

## executeWait(bin_name, params, timeout) <Badge type="tip" text="Since 26.11.11.1" /> {#executeWait}

執行指定可執行檔案並等待其結束，返回執行結果。

::: info 注意
當 bin\_name 為命令名稱（而非絕對路徑）時，必須在 PATH 中；
cmd 內建命令（如 dir、echo）需自行經 \`cmd /c\` 呼叫。
params 字串依 shell 規則解析（Windows 上反斜杠按路徑字面保留，含空格請加引號），
也可以直接傳字串陣列（不拆開，建議）。
輸出依本機編碼/UTF-8自動辨識解碼（不再硬碼 utf-8）。
超過 timeout 會殺掉子進程並返回 ok=false（msg 以 'Timeout' 開頭）。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| bin_name | string | 可執行檔案路徑或命令名稱。 |
| params | string \| array | (可選) 附加指令列參數。預設為 ""。 |
| timeout | number | (可選) 等待超時（秒）。預設 null 表示一直等。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否成功執行（不代表退出碼為 0） |
| retcode | number \| null | 進程返回碼 |
| stdout | string | 標準輸出 |
| stderr | string | 標準錯誤 |
| msg | string | 結果描述 |

```javascript
const res = await __A.process.executeWait('python', '--version');
console.log(res.retcode, res.stdout, res.stderr);
const res2 = await __A.process.executeWait('git', ['status', '-s'], 10);
```

## exists(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

檢查指定進程是否存在。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| pid | number | 進程號。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 進程是否存在。 |

```javascript
const alive = await __A.process.exists(1234);
```

## getInformation(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#getInformation}

取得指定進程的詳細資訊。

::: info 注意
info 為 psutil.Process.as\_dict() 的結果，欄位名見 psutil 文件，跨版本可能會變化。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| pid | number | 進程號。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| info | object \| null | 進程資訊字典（psutil 的 as\_dict 結果） |
| msg | string | 結果描述 |

```javascript
const res = await __A.process.getInformation(1234);
if (res.ok) console.log(res.info.name, res.info.cpu_percent);
```

## kill(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#kill}

強制終止指定進程。

::: info 注意
在 UNIX 下發送 SIGKILL；在 Windows 下使用 TerminateProcess。
:::
::: danger 危險
進程會立即被終止，不給保存資料機會。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| pid | number | 進程號。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
const res = await __A.process.kill(1234);
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

取得目前所有進程的 PID 列表。

| 返回值 | 說明 |
|:---|:---|
| array | 進程號列表。 |

```javascript
const pids = await __A.process.list();
```

## resume(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#resume}

恢復指定進程。

::: info 注意
UNIX 下發送 SIGCONT；Windows 下恢復所有執行緒。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| pid | number | 進程號。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
const res = await __A.process.resume(1234);
```

## sendSignal(pid, signal) <Badge type="tip" text="Since 26.11.11.1" /> {#sendSignal}

向指定行程發送信號。

::: info 注意
UNIX 下等於 os.kill(pid, sig)；
Windows 下僅支援 SIGTERM、CTRL\_C\_EVENT、CTRL\_BREAK\_EVENT，
其中 SIGTERM 被當作 kill() 的別名。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| pid | number | 進程號。 |
| signal | number | 信號值（見 signal 模組常數）。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
const res = await __A.process.sendSignal(1234, 15);  // SIGTERM
```

## suspend(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#suspend}

暫停指定行程。

::: info 注意
UNIX 下發送 SIGSTOP；Windows 下暫停所有執行緒。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| pid | number | 進程號。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
const res = await __A.process.suspend(1234);
```

## terminate(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#terminate}

終止指定行程。

::: info 注意
UNIX 下發送 SIGTERM；Windows 下等於 kill()。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| pid | number | 進程號。 |

返回值：`object`

| 欄位 | 類型 | 說明 |
|:---|:---|:---|
| ok | boolean | 是否已成功 |
| msg | string | 結果描述 |

```javascript
const res = await __A.process.terminate(1234);
```

