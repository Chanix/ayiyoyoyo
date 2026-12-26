---
layout: doc
---

# ayiyoyoyo.api.storage <Badge type="tip" text="Since 26.12.12.1" />

小應用級 key-value 儲存。

本模組目的為快速平替 localStorage，實現簡單的 KV 儲存。

::: info 注意
- 本模組介面與 localStorage 一一對應，但為非同步呼叫；
- 不提供 storage 事件，多視窗同時寫入以最後寫入者為準；
- 資料存放於 appdata/data/<appchip\_id>/\_storage.json；
- 為了確保資料的一致性，每次讀寫都會進行檔案操作，大量高頻操作可能帶來效能問題；
- \`\_storage.json\` 損壞（非 JSON / 非物件）時不會當成空儲存繼續寫入：會先將原檔備份為
\`\_storage.json.corrupt.bak\`，並讓本次呼叫報錯；之後的呼叫從空儲存繼續（舊資料在備份檔裡）。
:::

## clear() <Badge type="tip" text="Since 26.12.12.1" /> {#clear}

清空全部 key-value 對。

```javascript
await __A.storage.clear();
```

## getItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#getItem}

讀取指定鍵的值。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| key | string | 鍵。 |

| 返回值 | 說明 |
|:---|:---|
| string \| null | 值；鍵不存在返回 null。 |

```javascript
const v = await __A.storage.getItem('theme');
```

## key(index) <Badge type="tip" text="Since 26.12.12.1" /> {#key}

根據插入順序返回指定索引的鍵。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| index | number | 索引，從 0 開始。 |

| 返回值 | 說明 |
|:---|:---|
| string \| null | 鍵；越界會返回 null。 |

```javascript
const k = await __A.storage.key(0);
```

## length() <Badge type="tip" text="Since 26.12.12.1" /> {#length}

取得鍵的數量。

::: info 注意
localStorage 的 length 是屬性，因為 jsapi 為非同步呼叫，故做成方法。
:::

| 返回值 | 說明 |
|:---|:---|
| number | 鍵的數量。 |

```javascript
const n = await __A.storage.length();
```

## removeItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#removeItem}

刪除指定鍵。

::: info 注意
鍵不存在即視為成功。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| key | string | 鍵。 |

```javascript
await __A.storage.removeItem('theme');
```

## setItem(key, value) <Badge type="tip" text="Since 26.12.12.1" /> {#setItem}

設定鍵值對。

::: info 注意
value 會轉換成字串儲存：字串原樣，\`null\` 儲為 \`'null'\`，布林值儲為 \`'true'\` / \`'false'\`，
其餘類型按 \`str()\` 轉換。儲存結構請先 JSON.stringify。
:::

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| key | string | 鍵。 |
| value |  | 值，任意類型，見上說明。 |

```javascript
await __A.storage.setItem('theme', 'dark');
await __A.storage.setItem('count', 42);       // 存为 '42'
await __A.storage.setItem('user', JSON.stringify({name: '张三'}));
```

