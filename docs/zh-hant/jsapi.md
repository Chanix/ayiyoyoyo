---
layout: doc
---

# JS 擴充物件概述

窗口載入完成後系統會新增物件 `window.ayiyoyoyo` 供 JavaScript 呼叫。
小應用透過其可以獲得操作本地資源（例如讀寫本地檔案、本地訊息提醒）等增強功能。

`window.ayiyoyoyo` 成功建立後會觸發事件 `ayiyoyoyoReady`。
該事件觸發後就可以在 JavaScript 中使用該物件。否則將會出現錯誤，可以透過聆聽事件來解決這個問題。

```javascript
window.addEventListener('ayiyoyoyoReady', function () {
    alert('ayiyoyoyo 已就绪。');
})
```

`ayiyoyoyoReady` 事件觸發後，會繼續觸發onloaded事件，並呼叫執行小應用目錄下的 js/mainwin_on_loaded.js（如果存在的话）。

## 屬性

| 名稱               | 類型   | 說明                 | 版本   |
|--------------------|--------|----------------------|------------|
| `api`              | object | JS 擴充物件          | 26.11.11.1 |
| `appchip_dir_data` | string | 小應用的資料儲存目錄 | 26.11.11.1 |
| `appchip_id`       | string | 小應用的識別         | 26.11.11.1 |
| `cwd`              | string | 工作目錄             | 26.11.11.1 |
| `debug`            | bool   | 調試狀態             | 26.11.11.1 |
| `dir_home`         | string | 使用者主目錄           | 26.11.11.1 |
| `dir_temp`         | string | 目前系統暫時目錄     | 26.11.11.1 |
| `pid`              | number | 目前進程號           | 26.11.11.1 |
| `platform`         | string | webview 平台         | 26.11.11.1 |
| `sep_env`          | string | 環境變數分隔符       | 26.11.11.1 |
| `sep_path`         | string | 目錄路徑分隔符       | 26.11.11.1 |
| `token`            | string | 令牌                 | 26.11.11.1 |
| `version_ayiyoyoyo` | string | 基座版本號          | 26.12.12.1 |
| `version_python`   | string | 內建 Python 版本     | 26.12.12.1 |

[//]: # (\| `os_type`            \| string \| 作業系統 \| 計畫中 \|)

[//]: # (\| `os_arch`            \| string \| 硬體架構 \| 計畫中 \|)

## api 呼叫與回傳

為了方便使用，`ayiyoyoyo` 將擴充按功能分成了多個模組，公開於 `window.ayiyoyoyo.api` 下。透過
`window.ayiyoyoyo.api.<模块名>.<函数名>` 這樣的方式來進行呼叫。
所有擴充呼叫函數，返回值皆為 Promise，為了方便說明理解，檔案中的返回值按一般方式撰寫。

::: info 注意
關於非同步程式設計（例如：callback, then, await, async...），
請參閱 [JavaScript 相關檔案](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript) 。
:::

ayiyoyoyo 以審慎不馬虎的態度來新增模組和功能，現有的擴充已滿足大多數常見應用場景。

若沒有您需要的模組，可以 [在此提出需求](https://github.com/Chanix/ayiyoyoyo/issues) 。
我們將定期整理，判斷是否新增，並整理出優先順序逐步完善。

- 現有 API 缺陷的修復，優先順序提高
- 需求量大、多人提出的，優先順序提高
- 由專案貢獻人員提出的，優先順序提高

請原諒時間和精力有限，所有的需求都會盡量排程實現，但無法保證一定會實現或何時實現。

::: warning 系統相容性
由於作業系統的差異，某些模組和功能存在差異或僅被限定的作業系統支援。

我們會盡可能保證跨平台一致性，但仍需要開發者注意差異並**做好測試**。
:::

## 助記符

為了簡化寫法（偷懶少打幾次鍵盤），定義了一些預設變數：

```javascript
__C = window.ayiyoyoyo
__A = window.ayiyoyoyo.api
__T = window.ayiyoyoyo.token
```

例如下面幾個是等價的呼叫：

```javascript
window.ayiyoyoyo.api.runtime.exit();
ayiyoyoyo.api.runtime.exit();
__A.runtime.exit();
```

