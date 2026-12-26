---
layout: doc
---

# ayiyoyoyo.api.storage <Badge type="tip" text="Since 26.12.12.1" />

Mini-app-level key-value storage.

This module aims to quickly replace localStorage, implementing simple KV storage.

::: info Note
- The interface of this module corresponds one-to-one with localStorage, but it is an asynchronous call;
- No storage events are provided; concurrent writes in multiple windows follow the last writer;
- Data is stored in appdata/data/<appchip\_id>/\_storage.json;
- To ensure data consistency, every read and write operation involves file operations; large volumes of frequent operations may cause performance issues;
- If \`\_storage.json\` is corrupted (not JSON / not an object), it will not be treated as empty storage and writing will continue: it will first back up the original file as
\`\_storage.json.corrupt.bak\`, and report an error for this call; subsequent calls will proceed from empty storage (old data is in the backup file).
:::

## clear() <Badge type="tip" text="Since 26.12.12.1" /> {#clear}

Clear all key-value pairs.

```javascript
await __A.storage.clear();
```

## getItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#getItem}

Read the value of a specified key.

| Parameters | Type | Description |
|:---|:---|:---|
| key | string | Key. |

| Return value | Description |
|:---|:---|
| string \| null | Value; if the key does not exist, return null. |

```javascript
const v = await __A.storage.getItem('theme');
```

## key(index) <Badge type="tip" text="Since 26.12.12.1" /> {#key}

Return the key at the specified index in insertion order.

| Parameters | Type | Description |
|:---|:---|:---|
| index | number | Index, starting from 0. |

| Return value | Description |
|:---|:---|
| string \| null | Key; out-of-bounds returns null. |

```javascript
const k = await __A.storage.key(0);
```

## length() <Badge type="tip" text="Since 26.12.12.1" /> {#length}

Get the number of keys.

::: info Note
The length property of localStorage; here, since jsapi is an asynchronous call, it is implemented as a method.
:::

| Return value | Description |
|:---|:---|
| number | Number of keys. |

```javascript
const n = await __A.storage.length();
```

## removeItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#removeItem}

Delete the specified key.

::: info Note
If the key does not exist, treat it as successful.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| key | string | Key. |

```javascript
await __A.storage.removeItem('theme');
```

## setItem(key, value) <Badge type="tip" text="Since 26.12.12.1" /> {#setItem}

Set key-value pair.

::: info Note
value is converted to a string for storage: the string is stored as-is, \`null\` is stored as \`'null'\`, booleans are stored as \`'true'\` / \`'false'\`,
other types are converted according to \`str()\`. To save the structure, first use JSON.stringify.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| key | string | Key. |
| value |  | value, any type, see above explanation. |

```javascript
await __A.storage.setItem('theme', 'dark');
await __A.storage.setItem('count', 42);       // 存为 '42'
await __A.storage.setItem('user', JSON.stringify({name: '张三'}));
```

