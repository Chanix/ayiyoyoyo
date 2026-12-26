---
layout: doc
---

# ayiyoyoyo.api.env <Badge type="tip" text="Since 26.11.11.1" />

提供對環境變數的讀寫能力。

::: info 注意
作用域為目前進程及其拉起的子進程（如 \_\_A.process 啟動的程序）；
修改不會持久化到作業系統（Windows 登錄表 / Linux shell 設定），進程退出即失效。
在 Windows 上變數名稱不區分大小寫，寫入後統一以大寫儲存；在 Linux 上區分大小寫。
非字串值一律經 str() 轉換後寫入（注意：JS 的 true 會變成 'True' 而非 'true'）。
:::
::: danger 危險
items()/values() 會匯出全部環境變數（可能包含金鑰等敏感資訊）；
set() 可修改 PATH 等變數，影響子進程行為。使用風險自負。
:::

## get(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#get}

讀取環境變數。

::: info 注意
default 若非 None 時會經過 str() 轉換後返回（例如傳入 42 會得到 '42'）。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| name | string | 變數名稱。 |
| default | any | (可選) 當變數不存在時的預設值。預設為 null。 |

| 返回值 | 說明 |
|:---|:---|
| string \| null | 變數值（str），或 str(default)；若 default 為 null 則返回 null。 |

```javascript
const v = await __A.env.get('PATH');
const v2 = await __A.env.get('NOT_EXIST', 'fallback');
```

## has(name) <Badge type="tip" text="Since 26.12.12.1" /> {#has}

判斷環境變數是否存在。

::: info 注意
在 Windows 上會不區分大小寫進行匹配；空字串值也視為存在。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| name | string | 變數名稱。 |

| 返回值 | 說明 |
|:---|:---|
| boolean | 若存在則返回 true，否則返回 false。 |

```javascript
if (await __A.env.has('PATH')) { /* ... */ }
```

## items() <Badge type="tip" text="Since 26.11.11.1" /> {#items}

取得全部環境變數（鍵值對）快照。

::: danger 危險
匯出全部環境變數，可能包含金鑰等敏感資訊。使用風險自負。
:::

| 返回值 | 說明 |
|:---|:---|
| dict[str, str] | 環境變數的鍵值對字典。在 Windows 上鍵為大寫形式。 |

```javascript
const all = await __A.env.items();
```

## keys() <Badge type="tip" text="Since 26.11.11.1" /> {#keys}

取得全部環境變數的鍵快照。

| 返回值 | 說明 |
|:---|:---|
| array | 環境變數名稱列表。在 Windows 上為大寫形式。 |

```javascript
const names = await __A.env.keys();
```

## pop(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#pop}

刪除環境變數並返回其原值。

::: info 注意
當 default 非 None 時，會被 str() 轉換後返回。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| name | string | 變數名稱。 |
| default | any | （可選）當變數不存在時返回的預設值。預設為 null。 |

| 返回值 | 說明 |
|:---|:---|
| string \| null | 被刪除變數的原值（str），或 str(default)；當 default 為 null 時返回 null。 |

```javascript
const old = await __A.env.pop('MY_VAR');
```

## set(name, value) <Badge type="tip" text="Since 26.11.11.1" /> {#set}

設定環境變數。當 value 為 None 時等於刪除該變數。

::: info 注意
非 None 的值會由 str() 轉換為字串後寫入（true → 'True'）。
僅作用於當前進程及其子進程，不持久化到系統。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| name | string | 變數名稱。不能為空，不能包含 '=' 或空字元。 |
| value | any | （可選）變數值。預設為 null（刪除該變數）。 |

| 返回值 | 說明 |
|:---|:---|
| null | 無返回值。 |

```javascript
await __A.env.set('MY_VAR', 'hello');
await __A.env.set('MY_VAR', 42);       // 写入 '42'
await __A.env.set('MY_VAR');           // 删除 MY_VAR
```

## unset(name) <Badge type="tip" text="Since 26.11.11.1" /> {#unset}

刪除環境變數。若變數不存在，則靜默成功。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| name | string | 變數名稱。 |

| 返回值 | 說明 |
|:---|:---|
| null | 無返回值。 |

```javascript
await __A.env.unset('MY_VAR');
```

## update(mapping) <Badge type="tip" text="Since 26.12.12.1" /> {#update}

批量設定環境變數。

::: info 注意
與 set 的語意一致：值經 str() 轉換；值為 None 的鍵會被刪除。
整批在本模組鎖內順序執行；非法變數名稱會產生錯誤（先前已寫入的鍵不回滾）。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| mapping | dict[str, any] | 變數名稱到值的對應。 |

| 返回值 | 說明 |
|:---|:---|
| null | 無返回值。 |

```javascript
await __A.env.update({ MY_VAR: 'hello', OTHER: 42, TO_REMOVE: null });
```

## values() <Badge type="tip" text="Since 26.11.11.1" /> {#values}

取得所有環境變數的值快照。

::: danger 危險
導出所有環境變數值，可能包含金鑰等敏感資訊。風險自行承擔。
:::

| 返回值 | 說明 |
|:---|:---|
| array | 環境變數值清單。 |

```javascript
const vals = await __A.env.values();
```

