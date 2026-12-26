---
layout: doc
---

# ayiyoyoyo.api.env <Badge type="tip" text="Since 26.11.11.1" />

Provides read/write access to environment variables.

::: info Note
Scope is the current process and its spawned child processes (e.g., programs started by \_\_A.process);
Modifications are not persisted to the operating system (Windows registry / Linux shell configuration); they become invalid when the process exits.
On Windows, variable names are case-insensitive; after writing, they are stored in uppercase; on Linux, they are case-sensitive.
Non-string values are always converted to strings using str() before writing (note: JS's true becomes 'True' instead of 'true').
:::
::: danger Danger
items()/values() exports all environment variables (may contain sensitive information such as keys);
set() can modify variables like PATH, affecting the behavior of child processes. Use at your own risk.
:::

## get(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#get}

Read environment variables.

::: info Note
When default is not None, it is converted to a str() and returned (e.g., passing 42 yields '42').
:::

| Parameters | Type | Description |
|:---|:---|:---|
| name | string | Variable name. |
| default | any | (Optional) Default value when the variable does not exist. Default is null. |

| Return value | Description |
|:---|:---|
| string \| null | Variable value (str), or str(default); returns null if default is null. |

```javascript
const v = await __A.env.get('PATH');
const v2 = await __A.env.get('NOT_EXIST', 'fallback');
```

## has(name) <Badge type="tip" text="Since 26.12.12.1" /> {#has}

Determines whether an environment variable exists.

::: info Note
On Windows, case-insensitive matching; an empty string value is also considered present.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| name | string | Variable name. |

| Return value | Description |
|:---|:---|
| boolean | Returns true, otherwise false. |

```javascript
if (await __A.env.has('PATH')) { /* ... */ }
```

## items() <Badge type="tip" text="Since 26.11.11.1" /> {#items}

Get a snapshot of all environment variables (key-value pairs).

::: danger Danger
Export all environment variables, which may contain sensitive information such as keys. Use at your own risk.
:::

| Return value | Description |
|:---|:---|
| dict[str, str] | A dictionary of key-value pairs for environment variables. On Windows, keys are in uppercase form. |

```javascript
const all = await __A.env.items();
```

## keys() <Badge type="tip" text="Since 26.11.11.1" /> {#keys}

Get a snapshot of all environment variable keys.

| Return value | Description |
|:---|:---|
| array | List of environment variable names. On Windows, they are in uppercase form. |

```javascript
const names = await __A.env.keys();
```

## pop(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#pop}

Delete an environment variable and return its original value.

::: info Note
If default is not None, it will be converted by str() and then returned.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| name | string | Variable name. |
| default | any | (Optional) The default value returned when the variable does not exist; the default is null. |

| Return value | Description |
|:---|:---|
| string \| null | The original value of the deleted variable (str), or str(default); returns null if default is null. |

```javascript
const old = await __A.env.pop('MY_VAR');
```

## set(name, value) <Badge type="tip" text="Since 26.11.11.1" /> {#set}

Set environment variables. When value is None, it is equivalent to deleting the variable.

::: info Note
Non-Null values are converted to strings using str() and written (true → 'True').
Applies only to the current process and its child processes; does not persist to the system.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| name | string | Variable name. Must not be empty, must not contain '=' or whitespace. |
| value | any | (Optional) Variable value. Default is null (deleting the variable). |

| Return value | Description |
|:---|:---|
| null | No return value. |

```javascript
await __A.env.set('MY_VAR', 'hello');
await __A.env.set('MY_VAR', 42);       // 写入 '42'
await __A.env.set('MY_VAR');           // 删除 MY_VAR
```

## unset(name) <Badge type="tip" text="Since 26.11.11.1" /> {#unset}

Delete environment variables. Silently succeeds if the variable does not exist.

| Parameters | Type | Description |
|:---|:---|:---|
| name | string | Variable name. |

| Return value | Description |
|:---|:---|
| null | No return value. |

```javascript
await __A.env.unset('MY_VAR');
```

## update(mapping) <Badge type="tip" text="Since 26.12.12.1" /> {#update}

Set environment variables in batches.

::: info Note
Semantics consistent with set: values are converted via str(); keys with value None are deleted.
The entire batch is executed sequentially within this module lock; invalid variable names will throw an error (keys already written cannot be rolled back).
:::

| Parameters | Type | Description |
|:---|:---|:---|
| mapping | dict[str, any] | Mapping of variable names to values. |

| Return value | Description |
|:---|:---|
| null | No return value. |

```javascript
await __A.env.update({ MY_VAR: 'hello', OTHER: 42, TO_REMOVE: null });
```

## values() <Badge type="tip" text="Since 26.11.11.1" /> {#values}

Obtain a snapshot of all environment variable values.

::: danger Danger
Export all environment variable values, which may contain sensitive information such as keys. Use at your own risk.
:::

| Return value | Description |
|:---|:---|
| array | List of environment variable values. |

```javascript
const vals = await __A.env.values();
```

