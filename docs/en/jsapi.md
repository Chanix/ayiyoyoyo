---
layout: doc
---

# Overview of JS extension object

After window loading is complete, the system adds the object `window.ayiyoyoyo` for JavaScript to call.
The mini-app can access enhanced features such as operating local resources (e.g., reading/writing local files, local message notifications), etc.

When `window.ayiyoyoyo` is successfully created, event `ayiyoyoyoReady` will be triggered.
After this event is triggered, the object can be used in JavaScript. Otherwise, an error will occur; this issue can be resolved by listening to events.

```javascript
window.addEventListener('ayiyoyoyoReady', function () {
    alert('ayiyoyoyo 已就绪。');
})
```

After the `ayiyoyoyoReady` event is triggered, the onloaded event will continue to be triggered and call execute js/mainwin_on_loaded.js (if it exists) from the mini-app directory.

## Properties

| Name               | Type   | Description                 | Version   |
|--------------------|--------|----------------------|------------|
| `api`              | object | JS extension object          | 26.11.11.1 |
| `appchip_dir_data` | string | Mini-app data storage directory | 26.11.11.1 |
| `appchip_id`       | string | Mini-app identifier         | 26.11.11.1 |
| `cwd`              | string | Working directory             | 26.11.11.1 |
| `debug`            | bool   | Debug status             | 26.11.11.1 |
| `dir_home`         | string | User home directory           | 26.11.11.1 |
| `dir_temp`         | string | Current system temporary directory     | 26.11.11.1 |
| `pid`              | number | Current process ID           | 26.11.11.1 |
| `platform`         | string | webview platform         | 26.11.11.1 |
| `sep_env`          | string | Environment variable delimiter       | 26.11.11.1 |
| `sep_path`         | string | Directory path delimiter       | 26.11.11.1 |
| `token`            | string | Token                 | 26.11.11.1 |
| `version_ayiyoyoyo` | string | Base version number          | 26.12.12.1 |
| `version_python`   | string | Built-in Python version     | 26.12.12.1 |

[//]: # (\| `os_type`            \| string \| Operating system \| Planned \|)

[//]: # (\| `os_arch`            \| string \| Hardware architecture \| Planned \|)

## API calls and returns

For ease of use, `ayiyoyoyo` has divided extensions by functionality into multiple modules, which are publicly available under `window.ayiyoyoyo.api`. They can be invoked using the method like
`window.ayiyoyoyo.api.<模块名>.<函数名>`.
All extension invocation functions return Promises; for clarity and understanding, the return values in the documentation are written as if they were regular values.

::: info Note
Regarding asynchronous programming (e.g., callback, then, await, async...),
Please refer specifically to [JavaScript-related documentation](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript).
:::

ayiyoyoyo adds modules and features with a selective but thorough approach; existing extensions already meet most common use cases.

If you do not have the module you need, you can [submit a request here](https://github.com/Chanix/ayiyoyoyo/issues).
We will regularly review and decide whether to add new ones, and establish a priority order to improve them gradually.

- Fixes to existing API flaws are given higher priority.
- High demand from multiple contributors; these have higher priority.
- Requests submitted by project contributors have higher priority.

Please forgive us for limited time and resources; all requests will be prioritized for implementation as much as possible, but we cannot guarantee that they will or when they will be implemented.

::: warning System compatibility
Due to differences in operating systems, certain modules and features may vary or be supported only on specific, limited operating systems.

We will strive to ensure cross-platform consistency, but developers still need to be aware of the differences and **conduct thorough testing**.
:::

## Shortcut

To simplify writing (saving time by typing less), some predefined variables are defined:

```javascript
__C = window.ayiyoyoyo
__A = window.ayiyoyoyo.api
__T = window.ayiyoyoyo.token
```

For example, the following are equivalent calls:

```javascript
window.ayiyoyoyo.api.runtime.exit();
ayiyoyoyo.api.runtime.exit();
__A.runtime.exit();
```

