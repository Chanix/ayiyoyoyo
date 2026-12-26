---
layout: doc
---

# Development process {#workflow}

This article introduces the complete development process for creating and distributing mini-apps.

## Overview

```
创建 → 编写 → 调试 → 打包 → 分发
```

## 1. Creating a Mini-app

It is recommended to use **DevKit** for creation. DevKit is a developer tool suite that automatically generates:

- the unique mini-app identifier (appchip id)
- `appchip.json` configuration file
- basic directory structure
- an empty event handling file

Open DevKit, select "Package Remote Website" or "Package Local Website," and fill in the information as prompted.

- **Package Remote Website:** Paste the URL; it automatically detects the site name, description, and icon candidates. You can modify the name, appchip id, switch between candidate icons, or upload a local icon. If no icon is found, text placeholders are used. After confirmation, create and launch it automatically.
- **Package Local Website / Start from Blank:** Follow the directory selection or blank skeleton process.
- DevKit is the only entry point for creation (manager `＋ 添加` → `新建小应用…`); the manager handles display, opening, installation, updating, and editing tags.

See [Quick Start](/en/getting-started) for details.

## 2. Writing Code

The content of mini-apps is placed in the `webroot/` directory. You can:

- Write native HTML / CSS / JavaScript
- Use frameworks such as Vue / React, build the output, and place it in `webroot/`
- Directly wrap existing websites

The entry point is determined by the `url` field of `appchip.json`. Four runtime modes are supported; see [Runtime Modes](/en/run-modes) for details.

## 3. Calling extensions

In page JS, call the extension capabilities provided by the base via `__A`:

```javascript
// 调用 Python
const r = await __A.python.exec('__result__ = 1 + 1');
console.log(r.result);

// 读写剪贴板
const text = await __A.clipboard.getText();
await __A.clipboard.setText('Hello');
```

All extension methods are asynchronous and require `await`.

See [JS Extensions and API](/en/jsapi) for details.

## 4. Handling events

Mini-apps can respond to window events. Naming rule: `js/mainwin_on_<事件名>.js`

For example, execute when page loading completes:

```javascript
// js/mainwin_on_loaded.js
console.log('mainwin_on_loaded');
```

These scripts are injected into the page by the framework when an event triggers and can access `window`, directly manipulating the DOM.

Supported events are listed in [What is a Mini-app](/en/what-is-appchip#js).

## 5. Debugging

Launch with **ayiyoyoyoKit** (`bin/ayiyoyoyoKit.exe` for Windows, `bin/ayiyoyoyoKit.bin` for Linux/macOS; do not use the official entry point), which enters debug mode:

- Automatically opens browser DevTools
- Opens a terminal window to display run logs and error messages

The debugging method is exactly the same as for frontend developers developing Web applications:

- **View logs**: in the terminal window
- **Open DevTools**: opens automatically at startup; you can also right-click on the mini-app page and select "Inspect"
- **Refresh the page**: Right-click on the page and select "Refresh"
- **Restart the mini-app**: if you modified `appchip.json` or made significant code changes, you need to close the window and restart

## 6. Packaging

Use DevKit's "Pack Mini-App" feature to package `appchips/<id>/` into a zip.

The output file name is fixed as `<appchip-id>.zip`.

See [Packaging and Distribution](/en/packaging) for details.

## 7. Distribution

Distribute the zip; users install it using two methods:

- Install from file: user selects local zip
- Install from link: user pastes the `update.json` (update list) URL or direct zip link

If `update_url` is configured, the same link can also be used later in the Mini-app Manager right-click menu for "Check for Updates" upgrades (replaces program files, preserves application data); see [Release and Upgrades](/en/appchip-update) for details.

## 8. Tags and Categories

In the Mini-app Manager, right-click on a mini-app → "Properties" to edit tags (up to 8, each no more than 12 characters), then save and write back to `appchip.json`. For long-term distributed tags, directly write them into the `tags` field of `appchip.json` in the mini-app source code to avoid overwriting during upgrades.


