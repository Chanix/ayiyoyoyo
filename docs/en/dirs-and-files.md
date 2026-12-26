---
layout: doc
title: "Files and Directories"
description: "Explanation of the top-level directory, bin runtime, and mini-app data directory for ayiyoyoyo."
---

# Files and Directories {#dirs-and-files}

ayiyoyoyo is a green software; all files are in the same directory, with the general structure as follows:

```text
ayiyoyoyo/                顶层目录（名字随意）
    ├─ ayiyoyoyo.exe      Windows 启动器（双击这个）
    ├─ ayiyoyoyo.desktop  Linux 启动入口
    ├─ ayiyoyoyo.icns     macOS 图标
    ├─ ayiyoyoyo.png      其他平台图标
    ├─ bin/               程序本体、启动脚本与运行时资源
    │   ├─ ayiyoyoyo / ayiyoyoyo.exe / ayiyoyoyo.bin
    │   ├─ ayiyoyoyoKit...
    │   ├─ locales/       语言包
    │   ├─ assets/        兜底图标
    │   └─ version.json   版本信息
    └─ appdata/           程序运行数据
        ├─ appchips/      小应用程序
        ├─ data/          小应用数据
        └─ wvdata/        小应用 webview 数据
```

The top-level directory can be placed anywhere, for example, `C:\ayiyoyoyo`. In documentation, `ayiyoyoyo/` refers to this top-level directory.

::: tip Launcher
The `ayiyoyoyo.exe` at the top level of Windows is a very small launcher; it sets the working directory to the top-level directory and then launches the main program in `bin/`.

In Linux/macOS, `bin/ayiyoyoyo` is a launch script, and the actual main program is `bin/ayiyoyoyo.bin`; launch from the top-level directory or the script to correctly locate `bin/locales/` and `bin/assets/`.
:::

## ayiyoyoyo/bin/

Contains the program core and runtime support files. When upgrading the base, replace `bin/` (the updater will first download checksums; if it fails, rollback will occur).

ayiyoyoyo has two executable entry points: **ayiyoyoyo** and **ayiyoyoyoKit** (= ayiyoyoyo + debugging tools).

::: code-group

```text [Windows]
ayiyoyoyo.exe
ayiyoyoyoKit.exe
```

```text [Linux]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

```text [macOS]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

:::

Both have identical features; ayiyoyoyoKit adds some debugging tools:

- In the terminal window, display underlying debugging information such as run logs and error messages;
- You can open the browser developer tools (DevTools);
- Right-click in the main window of the mini-app to open the context menu;
- Supports browser shortcuts, such as Ctrl + Previous/Next page.

### ayiyoyoyo/bin/assets/

Fallback resources for window icons and tray icons:

```text
assets/
    ├─ ayiyoyoyo.ico     Windows 图标（窗口 + 托盘兜底）
    └─ ayiyoyoyo.png     其他平台的图标
```

When the mini-app does not have its own icon, the tray icon uses the fallback icon from this directory. **Do not delete this directory.**

### ayiyoyoyo/bin/locales/

Language packs for built-in UI text; `en.json` (fallback in English, not included in the distribution package) and `zh_hans.json` (Simplified Chinese). When the program starts, it looks for `locales/` in the **working directory**, so do not copy the main program from `bin/` separately to run it—otherwise all UI text will revert to English.

### ayiyoyoyo/bin/version.json

Current base version and build information, which are read during startup and updates.

## ayiyoyoyo/appdata/

Stores all runtime data.

### ayiyoyoyo/appdata/appchips/

All installed mini-apps are stored, with each mini-app having its own subdirectory whose name is the mini-app's identifier (appchip id).

```text
appchips/
    ├─ ayiyoyoyo-devkit/    预装：开发者工具（DevKit）
    ├─ ayiyoyoyo-doc/       预装：文档入口
    ├─ <appchip-id-1>/      自己装的或预装的
    ├─ <appchip-id-2>/
    └─ ...
```

::: tip By default, mini-apps are not in this directory.
The "Mini-app Manager" (`__default__`) is an embedded mini-app compiled into the program; it **will not** generate a directory under `appchips/`. You will only see `data/__default__/` and `wvdata/__default__/`, which contain its data and cache.
:::

### ayiyoyoyo/appdata/data/

Stores data for each mini-app, with each mini-app having its own subdirectory.

```text
data/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

### ayiyoyoyo/appdata/wvdata/

Stores webview data for each mini-app (cache, cookies, localStorage, etc.), with each mini-app having its own subdirectory.

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

## Migration, backup, and cleanup

- Backup/migration: after closing ayiyoyoyo, simply copy the entire top-level directory;
- Uninstall a mini-app: delete the corresponding `appchips/<id>`, `data/<id>`, `wvdata/<id>`;
- Completely uninstall: delete the entire top-level directory, without writing to the registry or leaving system junk.

