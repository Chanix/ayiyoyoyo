---
layout: doc
---

# ayiyoyoyo.api.python <Badge type="tip" text="Since 26.11.11.1" />

Python 支援

提供前端 JS 執行 Python 原始碼/檔案的能力。

限制與條件：
- 腳本之間的環境相互隔離，每次執行都會建立新的命名空間；
- 基座不主動注入宿主物件（命名空間只有 \_\_name\_\_ / \_\_file\_\_ / \_\_builtins\_\_），
但 \_\_builtins\_\_ 是完整的，腳本仍可 import 宿主模組，來源需自行信任；
- 腳本可自由 import 任何已安裝的 PyPI 套件；
- 沒有執行超時：腳本死循環會讓這次呼叫一直不回傳（不阻塞基座主執行緒）；
- 並發呼叫在基座側串行執行——stdout 重定向是行程級全域，並行會串台；
- 透過約定 \_\_result\_\_ 向 JS 回傳結果。

返回結構（所有方法統一）：
\`\`\`
{'ok': True,  'result': <\_\_result\_\_>, 'error': '', 'traceback': '', 'stdout': '...'}
{'ok': False, 'result': None, 'error': '...', 'traceback': '...', 'stdout': '...'}
\`\`\`

::: info 注意
\_\_result\_\_ 會經過 Python → JavaScript 轉換，僅支援部分類型：
|   Python   | JavaScript     |
|:------:|:-------|
| bool | boolean |
| int / float | number |
| str | string |
| list / tuple | Array |
| dict | Object |
:::
::: danger 危險
透過本模組可以獲得 python 的強大能力，使用風險自負。
:::

## exec(pysrc) <Badge type="tip" text="Since 26.11.11.1" /> {#exec}

執行一段 Python 原始碼，返回結構化結果。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| pysrc | string | Python 原始碼 |

| 返回值 | 說明 |
|:---|:---|
| dict[str, any] | 請參閱上方的 \_\_返回結構\_\_ |

```javascript
await __A.python.exec("__result__ = 12345");
```

## execFile(py_filepath) <Badge type="tip" text="Since 26.11.11.1" /> {#execFile}

執行指定的 Python 檔案。

::: info 注意
相對路徑會根據進程當前工作目錄（appdata）解析，建議傳送絕對路徑。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| py_filepath | string | Python 檔案路徑 |

| 返回值 | 說明 |
|:---|:---|
| dict[str, any] | 請參閱上方的 \_\_返回結構\_\_ |

```javascript
await __A.python.execFile("D:/appchips/hello/plugins/hello.py");
```

